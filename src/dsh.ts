// DeepSeek Harness `dsh` v0.2.2-rc.5 (npm @deepseek-ai/dsh "latest" dist-tag;
// upstream ships pre-releases only, 2026-12-04). Source: apps/cli/src/args.ts,
// apps/cli/reference/README.md and docs/cli-help.md at tag dsh-v0.2.2-rc.5 of
// https://github.com/deepseek-ai/deepseek-harness, plus the commander parsers
// of the shipped apps (@deepseek-ai/dsh-web-app, dsh-headless, dsh-acp-app,
// dsh-sdk-app) and the permission presets in @deepseek-ai/dsh-base.
// Launcher flags come first; the first unknown token starts the booted app's
// own arguments, so only the shipped apps' documented flags are listed.

const shippedProfiles: Fig.Suggestion[] = [
  { name: "web", description: "Serve the DeepSeek Harness browser UI" },
  {
    name: "headless",
    description: "Answer one task and exit (answer on stdout)",
  },
  { name: "sdk", description: "Serve SDK clients over JSON-RPC stdio" },
  {
    name: "sdk-minimal",
    description: "Serve SDK clients with the standalone minimal agent tree",
  },
  {
    name: "acp",
    description: "Serve automation clients over Agent Client Protocol stdio",
  },
];

// Custom profiles under $DSH_HOME/profiles (default ~/.dsh); shipped ones are
// subcommands and "desktop" is reserved for the Electron app.
const customProfiles: Fig.Generator = {
  script: [
    "bash",
    "-c",
    'ls -1 "${DSH_HOME:-$HOME/.dsh}/profiles" 2>/dev/null',
  ],
  postProcess: (out) => {
    const skip = new Set(["desktop", ...shippedProfiles.map((p) => p.name)]);
    return out
      .split("\n")
      .filter((name) => name && !skip.has(name))
      .map((name) => ({ name, description: "Custom profile", icon: "📁" }));
  },
};

const profileArg: Fig.Arg = {
  name: "name",
  generators: customProfiles,
  suggestions: shippedProfiles,
};

// Only valid on custom profiles: a shipped profile name cannot be the target.
const fromDefaultProfile: Fig.Option = {
  name: "--from-default-profile",
  description:
    "Replace a custom profile with a fresh copy of a shipped template",
  args: { name: "template", suggestions: shippedProfiles },
};

const bootOptions: Fig.Option[] = [
  {
    name: "--patch",
    description: "Extra patch-list overlay applied after the profile layer",
    isRepeatable: true,
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--dump-config",
    description: "Print the composed profile tree and exit",
    exclusiveOn: ["--dump-default-config", "--dump-config-schema"],
  },
  {
    name: "--dump-default-config",
    description: "Print the tree without user layer or --patch overlays, exit",
    exclusiveOn: ["--dump-config", "--dump-config-schema", "--patch"],
  },
  {
    name: "--dump-config-schema",
    description: "Print JSON Schema for profile entries and patches, exit",
    exclusiveOn: ["--dump-config", "--dump-default-config"],
  },
];

const appArgs: Fig.Arg = {
  name: "app-args",
  description: "Arguments for the booted profile's app",
  isOptional: true,
  isVariadic: true,
};

const appHelp: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show the booted app's help (boots nothing)",
};

const webOptions: Fig.Option[] = [
  {
    name: "--host",
    description:
      "Bind address: one concrete IPv4 or IPv6 literal of a local interface (no wildcard)",
    args: { name: "host" },
  },
  { name: "--no-open", description: "Do not open the Web UI in the browser" },
  {
    name: "--port",
    description: "Listen port (default: 3080); 0 lets the OS pick a free one",
    args: { name: "port" },
  },
  {
    name: "--public-url",
    description:
      "HTTP(S) root to advertise instead of the listener address; grants no trust",
    args: { name: "url" },
  },
  {
    name: "--trusted-host",
    description:
      "Extra authority (host or host:port) the /api trust fence accepts",
    isRepeatable: true,
    args: { name: "authority", isVariadic: true },
  },
  {
    name: "--tls-cert",
    description: "PEM server certificate chain; serve HTTPS (needs --tls-key)",
    dependsOn: ["--tls-key"],
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "--tls-key",
    description: "Unencrypted PEM private key; serve HTTPS (needs --tls-cert)",
    dependsOn: ["--tls-cert"],
    args: { name: "file", template: "filepaths" },
  },
];

// The presets dsh-base configures; profile patches may add more.
const permissionPresets: Fig.Suggestion[] = [
  { name: "read-only", description: "Read-only file sandbox" },
  {
    name: "workspace-write",
    description: "Writes limited to the workspace and temp roots (default)",
  },
  {
    name: "danger-full-access",
    description: "Full file access without approval prompts",
  },
];

const headlessOptions: Fig.Option[] = [
  {
    name: "--json",
    description: "Write newline-delimited run events instead of the final text",
  },
  {
    name: "--session-id",
    description:
      "Adopt the persisted Session with this id (unknown is an error)",
    args: { name: "id" },
  },
  {
    name: "--permission-mode",
    description: "Permission preset for this task, including on resume",
    args: { name: "preset", suggestions: permissionPresets },
  },
  {
    name: "--approval-policy",
    description: "Approval behavior applied after the permission preset",
    args: { name: "policy", suggestions: ["ask", "never"] },
  },
  {
    name: "--add-dir",
    description: "Extra absolute directory writable under workspace-write",
    isRepeatable: true,
    args: { name: "path", template: "folders" },
  },
];

// The web, acp, sdk and sdk-minimal apps take no positional arguments.
const appSpecific: Record<string, Partial<Fig.Subcommand>> = {
  web: { options: [...bootOptions, ...webOptions, appHelp] },
  headless: {
    options: [...bootOptions, ...headlessOptions, appHelp],
    args: {
      name: "task",
      description: "The task text; words are joined by spaces",
      isOptional: true,
      isVariadic: true,
      suggestions: [{ name: "-", description: "Read the task from stdin" }],
    },
  },
};

const completionSpec: Fig.Spec = {
  name: "dsh",
  description:
    "Boot a DeepSeek Harness profile: an ordered stack of plugin-bundle patch layers under your own overrides",
  args: [{ ...profileArg, isOptional: true }, appArgs],
  subcommands: [
    ...shippedProfiles.map(({ name, description }): Fig.Subcommand => ({
      name: name as string,
      description: description as string,
      options: [...bootOptions, appHelp],
      ...appSpecific[name as string],
    })),
    {
      name: "plugin",
      description:
        "Manage a profile's plugins by forwarding the remaining arguments to pnpm",
      options: [
        {
          name: "--profile",
          description: "The profile whose plugins to manage",
          isRequired: true,
          args: profileArg,
        },
        { name: ["-h", "--help"], description: "Show this help" },
      ],
      args: {
        name: "pnpm-args",
        description: "Arguments forwarded verbatim to pnpm",
        isVariadic: true,
        suggestions: [
          { name: "add", description: "Install a plugin package or git spec" },
          { name: "remove", description: "Remove a plugin package" },
          { name: "update", description: "Update plugin packages" },
          { name: "why", description: "Show why a package is installed" },
          { name: "list", description: "List installed packages" },
        ],
      },
    },
  ],
  options: [
    {
      name: "--profile",
      description: "The profile under $DSH_HOME/profiles to boot",
      args: profileArg,
    },
    fromDefaultProfile,
    ...bootOptions,
    { name: ["-V", "--version"], description: "Output the version number" },
    { name: ["-h", "--help"], description: "Show the launcher's help" },
  ],
};

export default completionSpec;
