// ccusage v20.1.2 (npm "latest", 2026-12-04). Source: `--help` on every command and subcommand of the
// v20.1.2 native binary, plus the Rust parser (rust/crates/ccusage-cli-parser) at the v20.1.2 tag for
// telemetry actions (no help page of their own) and defaults: bare `ccusage` and bare agent groups run
// `daily`. `-q, --jq` is a shared parser flag documented in docs/guide/json-output.md, not in --help.
// Not listed: hidden `-V` alias of --version, legacy `<agent>:<report>` colon commands.

const weekdays = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const json: Fig.Option = {
  name: ["-j", "--json"],
  description: "Output in JSON format",
};

const jq: Fig.Option = {
  name: ["-q", "--jq"],
  description: "Apply a jq filter to the JSON output (implies --json)",
  args: { name: "filter" },
};

const dateFilters = (format: string, untilNote = format): Fig.Option[] => [
  {
    name: ["-s", "--since"],
    description: `Filter from date (${format})`,
    args: { name: "date", description: format },
  },
  {
    name: ["-u", "--until"],
    description: `Filter until date (${untilNote})`,
    args: { name: "date", description: format },
  },
];

const timezone = (
  description = "Timezone for date grouping (IANA)"
): Fig.Option => ({
  name: ["-z", "--timezone"],
  description,
  args: {
    name: "timezone",
    suggestions: ["UTC", "America/New_York", "Europe/London", "Asia/Tokyo"],
  },
});

const offline = (description: string): Fig.Option => ({
  name: ["-O", "--offline"],
  description,
});

const noOffline: Fig.Option = {
  name: "--no-offline",
  description: "Fetch current pricing data (negates --offline)",
};

const noCost: Fig.Option = {
  name: "--no-cost",
  description: "Hide cost information in table and JSON output",
};

const config: Fig.Option = {
  name: "--config",
  description: "Path to configuration file (default: auto-discovery)",
  args: { name: "config", template: "filepaths" },
};

const display = (
  compact = "Force compact table layout for narrow terminals"
): Fig.Option[] => [
  { name: "--compact", description: compact },
  {
    name: "--color",
    description: "Enable colored output (FORCE_COLOR=1 has the same effect)",
  },
  {
    name: "--no-color",
    description: "Disable colored output (NO_COLOR=1 has the same effect)",
  },
  config,
];

const last: Fig.Option = {
  name: "--last",
  description:
    "Show only the most recent N periods (1 is today, this week, or this month)",
  args: { name: "n" },
};

const startOfWeek = (dflt: string): Fig.Option => ({
  name: ["-w", "--start-of-week"],
  description: `Start day of the week (default: ${dflt})`,
  args: { name: "day", suggestions: weekdays },
});

const id = (description = "Filter to specific session ID"): Fig.Option => ({
  name: ["-i", "--id"],
  description,
  args: { name: "id" },
});

const project: Fig.Option = {
  name: ["-p", "--project"],
  description:
    "Filter Claude Code usage by project (ignored with session --id)",
  args: { name: "project" },
};

const debug: Fig.Option = {
  name: ["-d", "--debug"],
  description: "Show pricing mismatch information for debugging",
};

const speed: Fig.Option = {
  name: "--speed",
  description:
    "Cost speed tier: auto uses recorded settings, then Codex config.toml (default: auto)",
  args: {
    name: "speed",
    suggestions: ["auto", "standard", "flex", "fast"],
  },
};

const agentBase = (
  offlineDescription = "Use cached pricing data instead of fetching from LiteLLM"
): Fig.Option[] => [
  json,
  jq,
  ...dateFilters("YYYY-MM-DD or YYYYMMDD", "inclusive"),
  timezone(),
  offline(offlineDescription),
  noOffline,
  noCost,
  ...display(),
];

const unifiedBase: Fig.Option[] = [
  ...agentBase("Use cached pricing data where supported"),
  {
    name: "--all",
    description:
      "Accepted for compatibility; all detected supported agents are included by default",
  },
  {
    name: "--sections",
    description:
      "Emit multiple unified report sections from one load (comma-separated)",
    args: {
      name: "sections",
      suggestions: ["daily", "weekly", "monthly", "session"],
    },
  },
  {
    name: "--by-agent",
    description: "Include per-agent JSON breakdowns in unified report rows",
  },
];

const claudeOffline =
  "Use cached pricing data for Claude models instead of fetching from API";

const claudeBase: Fig.Option[] = [
  ...dateFilters("YYYYMMDD"),
  json,
  jq,
  {
    name: ["-m", "--mode"],
    description: "Cost calculation mode (default: auto)",
    args: { name: "mode", suggestions: ["auto", "calculate", "display"] },
  },
  debug,
  {
    name: "--debug-samples",
    description: "Number of sample discrepancies to show in debug output",
    args: { name: "n", default: "5" },
  },
  {
    name: ["-o", "--order"],
    description: "Sort order (default: asc)",
    args: { name: "order", suggestions: ["desc", "asc"] },
  },
  { name: ["-b", "--breakdown"], description: "Show per-model cost breakdown" },
  offline(claudeOffline),
  noOffline,
  {
    name: "--single-thread",
    description: "Disable parallel JSONL file loading",
  },
  timezone("Timezone for date grouping (default: system timezone)"),
  ...display("Force compact mode for narrow displays (better for screenshots)"),
  project,
];

// daily/weekly/monthly/session reports share one shape across every agent.
const reports = (
  label: string,
  base: Fig.Option[],
  {
    dailyExtra = [] as Fig.Option[],
    sessionExtra = [] as Fig.Option[],
    weekStart = "monday",
  } = {}
): Fig.Subcommand[] => [
  {
    name: "daily",
    description: `Show ${label} usage grouped by date`,
    options: [...base, ...dailyExtra, last],
  },
  {
    name: "weekly",
    description: `Show ${label} usage grouped by week`,
    options: [...base, startOfWeek(weekStart), last],
  },
  {
    name: "monthly",
    description: `Show ${label} usage grouped by month`,
    options: [...base, last],
  },
  {
    name: "session",
    description: `Show ${label} usage grouped by session`,
    options: [...base, ...sessionExtra],
  },
];

// A bare agent group (or one followed only by flags) runs its daily report.
const group = (
  name: string,
  label: string,
  subcommands: Fig.Subcommand[]
): Fig.Subcommand => ({
  name,
  description: `Show ${label} usage commands`,
  options: subcommands[0].options,
  subcommands,
});

const agent = (
  name: string,
  label: string,
  extra: Fig.Option[] = [],
  sessionExtra: Fig.Option[] = []
): Fig.Subcommand =>
  group(
    name,
    label,
    reports(label, [...agentBase(), ...extra], { sessionExtra })
  );

const blocks: Fig.Subcommand = {
  name: "blocks",
  description: "Show usage report grouped by session billing blocks",
  options: [
    ...claudeBase,
    {
      name: ["-a", "--active"],
      description: "Show only active block with projections",
    },
    {
      name: ["-r", "--recent"],
      description: "Show blocks from last 3 days (including active)",
    },
    {
      name: ["-t", "--token-limit"],
      description: 'Token limit for quota warnings (e.g., 500000 or "max")',
      args: { name: "limit", suggestions: ["max"] },
    },
    {
      name: ["-n", "--session-length"],
      description: "Session block duration in hours",
      args: { name: "hours", default: "5" },
    },
  ],
};

const statusline: Fig.Subcommand = {
  name: "statusline",
  description:
    "Display compact status line for Claude Code hooks with hybrid time+file caching (Beta)",
  options: [
    offline(`${claudeOffline} (default: true)`),
    noOffline,
    {
      name: ["-B", "--visual-burn-rate"],
      description: "Controls the visualization of the burn rate status",
      args: {
        name: "style",
        suggestions: ["off", "emoji", "text", "emoji-text"],
        default: "off",
      },
    },
    {
      name: "--cost-source",
      description: "Session cost source",
      args: {
        name: "source",
        suggestions: ["auto", "ccusage", "cc", "both"],
        default: "auto",
      },
    },
    {
      name: "--cache",
      description: "Enable cache for status line output (default: true)",
    },
    { name: "--no-cache", description: "Disable the status line cache" },
    {
      name: "--refresh-interval",
      description: "Refresh interval in seconds for cache expiry",
      args: { name: "seconds", default: "1" },
    },
    {
      name: "--context-low-threshold",
      description:
        "Context usage percentage below which status is shown in green (0-100)",
      args: { name: "percent", default: "50" },
    },
    {
      name: "--context-medium-threshold",
      description:
        "Context usage percentage below which status is shown in yellow (0-100)",
      args: { name: "percent", default: "80" },
    },
    timezone(),
    config,
    debug,
  ],
};

const codexStatusline: Fig.Subcommand = {
  name: "statusline",
  description:
    "Show a Codex usage summary, or serve its native statusline with --mcp",
  options: [
    {
      name: "--mcp",
      description:
        "Serve a local stdio MCP provider for Codex's native statusline (always offline)",
    },
    id("Show one session instead of today's usage"),
    ...dateFilters("YYYY-MM-DD or YYYYMMDD", "inclusive"),
    timezone("Timezone for today's date and date filtering (IANA or local)"),
    offline("Use embedded pricing without a network request (default: true)"),
    { name: "--no-offline", description: "Allow fetching updated pricing" },
    speed,
    {
      name: "--no-cost",
      description: "Hide cost information in text and JSON output",
    },
    { name: ["-j", "--json"], description: "Output the usage summary as JSON" },
    {
      name: ["-q", "--jq"],
      description: "Apply a jq filter to the JSON summary",
      args: { name: "filter" },
    },
    config,
  ],
};

const codex = agent("codex", "Codex token", [speed], [id()]);

const completionSpec: Fig.Spec = {
  name: "ccusage",
  description:
    "Analyze coding (agent) CLI token usage and costs from local data",
  subcommands: [
    ...reports("all detected coding (agent) CLI", unifiedBase, {
      sessionExtra: [id(), project],
    }),
    blocks,
    statusline,
    {
      name: "telemetry",
      description: "Manage usage telemetry preferences (default: status)",
      subcommands: [
        { name: "status", description: "Show the current telemetry status" },
        { name: "enable", description: "Enable usage telemetry" },
        { name: "disable", description: "Disable usage telemetry" },
      ],
    },
    group("claude", "Claude Code", [
      ...reports("Claude Code", claudeBase, {
        dailyExtra: [
          {
            name: ["-i", "--instances"],
            description: "Show usage breakdown by project/instance",
          },
          {
            name: "--project-aliases",
            description:
              "Comma-separated project aliases (e.g., 'ccusage=Usage Tracker,myproject=My Project')",
            args: { name: "aliases" },
          },
        ],
        sessionExtra: [id()],
        weekStart: "sunday",
      }),
      blocks,
      statusline,
    ]),
    { ...codex, subcommands: [...(codex.subcommands ?? []), codexStatusline] },
    agent("opencode", "OpenCode token", [
      {
        name: "--include-claude-agent",
        description:
          "Include Claude Agent provider turns that Claude Code transcripts already count",
      },
    ]),
    agent("amp", "Amp token"),
    agent("droid", "Droid"),
    agent("codebuff", "Codebuff"),
    agent("hermes", "Hermes"),
    agent("pi", "pi-agent", [
      {
        name: "--pi-path",
        description:
          "Path or comma-separated paths to pi-agent sessions directories",
        args: { name: "path", template: "folders" },
      },
      {
        name: "--pi-agent-dir",
        description:
          "Path or comma-separated paths to pi agent directories; reads each directory's sessions store",
        args: { name: "path", template: "folders" },
      },
    ]),
    agent("goose", "Goose"),
    agent("kilo", "Kilo"),
    agent("copilot", "GitHub Copilot CLI"),
    agent("gemini", "Gemini CLI"),
    agent("antigravity", "Antigravity"),
    agent("kimi", "Kimi"),
    agent("qwen", "Qwen"),
    agent("openclaw", "OpenClaw", [
      {
        name: "--open-claw-path",
        description:
          "Path or comma-separated paths to OpenClaw data directories (default: ~/.openclaw, ~/.clawdbot, ~/.moltbot, ~/.moldbot)",
        args: { name: "path", template: "folders" },
      },
    ]),
    agent("grok", "Grok Build CLI"),
    agent("zcode", "ZCode"),
    agent("cline", "Cline"),
    agent("dsh", "DeepSeek Harness"),
  ],
  options: [
    ...unifiedBase,
    last,
    {
      name: ["-h", "--help"],
      description: "Display this help message",
      isPersistent: true,
    },
    {
      name: ["-v", "--version"],
      description: "Display this version",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
