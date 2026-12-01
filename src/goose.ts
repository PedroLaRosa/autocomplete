// goose v1.61.1 (latest GitHub release of block/goose, same as Homebrew block-goose-cli, 2026-12-01). Source: `goose help <cmd>` on
// every subcommand of the macOS arm64 release binary, `goose completion fish` (lists hidden commands and flags), and the clap
// definitions in crates/goose-cli/src/cli.rs at the v1.61.1 tag.
// This is Block's goose AI agent, not pressly/goose (database migrations), which installs a binary with the same name.
// Not listed: `goose roam` and `serve --roam` (behind the "roaming" cargo feature, absent from release builds).
// Hidden but accepted: validate-extensions, mcp-probe, term log, run --scheduled-job-id, --id (alias of --session-id and
// --schedule-id), session list -p (alias of -w).
// Providers are the ones `--help` names; the full list (dozens, many declarative) has no list command. ponytail: re-check on sync.
// Builtin names baked from crates/goose/src/agents/platform_extensions and goose-mcp McpCommand at v1.61.1. ponytail: re-bake on sync.

const sessionGenerator = (field: "id" | "name"): Fig.Generator => ({
  script: ["goose", "session", "list", "--format", "json", "--limit", "50"],
  postProcess: (out) => {
    try {
      return (JSON.parse(out) as { id: string; name: string }[]).map((s) => ({
        name: s[field],
        description: field === "id" ? s.name : s.id,
      }));
    } catch {
      return [];
    }
  },
});

const mcpServers = [
  "autovisualiser",
  "computercontroller",
  "memory",
  "tutorial",
];

const builtins = [
  "developer",
  "analyze",
  "todo",
  "apps",
  "chatrecall",
  "extensionmanager",
  "summon",
  "summarize",
  "code_execution",
  "tom",
  ...mcpServers,
];

const providers = [
  "openai",
  "anthropic",
  "ollama",
  "databricks",
  "gemini-cli",
  "claude-code",
];

const withBuiltin: Fig.Option = {
  name: "--with-builtin",
  description:
    "Add builtin extensions by name (e.g., 'developer' or multiple: 'developer,github')",
  isRepeatable: true,
  args: { name: "name", suggestions: builtins },
};

const enableScheduler: Fig.Option = {
  name: "--enable-scheduler",
  description: "Enable scheduled recipe execution",
};

const sessionIdNames = ["--session-id", "--id"];

// Clap group: at most one of --name, --session-id, --path
const identifierOptions: Fig.Option[] = [
  {
    name: ["-n", "--name"],
    description: "Name for the chat session (e.g., 'project-x')",
    exclusiveOn: [...sessionIdNames, "--path"],
    args: { name: "name", generators: sessionGenerator("name") },
  },
  {
    name: sessionIdNames,
    description: "Session ID (e.g., '20250921_143022')",
    exclusiveOn: ["-n", "--name", "--path"],
    args: { name: "session_id", generators: sessionGenerator("id") },
  },
  {
    name: "--path",
    description: "Legacy: Path for the chat session",
    exclusiveOn: ["-n", "--name", ...sessionIdNames],
    args: { name: "path", template: "filepaths" },
  },
];

const sessionOptions: Fig.Option[] = [
  {
    name: "--debug",
    description: "Enable debug output mode with full content and no truncation",
  },
  {
    name: "--max-tool-repetitions",
    description: "Maximum number of consecutive identical tool calls allowed",
    args: { name: "number" },
  },
  {
    name: "--max-turns",
    description:
      "Maximum number of turns allowed without user input (default: 1000)",
    args: { name: "number" },
  },
  {
    name: "--container",
    description: "Docker container ID to run extensions inside",
    args: { name: "container_id" },
  },
];

const extensionOptions: Fig.Option[] = [
  {
    name: "--with-extension",
    description:
      "Add stdio extensions (format: '[name:]ENV1=val1 ENV2=val2 command args...')",
    isRepeatable: true,
    args: { name: "command" },
  },
  {
    name: "--with-streamable-http-extension",
    description:
      "Add streamable HTTP extensions (format: 'url...' or 'url... timeout=100')",
    isRepeatable: true,
    args: { name: "url" },
  },
  withBuiltin,
  {
    name: "--no-profile",
    description:
      "Don't load your default extensions, only use CLI-specified extensions",
  },
];

const modelOptions: Fig.Option[] = [
  {
    name: "--provider",
    description:
      "Specify the LLM provider to use (overrides GOOSE_PROVIDER for this run)",
    args: { name: "provider", suggestions: providers },
  },
  {
    name: "--model",
    description:
      "Specify the model to use (overrides GOOSE_MODEL for this run)",
    args: { name: "model" },
  },
];

const formatOption = (
  names: string | string[],
  formats: string[],
  dflt: string
): Fig.Option => ({
  name: names,
  description: `Output format (${formats.join(", ")})`,
  args: { name: "format", suggestions: formats, default: dflt },
});

const outputFile: Fig.Option = {
  name: ["-o", "--output"],
  description: "Output file path (default: stdout)",
  args: { name: "output", template: "filepaths" },
};

const recipeParam: Fig.Option = {
  name: ["-p", "--param"],
  description:
    "Recipe parameter in key=value format (can be specified multiple times)",
  isRepeatable: true,
  args: { name: "KEY=VALUE" },
};

const recipeNameArg = (description: string): Fig.Arg => ({
  name: "recipe_name",
  description,
  template: "filepaths",
});

const scheduleId = (description: string): Fig.Option => ({
  name: ["--schedule-id", "--id"],
  description,
  isRequired: true,
  args: { name: "schedule_id" },
});

const gatewayType = (description: string): Fig.Arg => ({
  name: "gateway_type",
  description,
  suggestions: ["telegram"],
});

const resumeNames = ["-r", "--resume"];

const sessionSubcommands: Fig.Subcommand[] = [
  {
    name: "list",
    description: "List all available sessions",
    options: [
      formatOption(["-f", "--format"], ["text", "json"], "text"),
      {
        name: "--ascending",
        description: "Sort by date in ascending order (oldest first)",
      },
      {
        name: ["-w", "-p", "--working_dir"],
        description: "Filter sessions by working directory",
        args: { name: "working_dir", template: "folders" },
      },
      {
        name: ["-l", "--limit"],
        description: "Limit the number of results",
        args: { name: "limit" },
      },
    ],
  },
  {
    name: "remove",
    description:
      "Remove sessions; runs interactively if no ID, name or regex is provided",
    options: [
      ...identifierOptions,
      {
        name: ["-r", "--regex"],
        description: "Regex for removing matched sessions",
        args: { name: "regex" },
      },
    ],
  },
  {
    name: "export",
    description: "Export a session",
    options: [
      ...identifierOptions,
      outputFile,
      formatOption(
        "--format",
        ["markdown", "json", "yaml", "html"],
        "markdown"
      ),
    ],
  },
  {
    name: "import",
    description:
      "Import a session from JSON or a Claude Code / Codex / Pi .jsonl",
    args: {
      name: "input",
      description:
        "Path to a goose session export, or a Claude Code, Codex, or Pi .jsonl transcript",
      template: "filepaths",
    },
  },
  {
    name: "diagnostics",
    description: "Generate diagnostics for a session",
    options: [
      ...identifierOptions,
      { ...outputFile, description: "Output file path" },
    ],
  },
  {
    name: "rename",
    description: "Rename a session",
    options: [
      {
        name: sessionIdNames,
        description:
          "Session ID to rename (e.g., '20250921_143022'); prompts interactively if omitted",
        args: { name: "session_id", generators: sessionGenerator("id") },
      },
      {
        name: ["-n", "--new-name"],
        description: "New name for the session",
        isRequired: true,
        args: { name: "new_name" },
      },
    ],
  },
];

const scheduleSubcommands: Fig.Subcommand[] = [
  {
    name: "add",
    description: "Add a new scheduled job",
    options: [
      scheduleId("Unique ID for the recurring scheduled job"),
      {
        name: "--cron",
        description: "Cron expression for the schedule",
        isRequired: true,
        args: {
          name: "cron",
          suggestions: [
            { name: "0 * * * *", description: "Every hour at minute 0" },
            { name: "0 */2 * * *", description: "Every 2 hours" },
            { name: "@hourly", description: "Every hour (shorthand)" },
            { name: "0 9 * * *", description: "Every day at 9:00 AM" },
            { name: "0 9 * * 1", description: "Every Monday at 9:00 AM" },
            {
              name: "0 0 1 * *",
              description: "First day of every month at midnight",
            },
          ],
        },
      },
      {
        name: "--recipe-source",
        description:
          "Recipe source (path to file, or base64 encoded recipe string)",
        isRequired: true,
        args: { name: "recipe_source", template: "filepaths" },
      },
      {
        name: "--params",
        description:
          "Recipe parameter in KEY=VALUE format (can be specified multiple times)",
        isRepeatable: true,
        args: { name: "KEY=VALUE" },
      },
    ],
  },
  { name: "list", description: "List all scheduled jobs" },
  {
    name: "remove",
    description: "Remove a scheduled job by ID",
    options: [
      scheduleId(
        "ID of the scheduled job to remove (removes the recurring schedule)"
      ),
    ],
  },
  {
    name: "sessions",
    description: "List sessions created by a specific schedule",
    options: [
      scheduleId("ID of the schedule"),
      {
        name: ["-l", "--limit"],
        description: "Maximum number of sessions to return",
        args: { name: "limit" },
      },
    ],
  },
  {
    name: "run-now",
    description: "Run a scheduled job immediately",
    options: [scheduleId("ID of the schedule to run")],
  },
  {
    name: "services-status",
    description: "Check status of scheduler services",
    deprecated: { description: "No external scheduler services are needed" },
  },
  {
    name: "services-stop",
    description: "Stop scheduler services",
    deprecated: { description: "No external scheduler services are needed" },
  },
  { name: "cron-help", description: "Show cron expression examples and help" },
];

const subcommands: Fig.Subcommand[] = [
  { name: "configure", description: "Configure goose settings" },
  {
    name: "info",
    description: "Display goose information",
    options: [
      {
        name: ["-v", "--verbose"],
        description: "Show verbose information including config.yaml",
      },
      {
        name: "--check",
        description: "Test provider connection and show status",
      },
    ],
  },
  { name: "doctor", description: "Check that your Goose setup is working" },
  {
    name: "mcp",
    description: "Run one of the mcp servers bundled with goose",
    args: { name: "server", suggestions: mcpServers },
  },
  {
    name: "acp",
    description: "Run goose as an ACP agent server on stdio",
    options: [withBuiltin, enableScheduler],
  },
  {
    name: "serve",
    description: "Start ACP server over HTTP and WebSocket",
    options: [
      {
        name: "--host",
        description: "Host to bind",
        args: { name: "host", default: "127.0.0.1" },
      },
      {
        name: "--port",
        description: "Port to bind",
        args: { name: "port", default: "3284" },
      },
      { name: "--tls", description: "Serve ACP over TLS" },
      {
        name: "--tls-cert-path",
        description: "TLS certificate path",
        args: { name: "path", template: "filepaths" },
      },
      {
        name: "--tls-key-path",
        description: "TLS private key path",
        args: { name: "path", template: "filepaths" },
      },
      {
        name: "--platform",
        description: "Platform to report",
        args: {
          name: "platform",
          suggestions: ["cli", "desktop"],
          default: "cli",
        },
      },
      withBuiltin,
      {
        name: "--dangerously-unauthenticated",
        description:
          "Start the ACP endpoint without requiring GOOSE_SERVER__SECRET_KEY",
      },
      {
        name: "--allowed-origin",
        description:
          "Allow an exact Origin value for ACP CORS; replaces the default loopback origins",
        isRepeatable: true,
        args: { name: "origin" },
      },
      enableScheduler,
    ],
  },
  {
    name: ["session", "s"],
    description: "Start or resume interactive chat sessions",
    subcommands: sessionSubcommands,
    options: [
      ...identifierOptions,
      {
        name: resumeNames,
        description:
          "Resume a previous session (last used or specified by --name/--session-id)",
      },
      {
        name: "--fork",
        description:
          "Fork a previous session (creates new session with copied history)",
        dependsOn: resumeNames,
      },
      {
        name: "--edit",
        description: "Edit the session conversation in $EDITOR before starting",
        dependsOn: resumeNames,
      },
      {
        name: "--history",
        description: "Show previous messages when resuming a session",
        dependsOn: resumeNames,
      },
      {
        name: "--system",
        description: "Additional system prompt to customize agent behavior",
        args: { name: "text" },
      },
      ...sessionOptions,
      ...extensionOptions,
      ...modelOptions,
    ],
  },
  {
    name: "run",
    description: "Execute commands from an instruction file or stdin",
    options: [
      {
        name: ["-i", "--instructions"],
        description:
          "Path to instruction file containing commands; use - for stdin",
        exclusiveOn: ["-t", "--text", "--recipe"],
        args: { name: "file", template: "filepaths", suggestions: ["-"] },
      },
      {
        name: ["-t", "--text"],
        description: "Input text to provide to goose directly",
        exclusiveOn: ["-i", "--instructions", "--recipe"],
        args: { name: "text" },
      },
      {
        name: "--recipe",
        description:
          "Recipe name or full path of the recipe file (use --explain to see recipe details)",
        exclusiveOn: ["-i", "--instructions", "-t", "--text", "--system"],
        args: { name: "recipe", template: "filepaths" },
      },
      {
        name: "--system",
        description: "Additional system prompt to customize agent behavior",
        exclusiveOn: ["--recipe"],
        args: { name: "text" },
      },
      {
        name: "--params",
        description:
          "Recipe parameters (e.g., --params username=alice --params channel_name=goose-channel)",
        isRepeatable: true,
        args: { name: "KEY=VALUE" },
      },
      {
        name: "--sub-recipe",
        description:
          "Sub-recipe name or file path (can be specified multiple times)",
        isRepeatable: true,
        args: { name: "recipe", template: "filepaths" },
      },
      {
        name: "--explain",
        description: "Show the recipe title, description, and parameters",
      },
      {
        name: "--render-recipe",
        description: "Print the rendered recipe instead of running it",
      },
      ...identifierOptions,
      {
        name: ["-s", "--interactive"],
        description:
          "Continue in interactive mode after processing initial input",
      },
      {
        name: "--no-session",
        description: "Run without storing a session file",
        exclusiveOn: [...resumeNames, "-n", "--name", "--path"],
      },
      { name: resumeNames, description: "Resume from a previous run" },
      {
        name: "--stats",
        description: "Print generation statistics after the run completes",
      },
      {
        name: "--scheduled-job-id",
        description:
          "ID of the scheduled job that triggered this execution (internal use)",
        hidden: true,
        args: { name: "id" },
      },
      ...sessionOptions,
      ...extensionOptions,
      {
        name: ["-q", "--quiet"],
        description:
          "Quiet mode; suppress non-response output, printing only the model response to stdout",
      },
      formatOption("--output-format", ["text", "json", "stream-json"], "text"),
      ...modelOptions,
    ],
  },
  {
    name: "recipe",
    description: "Recipe utilities for validation and deeplinking",
    subcommands: [
      {
        name: "validate",
        description: "Validate a recipe",
        args: recipeNameArg(
          "Recipe name or full path to the recipe file to validate"
        ),
      },
      {
        name: "deeplink",
        description: "Generate a deeplink for a recipe",
        options: [recipeParam],
        args: recipeNameArg(
          "Recipe name or full path to the recipe file to generate a deeplink for"
        ),
      },
      {
        name: "open",
        description: "Open a recipe in Goose Desktop",
        options: [recipeParam],
        args: recipeNameArg("Recipe name or full path to the recipe file"),
      },
      {
        name: "list",
        description: "List available recipes",
        options: [
          formatOption("--format", ["text", "json"], "text"),
          {
            name: ["-v", "--verbose"],
            description:
              "Show verbose information including recipe descriptions",
          },
        ],
      },
    ],
  },
  {
    name: "skills",
    description: "Skill utilities",
    subcommands: [
      {
        name: "list",
        description: "List all skills available to the goose agent",
      },
    ],
  },
  {
    name: "plugin",
    description: "Manage plugins",
    subcommands: [
      {
        name: "import-server",
        description: "Import an MCP Registry server.json",
        args: {
          name: "input",
          description: "Path to server.json, or - for stdin",
          template: "filepaths",
          suggestions: ["-"],
        },
        options: [
          {
            name: "--package",
            description: "Zero-based package index",
            exclusiveOn: ["--remote", "--all"],
            args: { name: "package" },
          },
          {
            name: "--remote",
            description: "Zero-based remote index",
            exclusiveOn: ["--package", "--all"],
            args: { name: "remote" },
          },
          {
            name: "--all",
            description: "Import every package and remote",
            exclusiveOn: ["--package", "--remote"],
          },
          {
            name: "--yes",
            description: "Confirm enabling the selected extensions",
          },
        ],
      },
      {
        name: "install",
        description: "Install a plugin from a git repository URL",
        args: {
          name: "url",
          description: "URL to a git repository containing a supported plugin",
        },
        options: [
          {
            name: "--auto-update",
            description:
              "Automatically update this plugin before plugin skills are loaded",
          },
        ],
      },
      {
        name: "update",
        description: "Update an installed git-backed plugin",
        args: {
          name: "name",
          description: "Name of the installed plugin to update",
        },
      },
    ],
  },
  {
    name: ["schedule", "sched"],
    description: "Manage scheduled jobs",
    subcommands: scheduleSubcommands,
  },
  {
    name: ["gateway", "gw"],
    description: "Manage gateways for external platform integrations",
    subcommands: [
      { name: "status", description: "Show gateway status" },
      {
        name: "start",
        description: "Start a gateway",
        args: gatewayType("Gateway type"),
        options: [
          {
            name: "--bot-token",
            description:
              "Authentication token for the gateway platform (e.g., Telegram bot token)",
            isRequired: true,
            args: { name: "bot_token" },
          },
        ],
      },
      {
        name: "stop",
        description: "Stop a running gateway",
        args: gatewayType("Gateway type to stop"),
      },
      {
        name: "pair",
        description: "Generate a pairing code for a gateway",
        args: gatewayType("Gateway type to generate pairing code for"),
      },
    ],
  },
  {
    name: "update",
    description: "Update the goose CLI version",
    options: [
      {
        name: ["-c", "--canary"],
        description: "Update to the latest canary version instead of stable",
      },
      {
        name: ["-r", "--reconfigure"],
        description: "Enforce to re-configure goose during update",
      },
    ],
  },
  {
    name: "term",
    description: "Terminal-integrated goose session",
    subcommands: [
      {
        name: "init",
        description: "Print shell initialization script",
        args: {
          name: "shell",
          suggestions: ["bash", "zsh", "fish", "nu", "powershell"],
        },
        options: [
          {
            name: ["-n", "--name"],
            description: "Name for the terminal session",
            args: { name: "name" },
          },
          {
            name: "--default",
            description:
              "Send anything typed that isn't a valid command to goose (zsh, bash and nu)",
          },
          {
            name: "--dangerous-include-history",
            description:
              "Record recent shell commands as context for @goose (sent to the model provider)",
          },
        ],
      },
      {
        name: "log",
        description: "Log a shell command to the session",
        hidden: true,
        args: { name: "command", description: "The command that was executed" },
      },
      {
        name: "run",
        description: "Run a prompt in the terminal session",
        args: {
          name: "prompt",
          description:
            "The prompt to send to goose (multiple words allowed without quotes)",
          isVariadic: true,
        },
      },
      {
        name: "info",
        description: "Print session info for prompt integration",
      },
    ],
  },
  {
    name: ["local-models", "lm"],
    description: "Manage local inference models",
    subcommands: [
      {
        name: "search",
        description: "Search HuggingFace for local GGUF and MLX models",
        args: { name: "query", description: "Search query", isOptional: true },
        options: [
          {
            name: ["-l", "--limit"],
            description: "Maximum number of results",
            args: { name: "limit", default: "10" },
          },
          {
            name: "--repo-prefix",
            description: "Only include repos whose id starts with this prefix",
            args: { name: "repo_prefix" },
          },
          {
            name: "--repo-suffix",
            description: "Only include repos whose id ends with this suffix",
            args: { name: "repo_suffix" },
          },
          {
            name: "--quant",
            description:
              "Only include variants whose quantization contains this text",
            args: { name: "quant" },
          },
          {
            name: "--ram-gb",
            description:
              "Override available memory used for recommendations, in GB",
            args: { name: "ram_gb" },
          },
          { name: "--json", description: "Print results as JSON" },
        ],
      },
      {
        name: "download",
        description: "Download a local model from a search result",
        args: {
          name: "spec",
          description:
            "Model spec/download id, e.g. user/repo:Q4_K_M or user/repo",
        },
      },
      { name: "list", description: "List downloaded local models" },
      {
        name: "delete",
        description: "Delete a downloaded local model",
        args: { name: "id", description: "Model ID to delete" },
      },
    ],
  },
  {
    name: "completion",
    description:
      "Generate the autocompletion script or Nushell module for the specified shell",
    args: {
      name: "shell",
      suggestions: ["bash", "elvish", "fish", "powershell", "nu", "zsh"],
    },
    options: [
      {
        name: "--bin-name",
        description: "Provide a custom binary name",
        args: { name: "bin_name", default: "goose" },
      },
    ],
  },
  {
    name: "validate-extensions",
    description: "Validate a bundled-extensions.json file",
    hidden: true,
    args: {
      name: "file",
      description: "Path to the bundled-extensions.json file",
      template: "filepaths",
    },
  },
  {
    name: "mcp-probe",
    description:
      "Start a Goose MCP session without an LLM and inspect a stdio MCP server",
    hidden: true,
    args: {
      name: "extension",
      description: "Stdio MCP server command to inspect",
    },
    options: [
      {
        name: "--script",
        description: "JSON probe script; use - for stdin",
        args: { name: "path", template: "filepaths", suggestions: ["-"] },
      },
    ],
  },
];

// `goose help <cmd> [sub]` mirrors the command tree without options
const helpTree = (subs: Fig.Subcommand[]): Fig.Subcommand[] =>
  subs
    .filter((s) => !s.hidden)
    .map(({ name, description, subcommands }) => ({
      name,
      description,
      ...(subcommands && { subcommands: helpTree(subcommands) }),
    }));

const completionSpec: Fig.Spec = {
  name: "goose",
  description:
    "Block's goose, an open source AI agent (not the pressly/goose migration tool)",
  subcommands: [
    ...subcommands,
    {
      name: "help",
      description: "Print this message or the help of the given subcommand(s)",
      subcommands: helpTree(subcommands),
    },
  ],
  options: [
    { name: ["-h", "--help"], description: "Print help", isPersistent: true },
    { name: ["-V", "--version"], description: "Print version" },
  ],
};

export default completionSpec;
