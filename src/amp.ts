// Amp CLI v0.0.1796414441-g59aa73 (npm "latest" of @ampcode/cli, which @sourcegraph/amp now wraps, 2026-12-04).
// Source: `--help` on every command of the binary, the option choices and hidden flags in the command tree that
// `amp completions zsh` embeds, and hidden commands found in its string table and confirmed with `--help`
// (marked hidden: sync, status, app, install, agent, secrets proxy, skill import/update, threads import report,
// orb connect, projects registry-login, config model-providers google).
// Not listed: internal helpers (git-credential-helper, sign-commit, curl, keyboard-tester, projects
// registry-credential, orb scratchpad-*, orb mac-sidecar-gateway, threads attach-executor-diagnostics),
// undocumented stubs (threads handoff, threads fork), internal root flags (--headless, --observe, --format,
// --jetbrains, --interactive) and commander's `help` subcommands.
// No generators: every list command (threads, mcp, skills, providers) needs auth and a network round trip.

const visibilities: Fig.Suggestion[] = [
  { name: "private", description: "Only you" },
  { name: "unlisted", description: "Anyone with the link" },
  { name: "workspace", description: "Members of your workspace" },
  { name: "group", description: "Members of a group" },
];

const modes = ["low", "medium", "high", "ultra", "claude-code"];

const efforts = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];

const orbSizes = [
  "a1.tiny",
  "a1.small",
  "a1.medium",
  "a1.large",
  "a1.xxlarge",
  "a1.3xlarge",
];

const boxSizes = ["b1.tiny", "b1.small", "b1.medium", "b1.large"];

const routers = [
  "ollama-cloud",
  "openrouter",
  "vercel",
  "cloudflare",
  "ngrok",
  "google-cloud-agent-platform",
  "google-ai-studio",
  "amazon-bedrock",
  "azure-ai-foundry",
  "opencode-go",
  "deepseek",
  "zai",
  "alibaba",
  "kimi",
  "fireworks",
  "baseten",
  "nvidia",
  "boundless",
  "custom-url",
];

const apiFormats = [
  "chat-completions",
  "responses",
  "anthropic-messages",
  "google-genai",
];

const fileArg = (name = "path"): Fig.Arg => ({
  name,
  template: "filepaths",
});

const flag = (name: Fig.SingleOrArray<string>, description: string) => ({
  name,
  description,
});

const valued = (
  name: Fig.SingleOrArray<string>,
  description: string,
  arg: string | Fig.Arg,
  extra: Partial<Fig.Option> = {}
): Fig.Option => ({
  name,
  description,
  args: typeof arg === "string" ? { name: arg } : arg,
  ...extra,
});

const json = (description = "Output as JSON") => flag("--json", description);
const yes = (description: string) => flag(["-y", "--yes"], description);
const thread: Fig.Arg = { name: "thread", description: "Thread URL or ID" };
const threadOpt = (
  description = "Thread URL or ID (defaults to AMP_THREAD_ID)"
) => valued("--thread", description, "thread");
const project: Fig.Arg = {
  name: "project",
  description: "Project ID, [@]namespace/name, or repository",
};
const machine: Fig.Arg = {
  name: "namespace/name",
  description: "Box machine",
};

// Global options: shown under "Global options" on every subcommand.
const persistent: Fig.Option[] = [
  valued("--visibility", "Set thread visibility", {
    name: "visibility",
    suggestions: visibilities,
  }),
  flag(["-V", "-v", "--version"], "Print the version number and exit"),
  valued("--settings-file", "Custom settings file path", fileArg()),
  valued("--log-level", "Set log level", "level"),
  valued("--log-file", "Set log file location", fileArg()),
  valued(
    "--mcp-config",
    "JSON configuration or file path for MCP servers to merge with existing settings",
    fileArg("json-or-path")
  ),
  valued(
    ["-m", "--mode"],
    "Set the agent mode: a mode, a model as provider/name, or a plugin mode",
    { name: "mode", suggestions: modes }
  ),
  valued(
    "--effort",
    "Set the reasoning effort for a new thread on a model (from --model, or a model passed to --mode)",
    { name: "level", suggestions: efforts }
  ),
  valued("--features", "Enable comma-separated thread features", {
    name: "features",
    suggestions: [
      { name: "fast", description: "Faster serving, billed at a premium" },
      { name: "plaid", description: "Ultrafast serving for GPT-6 Astra" },
      { name: "pro", description: "GPT-5.6 Pro mode (OpenAI API only)" },
    ],
  }),
  flag("--fast", "Run new threads at Fast speed; alias for --features fast"),
  valued("--executor", "Run a new thread locally, in an orb, or on a runner", {
    name: "executor",
    suggestions: ["local", "orb", "runner:"],
  }),
  valued(
    "--runner-dir",
    "With --executor runner:<id>, the directory served by the runner for the new thread",
    { name: "dir", template: "folders" }
  ),
  flag(
    "--no-tui",
    "Run without a TUI: serve remote thread creation requests for the current directory"
  ),
  flag("--share", "Share this --no-tui runner with your workspace"),
  flag(
    "--desktop",
    "Share a desktop with threads served by this --no-tui runner"
  ),
  flag(
    "--share-network",
    "Let your orbs browse the web through this --no-tui runner's network"
  ),
  flag(
    "--amp-env",
    "Inject the Secrets & Env Vars configured on ampcode.com into threads this --no-tui runner serves"
  ),
  valued("--model", "Run new threads on this model (instead of --mode)", {
    name: "provider/name",
  }),
  valued(
    "--attach",
    "With remote execute mode, upload a local file and add its URL to the message",
    fileArg(),
    { isRepeatable: true }
  ),
  valued(
    "--profile",
    "With --orb-execute, start the orb's Desktop Chrome with this profile",
    "profile"
  ),
  valued("--title", "With --execute, set the title of the new thread", "title"),
  flag(
    "--stream-json",
    "With --execute, output Claude Code-compatible stream JSON"
  ),
  flag(
    "--stream-json-thinking",
    "Include thinking blocks in stream JSON output; implies --stream-json"
  ),
  flag(
    "--stream-json-input",
    "Read JSON Lines user messages from stdin; requires --execute and --stream-json"
  ),
  valued(
    "--plugin-ready-timeout",
    "With --execute, seconds to wait for plugins to become ready (bare flag: 10, max 300, 0 disables)",
    { name: "seconds", isOptional: true }
  ),
  flag(
    "--timings",
    "With --execute, print startup and execution timings to stderr"
  ),
  flag(
    "--no-archive-after-execute",
    "Leave the thread unarchived after --execute finishes"
  ),
  valued(
    ["-l", "--label"],
    "Add a label to the thread created or continued by this command",
    "label",
    { isRepeatable: true }
  ),
  valued(
    "--space",
    "With --execute, add the thread to this Space (URL or ID)",
    "space"
  ),
  flag(["-h", "--help"], "Display help for command"),
].map((o) => ({ ...o, isPersistent: true }));

const execute = valued(
  ["-x", "--execute"],
  "Use execute mode, optionally with a user message; prints only the last assistant message",
  { name: "message", isOptional: true }
);
const orbExecute = flag(
  ["-ox", "--orb-execute"],
  "With --execute, run in an async orb on the Amp server"
);

const threadImport = (
  name: Fig.SingleOrArray<string>,
  description: string,
  idName: string,
  dirs: Fig.Option[]
): Fig.Subcommand => ({
  name,
  description,
  args: { name: idName, isOptional: true, isVariadic: true },
  options: [
    flag("--all", "Import every recent conversation on this machine"),
    valued(
      "--max-age",
      "With --all, only import conversations updated within this many days; 0 for no limit",
      "days"
    ),
    valued(
      "--limit",
      "Maximum number of conversations to import with --all",
      "n"
    ),
    flag(
      "--dry-run",
      "Read and convert conversations without creating Amp threads"
    ),
    valued(
      "--expect-user-email",
      "Require the Amp CLI to be signed in as this email",
      "email"
    ),
    flag(
      "--recheck",
      "With --all, ignore the local record of past imports and ask the server again"
    ),
    flag(
      "--reimport",
      "Import conversations again, replacing the messages of their existing Amp threads"
    ),
    json("Write progress as one JSON object per line"),
    ...dirs,
  ],
});

const dirOpt = (name: string, description: string) =>
  valued(name, description, { name: "path", template: "folders" });

const threads: Fig.Subcommand = {
  name: ["threads", "t", "thread"],
  description: "Manage threads; lists threads when no subcommand is given",
  options: [
    flag("--include-archived", "Include archived threads in the list"),
    valued("--limit", "Maximum number of threads to return", "number"),
    valued("--offset", "Number of threads to skip", "number"),
  ],
  subcommands: [
    {
      name: ["new", "n"],
      description: "Create a new empty thread and print its URL",
      options: [
        valued("--visibility", "Set thread visibility", {
          name: "visibility",
          suggestions: visibilities,
        }),
      ],
    },
    {
      name: ["continue", "c"],
      description: "Continue an existing thread by resuming the conversation",
      args: {
        name: "threads",
        description: "Thread URLs or IDs",
        isOptional: true,
        isVariadic: true,
      },
      options: [
        flag(
          "--last",
          "Continue the last thread in this checkout for the current mode"
        ),
        {
          name: "--pick",
          description: "Pick a thread interactively from a list",
          deprecated: { description: "The picker is now the default" },
        },
        execute,
        orbExecute,
      ],
    },
    {
      name: ["list", "l", "ls"],
      description:
        "List all your threads with their URLs, names, and last modified times",
      options: [
        flag("--include-archived", "Include archived threads in the list"),
        valued(
          "--installation-id",
          "Only list threads for a specific installation ID",
          "installationID"
        ),
        valued("--limit", "Maximum number of threads to return", "number"),
        valued("--offset", "Number of threads to skip", "number"),
        json(),
      ],
    },
    {
      name: "usage",
      description: "Show display cost information for a thread",
      args: thread,
      options: [
        flag("--details", "Show detailed credit, token, model, and tool usage"),
        valued(
          "--start",
          "Start of the usage range as an ISO 8601 timestamp",
          "timestamp"
        ),
        valued(
          "--end",
          "Exclusive end of the usage range as an ISO 8601 timestamp",
          "timestamp"
        ),
      ],
    },
    {
      name: ["context", "analyze-context"],
      description: "Print the estimated input context for a thread as JSON",
      args: thread,
    },
    {
      name: ["search", "find"],
      description: "Search for threads using a query DSL",
      args: {
        name: "query",
        description: "Keywords and filters such as repo:, author:me, after:7d",
      },
      options: [
        valued(
          ["-n", "--limit"],
          "Maximum number of threads to return",
          "number"
        ),
        json(),
      ],
    },
    {
      name: "color",
      description: "Set a thread color to a named color or an RGB hex color",
      args: [thread, { name: "color" }],
    },
    {
      name: "label",
      description: "Add labels to a thread without removing existing ones",
      args: [thread, { name: "labels", isVariadic: true }],
    },
    {
      name: ["share", "s"],
      description: "Change thread visibility",
      args: thread,
      options: [
        valued("--visibility", "Set thread visibility", {
          name: "visibility",
          suggestions: visibilities,
        }),
      ],
      subcommands: [
        {
          name: "multiplayer",
          description: "Turn multiplayer on or off",
          subcommands: [
            {
              name: "on",
              description:
                "Turn multiplayer on for the default duration (1 week)",
              args: thread,
            },
            {
              name: "off",
              description: "Turn multiplayer off",
              args: thread,
            },
            {
              name: "ttl",
              description:
                "Turn multiplayer on for a duration between 5 minutes and 7 days",
              args: thread,
              options: [
                valued("--minutes", "Duration in minutes", "minutes"),
                valued("--hours", "Duration in hours", "hours"),
                valued("--days", "Duration in days", "days"),
                valued("--weeks", "Duration in weeks", "weeks"),
              ],
            },
          ],
        },
      ],
    },
    {
      name: "import",
      description:
        "Import conversations from other coding agents as read-only Amp threads",
      subcommands: [
        {
          name: "detect",
          description:
            "Show which coding agents have conversations on this machine",
          options: [json()],
        },
        threadImport("codex", "Import Codex conversations", "threadIds", [
          dirOpt("--codex-dir", "Codex sessions directory"),
        ]),
        threadImport(
          ["claude", "claude-code"],
          "Import Claude Code sessions",
          "sessionIds",
          [dirOpt("--claude-dir", "Claude Code config directory")]
        ),
        threadImport("cursor", "Import Cursor chats", "chatIds", [
          dirOpt("--cursor-dir", "Cursor editor User directory"),
          dirOpt("--cursor-data-dir", "Cursor CLI data directory"),
        ]),
        threadImport(
          ["devin", "windsurf"],
          "Import Devin Local sessions (Devin Desktop and the devin CLI)",
          "sessionIds",
          [dirOpt("--devin-dir", "Devin data directory")]
        ),
        threadImport("opencode", "Import OpenCode sessions", "sessionIds", [
          dirOpt("--opencode-dir", "OpenCode data directory"),
        ]),
        threadImport("pi", "Import Pi sessions", "sessionIds", [
          dirOpt("--pi-dir", "Pi sessions directory"),
        ]),
        threadImport(
          "antigravity",
          "Import Antigravity CLI conversations",
          "sessionIds",
          []
        ),
        threadImport("conductor", "Import Conductor chats", "chatIds", [
          valued("--conductor-db", "Conductor database", fileArg()),
        ]),
        {
          name: "report",
          description:
            "Write a content-free report of how Amp's importers read local Codex and Claude Code conversations",
          hidden: true,
          args: fileArg("file"),
          options: [
            valued(
              "--codex-bin",
              "Codex executable for the parity check (default: codex on PATH)",
              fileArg()
            ),
          ],
        },
      ],
    },
    {
      name: ["rename", "r"],
      description: "Change the title of a thread",
      args: [thread, { name: "newName" }],
    },
    {
      name: "archive",
      description: "Archive a thread to hide it from the thread switcher",
      args: thread,
      options: [
        flag("--unarchive", "Unarchive the thread instead of archiving"),
      ],
    },
    {
      name: "delete",
      description:
        "Permanently delete a thread from the local client and the server",
      args: thread,
    },
    {
      name: ["markdown", "md"],
      description: "Render a thread as markdown",
      args: thread,
    },
    {
      name: "export",
      description: "Export a thread as JSON",
      args: thread,
    },
    {
      name: ["raw", "raw-thread"],
      description: "Export raw thread-actor data as JSON (internal users only)",
      args: thread,
    },
  ],
};

const toolMode = valued(
  "--mode",
  "Filter tools by agent mode (default: medium)",
  {
    name: "mode",
    suggestions: modes,
  }
);

const pluginTarget = (description: string) =>
  valued("--target", description, {
    name: "target",
    suggestions: ["system", "workspace"],
  });

const workspaceFlag = flag(
  ["-w", "--workspace"],
  "Use workspace permissions instead of global"
);
const permissionContext = (name: Fig.SingleOrArray<string>) =>
  valued(name, "Execution context", {
    name: "context",
    suggestions: ["thread", "subagent"],
  });

const remoteScope: Fig.Option[] = [
  flag("--personal", "Use remote MCP servers in your personal settings"),
  valued(
    "--workspace",
    "Use remote MCP servers for a workspace name or ID",
    "workspace"
  ),
  valued(
    "--project",
    "Use remote MCP servers for a project ID or namespace/name",
    "project"
  ),
  flag("--current-project", "Use the current directory's Amp project"),
].map((o) => ({ ...o, isPersistent: true }));

const headers = valued(
  "--headers",
  "Request headers as JSON [name, value] pairs",
  "json"
);
const secretHeaders = valued(
  "--secret-headers",
  "Comma-separated names of headers whose values are secret",
  "names"
);
const authType = valued("--auth", "Authentication type", {
  name: "type",
  suggestions: ["oauth", "bearer", "none", "workload-identity"],
});
const remoteAuth: Fig.Option[] = [
  authType,
  valued(
    "--bearer-token-file",
    "Read a bearer token from a file, or '-' for stdin",
    fileArg()
  ),
  headers,
  secretHeaders,
  valued("--oauth-client-id", "OAuth client ID", "id"),
  valued(
    "--oauth-client-secret-file",
    "Read an OAuth client secret from a file, or '-' for stdin",
    fileArg()
  ),
];
const server: Fig.Arg = { name: "server", description: "Server name or ID" };

const mcp: Fig.Subcommand = {
  name: "mcp",
  description:
    "Manage MCP servers in local settings or settings saved to ampcode.com",
  subcommands: [
    {
      name: "add",
      description: "Add an MCP server to amp.mcpServers in the settings file",
      args: [
        { name: "name" },
        {
          name: "args",
          description:
            "Server URL, or -- followed by the command and its arguments",
          isOptional: true,
          isVariadic: true,
        },
      ],
      options: [
        valued("--env", "Environment variables as KEY=VALUE pairs", "kv", {
          isRepeatable: true,
        }),
        valued(
          "--header",
          "HTTP headers as KEY=VALUE pairs for URL-based MCP servers",
          "kv",
          { isRepeatable: true }
        ),
        flag(
          "--workspace",
          "Target workspace settings instead of global settings"
        ),
      ],
    },
    {
      name: "list",
      description: "List MCP servers from your Amp account and local settings",
      options: [json()],
    },
    {
      name: "remove",
      description:
        "Remove an MCP server from amp.mcpServers in the settings file",
      args: { name: "name" },
    },
    {
      name: "remote",
      description: "Manage MCP servers saved to ampcode.com",
      options: remoteScope,
      subcommands: [
        {
          name: "list",
          description: "List stored remote MCP servers",
          options: [json()],
        },
        {
          name: "add",
          description: "Add a stored remote MCP server",
          args: [{ name: "name" }, { name: "url" }],
          options: [...remoteAuth, json()],
        },
        {
          name: "update",
          description: "Update a stored remote MCP server",
          args: server,
          options: [
            valued("--name", "New server name", "name"),
            valued("--url", "New server URL", "url"),
            ...remoteAuth,
            flag("--enabled", "Enable the server"),
            flag("--disabled", "Disable the server"),
            json(),
          ],
        },
        {
          name: "remove",
          description: "Remove a stored remote MCP server",
          args: server,
          options: [yes("Confirm removal"), json()],
        },
        {
          name: "check",
          description: "Check a stored remote MCP server and save its status",
          args: server,
          options: [json()],
        },
        {
          name: "tools",
          description:
            "List cached tools or refresh tools for a stored remote MCP server",
          args: server,
          options: [
            flag("--refresh", "Force a tool catalog refresh"),
            valued("--query", "Filter tools by name or description", "query"),
            valued("--page", "Zero-based result page", "page"),
            json(),
          ],
        },
        {
          name: "login",
          description: "Log in to a stored remote MCP server",
          args: server,
          options: [json()],
        },
        {
          name: "logout",
          description: "Log out of a stored remote MCP server",
          args: server,
          options: [json()],
        },
      ],
    },
    {
      name: "oauth",
      description:
        "Manage OAuth credentials for MCP servers in local CLI settings",
      subcommands: [
        {
          name: "login",
          description: "Register OAuth client credentials for an MCP server",
          args: { name: "server-name" },
          options: [
            valued("--server-url", "MCP server URL", "url"),
            valued("--client-id", "OAuth client ID", "id"),
            valued(
              "--client-secret",
              "OAuth client secret; only for clients that don't support PKCE",
              "secret"
            ),
            valued("--scopes", "OAuth scopes (comma-separated)", "scopes"),
            valued("--auth-url", "OAuth authorization URL", "url"),
            valued("--token-url", "OAuth token URL", "url"),
          ],
        },
        {
          name: "logout",
          description: "Remove OAuth credentials for an MCP server",
          args: { name: "server-name" },
        },
        {
          name: "status",
          description: "Show OAuth status for an MCP server",
          args: { name: "server-name" },
        },
      ],
    },
    {
      name: "doctor",
      description:
        "Wait for MCP initialization and show the status of configured servers",
      args: { name: "name", isOptional: true },
    },
    {
      name: "approve",
      description: "Approve a workspace MCP server for execution",
      args: { name: "name" },
    },
  ],
};

const connectionId: Fig.Arg = {
  name: "connection-id",
  description:
    "Model provider key ID, or an alias for your sole subscription of that type",
  suggestions: [
    "google_ai_ultra",
    "github_copilot",
    "claude_sub",
    "cursor_sub",
    "openai_chatgpt",
    "xai_grok",
  ],
};
const connName = valued("--name", "Connection name", "name");
const modelMapping = valued(
  "--model-mapping",
  "Newline- or comma-separated provider/model patterns served by this connection",
  "mapping"
);
const clearModelMapping = flag(
  "--clear-model-mapping",
  "Reset the connection to its default models"
);
const apiKeyFile = valued(
  "--api-key-file",
  "Read the API key from a file, or '-' for stdin",
  fileArg()
);
const ownerScope = [
  flag("--personal", "Use your personal account"),
  flag("--workspace", "Use your current workspace"),
];
const hostedInChina = flag(
  "--acknowledge-hosted-in-china",
  "Confirm without a prompt that you understand this provider is hosted in China"
);
const identityFederation: Fig.Option[] = [
  valued(
    "--anthropic-organization-id",
    "Anthropic organization ID for workload identity federation",
    "id"
  ),
  valued(
    "--anthropic-service-account-id",
    "Anthropic service account ID (svac_…) for workload identity federation",
    "id"
  ),
  valued(
    "--anthropic-federation-rule-id",
    "Anthropic federation rule ID (fdrl_…) for workload identity federation",
    "id"
  ),
  valued(
    "--openai-identity-provider-id",
    "OpenAI identity provider ID (idp_…) for workload identity federation",
    "id"
  ),
  valued(
    "--openai-service-account-id",
    "OpenAI service account ID (user-…) for workload identity federation",
    "id"
  ),
  valued(
    "--anthropic-workspace-id",
    "Anthropic workspace (wrkspc_…) the connection uses",
    "id"
  ),
];
const routerOptions: Fig.Option[] = [
  valued("--api-format", "Custom-url API format", {
    name: "format",
    suggestions: apiFormats,
  }),
  valued("--base-url", "Custom-url base URL, using HTTPS", "url"),
  valued("--cloudflare-account-id", "Cloudflare account ID", "id"),
  valued("--cloudflare-gateway-id", "Cloudflare AI Gateway ID", "id"),
  valued(
    "--workload-identity-provider",
    "Google-cloud-agent-platform workload identity pool provider",
    "resource-name"
  ),
  valued(
    "--google-cloud-project",
    "Google-cloud-agent-platform Google Cloud project ID to bill",
    "id"
  ),
  valued(
    "--google-cloud-location",
    "Google-cloud-agent-platform location, a region ID or global",
    "location"
  ),
  valued("--iam-role-arn", "Amazon-bedrock IAM role that trusts Amp", "arn"),
  valued(
    "--aws-region",
    "Amazon-bedrock AWS region of the Bedrock endpoint",
    "region"
  ),
  valued(
    "--entra-application",
    "Azure-ai-foundry Entra application as TENANT_ID/CLIENT_ID",
    "tenant-id/client-id"
  ),
  valued(
    "--foundry-resource",
    "Azure-ai-foundry Foundry resource name",
    "name"
  ),
  valued(
    "--openrouter-federation-policy-id",
    "OpenRouter federation policy ID for workload identity federation",
    "id"
  ),
  headers,
  secretHeaders,
  valued(
    "--query-params",
    "Custom-url query parameters as a JSON object",
    "json"
  ),
  valued(
    "--router-options",
    "Typed request options for openrouter, vercel, or cloudflare",
    "json"
  ),
  hostedInChina,
];

const modelProviders: Fig.Subcommand = {
  name: "model-providers",
  description: "Manage model provider keys and subscriptions",
  options: [
    json("Print the complete non-secret connection data as JSON"),
    flag(
      "--workspace",
      "List keys of your current workspace instead of your user"
    ),
  ],
  subcommands: [
    {
      name: "list",
      description:
        "List model provider keys and subscriptions in priority order",
      options: [
        json("Print the complete non-secret connection data as JSON"),
        flag(
          "--workspace",
          "List keys of your current workspace instead of your user"
        ),
      ],
    },
    {
      name: "activate",
      description: "Activate a model provider key",
      args: connectionId,
    },
    {
      name: "deactivate",
      description: "Deactivate a model provider key",
      args: connectionId,
      options: [yes("Confirm subscription deactivation")],
    },
    {
      name: "set-priority",
      description:
        "Change where a connection sits in the model routing precedence order",
      args: [
        connectionId,
        {
          name: "priority",
          description: "0 is tried first, higher numbers later",
        },
      ],
    },
    {
      name: "show",
      description:
        "Show complete non-secret model provider connection data as JSON",
      args: { name: "id" },
      options: [
        flag(
          "--workspace",
          "Read from your current workspace instead of your user"
        ),
      ],
    },
    {
      name: "delete",
      description: "Delete a model provider key or subscription",
      args: { name: "id" },
    },
    {
      name: "test",
      description: "Test a model provider key or subscription",
      args: { name: "id" },
    },
    {
      name: "check-access",
      description:
        "Check which model provider serves a model by running a small inference",
      options: [
        valued(
          "--provider-model",
          "Provider/model ID to check",
          "provider/model"
        ),
        valued(
          "--thread",
          "A thread you own to associate the inference with (defaults to AMP_THREAD_ID)",
          "thread-url-or-id"
        ),
        valued(
          "--provider-key",
          "Specific model provider key UUID (Amp staff only)",
          "uuid"
        ),
        valued("--prompt", "Test prompt (Amp staff only)", "text"),
        valued(
          "--reasoning-effort",
          "Reasoning effort (defaults to the model routing default)",
          { name: "effort", suggestions: efforts }
        ),
      ],
    },
    {
      name: "add-router",
      description:
        "Add an AI model router and select the models routed through it",
      args: { name: "router", suggestions: routers },
      options: [
        connName,
        modelMapping,
        apiKeyFile,
        flag("--active", "Activate the model router after creating it"),
        flag("--no-active", "Create the model router without activating it"),
        ...ownerScope,
        ...routerOptions,
      ],
    },
    {
      name: "edit-router",
      description: "Edit an AI model router",
      args: { name: "connection-id" },
      options: [
        connName,
        modelMapping,
        clearModelMapping,
        apiKeyFile,
        ...routerOptions,
      ],
    },
    {
      name: "add-key",
      description:
        "Add an Anthropic or OpenAI API key, or a workload identity federation connection",
      args: { name: "provider", suggestions: ["anthropic", "openai"] },
      options: [
        connName,
        modelMapping,
        apiKeyFile,
        ...ownerScope,
        ...identityFederation,
      ],
    },
    {
      name: "setup-guide",
      description: "Explain how to obtain the credential a provider needs",
      args: {
        name: "provider",
        suggestions: ["anthropic", "openai", ...routers],
      },
      options: ownerScope,
    },
    {
      name: "edit-key",
      description:
        "Edit a model provider API key's name, model mapping, or credential",
      args: { name: "connection-id" },
      options: [
        connName,
        modelMapping,
        clearModelMapping,
        apiKeyFile,
        ...identityFederation,
        hostedInChina,
      ],
    },
    {
      name: "add-chatgpt-subscription",
      description:
        "Link your ChatGPT subscription to Amp by signing in with ChatGPT",
      options: [
        flag(
          "--legacy",
          "Add a ChatGPT Subscription (Legacy) connection without a device code"
        ),
      ],
    },
    {
      name: "add-github-copilot-subscription",
      description:
        "Connect your personal GitHub Copilot subscription in the browser",
    },
    {
      name: "google",
      description: "Use your Google AI Ultra plan for Gemini (pilot)",
      hidden: true,
      subcommands: [
        {
          name: "sign-in",
          description: "Sign in with Google (AI Ultra)",
          options: [
            flag(
              "--consent",
              "Ask Google again for every permission Amp needs"
            ),
          ],
        },
        {
          name: "status",
          description:
            "Show whether this device is signed in for your Google AI Ultra plan",
        },
        { name: "sign-out", description: "Sign out on this device" },
        { name: "disconnect", description: "Disconnect Google Account" },
      ],
    },
  ],
};

const config: Fig.Subcommand = {
  name: "config",
  description: "Manage Amp configuration",
  subcommands: [
    {
      name: "edit",
      description: "Open the Amp settings file in $EDITOR",
      options: [
        flag("--global", "Edit user settings (default)"),
        flag("--workspace", "Edit workspace settings"),
      ],
    },
    {
      name: "keymap",
      description:
        "List all command IDs, descriptions, and effective keymap entries",
    },
    modelProviders,
    {
      name: "vocabulary",
      description: "Manage personal dictation vocabulary",
      subcommands: [
        {
          name: "show",
          description: "Show personal dictation vocabulary (default)",
        },
        {
          name: "add",
          description: "Add terms without replacing existing vocabulary",
          args: { name: "terms", isVariadic: true },
        },
        {
          name: "set",
          description:
            "Replace personal dictation vocabulary; omit terms to clear it",
          args: { name: "terms", isOptional: true, isVariadic: true },
        },
      ],
    },
  ],
};

const domainScope = [
  flag("--user", "Use domains on your personal account"),
  flag("--workspace", "Use domains on your current workspace"),
  json("Print JSON output"),
];

const projectJson = json("Print JSON output");
const projectShared: Fig.Option[] = [
  valued("--ship-behavior", "Ship behavior", {
    name: "behavior",
    suggestions: [
      { name: "ship", description: "Ship changes to the main branch" },
      {
        name: "push-to-branch",
        description: "Push changes to the current branch",
      },
      { name: "custom", description: "Run a custom Ship prompt" },
      {
        name: "default",
        description: "Follow the owner's Project Settings (update only)",
      },
    ],
  }),
  valued(
    "--custom-ship-prompt-file",
    "Read the Custom Ship prompt from a file, or '-' for stdin",
    fileArg()
  ),
  valued(
    "--desktop-resume-script-file",
    "Read the Desktop resume script from a file, or '-' for stdin",
    fileArg()
  ),
  valued("--commit-author", "Git commit author", {
    name: "author",
    suggestions: ["amp", "thread-creator"],
  }),
  valued("--icon", "Project icon image", fileArg()),
  projectJson,
];

const projects: Fig.Subcommand = {
  name: "projects",
  description: "Manage Amp projects",
  options: [projectJson],
  subcommands: [
    {
      name: "create",
      description:
        "Create an Amp-hosted project or map an existing Git repository",
      args: { name: "repository", isOptional: true },
      options: [
        valued("--orb-size", "Orb size", {
          name: "size",
          suggestions: orbSizes,
        }),
        ...projectShared,
        flag("--amp-hosted", "Create a new empty repository hosted by Amp"),
        valued(
          "--name",
          "Project name; defaults to the repository name",
          "name"
        ),
        flag("--personal", "Create the project under your personal account"),
        flag("--workspace", "Create the project under your current workspace"),
        flag(
          "--push",
          "Push the current Git repository into a new Amp-hosted repository"
        ),
        valued(
          "--remote",
          "Git remote name to add for the Amp-hosted repository with --push",
          "name"
        ),
        flag(
          "--no-git-setup",
          "With --push, do not configure the Git credential helper"
        ),
      ],
    },
    {
      name: "update",
      description: "Update project settings",
      args: project,
      options: [
        valued("--orb-size", "Orb size", {
          name: "size",
          suggestions: [...orbSizes, "default"],
        }),
        ...projectShared,
        valued("--name", "Rename the project", "name"),
        valued("--orb-provider", "Orb provider for new threads", {
          name: "provider",
          suggestions: ["builtin", "default"],
        }),
        valued(
          "--orb-type",
          "Orb type on the project's self-hosted orb provider, or '' for its default",
          "name"
        ),
        valued(
          "--additional-repository",
          "Replace additional repositories",
          "url",
          {
            isRepeatable: true,
          }
        ),
        flag(
          "--clear-additional-repositories",
          "Remove all additional repositories"
        ),
        valued(
          "--base-branch",
          "Branch that orbs clone and Ship targets",
          "branch"
        ),
        flag(
          "--clear-base-branch",
          "Use the repository's default branch as the base branch"
        ),
        valued("--description", "Amp Store listing description", "description"),
        flag("--listed-on-amp-store", "List the project on the Amp Store"),
        flag(
          "--no-listed-on-amp-store",
          "Remove the project from the Amp Store"
        ),
        valued("--repository-url", "Set the primary repository URL", "url"),
        valued(
          "--remote-url",
          "Replace the Git remote URL aliases that map to this project",
          "url",
          { isRepeatable: true }
        ),
        flag("--clear-remote-urls", "Remove all Git remote URL aliases"),
        valued(
          "--repository-mode",
          "Link the primary repository to GitHub or treat it as a plain Git URL",
          { name: "mode", suggestions: ["github", "mapped"] }
        ),
        valued(
          "--pre-clone-script-file",
          "Read the pre-clone script from a file, or '-' for stdin",
          fileArg()
        ),
        valued(
          "--pre-setup-script-file",
          "Read the pre-setup script from a file, or '-' for stdin",
          fileArg()
        ),
      ],
    },
    {
      name: "list",
      description: "List projects accessible to you",
      options: [
        flag("--include-archived", "Also list archived projects"),
        projectJson,
      ],
    },
    {
      name: "status",
      description:
        "Show the project matched by this directory's git remotes, or this orb's project",
      options: [projectJson],
    },
    {
      name: "get",
      description: "Get a project by ID, [@]namespace/name, or repository",
      args: project,
      options: [projectJson],
    },
    {
      name: "snapshots",
      description: "Manage a project's shared orb snapshots",
      subcommands: [
        {
          name: "list",
          description: "List shared orb snapshots by project and orb size",
          args: project,
          options: [projectJson],
        },
        {
          name: ["delete", "rm"],
          description:
            "Delete all shared orb snapshots, or one orb size with --resource",
          args: project,
          options: [
            valued("--resource", "Delete only this orb size", {
              name: "environmentResource",
              suggestions: orbSizes,
            }),
            projectJson,
          ],
        },
      ],
    },
    {
      name: "gallery-media",
      description: "Manage a project's Amp Store gallery media",
      subcommands: [
        {
          name: "get",
          description: "Print a project's Amp Store gallery media as JSON",
          args: project,
        },
        {
          name: "set",
          description:
            "Set a project's Amp Store gallery media from a JSON array",
          args: [project, { name: "json" }],
        },
      ],
    },
    {
      name: "feedback-widget",
      description: "Manage a project's feedback widget",
      subcommands: [
        {
          name: "get",
          description:
            "Show whether the widget is on, its script tag, and its allowed origins",
          args: project,
          options: [projectJson],
        },
        {
          name: "enable",
          description: "Turn the widget on and print its script tag",
          args: project,
          options: [projectJson],
        },
        {
          name: "disable",
          description:
            "Turn the widget off; installed script tags stop working",
          args: project,
          options: [yes("Confirm turning the widget off"), projectJson],
        },
        {
          name: "remove-origin",
          description: "Stop allowing websites to show the widget",
          args: [project, { name: "origins", isVariadic: true }],
          options: [projectJson],
        },
      ],
    },
    {
      name: "archive",
      description: "Archive a project and hide it from project pickers",
      args: project,
      options: [projectJson],
    },
    {
      name: "unarchive",
      description: "Unarchive a project so threads can be started in it again",
      args: project,
      options: [projectJson],
    },
    {
      name: ["delete", "rm"],
      description: "Delete a project by ID, [@]namespace/name, or repository",
      args: project,
      options: [yes("Confirm deletion"), projectJson],
    },
    {
      name: "registry-login",
      description:
        "Set Docker up to push to Amp's image registry with a credential helper",
      hidden: true,
    },
  ],
};

const deployment: Fig.Arg = { name: "deployment" };

const boxes: Fig.Subcommand = {
  name: "boxes",
  description: "Deploy apps to boxes and manage your boxes",
  subcommands: [
    {
      name: "deploy",
      description: "Deploy the current checkout to a Box and save the target",
      args: {
        name: "target",
        description: "Saved deploy target",
        isOptional: true,
      },
      options: [
        valued(
          "--on",
          "Machine to deploy onto (defaults to the saved target)",
          "namespace/name"
        ),
        valued("--name", "Deployment name and public URL", "name"),
        flag("--create", "Create the selected machine if it does not exist"),
        valued("--size", "Size of the machine that --create creates", {
          name: "size",
          suggestions: boxSizes,
        }),
        valued("--repo", "Git repository to clone", "url"),
        flag(
          "--move",
          "Switch an existing deployment to this repository or app folder"
        ),
        valued("--branch", "Branch to deploy", "name"),
        valued("--root", "App folder with the .amp/box.yaml to deploy", {
          name: "folder",
          template: "folders",
        }),
        valued("--port", "Public HTTP service port", "port"),
        {
          ...flag(
            "--private",
            "Let only the machine owner or its workspace open the URL"
          ),
          exclusiveOn: ["--public"],
        },
        {
          ...flag(
            "--public",
            "Let anyone open the deployment URL (the default)"
          ),
          exclusiveOn: ["--private"],
        },
        flag("--widget", "Add Amp's review widget to the deployment's pages"),
        flag("--no-widget", "Stop adding Amp's review widget"),
        valued(
          "--domain",
          "Serve the deployment at this hostname on one of the owner's custom domains",
          "hostname"
        ),
        flag("--no-domain", "Serve the deployment at its onamp.dev URL again"),
        flag(
          "--take-over",
          "Move the --domain hostname from a thread portal or another deployment"
        ),
      ],
    },
    {
      name: "deployments",
      description: "List independent deployments on a machine",
      args: machine,
    },
    {
      name: "cancel-deploy",
      description: "Cancel the deploy in progress",
      args: [machine, deployment],
    },
    {
      name: "undeploy",
      description:
        "Stop one deployment, keeping its checkout and persistent data",
      args: [machine, deployment],
      options: [
        flag(
          "--yes",
          "Confirm stopping this deployment and removing its configuration"
        ),
      ],
    },
    {
      name: "create",
      description:
        "Create a machine owned by you or by a workspace you belong to",
      args: machine,
      options: [
        valued("--size", "Machine size (default b1.small)", {
          name: "size",
          suggestions: boxSizes,
        }),
      ],
    },
    { name: "list", description: "List accessible machines" },
    { name: "show", description: "Show a machine", args: machine },
    {
      name: "exec",
      description:
        "Run a command on the machine; pass one quoted string for shell syntax",
      args: [machine, { name: "command", isVariadic: true }],
      options: [
        valued(
          "--deployment",
          "Run as user in this deployment's live release",
          "name"
        ),
        flag(
          "--as-app",
          "With --deployment, run as the deployment's own account with its secrets"
        ),
        valued(
          "--timeout",
          "Command timeout: at most 60 seconds, or 3600 with --as-app",
          "seconds"
        ),
      ],
    },
    {
      name: "sign-in",
      description:
        "Save a 10-minute session for a private deployment's URL to a file",
      args: [machine, deployment],
      options: [
        valued(
          "--cookie-jar",
          "Write a cookie jar for curl -b <file>",
          fileArg("file")
        ),
        valued(
          "--browser-state",
          "Write a storage state for agent-browser --state <file>",
          fileArg("file")
        ),
      ],
    },
    {
      name: "cp",
      description: "Copy a file to or from a machine (namespace/name:path)",
      args: [fileArg("source"), fileArg("destination")],
      options: [
        valued(
          "--deployment",
          "Resolve the machine path in this deployment's data directory",
          "name"
        ),
      ],
    },
    {
      name: "delete",
      description: "Destroy a machine and its stored data",
      args: machine,
      options: [flag("--yes", "Confirm destroying the whole machine")],
    },
    {
      name: "rename",
      description: "Rename a machine within its namespace",
      args: [machine, { name: "new-name" }],
    },
    {
      name: "schedule",
      description: "Run a machine only during a daily window to save costs",
      args: machine,
      options: [
        valued("--on", "Local time the machine starts each day", "HH:MM"),
        valued("--off", "Local time the machine stops each day", "HH:MM"),
        valued("--tz", "IANA time zone of --on and --off", "zone"),
        flag("--clear", "Remove the schedule so the machine runs all the time"),
      ],
    },
    {
      name: "start",
      description: "Start a stopped machine now",
      args: machine,
    },
    {
      name: "stop",
      description: "Stop a machine now, keeping its disk and data",
      args: machine,
    },
    {
      name: "rotate-credential",
      description: "Invalidate a GCP machine's owner credential now",
      args: machine,
    },
  ],
};

const secretProject = valued(
  "--project",
  "Use a project; defaults to the current directory's project",
  { name: "project", isOptional: true }
);
const secretScope: Fig.Option[] = [
  flag("--user", "Use your user-level secrets"),
  flag("--workspace", "Use workspace secrets and environment variables"),
  valued("--box", "Use a Box (namespace/name)", "machine"),
  valued(
    "--deployment",
    "Use one named deployment on the selected Box",
    "name"
  ),
  secretProject,
];
const secretJson = json("Print JSON output");
const proxyScope: Fig.Option[] = [
  flag("--user", "Use your personal secrets"),
  secretProject,
];

const secrets: Fig.Subcommand = {
  name: "secrets",
  description: "Manage environment variables and secrets for orbs and boxes",
  subcommands: [
    {
      name: "list",
      description: "List secret and environment variable names",
      options: [...secretScope, secretJson],
    },
    {
      name: "history",
      description:
        "Show the change history of secrets and environment variables",
      args: { name: "name", isOptional: true },
      options: [...secretScope, secretJson],
    },
    {
      name: "get",
      description:
        "Get an environment variable value (secret values are never returned)",
      args: { name: "name" },
      options: secretScope,
    },
    {
      name: "set",
      description: "Add or update a secret or environment variable",
      args: { name: "name" },
      options: [
        ...secretScope,
        valued(
          "--data-file",
          "Read the value from a file, or '-' for stdin",
          fileArg()
        ),
        {
          ...flag("--env", "Store as an environment variable"),
          exclusiveOn: ["--secret"],
        },
        { ...flag("--secret", "Store as a secret"), exclusiveOn: ["--env"] },
        secretJson,
      ],
    },
    {
      name: ["delete", "rm"],
      description: "Delete a secret or environment variable",
      args: { name: "name" },
      options: [...secretScope, yes("Confirm deletion"), secretJson],
    },
    {
      name: "proxy",
      description:
        "Manage secrets that the secret proxy injects into HTTPS requests",
      hidden: true,
      subcommands: [
        {
          name: "list",
          description:
            "List the domains, headers, replacement strings, and descriptions of secret proxy secrets",
          options: [...proxyScope, secretJson],
        },
        {
          name: "run",
          description:
            "Run a command in an orb with its HTTPS requests sent through the secret proxy",
          args: { name: "command", isCommand: true },
        },
        {
          name: "routing",
          description:
            "Turn this orb's automatic routing through the secret proxy off or on",
          subcommands: [
            {
              name: "refresh",
              description:
                "Read the thread's secret domains from the Amp server again",
              options: [secretJson],
            },
            {
              name: "list",
              description:
                "List the domains this orb routes through the secret proxy and those turned off",
              options: [secretJson],
            },
            {
              name: "disable",
              description:
                "Turn routing off in this orb for one domain, or for every domain",
              args: { name: "domain", isOptional: true },
              options: [secretJson],
            },
            {
              name: "enable",
              description:
                "Turn routing on in this orb for one domain, or for every domain",
              args: { name: "domain", isOptional: true },
              options: [secretJson],
            },
          ],
        },
        {
          name: "set",
          description:
            "Add a secret proxy secret for a domain and header, or overwrite one",
          args: [{ name: "domain" }, { name: "header" }],
          options: [
            ...proxyScope,
            valued(
              "--data-file",
              "Read the value from a file, or '-' for stdin",
              fileArg()
            ),
            valued(
              "--replacement",
              "Overwrite the existing secret that has this replacement string",
              "string"
            ),
            valued(
              "--description",
              "What the secret is for; not secret, at most 200 characters",
              "text"
            ),
            secretJson,
          ],
        },
        {
          name: ["delete", "rm"],
          description: "Delete a secret proxy secret",
          args: [{ name: "domain" }, { name: "replacement" }],
          options: [...proxyScope, yes("Confirm deletion"), secretJson],
        },
      ],
    },
  ],
};

const orbToken = valued(
  "--token",
  "Orb provider token (aop_live_…); defaults to AMP_ORB_PROVIDER_TOKEN",
  "token"
);
const ampUrl = valued("--amp-url", "Amp server URL", "url");
const providerWorkspace = (description: string) =>
  valued("--workspace", description, { name: "namespace", isOptional: true });
const serviceName: Fig.Arg = { name: "name", description: "Service name" };

const orb: Fig.Subcommand = {
  name: "orb",
  description: "Commands for Amp-managed orbs",
  subcommands: [
    {
      name: "provider",
      description:
        "Run self-hosted orbs by pulling lifecycle jobs from Amp over HTTPS",
      args: {
        name: "script",
        description: "Executable handling lifecycle jobs using ORB_OPERATION",
        template: "filepaths",
      },
      options: [
        orbToken,
        flag(
          "--allow-multiple",
          "Run beside other orb providers for this token"
        ),
        ampUrl,
      ],
      subcommands: [
        {
          name: "setup-url",
          description:
            "From a spawn hook, show the user an Open Setup Page card for this orb",
          args: [
            { name: "orb-id", description: "The ORB_ID of the spawn job" },
            {
              name: "url",
              description: "The https page to show",
              isOptional: true,
            },
          ],
          options: [
            flag(
              "--clear",
              "Remove the card, such as once the container exists"
            ),
            orbToken,
            ampUrl,
          ],
        },
        {
          name: "create",
          description: "Create a self-hosted orb provider and save its token",
          args: { name: "name" },
          options: [
            providerWorkspace(
              "Create it for a workspace instead of for yourself"
            ),
          ],
        },
        {
          name: "set-default",
          description:
            "Make a self-hosted orb provider your Default Orb for new threads",
          args: { name: "name", suggestions: ["builtin"] },
          options: [
            providerWorkspace(
              "Set the default for a workspace instead of for yourself"
            ),
          ],
        },
        {
          name: "ensure",
          description:
            "Create your personal self-hosted orb provider or give it a new token",
          args: { name: "name" },
          options: [
            flag("--default", "Also make it your Default Orb for new threads"),
            flag(
              "--print-token",
              "Write a new token to stdout instead of saving it"
            ),
            valued(
              "--orb-provider-url",
              'The https page that starts this provider, shown on a thread whose orb waits for it; pass "" to remove it',
              "url"
            ),
          ],
        },
      ],
    },
    {
      name: "bootstrap",
      description: "Connect this orb to its thread actor (reads ORB_TOKEN)",
    },
    {
      name: "system-metrics",
      description: "Print historical orb system metrics for a thread URL or ID",
      args: thread,
    },
    {
      name: "portal",
      description:
        "Register a portal for an existing process and print its URL",
      args: { name: "target", isOptional: true },
      options: [
        threadOpt(),
        valued(
          "--domain",
          "Portal domain used to recognize portal URL targets (defaults to AMP_PORTAL_DOMAIN or onamp.dev)",
          "domain"
        ),
        valued(
          "--name",
          "Portal manifest name; writes .amp/portals/<name>.json",
          "manifest-name"
        ),
        valued("--title", "Portal tab title", "title"),
        valued(
          "--description",
          "Portal tab description shown next to the link",
          "description"
        ),
        valued(
          "--hostname",
          "Set the portal's public hostname; 'auto' restores the generated one",
          { name: "hostname", suggestions: ["auto"] }
        ),
        {
          ...flag("--take-over", "Move a hostname from another thread portal"),
          dependsOn: ["--hostname"],
        },
      ],
      subcommands: [
        {
          name: "access",
          description: "Set portal access",
          args: { name: "value", isOptional: true },
        },
        {
          name: "list",
          description:
            "List the thread's portals that have a custom hostname or public access",
          options: [threadOpt(), json("Print JSON output")],
        },
      ],
    },
    {
      name: ["service", "services"],
      description: "Manage long-lived services as supervised processes",
      subcommands: [
        {
          name: "ensure",
          description:
            "Ensure every service in .amp/services.yaml is running and exposed",
          options: [json("Print machine-readable JSON results")],
        },
        {
          name: "start",
          description: "Start an undeclared ad-hoc supervised service",
          args: serviceName,
          options: [
            valued(
              "--command",
              "Shell command to run; it runs with $PORT set and should listen on it",
              "command"
            ),
            valued("--cwd", "Working directory for the command", {
              name: "dir",
              template: "folders",
            }),
            valued("--port", "Local port for $PORT", "port"),
            flag("--portal", "Expose $PORT at a public portal URL"),
            valued("--title", "Portal tab title (requires --portal)", "title", {
              dependsOn: ["--portal"],
            }),
            valued(
              "--description",
              "Portal tab description (requires --portal)",
              "description",
              { dependsOn: ["--portal"] }
            ),
          ],
        },
        {
          name: "restart",
          description: "Restart a declared service or reload an ad-hoc service",
          args: serviceName,
        },
        { name: "stop", description: "Stop a service", args: serviceName },
        {
          name: "status",
          description: "Show supervisor status for a service",
          args: serviceName,
        },
        {
          name: "logs",
          description: "Show recent logs for a service",
          args: serviceName,
          options: [
            valued(["-n", "--lines"], "Number of log lines to show", "count"),
          ],
        },
        { name: "list", description: "List orb services" },
      ],
    },
    {
      name: "simulator",
      description: "Work with the iOS Simulator on macOS",
      subcommands: [
        {
          name: "serve",
          description:
            "Serve one booted iOS Simulator as an interactive web page",
          options: [
            valued("--port", "Port to listen on (defaults to $PORT)", "port"),
            valued("--device", "Simulator name or UDID", "device"),
            valued("--runtime", "Runtime version such as 26.2", "runtime"),
          ],
        },
      ],
    },
    {
      name: "desktop",
      description:
        "Work with the orb Desktop shown in the Desktop tab of the thread",
      subcommands: [
        {
          name: "ensure",
          description:
            "Start the Desktop and its Chrome if needed and print the DevTools endpoint",
          options: [json("Print machine-readable JSON")],
        },
      ],
    },
    {
      name: "restart-processes",
      description:
        "Refresh environment variables and restart all processes in an orb thread",
      options: [threadOpt("Thread URL (defaults to AMP_THREAD_ID)")],
    },
    {
      name: "id-token",
      description:
        "Mint a short-lived OIDC token with a caller-chosen audience",
      options: [
        valued("--audience", "The aud claim of the minted token", "audience"),
        valued(
          "--ttl-seconds",
          "Token lifetime in seconds (60-3600)",
          "seconds"
        ),
        valued(
          "--subject-scope",
          "Subject scope of the minted token (default: thread)",
          {
            name: "scope",
            suggestions: ["project", "thread", "user", "workspace"],
          }
        ),
      ],
    },
    {
      name: "redact-output",
      description: "Copy stdin to stdout with secrets redacted",
      options: [threadOpt("Thread URL (defaults to AMP_THREAD_ID)")],
    },
    {
      name: "connect",
      description: "Connect to a TCP or UDP port in an orb thread's microVM",
      hidden: true,
      args: [thread, { name: "port" }],
      options: [
        valued(
          "--listen",
          "Listen on this local port instead of using stdin and stdout",
          "port"
        ),
        {
          ...flag("--udp", "Forward UDP (needs --listen)"),
          dependsOn: ["--listen"],
        },
      ],
    },
  ],
};

const net: Fig.Subcommand = {
  name: "net",
  description:
    "Orb Network Routing: let an orb use your computer's network connection",
  subcommands: [
    {
      name: "exit-node",
      description: "Run this machine as an exit node for your orbs",
      options: [
        valued(
          "--id",
          "ID and name for this exit node (defaults to the hostname)",
          "id"
        ),
        valued("--thread", "Only serve this thread (ID or URL)", "thread", {
          isRepeatable: true,
        }),
        flag(
          "--verbose",
          "Log every connection the orbs open through this machine"
        ),
        valued(
          "--portal-domain",
          "Amp portal domain (defaults to AMP_PORTAL_DOMAIN)",
          "domain"
        ),
      ],
    },
    {
      name: "route",
      description:
        "In an orb: route traffic through your computers, or list exit nodes",
      args: {
        name: "exit-node",
        isOptional: true,
        suggestions: [
          {
            name: "on",
            description: "Route through any computer sharing its network",
          },
          { name: "off", description: "Use the orb's own network" },
        ],
      },
      options: [
        flag("--system", "Same as `off`: use the orb's own network"),
        valued(
          "--wait",
          "How long to wait for an exit node to connect (0 returns immediately)",
          "seconds"
        ),
      ],
    },
    {
      name: "status",
      description:
        "In an orb: show whether it uses your computer's network connection",
      options: [json("Print machine-readable JSON")],
    },
    {
      name: "ping",
      description:
        "In an orb: measure the round trip to the connected exit node",
      options: [valued("--count", "Number of pings to send", "n")],
    },
    {
      name: "run",
      description:
        "In an orb: run one command with its traffic sent through the exit node",
      args: { name: "command", isCommand: true },
    },
  ],
};

const profileThread = (description: string) =>
  valued("--thread", description, "thread");

// Root options the parser accepts but hides from --help
const hiddenRootOptions: Fig.Option[] = [
  valued(
    "--runner-account-email",
    "Use the saved Amp account with this email for --no-tui",
    "email"
  ),
  flag(
    "--no-serve-cwd",
    "With --no-tui, do not automatically serve the current working directory"
  ),
  valued(
    "--dir",
    "With --no-tui, also serve remote threads in this directory",
    { name: "path", template: "folders" },
    { isRepeatable: true }
  ),
  valued(
    "--discover-dirs",
    "With --no-tui, also serve remote threads in Git checkouts beneath this directory",
    { name: "path", template: "folders", isOptional: true },
    { isRepeatable: true }
  ),
  valued(
    "--discover-depth",
    "With --no-tui, how many levels below each --discover-dirs directory to scan",
    "levels"
  ),
  valued(
    "--discover-exclude",
    "With --no-tui, skip directories matching this .gitignore-style pattern",
    "pattern",
    { isRepeatable: true }
  ),
  valued(
    "--create-dirs-in",
    "With --no-tui, create directories and projects requested from the web here",
    { name: "path", template: "folders" }
  ),
  valued(
    "--output-format",
    "With --no-tui, report lifecycle events as text or as one JSON object per line",
    "format"
  ),
  {
    ...flag("--wait-for-directories", "Do not serve the current directory"),
    deprecated: { description: "Use --no-serve-cwd" },
  },
  {
    ...flag("--daemon", "Run without a TUI"),
    deprecated: { description: "Use --no-tui" },
  },
  valued(
    "--output-tool",
    "With --execute, print the result of the last call to this tool instead of the final message",
    "tool-name"
  ),
  valued(
    "--orb-resources",
    "With the orb executor, request CPU, memory, and disk, such as cpu=2,memory=8,disk=50",
    "requests"
  ),
  flag(
    "--stats",
    "With --execute, output JSON with both result and token usage data"
  ),
  valued(
    "--agent",
    "Run the agent defined in this folder for this session, in its own mode",
    { name: "dir", template: "folders" }
  ),
  {
    ...flag("--hide-welcome", "Skip the welcome experience on startup"),
    exclusiveOn: ["--show-welcome"],
  },
  {
    ...flag("--show-welcome", "Show the welcome experience on startup"),
    exclusiveOn: ["--hide-welcome"],
  },
].map((o) => ({ ...o, hidden: true }));

const completionSpec: Fig.Spec = {
  name: "amp",
  description: "CLI for Amp, the frontier agent and development environment",
  subcommands: [
    { name: "version", description: "Print the version number and exit" },
    {
      name: "logout",
      description: "Remove a saved Amp account",
      args: { name: "account", isOptional: true },
      options: [
        flag("--all", "Remove all saved CLI accounts across all servers"),
      ],
    },
    {
      name: "account",
      description: "Manage saved Amp accounts",
      subcommands: [
        { name: "list", description: "List saved accounts", options: [json()] },
        {
          name: "switch",
          description: "Choose the account for future CLI commands",
          args: { name: "account" },
        },
      ],
    },
    {
      name: "login",
      description: "Log in to Amp",
      options: [
        flag("--oauth", "Log in with OAuth device authorization"),
        flag(
          "--oauth-browser",
          "Log in with OAuth in your browser using a local callback"
        ),
        flag("--legacy", "Log in with the legacy API-key flow"),
      ].map((o) => ({ ...o, hidden: true })),
    },
    {
      name: "status",
      description: "Show the current signed-in Amp user",
      hidden: true,
    },
    orb,
    {
      name: "portal",
      description: "Commands for accessing Amp portal URLs",
      subcommands: [
        {
          name: "login-url",
          description:
            "Mint a single-use login URL that signs a non-browser client into a portal",
          args: { name: "portal-url" },
        },
      ],
    },
    net,
    {
      name: "profile",
      description:
        "Amp Profiles: the orb Desktop Chrome's saved sign-ins and site data",
      subcommands: [
        {
          name: "list",
          description: "List your profiles and mark the one this orb uses",
        },
        {
          name: "create",
          description: "Create an empty profile",
          args: { name: "name" },
        },
        {
          name: "rename",
          description: "Rename a profile; threads using it keep using it",
          args: [{ name: "name" }, { name: "new-name" }],
        },
        {
          name: ["delete", "rm"],
          description: "Delete a profile with its saved sign-ins and site data",
          args: { name: "name" },
          options: [yes("Delete without asking")],
        },
        {
          name: "use",
          description:
            "Use a profile in this orb's Chrome; Chrome restarts with it",
          args: { name: "name" },
          options: [
            profileThread("Thread to change (defaults to this orb's thread)"),
          ],
        },
        {
          name: "none",
          description:
            "Stop using a profile; Chrome restarts with a clean profile",
          options: [
            profileThread("Thread to change (defaults to this orb's thread)"),
          ],
        },
        {
          name: "status",
          description:
            "Show which profile this orb uses and when it was last saved",
          options: [
            profileThread("Thread to show (defaults to this orb's thread)"),
          ],
        },
      ],
    },
    {
      name: "runner",
      description:
        "Inspect and change the amp --no-tui runners on this machine",
      subcommands: [
        {
          name: "list",
          description:
            "List the running runners and the directories they serve",
          options: [json()],
        },
        {
          name: "dirs",
          description: "Change the directories a running runner serves",
          subcommands: [
            {
              name: "add",
              description: "Start serving one or more directories",
              args: { name: "paths", template: "folders", isVariadic: true },
              options: [
                valued(
                  "--runner-id",
                  "The runner to change; required when several run",
                  "id"
                ),
              ],
            },
            {
              name: "remove",
              description:
                "Stop serving directories added with `amp runner dirs add`",
              args: { name: "paths", template: "folders", isVariadic: true },
              options: [
                valued(
                  "--runner-id",
                  "The runner to change; required when several run",
                  "id"
                ),
              ],
            },
            {
              name: "list",
              description: "List the directories a running runner serves",
              options: [
                valued(
                  "--runner-id",
                  "The runner to inspect; required when several run",
                  "id"
                ),
              ],
            },
          ],
        },
        {
          name: "desktop",
          description:
            "Inspect or allow desktop sharing for --no-tui --desktop runners",
          subcommands: [
            {
              name: "status",
              description: "Show desktop sharing readiness",
            },
            {
              name: "allow",
              description:
                "Request Screen Recording or Accessibility permission",
              args: {
                name: "permission",
                suggestions: ["screen-recording", "accessibility"],
              },
            },
          ],
        },
      ],
    },
    {
      name: "clone",
      description: "Clone an Amp-hosted Project, Plugins, or Skills repository",
      args: [
        { name: "repository" },
        { name: "target-dir", template: "folders", isOptional: true },
      ],
      options: [
        flag(
          "--no-git-setup",
          "Do not configure the Git credential helper automatically"
        ),
      ],
    },
    {
      name: "git-setup",
      description: "Configure the Amp Git credential helper",
      options: [
        flag(
          "--uninstall",
          "Remove only the Amp Git credential helper configuration"
        ),
      ],
    },
    {
      name: "files",
      description: "Download and unpublish Amp files",
      subcommands: [
        {
          name: "get",
          description: "Download a private Amp attachment",
          args: { name: "attachment-url" },
          options: [
            valued(
              ["-o", "--output"],
              "Write to this file, or into this directory under its default name",
              fileArg()
            ),
          ],
        },
        {
          name: "delete",
          description: "Unpublish a file you published",
          args: { name: "url" },
        },
      ],
    },
    {
      name: "top",
      description: "Show a live list of active threads across all repositories",
      options: [
        flag(
          "--stream-jsonl",
          "Stream a JSON line whenever the thread list changes"
        ),
      ],
    },
    {
      name: ["last", "l"],
      description:
        "Continue the last thread for this terminal and mode in this checkout",
    },
    {
      name: ["report-bug", "report", "diagnostics"],
      description:
        "Report a bug with diagnostics from the --no-tui runner or this orb thread",
      args: { name: "description", isOptional: true, isVariadic: true },
    },
    threads,
    {
      name: ["tools", "tool"],
      description: "Tool management commands",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List all active tools (including MCP tools)",
          options: [json("Output as a single JSON array"), toolMode],
        },
        {
          name: "show",
          description: "Show details about an active tool",
          args: { name: "tool" },
          options: [json("Output as a single JSON object"), toolMode],
        },
      ],
    },
    {
      name: ["plugins", "plugin"],
      description: "Manage project, system, personal, and workspace plugins",
      subcommands: [
        {
          name: "add",
          description: "Install a plugin from a URL",
          args: {
            name: "url",
            description: "Plugin source URL or @OWNER/NAME",
          },
          options: [
            flag(
              "--auto-update",
              "Automatically update this plugin when plugins are loaded"
            ),
            pluginTarget("Where to put this plugin (default: system)"),
          ],
        },
        {
          name: ["remove", "rm"],
          description: "Remove an installed plugin",
          args: {
            name: "plugin",
            description: "@OWNER/NAME, a URL, or a plugin file name",
          },
          options: [pluginTarget("Only remove from this location")],
        },
        {
          name: "update",
          description: "Update installed plugins or one imported shared plugin",
          args: { name: "plugin", isOptional: true },
          options: [
            flag(
              "--force",
              "Replace committed local changes to an imported plugin"
            ),
          ],
        },
        {
          name: ["list", "ls"],
          description: "Load and list plugins in this command",
        },
        {
          name: "import",
          description:
            "Import a shared personal plugin into a plugin repository checkout",
          args: { name: "url" },
          options: [
            valued(
              "--repository",
              "Personal or Workspace Plugins repository checkout",
              {
                name: "dir",
                template: "folders",
              }
            ),
            flag("--overwrite", "Replace a plugin with the same file name"),
          ],
        },
        {
          name: ["repositories", "repos"],
          description:
            "List available Personal Plugins and Workspace Plugins repositories",
          options: [json("Output repositories as JSON")],
        },
        {
          name: "show-agent-options",
          description:
            "Show models and built-in tool names available to plugin agents",
          options: [json("Output metadata as JSON")],
        },
        {
          name: "exec",
          description: "Execute a plugin with a given event",
          args: [
            { name: "plugin", template: ["filepaths", "folders"] },
            { name: "event", description: "Event name, e.g. tool.result" },
          ],
          options: [valued("--data", "JSON event data", "json")],
        },
        {
          name: "show-docs",
          description:
            "Output the plugin API documentation understood by this version",
        },
      ],
    },
    {
      name: ["skill", "skills"],
      description:
        "Manage skills from shared references, Git repositories, or local paths",
      subcommands: [
        {
          name: "add",
          description: "Install skills from a source",
          args: {
            name: "source",
            description: "Owner/repo[/path], Git URL, or local path",
            template: "folders",
          },
          options: [
            valued("--target", "Target directory for skills", {
              name: "dir",
              template: "folders",
            }),
            flag("--global", "Install to the global skills directory"),
            flag(
              "--overwrite",
              "Overwrite an existing skill with the same name"
            ),
            valued("--name", "Install with a custom local name", "name"),
          ],
        },
        {
          name: ["list", "ls"],
          description: "List all available skills",
          options: [json()],
        },
        {
          name: ["remove", "rm"],
          description: "Remove an installed skill",
          args: { name: "name" },
          options: [
            valued("--target", "Target directory for skills", {
              name: "dir",
              template: "folders",
            }),
          ],
        },
        {
          name: "info",
          description: "Show information about a skill",
          args: { name: "name" },
          options: [json()],
        },
        {
          name: ["repositories", "repos"],
          description:
            "List available Personal Skills and Workspace Skills repositories",
          options: [json("Output repositories as JSON")],
        },
        {
          name: "import",
          description:
            "Import a shared personal skill into a skill repository checkout",
          hidden: true,
          args: { name: "url", description: "Shared personal skill URL" },
          options: [
            valued(
              "--repository",
              "Personal or Workspace Skills repository checkout",
              { name: "dir", template: "folders" }
            ),
            flag("--overwrite", "Replace a skill with the same name"),
          ],
        },
        {
          name: "update",
          description:
            "Update an imported shared skill from its latest source revision",
          hidden: true,
          args: {
            name: "skill",
            description: "Imported shared skill name or path",
          },
          options: [
            flag(
              "--force",
              "Replace committed local changes to the imported skill"
            ),
          ],
        },
      ],
    },
    {
      name: ["permissions", "permission"],
      description: "Configure and test tool permissions",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List user-configured permissions",
          options: [
            json(),
            flag("--builtin", "Output only builtin permissions"),
            workspaceFlag,
          ],
        },
        {
          name: "test",
          description:
            "Test permissions against configured rules without running the tool",
          args: { name: "tool-name" },
          options: [
            permissionContext(["-c", "--context"]),
            valued(
              ["-t", "--thread-id"],
              "Thread URL or ID for evaluation",
              "thread"
            ),
            json(),
            flag(["-q", "--quiet"], "Suppress output, only use exit status"),
            workspaceFlag,
          ],
        },
        {
          name: "edit",
          description: "Edit permissions in your $EDITOR or from stdin",
          options: [workspaceFlag],
        },
        {
          name: "add",
          description: "Add a permission rule to the beginning of the list",
          args: [
            {
              name: "action",
              suggestions: ["allow", "reject", "ask", "delegate"],
            },
            { name: "tool", description: "Tool name (supports globs)" },
          ],
          options: [
            valued("--to", "Program to delegate the decision to", {
              name: "program",
              template: "filepaths",
            }),
            permissionContext("--context"),
            workspaceFlag,
          ],
        },
      ],
    },
    mcp,
    config,
    {
      name: "domains",
      description: "Manage custom domains for portals and Box apps",
      subcommands: [
        {
          name: "list",
          description:
            "List custom domains, statuses, and required DNS records",
          options: domainScope,
        },
        {
          name: "add",
          description: "Add a custom domain",
          args: { name: "hostname" },
          options: domainScope,
        },
        {
          name: "check",
          description: "Request an immediate DNS and provisioning status check",
          args: { name: "hostname" },
          options: domainScope,
        },
        {
          name: ["remove", "rm"],
          description: "Remove a custom domain",
          args: { name: "hostname" },
          options: [...domainScope, yes("Confirm removal")],
        },
      ],
    },
    projects,
    {
      name: ["spaces", "space"],
      description: "Create Spaces",
      subcommands: [
        {
          name: "create",
          description: "Create a Space and print its URL",
          args: { name: "name" },
          options: [
            valued(
              "--project",
              "The Amp project its threads run in",
              "project"
            ),
            valued("--goal", "What the Space is for", "goal"),
            valued(
              "--shared-with",
              "Who can see the Space and chat in it (defaults to your usual sharing)",
              { name: "who", suggestions: ["workspace", "only-me"] }
            ),
            json("Print the Space as JSON"),
          ],
        },
      ],
    },
    boxes,
    {
      name: "oauth-clients",
      description: "Manage workspace External API OAuth clients",
      subcommands: [
        {
          name: "list",
          description: "List OAuth clients and client IDs",
          options: [
            valued(
              "--workspace",
              "Workspace namespace that owns the OAuth client",
              "namespace"
            ),
          ],
        },
        {
          name: "create",
          description: "Create a Sign in with Amp OAuth client",
          options: [
            // ponytail: the parser also accepts m2m, but the CLI then refuses it (M2M clients are web-only)
            valued("--type", "OAuth client type", {
              name: "type",
              suggestions: ["server", "client"],
            }),
            valued("--name", "OAuth client name", "name"),
            valued("--description", "OAuth client description", "description"),
            valued(
              "--redirect-uri",
              "Redirect URI (first is the default)",
              "uri",
              {
                isRepeatable: true,
              }
            ),
            valued("--scope", "Delegated OAuth scope", "scope", {
              isRepeatable: true,
            }),
            valued(
              "--workspace",
              "Workspace namespace that owns the OAuth client",
              "namespace"
            ),
          ],
        },
        {
          name: "edit",
          description: "Edit a Sign in with Amp OAuth client",
          args: { name: "id" },
          options: [
            valued("--name", "OAuth client name", "name"),
            valued(
              "--description",
              "OAuth client description; pass an empty value to clear",
              "description"
            ),
            valued(
              "--redirect-uri",
              "Replace redirect URIs (first is the default)",
              "uri",
              {
                isRepeatable: true,
              }
            ),
            valued("--scope", "Replace delegated OAuth scopes", "scope", {
              isRepeatable: true,
            }),
            flag("--clear-scopes", "Remove all delegated OAuth scopes"),
            valued(
              "--workspace",
              "Workspace namespace that owns the OAuth client",
              "namespace"
            ),
          ],
        },
      ],
    },
    secrets,
    {
      name: "svc",
      description: "Call connected services and MCP servers through Amp",
      args: [
        { name: "service", description: "MCP server name" },
        { name: "tool", description: "MCP tool name" },
      ],
      options: [valued("--input", "Tool input as a JSON object", "json")],
      subcommands: [
        {
          name: "gmail",
          description: "Call the connected Gmail account",
          subcommands: [
            {
              name: "search_messages",
              description: "Search Gmail messages",
              options: [valued("--input", "Input as a JSON object", "json")],
            },
            {
              name: "read_message",
              description: "Read one Gmail message",
              options: [valued("--input", "Input as a JSON object", "json")],
            },
            { name: "list_labels", description: "List Gmail labels" },
            {
              name: "modify_labels",
              description: "Modify Gmail message labels",
              options: [valued("--input", "Input as a JSON object", "json")],
            },
          ],
        },
      ],
    },
    {
      name: "usage",
      description: "Show your current Amp usage and credit balance",
      options: [
        flag("--details", "Show detailed credit, token, and thread usage"),
        valued(
          "--start",
          "Start of the usage range as an ISO 8601 timestamp",
          "timestamp"
        ),
        valued(
          "--end",
          "End of the usage range as an ISO 8601 timestamp",
          "timestamp"
        ),
      ],
    },
    {
      name: ["update", "up"],
      description: "Update Amp CLI to the latest or a specific version",
      options: [
        valued("--target-version", "Update to a specific version", "version"),
        flag("--porcelain", "Print a machine-readable result to stdout"),
      ],
    },
    {
      name: "completions",
      description: "Print a shell completion script",
      args: { name: "shell", suggestions: ["bash", "zsh", "fish", "pwsh"] },
    },
    {
      name: "sync",
      description:
        "Mirror live working-tree changes from the Orb to your local checkout",
      hidden: true,
      args: { ...thread, isOptional: true },
      options: [
        valued(
          "--apply",
          "Apply the current working-tree changes once, then exit",
          "thread"
        ),
        {
          ...flag(
            "--checkout",
            "Check out the thread commit without prompting"
          ),
          exclusiveOn: ["--skip-checkout"],
        },
        {
          ...flag(
            "--skip-checkout",
            "Keep the current checkout if the thread commit differs"
          ),
          exclusiveOn: ["--checkout"],
        },
      ],
    },
    {
      name: "app",
      description:
        "Open the installed Amp app for macOS, Windows, or Linux, or the page to download it",
      hidden: true,
    },
    {
      name: "install",
      description: "Install required tools like ripgrep to $AMP_HOME/bin",
      hidden: true,
      options: [
        flag("--force", "Force reinstallation even if already installed"),
        flag("--verbose", "Show installation progress and results"),
      ],
    },
    {
      name: "agent",
      description:
        "Run an agent folder from the current directory, or from --agent <dir>",
      hidden: true,
      subcommands: [
        {
          name: "run",
          description:
            "Run the agent once in execute mode and print its reply (amp -x --agent . <message>)",
          args: { name: "message", isOptional: true },
        },
        {
          name: "dev",
          description:
            "Open the interactive CLI in the agent's mode, as amp --agent . does",
        },
      ],
    },
  ],
  options: [
    ...persistent,
    flag("--notifications", "Enable notification alerts"),
    flag("--no-notifications", "Disable notification alerts"),
    flag("--color", "Enable color output"),
    flag("--no-color", "Disable color output"),
    flag("--ide", "Enable IDE connection (default)"),
    flag("--no-ide", "Disable IDE connection"),
    flag(
      "--remote-control-terminal",
      "Enable terminal access from ampcode.com for threads accessed across clients"
    ),
    flag(
      "--no-remote-control-terminal",
      "Disable terminal access from ampcode.com for threads accessed across clients"
    ),
    execute,
    orbExecute,
    valued(
      "--project",
      "With the orb executor, run the new thread on this Amp project",
      { name: "project", isOptional: true }
    ),
    valued("--orb-size", "With the orb executor, use this orb size", {
      name: "size",
      suggestions: orbSizes,
    }),
    valued(
      "--orb-provider",
      "With --orb-execute, run the new orb on this orb provider",
      { name: "provider", suggestions: ["builtin"] }
    ),
    // Hidden from --help, but the CLI's own messages tell users to pass these
    {
      ...flag(
        "--dangerously-allow-all",
        "Disable all command confirmation prompts"
      ),
      isDangerous: true,
    },
    valued(
      "--runner-id",
      "Set the case-insensitive hostname ID for a runner started with --no-tui",
      "id"
    ),
    ...hiddenRootOptions,
  ],
};

export default completionSpec;
