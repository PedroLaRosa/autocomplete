// Antigravity CLI v1.5.24 (latest GitHub release of google-antigravity/antigravity-cli, 2026-12-04). Source:
// antigravity.google/docs (cli/reference, cli/headless, cli/conversations, ide/extensions/acp, mcp, plugins,
// remote-control, install, cli/commands/voice), CHANGELOG.md at 1.5.24 (`usage`, `--settings`, `-r`, `--force`,
// `start --session`) and `agy --help` / `agy help <subcommand>` of the 1.5.24 linux-x64 binary. Only in the
// binary's help text (and the install scripts), not the docs: `install --dir` and `plugin link`.
// Not listed: internal or undocumented flags (`acp --worker`, `acp --stdio`, `update --bg-updater`), root flags
// that neither `agy --help` nor the docs list (`--include-default-customizations`, `--remote-control-name`), and
// `--output-format` after `agents`/`models` (1.5.24 rejects it there; use the root flag before the subcommand).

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
  description: "Full conversation IDs or unambiguous ID prefixes",
  isOptional: true,
  isVariadic: true,
};

const dryRun: Fig.Option = {
  name: "--dry-run",
  description: "Preview matched conversations without modifying disk",
};

const yes: Fig.Option = {
  name: ["-y", "--yes"],
  description: "Skip the interactive [y/N] confirmation prompt",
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
          name: "--add-dir",
          description: "Add a directory to the workspace",
          isRepeatable: true,
          args: { name: "path", template: "folders" },
        },
        {
          name: "--agent",
          description: "Agent to use for ACP sessions (see `agy agents`)",
          args: { name: "agent" },
        },
        {
          name: "--sandbox",
          description: "Run with terminal sandbox restrictions enabled",
        },
        {
          name: "--dangerously-skip-permissions",
          description: "Auto-approve all tool permission requests",
        },
        {
          name: "--process-per-session",
          description:
            "Serve each session from an isolated worker process (required for HTTP MCP servers your editor configures)",
        },
        {
          name: "--ide-mcp-port",
          description:
            "Port of the editor's MCP server, to expose its tools to the agent (requires nc on PATH)",
          args: { name: "port" },
        },
        {
          name: "--login",
          description:
            "Sign in with Google interactively in the terminal by pasting a code, then exit",
        },
        {
          name: "--log-file",
          description: "Write the ACP server log to this path",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--disable-telemetry",
          description: "Disable telemetry for this server",
        },
      ],
    },
    { name: ["agents", "agent"], description: "List available custom agents" },
    { name: "models", description: "List available models" },
    {
      name: "usage",
      description: "Show account quota usage",
      options: [
        outputFormat,
        { name: "--json", description: "Shorthand for --output-format json" },
      ],
    },
    { name: "changelog", description: "Show changelog and release notes" },
    {
      name: "update",
      description: "Update Antigravity CLI to the latest version",
    },
    {
      name: "install",
      description: "Configure environment paths and shell settings",
      options: [
        {
          name: "--skip-path",
          description: "Bypass shell profile PATH appending",
        },
        {
          name: "--skip-aliases",
          description:
            "Bypass shell profile alias purging (legacy agy or antigravity aliases)",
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
      description:
        "Serve this machine's microphone to an Antigravity CLI session on another host",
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
      description: "List, clean, and compact saved conversations",
      subcommands: [
        {
          name: "list",
          description:
            "List saved conversations, their disk usage and whether they are open",
          options: [
            {
              name: "--limit",
              description: "Maximum number of conversations to display",
              args: {
                name: "count",
                default: "20",
                suggestions: [{ name: "0", description: "Show all" }],
              },
            },
            {
              name: "--sort",
              description: "Sort order",
              args: {
                name: "order",
                default: "size",
                suggestions: [
                  { name: "size", description: "Largest first" },
                  { name: "age", description: "Oldest first" },
                ],
              },
            },
          ],
        },
        {
          name: "clean",
          description:
            "Delete saved conversations by age, recency, disk size or ID",
          args: {
            ...conversationIdsArg,
            description:
              "Conversation IDs or unambiguous prefixes (not combined with rule filters)",
          },
          options: [
            dryRun,
            yes,
            {
              name: "--older-than",
              description: "Match conversations older than this duration",
              args: { name: "duration", suggestions: ["30d", "2w", "24h"] },
            },
            {
              name: "--keep-recent",
              description:
                "Always keep the N most recently modified main conversations",
              args: { name: "count", default: "0" },
            },
            {
              name: "--min-size",
              description:
                "Match conversations whose combined on-disk footprint is at least this size",
              args: { name: "size", suggestions: ["50MB", "500KB", "1GB"] },
            },
          ],
        },
        {
          name: "compact",
          description:
            "Shrink large idle conversation databases, keeping the originals as backups",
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
                "Permanently delete pre-compact backups (all, or only the given IDs)",
              exclusiveOn: ["--undo"],
            },
          ],
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP servers in ~/.gemini/config/mcp_config.json",
      subcommands: [
        {
          name: "add",
          description: "Add or update an MCP server",
          options: [
            {
              name: ["-t", "--type"],
              description:
                "Transport type (http:// and https:// targets are detected as http)",
              args: {
                name: "type",
                default: "stdio",
                suggestions: ["stdio", "http"],
              },
            },
            {
              name: ["-e", "--env"],
              description:
                "Set an environment variable for a local stdio server",
              isRepeatable: true,
              args: { name: "KEY=VALUE" },
              exclusiveOn: ["-H", "--header"],
            },
            {
              name: ["-H", "--header"],
              description:
                "Attach an HTTP request header to a remote http server",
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
          description: "Remove a configured MCP server",
          args: mcpNameArg,
        },
        {
          name: "list",
          description:
            "List configured MCP servers with their transport type, status and command or URL",
        },
        {
          name: "enable",
          description: "Enable a disabled MCP server",
          args: mcpNameArg,
        },
        {
          name: "disable",
          description: "Disable an MCP server without deleting its entry",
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
            description:
              "<plugin>[@<marketplace>] (default antigravity-plugins-official), a GitHub URL or a path",
            template: "folders",
            suggestions: [
              "@antigravity-plugins-official",
              "@antigravity-plugins-partners",
            ],
          },
        },
        {
          name: "uninstall",
          description: "Uninstall a plugin and remove its files",
          args: pluginArg,
        },
        { name: "enable", description: "Enable a plugin", args: pluginArg },
        {
          name: "disable",
          description: "Disable a plugin without removing its files",
          args: pluginArg,
        },
        {
          name: "list",
          description:
            "List installed plugins with state, version, source and components",
          options: [
            {
              name: "--json",
              description:
                "Output a JSON array with component names and install paths",
            },
          ],
        },
        {
          name: "import",
          description: "Import extensions from Gemini CLI or Claude Code",
          args: {
            name: "source",
            description: "Agent to import from, or a directory path",
            isOptional: true,
            template: "folders",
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
            { name: "--strict", description: "Treat warnings as errors" },
            {
              name: "--json",
              description: "Print the validation report as JSON",
            },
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
      description: "Manage the Remote Control background daemon",
      subcommands: [
        {
          name: "start",
          description: "Register and start the daemon",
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
      description: "Set the agent execution mode for this session",
      args: {
        name: "mode",
        suggestions: [
          {
            name: "accept-edits",
            description: "Auto-approve workspace file edits",
          },
          {
            name: "auto",
            description:
              "Auto-approve edits and safe commands (needs the terminal sandbox)",
          },
          {
            name: "plan",
            description: "Research and outline steps before writing code",
          },
        ],
      },
    },
    {
      name: "--model",
      description: "Select the model for this session (see `agy models`)",
      args: { name: "model" },
    },
    {
      name: "--effort",
      description:
        "Set the reasoning effort for this session, depending on the model",
      args: {
        name: "effort",
        suggestions: ["low", "medium", "high", "xhigh", "max"],
      },
    },
    {
      name: "--agent",
      description: "Select the agent for this session (see `agy agents`)",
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
        "Run a single prompt non-interactively in headless mode and print the response",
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
        "JSON schema string or path to a schema file to enforce structured output in print mode",
      args: { name: "schema", template: "filepaths" },
    },
    {
      name: "--print-timeout",
      description:
        "Optional time limit for print mode (0 waits until the turn completes)",
      args: { name: "duration", default: "0s" },
    },
    {
      name: "--disable-slash-commands",
      description: "Disable slash command and skill expansion in print mode",
    },
    {
      name: "--sandbox",
      description:
        "Run in a terminal sandbox with OS containment restrictions enabled",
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
        "Run this session's conversations on Remote Agents (in the --project remote project if given)",
    },
    {
      name: "--project",
      description: "Project ID or project name for this session",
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
