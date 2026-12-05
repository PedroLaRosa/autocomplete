// Crush v0.105.0 (latest GitHub release of charmbracelet/crush, same as npm "latest" of @charmland/crush and Go proxy @latest, 2026-12-04).
// Source: `crush help <cmd>` on every command of a v0.105.0 binary built from the Go module, plus cobra definitions
// (aliases, ValidArgs, hidden commands/flags, mutually exclusive flags) in internal/cmd/*.go and PromptNames in
// internal/config/config.go at v0.105.0.
// ponytail: no session/model generators; `crush session list --json` and `crush models` boot the config,
// create the project database and send telemetry, too heavy for a tab press. `crush usage [provider]` has no
// list command for its providers. Installed plugins come from `crush plugin list --json`, which only reads
// the plugin directories.

const platforms: Fig.Suggestion[] = [
  { name: "hyper", description: "Charm Hyper" },
  { name: "copilot", description: "GitHub Copilot" },
  { name: "github", description: "GitHub Copilot" },
  { name: "github-copilot", description: "GitHub Copilot" },
  { name: "openai", description: "ChatGPT (OpenAI) account" },
  { name: "chatgpt", description: "ChatGPT (OpenAI) account" },
  { name: "grok", description: "Grok (xAI) account" },
  { name: "xai", description: "Grok (xAI) account" },
];

// Built-in prompts --prompt can replace (config.PromptNames)
const promptNames = ["coder", "task", "plan", "summary", "title", "initialize"];

const json: Fig.Option = {
  name: "--json",
  description: "Output in JSON format",
};

const force = (description: string): Fig.Option => ({
  name: ["-f", "--force"],
  description,
});

const sessionId: Fig.Arg = {
  name: "id",
  description: "Session UUID, full hash, or hash prefix",
};

const resume: Fig.Option[] = [
  {
    name: ["-s", "--session"],
    description: "Continue a previous session by ID",
    exclusiveOn: ["-C", "--continue", "--clean"],
    args: sessionId,
  },
  {
    name: ["-C", "--continue"],
    description: "Continue the most recent session",
    exclusiveOn: ["-s", "--session", "--clean"],
  },
];

// `crush plugin list --json` only reads the plugin directories on disk
const pluginsGenerator: Fig.Generator = {
  script: ["crush", "plugin", "list", "--json"],
  postProcess: (output) => {
    try {
      const installs = new Map<string, string[]>();
      for (const { scope, manifest } of JSON.parse(output)) {
        if (!manifest?.source) continue;
        const where = `${scope}: ${manifest.ref}@${manifest.commit?.slice(0, 7)}`;
        installs.set(manifest.source, [
          ...(installs.get(manifest.source) ?? []),
          where,
        ]);
      }
      return Array.from(installs, ([name, where]) => ({
        name,
        description: where.join(", "),
      }));
    } catch (error) {
      return [];
    }
  },
};

const installedPlugin: Fig.Arg = {
  name: "author/repo",
  generators: pluginsGenerator,
};

const pluginScope: Fig.Option[] = [
  {
    name: "--global",
    description: "Act on the user-wide plugins directory only",
    exclusiveOn: ["--project"],
  },
  {
    name: "--project",
    description: "Act on .crush/plugins only",
    exclusiveOn: ["--global"],
  },
];

const pluginForce: Fig.Option = {
  name: "--force",
  description: "Overwrite local changes instead of leaving an install alone",
};

const shells = ["bash", "fish", "powershell", "zsh"];

const subcommands: Fig.Subcommand[] = [
  {
    name: "completion",
    description: "Generate the autocompletion script for the specified shell",
    subcommands: shells.map((shell) => ({
      name: shell,
      description: `Generate the autocompletion script for ${shell}`,
      options: [
        {
          name: "--no-descriptions",
          description: "Disable completion descriptions",
        },
      ],
    })),
  },
  {
    name: "dirs",
    description: "Show config and data directories",
  },
  {
    name: ["login", "auth"],
    description: "Login Crush to a platform",
    args: {
      name: "platform",
      description:
        "Built-in platform, or a provider that declares an OAuth flow in config (e.g. from a plugin)",
      isOptional: true,
      default: "hyper",
      suggestions: platforms,
    },
    options: [force("Force re-authentication even if already logged in")],
  },
  {
    name: ["logout", "signout"],
    description: "Logout Crush from a platform",
    args: {
      name: "platform",
      description:
        "Platform or OAuth provider to log out of; omit to pick from logged-in ones",
      isOptional: true,
      suggestions: platforms,
    },
    options: [force("Skip logout confirmation prompt")],
  },
  {
    name: "logs",
    description: "View crush logs",
    options: [
      {
        name: ["-f", "--follow"],
        description: "Follow log output",
      },
      {
        name: ["-t", "--tail"],
        description: "Show only the last N lines",
        args: { name: "lines", default: "1000" },
      },
    ],
  },
  {
    name: "models",
    description: "List all available models from known providers",
    args: { name: "search", isOptional: true, isVariadic: true },
  },
  {
    name: ["plugin", "plugins"],
    description: "Manage plugins (providers and tools)",
    subcommands: [
      {
        name: "install",
        description: "Install plugins from a GitHub repository",
        args: {
          name: "author/repo[@ref]",
          description: "Repository, optionally at a branch, tag or commit",
        },
        options: [
          {
            name: "--project",
            description:
              "Install into .crush/plugins instead of the user-wide directory",
          },
          pluginForce,
        ],
      },
      {
        name: "update",
        description: "Update one or all installed plugins",
        args: {
          ...installedPlugin,
          name: "author/repo[@ref]",
          description: "Installed repository; @ref switches the ref it follows",
          isOptional: true,
        },
        options: [...pluginScope, pluginForce],
      },
      {
        name: ["list", "ls"],
        description: "List installed plugin repositories",
        options: [...pluginScope, json],
      },
      {
        name: ["uninstall", "rm", "remove"],
        description: "Delete an installed plugin repository",
        args: installedPlugin,
        options: pluginScope,
      },
      {
        name: "trust",
        description: "Accept an install's files as they now stand",
        args: installedPlugin,
        options: pluginScope,
      },
    ],
  },
  {
    name: "projects",
    description: "List project directories",
    options: [{ name: "--json", description: "Output as JSON" }],
  },
  {
    name: ["run", "r"],
    description: "Run a single non-interactive prompt",
    args: { name: "prompt", isOptional: true, isVariadic: true },
    options: [
      ...resume,
      {
        name: ["-m", "--model"],
        description:
          "Model to use, as 'model' or 'provider/model' to disambiguate",
        args: { name: "model" },
      },
      {
        name: "--small-model",
        description:
          "Small model to use; defaults to the provider's small model",
        args: { name: "model" },
      },
      {
        name: "--reasoning-effort",
        description:
          "Reasoning effort for the model; levels depend on the model",
        args: { name: "level", suggestions: ["low", "medium", "high"] },
      },
      {
        name: ["-q", "--quiet"],
        description: "Hide spinner",
      },
      {
        name: ["-v", "--verbose"],
        description: "Show logs",
      },
    ],
  },
  {
    name: "server",
    description: "Start the Crush server",
    options: [
      {
        name: ["-H", "--host"],
        description: "Server host (HTTP, TCP or Unix socket)",
        args: {
          name: "host",
          suggestions: ["http://", "tcp://", "unix://"],
        },
      },
    ],
  },
  {
    name: ["session", "sessions", "s"],
    description: "Manage sessions",
    subcommands: [
      {
        name: ["delete", "rm"],
        description: "Delete a session",
        args: sessionId,
        options: [json],
      },
      {
        name: "last",
        description: "Show most recent session",
        options: [json],
      },
      {
        name: ["list", "ls"],
        description: "List all sessions",
        options: [json],
      },
      {
        name: "rename",
        description: "Rename a session",
        args: [sessionId, { name: "title", isVariadic: true }],
        options: [json],
      },
      {
        name: "show",
        description: "Show session details",
        args: sessionId,
        options: [json],
      },
    ],
  },
  {
    name: "stats",
    description: "Show usage statistics",
    options: [
      {
        name: "--all",
        description:
          "Aggregate stats from all known projects (from projects.json)",
      },
      {
        name: "--crawl-dir",
        description:
          "Crawl a directory recursively for all crush projects and aggregate stats",
        args: { name: "dir", template: "folders" },
      },
    ],
  },
  {
    name: "update-providers",
    description: "Update providers",
    args: {
      name: "path-or-url",
      isOptional: true,
      template: "filepaths",
      suggestions: [
        { name: "embedded", description: "Use the embedded provider list" },
      ],
    },
    options: [
      {
        name: "--source",
        description: "Provider source to update",
        args: {
          name: "source",
          default: "catwalk",
          suggestions: ["catwalk", "hyper"],
        },
      },
    ],
  },
  {
    name: "usage",
    description: "Show the quota left on a provider's plan",
    args: {
      name: "provider",
      description: "Provider with a declared usage endpoint; omit for all",
      isOptional: true,
    },
  },
  {
    name: "schema",
    description: "Generate JSON schema for configuration",
    hidden: true,
  },
  {
    name: "__pinentry-gpg",
    description: "Internal: gpg wrapper for the integrated pinentry",
    hidden: true,
  },
  {
    name: "__ssh-askpass",
    description: "Internal: ssh askpass for the integrated SSH prompts",
    hidden: true,
  },
];

const completionSpec: Fig.Spec = {
  name: "crush",
  description:
    "A glamorous, terminal-first AI assistant for software development and adjacent tasks",
  subcommands: [
    ...subcommands,
    {
      name: "help",
      description: "Help about any command",
      args: {
        name: "command",
        isOptional: true,
        suggestions: subcommands
          .filter((cmd) => !cmd.hidden)
          .map((cmd) => ({
            name: cmd.name,
            description: cmd.description,
          })),
      },
    },
  ],
  options: [
    ...resume,
    {
      name: ["-c", "--cwd"],
      description: "Current working directory",
      isPersistent: true,
      args: { name: "dir", template: "folders" },
    },
    {
      name: ["-D", "--data-dir"],
      description: "Custom crush data directory",
      isPersistent: true,
      exclusiveOn: ["--clean"],
      args: { name: "dir", template: "folders" },
    },
    {
      name: ["-d", "--debug"],
      description: "Debug",
      isPersistent: true,
    },
    {
      name: ["-H", "--host"],
      description:
        "Connect to a specific crush server host (for advanced users)",
      isPersistent: true,
      exclusiveOn: ["--clean"],
      args: { name: "host", suggestions: ["http://", "tcp://", "unix://"] },
    },
    {
      name: "--clean",
      description:
        "Start without reading any config, plugins, skills, context files, custom commands, or saved sessions",
      isPersistent: true,
      exclusiveOn: [
        "-D",
        "--data-dir",
        "-H",
        "--host",
        "-s",
        "--session",
        "-C",
        "--continue",
      ],
    },
    {
      name: "--prompt",
      description: "Replace a built-in prompt for this run, as name=path",
      isPersistent: true,
      isRepeatable: true,
      args: {
        name: "name=path",
        suggestions: promptNames.map((name) => ({
          name: `${name}=`,
          description: `Replace the ${name} prompt with a template file`,
        })),
      },
    },
    {
      name: ["-y", "--yolo"],
      description:
        "Skip permission prompts: -y blocks dangerous commands, -yy allows them too",
      isPersistent: true,
      isRepeatable: 2,
      exclusiveOn: ["--normal"],
    },
    {
      name: "--normal",
      description:
        "Ask before running commands that need permission, overriding a yolo or sysadmin default_mode",
      isPersistent: true,
      exclusiveOn: ["-y", "--yolo"],
    },
    {
      name: "--channels",
      description: "MCP servers to enable as channels, e.g. server:webhook",
      isPersistent: true,
      isRepeatable: true,
      hidden: true,
      args: { name: "servers" },
    },
    {
      name: ["-h", "--help"],
      description: "Help",
      isPersistent: true,
    },
    {
      name: ["-v", "--version"],
      description: "Version for crush",
    },
  ],
};

export default completionSpec;
