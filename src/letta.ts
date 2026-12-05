// Letta Code v0.34.89 (npm "latest" of @letta-ai/letta-code, 2026-12-04). Source: `letta --help` and
// `letta <cmd> --help` on every subcommand, plus the parseArgs tables in src/cli/args.ts,
// src/cli/subcommands/router.ts and src/cli/subcommands/** (incl. mcp-io.ts) at the v0.34.89 tag.
// Flags that --help omits but the parser accepts (-C/--conversation, --permission-mode, --yolo, --tools,
// messages --compact, ...) come from those tables.
// Not listed: `--run` (parsed, never read), `memory resolve` (still in root help, no longer handled),
// `teleport back` (always errors). Model handles depend on the backend and need auth, so no generator.

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show help",
  isPersistent: true,
};

const personalities = [
  "letta-code",
  "tutorial",
  "blank",
  "linus",
  "kawaii",
  "claude",
  "codex",
];

const channels = [
  "telegram",
  "slack",
  "discord",
  "whatsapp",
  "signal",
  "custom",
];

const agent = (
  description = "Agent ID (defaults to LETTA_AGENT_ID)",
  withAlias = false
): Fig.Option => ({
  name: withAlias ? ["--agent", "--agent-id"] : "--agent",
  description,
  args: { name: "id" },
});

const conversation = (description: string, alias?: string): Fig.Option => ({
  name: alias ? ["--conversation", alias] : "--conversation",
  description,
  args: { name: "id" },
});

const limit = (description: string): Fig.Option => ({
  name: "--limit",
  description,
  args: { name: "n" },
});

const json: Fig.Option = { name: "--json", description: "Output JSON" };

const includeErrors: Fig.Option = {
  name: "--include-errors",
  description: "Include messages from failed steps",
};

const compact: Fig.Option = {
  name: "--compact",
  description: "Print compact JSON with up to 500-character message previews",
};

// `mcp call` and `mcp watch` read tool/event arguments the same way
const toolArgs: Fig.Option[] = [
  {
    name: "--args",
    description: "JSON object passed to a tool",
    args: { name: "json" },
    exclusiveOn: ["--args-file"],
  },
  {
    name: "--args-file",
    description: "Read tool arguments from a file; use - for stdin",
    args: { name: "path", template: "filepaths" },
    exclusiveOn: ["--args"],
  },
];

const value = (
  name: string | string[],
  description: string,
  argName = "value"
): Fig.Option => ({ name, description, args: { name: argName } });

const pathOption = (
  name: string,
  description: string,
  template: Fig.Template = "filepaths"
): Fig.Option => ({ name, description, args: { name: "path", template } });

// `variable` and `secret` share one parser
const keyValueStore = (
  name: string,
  noun: string,
  listDescription: string
): Fig.Subcommand => ({
  name,
  description: `Manage agent ${noun}s`,
  options: [
    {
      ...agent(`Target agent (defaults to LETTA_AGENT_ID / AGENT_ID)`),
      isPersistent: true,
    },
  ],
  subcommands: [
    {
      name: "set",
      description: `Set a ${noun}`,
      args: [{ name: "key" }, { name: "value", isOptional: true }],
      options: [
        {
          name: "--env",
          description: `Read the ${noun} value from this environment variable`,
          args: { name: "var" },
          exclusiveOn: ["--stdin"],
        },
        {
          name: "--stdin",
          description: `Read the ${noun} value from stdin`,
          exclusiveOn: ["--env"],
        },
      ],
    },
    { name: "list", description: listDescription },
    {
      name: ["unset", "delete", "remove", "rm"],
      description: `Unset a ${noun}`,
      args: { name: "key" },
    },
  ],
});

const sandboxTarget: Fig.Option[] = [
  conversation("Target another conversation"),
  agent("Target that agent's main/default sandbox"),
];

const channelOption: Fig.Option = {
  name: "--channel",
  description: "Channel name",
  args: { name: "channel", suggestions: channels },
};

// list, view and search read a directory written by export
const trajectoryFilters: Fig.Option[] = [
  pathOption("--out", "Export directory", "folders"),
  value("--source", "Only this source", "name"),
  pathOption("--project", "Only sessions under this path", "folders"),
];

// Accepted by remote mode and, with --listen, by the App Server
const registrationOptions: Fig.Option[] = [
  value(
    "--computer-name",
    "Friendly name for this computer (uses hostname if not provided)",
    "name"
  ),
  {
    ...value("--env-name", "Legacy alias for --computer-name", "name"),
    deprecated: true,
  },
  value(
    "--org",
    "Register this computer in a specific organization, signing in just for it",
    "id"
  ),
  {
    ...value(
      "--token",
      "Sign in with a connect token your agent gave you (no browser); requires --org",
      "code"
    ),
    dependsOn: ["--org"],
  },
];

// Remote mode only: `server` rejects these with --listen
const remoteOptions: Fig.Option[] = [
  {
    name: "--channels",
    description: "Comma-separated channel names to enable",
    args: { name: "list", suggestions: channels },
  },
  pathOption(
    "--skills",
    "Use this directory for computer-provided skills",
    "folders"
  ),
  {
    name: "--install-channel-runtimes",
    description: "Install missing runtime dependencies for selected channels",
  },
  {
    name: "--debug",
    description:
      "Log WebSocket events instead of showing the interactive status UI",
    exclusiveOn: ["--lifecycle-output"],
  },
  {
    name: "--lifecycle-output",
    description: "Emit payload-free JSON lifecycle transitions",
    args: { name: "format", suggestions: ["jsonl"] },
    exclusiveOn: ["--debug"],
  },
];

const appServerOptions: Fig.Option[] = [
  {
    name: "--listen",
    description:
      "Accept App Server connections. If URL is omitted, binds to an available loopback port",
    args: { name: "url", isOptional: true },
    exclusiveOn: remoteOptions.flatMap((option) => option.name),
  },
  {
    name: "--openai-api",
    description:
      "Serve OpenAI-compatible /v1/models, /v1/chat/completions, and /v1/responses routes",
  },
  {
    name: "--ws-auth",
    description:
      "Authentication for non-loopback listeners and Origin-bearing native clients",
    args: {
      name: "mode",
      suggestions: ["capability-token", "signed-bearer-token"],
    },
  },
  pathOption("--ws-token-file", "Absolute path to the capability-token file"),
  value(
    "--ws-token-sha256",
    "Hex-encoded SHA-256 digest of the capability token",
    "hex"
  ),
  pathOption(
    "--ws-shared-secret-file",
    "Absolute path to the shared secret file for signed JWT bearer tokens"
  ),
  value(
    "--ws-issuer",
    "Expected issuer for signed JWT bearer tokens",
    "issuer"
  ),
  value(
    "--ws-audience",
    "Expected audience for signed JWT bearer tokens",
    "audience"
  ),
  value(
    "--ws-max-clock-skew-seconds",
    "Maximum signed-token clock skew",
    "seconds"
  ),
];

const installOptions: Fig.Option[] = [
  agent("Install into this agent's memfs repository", true),
  value(
    ["-n", "--name"],
    "Install into the agent with this exact name",
    "name"
  ),
  {
    name: "--force",
    description: "Replace an existing skill with the same name",
  },
];

const installArgs: Fig.Arg = {
  name: "thing",
  description:
    "Skill or mod source: npm:<pkg>, git:github.com/o/r, a GitHub URL, ./path, official/<path>, clawhub/<slug>",
  template: "folders",
};

const modelTargetOptions: Fig.Option[] = [
  {
    name: "--default",
    description: "Use the agent default instead of the current conversation",
    exclusiveOn: ["--conversation", "--conv"],
  },
  {
    ...agent("Agent defaults; ignore the session conversation"),
    exclusiveOn: ["--conversation", "--conv"],
  },
  {
    ...conversation("One conversation's model override", "--conv"),
    exclusiveOn: ["--agent", "--default"],
  },
];

const providers: Fig.Suggestion[] = [
  { name: ["chatgpt", "codex"], description: "ChatGPT OAuth" },
  { name: "grok", description: "Grok (xAI) OAuth" },
  { name: "anthropic" },
  { name: "openai" },
  { name: "openai-compatible" },
  { name: "zai" },
  { name: "zai-coding" },
  { name: "minimax" },
  { name: "gemini" },
  { name: "moonshot" },
  { name: "kimi-code" },
  { name: "openrouter" },
  { name: "openrouter-oauth" },
  { name: "bedrock", description: "AWS Bedrock" },
  { name: "ollama", description: "Local backend" },
  { name: "ollama-cloud", description: "Local backend" },
  { name: "lmstudio", description: "Local backend" },
  { name: "llama-cpp", description: "Local backend" },
];

const completionSpec: Fig.Spec = {
  name: "letta",
  description: "General purpose CLI for interacting with Letta agents",
  args: {
    name: "prompt",
    description: "Prompt for headless mode (with -p)",
    isOptional: true,
  },
  subcommands: [
    { name: "version", description: "Print version and exit" },
    {
      name: ["update", "upgrade"],
      description: "Check for updates and install",
    },
    {
      name: ["memory", "memfs"],
      description: "Memory filesystem subcommands",
      options: [
        {
          ...agent("Agent ID (defaults to LETTA_AGENT_ID)", true),
          isPersistent: true,
        },
      ],
      subcommands: [
        { name: "status", description: "Show memory git status" },
        { name: "diff", description: "Show uncommitted memory changes" },
        { name: "backup", description: "Back up the memory directory" },
        { name: "backups", description: "List memory backups" },
        {
          name: "restore",
          description: "Restore memory from a backup",
          options: [
            value("--from", "Backup to restore from", "backup"),
            { name: "--force", description: "Confirm the restore" },
          ],
        },
        {
          name: "export",
          description: "Export memory to a directory",
          options: [pathOption("--out", "Output directory", "folders")],
        },
        { name: "pull", description: "Pull memory from the remote" },
        {
          name: "tokens",
          description: "Estimate the token size of core memory",
          options: [
            pathOption("--memory-dir", "Memory directory", "folders"),
            value("--top", "Number of largest files to show", "N"),
            {
              name: "--format",
              description: "Output format",
              args: { name: "format", suggestions: ["text", "json"] },
            },
            { name: "--quiet", description: "Only print the total" },
          ],
        },
      ],
    },
    {
      name: "agents",
      description: "Agents subcommands (JSON-only)",
      subcommands: [
        {
          name: "list",
          description: "List agents",
          options: [
            value("--name", "Exact name match", "name"),
            value("--query", "Fuzzy search by name", "text"),
            value("--tags", "Filter by tags (comma-separated)", "tags"),
            {
              name: "--match-all-tags",
              description: "Require ALL tags (default: ANY)",
            },
            {
              name: "--include-blocks",
              description: "Include agent.blocks in response",
            },
            {
              name: "--shared",
              description: "List agents shared with the current user",
            },
            limit("Max results (default: 20)"),
          ],
        },
        {
          name: "create",
          description: "Create a memfs-enabled agent",
          options: [
            value("--name", 'Agent name (default: "Letta Code")', "name"),
            value("--model", "Model handle", "model"),
            {
              name: "--personality",
              description: "Personality preset",
              args: { name: "name", suggestions: personalities },
            },
            value("--description", "Agent description", "text"),
            value("--tags", "Tags (comma-separated)", "tags"),
            { name: "--pinned", description: "Pin the created agent globally" },
            {
              name: "--body",
              description:
                'Create from a JSON agent create request ("-" reads stdin)',
              args: { name: "path", template: "filepaths" },
              exclusiveOn: [
                "--name",
                "--model",
                "--personality",
                "--description",
                "--tags",
              ],
            },
          ],
        },
      ],
    },
    {
      name: ["model", "models"],
      description: "Get, list, or set models and reasoning (JSON-only)",
      subcommands: [
        {
          name: "get",
          description:
            "Show the effective model, context limit, and redacted model_settings",
          options: modelTargetOptions,
        },
        {
          name: "list",
          description:
            "List models, catalog IDs, reasoning levels, and structured-output support",
          options: [
            {
              name: "--byok",
              description: "List only BYOK/user-configured models",
              exclusiveOn: ["--hosted", "--worker"],
            },
            {
              name: "--hosted",
              description: "List only hosted (non-BYOK) models",
              exclusiveOn: ["--byok", "--worker"],
            },
            {
              name: "--structured-outputs",
              description: "List only models supporting structured outputs",
              exclusiveOn: ["--worker"],
            },
            {
              name: "--worker",
              description:
                "List an external worker's native models on this computer",
              exclusiveOn: ["--byok", "--hosted", "--structured-outputs"],
              args: {
                name: "name",
                suggestions: [
                  "claude-code",
                  "codex",
                  "opencode",
                  "cursor",
                  "antigravity",
                ],
              },
            },
          ],
        },
        {
          name: "set",
          description: "Select a model handle, catalog ID, or alias",
          args: { name: "handle", isOptional: true },
          options: [
            value(
              "--reasoning",
              "Set a reasoning level supported by the selected model",
              "level"
            ),
            value(
              "--model-settings",
              "Shallow-merge a JSON object into the target's model_settings",
              "json"
            ),
            ...modelTargetOptions,
          ],
        },
      ],
    },
    {
      name: "usage",
      description: "Show account plan and remaining credits (Markdown)",
    },
    {
      name: "permissions",
      description: "Report configured access for a Letta Cloud agent as JSON",
      options: [agent("Agent to inspect")],
    },
    {
      name: ["computers", "environments", "envs"],
      description: "List available remote computers (JSON-only)",
      subcommands: [
        {
          name: "list",
          description: "List remote computers",
          options: [
            limit("Max results (default: 50)"),
            value(
              "--after",
              "The id of the last record from the previous page",
              "id"
            ),
            {
              name: "--online-only",
              description:
                "Only include computers with a fresh active connection",
            },
          ],
        },
        {
          name: "current",
          description: "Show this computer's stable deviceId",
        },
      ],
    },
    {
      name: "teleport",
      description: "Move the current conversation between computers",
      args: {
        name: "computer",
        description: "Computer name, device-id, connection-id, or computer id",
      },
      subcommands: [
        {
          name: "list",
          description: "Print accessible online remote computers as JSON",
        },
        { name: "cloud", description: "Teleport to the agent's Cloud sandbox" },
        {
          name: "local",
          description: "Teleport to the one online Desktop computer",
        },
      ],
    },
    {
      name: "messages",
      description: "Messages subcommands (JSON-only)",
      subcommands: [
        {
          name: "search",
          description: "Search messages",
          options: [
            value("--query", "Search query (required)", "text"),
            {
              name: "--mode",
              description:
                "Search mode (default: fts locally, hybrid on Cloud)",
              args: { name: "mode", suggestions: ["vector", "fts", "hybrid"] },
            },
            value(
              "--start-date",
              "Filter messages after this date (ISO format)",
              "date"
            ),
            value(
              "--end-date",
              "Filter messages before this date (ISO format)",
              "date"
            ),
            limit("Max results (default: 10)"),
            {
              name: "--all-agents",
              description: "Search all agents, not just current agent",
            },
            agent("Explicit agent ID (overrides LETTA_AGENT_ID)", true),
            conversation(
              'Conversation ID to search; "default" requires an agent',
              "--conversation-id"
            ),
            compact,
          ],
        },
        {
          name: "list",
          description: "List messages",
          options: [
            agent("Agent ID (overrides LETTA_AGENT_ID)", true),
            conversation(
              "Conversation ID to list (default: default)",
              "--conversation-id"
            ),
            value(
              "--after",
              "Cursor: get messages after this ID",
              "message-id"
            ),
            value(
              "--before",
              "Cursor: get messages before this ID",
              "message-id"
            ),
            {
              name: "--order",
              description: "Sort order (default: desc = newest first)",
              args: { name: "order", suggestions: ["asc", "desc"] },
            },
            limit("Max results (default: 20)"),
            includeErrors,
            value(
              "--start-date",
              "Client-side filter: after this date (ISO format)",
              "date"
            ),
            value(
              "--end-date",
              "Client-side filter: before this date (ISO format)",
              "date"
            ),
            compact,
          ],
        },
        {
          name: "transcript",
          description: "Export a conversation transcript",
          options: [
            conversation(
              "Conversation ID to export (required)",
              "--conversation-id"
            ),
            agent('Required when conversation is "default"', true),
            limit("Page size while fetching (default: 100)"),
            value(
              "--max-pages",
              "Max pagination pages to fetch (default: 200)",
              "n"
            ),
            includeErrors,
            {
              name: ["--out", "--output"],
              description: "Write transcript text to file",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
        {
          name: "status",
          description: "Inspect message status for a conversation",
          options: [
            conversation("Conversation ID (required)", "--conversation-id"),
            agent("Agent ID", true),
          ],
        },
      ],
    },
    {
      name: "steps",
      description: "Read step metadata and provider traces (JSON-only)",
      subcommands: [
        {
          name: "trace",
          description: "Read step metadata and an available provider trace",
          options: [agent("Agent ID"), value("--step", "Step ID", "step-id")],
        },
      ],
    },
    {
      name: "mcp",
      description: "List, search, and call MCP servers available to an agent",
      options: [
        {
          ...agent("Agent ID. Defaults to LETTA_AGENT_ID or AGENT_ID", true),
          isPersistent: true,
        },
      ],
      subcommands: [
        {
          name: "serve",
          description: "Run a stdio MCP relay for caller-scoped Cloud tools",
        },
        {
          name: "list",
          description: "List MCP servers available to the agent",
        },
        {
          name: "get",
          description: "Print one server's redacted connection configuration",
          args: { name: "server" },
        },
        {
          name: ["tools", "list-tools"],
          description: "List tool names and descriptions",
          args: { name: "server", isOptional: true },
          options: [
            {
              name: "--full",
              description: "Include complete schemas in tools output",
            },
          ],
        },
        {
          name: "schema",
          description: "Print one tool's complete schema",
          args: { name: "tool-name" },
        },
        {
          name: "search",
          description: "Search tools available to the agent",
          args: { name: "query" },
          options: [
            {
              name: "--mode",
              description: "Search mode (default: hybrid)",
              args: { name: "mode", suggestions: ["hybrid", "vector", "fts"] },
            },
            limit("Search result limit from 1 to 100 (default: 5)"),
          ],
        },
        {
          name: ["call", "run", "run-tool"],
          description:
            "Call one exact tool name and print an MCP CallToolResult",
          args: { name: "tool-name" },
          options: toolArgs,
        },
        {
          name: "events",
          description: "List MCP event types on a configured server",
          args: { name: "server" },
        },
        {
          name: "watch",
          description:
            "Subscribe to an event and stream JSON lines until stopped",
          args: [{ name: "server" }, { name: "event" }],
          options: [
            ...toolArgs,
            {
              name: "--delivery",
              description: "Override delivery mode",
              args: { name: "mode", suggestions: ["webhook", "push", "poll"] },
            },
            value(
              "--max-age-ms",
              "Bound replay to this many milliseconds",
              "n"
            ),
            value("--min-poll-ms", "Poll interval floor (default: 1000)", "n"),
            value(
              "--webhook-url",
              "HTTPS callback forwarding to this watch (enables webhook delivery)",
              "url"
            ),
            {
              ...value(
                "--webhook-port",
                "Local loopback receiver port (default: 8765)",
                "n"
              ),
              dependsOn: ["--webhook-url"],
            },
          ],
        },
        {
          name: "connect",
          description:
            "Authorize a service in this computer's browser and save the connection to the Cloud agent",
          args: { name: "service", suggestions: ["comfy", "datadog"] },
          options: [
            value("--server-url", "MCP server URL for connect", "url"),
            value(
              "--client-name",
              "Application name shown on the provider's consent screen",
              "name"
            ),
          ],
        },
      ],
    },
    {
      name: "mods",
      description: "List and manage local mods",
      subcommands: [
        {
          name: "list",
          description: "List mods",
          options: [
            agent("Include agent mods from this agent's MemFS directory", true),
          ],
        },
        {
          name: "package",
          description: "Package a mod file",
          args: { name: "mod-file", template: "filepaths" },
          options: [
            value("--name", "Package name", "package-name"),
            pathOption("--out", "Output directory", "folders"),
          ],
        },
        {
          name: "update",
          description: "Update a mod package",
          args: { name: "package-spec" },
        },
        {
          name: "enable",
          description: "Enable a mod package",
          args: { name: "package-spec" },
        },
        {
          name: "disable",
          description: "Disable a mod package",
          args: { name: "package-spec" },
        },
        {
          name: "remove",
          description: "Remove a mod package",
          args: { name: "package-spec" },
        },
      ],
    },
    {
      name: "sandbox",
      description: "Transfer files to or from the current Cloud sandbox",
      subcommands: [
        {
          name: "upload",
          description: "Upload a local file to /root/downloads in the sandbox",
          args: { name: "local-path", template: "filepaths" },
          options: [...sandboxTarget],
        },
        {
          name: "download",
          description: "Download a file from /root/downloads in the sandbox",
          args: { name: "sandbox-path" },
          options: [
            pathOption("--to", "Local destination path"),
            ...sandboxTarget,
          ],
        },
        {
          name: "desktop-link",
          description:
            "Print a browser viewer URL for the sandbox's live desktop",
          options: [...sandboxTarget],
        },
        {
          name: "expose",
          description: "Expose a sandbox port at a URL",
          args: { name: "port" },
          options: [
            {
              name: "--public",
              description: "Allow anyone with the URL to access the app",
              exclusiveOn: ["--private"],
            },
            {
              name: "--private",
              description: "Keep the exposure private (default; no-op)",
              exclusiveOn: ["--public"],
            },
            {
              ...value(
                "--expires-in",
                "Create or renew the URL with this remaining lifetime (1m to 24h)",
                "duration"
              ),
              exclusiveOn: ["--extend-by"],
            },
            {
              ...value(
                "--extend-by",
                "Add time to the current deadline (1m to 24h)",
                "duration"
              ),
              exclusiveOn: ["--expires-in"],
            },
          ],
        },
      ],
    },
    keyValueStore("variable", "variable", "List variable names and values"),
    keyValueStore("secret", "secret", "List secret names (never values)"),
    {
      name: "server",
      description: "Run a remote computer, channels, or the App Server",
      options: [
        ...registrationOptions,
        ...remoteOptions,
        // Without --listen, `server` runs remote mode, which rejects these
        ...appServerOptions.map((option) =>
          option.name === "--listen"
            ? option
            : { ...option, dependsOn: ["--listen"] }
        ),
      ],
    },
    {
      name: "remote",
      description:
        "Register this computer to receive messages from Letta Cloud",
      hidden: true,
      options: [...registrationOptions, ...remoteOptions],
    },
    {
      name: "app-server",
      description: "Run the App Server (deprecated: use letta server --listen)",
      deprecated: true,
      options: [...registrationOptions, ...appServerOptions],
    },
    {
      name: "channel-gateway",
      description: "Run the channel gateway process",
      hidden: true,
      options: [
        value("--app-server-url", "App Server URL", "url"),
        {
          name: "--channels",
          description: "Comma-separated channel names",
          args: { name: "list", suggestions: channels },
        },
        value("--restore-agent-scope", "Agent scope to restore", "scope"),
        {
          name: "--allow-startup-errors",
          description: "Keep running when a channel fails to start",
        },
        {
          name: "--install-channel-runtimes",
          description: "Install missing runtime dependencies for channels",
        },
        {
          name: "--restore-enabled-channels",
          description: "Restore previously enabled channels",
        },
      ],
    },
    {
      name: "feedback",
      description: "Send feedback to the Letta team",
      options: [
        {
          ...value("--message", "Feedback to send to the Letta team", "text"),
          exclusiveOn: ["--message-file"],
        },
        {
          name: "--message-file",
          description: "Read the feedback from a UTF-8 text file",
          args: { name: "path", template: "filepaths" },
          exclusiveOn: ["--message"],
        },
      ],
    },
    {
      name: "connect",
      description: "Connect providers from terminal",
      args: [
        { name: "provider", suggestions: providers },
        { name: "api_key", isOptional: true },
      ],
      options: [
        value("--api-key", "Provider API key", "api_key"),
        {
          name: "--method",
          description: "Login method",
          args: {
            name: "method",
            suggestions: ["browser", "device-code", "iam", "profile"],
          },
        },
        value("--access-key", "AWS access key ID (Bedrock IAM)", "id"),
        value("--secret-key", "AWS secret access key (Bedrock IAM)", "key"),
        value("--region", "AWS region (Bedrock)", "region"),
        value("--profile", "AWS profile name (Bedrock)", "name"),
        value("--base-url", "Provider base URL", "url"),
        value("--name", "Name to save the provider under", "name"),
        {
          ...value("--timeout", "Request timeout (e.g. 600s)", "duration"),
          exclusiveOn: ["--no-timeout"],
        },
        {
          name: "--no-timeout",
          description: "Disable the request timeout",
          exclusiveOn: ["--timeout"],
        },
      ],
    },
    {
      name: "backend",
      description: "Show or set the default backend",
      args: {
        name: "mode",
        isOptional: true,
        suggestions: [
          { name: "cloud", description: "Use Letta Cloud by default" },
          { name: "local", description: "Use local mode by default" },
          { name: "api", description: "Legacy name for cloud", hidden: true },
        ],
      },
    },
    { name: "setup", description: "Re-run first-run setup" },
    {
      name: "install",
      description: "Install a skill or mod package",
      args: installArgs,
      options: installOptions,
    },
    {
      name: "shared-memory",
      description: "Manage shared memory repositories (JSON-only)",
      options: [
        {
          ...agent("Agent ID (defaults to AGENT_ID/LETTA_AGENT_ID)", true),
          isPersistent: true,
        },
      ],
      subcommands: [
        {
          name: "list",
          description:
            "List org repositories, marking which are attached to the agent",
        },
        {
          name: "create",
          description: "Create a new shared memory repository",
          options: [value("--name", "Repository name", "name")],
        },
        {
          name: "attach",
          description: "Attach a repository to the agent",
          args: { name: "name-or-id" },
        },
        {
          name: "detach",
          description: "Detach a repository from the agent",
          args: { name: "name-or-id" },
        },
        {
          name: "sync",
          description:
            "Clone/pull local mounts for every repository attached to the agent",
        },
        {
          name: "history",
          description: "List commits for a repository",
          args: { name: "name-or-id" },
          options: [
            value("--path", "Scope history to this file", "file"),
            limit("Max results"),
          ],
        },
      ],
    },
    {
      name: "skills",
      description: "List or delete installed agent skills",
      subcommands: [
        {
          name: "install",
          description: "Install a skill or mod package",
          args: installArgs,
          options: installOptions,
        },
        {
          name: "list",
          description: "List installed skills",
          options: installOptions.slice(0, 2),
        },
        {
          name: ["delete", "remove", "rm"],
          description: "Delete an installed skill",
          args: { name: "skill_name" },
          options: installOptions.slice(0, 2),
        },
      ],
    },
    {
      name: "monitors",
      description: "List and resume monitors",
      subcommands: [
        {
          name: "list",
          description: "List monitors for the current conversation",
          options: [
            agent("List agent-wide records"),
            value("--status", "Filter by status", "status"),
            json,
          ],
        },
        {
          name: "resume",
          description: "Print the tool call that resumes a monitor",
          args: { name: "id" },
        },
      ],
    },
    {
      name: "cron",
      description: "Schedule prompts for an agent (JSON-only)",
      subcommands: [
        {
          name: "add",
          description: "Add a scheduled task",
          options: [
            value("--name", "Schedule name (required)", "name"),
            value("--description", "Schedule description (required)", "text"),
            value("--prompt", "Prompt to send to the agent (required)", "text"),
            {
              ...value(
                "--every",
                "Recurring interval (e.g. 5m, 2h, 1d)",
                "interval"
              ),
              exclusiveOn: ["--at", "--cron"],
            },
            {
              ...value(
                "--at",
                'Scheduled time (e.g. "in 45m", "3:00pm", or an RFC 3339 timestamp)',
                "time"
              ),
              exclusiveOn: ["--every", "--cron"],
            },
            {
              name: "--once",
              description: "Fire once (with --at); default for --at",
              dependsOn: ["--at"],
            },
            {
              ...value("--cron", "Raw 5-field cron expression", "expr"),
              exclusiveOn: ["--every", "--at"],
            },
            agent(),
            {
              name: "--conversation",
              description: "Conversation target",
              args: {
                name: "id",
                suggestions: [
                  { name: "new", description: "Fresh conversation per fire" },
                  { name: "self", description: "The current conversation" },
                  { name: "default", description: "The agent default" },
                ],
              },
            },
            value(
              "--computer",
              "Run on another connected computer (deviceId, id, or name)",
              "id"
            ),
          ],
        },
        {
          name: "list",
          description: "List scheduled tasks",
          options: [
            agent("Filter by agent ID"),
            conversation("Filter by conversation ID"),
          ],
        },
        {
          name: "get",
          description: "Show a scheduled task",
          args: { name: "id|name" },
          options: [agent()],
        },
        {
          name: "runs",
          description: "Show a task's run log",
          options: [
            value("--id", "Task ID (required)", "id"),
            limit("Max results (default: 50)"),
            value("--run-id", "Only show this run", "id"),
            agent(
              "Agent ID for Cloud schedule runs (defaults to LETTA_AGENT_ID)"
            ),
          ],
        },
        {
          name: ["delete", "remove"],
          description: "Delete a scheduled task",
          args: { name: "id|name", isOptional: true },
          options: [
            {
              name: "--all",
              description: "Delete all tasks for the given agent",
            },
            agent(),
          ],
        },
      ],
    },
    {
      name: "channels",
      description: "Configure messaging channels (JSON-only)",
      subcommands: [
        {
          name: "install",
          description: "Install channel runtime dependencies",
          args: { name: "channel", suggestions: channels },
        },
        {
          name: "configure",
          description: "Set up a channel (interactive wizard)",
          args: { name: "channel", suggestions: channels },
        },
        {
          name: "status",
          description: "Show channel config, routing, pairing state",
        },
        {
          name: "route",
          description: "Manage the routing table",
          subcommands: [
            {
              name: "list",
              description: "Show routing table",
              options: [channelOption],
            },
            {
              name: "add",
              description: "Add a route",
              options: [
                channelOption,
                value(
                  "--account-id",
                  "Channel account ID (required when multiple accounts exist)",
                  "id"
                ),
                value(
                  "--chat-id",
                  "Chat/conversation ID on the platform",
                  "id"
                ),
                agent(),
                conversation(
                  "Conversation ID (defaults to LETTA_CONVERSATION_ID)"
                ),
              ],
            },
            {
              name: "remove",
              description: "Remove a route",
              options: [
                channelOption,
                value("--account-id", "Channel account ID", "id"),
                value(
                  "--chat-id",
                  "Chat/conversation ID on the platform",
                  "id"
                ),
              ],
            },
          ],
        },
        {
          name: "bind",
          description: "Bind a Slack app to an agent",
          options: [
            {
              name: "--channel",
              description: "Channel name (Slack only)",
              args: { name: "channel", suggestions: ["slack"] },
            },
            value(
              "--account-id",
              "Channel account ID (inferred when only one account exists)",
              "id"
            ),
            agent(),
          ],
        },
        {
          name: "pair",
          description: "Approve pairing and bind to agent",
          options: [
            channelOption,
            value(
              "--account-id",
              "Channel account ID (inferred when only one account exists)",
              "id"
            ),
            value("--code", "Pairing code from the bot", "code"),
            agent(),
            conversation("Conversation ID (defaults to LETTA_CONVERSATION_ID)"),
          ],
        },
      ],
    },
    {
      name: "local-backend",
      description: "Local backend maintenance",
      subcommands: [
        {
          name: "migrate-transcripts",
          description:
            "Migrate unversioned local backend transcripts to the versioned format",
          options: [
            pathOption("--storage-dir", "Storage directory", "folders"),
            {
              name: "--dry-run",
              description: "Show what would change without writing",
            },
          ],
        },
      ],
    },
    {
      name: ["trajectories", "trajectory"],
      description:
        "Normalize historical coding-agent sessions into trajectory-v1 JSON files",
      subcommands: [
        {
          name: "export",
          description:
            "Discover native session stores, normalize each session, and write them out",
          options: [
            pathOption(
              "--out",
              "Output directory (default: /tmp/letta-trajectories)",
              "folders"
            ),
            {
              ...value("--source", "Only export this source", "name"),
              isRepeatable: true,
            },
            {
              ...value(
                "--root",
                "Override a source's store root",
                "source:path"
              ),
              isRepeatable: true,
            },
            {
              ...value(
                "--transcript",
                "Also normalize an explicit transcript file",
                "source:path"
              ),
              isRepeatable: true,
            },
            {
              ...value(
                "--deepagents",
                "Also normalize a Deep Agents checkpoint from a SQLite store",
                "db:thread"
              ),
              isRepeatable: true,
            },
            pathOption(
              "--project",
              "Keep only sessions whose working directory starts with this path",
              "folders"
            ),
            {
              name: "--json",
              description: "Emit the manifest as JSON on stdout",
            },
          ],
        },
        {
          name: "detect",
          description:
            "Report how many sessions each source's local store holds",
          options: [json],
        },
        {
          name: "list",
          description: "List exported sessions from the manifest",
          options: [...trajectoryFilters, json],
        },
        {
          name: "view",
          description: "Render one exported session as a readable conversation",
          args: {
            name: "file|sessionId",
            template: "filepaths",
          },
          options: [
            trajectoryFilters[0],
            { name: "--tools", description: "Include tool records" },
            { name: "--reasoning", description: "Include reasoning records" },
          ],
        },
        {
          name: "search",
          description: "Search message content across all exported sessions",
          args: { name: "keyword" },
          options: [
            ...trajectoryFilters,
            {
              name: "--role",
              description: "Only messages from this role",
              args: { name: "role", suggestions: ["user", "assistant"] },
            },
            json,
          ],
        },
      ],
    },
  ],
  options: [
    help,
    { name: ["-v", "--version"], description: "Print version and exit" },
    {
      name: ["--update", "--upgrade"],
      description: "Check for updates and install (same as letta update)",
    },
    {
      name: "--info",
      description: "Show current directory, skills, and pinned agents",
    },
    {
      name: ["-r", "--resume"],
      description: "Open agent selector UI after loading",
    },
    {
      name: ["-C", "--conversation", "--conv"],
      description: "Use a specific conversation ID",
      args: { name: "id" },
    },
    {
      name: "--new-agent",
      description: "Create new agent directly (skip profile selection)",
    },
    {
      name: "--new",
      description: "Create new conversation (for concurrent sessions)",
    },
    value(
      "--base-tools",
      'Comma-separated base tools to attach when using --new-agent (e.g. "memory,web_search,fetch_webpage")',
      "list"
    ),
    {
      name: ["-a", "--agent"],
      description: "Use a specific agent ID",
      args: { name: "id" },
    },
    {
      name: ["-n", "--name"],
      description:
        "Resume agent by name (from pinned agents, case-insensitive)",
      args: { name: "name" },
    },
    {
      name: ["-m", "--model"],
      description:
        'Model ID or handle (e.g. "opus-4.5" or "anthropic/claude-opus-4-5")',
      args: { name: "id" },
    },
    value("--embedding", "Embedding model handle for a new agent", "handle"),
    {
      name: ["-s", "--system"],
      description: "System prompt preset ID (applies to new or existing agent)",
      args: {
        name: "id",
        suggestions: [
          { name: "default", description: "Alias for letta" },
          { name: "letta", description: "Full Letta Code system prompt" },
          {
            name: "source-claude",
            description: "Source-faithful Claude Code prompt",
          },
          {
            name: "source-codex",
            description: "Source-faithful OpenAI Codex prompt",
          },
          {
            name: "source-gemini",
            description: "Source-faithful Gemini CLI prompt",
          },
        ],
      },
      exclusiveOn: ["--system-custom"],
    },
    {
      ...value("--system-custom", "Custom system prompt text", "text"),
      exclusiveOn: ["-s", "--system"],
    },
    {
      name: "--personality",
      description: "Personality preset for --new-agent",
      args: { name: "name", suggestions: personalities },
    },
    {
      name: "--toolset",
      description:
        "Toolset mode (manual values override model-based auto-selection)",
      args: {
        name: "name",
        suggestions: ["auto", "letta", "none", "default", "codex"],
      },
    },
    { name: ["-p", "--prompt"], description: "Headless prompt mode" },
    {
      name: "--backend",
      description: "Backend mode for this run",
      isPersistent: true,
      args: {
        name: "mode",
        suggestions: [
          { name: "cloud", description: "Letta Cloud" },
          { name: "local", description: "Local mode" },
          { name: "api", description: "Legacy name for cloud", hidden: true },
        ],
      },
    },
    value("--tools", "Comma-separated tools to enable", "list"),
    value("--allowedTools", "Permission rules for tools to allow", "rules"),
    value("--disallowedTools", "Permission rules for tools to deny", "rules"),
    {
      name: "--permission-mode",
      description: "Permission mode for this session",
      args: {
        name: "mode",
        suggestions: [
          { name: "unrestricted", description: "Allow every tool (default)" },
          { name: "standard", description: "Ask before risky tools" },
          { name: "acceptEdits", description: "Auto-allow file edits" },
          { name: "strict", description: "Ask before every tool" },
        ],
      },
    },
    { name: "--yolo", description: "Use the unrestricted permission mode" },
    {
      name: "--disable-memory-guard",
      description:
        "Disable the cross-agent memory guard for this parent agent process",
    },
    {
      name: "--output-format",
      description: "Output format for headless mode (default: text)",
      args: { name: "fmt", suggestions: ["text", "json", "stream-json"] },
    },
    value(
      "--client-message-id",
      "Client identity for the initial Cloud input (not a command request_id)",
      "id"
    ),
    {
      name: "--no-wait",
      description:
        "Submit a Cloud message and return its acceptance receipt without waiting for an answer",
    },
    {
      name: "--input-format",
      description:
        "Input format for headless mode; reads JSON messages from stdin",
      args: { name: "fmt", suggestions: ["stream-json"] },
    },
    {
      name: "--include-partial-messages",
      description:
        "Emit stream_event wrappers for each chunk (stream-json only)",
    },
    value(
      "--from-agent",
      "Inject agent-to-agent system reminder (headless mode)",
      "id"
    ),
    {
      name: "--computer",
      description:
        "Route headless message through 'cloud' or a computer by name, device ID, or connection ID",
      args: { name: "selector", suggestions: ["cloud"] },
    },
    {
      name: ["--environment", "--env"],
      description: "Legacy alias for --computer",
      deprecated: true,
      args: { name: "selector" },
    },
    pathOption(
      "--skills",
      "Custom path to skills directory (default: .skills in current directory)",
      "folders"
    ),
    {
      name: "--skill-sources",
      description: "Comma-separated skill sources (default: all)",
      args: {
        name: "csv",
        suggestions: ["all", "bundled", "global", "agent", "project"],
      },
    },
    value(
      "--pre-load-skills",
      "Comma-separated skills to preload (headless mode)",
      "list"
    ),
    value(
      "--tags",
      "Comma-separated tags for a new agent (headless mode)",
      "tags"
    ),
    {
      name: "--memfs",
      description: "Enable memory filesystem for this agent",
      exclusiveOn: ["--no-memfs"],
    },
    {
      name: "--no-memfs",
      description: "Disable memory filesystem for this agent",
      exclusiveOn: ["--memfs"],
    },
    {
      name: "--ephemeral",
      description: "Run in a temporary conversation with no agent or memory",
    },
    {
      name: "--stateless",
      description: "Run an existing agent without MemFS enablement or sync",
    },
    {
      name: "--memfs-startup",
      description: "Startup memfs pull policy for headless mode",
      args: { name: "m", suggestions: ["blocking", "background", "skip"] },
    },
    { name: "--no-skills", description: "Disable automatic skill discovery" },
    {
      name: "--no-bundled-skills",
      description: "Disable automatic discovery of bundled skills",
    },
    {
      name: "--no-system-info-reminder",
      description:
        "Disable first-turn environment reminder (device/git/cwd context)",
    },
    {
      name: ["--no-mods", "--no-extensions"],
      description: "Disable local mods for this session",
    },
    {
      name: "--reflection-trigger",
      description: "Sleeptime trigger (requires memfs unless off)",
      args: {
        name: "mode",
        suggestions: ["off", "step-count", "compaction-event"],
      },
    },
    value(
      "--reflection-step-count",
      "Sleeptime step-count interval (positive integer)",
      "n"
    ),
    value("--max-turns", "Maximum agent turns (headless mode)", "n"),
    {
      ...value("--dev-backend", "Development backend", "backend"),
      hidden: true,
    },
  ],
};

export default completionSpec;
