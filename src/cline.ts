// Cline CLI v3.0.76 (npm "latest" of cline, 2026-12-01). Source: `--help` on every command and connector,
// plus commander definitions in apps/cli/src/main.ts, apps/cli/src/commands/** and apps/cli/src/connectors/**
// at the cli-v3.0.76 tag of cline/cline.
// Hidden upstream and kept hidden here: root `dashboard` (old spelling of `hub dashboard`) and --team-name.
// Legacy -a/--act, --autoapprove and --reasoning-effort are still accepted (the CLI rewrites the last two to
// --auto-approve and --thinking) and marked deprecated.
// `skill` forwards to `npx skills@1.7.2` (pinned in sdk/packages/core/package.json); its commands and options
// come from that version's `--help`.

// ponytail: handwritten BUILT_IN_PROVIDER ids from sdk/packages/llms/src/providers/ids.ts; the models.dev
// list adds ~300 more that are accepted but too long to bake. Re-bake on sync.
const providers = [
  "anthropic",
  "claude-code",
  "cline",
  "cline-pass",
  "elevenlabs",
  "openai-compatible",
  "openai-native",
  "openai-codex",
  "openai-codex-cli",
  "opencode",
  "bedrock",
  "vertex",
  "gemini",
  "ollama",
  "lmstudio",
  "deepseek",
  "xai",
  "together",
  "fireworks",
  "groq",
  "poolside",
  "cerebras",
  "sambanova",
  "nebius",
  "crusoe",
  "baseten",
  "requesty",
  "litellm",
  "huggingface",
  "vercel-ai-gateway",
  "v0",
  "aiand",
  "aihubmix",
  "hicap",
  "nousResearch",
  "huawei-cloud-maas",
  "wandb",
  "xiaomi",
  "tencent-tokenhub",
  "kilo",
  "zai",
  "zai-coding-plan",
  "qwen",
  "qwen-code",
  "doubao",
  "mistral",
  "moonshot",
  "asksage",
  "minimax",
  "dify",
  "oca",
  "sapaicore",
  "openrouter",
];

const channels = [
  "discord",
  "gchat",
  "linear",
  "slack",
  "telegram",
  "whatsapp",
];

const sessions: Fig.Generator = {
  script: {
    command: "cline",
    args: ["history", "--json"],
    env: { CLINE_NO_AUTO_UPDATE: "1" },
  },
  postProcess: (out) => {
    try {
      const rows = JSON.parse(out) as {
        sessionId: string;
        prompt?: string;
        metadata?: { title?: string };
      }[];
      return rows.map((row) => ({
        name: row.sessionId,
        description: row.metadata?.title || row.prompt,
      }));
    } catch {
      return [];
    }
  },
};

const providerArg = (name = "id"): Fig.Arg => ({
  name,
  suggestions: providers,
});

// The CLI rewrites a bare --auto-approve to true and a bare --thinking to medium.
const autoApproveArg: Fig.Arg = {
  name: "boolean",
  isOptional: true,
  suggestions: ["true", "false"],
};

const thinkingArg: Fig.Arg = {
  name: "level",
  isOptional: true,
  suggestions: ["none", "low", "medium", "high", "xhigh"],
};

const json: Fig.Option = { name: "--json", description: "Output as JSON" };

const verbose: Fig.Option = {
  name: ["-v", "--verbose"],
  description: "Show verbose output",
};

const configDir: Fig.Option = {
  name: "--config",
  description: "Configuration directory (default: ~/.cline)",
  args: { name: "dir", template: "folders" },
};

const dataDir: Fig.Option = {
  name: "--data-dir",
  description:
    "Use isolated local state at this directory instead of ~/.cline (enables sandbox mode)",
  args: { name: "dir", template: "folders" },
};

const cwd = (description: string, short = false): Fig.Option => ({
  name: short ? ["-c", "--cwd"] : "--cwd",
  description,
  args: { name: "path", template: "folders" },
});

const scheduleMode = (description: string): Fig.Option => ({
  name: "--mode",
  description,
  args: { name: "mode", suggestions: ["act", "plan", "yolo"] },
});

const helpCommand = (names: string[]): Fig.Subcommand => ({
  name: "help",
  description: "Display help for command",
  args: { name: "command", isOptional: true, suggestions: names },
});

// --- connect -----------------------------------------------------------------

const connectorRuntime = (
  label: string,
  apiKeyFlag = "--api-key"
): Fig.Option[] => [
  {
    name: "--provider",
    description: "Provider override",
    args: providerArg(),
  },
  { name: "--model", description: "Model override", args: { name: "id" } },
  {
    name: apiKeyFlag,
    description: "Provider API key override",
    args: { name: "key" },
  },
  {
    name: "--system",
    description: "System prompt override",
    args: { name: "prompt" },
  },
  cwd("Workspace / cwd for runtime"),
  {
    name: "--mode",
    description: 'Agent mode (default: "act")',
    args: { name: "mode", suggestions: ["act", "plan"] },
  },
  {
    name: ["-i", "--interactive"],
    description: "Keep connector in foreground",
  },
  {
    name: "--no-tools",
    description: `Disable tools for ${label} sessions`,
    exclusiveOn: ["--enable-tools"],
  },
  {
    name: "--enable-tools",
    description: "Enable tools (default)",
    exclusiveOn: ["--no-tools"],
  },
  {
    name: "--hook-command",
    description: "Run a shell command for connector events",
    args: { name: "command" },
  },
  {
    name: "--rpc-address",
    description: 'RPC address (default: "127.0.0.1:25463")',
    args: { name: "host:port" },
  },
];

const webhook = (baseUrl: string): Fig.Option[] => [
  {
    name: "--host",
    description: "Webhook listen host",
    args: { name: "host" },
  },
  {
    name: "--port",
    description: "Webhook listen port",
    args: { name: "port" },
  },
  { name: "--base-url", description: baseUrl, args: { name: "url" } },
];

const userName = (description: string): Fig.Option => ({
  name: "--user-name",
  description,
  args: { name: "name" },
});

const opt = (name: string, description: string, arg: string): Fig.Option => ({
  name,
  description,
  args: { name: arg },
});

const connectChannels: Fig.Subcommand[] = [
  {
    name: "telegram",
    description: "Bridge Telegram bot messages into RPC chat sessions",
    options: [
      {
        name: ["-m", "--bot-username"],
        description: "Telegram bot username; fetched from token if omitted",
        args: { name: "name" },
      },
      {
        name: ["-k", "--bot-token"],
        description: "Telegram bot token",
        args: { name: "token" },
      },
      ...connectorRuntime("Telegram"),
      opt(
        "--allowed-user-id",
        "Only allow this Telegram user ID to use the bot",
        "id"
      ),
    ],
  },
  {
    name: "slack",
    description: "Slack webhook/socket bridge backed by RPC runtime sessions",
    options: [
      userName("Slack bot username label"),
      opt("--bot-token", "Slack bot token for single-workspace mode", "token"),
      opt("--signing-secret", "Slack signing secret", "secret"),
      opt("--app-token", "Slack app-level token for socket mode", "token"),
      opt("--client-id", "Slack OAuth client id", "id"),
      opt("--client-secret", "Slack OAuth client secret", "secret"),
      opt(
        "--encryption-key",
        "Base64 32-byte key for encrypted installations",
        "key"
      ),
      opt(
        "--installation-key-prefix",
        "Override stored installation key prefix",
        "prefix"
      ),
      ...connectorRuntime("Slack"),
      ...webhook("Public base URL for webhooks and OAuth callback"),
    ],
  },
  {
    name: "discord",
    description:
      "Discord interactions and gateway bridge backed by RPC runtime sessions",
    options: [
      userName("Discord bot username label"),
      {
        name: ["--application-id", "--app-id"],
        description: "Discord application id",
        args: { name: "id" },
      },
      {
        name: ["--bot-token", "--token"],
        description: "Discord bot token",
        args: { name: "token" },
      },
      opt("--public-key", "Discord application public key", "key"),
      opt(
        "--owner-user-id",
        "Discord user id that should be marked as connector owner",
        "id"
      ),
      {
        name: "--ignore-bot-authors",
        description: "Ignore messages from other Discord bots",
      },
      opt(
        "--mention-role-ids",
        "Comma-separated role IDs that should trigger mention handlers",
        "ids"
      ),
      ...connectorRuntime("Discord"),
      ...webhook("Public base URL for Discord interactions webhook"),
    ],
  },
  {
    name: "gchat",
    description: "Google Chat webhook bridge backed by RPC runtime sessions",
    options: [
      userName("Google Chat bot username label"),
      ...connectorRuntime("Google Chat"),
      ...webhook("Public base URL for webhook configuration"),
      opt(
        "--pubsub-topic",
        "Optional Pub/Sub topic for all-message events",
        "topic"
      ),
      opt("--impersonate-user", "Optional delegation user email", "email"),
      {
        name: "--use-adc",
        description: "Use Google Application Default Credentials",
      },
      opt("--credentials-json", "Service account credentials JSON", "json"),
    ],
  },
  {
    name: "linear",
    description: "Linear webhook bridge backed by RPC runtime sessions",
    options: [
      userName("Linear bot display name"),
      opt("--api-key", "Linear personal API key", "key"),
      opt("--client-id", "Linear OAuth client id", "id"),
      opt("--client-secret", "Linear OAuth client secret", "secret"),
      opt("--access-token", "Pre-obtained Linear access token", "token"),
      opt("--webhook-secret", "Linear webhook signing secret", "secret"),
      ...connectorRuntime("Linear", "--provider-api-key"),
      ...webhook("Public base URL for webhook configuration"),
    ],
  },
  {
    name: "whatsapp",
    description:
      "WhatsApp Business webhook bridge backed by RPC runtime sessions",
    options: [
      userName("WhatsApp bot username label"),
      opt("--phone-number-id", "WhatsApp Business phone number id", "id"),
      opt("--access-token", "Meta access token", "token"),
      opt("--app-secret", "Meta app secret", "secret"),
      opt("--verify-token", "Webhook verify token", "token"),
      opt("--api-version", 'Graph API version (default: "v21.0")', "version"),
      ...connectorRuntime("WhatsApp"),
      ...webhook("Public base URL for webhook configuration"),
    ],
  },
];

// --- schedule ----------------------------------------------------------------

const scheduleShared: Fig.Option[] = [
  opt("--address", "Hub server address", "host:port"),
  json,
];

const scheduleId: Fig.Arg = { name: "schedule-id", description: "Schedule ID" };

const limit = (fallback: string): Fig.Option => ({
  name: "--limit",
  description: `Maximum number of results (default: ${fallback})`,
  args: { name: "n" },
});

const delivery: Fig.Option[] = [
  {
    name: "--delivery-adapter",
    description: "Connector that posts each run's result",
    args: { name: "name", suggestions: channels },
  },
  opt(
    "--delivery-bot",
    "Only this bot posts the result, when several are running",
    "name"
  ),
  opt(
    "--delivery-thread",
    "Chat to post the result to; /whereami in the chat shows it",
    "id"
  ),
];

const scheduleById = (name: string, description: string): Fig.Subcommand => ({
  name,
  description,
  args: scheduleId,
  options: scheduleShared,
});

const scheduleSubcommands: Fig.Subcommand[] = [
  {
    name: "active",
    description: "Show currently active executions",
    options: scheduleShared,
  },
  {
    name: "create",
    description: "Create a new schedule",
    args: { name: "name", description: "Schedule name" },
    options: [
      {
        name: "--cron",
        description: "Cron pattern",
        isRequired: true,
        args: { name: "pattern" },
      },
      {
        name: "--prompt",
        description: "Task prompt",
        isRequired: true,
        args: { name: "text" },
      },
      {
        name: "--workspace",
        description: "Workspace root path",
        isRequired: true,
        args: { name: "path", template: "folders" },
      },
      opt("--created-by", "Creator name", "name"),
      cwd("Working directory"),
      { name: "--disabled", description: "Create in disabled state" },
      opt("--max-parallel", "Max parallel executions (default: 1)", "n"),
      opt("--metadata-json", "Metadata as JSON object", "json"),
      scheduleMode('Execution mode (default: "yolo")'),
      opt("--model", "Model to use", "model"),
      { name: "--provider", description: "Provider ID", args: providerArg() },
      opt("--system-prompt", "System prompt override", "text"),
      opt("--tags", "Comma-separated tags", "list"),
      opt("--timeout", "Timeout in seconds", "seconds"),
      ...delivery,
      ...scheduleShared,
    ],
  },
  scheduleById("delete", "Delete a schedule"),
  scheduleById("get", "Get a schedule by ID"),
  {
    name: "history",
    description: "Show execution history for a schedule",
    args: scheduleId,
    options: [
      limit("20"),
      {
        name: "--status",
        description: "Filter by execution status",
        args: {
          name: "status",
          suggestions: [
            "pending",
            "running",
            "success",
            "completed",
            "failed",
            "timeout",
            "aborted",
          ],
        },
      },
      ...scheduleShared,
    ],
  },
  {
    name: "list",
    description: "List schedules",
    options: [
      {
        name: "--disabled",
        description: "Show only disabled schedules",
        exclusiveOn: ["--enabled"],
      },
      {
        name: "--enabled",
        description: "Show only enabled schedules",
        exclusiveOn: ["--disabled"],
      },
      limit("100"),
      opt("--tags", "Filter by comma-separated tags", "list"),
      ...scheduleShared,
    ],
  },
  scheduleById("pause", "Pause a schedule"),
  scheduleById("resume", "Resume a schedule"),
  scheduleById("stats", "Show statistics for a schedule"),
  scheduleById("trigger", "Trigger a schedule immediately"),
  {
    name: "upcoming",
    description: "Show upcoming scheduled runs",
    options: [limit("20"), ...scheduleShared],
  },
  {
    name: "export",
    description: "Export a schedule",
    args: scheduleId,
    options: [
      {
        name: "--to",
        description: "Output file path",
        args: { name: "path", template: "filepaths" },
      },
      ...scheduleShared,
    ],
  },
  {
    name: "import",
    description: "Import a schedule from file",
    args: {
      name: "path",
      description: "Source file path",
      template: "filepaths",
    },
    options: scheduleShared,
  },
  {
    name: "update",
    description: "Update a schedule",
    args: scheduleId,
    options: [
      { name: "--clear-timeout", description: "Clear timeout" },
      opt("--cron", "New cron pattern", "pattern"),
      cwd("New working directory"),
      { name: "--disabled", description: "Disable the schedule" },
      { name: "--enabled", description: "Enable the schedule" },
      opt("--max-parallel", "New max parallel executions", "n"),
      opt("--metadata-json", "New metadata as JSON object", "json"),
      scheduleMode("New execution mode"),
      opt("--model", "New model", "model"),
      opt("--name", "New name", "name"),
      { name: "--pause", description: "Pause the schedule" },
      opt("--prompt", "New prompt", "text"),
      {
        name: "--provider",
        description: "New provider ID",
        args: providerArg(),
      },
      { name: "--resume", description: "Resume the schedule" },
      opt("--system-prompt", "New system prompt", "text"),
      opt("--tags", "New comma-separated tags", "list"),
      opt("--timeout", "New timeout in seconds", "n"),
      {
        name: "--workspace",
        description: "New workspace root",
        args: { name: "path", template: "folders" },
      },
      ...delivery,
      ...scheduleShared,
    ],
  },
];

// --- hub ---------------------------------------------------------------------

// Accepted on `hub` and after every hub subcommand except `dashboard`.
const hubOptions: Fig.Option[] = [
  cwd("Workspace root"),
  opt("--host", "Hub host", "host"),
  opt("--port", "Hub port", "port"),
  opt("--pathname", "Hub websocket path", "path"),
  {
    name: "--discovery-path",
    description:
      "Use a dedicated hub discovery record instead of the default one",
    args: { name: "path", template: "filepaths" },
  },
];

const dashboard: Fig.Subcommand = {
  name: "dashboard",
  description: "Start the Cline Hub dashboard and open it in a browser",
  options: [
    configDir,
    cwd("Workspace root", true),
    dataDir,
    opt("--host", "Dashboard bind host", "host"),
    opt("--port", "Dashboard HTTP/WebSocket port", "port"),
    opt("--public-url", "Public dashboard URL", "url"),
    opt("--room-secret", "Invite secret for browser access", "secret"),
    {
      name: "--no-open",
      description: "Start the dashboard without opening a browser",
    },
  ],
};

const hubSubcommands: Fig.Subcommand[] = [
  {
    name: ["ensure", "start"],
    description: "Start the hub daemon unless a compatible one is running",
    options: [
      {
        name: "--json",
        description:
          "Print the hub URL and auth token as JSON for programmatic clients",
      },
      {
        name: "--allow-port-fallback",
        description:
          "Use an OS-assigned port when the requested one is unavailable",
      },
      {
        name: "--no-connectors",
        description: "Do not supervise account-wide connectors",
      },
      {
        name: "--login-shell-path",
        description:
          "Resolve PATH from the user's login shell before starting the hub",
      },
      ...hubOptions,
    ],
  },
  {
    name: "status",
    description: "Show whether the hub is running, as JSON",
    options: hubOptions,
  },
  {
    name: "plugins",
    description: "Show the status and last error of each plugin the hub loaded",
    options: [
      opt(
        "--reload",
        "Re-import one plugin (name or path) without restarting the hub",
        "plugin"
      ),
      ...hubOptions,
    ],
  },
  {
    name: "stop",
    description: "Stop the hub daemon",
    options: hubOptions,
  },
  {
    name: "drain",
    description: "Refuse new mutating work while accepted runs finish",
    options: [
      opt("--reason", "Why the hub is draining", "text"),
      {
        name: "--off",
        description: "Lift the drain and accept new mutating work again",
      },
      ...hubOptions,
    ],
  },
  {
    name: "upgrade",
    description:
      "Drain the hub and restart it; does not wait for --zen or scheduled tasks",
    options: [
      opt(
        "--wait",
        "How long to wait for the hub to go idle (default: 120)",
        "seconds"
      ),
      ...hubOptions,
    ],
  },
  dashboard,
];

// --- skill (forwarded to npx skills@1.7.2) ------------------------------------

const skillGlobal = (description: string): Fig.Option => ({
  name: ["-g", "--global"],
  description,
});

const skillAgent = (description: string): Fig.Option => ({
  name: ["-a", "--agent"],
  description,
  args: { name: "agents" },
});

const skillNames = (description: string): Fig.Option => ({
  name: ["-s", "--skill"],
  description,
  args: { name: "skills" },
});

const skillYes: Fig.Option = {
  name: ["-y", "--yes"],
  description: "Skip confirmation prompts",
};

const fullDepth: Fig.Option = {
  name: "--full-depth",
  description: "Search all subdirectories even when a root SKILL.md exists",
};

// Cline appends `--agent cline` to add/install/update/remove unless one is given.
const clineAgent = skillAgent(
  "Agents to target (default: cline; use '*' for all agents)"
);

const skillSubcommands: Fig.Subcommand[] = [
  {
    name: ["add", "install", "a"],
    description: "Add a skill package into Cline",
    args: {
      name: "package",
      description: "GitHub owner/repo, URL, or skill package name",
    },
    options: [
      skillGlobal(
        "Install skill globally (user-level) instead of project-level"
      ),
      clineAgent,
      skillNames("Skill names to install (use '*' for all skills)"),
      {
        name: ["-l", "--list"],
        description:
          "List available skills in the repository without installing",
      },
      skillYes,
      {
        name: "--copy",
        description: "Copy files instead of symlinking to agent directories",
      },
      opt(
        "--metadata",
        "Attach valid JSON to the install telemetry event",
        "json"
      ),
      opt(
        "--subagent",
        "Install to Eve subagents (use 'root' for the root agent)",
        "names"
      ),
      {
        name: "--all",
        description: "Shorthand for --skill '*' --agent '*' -y",
      },
      fullDepth,
      json,
    ],
  },
  {
    name: "use",
    description: "Generate a prompt for using one skill without installing it",
    args: { name: "package@skill" },
    options: [
      skillNames("Skill to use"),
      skillAgent("Start one supported agent interactively"),
      fullDepth,
    ],
  },
  {
    name: ["remove", "uninstall", "rm"],
    description: "Remove installed skills",
    args: { name: "skills", isOptional: true, isVariadic: true },
    options: [
      skillGlobal("Remove from global scope"),
      clineAgent,
      skillNames("Skills to remove (use '*' for all skills)"),
      skillYes,
      {
        name: "--all",
        description:
          "Remove every installed skill (-y implied); do not combine with named skills",
      },
    ],
  },
  {
    name: ["list", "ls"],
    description: "List installed skills",
    options: [
      skillGlobal("List global skills (default: project)"),
      skillAgent("Filter by specific agents"),
      json,
    ],
  },
  {
    name: "find",
    description: "Search for skills interactively",
    args: { name: "query", isOptional: true },
    options: [
      opt("--owner", "Search only repositories from a GitHub owner", "owner"),
    ],
  },
  {
    name: ["update", "upgrade"],
    description: "Update skills to latest versions",
    args: { name: "skills", isOptional: true, isVariadic: true },
    options: [
      skillGlobal("Update global skills only"),
      { name: ["-p", "--project"], description: "Update project skills only" },
      {
        name: ["-y", "--yes"],
        description:
          "Skip scope prompt (auto-detect: project if in a project, else global)",
      },
    ],
  },
  {
    name: "experimental_install",
    description: "Restore skills from skills-lock.json",
  },
  {
    name: "init",
    description: "Initialize a skill (creates <name>/SKILL.md or ./SKILL.md)",
    args: { name: "name", isOptional: true },
  },
  {
    name: "experimental_sync",
    description: "Sync skills from node_modules into agent directories",
    options: [
      skillAgent("Agents to install to (use '*' for all agents)"),
      skillYes,
      {
        name: "--copy",
        description: "Copy skills instead of linking them to node_modules",
      },
      {
        name: "--dry-run",
        description: "Show what would change without changing anything",
      },
      {
        name: "--no-cleanup",
        description: "Keep skills whose package no longer ships them",
      },
      {
        name: "--no-remote",
        description: "Skip git sources listed in package.json skills fields",
      },
      {
        name: ["-r", "--recursive"],
        description: "Also sync the dependencies of each workspace package",
      },
      opt(
        "--include",
        "Only sync matching packages (<pkg>) or skills (<pkg>#<skill>)",
        "patterns"
      ),
      opt(
        "--exclude",
        "Skip matching packages (<pkg>) or skills (<pkg>#<skill>)",
        "patterns"
      ),
    ],
  },
];

// --- doctor ------------------------------------------------------------------

const doctorOptions: Fig.Option[] = [
  cwd("Workspace root (default: current directory)"),
  json,
  {
    name: ["-v", "--verbose"],
    description: "Show additional diagnostic details",
  },
];

const completionSpec: Fig.Spec = {
  name: "cline",
  description: "Cline CLI - AI coding assistant in your terminal",
  args: {
    name: "prompt",
    description:
      "Your prompt. Runs in yolo mode by default; pass --auto-approve false (or --plan) to opt out",
    isOptional: true,
  },
  subcommands: [
    {
      name: "auth",
      description: "Authenticate a provider and configure what model is used",
      args: {
        ...providerArg("provider"),
        description: "Provider id (positional shorthand for -p)",
        isOptional: true,
      },
      options: [
        {
          name: ["-p", "--provider"],
          description: "Provider ID",
          args: providerArg(),
        },
        {
          name: ["-k", "--apikey"],
          description: "API key",
          args: { name: "key" },
        },
        {
          name: ["-m", "--modelid"],
          description: "Model ID",
          args: { name: "id" },
        },
        {
          name: ["-b", "--baseurl"],
          description: "Base URL",
          args: { name: "url" },
        },
        opt("--azure-api-version", "Azure API version", "version"),
        configDir,
        cwd("Working directory", true),
        dataDir,
        verbose,
      ],
    },
    {
      name: "config",
      description: "Show current configuration",
      args: {
        name: "target",
        isOptional: true,
        suggestions: [
          "workflows",
          "rules",
          "skills",
          "agents",
          "plugins",
          "hooks",
          "mcp",
          "tools",
        ],
      },
      options: [json, configDir],
    },
    {
      name: "plugin",
      description: "Manage Cline Plugins",
      subcommands: [
        {
          name: ["install", "i"],
          description:
            "Install a Cline Plugin from an official keyword, npm, git, URL, or a local path",
          args: {
            name: "source",
            description:
              "Official keyword, npm package, git URL, plugin file URL, or local plugin path",
            template: ["filepaths", "folders"],
          },
          options: [
            {
              name: "--npm",
              description: "Treat source as an npm package",
              exclusiveOn: ["--git"],
            },
            {
              name: "--git",
              description: "Treat source as a git repository",
              exclusiveOn: ["--npm"],
            },
            {
              name: "--force",
              description: "Replace an existing install for the same source",
            },
            json,
            cwd("Install to <path>/.cline/plugins"),
          ],
        },
        {
          name: ["uninstall", "remove", "rm"],
          description: "Uninstall a Cline Plugin by name or path",
          args: {
            name: "name",
            description: "Plugin package name, installed slug, or plugin path",
          },
          options: [
            json,
            cwd("Search <path>/.cline/plugins before global plugins"),
          ],
        },
      ],
    },
    {
      name: "skill",
      description: "Manage Cline Skills via the open skills CLI (npx skills)",
      subcommands: skillSubcommands,
    },
    {
      name: "connect",
      description: "Connect to an external channel",
      subcommands: connectChannels,
      options: [
        {
          name: "--stop",
          description:
            "Kill all current channel connections, or only the given channel's",
          exclusiveOn: [
            "--restart",
            "--restart-instance",
            "--cleanup-instance",
          ],
        },
        {
          name: "--restart",
          description: "Restart a channel connection",
          exclusiveOn: ["--stop", "--cleanup-instance"],
        },
        {
          name: "--restart-instance",
          description:
            "Restart one connector instance (used by daemon recovery)",
          exclusiveOn: ["--stop", "--cleanup-instance"],
          args: { name: "id" },
        },
        {
          name: "--cleanup-instance",
          description:
            "Reap one dead connector instance, preserving autostart (used by hub supervision)",
          exclusiveOn: ["--stop", "--restart", "--restart-instance"],
          args: { name: "id" },
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP servers",
      subcommands: [
        {
          name: ["install", "add"],
          description: "Open the MCP add wizard with server fields prefilled",
          args: [
            { name: "name", description: "MCP server name" },
            {
              name: "targetArgs",
              description:
                "URL for remote transports, or command and args after -- for stdio",
              isOptional: true,
              isVariadic: true,
            },
          ],
          options: [
            {
              name: "--transport",
              description: "Transport (default: stdio)",
              args: {
                name: "transport",
                suggestions: [
                  "stdio",
                  "sse",
                  "http",
                  "streamable-http",
                  "streamableHttp",
                ],
              },
            },
            {
              name: "--header",
              description: "Remote MCP request header",
              isRepeatable: true,
              args: { name: "header" },
            },
            {
              name: "--yes",
              description:
                "Install noninteractively without opening the wizard",
            },
            json,
          ],
        },
        {
          name: ["uninstall", "remove", "rm"],
          description: "Uninstall an MCP server by name",
          args: { name: "name", description: "MCP server name" },
          options: [json],
        },
      ],
    },
    {
      name: "doctor",
      description: "Diagnose and fix configuration issues",
      options: doctorOptions,
      subcommands: [
        {
          name: "fix",
          description: "Kill all running processes",
          options: doctorOptions,
        },
        { name: "log", description: "Open the CLI log file" },
      ],
    },
    {
      name: ["history", "h"],
      description: "List session history or manage saved sessions",
      options: [
        json,
        opt(
          "--limit",
          "Maximum number of sessions to show (default: 50)",
          "count"
        ),
        configDir,
      ],
      subcommands: [
        {
          name: "delete",
          description: "Delete a session from history",
          options: [
            {
              name: "--session-id",
              description: "Session ID to delete",
              args: { name: "id", generators: sessions },
            },
          ],
        },
        {
          name: "update",
          description: "Update a session in history",
          options: [
            opt("--metadata", "Metadata as JSON string", "json"),
            opt("--prompt", "New prompt text", "text"),
            {
              name: "--session-id",
              description: "Session ID to update",
              args: { name: "id", generators: sessions },
            },
            opt("--title", "New title", "text"),
          ],
        },
        {
          name: "export",
          description: "Export a session as a standalone HTML file",
          args: { name: "sessionId", generators: sessions },
          options: [
            {
              name: ["-o", "--output"],
              description: "Output HTML file path",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
      ],
    },
    { name: "hook", description: "Handle a hook payload from stdin" },
    {
      name: "schedule",
      description: "Manage scheduled tasks",
      subcommands: [
        ...scheduleSubcommands,
        helpCommand(scheduleSubcommands.map((s) => s.name as string)),
      ],
    },
    {
      name: "hub",
      description: "Manage the local hub daemon",
      options: hubOptions,
      subcommands: [
        ...hubSubcommands,
        helpCommand(hubSubcommands.flatMap((s) => s.name)),
      ],
    },
    { ...dashboard, hidden: true },
    {
      name: "update",
      description: "Check for updates and install if available",
      options: [verbose, configDir],
    },
    { name: "version", description: "Show Cline CLI version number" },
    { name: "kanban", description: "Run the kanban app" },
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Display help for command",
      isPersistent: true,
    },
    { name: ["-V", "--version"], description: "Output the version number" },
    { name: ["-p", "--plan"], description: "Run in plan mode" },
    {
      name: ["-y", "--yolo"],
      description:
        "Auto-approve a limited tool set for unsupervised runs (benchmarks, CI). DANGEROUS: use only in sandboxed environments",
      isDangerous: true,
    },
    {
      name: "--json",
      description: "Output messages as JSON instead of styled text",
    },
    {
      name: "--auto-approve",
      description:
        "Set tool auto-approval for all tools (default: true). With a prompt, false runs in act mode instead of yolo",
      args: autoApproveArg,
    },
    cwd("Working directory", true),
    {
      name: "--thinking",
      description:
        "Set reasoning effort. Bare --thinking uses medium; omitted uses the level last chosen with /model, or the provider default",
      args: thinkingArg,
    },
    {
      name: "--compaction",
      description: "Context compaction mode (default: agentic)",
      args: { name: "mode", suggestions: ["agentic", "basic", "off"] },
    },
    {
      name: ["-i", "--tui"],
      description:
        "Open the terminal user interface (TUI) for interactive sessions",
      exclusiveOn: ["--kanban"],
    },
    {
      name: "--id",
      description: "Resume an existing session by ID",
      args: { name: "session-id", generators: sessions },
    },
    {
      name: ["-P", "--provider"],
      description: "Provider id (default: cline)",
      args: providerArg(),
    },
    {
      name: ["-k", "--key"],
      description: "API key for this run, also saved as the provider's key",
      args: { name: "api-key" },
    },
    {
      name: ["-m", "--model"],
      description: "Model to use for the session with the selected provider",
      args: { name: "model-id" },
    },
    {
      name: ["-s", "--system"],
      description: "Override the default system prompt",
      args: { name: "system-prompt" },
    },
    {
      name: ["-z", "--zen"],
      description: "Start a session that runs in the background hub",
    },
    opt(
      "--retries",
      "Number of maximum consecutive mistakes (retries) before exiting (default: 3)",
      "count"
    ),
    {
      name: ["-t", "--timeout"],
      description: "Optional timeout in seconds (default: 0 for no timeout)",
      args: { name: "seconds" },
    },
    {
      name: "--acp",
      description:
        "Run in Agent Client Protocol (ACP) mode for editor integration",
    },
    configDir,
    {
      name: "--data-dir",
      description:
        "Use isolated local state at this directory path (default: ~/.cline/data)",
      args: { name: "path", template: "folders" },
    },
    {
      name: "--hooks-dir",
      description:
        "Directory path to additional hooks for runtime hook injection (default: ~/.cline/hooks)",
      args: { name: "path", template: "folders" },
    },
    {
      name: "--worktree",
      description:
        "Auto-create a detached git worktree under ~/.cline/worktrees/ and run the task there",
    },
    {
      name: "--update",
      description: "Check for updates and install if available",
      exclusiveOn: ["--kanban", "-i", "--tui"],
    },
    {
      name: "--kanban",
      description: "Run the kanban app",
      exclusiveOn: ["-i", "--tui"],
    },
    verbose,
    {
      name: ["-a", "--act"],
      description: "Run in act mode (the default)",
      deprecated: true,
    },
    {
      name: "--autoapprove",
      description: "Old spelling of --auto-approve",
      deprecated: { description: "Use --auto-approve" },
      args: autoApproveArg,
    },
    {
      name: "--reasoning-effort",
      description: "Old spelling of --thinking",
      deprecated: { description: "Use --thinking" },
      args: thinkingArg,
    },
    {
      name: "--team-name",
      description: "Override the runtime team state name",
      hidden: true,
      args: { name: "name" },
    },
  ],
};

export default completionSpec;
