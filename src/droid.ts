// Droid v1.27.0 (npm "latest" of @factory/cli, 2026-12-04). Source: `droid help <cmd>` walked over every
// subcommand of the @factory/cli-linux-x64 binary, cross-checked with the commander definitions bundled in it.
// Not listed: hidden internal commands (automation, dataset, exit-courier, pull-request, record-triage-input, rules,
// session-index-refresh, space, statusline-probe, tui, wiki-read, wiki-search, wiki-upload, computer trust-repos,
// flag-gated evals/work-item, DROID_COMPRESS_TRIGGER-gated session), undocumented exec -o values (acp-daemon, debug)
// and hidden or "internal use" flags (root and resume --tui; exec --request-id, --depth, --init-session-id,
// --calling-session-id, --calling-tool-use-id, --session-title, --tool-execution-mode,
// --[no-]allow-subagents-in-scripts, --enabled-tools, --additional-tools, --disabled-tools, --restrict-tools,
// --workstream, --fusion; daemon --enable-child-ipc, --after-quit, --minimum-protocol; doctor --all and one flag
// per check).
// Models baked from `droid exec --help`; there is no JSON list command. ponytail: re-bake on sync.

const models: Fig.Suggestion[] = [
  { name: "auto", description: "Auto Model" },
  { name: "claude-fable-5.1", description: "Fable 5.1" },
  { name: "claude-fable-5", description: "Fable 5" },
  { name: "claude-opus-5-5", description: "Opus 5.5 (default)" },
  { name: "claude-opus-5-5-fast", description: "Opus 5.5 Fast Mode" },
  { name: "claude-opus-5", description: "Opus 5" },
  { name: "claude-opus-5-fast", description: "Opus 5 Fast Mode" },
  { name: "claude-opus-4-8", description: "Opus 4.8" },
  {
    name: "claude-opus-4-8-fast",
    description: "Opus 4.8 Fast Mode",
    deprecated: true,
  },
  { name: "claude-opus-4-7", description: "Opus 4.7" },
  { name: "claude-opus-4-6", description: "Opus 4.6" },
  { name: "claude-opus-4-5-20251101", description: "Opus 4.5" },
  { name: "claude-sonnet-5", description: "Sonnet 5" },
  { name: "claude-sonnet-4-6", description: "Sonnet 4.6" },
  {
    name: "claude-sonnet-4-5-20250929",
    description: "Sonnet 4.5",
    deprecated: true,
  },
  { name: "claude-haiku-4-5-20251001", description: "Haiku 4.5" },
  { name: "gpt-6-astra", description: "GPT-6 Astra" },
  { name: "gpt-6.1-sol", description: "GPT-6.1 Sol" },
  { name: "gpt-6.1-sol-ultrafast", description: "GPT-6.1 Sol Ultra Fast" },
  { name: "gpt-6-sol", description: "GPT-6 Sol" },
  { name: "gpt-6-sol-fast", description: "GPT-6 Sol Fast Mode" },
  { name: "gpt-5.6-sol", description: "GPT-5.6 Sol" },
  { name: "gpt-5.6-sol-fast", description: "GPT-5.6 Sol Fast Mode" },
  { name: "gpt-6-luna", description: "GPT-6 Luna" },
  { name: "gpt-6-luna-fast", description: "GPT-6 Luna Fast Mode" },
  { name: "gpt-5.6-luna", description: "GPT-5.6 Luna" },
  { name: "gpt-5.6-terra", description: "GPT-5.6 Terra" },
  { name: "gpt-5.5", description: "GPT-5.5" },
  { name: "gpt-5.5-fast", description: "GPT-5.5 Fast Mode" },
  { name: "gpt-5.5-pro", description: "GPT-5.5 Pro" },
  { name: "gpt-5.4", description: "GPT-5.4" },
  { name: "gpt-5.4-fast", description: "GPT-5.4 Fast Mode" },
  { name: "gpt-5.4-mini", description: "GPT-5.4 Mini" },
  { name: "gpt-5.4-mini-fast", description: "GPT-5.4 Mini Fast Mode" },
  { name: "gpt-5.3-codex", description: "GPT-5.3-Codex" },
  { name: "gpt-5.3-codex-fast", description: "GPT-5.3-Codex Fast Mode" },
  { name: "gpt-5.2", description: "GPT-5.2" },
  { name: "gemini-3.1-pro-preview", description: "Gemini 3.1 Pro" },
  { name: "gemini-3.8-flash", description: "Gemini 3.8 Flash" },
  { name: "gemini-3.7-flash", description: "Gemini 3.7 Flash" },
  {
    name: "gemini-3.6-flash",
    description: "Gemini 3.6 Flash",
    deprecated: true,
  },
  { name: "gemini-3.5-flash", description: "Gemini 3.5 Flash" },
  { name: "gemini-3-flash-preview", description: "Gemini 3 Flash" },
  { name: "inkling", description: "Inkling" },
  { name: "mistral-medium-3.5", description: "Mistral Medium 3.5" },
  { name: "glm-5.3-flash", description: "GLM-5.3-Flash" },
  { name: "glm-5.3", description: "GLM-5.3" },
  { name: "glm-5.2", description: "GLM-5.2" },
  { name: "kimi-k3", description: "Kimi K3" },
  { name: "qwen3.8-max", description: "Qwen3.8 Max" },
  { name: "nemotron-3-ultra", description: "Nemotron 3 Ultra" },
  { name: "deepseek-v4.1-flash", description: "DeepSeek V4.1 Flash" },
  {
    name: "deepseek-v4-flash-0731",
    description: "DeepSeek V4 Flash 0731",
    deprecated: true,
  },
  { name: "deepseek-v4-pro", description: "DeepSeek V4 Pro", deprecated: true },
  { name: "minimax-m3", description: "MiniMax M3" },
  { name: "muse-spark-1.3", description: "Muse Spark 1.3" },
  { name: "muse-spark-1.2", description: "Muse Spark 1.2" },
  { name: "grok-4.7", description: "Grok 4.7" },
  { name: "grok-4.6", description: "Grok 4.6" },
  { name: "grok-4.5", description: "Grok 4.5" },
  { name: "minimax-m2.7", description: "MiniMax M2.7", deprecated: true },
  ...[
    ["anthropic", ["premium", "balanced", "medium", "fast"]],
    ["openai", ["premium", "balanced", "medium", "fast"]],
    ["oss", ["premium", "balanced", "fast"]],
  ].flatMap(([vendor, tiers]) =>
    (tiers as string[]).map((tier) => ({
      name: `${vendor}-latest-${tier}`,
      description: `Newest ${vendor} ${tier} model your organization allows`,
    }))
  ),
  ...["claude-opus-*", "claude-opus-*-fast", "gpt-*-sol", "gpt-*-luna"].map(
    (name) => ({ name, description: "Newest released version of this line" })
  ),
  { name: "glm-*", description: "Newest released version of this line" },
];

const efforts = [
  "off",
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
];

const model = (name: string | string[], description: string): Fig.Option => ({
  name,
  description,
  args: { name: "id", suggestions: models },
});

const effort = (name: string | string[], description: string): Fig.Option => ({
  name,
  description,
  args: { name: "level", suggestions: efforts },
});

const json: Fig.Option = {
  name: "--json",
  description: "Print the result as JSON",
};

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Display help for command",
  isPersistent: true,
};

const helpCommand: Fig.Subcommand = {
  name: "help",
  description: "Display help for command",
  args: { name: "command", isOptional: true },
};

const settings: Fig.Option = {
  name: "--settings",
  description: "Path to runtime settings file merged for this process only",
  args: { name: "path", template: "filepaths" },
};

const appendSystemPrompt: Fig.Option[] = [
  {
    name: "--append-system-prompt",
    description: "Append custom text to the end of the system prompt",
    args: { name: "text" },
  },
  {
    name: "--append-system-prompt-file",
    description: "Append file contents to the end of the system prompt",
    args: { name: "path", template: "filepaths" },
  },
];

const auto: Fig.Option = {
  name: "--auto",
  description: "Autonomy level",
  args: { name: "level", suggestions: ["low", "medium", "high"] },
};

const workspace: Fig.Option[] = [
  {
    name: "--cwd",
    description: "Working directory path",
    args: { name: "path", template: "folders" },
  },
  {
    name: ["-w", "--worktree"],
    description: "Run in a git worktree",
    args: { name: "name", isOptional: true },
  },
  {
    name: "--worktree-dir",
    description:
      "Deprecated: set the worktree directory in the Factory desktop app instead",
    deprecated: true,
    args: { name: "path", template: "folders" },
  },
];

const useSpec: Fig.Option = {
  name: "--use-spec",
  description: "Start in spec mode",
};

const disableBuiltinSkills: Fig.Option = {
  name: "--disable-builtin-skills",
  description: "Disable Factory-provided builtin skills",
};

// Shared by the root command and `resume`.
const sessionOptions: Fig.Option[] = [
  settings,
  ...appendSystemPrompt,
  ...workspace,
  auto,
  useSpec,
  disableBuiltinSkills,
];

const last: Fig.Option = {
  name: "--last",
  description:
    "Skip the picker and resume the most recent session in the current folder",
};

const tools = (name: string, description: string): Fig.Option => ({
  name,
  description,
  isRepeatable: true,
  args: { name: "ids", description: "Comma or space separated list" },
});

const pluginScope: Fig.Option = {
  name: ["-s", "--scope"],
  description: "Installation scope",
  args: { name: "scope", suggestions: ["user", "project"] },
};

const jsonFile = (name: string, description: string): Fig.Option => ({
  name,
  description,
  args: { name: "json|@file" },
});

const debug: Fig.Option = {
  name: "--debug",
  description: "Enable debug output",
};

const completionSpec: Fig.Spec = {
  name: "droid",
  description: "Factory's AI coding agent in your terminal",
  args: { name: "prompt", isVariadic: true, isOptional: true },
  subcommands: [
    {
      name: "resume",
      description: "Resume a session (shows a session picker without an id)",
      args: [
        {
          name: "sessionId",
          description: "Session id or session link to resume directly",
          isOptional: true,
        },
        {
          name: "prompt",
          description: "Prompt to send to the resumed session",
          isVariadic: true,
          isOptional: true,
        },
      ],
      options: [
        {
          name: "--fork",
          description: "Fork the selected session and resume the fork",
        },
        last,
        ...sessionOptions,
      ],
    },
    {
      name: "exec",
      description: "Run non-interactively (for scripts/automation)",
      args: { name: "prompt", isOptional: true },
      options: [
        {
          name: ["-o", "--output-format"],
          description: "Output format",
          args: {
            name: "format",
            suggestions: [
              "text",
              "json",
              "stream-json",
              "stream-jsonrpc",
              "acp",
            ],
            default: "text",
          },
        },
        {
          name: "--input-format",
          description:
            "Input format: stream-json for multi-turn sessions; stream-jsonrpc is controlled via JSON-RPC requests",
          args: {
            name: "format",
            suggestions: [
              {
                name: "stream-json",
                description: "Deprecated: use stream-jsonrpc",
                deprecated: true,
              },
              "stream-jsonrpc",
            ],
          },
        },
        {
          name: ["-f", "--file"],
          description: "Read prompt from file",
          args: { name: "path", template: "filepaths" },
        },
        auto,
        {
          name: "--skip-permissions-unsafe",
          description:
            "Skip ALL permission checks - allows all permissions (unsafe)",
          isDangerous: true,
          exclusiveOn: ["--auto"],
        },
        {
          name: "--disable-builtin-skills",
          description:
            "Disable Factory-provided builtin skills (not supported in ACP modes)",
        },
        {
          name: ["-s", "--session-id"],
          description: "Existing session to continue (requires a prompt)",
          args: { name: "id" },
        },
        {
          name: "--fork",
          description:
            "Fork an existing session into a new session (requires a prompt)",
          args: { name: "id" },
        },
        model(["-m", "--model"], "Model ID to use"),
        effort(
          ["-r", "--reasoning-effort"],
          "Reasoning effort (defaults per model)"
        ),
        model(
          "--spec-model",
          "Model ID to use for spec mode (defaults to main model)"
        ),
        effort(
          "--spec-reasoning-effort",
          "Reasoning effort for spec mode (defaults per spec model)"
        ),
        useSpec,
        tools(
          "--only-tools",
          "Use only tool IDs or MCP:<server>[/<tool>] selectors"
        ),
        tools("--add-tools", "Add tool IDs or MCP:<server>[/<tool>] selectors"),
        tools(
          "--remove-tools",
          "Remove tool IDs or MCP:<server>[/<tool>] selectors"
        ),
        ...workspace,
        settings,
        {
          name: "--tag",
          description: "Session tag (name or JSON, repeatable)",
          isRepeatable: true,
          args: { name: "spec" },
        },
        {
          name: "--log-group-id",
          description: "Log group ID for filtering logs",
          args: { name: "id" },
        },
        {
          name: "--mission",
          description:
            "Run in mission mode (orchestrate a multi-agent mission)",
        },
        {
          ...model("--worker-model", "Model ID used by mission workers"),
          dependsOn: ["--mission"],
        },
        {
          ...effort(
            "--worker-reasoning-effort",
            "Reasoning effort for mission workers"
          ),
          dependsOn: ["--mission"],
        },
        {
          ...model(
            "--validator-model",
            "Model ID used by mission validation workers"
          ),
          dependsOn: ["--mission"],
        },
        {
          ...effort(
            "--validator-reasoning-effort",
            "Reasoning effort for mission validation workers"
          ),
          dependsOn: ["--mission"],
        },
        ...appendSystemPrompt,
        {
          name: "--list-tools",
          description: "List available tools for the selected model and exit",
        },
      ],
    },
    {
      name: "daemon",
      description: "Run the Factory daemon server",
      options: [
        {
          name: ["-p", "--port"],
          description: "TCP port to listen on",
          args: { name: "number" },
        },
        {
          name: "--host",
          description: "Host address to bind to",
          args: { name: "address", default: "127.0.0.1" },
        },
        {
          name: "--unix",
          description: "Unix socket path (alternative to TCP)",
          args: { name: "path", template: "filepaths" },
        },
        { name: ["-d", "--debug"], description: "Enable debug logging" },
        {
          name: "--listen",
          description: "Daemon transport to listen on",
          args: {
            name: "transport",
            suggestions: ["websocket", "ipc"],
            default: "websocket",
          },
        },
        {
          name: "--droid-path",
          description: "Path to droid executable for spawning sessions",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--liveness-fd",
          description: "Monitor parent process liveness via inherited pipe",
          args: { name: "fd" },
        },
        {
          name: "--parent-pid",
          description: "Monitor parent process",
          args: { name: "pid" },
        },
        {
          name: "--max-sessions",
          description:
            "Most live sessions this daemon hosts (replaces the organization ceiling; the maxDaemonSessions setting can lower it)",
          args: { name: "n" },
        },
        { name: "--remote-control", description: "Enable Remote Control" },
        { name: "--remote-access", description: "Alias for --remote-control" },
        settings,
      ],
    },
    {
      name: ["search", "find"],
      description:
        "Search across local sessions (messages, documents, tool results)",
      args: {
        name: "query",
        description: "Query text (case-insensitive substring)",
      },
      options: [
        {
          name: "--kind",
          description: "Filter by kind",
          args: {
            name: "kind",
            suggestions: [
              "message_text",
              "document",
              "tool_use",
              "tool_result",
              "all",
            ],
            default: "all",
          },
        },
        {
          name: "--limit-sessions",
          description: "Max sessions to return",
          args: { name: "n", default: "20" },
        },
        {
          name: "--limit-hits",
          description: "Max matches per session",
          args: { name: "n", default: "3" },
        },
        {
          name: "--context-chars",
          description: "Characters of context around the match",
          args: { name: "n", default: "80" },
        },
        { name: "--json", description: "Output JSON" },
        {
          name: "--reindex",
          description: "Bring the session index up to date first",
        },
        {
          name: "--include-archived",
          description: "Include archived sessions",
        },
        {
          name: "--exclude-children",
          description: "Leave out sessions another session started",
        },
        {
          name: "--include-hidden",
          description: "Include sessions with no visible message",
        },
      ],
    },
    {
      name: "update",
      description: "Check for and install Droid updates",
      options: [
        {
          name: ["-c", "--check"],
          description: "Only check for updates without installing",
        },
        {
          name: ["-v", "--version"],
          description: "Update to a specific version (e.g., 1.2.3)",
          args: { name: "version" },
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP servers",
      subcommands: [
        {
          name: "add",
          description: "Add a new MCP server",
          args: [
            { name: "name", description: "Name of the MCP server" },
            {
              name: "urlOrCommand",
              description:
                "URL for http/sse servers or command for stdio servers",
              isVariadic: true,
            },
          ],
          options: [
            {
              name: "--type",
              description: "Server type",
              args: {
                name: "type",
                suggestions: [
                  { name: "http", description: "Streamable HTTP" },
                  { name: "sse", description: "Remote SSE" },
                  { name: "stdio", description: "Local" },
                ],
                default: "stdio",
              },
            },
            {
              name: "--env",
              description: "Environment variable for stdio servers",
              isRepeatable: true,
              args: { name: "KEY=VALUE" },
            },
            {
              name: "--header",
              description: "HTTP header for remote servers",
              isRepeatable: true,
              args: { name: "KEY: VALUE" },
            },
            {
              name: "--no-oauth",
              description: "Disable OAuth for header/API-key remote servers",
            },
          ],
        },
        {
          name: "remove",
          description: "Remove an MCP server",
          args: {
            name: "name",
            description: "Name of the MCP server to remove",
            isOptional: true,
          },
        },
        {
          name: "list",
          description:
            "List configured MCP servers with connection and authentication status",
        },
        {
          name: "auth",
          description:
            "Authenticate every MCP server that needs authentication, one at a time",
        },
        {
          name: "permissions",
          description: "Manage persistent MCP tool permissions",
          subcommands: [
            {
              name: "list",
              description: "List all persistent MCP permissions",
            },
            {
              name: "revoke",
              description:
                "Revoke MCP tool or server permission (revoking a server also revokes all per-tool permissions for that server)",
              args: [
                { name: "server", description: 'Server name (e.g., "linear")' },
                {
                  name: "tool",
                  description: 'Optional tool name (e.g., "list_issues")',
                  isOptional: true,
                },
              ],
            },
            {
              name: "clear",
              description: "Clear all persistent MCP permissions",
              options: [
                {
                  name: "--confirm",
                  description: "Confirm clearing all permissions",
                },
              ],
            },
            helpCommand,
          ],
        },
        helpCommand,
      ],
    },
    {
      name: "plugin",
      description: "Manage plugins",
      subcommands: [
        {
          name: "marketplace",
          description: "Manage plugin marketplaces",
          subcommands: [
            {
              name: "add",
              description: "Add a marketplace repository",
              args: {
                name: "url",
                description: "Git URL of the marketplace repository",
              },
            },
            {
              name: "remove",
              description: "Remove a marketplace",
              args: {
                name: "name",
                description: "Name of the marketplace to remove",
              },
            },
            { name: "list", description: "List registered marketplaces" },
            {
              name: "update",
              description: "Update marketplace(s)",
              args: {
                name: "name",
                description:
                  "Name of the marketplace to update (all if omitted)",
                isOptional: true,
              },
            },
            helpCommand,
          ],
        },
        {
          name: ["install", "i"],
          description: "Install a plugin",
          args: {
            name: "plugin",
            description:
              "Plugin to install (format: plugin@marketplace, e.g., security-engineer@factory-plugins)",
          },
          options: [pluginScope],
        },
        {
          name: ["uninstall", "remove"],
          description: "Uninstall a plugin",
          args: {
            name: "plugin",
            description:
              "Plugin ID to uninstall (e.g., security-engineer@factory-plugins)",
          },
          options: [pluginScope],
        },
        {
          name: "update",
          description: "Update plugins",
          args: {
            name: "plugin",
            description: "Plugin ID to update (all plugins if omitted)",
            isOptional: true,
          },
          options: [pluginScope],
        },
        {
          name: "list",
          description: "List installed plugins",
          options: [pluginScope],
        },
        helpCommand,
      ],
    },
    {
      name: "computer",
      description: "Manage Remote Control registrations",
      subcommands: [
        {
          name: "register",
          description: "Register this machine for Remote Control",
          args: {
            name: "name",
            description: "Computer name (defaults to hostname)",
            isOptional: true,
          },
          options: [
            {
              name: ["-y", "--yes"],
              description:
                "Skip interactive prompts (auto-clear stale local config)",
            },
          ],
        },
        {
          name: "remove",
          description: "Remove this machine from Remote Control",
          options: [
            { name: ["-y", "--yes"], description: "Skip confirmation prompt" },
          ],
        },
        {
          name: "ssh",
          description: "Open SSH connection to a Remote Control computer",
          args: [
            {
              name: "computer-name",
              description: "Computer name to connect to",
            },
            {
              name: "command",
              description:
                "Command to run instead of an interactive shell (put -- before it)",
              isVariadic: true,
              isOptional: true,
            },
          ],
          options: [
            debug,
            {
              name: "--proxy",
              description: "Run as stdio proxy (for ProxyCommand)",
            },
            {
              name: "--port",
              description: "Target port",
              args: { name: "port", default: "22" },
            },
          ],
        },
        {
          name: "port-forward",
          description: "Forward local ports to a Remote Control computer",
          args: [
            {
              name: "computer-name",
              description: "Computer name to forward to",
            },
            {
              name: "mappings",
              description:
                "LOCAL:REMOTE, REMOTE (same port on both sides) or :REMOTE (random free local port)",
              isVariadic: true,
            },
          ],
          options: [
            {
              name: "--address",
              description: "Local address to bind",
              args: { name: "addr", default: "127.0.0.1" },
            },
            debug,
          ],
        },
        {
          name: "list",
          description:
            "List cloud computers and the Factory Environments a remote automation can start from",
          options: [
            json,
            {
              name: "--service-account-id",
              description:
                "List the computers owned by this service account (by id) instead of your own; it must be one you may run as",
              exclusiveOn: ["--service-account-name"],
              args: { name: "value" },
            },
            {
              name: "--service-account-name",
              description:
                "List the computers owned by this service account (by its name or an agent profile's name) instead of your own",
              exclusiveOn: ["--service-account-id"],
              args: { name: "value" },
            },
          ],
        },
        {
          name: "service-accounts",
          description: "List the organization's service accounts",
          subcommands: [
            {
              name: "list",
              description:
                "List the service accounts and agent profiles you may run automations as (id, name, status)",
              options: [json],
            },
            helpCommand,
          ],
        },
        helpCommand,
      ],
    },
    {
      name: "doctor",
      description:
        "Diagnose configuration, connectivity, certificate, proxy, auth, and daemon issues",
      options: [
        { name: "--json", description: "Output results as JSON" },
        {
          name: "--verbose",
          description:
            "Expand all checks with details, fixes, timings, and metadata",
        },
        {
          name: "--timeout",
          description: "Per-probe timeout in milliseconds, cleanup included",
          args: { name: "ms", default: "10000" },
        },
        {
          name: "--checks",
          description:
            "Run only these comma-separated checks (all includes checks that start servers or cost money)",
          isRepeatable: true,
          args: {
            name: "names",
            suggestions: [
              "all",
              "config",
              "environment",
              "system",
              "binaries",
              "updates",
              "filesystem",
              "git",
              "custom-models",
              "proxy",
              "certs",
              "connectivity",
              "auth",
              "daemon",
              "inference",
              "mcp",
              "exec",
            ],
          },
        },
      ],
    },
    {
      name: "loop",
      description: "Schedule and manage a session's recurring prompts",
      subcommands: [
        {
          name: "create",
          description:
            "Keep this session working on a schedule or toward a goal",
          options: [json],
        },
        {
          name: "list",
          description:
            "List this session's loops, with their loop IDs, schedules, and states, and its goal",
          options: [json],
        },
        {
          name: "pause",
          description:
            "Stop a loop from running, keeping it so loop resume can restart it",
          options: [json],
        },
        {
          name: "resume",
          description: "Make a paused loop run again on its schedule",
          options: [json],
        },
        {
          name: "cancel",
          description: "Cancel a loop, or this session's goal, for good",
          options: [json],
        },
        helpCommand,
      ],
    },
    {
      name: "analytics",
      description: "Agent Effectiveness and Agent Readiness reports",
      subcommands: [
        {
          name: "effectiveness",
          description:
            "Fetch Factory usage and render the Agent Effectiveness report",
          subcommands: [
            {
              name: "usage",
              description:
                "Fetch Factory usage metrics for the invoking user's current Factory organization",
              options: [
                json,
                {
                  name: "--date-range",
                  description: "The period to report",
                  args: {
                    name: "value",
                    suggestions: [
                      "custom",
                      "lifetime",
                      "last_30_days",
                      "last_90_days",
                    ],
                    default: "custom",
                  },
                },
                {
                  name: "--start-date",
                  description: "First day of a custom dateRange, as YYYY-MM-DD",
                  args: { name: "value" },
                },
                {
                  name: "--end-date",
                  description:
                    "Last day of a custom dateRange, as YYYY-MM-DD, inclusive",
                  args: { name: "value" },
                },
              ],
            },
            {
              name: "render",
              description:
                "Render and save the Agent Effectiveness HTML report from already-collected Factory usage",
              options: [
                json,
                jsonFile("--request", "The report request"),
                jsonFile(
                  "--coding-usage",
                  "The codingUsage rows analytics effectiveness usage returned for the same period"
                ),
                jsonFile(
                  "--total-usage",
                  "Unfiltered org-wide token/session totals returned by analytics effectiveness usage"
                ),
                jsonFile(
                  "--daily-usage-rows",
                  "One entry per calendar day from startDate through endDate"
                ),
              ],
            },
            helpCommand,
          ],
        },
        {
          name: "readiness",
          description: "Store an Agent Readiness report",
          subcommands: [
            {
              name: "store",
              description:
                "Store an Agent Readiness evaluation of a repository",
              options: [json],
            },
            helpCommand,
          ],
        },
        helpCommand,
      ],
    },
    helpCommand,
  ],
  options: [
    help,
    { name: ["-v", "--version"], description: "Output the version number" },
    {
      name: ["-r", "--resume"],
      description:
        "Resume a session by id or session link (shows a session picker without one)",
      args: { name: "sessionId", isOptional: true },
    },
    { ...last, dependsOn: ["-r", "--resume"] },
    {
      name: "--fork",
      description: "Fork and resume a session",
      args: { name: "sessionId" },
    },
    ...sessionOptions,
  ],
};

export default completionSpec;
