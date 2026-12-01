// Kilo CLI v7.8.40 (npm "latest" of @kilocode/cli, 2026-12-01). Source: `kilo help <command>` and `--help` on every
// command of the darwin-arm64 binary, plus the yargs definitions in packages/opencode/src/cli/cmd/** and
// packages/opencode/src/kilocode/cli/** at the v7.8.40 tag for hidden commands and flags.
// Not listed: `__pty-smoke` (only with KILO_PTY_SMOKE=1), `dev-setup`/`dev-alias` (dev builds only), and the
// internal hidden flags --demo, --replay and run's --mini/--replay-limit.
// Agent list baked from the built-in primary agents in packages/opencode/src/kilocode/agent/index.ts (`kilo agent list`
// is plain text, not JSON). ponytail: re-bake on sync.

const sessionsGenerator: Fig.Generator = {
  script: ["kilo", "session", "list", "--format", "json", "--max-count", "50"],
  postProcess: (output) => {
    try {
      return JSON.parse(output).map((session) => ({
        name: session.id,
        description: session.title,
      }));
    } catch (error) {
      return [];
    }
  },
};

const agents: Fig.Suggestion[] = [
  { name: "code", description: "Default coding agent" },
  { name: "plan", description: "Plan mode, can only edit plan files" },
  { name: "ask", description: "Answer questions without editing files" },
  { name: "debug", description: "Diagnose and fix problems" },
  {
    name: "orchestrator",
    description: "Split work across subagents",
    deprecated: true,
  },
];

const sessionArg: Fig.Arg = {
  name: "sessionID",
  generators: sessionsGenerator,
};

const session = (description = "Session id to continue"): Fig.Option => ({
  name: ["-s", "--session"],
  description,
  args: sessionArg,
});

const json = (description: string): Fig.Option => ({
  name: "--json",
  description,
});

const format = (
  values: string[],
  description = "Output format"
): Fig.Option => ({
  name: "--format",
  description,
  args: { name: "format", suggestions: values },
});

const model: Fig.Option = {
  name: ["-m", "--model"],
  description: "Model to use in the format of provider/model",
  args: { name: "provider/model" },
};

const agent: Fig.Option = {
  name: "--agent",
  description: "Agent to use",
  args: { name: "agent", suggestions: agents },
};

const serverOptions: Fig.Option[] = [
  {
    name: "--port",
    description: "Port to listen on (default: 0)",
    args: { name: "port" },
  },
  {
    name: "--hostname",
    description: "Hostname to listen on (default: 127.0.0.1)",
    args: { name: "hostname" },
  },
  {
    name: "--mdns",
    description: "Enable mDNS service discovery (defaults hostname to 0.0.0.0)",
  },
  {
    name: "--mdns-domain",
    description: "Custom domain name for mDNS service (default: kilo.local)",
    args: { name: "domain" },
  },
  {
    name: "--cors",
    description: "Additional domains to allow for CORS",
    isRepeatable: true,
    args: { name: "domain" },
  },
];

const foreground: Fig.Option = {
  name: ["-f", "--foreground"],
  description: "Keep the command active until interrupted",
};

const daemonOptions: Fig.Option[] = [
  ...serverOptions,
  json("Print daemon details as JSON"),
  foreground,
];

const continueOptions: Fig.Option[] = [
  { name: ["-c", "--continue"], description: "Continue the last session" },
  session(),
  {
    name: "--fork",
    description:
      "Fork the session when continuing (use with --continue or --session)",
  },
  {
    name: "--cloud-fork",
    description:
      "Fetch session from cloud and continue locally (use with --session)",
  },
];

const serverAuthOptions: Fig.Option[] = [
  {
    name: ["-p", "--password"],
    description: "Basic auth password (defaults to KILO_SERVER_PASSWORD)",
    args: { name: "password" },
  },
  {
    name: ["-u", "--username"],
    description:
      "Basic auth username (defaults to KILO_SERVER_USERNAME or 'kilo')",
    args: { name: "username" },
  },
];

const miniOptions: Fig.Option[] = [
  { name: "--mini", description: "Start the minimal interactive interface" },
  {
    name: "--no-replay",
    description:
      "Disable mini session history replay on resume and after resize",
  },
  {
    name: "--replay-limit",
    description: "Cap visible mini replay to the newest N messages",
    args: { name: "n" },
  },
];

const permissionOptions: Fig.Option[] = [
  {
    name: "--auto",
    description:
      "Auto-approve permissions that are not explicitly denied (dangerous!)",
  },
  {
    name: ["--yolo", "--dangerously-skip-permissions"],
    description: "Skip permission prompts",
    hidden: true,
  },
];

const promptOptions: Fig.Option[] = [
  {
    name: "--prompt",
    description: "Prompt for the Cloud Agent",
    args: { name: "prompt" },
  },
  {
    name: "--prompt-stdin",
    description: "Read the prompt from standard input",
  },
];

const cloudId = (name: string, description: string): Fig.Option => ({
  name,
  description,
  isRequired: true,
  args: { name: "id" },
});

const cloudTaskOptions: Fig.Option[] = [
  cloudId("--session-id", "Cloud Agent session ID"),
  cloudId("--message-id", "Cloud Agent message ID"),
];

const mcpName = (optional = true): Fig.Arg => ({
  name: "name",
  description: "Name of the MCP server",
  isOptional: optional,
});

const routerArg: Fig.Arg = { name: "router", description: "Router id or slug" };

const commands: Fig.Subcommand[] = [
  {
    name: "completion",
    description: "Generate shell completion script",
  },
  {
    name: "acp",
    description: "Start ACP (Agent Client Protocol) server",
    options: [
      ...serverOptions,
      {
        name: "--cwd",
        description: "Working directory",
        args: { name: "dir", template: "folders" },
      },
    ],
  },
  {
    name: "mcp",
    description: "Manage MCP (Model Context Protocol) servers",
    subcommands: [
      {
        name: "add",
        description: "Add an MCP server",
        args: mcpName(),
        options: [
          {
            name: "--url",
            description: "URL for a remote MCP server",
            args: { name: "url" },
          },
          {
            name: "--env",
            description: "Environment variable for a local MCP server",
            isRepeatable: true,
            args: { name: "KEY=VALUE" },
          },
          {
            name: "--header",
            description: "HTTP header for a remote MCP server",
            isRepeatable: true,
            args: { name: "KEY=VALUE" },
          },
        ],
      },
      {
        name: ["list", "ls"],
        description: "List MCP servers and their status",
      },
      {
        name: "auth",
        description: "Authenticate with an OAuth-enabled MCP server",
        args: mcpName(),
        subcommands: [
          {
            name: ["list", "ls"],
            description: "List OAuth-capable MCP servers and their auth status",
          },
        ],
      },
      {
        name: "logout",
        description: "Remove OAuth credentials for an MCP server",
        args: mcpName(),
      },
      {
        name: "debug",
        description: "Debug OAuth connection for an MCP server",
        args: mcpName(false),
      },
    ],
  },
  {
    name: "attach",
    description: "Attach to a running kilo server",
    args: { name: "url", description: "E.g. http://localhost:4096" },
    options: [
      {
        name: "--dir",
        description: "Directory to run in",
        args: { name: "dir", template: "folders" },
      },
      ...continueOptions,
      ...serverAuthOptions,
      ...miniOptions,
    ],
  },
  {
    name: "run",
    description: "Run kilo with a message",
    args: {
      name: "message",
      description: "Message to send",
      isVariadic: true,
      isOptional: true,
    },
    options: [
      {
        name: "--command",
        description: "The command to run, use message for args",
        args: { name: "command" },
      },
      ...continueOptions.map((option) =>
        option.name === "--fork"
          ? {
              ...option,
              description:
                "Fork the session before continuing (requires --continue or --session)",
            }
          : option
      ),
      { name: "--share", description: "Share the session" },
      model,
      agent,
      format(
        ["default", "json"],
        "Format: default (formatted) or json (raw JSON events)"
      ),
      {
        name: ["-f", "--file"],
        description: "File(s) to attach to message",
        isRepeatable: true,
        args: { name: "file", template: "filepaths", isVariadic: true },
      },
      {
        name: "--title",
        description:
          "Title for the session (uses truncated prompt if no value provided)",
        args: { name: "title", isOptional: true },
      },
      {
        name: "--attach",
        description:
          "Attach to a running kilo server (e.g., http://localhost:4096)",
        args: { name: "url" },
      },
      ...serverAuthOptions,
      {
        name: "--dir",
        description: "Directory to run in, path on remote server if attaching",
        args: { name: "dir", template: "folders" },
      },
      {
        name: "--port",
        description:
          "Port for the local server (defaults to random port if no value provided)",
        args: { name: "port", isOptional: true },
      },
      {
        name: "--variant",
        description: "Model variant (provider-specific reasoning effort)",
        args: {
          name: "variant",
          // Known effort levels from src/kilocode/cli/cmd/run/variant.ts; providers support a subset
          suggestions: [
            "none",
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max",
          ],
        },
      },
      { name: "--thinking", description: "Show thinking blocks" },
      {
        name: ["-i", "--interactive"],
        description: "Run in direct interactive split-footer mode",
      },
      ...permissionOptions,
    ],
  },
  {
    name: "generate",
    description: "Print the OpenAPI spec of the kilo server",
    hidden: true,
  },
  {
    name: "debug",
    description: "Debugging and troubleshooting tools",
    subcommands: [
      { name: "config", description: "Show resolved configuration" },
      {
        name: "lsp",
        description: "LSP debugging utilities",
        subcommands: [
          {
            name: "diagnostics",
            description: "Get diagnostics for a file",
            args: { name: "file", template: "filepaths" },
          },
          {
            name: "symbols",
            description: "Search workspace symbols",
            args: { name: "query" },
          },
          {
            name: "document-symbols",
            description: "Get symbols from a document",
            args: { name: "uri" },
          },
        ],
      },
      {
        name: "rg",
        description: "Ripgrep debugging utilities",
        subcommands: [
          {
            name: "files",
            description: "List files using ripgrep",
            options: [
              {
                name: "--query",
                description: "Filter files by query",
                args: { name: "query" },
              },
              {
                name: "--glob",
                description: "Glob pattern to match files",
                args: { name: "glob" },
              },
              {
                name: "--limit",
                description: "Limit number of results",
                args: { name: "n" },
              },
            ],
          },
          {
            name: "search",
            description: "Search file contents using ripgrep",
            args: { name: "pattern", description: "Search pattern" },
            options: [
              {
                name: "--glob",
                description: "File glob patterns",
                isRepeatable: true,
                args: { name: "glob" },
              },
              {
                name: "--limit",
                description: "Limit number of results",
                args: { name: "n" },
              },
            ],
          },
        ],
      },
      {
        name: "file",
        description: "File system debugging utilities",
        subcommands: [
          {
            name: "read",
            description: "Read file contents as JSON",
            args: { name: "path", template: "filepaths" },
          },
          {
            name: "list",
            description: "List files in a directory",
            args: { name: "path", template: "folders" },
          },
          {
            name: "search",
            description: "Search files by query",
            args: { name: "query" },
          },
        ],
      },
      { name: "scrap", description: "List all known projects" },
      { name: "skill", description: "List all available skills" },
      {
        name: "snapshot",
        description: "Snapshot debugging utilities",
        subcommands: [
          { name: "track", description: "Track current snapshot state" },
          {
            name: "patch",
            description: "Show patch for a snapshot hash",
            args: { name: "hash" },
          },
          {
            name: "diff",
            description: "Show diff for a snapshot hash",
            args: { name: "hash" },
          },
        ],
      },
      { name: "startup", description: "Print startup timing" },
      {
        name: "agent",
        description: "Show agent configuration details",
        args: { name: "name", suggestions: agents },
        options: [
          {
            name: "--tool",
            description: "Tool id to execute",
            args: { name: "tool" },
          },
          {
            name: "--params",
            description: "Tool params as JSON or a JS object literal",
            args: { name: "params" },
          },
        ],
      },
      { name: "v2", description: "Debug v2 catalog and built-in plugins" },
      { name: "info", description: "Show debug information" },
      {
        name: "paths",
        description: "Show global paths (data, config, cache, state)",
      },
      { name: "wait", description: "Wait indefinitely (for debugging)" },
    ],
  },
  {
    name: ["auth", "providers"],
    description: "Manage AI providers and credentials",
    subcommands: [
      { name: ["list", "ls"], description: "List providers and credentials" },
      {
        name: "login",
        description: "Log in to a provider",
        args: {
          name: "url",
          description: "Kilo auth provider",
          isOptional: true,
        },
        options: [
          {
            name: ["-p", "--provider"],
            description:
              "Provider id or name to log in to (skips provider selection)",
            args: { name: "provider" },
          },
          {
            name: ["-m", "--method"],
            description: "Login method label (skips method selection)",
            args: { name: "method" },
          },
        ],
      },
      {
        name: "logout",
        description: "Log out from a configured provider",
        args: {
          name: "provider",
          description: "Provider id or name to log out from",
          isOptional: true,
        },
      },
    ],
  },
  {
    name: "agent",
    description: "Manage agents",
    subcommands: [
      {
        name: "create",
        description: "Create a new agent",
        options: [
          {
            name: "--path",
            description: "Directory path to generate the agent file",
            args: { name: "path", template: "folders" },
          },
          {
            name: "--description",
            description: "What the agent should do",
            args: { name: "description" },
          },
          {
            name: "--mode",
            description: "Agent mode",
            args: { name: "mode", suggestions: ["all", "primary", "subagent"] },
          },
          {
            name: ["--permissions", "--tools"],
            description:
              "Comma-separated permissions to allow (default: all): bash, read, edit, glob, grep, webfetch, task, todowrite, websearch, lsp, skill",
            args: { name: "permissions" },
          },
          model,
        ],
      },
      { name: "list", description: "List all available agents" },
    ],
  },
  {
    name: "upgrade",
    description: "Upgrade kilo to the latest or a specific version",
    args: {
      name: "target",
      description: "Version to upgrade to, e.g. '0.1.48' or 'v0.1.48'",
      isOptional: true,
    },
    options: [
      {
        name: ["-m", "--method"],
        description: "Installation method to use",
        args: {
          name: "method",
          suggestions: [
            "curl",
            "npm",
            "yarn",
            "pnpm",
            "bun",
            "brew",
            "choco",
            "scoop",
          ],
        },
      },
    ],
  },
  {
    name: "uninstall",
    description: "Uninstall kilo and remove all related files",
    options: [
      {
        name: ["-c", "--keep-config"],
        description: "Keep configuration files",
      },
      {
        name: ["-d", "--keep-data"],
        description: "Keep session data and snapshots",
      },
      {
        name: "--dry-run",
        description: "Show what would be removed without removing",
      },
      { name: ["-f", "--force"], description: "Skip confirmation prompts" },
    ],
  },
  {
    name: "serve",
    description: "Starts a headless kilo server",
    options: serverOptions,
  },
  {
    name: "models",
    description: "List all available models",
    args: {
      name: "provider",
      description: "Provider ID to filter models by",
      isOptional: true,
    },
    options: [
      {
        name: "--verbose",
        description:
          "Use more verbose model output (includes metadata like costs)",
      },
      {
        name: "--refresh",
        description: "Refresh the models cache from models.dev",
      },
    ],
  },
  {
    name: "stats",
    description: "Show token usage and cost statistics",
    options: [
      {
        name: "--days",
        description: "Show stats for the last N days (default: all time)",
        args: { name: "n" },
      },
      {
        name: "--tools",
        description: "Number of tools to show (default: all)",
        args: { name: "n" },
      },
      {
        name: "--models",
        description: "Show model statistics; pass a number to show the top N",
        args: { name: "n", isOptional: true },
      },
      {
        name: "--project",
        description:
          "Filter by project (default: all projects, empty string: current project)",
        args: { name: "project" },
      },
    ],
  },
  {
    name: "export",
    description: "Export session data as JSON",
    args: { ...sessionArg, isOptional: true },
    options: [
      {
        name: "--sanitize",
        description: "Redact sensitive transcript and file data",
      },
    ],
  },
  {
    name: "import",
    description: "Import session data from JSON file or URL",
    args: {
      name: "file",
      description: "Path to JSON file or share URL",
      template: "filepaths",
    },
  },
  {
    name: "github",
    description: "Manage GitHub agent",
    subcommands: [
      { name: "install", description: "Install the GitHub agent" },
      {
        name: "run",
        description: "Run the GitHub agent",
        options: [
          {
            name: "--event",
            description: "GitHub mock event to run the agent for",
            args: { name: "event" },
          },
          {
            name: "--token",
            description: "GitHub personal access token (github_pat_********)",
            args: { name: "token" },
          },
        ],
      },
    ],
  },
  {
    name: "pr",
    description: "Manage pull requests",
    subcommands: [
      {
        name: "checkout",
        description: "Fetch and checkout a GitHub PR branch, then run kilo",
        args: { name: "number", description: "PR number to checkout" },
      },
      {
        name: "link",
        description: "Link a session to a pull request",
        args: { name: "url", description: "PR URL to link" },
        options: [session("Session id to apply the PR link to")],
      },
      {
        name: "unlink",
        description: "Clear a session's linked pull request",
        options: [session("Session id to apply the PR link to")],
      },
      {
        name: "status",
        description: "Show a session's linked pull request",
        options: [session("Session id to apply the PR link to")],
      },
    ],
  },
  {
    name: "session",
    description: "Manage sessions",
    subcommands: [
      {
        name: "list",
        description: "List sessions",
        options: [
          {
            name: ["-n", "--max-count"],
            description: "Limit to N most recent sessions",
            args: { name: "n" },
          },
          format(["table", "json"]),
          {
            name: ["-a", "--all"],
            description: "List sessions from all projects",
          },
          {
            name: ["-s", "--search"],
            description: "Filter sessions by title",
            args: { name: "title" },
          },
        ],
      },
      {
        name: "delete",
        description: "Delete a session",
        args: sessionArg,
      },
    ],
  },
  {
    name: ["plugin", "plug"],
    description: "Install plugin and update config",
    args: { name: "module", description: "Npm module name" },
    options: [
      { name: ["-g", "--global"], description: "Install in global config" },
      {
        name: ["-f", "--force"],
        description: "Replace existing plugin version",
      },
    ],
  },
  {
    name: "db",
    description:
      "Database tools (default: open an interactive sqlite3 shell or run a query)",
    args: {
      name: "query",
      description: "SQL query to execute",
      isOptional: true,
    },
    options: [format(["json", "tsv"])],
    subcommands: [{ name: "path", description: "Print the database path" }],
  },
  {
    name: "console",
    description: "Open or stop the local Kilo Console (deprecated)",
    deprecated: true,
    options: [...serverOptions, foreground],
    subcommands: [
      {
        name: "stop",
        description: "Stop the local kilo daemon",
        options: [json("Print daemon details as JSON")],
      },
    ],
  },
  {
    name: "cloud",
    description: "Run Cloud Agent tasks",
    subcommands: [
      {
        name: "start",
        description: "Start a Cloud Agent task",
        options: [
          ...promptOptions,
          {
            name: "--repo",
            description: "Repository shorthand or URL",
            args: { name: "repo" },
          },
          {
            name: "--repo-type",
            description: "Repository provider type",
            args: { name: "type", suggestions: ["github", "gitlab", "git"] },
          },
          {
            name: "--branch",
            description: "Repository branch",
            args: { name: "branch" },
          },
          {
            name: "--model",
            description: "Cloud Agent model",
            args: { name: "model" },
          },
          {
            name: "--mode",
            description: "Cloud Agent mode",
            args: { name: "mode" },
          },
          {
            name: "--org-id",
            description: "Kilo organization ID",
            args: { name: "id" },
          },
          {
            name: "--stream",
            description:
              "Connect to the WebSocket stream and print events as JSONL",
          },
        ],
      },
      {
        name: "send",
        description: "Send a follow-up prompt to a Cloud Agent task",
        options: [...promptOptions, cloudTaskOptions[0]],
      },
      {
        name: "status",
        description: "Show Cloud Agent task status",
        options: cloudTaskOptions,
      },
      {
        name: "result",
        description: "Show a Cloud Agent task result",
        options: cloudTaskOptions,
      },
    ],
  },
  {
    name: "roll-call",
    description:
      "Batch-test text models matching a filter for connectivity and latency",
    args: {
      name: "filter",
      description: "Regex to filter models by provider/modelID",
    },
    options: [
      {
        name: "--prompt",
        description: "Prompt to send to each model (default: Hello)",
        args: { name: "prompt" },
      },
      {
        name: "--timeout",
        description:
          "Timeout for each model call in milliseconds (default: 25000)",
        args: { name: "ms" },
      },
      {
        name: "--parallel",
        description: "Number of parallel model calls (default: 5)",
        args: { name: "n" },
      },
      { name: "--verbose", description: "Show verbose output" },
      { name: "--quiet", description: "Suppress progress and decoration" },
      {
        name: "--output",
        description: "Output format",
        args: { name: "format", suggestions: ["table", "json", "md"] },
      },
    ],
  },
  {
    name: "profile",
    description: "Show Kilo account profile",
    options: [json("Output profile as JSON")],
  },
  {
    name: "auto",
    description:
      "Custom auto routers: register client models and run client evals",
    subcommands: [
      {
        name: "router",
        description: "Manage custom auto router client entries",
        subcommands: [
          {
            name: "list",
            description:
              "List custom auto routers, their entries, and per-entry eval status",
            options: [json("Print the raw router list as JSON")],
          },
          {
            name: "add",
            description:
              "Register a client model as a custom auto router entry",
            args: [
              routerArg,
              {
                name: "model",
                description: "<provider>/<model> resolved by this CLI",
              },
            ],
            options: [
              {
                name: "--measured-as",
                description: "Reuse the platform benchmark of this model",
                args: { name: "model" },
              },
              {
                name: "--link",
                description: "Suggest a platform benchmark link (default)",
                exclusiveOn: ["--no-link"],
              },
              {
                name: "--no-link",
                description: "Skip suggesting a platform benchmark link",
                exclusiveOn: ["--link"],
              },
              {
                name: "--yes",
                description: "Accept a suggested platform benchmark link",
              },
            ],
          },
          {
            name: "remove",
            description:
              "Remove a client model entry from a custom auto router",
            args: [
              routerArg,
              { name: "model", description: "<provider>/<model>" },
            ],
          },
        ],
      },
      {
        name: "eval",
        description:
          "Run the missing client evals for a custom auto router locally in Docker",
        args: routerArg,
        options: [
          { name: "--yes", description: "Skip the plan confirmation" },
          {
            name: "--concurrency",
            description: "Number of cases to run in parallel (default: 1)",
            args: { name: "n" },
          },
          {
            name: "--cli-version",
            description:
              "Published @kilocode/cli version to install in the eval image (default: this CLI's version)",
            args: { name: "version" },
          },
          {
            name: "--debug-config",
            description:
              "Print the Docker command and the generated container config, then exit",
          },
        ],
      },
    ],
  },
  {
    name: "remote",
    description: "Enable remote connection for real-time session relay",
  },
  {
    name: "daemon",
    description: "Manage the local kilo daemon (starts it by default)",
    options: daemonOptions,
    subcommands: [
      {
        name: "start",
        description: "Start the local kilo daemon",
        options: daemonOptions,
      },
      {
        name: "status",
        description: "Show local kilo daemon status",
        options: [json("Print daemon details as JSON")],
      },
      {
        name: "stop",
        description: "Stop the local kilo daemon",
        options: [json("Print daemon details as JSON")],
      },
      {
        name: "restart",
        description: "Restart the local kilo daemon",
        options: daemonOptions,
      },
    ],
  },
  {
    name: "config",
    description: "Configuration tools",
    subcommands: [
      {
        name: "check",
        description: "Check configuration for warnings and errors",
      },
    ],
  },
  {
    name: "worktree",
    description: "Manage git worktrees",
    subcommands: [
      {
        name: "create",
        description: "Create (or reuse) a git worktree by name",
        args: { name: "name" },
      },
      {
        name: "list",
        description: "List git worktrees for the current project",
      },
      {
        name: "remove",
        description: "Remove a git worktree by name, deleting its branch too",
        args: { name: "name" },
      },
    ],
  },
];

const completionSpec: Fig.Spec = {
  name: "kilo",
  description: "Kilo Code, the open source AI coding agent (starts the TUI)",
  args: {
    name: "project",
    description: "Path to start kilo in",
    template: "folders",
    isOptional: true,
  },
  subcommands: [
    ...commands,
    {
      name: "help",
      description: "Show full CLI reference",
      args: {
        name: "command",
        isOptional: true,
        // `kilo help worktree` fails: help reads a static list that lacks worktree
        suggestions: commands
          .filter((command) => !command.hidden && command.name !== "worktree")
          .map((command) =>
            Array.isArray(command.name) ? command.name[0] : command.name
          ),
      },
      options: [
        { name: "--all", description: "Show help for all commands" },
        format(["md", "text"]),
      ],
    },
  ],
  options: [
    { name: ["-h", "--help"], description: "Show help", isPersistent: true },
    {
      name: ["-v", "--version"],
      description: "Show version number",
      isPersistent: true,
    },
    {
      name: "--print-logs",
      description: "Print logs to stderr",
      isPersistent: true,
    },
    {
      name: "--log-level",
      description: "Log level",
      isPersistent: true,
      args: {
        name: "level",
        suggestions: ["DEBUG", "INFO", "WARN", "ERROR"],
      },
    },
    {
      name: "--pure",
      description: "Run without external plugins",
      isPersistent: true,
    },
    ...serverOptions,
    model,
    ...continueOptions,
    {
      name: "--worktree",
      description:
        "Create (or reuse) a git worktree with this name and start kilo there",
      args: { name: "name" },
    },
    {
      name: "--prompt",
      description: "Prompt to use",
      args: { name: "prompt" },
    },
    agent,
    ...permissionOptions,
    ...miniOptions,
  ],
};

export default completionSpec;
