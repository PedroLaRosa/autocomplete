// Antigravity CLI v1.5.24 (latest GitHub release of google-antigravity/antigravity-cli, 2026-12-04). Source:
// `agy --help` of the 1.5.24 linux-x64 binary (root flags and subcommands), the subcommand flag names, short aliases
// and help text read statically from that binary (subcommands were not run), and CHANGELOG.md at 1.5.24.
// Not listed: internal flags (`acp --worker`, `update --bg-updater`) and root flags that `agy --help` does not show.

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

const conversationIdsArg: Fig.Arg = {
  name: "conversation-id",
  isOptional: true,
  isVariadic: true,
};

const dryRun: Fig.Option = {
  name: "--dry-run",
  description: "Preview matched conversations without modifying disk",
};

const yes: Fig.Option = {
  name: ["-y", "--yes"],
  description: "Skip confirmation prompt",
};

const outputFormat: Fig.Option = {
  name: "--output-format",
  description: "Output format",
  args: {
    name: "format",
    default: "text",
    suggestions: ["text", "json", "stream-json"],
  },
};

const subcommandNames = [
  "acp",
  "agents",
  "changelog",
  "conversations",
  "install",
  "mcp",
  "mic-serve",
  "models",
  "plugin",
  "remote-control",
  "update",
  "usage",
];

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
            "Log in with Google interactively, then exit (ACP terminal auth)",
        },
        {
          name: "--agent",
          description: "Agent for the ACP session",
          args: { name: "agent" },
        },
        {
          name: "--add-dir",
          description: "Add a directory to the workspace",
          isRepeatable: true,
          args: { name: "path", template: "folders" },
        },
        {
          name: "--sandbox",
          description: "Run in a sandbox with terminal restrictions enabled",
        },
        {
          name: "--dangerously-skip-permissions",
          description: "Auto-approve all tool permission requests",
        },
        {
          name: "--process-per-session",
          description: "Serve each session from an isolated worker process",
        },
        {
          name: "--log-file",
          description: "Override the ACP log file path",
          args: { name: "path", template: "filepaths" },
        },
      ],
    },
    {
      name: ["agents", "agent"],
      description: "List available agents",
      options: [outputFormat],
    },
    {
      name: "models",
      description: "List available models",
      options: [outputFormat],
    },
    {
      name: "usage",
      description: "Show account quota usage",
      options: [
        outputFormat,
        { name: "--json", description: "Shorthand for --output-format json" },
      ],
    },
    { name: "changelog", description: "Show changelog and release notes" },
    { name: "update", description: "Update the CLI to the latest version" },
    {
      name: "install",
      description: "Configure environment paths and shell settings",
      options: [
        {
          name: "--skip-path",
          description: "Skip appending the CLI to PATH in shell profiles",
        },
        {
          name: "--skip-aliases",
          description: "Skip purging aliases from shell profiles",
        },
        {
          name: "--dir",
          description: "Custom directory to configure PATH for",
          args: { name: "path", template: "folders" },
        },
      ],
    },
    {
      name: "mic-serve",
      description: "Serve this machine's microphone to a CLI on another host",
      options: [
        {
          name: "--addr",
          description: "Address to listen on; keep it on loopback",
          args: { name: "host:port", default: "127.0.0.1:4713" },
        },
      ],
    },
    {
      name: "help",
      description: "Show help for subcommands",
      args: {
        name: "subcommand",
        isOptional: true,
        suggestions: subcommandNames,
      },
    },
    {
      name: "conversations",
      description: "Manage saved conversations",
      subcommands: [
        {
          name: "list",
          description: "List saved conversations and disk usage",
          options: [
            {
              name: "--limit",
              description: "Maximum conversations to show (0 for all)",
              args: { name: "count" },
            },
            {
              name: "--sort",
              description: "Sort order",
              args: { name: "order", suggestions: ["size", "age"] },
            },
          ],
        },
        {
          name: "clean",
          description: "Delete old or specific saved conversations",
          args: conversationIdsArg,
          options: [
            dryRun,
            yes,
            {
              name: "--older-than",
              description: "Match conversations older than duration",
              args: { name: "duration", suggestions: ["30d", "2w", "24h"] },
            },
            {
              name: "--keep-recent",
              description:
                "Always keep the N most recently modified conversations",
              args: { name: "count" },
            },
            {
              name: "--min-size",
              description: "Match conversations at least this size",
              args: { name: "size", suggestions: ["50MB", "1GB"] },
            },
          ],
        },
        {
          name: "compact",
          description:
            "Shrink idle conversations, keeping the originals as backups",
          args: conversationIdsArg,
          options: [
            dryRun,
            yes,
            {
              name: "--undo",
              description:
                "Restore the given conversations from their pre-compact backups",
              exclusiveOn: ["--delete-backups"],
            },
            {
              name: "--delete-backups",
              description:
                "Delete pre-compact backups (all, or only the given IDs)",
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
              name: ["-t", "--type"],
              description: "Server type (detected from the URL when omitted)",
              args: { name: "type", suggestions: ["stdio", "http"] },
            },
            {
              name: ["-e", "--env"],
              description: "Environment variable for a stdio server",
              isRepeatable: true,
              args: { name: "KEY=VALUE" },
              exclusiveOn: ["-H", "--header"],
            },
            {
              name: ["-H", "--header"],
              description: "HTTP header for an http server",
              isRepeatable: true,
              args: { name: "Key: Value" },
              exclusiveOn: ["-e", "--env"],
            },
          ],
          args: [
            { ...mcpNameArg, description: "Unique name for the server" },
            {
              name: "command-or-url",
              description:
                "Executable for a stdio server, or the URL for an http server",
              isCommand: true,
            },
          ],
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
      name: ["plugin", "plugins"],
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
          options: [
            {
              name: "--force",
              description: "Re-import plugins that were already imported",
            },
          ],
        },
        {
          name: "validate",
          description: "Validate a plugin before installing or publishing it",
          args: {
            name: "target",
            description:
              "Plugin folder, plugin.json, .zip file or URL, or a marketplace.json (default: the current directory)",
            isOptional: true,
            template: ["folders", "filepaths"],
          },
          options: [
            { name: "--strict", description: "Also fail on warnings" },
            { name: "--json", description: "Print the report as JSON" },
          ],
        },
        {
          name: "link",
          description: "Generate a link to a marketplace",
          args: [
            { name: "marketplace" },
            { name: "target", template: "folders" },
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
                "Set this machine's instance name shown in Remote Control",
              args: { name: "label" },
            },
            {
              name: "--session",
              description:
                "Register the daemon login-scoped (stops at logout) instead of starting at boot",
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
      description:
        "Input format for print mode (stream-json needs --output-format stream-json)",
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
      description:
        "Run this session's conversations on remote agents (--project names a remote project)",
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
      description:
        "Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path",
      args: { name: "json-or-file", template: "filepaths" },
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
