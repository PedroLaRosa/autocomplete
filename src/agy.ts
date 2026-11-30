// Antigravity CLI v1.5.20 (latest GitHub release of google-antigravity/antigravity-cli, 2026-11-29). Source:
// antigravity.google/docs/cli/reference.md (flag table), docs/plugins.md, docs/remote-control.md, docs/cli/acp.md,
// CHANGELOG.md at 1.5.20, and subcommand descriptions read from the 1.5.20 binary's strings (it was not run).
// Not listed: short aliases of `--type`, `--env`, `--header` and `--yes`; the binary has them but not their letters.

const pluginsGenerator: Fig.Generator = {
  script: ["agy", "plugin", "list", "--json"],
  postProcess: (output) => {
    try {
      return JSON.parse(output).map((plugin) => ({
        name: plugin.name,
        description: [
          plugin.enabled ? "Enabled" : "Disabled",
          plugin.version,
          plugin.source && `(${plugin.source})`,
        ]
          .filter(Boolean)
          .join(" "),
      }));
    } catch (error) {
      return [];
    }
  },
};

const pluginArg: Fig.Arg = { name: "plugin", generators: pluginsGenerator };
const mcpNameArg: Fig.Arg = { name: "name" };

const dryRun: Fig.Option = {
  name: "--dry-run",
  description: "Show what would change without changing anything",
};

const completionSpec: Fig.Spec = {
  name: "agy",
  description:
    "Antigravity CLI: Google's coding agent for the terminal (runs the Antigravity agent harness)",
  subcommands: [
    {
      name: "acp",
      description: "Start the Agent Client Protocol (ACP) stdio server",
      options: [
        {
          name: "--login",
          description:
            "Sign in before starting so ACP sessions reuse the cached credentials",
        },
      ],
    },
    { name: "agents", description: "List available agents" },
    { name: "models", description: "List available models" },
    { name: "changelog", description: "Show changelog and release notes" },
    { name: "update", description: "Update the CLI to the latest version" },
    {
      name: "conversations",
      description: "Manage saved conversations",
      subcommands: [
        {
          name: "list",
          description: "List saved conversations and disk usage",
        },
        {
          name: "clean",
          description: "Delete old or specific saved conversations",
          args: { name: "conversation-id", isOptional: true, isVariadic: true },
          options: [
            dryRun,
            {
              name: "--older-than",
              description: "Delete conversations older than this age",
              args: { name: "duration" },
            },
            {
              name: "--keep-recent",
              description: "Keep this many of the most recent conversations",
              args: { name: "count" },
            },
            {
              name: "--min-size",
              description: "Only delete conversations at least this large",
              args: { name: "size" },
            },
          ],
        },
        {
          name: "compact",
          description:
            "Shrink idle conversations, keeping the originals as backups",
          options: [
            dryRun,
            {
              name: "--yes",
              description: "Compact without asking for confirmation",
            },
            {
              name: "--undo",
              description: "Restore a compacted conversation from its backup",
              args: { name: "conversation-id" },
              exclusiveOn: ["--delete-backups"],
            },
            {
              name: "--delete-backups",
              description: "Delete compaction backups to free disk space",
              exclusiveOn: ["--undo"],
            },
          ],
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP servers in your user-level mcp_config.json",
      subcommands: [
        {
          name: "add",
          description: "Add or update an MCP server configuration",
          options: [
            {
              name: "--type",
              description: "Server type",
              args: { name: "type", suggestions: ["stdio", "http"] },
            },
            {
              name: "--env",
              description: "Environment variable for a stdio server",
              isRepeatable: true,
              args: { name: "KEY=VALUE" },
            },
            {
              name: "--header",
              description: "HTTP header for an http server",
              isRepeatable: true,
              args: { name: "Header: value" },
            },
          ],
          args: [mcpNameArg, { name: "command-or-url", isCommand: true }],
        },
        {
          name: "remove",
          description: "Remove an MCP server configuration",
          args: mcpNameArg,
        },
        { name: "list", description: "List all configured MCP servers" },
        {
          name: "enable",
          description: "Enable an MCP server",
          args: mcpNameArg,
        },
        {
          name: "disable",
          description: "Disable an MCP server",
          args: mcpNameArg,
        },
      ],
    },
    {
      name: "plugin",
      description: "Install, inspect, validate and manage plugins",
      subcommands: [
        {
          name: "install",
          description:
            "Install a plugin from a marketplace, a GitHub URL or a local folder",
          args: {
            name: "plugin",
            description: "<plugin>@<marketplace>, a GitHub URL or a path",
            template: "folders",
            suggestions: [
              "@antigravity-plugins-official",
              "@antigravity-plugins-partners",
            ],
          },
        },
        {
          name: "uninstall",
          description: "Uninstall a plugin",
          args: pluginArg,
        },
        { name: "enable", description: "Enable a plugin", args: pluginArg },
        {
          name: "disable",
          description: "Disable a plugin without removing it",
          args: pluginArg,
        },
        {
          name: "list",
          description:
            "List installed plugins with version, source and components",
          options: [{ name: "--json", description: "Output a JSON array" }],
        },
        {
          name: "import",
          description: "Import extensions and plugins from other agents",
          args: {
            name: "source",
            isOptional: true,
            suggestions: [
              { name: "gemini", description: "Gemini CLI extensions" },
              { name: "claude", description: "Claude Code plugins" },
            ],
          },
        },
        {
          name: "validate",
          description: "Validate a plugin before installing or publishing it",
          args: {
            name: "plugin",
            description: "Plugin folder, plugin.json, .zip file or URL",
            template: ["folders", "filepaths"],
          },
          options: [
            { name: "--strict", description: "Treat warnings as errors" },
            { name: "--json", description: "Output machine-readable findings" },
          ],
        },
      ],
    },
    {
      name: "remote-control",
      description: "Run the CLI as a background Remote Control service",
      subcommands: [
        {
          name: "start",
          description: "Register and start the remote-control daemon",
          options: [
            {
              name: "--name",
              description:
                "Machine label shown in the Remote Control dashboard",
              args: { name: "label" },
            },
            {
              name: "--session",
              description: "Scope the service to your active login session",
            },
          ],
        },
        {
          name: "status",
          description: "Show the daemon's status and instance name",
        },
        { name: "stop", description: "Stop the daemon and unregister it" },
        {
          name: "serve",
          description: "Run the daemon in the foreground",
          hidden: true,
        },
      ],
    },
  ],
  options: [
    {
      name: "--mode",
      description: "Execution mode for this session",
      args: { name: "mode", suggestions: ["accept-edits", "auto", "plan"] },
    },
    {
      name: "--model",
      description: "Model for this session (see `agy models`)",
      args: { name: "model" },
    },
    {
      name: "--effort",
      description: "Reasoning effort for this session, depending on the model",
      args: {
        name: "effort",
        suggestions: ["low", "medium", "high", "xhigh", "max"],
      },
    },
    {
      name: "--agent",
      description: "Agent for this session (see `agy agents`)",
      args: { name: "agent" },
    },
    {
      name: "--add-dir",
      description: "Add a directory to the workspace",
      isRepeatable: true,
      args: { name: "path", template: "folders" },
    },
    {
      name: ["-c", "--continue"],
      description: "Continue the most recent conversation",
    },
    {
      name: ["-r", "--resume", "--conversation"],
      description: "Resume a previous conversation by ID",
      args: { name: "conversation-id" },
    },
    {
      name: ["-i", "--prompt-interactive"],
      description:
        "Run an initial prompt interactively and continue the session",
      args: { name: "prompt" },
      exclusiveOn: ["-p", "--print", "--prompt"],
    },
    {
      name: ["-p", "--print", "--prompt"],
      description:
        "Run a single prompt in headless mode and print the response",
      args: { name: "prompt", isOptional: true },
      exclusiveOn: ["-i", "--prompt-interactive"],
    },
    {
      name: "--output-format",
      description: "Output format for print mode",
      args: {
        name: "format",
        default: "text",
        suggestions: ["text", "json", "stream-json"],
      },
    },
    {
      name: "--input-format",
      description: "Input format for print mode",
      args: {
        name: "format",
        default: "text",
        suggestions: ["text", "stream-json"],
      },
    },
    {
      name: "--json-schema",
      description:
        "JSON schema string or file enforcing structured output in print mode",
      args: { name: "schema", template: "filepaths" },
    },
    {
      name: "--print-timeout",
      description:
        "Time limit for print mode (0 waits until the turn completes)",
      args: { name: "duration", default: "0s" },
    },
    {
      name: "--disable-slash-commands",
      description: "Disable slash command and skill expansion in print mode",
    },
    {
      name: "--sandbox",
      description: "Run in a terminal sandbox with OS containment restrictions",
    },
    {
      name: "--dangerously-skip-permissions",
      description:
        "Auto-approve all tool permission requests without prompting",
    },
    {
      name: "--remote-control",
      description:
        "Create a Remote Control connection for this session on startup",
    },
    {
      name: "--remote-agent",
      description: "Run this session's conversations on Remote Agents",
    },
    {
      name: "--project",
      description: "Project ID or name for this session",
      args: { name: "project" },
    },
    {
      name: "--new-project",
      description: "Create a new project for this session",
    },
    {
      name: "--settings",
      description: "Settings JSON file for this session",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--log-file",
      description: "Override the CLI log file path",
      args: { name: "path", template: "filepaths" },
    },
    { name: "--version", description: "Show the CLI version" },
  ],
};

export default completionSpec;
