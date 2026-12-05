// Grok Build v1.0.104 (npm @xai-official/grok "latest", 2026-12-04). Source:
// `grok help` walked over every subcommand of the linux-x64 binary, plus the
// user guide it ships (~/.grok/docs/user-guide) for hidden flags it documents
// (--trust, --no-auto-update, --leader, headless background-wait flags, Claude
// Code aliases) and the --reasoning-effort and --sandbox values. Other hidden
// internal flags (daemon and ACP-client tuning such as --harness, --fs-read,
// --compaction-mode) and the agent-host-only `worker debug`/`self-test` are
// left out.

const json = (
  description = "Emit machine-readable JSON output"
): Fig.Option => ({
  name: "--json",
  description,
});

const claudeAlias = (name: string, arg?: string): Fig.Option => ({
  name,
  description: "Claude Code compatibility alias",
  args: arg ? { name: arg } : undefined,
  hidden: true,
});

const yes = (description: string): Fig.Option => ({
  name: "--yes",
  description,
});

const dryRun = (description: string): Fig.Option => ({
  name: "--dry-run",
  description,
});

const mount: Fig.Arg = {
  name: "mount",
  description: "Mount directory",
  template: "folders",
};

const repoPath: Fig.Arg = {
  name: "repo path",
  description: "Repo-relative path or `**/<basename>`",
};

const worktreeId: Fig.Arg = { name: "id or path", template: "folders" };

const grokWsOptions: Fig.Option[] = [
  {
    name: "--grok-ws-origin",
    description: "Grok WebSocket relay origin",
    args: { name: "origin" },
  },
  {
    name: "--grok-ws-url",
    description: "Grok WebSocket relay URL",
    args: { name: "url" },
  },
];

const reasoningEffort: Fig.Option = {
  name: ["--reasoning-effort", "--effort"],
  description: "Reasoning effort for reasoning models",
  args: {
    name: "effort",
    suggestions: ["none", "minimal", "low", "medium", "high", "xhigh", "max"],
  },
};

const alwaysApprove: Fig.Option = {
  name: ["--always-approve", "--yolo"],
  description: "Auto-approve all tool executions",
};

const leaderMode: Fig.Option[] = [
  {
    name: "--leader",
    description: "Connect to a shared leader process",
    exclusiveOn: ["--no-leader"],
  },
  {
    name: "--no-leader",
    description: "Run standalone even when leader mode is configured",
    exclusiveOn: ["--leader"],
  },
];

const leaderPid: Fig.Option = {
  name: "--pid",
  description: "Leader process ID from `grok leader list`",
  args: { name: "pid" },
};

const poolNameAlias: Fig.Option = {
  name: "--pool-name",
  description: "Deprecated alias for --pool <NAME>",
  args: { name: "name" },
  deprecated: true,
};

// Cursor private-worker options, shared by `grok worker` and `grok leader worker`
// and every subcommand below them (the controller swaps in its own --pool).
const workerOptions: Fig.Option[] = [
  {
    name: "--name",
    description: "Worker display name shown in Cursor",
    args: { name: "name" },
  },
  {
    name: "--worker-dir",
    description: "Repository directory offered to Cursor Cloud Agents",
    args: { name: "dir", template: "folders" },
    isRepeatable: true,
  },
  {
    name: "--max-agents",
    description: "Maximum concurrent Cloud Agent claims",
    args: { name: "n" },
  },
  {
    name: "--pool",
    description: "Join a team Self-Hosted Pool (default: default)",
    args: { name: "name", isOptional: true },
  },
  { name: "--single-use", description: "Same as --pool (legacy alias)" },
  poolNameAlias,
  {
    name: "--mint-github-token",
    description:
      "Let Cursor send the pool worker short-lived GitHub tokens during a claimed run",
  },
  {
    name: "--sync-dashboard-secrets",
    description:
      "Let Cursor send the pool worker the team's dashboard secrets as env variables",
  },
  {
    name: "--clone-git-repos",
    description: "Clone the claimed run's repository with the minted token",
  },
  {
    name: "--label",
    description: "Routing label for the worker",
    args: { name: "key=value" },
    isRepeatable: true,
    exclusiveOn: ["--labels-file"],
  },
  {
    name: "--labels-file",
    description: "JSON or TOML file of worker labels",
    args: { name: "path", template: "filepaths" },
    exclusiveOn: ["--label"],
  },
  {
    name: "--api-key",
    description: "Cursor API key the worker registers with",
    args: { name: "key" },
  },
  {
    name: "--auth-token-file",
    description:
      "File holding the worker's Cursor auth token, re-read before every reconnect",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--on-session-start",
    description: "Command run on this host once a pool claim lands",
    args: { name: "command" },
  },
  {
    name: "--on-session-end",
    description: "Command run on this host once a pool claim is released",
    args: { name: "command" },
  },
  {
    name: "--identity-socket",
    description: "Give each Cloud Agent its own OIDC identity socket",
  },
  {
    name: "--management-addr",
    description: "Serve worker health over HTTP for Kubernetes probes",
    args: { name: "address", suggestions: [":8080"] },
  },
  {
    name: "--run-mcp-servers",
    description: "Run each Cloud Agent's stdio MCP servers on this pool worker",
  },
  {
    name: "--mcp-tool-timeout",
    description: "How long a tool call to a stdio MCP server may take",
    args: { name: "server[/tool]=seconds" },
    isRepeatable: true,
  },
  {
    name: "--idle-release-timeout",
    description:
      "Seconds a claim may sit idle before Cursor releases it (0 turns this off)",
    args: { name: "seconds" },
  },
  {
    name: "--data-dir",
    description: "Directory for this worker's state, served by its own leader",
    args: { name: "dir", template: "folders" },
  },
  {
    name: "--wait",
    description:
      "Wait for the leader already running on the worker's socket to stop, then start",
    args: { name: "seconds", isOptional: true },
  },
];

const workerControllerOptions: Fig.Option[] = [
  {
    name: "--spawn",
    description: "Hook to run once per claimed request or missing warm worker",
    args: { name: "path", template: "filepaths" },
    isRequired: true,
  },
  {
    name: "--pool",
    description: "Pool to watch, or to keep warm with --warm-idle",
    args: { name: "name" },
    isRepeatable: true,
    exclusiveOn: ["--all-pools"],
  },
  {
    name: "--all-pools",
    description: "Watch every pool of the team, without registering any",
    exclusiveOn: ["--pool", "--warm-idle"],
  },
  {
    name: "--repository",
    description: "Only take requests for this repository URL",
    args: { name: "url" },
  },
  {
    name: "--session-token",
    description:
      "Give the hook a token that serves only its claim, in place of the API key",
    exclusiveOn: ["--warm-idle"],
  },
  {
    name: "--identity-audience",
    description:
      "Ask each claim for a signed identity token bound to this audience",
    args: { name: "aud" },
    exclusiveOn: ["--warm-idle"],
  },
  {
    name: "--warm-idle",
    description:
      "Keep this many idle workers connected in each --pool, without claiming",
    args: { name: "count" },
    exclusiveOn: ["--all-pools", "--session-token", "--identity-audience"],
  },
  {
    name: "--endpoint",
    description: "Cursor public API base for the claim calls",
    args: { name: "url", suggestions: ["https://api.cursor.com"] },
  },
  ...workerOptions.filter((option) => option.name !== "--pool"),
];

const cursorWorker = (description: string): Fig.Subcommand => ({
  name: "worker",
  description,
  options: workerOptions,
  subcommands: [
    {
      name: "start",
      description: "Run a leader in this terminal until Ctrl+C",
      options: workerOptions,
    },
    {
      name: "stop",
      description:
        "Unregister from Cursor and release the claims (the leader keeps running)",
      options: [leaderPid, json(), ...workerOptions],
    },
    {
      name: ["status", "list"],
      description: "Show the current worker status and its Cloud Agent claims",
      options: [leaderPid, json(), ...workerOptions],
    },
    {
      name: "controller",
      description:
        "Claim pending Cloud Agent requests for team pools and run a spawn hook for each",
      options: workerControllerOptions,
    },
  ],
});

const completionSpec: Fig.Spec = {
  name: "grok",
  description: "Grok Build, xAI's coding agent",
  args: {
    name: "prompt",
    description: "Initial prompt for the interactive session",
    isOptional: true,
    isVariadic: true,
  },
  subcommands: [
    {
      name: "agent",
      description: "Run Grok without the interactive UI",
      options: [
        {
          name: "--reauth",
          description: "Run authentication before starting the agent",
        },
        {
          name: ["-m", "--model"],
          description: "Model ID to use",
          args: { name: "model" },
        },
        reasoningEffort,
        alwaysApprove,
        {
          name: "--agent-profile",
          description: "Path to an agent profile file",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--plugin-dir",
          description:
            "Load a plugin from this directory for this process only (always trusted)",
          args: { name: "dir", template: "folders" },
          isRepeatable: true,
        },
        ...leaderMode,
        ...grokWsOptions,
        {
          name: "--cli-chat-proxy-base-url",
          description: "Override the CLI chat proxy base URL",
          args: { name: "url" },
        },
        {
          name: "--xai-api-base-url",
          description: "Override the public xAI API base URL",
          args: { name: "url" },
        },
      ],
      subcommands: [
        {
          name: "stdio",
          description: "Run the agent over stdio (ACP, JSON-RPC)",
        },
        {
          name: "headless",
          description: "Run the agent headlessly over the Grok WebSocket relay",
          options: grokWsOptions,
        },
        {
          name: "serve",
          description: "Run the agent as a WebSocket server",
          options: [
            {
              name: "--bind",
              description: "Address for the server to listen on",
              args: { name: "address", suggestions: ["127.0.0.1:2419"] },
            },
            {
              name: "--secret",
              description:
                "Secret token for client authentication (auto-generated if not provided)",
              args: { name: "secret" },
            },
            {
              name: "--remote",
              description: "Remote agent URL for proxy mode",
              args: { name: "url" },
            },
            ...grokWsOptions,
          ],
        },
        {
          name: "leader",
          description: "Run as the shared leader process for other clients",
          options: [
            {
              name: "--no-exit-on-disconnect",
              description:
                "Keep the leader running after the last client disconnects",
            },
            {
              name: "--relay-on-demand",
              description:
                "Defer the grok.com relay WebSocket until the first headless client registers",
            },
            {
              name: "--no-auto-update",
              description: "Disable periodic auto-update checks for the leader",
            },
            {
              name: "--cursor-worker",
              description:
                "Register this leader as a Cursor private worker once it is ready",
            },
            {
              name: "--cursor-worker-name",
              description: "Worker display name shown in Cursor",
              args: { name: "name" },
            },
            {
              name: "--cursor-worker-dir",
              description:
                "Repository directory offered to Cursor Cloud Agents",
              args: { name: "dir", template: "folders" },
              isRepeatable: true,
            },
            {
              name: "--cursor-worker-max-agents",
              description: "Maximum concurrent Cloud Agent claims",
              args: { name: "n" },
            },
            ...grokWsOptions,
          ],
        },
      ],
    },
    {
      name: "clone",
      description:
        "Lazy-clone a git repository via grove (NFS on macOS, FUSE on Linux)",
      args: [
        { name: "url", description: "Remote repository URL" },
        {
          name: "dir",
          description: "Local directory for the mount",
          template: "folders",
          isOptional: true,
        },
      ],
      options: [
        {
          name: ["-b", "--branch"],
          description: "Branch or ref to check out",
          args: { name: "branch" },
        },
        {
          name: "--full-history",
          description:
            "Fetch complete history instead of the fast depth-1 bootstrap",
        },
        {
          name: "--redirect-ignored",
          description:
            "Enable redirects for the safe artifact-directory allowlist",
        },
        {
          name: "--no-redirects",
          description: "Explicitly disable redirects for this clone",
        },
        {
          name: "--redirect-dir",
          description:
            "Enable redirects with the safe directory allowlist plus this extra",
          args: { name: "rel" },
          isRepeatable: true,
        },
      ],
    },
    {
      name: "completions",
      description: "Generate shell completion scripts",
      args: {
        name: "shell",
        suggestions: ["bash", "elvish", "fish", "powershell", "zsh"],
      },
    },
    {
      name: "dashboard",
      description: "Open the Agent Dashboard view at startup",
    },
    {
      name: "doctor",
      description:
        "Check terminal, clipboard, color, and input support without starting Grok",
      options: [json("Print the diagnostic report as JSON")],
      subcommands: [
        {
          name: "fix",
          description: "Apply an automatic fix",
          args: {
            name: "id",
            description: "Named fix to apply; omit it to list available fixes",
            isOptional: true,
          },
          options: [yes("Apply the displayed changes without confirmation")],
        },
      ],
    },
    {
      name: ["du", "disk-usage"],
      description: "Show what the grok home (~/.grok) uses on disk",
      options: [
        json(),
        {
          name: "--clean",
          description:
            "Ask the Grove daemon to purge redirect contents and orphan jails",
        },
        {
          name: "--clean-orphaned",
          description:
            "Ask the Grove daemon to delete only ownership-proven orphan redirect jails",
        },
        yes("Confirm an irreversible redirect cleanup"),
      ],
    },
    {
      name: "export",
      description: "Export a session transcript as Markdown",
      args: [
        { name: "session id" },
        {
          name: "output",
          description: "Output file path, which must not exist yet",
          template: "filepaths",
          isOptional: true,
        },
      ],
      options: [
        {
          name: ["-c", "--clipboard"],
          description: "Copy to clipboard instead of writing to stdout",
        },
      ],
    },
    {
      name: "inspect",
      description: "Show the configuration Grok discovers for this directory",
      options: [json()],
    },
    {
      name: "leader",
      description: "Manage running leader processes",
      subcommands: [
        {
          name: "list",
          description: "List running leader processes",
          options: [json()],
        },
        {
          name: "info",
          description: "Show details for a leader process",
          options: [leaderPid, json()],
        },
        { name: "kill", description: "Stop all running leader processes" },
        cursorWorker("In-leader Cursor worker door"),
      ],
    },
    {
      name: "login",
      description: "Sign in to Grok",
      options: [
        {
          name: "--oauth",
          description:
            "Force browser (loopback) login instead of device-code authentication",
        },
        {
          name: ["--device-auth", "--device-code"],
          description:
            "Use device-code authentication for headless or remote machines",
        },
      ],
    },
    { name: "logout", description: "Sign out and clear cached credentials" },
    {
      name: "mcp",
      description: "Manage MCP server configurations",
      subcommands: [
        {
          name: "list",
          description: "List configured MCP servers",
          options: [json()],
        },
        {
          name: "add",
          description:
            "Add or update an MCP server (stdio: <name> -- <command> [args...]; remote: <name> <url>)",
          args: [
            { name: "name", description: "Server name" },
            {
              name: "command or url",
              description:
                "Command to launch (stdio) or URL to connect to (http, sse)",
              isOptional: true,
              isCommand: true,
            },
          ],
          options: [
            {
              name: ["-t", "--transport"],
              description:
                "Transport type (default: stdio, or http for an http(s):// URL)",
              args: {
                name: "transport",
                suggestions: [
                  {
                    name: "stdio",
                    description: "Launch a local process over stdin/stdout",
                  },
                  {
                    name: "http",
                    description: "Remote server over streamable HTTP",
                  },
                  {
                    name: "sse",
                    description: "Remote server over Server-Sent Events",
                  },
                ],
              },
            },
            {
              name: ["-s", "--scope"],
              description: "Config to write to",
              args: {
                name: "scope",
                suggestions: [
                  { name: "user", description: "~/.grok/config.toml" },
                  { name: "project", description: "./.grok/config.toml" },
                ],
                default: "user",
              },
            },
            {
              name: ["-e", "--env"],
              description: "Environment variable for the server process",
              args: { name: "KEY=value" },
              isRepeatable: true,
            },
            {
              name: ["-H", "--header"],
              description: "HTTP header for remote servers",
              args: { name: "Name: value" },
              isRepeatable: true,
            },
          ],
        },
        {
          name: "remove",
          description: "Remove an MCP server",
          args: { name: "name" },
          options: [
            {
              name: ["-s", "--scope"],
              description:
                "Config to remove from (all scopes are searched when omitted)",
              args: { name: "scope", suggestions: ["user", "project"] },
            },
          ],
        },
        {
          name: "enable",
          description: "Enable an MCP server",
          args: { name: "name" },
        },
        {
          name: "disable",
          description: "Disable an MCP server",
          args: { name: "name" },
        },
        {
          name: "list-tools",
          description:
            "List the tools of an MCP server and their argument names",
          args: { name: "name" },
        },
        {
          name: "login",
          description: "Sign in to an MCP server in the browser",
          args: { name: "name" },
        },
        {
          name: "doctor",
          description: "Diagnose MCP server configuration and connectivity",
          args: { name: "name", isOptional: true },
          options: [json()],
        },
      ],
    },
    {
      name: "memory",
      description: "Manage cross-session memory",
      subcommands: [
        {
          name: "clear",
          description: "Clear memory files (workspace by default)",
          options: [
            {
              name: "--workspace",
              description: "Clear workspace-scoped memory",
              exclusiveOn: ["--global", "--all"],
            },
            {
              name: "--global",
              description: "Clear global memory",
              exclusiveOn: ["--workspace", "--all"],
            },
            {
              name: "--all",
              description: "Clear both workspace and global memory",
              exclusiveOn: ["--workspace", "--global"],
            },
            { name: ["-y", "--yes"], description: "Skip confirmation prompt" },
          ],
        },
      ],
    },
    { name: "models", description: "List available models and exit" },
    {
      name: "plugin",
      description: "Manage plugins and marketplace sources",
      subcommands: [
        {
          name: "list",
          description: "List installed plugins",
          options: [
            json(),
            {
              name: "--available",
              description: "Include available plugins from marketplace sources",
              dependsOn: ["--json"],
            },
          ],
        },
        {
          name: "install",
          description: "Install a plugin from a git URL or local path",
          args: {
            name: "source",
            description:
              "Git URL, GitHub shorthand (user/repo) or local path; supports @ref and #subdir",
            template: "folders",
          },
          options: [
            {
              name: "--trust",
              description:
                "Trust the plugin immediately (skip confirmation prompt)",
            },
          ],
        },
        {
          name: ["uninstall", "rm", "remove"],
          description: "Uninstall an installed plugin by name",
          args: { name: "name" },
          options: [
            {
              name: "--confirm",
              description: "Skip confirmation for multi-plugin repos",
            },
            {
              name: "--keep-data",
              description: "Preserve the plugin's persistent data directory",
            },
          ],
        },
        {
          name: "update",
          description: "Update installed plugins (all when no name is given)",
          args: { name: "name", isOptional: true },
        },
        {
          name: "enable",
          description: "Enable a disabled plugin",
          args: { name: "name" },
        },
        {
          name: "disable",
          description: "Disable a plugin without uninstalling it",
          args: { name: "name" },
        },
        {
          name: "details",
          description: "Show a plugin's component inventory",
          args: { name: "name" },
        },
        {
          name: "validate",
          description: "Validate a plugin manifest",
          args: { name: "path", template: "folders", isOptional: true },
        },
        {
          name: "tag",
          description:
            "Create a release git tag from the plugin's manifest version",
          args: { name: "path", template: "folders", isOptional: true },
          options: [
            {
              name: "--push",
              description: "Push the tag to the remote after creating it",
            },
            {
              name: ["-f", "--force"],
              description:
                "Create the tag even if the working tree is dirty or the tag exists",
            },
            dryRun("Print what would be tagged without creating the tag"),
          ],
        },
        {
          name: "marketplace",
          description: "Manage marketplace sources",
          subcommands: [
            {
              name: "list",
              description:
                "List configured marketplace sources and their plugins",
              options: [
                json(),
                {
                  name: "--format",
                  description: "Output format",
                  args: { name: "format", suggestions: ["text", "json"] },
                },
              ],
            },
            {
              name: "add",
              description:
                "Add a marketplace source (git URL, GitHub shorthand, or local path)",
              args: { name: "url", template: "folders" },
              options: [
                {
                  name: "--force",
                  description:
                    "Add the source without reading it (e.g. for hosts only reachable on VPN)",
                },
                {
                  name: "--git-ref",
                  description: "Branch, tag, or commit to index",
                  args: { name: "ref" },
                },
              ],
            },
            {
              name: "remove",
              description:
                "Remove a marketplace source and uninstall its plugins",
              args: { name: "source" },
            },
            {
              name: "update",
              description:
                "Refresh marketplace sources (all when none is given) and sync git caches",
              args: { name: "source", isOptional: true },
            },
          ],
        },
      ],
    },
    {
      name: "sessions",
      description: "List, search, or restore sessions",
      subcommands: [
        {
          name: "list",
          description: "List recent sessions",
          options: [
            {
              name: ["-n", "--limit"],
              description: "Maximum number of sessions to show",
              args: { name: "limit", default: "20" },
            },
            {
              name: "--all",
              description:
                "Include sessions from every folder and repository, not only this one's",
            },
          ],
        },
        {
          name: "search",
          description:
            "Search sessions by keyword (summaries and first prompts)",
          args: { name: "query" },
          options: [
            {
              name: ["-n", "--limit"],
              description: "Maximum number of sessions to show",
              args: { name: "limit", default: "20" },
            },
          ],
        },
        {
          name: "delete",
          description: "Permanently delete a session from history",
          args: { name: "id" },
        },
      ],
    },
    {
      name: "setup",
      description: "Fetch and install managed configuration",
      options: [
        json(
          "Print the fetched configuration as JSON instead of installing it"
        ),
      ],
    },
    {
      name: "trace",
      description: "Export or upload session trace data",
      args: { name: "session id" },
      options: [
        {
          name: "--local",
          description: "Save locally only, skip remote upload",
        },
        {
          name: ["-o", "--output"],
          description: "Output path, which must not exist yet",
          args: { name: "output", template: "filepaths" },
        },
        json(),
      ],
    },
    {
      name: "update",
      description: "Check for updates or install a specific version",
      options: [
        {
          name: "--check",
          description: "Check for updates without installing",
        },
        json("Emit machine-readable JSON output (for --check)"),
        {
          name: "--force-reinstall",
          description:
            "Force re-download and install even if already up to date",
        },
        {
          name: "--version",
          description: "Install a specific version",
          args: { name: "version" },
        },
        {
          name: "--alpha",
          description: "Switch to the alpha release channel",
          exclusiveOn: ["--stable"],
        },
        {
          name: "--stable",
          description: "Switch to the stable release channel",
          exclusiveOn: ["--alpha"],
        },
      ],
    },
    {
      name: "usage",
      description:
        "Print your plan's usage limit, or a session's persisted token and cost usage",
      args: [
        {
          name: "session id",
          description: "Omit for your plan's usage limit",
          isOptional: true,
        },
        {
          name: "turn",
          description: "Omit for session totals and every recorded turn",
          isOptional: true,
        },
      ],
      options: [json("Print the plan's usage limit as JSON")],
    },
    {
      name: ["version", "v"],
      description: "Print version information",
      options: [json()],
    },
    cursorWorker("Run this machine as a Cursor private worker"),
    {
      name: "worktree",
      description: "Manage git worktrees",
      subcommands: [
        {
          name: "create",
          description:
            "Create a worktree the way `grok -w` does, without starting a session",
          args: { name: "name", isOptional: true },
          options: [
            {
              name: "--ref",
              description:
                "Branch, tag, or commit to base the worktree on (default: HEAD plus uncommitted changes)",
              args: { name: "ref" },
            },
          ],
        },
        {
          name: ["list", "ls"],
          description:
            "List the registry's worktrees, unfinished copies and Grove clones",
          options: [
            {
              name: "--repo",
              description: "Filter registry worktrees by repository",
              args: { name: "repo" },
            },
            {
              name: "--type",
              description: "Only list worktrees of this type",
              args: {
                name: "type",
                suggestions: [{ name: "clone", description: "Grove clones" }],
              },
            },
            json(),
            { name: "--all", description: "List all worktrees" },
          ],
        },
        {
          name: "show",
          description: "Show details for a specific worktree",
          args: worktreeId,
        },
        {
          name: "rm",
          description:
            "Remove worktrees, or Grove clones through the daemon that owns them",
          args: { name: "ids", isVariadic: true },
          options: [
            {
              name: ["-f", "--force"],
              description:
                "Remove a worktree even when it is in use or has unsaved work",
            },
            dryRun("Preview the removal"),
            {
              name: "--keep-store",
              description:
                "For a Grove clone: unmount and forget it, but leave its store on disk",
            },
          ],
        },
        {
          name: "gc",
          description:
            "Remove expired worktrees, keeping any whose work would not survive",
          options: [
            dryRun("Report what would be removed without removing it"),
            {
              name: "--max-age",
              description:
                "Expire worktrees idle longer than this (without it, nothing expires)",
              args: { name: "max age", suggestions: ["7d"] },
            },
            {
              name: ["-f", "--force"],
              description:
                "Skip the live-process, open-session and protected-path guards",
            },
          ],
        },
        {
          name: "detach",
          description:
            "Convert a Grove-projected worktree into a plain git worktree",
          args: worktreeId,
          options: [
            {
              name: "--allow-copy",
              description:
                "Permit a copy when dest and backing are on different devices",
            },
          ],
        },
        {
          name: "salvage",
          description:
            "Recover a Grove worktree's hydrated and dirty files when its source repo is gone",
          args: worktreeId,
          options: [
            {
              name: "--out",
              description: "Directory to write the salvaged plain repo into",
              args: { name: "out", template: "folders" },
              isRequired: true,
            },
          ],
        },
        {
          name: "clean-artifacts",
          description:
            "Purge escape-dir artifact contents (`git clean` does not)",
          args: worktreeId,
          options: [
            dryRun("List jail children and exit without deleting"),
            yes("Required to actually delete (irreversible)"),
          ],
        },
        {
          name: "db",
          description: "Database maintenance",
          subcommands: [
            {
              name: "rebuild",
              description: "Rebuild DB from filesystem scan",
            },
            { name: "stats", description: "Show DB statistics" },
            { name: "path", description: "Print DB file path" },
          ],
        },
        {
          name: "redirect",
          description: "Inspect and repair artifact-directory redirections",
          subcommands: [
            {
              name: "list",
              description: "Print the mount's effective redirect entries",
              args: mount,
              options: [json("Print the six-column projection as JSON")],
            },
            {
              name: "add",
              description: "Declare a user redirect and apply it",
              args: [
                mount,
                repoPath,
                {
                  name: "kind",
                  description: "Redirect type",
                  suggestions: ["bind", "symlink"],
                },
              ],
              options: [
                { name: "--force", description: "Replace Grove-owned residue" },
                {
                  name: "--strict",
                  description: "Refuse a populated plain directory",
                },
              ],
            },
            {
              name: "del",
              description:
                "Remove a user redirect or exclude an automatic redirect",
              args: [mount, repoPath],
            },
            {
              name: "fixup",
              description:
                "Apply the mount's redirect policy and reopen a closed redirect gate",
              args: mount,
              options: [
                { name: "--force", description: "Replace Grove-owned residue" },
                {
                  name: "--strict",
                  description: "Refuse a populated plain directory",
                },
                {
                  name: "--only-repo-source",
                  description:
                    "Apply only entries declared by `.grove-redirections`",
                },
              ],
            },
            {
              name: "unmount",
              description:
                "Take down one redirect object, or every redirect object on the mount",
              args: [mount, { ...repoPath, isOptional: true }],
            },
          ],
        },
      ],
    },
    {
      name: "wrap",
      description:
        "Run any command inside a local PTY that forwards its clipboard (OSC 52) to yours",
      args: { name: "command", isCommand: true },
    },
  ],
  options: [
    {
      name: "--add-dir",
      description:
        "Also work in this folder, in addition to the working directory",
      args: { name: "dir", template: "folders" },
      isRepeatable: true,
    },
    {
      name: "--agent",
      description: "Agent name or definition file path",
      args: { name: "name", template: "filepaths" },
    },
    {
      name: "--agents",
      description: "Inline subagent definitions as JSON",
      args: { name: "json" },
    },
    {
      name: "--allow",
      description:
        "Permission allow rule, e.g. 'Bash(git *)' or 'Read(src/**)'",
      args: { name: "rule" },
      isRepeatable: true,
    },
    alwaysApprove,
    {
      name: ["-c", "--continue"],
      description: "Continue the most recent session for the current directory",
    },
    {
      name: "--cwd",
      description: "Working directory",
      args: { name: "path", template: "folders" },
    },
    {
      name: "--debug",
      description: "Enable debug logging",
      isPersistent: true,
    },
    {
      name: "--debug-file",
      description: "Write debug logs to FILE",
      args: { name: "file", template: "filepaths" },
      isPersistent: true,
    },
    {
      name: "--deny",
      description:
        "Permission deny rule, e.g. 'Bash(rm -rf *)'; deny wins over allow",
      args: { name: "rule" },
      isRepeatable: true,
    },
    {
      name: "--disable-web-search",
      description: "Disable web search and web fetch tools",
    },
    {
      name: "--disallowed-tools",
      description: "Built-in tools to remove (comma-separated)",
      args: { name: "tools" },
      isRepeatable: true,
    },
    {
      name: "--fork-session",
      description:
        "When resuming, create a new session ID instead of reusing it",
    },
    {
      name: "--fullscreen",
      description: "Open in the standard fullscreen TUI for this session",
      exclusiveOn: ["--minimal"],
    },
    {
      name: "--include-partial-messages",
      description:
        "Emit incremental text and thinking deltas (streaming-messages-json, stream-json)",
    },
    {
      name: "--json-schema",
      description:
        "JSON Schema for structured output (implies --output-format json)",
      args: { name: "schema" },
    },
    {
      name: "--leader-socket",
      description:
        "Use a custom leader socket path instead of ~/.grok/leader.sock",
      args: { name: "path", template: "filepaths" },
      isPersistent: true,
    },
    ...leaderMode,
    {
      name: ["-m", "--model"],
      description: "Model ID to use (see `grok models`)",
      args: { name: "model" },
    },
    {
      name: "--max-turns",
      description: "Maximum number of agent turns",
      args: { name: "n" },
    },
    {
      name: "--memory-flush",
      description: "Wait for memory capture before a headless run exits",
    },
    {
      name: "--minimal",
      description: "Experimental: scrollback-native rendering",
      exclusiveOn: ["--fullscreen"],
    },
    {
      name: "--no-alt-screen",
      description: "Run inline instead of using the terminal alternate screen",
    },
    {
      name: "--no-auto-update",
      description: "Disable update checks for this session",
    },
    {
      name: "--no-memory",
      description: "Disable cross-session memory for this process",
    },
    { name: "--no-plan", description: "Disable plan mode" },
    { name: "--no-subagents", description: "Disable subagent spawning" },
    {
      name: "--no-wait-for-background",
      description:
        "Exit a headless run as soon as the first turn ends, without waiting for background work",
      exclusiveOn: ["--background-wait-timeout"],
    },
    {
      name: "--background-wait-timeout",
      description:
        "Max seconds a headless run waits for background work after the latest turn (default 600)",
      args: { name: "secs" },
      exclusiveOn: ["--no-wait-for-background", "--background-shell-timeout"],
    },
    {
      name: "--background-shell-timeout",
      description:
        "Max seconds background shells may run after the latest turn (headless, daemon sessions)",
      args: { name: "secs" },
      exclusiveOn: ["--background-wait-timeout"],
    },
    {
      name: "--oauth",
      description:
        "Force browser (loopback) login when the welcome screen authenticates",
    },
    {
      name: "--output-format",
      description: "Output format for headless mode",
      args: {
        name: "format",
        suggestions: [
          { name: "plain", description: "Plain text (alias: text)" },
          { name: "json", description: "One JSON object" },
          {
            name: "streaming-json",
            description: "NDJSON: one ACP session update per line",
          },
          {
            name: "streaming-messages-json",
            description: "NDJSON in the Anthropic Messages API wire format",
          },
          {
            name: "stream-json",
            description:
              "NDJSON events: system, user, assistant, thinking, tool_call, retry and result",
          },
        ],
        default: "plain",
      },
    },
    {
      name: ["-p", "--single"],
      description:
        "Single-turn prompt; prints the response to stdout and exits (reads stdin when empty)",
      args: { name: "prompt", isOptional: true },
      isRepeatable: true,
    },
    {
      name: "--permission-mode",
      description: "Permission mode",
      args: {
        name: "mode",
        suggestions: [
          "default",
          "acceptEdits",
          "auto",
          "dontAsk",
          "bypassPermissions",
          "plan",
        ],
      },
    },
    {
      name: "--prompt-file",
      description: "Single-turn prompt from a file",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--prompt-json",
      description: "Single-turn prompt as JSON content blocks",
      args: { name: "json" },
    },
    {
      name: ["-r", "--resume"],
      description:
        "Resume a session by ID or title (-N for the Nth most recent), or the most recent one",
      args: { name: "session id or title", isOptional: true },
    },
    reasoningEffort,
    {
      name: "--restore-code",
      description:
        "Restore the original session's repository snapshot when resuming",
    },
    {
      name: "--rules",
      description: "Extra rules to append to the system prompt",
      args: { name: "rules" },
    },
    {
      name: ["-s", "--session-id"],
      description: "Use a specific session UUID for a new conversation",
      args: { name: "uuid" },
    },
    {
      name: "--sandbox",
      description:
        "Sandbox profile for filesystem and network access (built-in or custom)",
      args: {
        name: "profile",
        suggestions: [
          "off",
          "workspace",
          "devbox",
          "read-only",
          "strict",
          "minimal",
          "enabled",
          "disabled",
        ],
      },
    },
    {
      name: "--system-prompt",
      description:
        "Override the system prompt with a file's text, or with the value itself",
      args: { name: "prompt or path", template: "filepaths" },
    },
    {
      name: "--system-prompt-file",
      description: "Override the system prompt with the text of a file",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--system-prompt-override",
      description: "Override the system prompt (never read as a file)",
      args: { name: "prompt" },
    },
    {
      name: "--tools",
      description: "Built-in tools to allow (comma-separated)",
      args: { name: "tools" },
      isRepeatable: true,
    },
    {
      name: "--trust",
      description:
        "Trust this folder and persist the decision to the trust store",
    },
    { name: ["-v", "--version"], description: "Print version" },
    { name: "--verbatim", description: "Send the prompt exactly as given" },
    {
      name: ["-w", "--worktree"],
      description: "Start the session in a new git worktree, optionally named",
      args: { name: "name", isOptional: true },
      requiresSeparator: true,
    },
    {
      name: ["--worktree-ref", "--ref"],
      description: "Branch, tag, or commit to base the worktree on",
      args: { name: "ref" },
      dependsOn: ["-w", "--worktree"],
    },
    {
      name: "--plugin-dir",
      description: "Load a plugin from this directory for this process only",
      args: { name: "dir", template: "folders" },
      isRepeatable: true,
      hidden: true,
    },
    {
      name: "--experimental-memory",
      description:
        "Legacy compatibility flag for enabling cross-session memory",
      deprecated: true,
    },
    claudeAlias("--allowedTools", "rule"),
    claudeAlias("--allowed-tools", "rule"),
    claudeAlias("--disallowedTools", "rule"),
    claudeAlias("--append-system-prompt", "text"),
    claudeAlias("--dangerously-skip-permissions"),
    claudeAlias("--print"),
    {
      name: ["-h", "--help"],
      description: "Print help (see more with 'grok help')",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
