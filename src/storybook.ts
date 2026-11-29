// Storybook v10.6.9 (npm "latest", 2026-11-29). Source: commander definitions in
// storybook@10.6.9 dist/bin/{dispatcher,core}.js (dev, build, index, ai, tools,
// skills), @storybook/cli@10.6.9 (add, remove, upgrade, info, migrate, sandbox,
// link, automigrate, doctor) and create-storybook@10.6.9 (init), cross-checked
// with `storybook <cmd> --help` and docs/api/cli-options.mdx at v10.6.9.
// `init` runs create-storybook, which has no -b/-t/-p short flags (the docs
// still list them). Omitted: the `ai <command>` passthrough, which only exists
// behind the AI CLI feature-flag env var.

const packageManagers = ["npm", "yarn1", "yarn2", "pnpm", "bun"];
const logLevels = ["trace", "debug", "info", "warn", "error", "silent"];

// ponytail: static lists from @storybook/cli and @storybook/codemod 10.6.9;
// `automigrate --list` / `migrate --list` go through npx, too slow for a generator.
const fixIds = [
  "addon-a11y-addon-test",
  "addon-a11y-parameters",
  "addon-experimental-test",
  "addon-globals-api",
  "addon-mcp",
  "addon-mdx-gfm-remove",
  "addon-storysource-code-panel",
  "angular-to-angular-vite",
  "angular-vite-remove-compodoc",
  "consolidated-imports",
  "csf-factories",
  "enable-experimental-docgen-server",
  "enable-experimental-review",
  "eslintPlugin",
  "fix-faux-esm-require",
  "initial-globals",
  "migrate-addon-console",
  "nextjs-to-nextjs-vite",
  "react-vite-to-tanstack-react",
  "remove-addon-interactions",
  "remove-docs-autodocs",
  "remove-essential-addons",
  "renderer-to-framework",
  "rn-ondevice-addons-to-device-addons",
  "rnstorybook-config",
  "storybookPackageNameConflict",
  "upgrade-storybook-related-dependencies",
  "wrap-getAbsolutePath",
];
const codemods = [
  "csf-2-to-3",
  "find-implicit-spies",
  "upgrade-deprecated-types",
  "upgrade-hierarchy-separators",
];

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Display help for command",
};

const common: Fig.Option[] = [
  {
    name: "--disable-telemetry",
    description: "Disable sending telemetry data",
  },
  { name: "--debug", description: "Get more logs in debug mode" },
  {
    name: "--enable-crash-reports",
    description: "Enable sending crash reports to telemetry data",
  },
  {
    name: "--loglevel",
    description: "Define log level",
    args: { name: "level", suggestions: logLevels, default: "info" },
  },
  {
    name: "--logfile",
    description:
      "Write all debug logs to a file at the end of the run (default: debug-storybook.log)",
    args: { name: "path", isOptional: true, template: "filepaths" },
  },
];

const configDir = (
  description = "Directory where to load Storybook configurations from"
): Fig.Option => ({
  name: ["-c", "--config-dir"],
  description,
  args: { name: "dir-name", template: "folders" },
});

const packageManager: Fig.Option = {
  name: "--package-manager",
  description: "Force package manager for installing deps",
  args: { name: "type", suggestions: packageManagers },
};

const parser = (name: Fig.SingleOrArray<string>): Fig.Option => ({
  name,
  description: "Jscodeshift parser",
  args: {
    name: "type",
    suggestions: ["babel", "babylon", "flow", "ts", "tsx"],
  },
});

const yes = (description = "Skip prompting the user"): Fig.Option => ({
  name: ["-y", "--yes"],
  description,
});

const quiet: Fig.Option = {
  name: "--quiet",
  description: "Suppress verbose build output",
};

// Shared by `dev` and `build`
const devBuild: Fig.Option[] = [
  configDir(),
  quiet,
  {
    name: "--debug-webpack",
    description: "Display final webpack configurations for debugging purposes",
  },
  {
    name: ["--stats-json", "--webpack-stats-json"],
    description: "Write stats JSON to disk",
    args: { name: "directory", isOptional: true, template: "folders" },
  },
  {
    name: "--preview-url",
    description:
      "Disables the default storybook preview and lets you use your own",
    args: { name: "url" },
  },
  {
    name: "--force-build-preview",
    description: "Build the preview iframe even if you are using --preview-url",
  },
  {
    name: "--docs",
    description: "Build a documentation-only site using addon-docs",
  },
  {
    name: "--preview-only",
    description: "Use the preview without the manager UI",
  },
];

const completionSpec: Fig.Spec = {
  name: "storybook",
  description: "Storybook CLI",
  subcommands: [
    {
      name: "dev",
      description: "Start the Storybook development server",
      options: [
        {
          name: ["-p", "--port"],
          description: "Port to run Storybook",
          args: { name: "number" },
        },
        {
          name: ["-h", "--host"],
          description: "Host to run Storybook",
          args: { name: "string" },
        },
        {
          name: "--exact-port",
          description: "Exit early if the desired port is not available",
        },
        {
          name: "--https",
          description:
            "Serve Storybook over HTTPS. Note: You must provide your own certificate information",
        },
        {
          name: "--ssl-ca",
          description:
            "Provide an SSL certificate authority (comma-separated list, required for a self-signed certificate)",
          dependsOn: ["--https"],
          args: { name: "ca", template: "filepaths" },
        },
        {
          name: "--ssl-cert",
          description: "Provide an SSL certificate (required with --https)",
          dependsOn: ["--https"],
          args: { name: "cert", template: "filepaths" },
        },
        {
          name: "--ssl-key",
          description: "Provide an SSL key (required with --https)",
          dependsOn: ["--https"],
          args: { name: "key", template: "filepaths" },
        },
        { name: "--smoke-test", description: "Exit after successful start" },
        {
          name: "--ci",
          description: "CI mode (skip interactive prompts, don't open browser)",
        },
        {
          name: "--no-open",
          description: "Do not open Storybook automatically in the browser",
        },
        { name: "--no-version-updates", description: "Suppress update check" },
        {
          name: "--initial-path",
          description:
            "URL path to be appended when visiting Storybook for the first time",
          args: { name: "path", isOptional: true },
        },
        ...devBuild,
        ...common,
        { name: "--help", description: "Display help for command" },
      ],
    },
    {
      name: "build",
      description: "Build Storybook as a static web application",
      options: [
        {
          name: ["-o", "--output-dir"],
          description: "Directory where to store built files",
          args: { name: "dir-name", template: "folders" },
        },
        {
          name: "--test",
          description: "Build stories optimized for testing purposes",
        },
        ...devBuild,
        ...common,
        help,
      ],
    },
    {
      name: "index",
      description: "Write the story index as JSON",
      options: [
        {
          name: ["-o", "--output-file"],
          description: "JSON file to output index",
          args: { name: "file-name", template: "filepaths" },
        },
        configDir(),
        quiet,
        ...common,
        help,
      ],
    },
    {
      name: "init",
      description: "Initialize Storybook into your project",
      options: [
        {
          name: "--features",
          description: "Storybook features",
          args: {
            name: "list",
            isVariadic: true,
            suggestions: ["docs", "test", "onboarding", "a11y", "ai"],
          },
        },
        {
          name: "--no-features",
          description: "Disable all features (overrides --features)",
        },
        { name: ["-f", "--force"], description: "Force add Storybook" },
        { name: ["-s", "--skip-install"], description: "Skip installing deps" },
        packageManager,
        { name: "--use-pnp", description: "Enable pnp mode for Yarn 2+" },
        parser("--parser"),
        {
          name: "--type",
          description: "Add Storybook for a specific project type",
          args: {
            name: "type",
            suggestions: [
              "angular",
              "ember",
              "html",
              "nextjs",
              "nuxt",
              "preact",
              "qwik",
              "react",
              "tanstack_react",
              "react_native",
              "react_native_and_rnw",
              "react_native_web",
              "react_scripts",
              "server",
              "solid",
              "svelte",
              "sveltekit",
              "vue3",
              "web_components",
            ],
          },
        },
        yes("Answer yes to all prompts"),
        {
          name: "--builder",
          description: "Builder library",
          args: { name: "type", suggestions: ["webpack5", "vite", "rsbuild"] },
        },
        {
          name: ["-l", "--linkable"],
          description: "Prepare installation for link (contributor helper)",
        },
        {
          name: "--dev",
          description:
            "Launch the development server after initialization (default)",
        },
        {
          name: "--no-dev",
          description:
            "Complete the initialization without launching the development server",
        },
        {
          name: "--agent",
          description:
            "Force agent mode (non-interactive, logs AI setup instructions)",
        },
        {
          name: "--no-agent",
          description:
            "Force disable agent mode even when an AI agent is detected",
        },
        ...common,
        { name: ["-V", "--version"], description: "Output the version number" },
        help,
      ],
    },
    {
      name: "add",
      description: "Add an addon to your Storybook",
      args: { name: "addon" },
      options: [
        packageManager,
        configDir(),
        { name: "--skip-install", description: "Skip installing deps" },
        {
          name: ["-s", "--skip-postinstall"],
          description: "Skip package specific postinstall config modifications",
        },
        yes(),
        { name: "--skip-doctor", description: "Skip doctor check" },
        ...common,
        help,
      ],
    },
    {
      name: "remove",
      description: "Remove an addon from your Storybook",
      args: { name: "addon" },
      options: [
        packageManager,
        configDir(),
        { name: ["-s", "--skip-install"], description: "Skip installing deps" },
        ...common,
        help,
      ],
    },
    {
      name: "upgrade",
      description: "Upgrade your Storybook packages to v10.6.9",
      options: [
        packageManager,
        yes(),
        {
          name: "--features",
          description:
            "Comma-separated list of experimental feature flags to enable during the upgrade",
          args: {
            name: "list",
            suggestions: ["experimentalReview", "experimentalDocgenServer"],
          },
        },
        {
          name: ["-f", "--force"],
          description: "Force the upgrade, skipping autoblockers",
        },
        {
          name: ["-n", "--dry-run"],
          description: "Only check for upgrades, do not install",
        },
        {
          name: ["-s", "--skip-check"],
          description: "Skip postinstall version and automigration checks",
        },
        {
          name: "--skip-automigrations",
          description:
            "Skip running automigrations entirely (only update package versions and install)",
        },
        {
          ...configDir(
            "Directory(ies) where to load Storybook configurations from"
          ),
          args: { name: "dir-name", isVariadic: true, template: "folders" },
        },
        ...common,
        help,
      ],
    },
    {
      name: "info",
      description: "Prints debugging information about the local environment",
      options: [...common, help],
    },
    {
      name: "migrate",
      description: "Run a Storybook codemod migration on your source files",
      args: { name: "migration", isOptional: true, suggestions: codemods },
      options: [
        { name: ["-l", "--list"], description: "List available migrations" },
        {
          name: ["-g", "--glob"],
          description: "Glob for files upon which to apply the migration",
          args: { name: "glob", default: "**/*.js" },
        },
        parser(["-p", "--parser"]),
        configDir(),
        {
          name: ["-n", "--dry-run"],
          description:
            "Verify the migration exists and show the files to which it will be applied",
        },
        {
          name: ["-r", "--rename"],
          description:
            'Rename suffix of matching files after codemod has been applied, e.g. ".js:.ts"',
          args: { name: "from-to" },
        },
        ...common,
        help,
      ],
    },
    {
      name: ["sandbox", "repro"],
      description: "Create a sandbox from a set of possible templates",
      args: { name: "filterValue", isOptional: true },
      options: [
        {
          name: ["-o", "--output"],
          description: "Define an output directory",
          args: { name: "outDir", template: "folders" },
        },
        {
          name: "--no-init",
          description: "Download a template without an initialized Storybook",
        },
        ...common,
        help,
      ],
    },
    {
      name: "link",
      description:
        "Pull down a repro from a URL (or a local directory), link it, and run storybook",
      args: { name: "repo-url-or-directory", template: "folders" },
      options: [
        {
          name: "--local",
          description: "Link a local directory already in your file system",
        },
        { name: "--no-start", description: "Do not start Storybook" },
        ...common,
        help,
      ],
    },
    {
      name: "automigrate",
      description:
        "Check storybook for incompatibilities or migrations and apply fixes",
      args: { name: "fixId", isOptional: true, suggestions: fixIds },
      options: [
        yes(),
        {
          name: ["-n", "--dry-run"],
          description: "Only check for fixes, do not actually run them",
        },
        packageManager,
        { name: ["-l", "--list"], description: "List available migrations" },
        configDir("Directory of Storybook configurations to migrate"),
        { name: ["-s", "--skip-install"], description: "Skip installing deps" },
        {
          name: "--renderer",
          description:
            "The renderer package for the framework Storybook is using",
          args: { name: "renderer-pkg-name" },
        },
        { name: "--skip-doctor", description: "Skip doctor check" },
        {
          name: "--glob",
          description:
            "Glob pattern for story files (for csf-factories codemod)",
          args: { name: "pattern" },
        },
        ...common,
        help,
      ],
    },
    {
      name: "doctor",
      description:
        "Check Storybook for known problems and provide suggestions or fixes",
      options: [
        packageManager,
        configDir("Directory of Storybook configuration"),
        ...common,
        help,
      ],
    },
    {
      name: "ai",
      description: "AI agent helpers for Storybook (use `storybook skills`)",
      deprecated: true,
      subcommands: [
        {
          name: "setup",
          description:
            "Generate setup instructions to write stories for real components (use `storybook skills setup`)",
          deprecated: true,
          options: [
            packageManager,
            configDir("Directory of Storybook configuration"),
          ],
        },
      ],
      options: [
        {
          name: ["-o", "--output"],
          description:
            "Write the prompt output to a file instead of printing it to stdout",
          isPersistent: true,
          args: { name: "path", template: "filepaths" },
        },
        ...[...common, help].map((o) => ({ ...o, isPersistent: true })),
      ],
    },
    {
      name: "tools",
      description:
        "Run the agent tools provided by the target Storybook configuration",
      args: [
        { name: "toolset", isOptional: true },
        { name: "tool", isOptional: true },
        { name: "args", isOptional: true, isVariadic: true },
      ],
      options: [
        {
          name: "--cwd",
          description: "Project directory of the target Storybook",
          args: { name: "path", template: "folders" },
        },
        configDir("Storybook config directory of the target Storybook"),
        {
          name: ["-p", "--port"],
          description:
            "Port of a running Storybook; targets that instance directly",
          args: { name: "number" },
        },
        {
          name: "--attach",
          description:
            "Require attaching to a running Storybook; gate failures are errors",
          exclusiveOn: ["--no-attach"],
        },
        {
          name: "--no-attach",
          description: "Load the project configuration without attaching",
          exclusiveOn: ["--attach"],
        },
        {
          name: "--input",
          description: "Raw JSON object with the tool arguments",
          args: { name: "object" },
        },
        {
          name: "--json",
          description: "Print the tool's structured result data as JSON",
        },
        {
          name: ["-o", "--output"],
          description: "Write the result to a file instead of stdout",
          args: { name: "path", template: "filepaths" },
        },
        ...common,
        {
          name: ["-h", "--help"],
          description:
            "Show every tool of the target Storybook, or one tool with its arguments",
        },
      ],
    },
    {
      name: "skills",
      description: "Agent skills served by the target Storybook configuration",
      args: {
        name: "id",
        isOptional: true,
        suggestions: [
          { name: "stories", description: "Workflow for UI changes" },
          { name: "write-story", description: "How to write stories" },
          { name: "setup", description: "Setup instructions for stories" },
        ],
      },
      options: [
        {
          name: "--cwd",
          description: "Project directory of the target Storybook",
          args: { name: "path", template: "folders" },
        },
        configDir("Storybook config directory of the target Storybook"),
        { name: "--all", description: "Print every skill in full" },
        ...common,
        {
          name: ["-h", "--help"],
          description: "Show this usage and every skill",
        },
      ],
    },
    {
      name: "help",
      description: "Display help for command",
      args: { name: "command", isOptional: true },
    },
  ],
  options: [
    { name: ["-V", "--version"], description: "Output the version number" },
    help,
  ],
};

export default completionSpec;
