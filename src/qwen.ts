// Qwen Code v0.29.4 (npm "latest" of @qwen-code/qwen-code, 2026-12-04). Source: `qwen <cmd> --help` walked
// recursively on the v0.29.4 npm package (137 command paths); hidden root flags from the bundled yargs
// definitions (packages/cli/src/config/config.ts) at v0.29.4.
// Not listed: hidden plumbing commands qwen spawns itself (channel daemon-worker, channel managed-*,
// agents session-send-mcp, managed-runtime-*) and the removed `auth` legacy subcommands, which only
// print a removal notice.
// No --model list: models come from the user's configured providers.

const sessions: Fig.Generator = {
  script: ["qwen", "sessions", "list", "--json", "--limit", "50"],
  postProcess: (output) =>
    output.split("\n").flatMap((line) => {
      try {
        const session = JSON.parse(line);
        return [
          {
            name: session.sessionId,
            description: session.customTitle || session.prompt,
          },
        ];
      } catch (error) {
        return [];
      }
    }),
};

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show help",
  isPersistent: true,
};

const version: Fig.Option = {
  name: ["-v", "--version"],
  description: "Show version number",
};

const deprecatedSetting = (setting: string) => ({
  description: `Use the "${setting}" setting in settings.json`,
});

const persistent = (options: Fig.Option[]): Fig.Option[] =>
  options.map((option) => ({ ...option, isPersistent: true }));

const globalOptions: Fig.Option[] = [
  {
    name: "--telemetry",
    description: "Enable telemetry",
    deprecated: deprecatedSetting("telemetry.enabled"),
  },
  {
    name: "--telemetry-target",
    description: "Set the telemetry target",
    deprecated: deprecatedSetting("telemetry.target"),
    args: { name: "target", suggestions: ["local", "gcp"] },
  },
  {
    name: "--telemetry-otlp-endpoint",
    description: "Set the OTLP endpoint for telemetry",
    deprecated: deprecatedSetting("telemetry.otlpEndpoint"),
    args: { name: "url" },
  },
  {
    name: "--telemetry-otlp-protocol",
    description: "Set the OTLP protocol for telemetry",
    deprecated: deprecatedSetting("telemetry.otlpProtocol"),
    args: { name: "protocol", suggestions: ["grpc", "http"] },
  },
  {
    name: "--telemetry-log-prompts",
    description: "Enable or disable logging of user prompts for telemetry",
    deprecated: deprecatedSetting("telemetry.logPrompts"),
  },
  {
    name: "--telemetry-outfile",
    description: "Redirect all telemetry output to the specified file",
    deprecated: deprecatedSetting("telemetry.outfile"),
    args: { name: "file", template: "filepaths" },
  },
  { name: ["-d", "--debug"], description: "Run in debug mode" },
  {
    name: "--bare",
    description:
      "Minimal mode: skip implicit startup auto-discovery and only honor explicit CLI inputs",
  },
  {
    name: "--safe-mode",
    description:
      "Disable all customizations (context files, hooks, extensions, skills, MCP servers)",
  },
  {
    name: "--proxy",
    description: "Proxy for Qwen Code, like schema://user:password@host:port",
    deprecated: deprecatedSetting("proxy"),
    args: { name: "url" },
  },
  {
    name: "--insecure",
    description:
      "Skip TLS certificate verification for API connections (same as QWEN_TLS_INSECURE=1)",
  },
  {
    name: "--chat-recording",
    description:
      "Enable chat recording to disk; without it --continue/--resume will not work",
  },
];

// `qwen mcp` and `qwen memory` run a strict fast-path parser that rejects the global flags
const withGlobalOptions = (command: Fig.Subcommand): Fig.Subcommand => ({
  ...command,
  options: [...persistent(globalOptions), ...(command.options ?? [])],
});

const list = (name: string): Fig.Arg => ({
  name,
  description: "Comma-separated or repeated",
});

const repeatable = (name: string, description: string, arg: string) => ({
  name,
  description,
  isRepeatable: true,
  args: list(arg),
});

const toggle = (
  name: string,
  description: string,
  off: string
): Fig.Option[] => [
  { name: `--${name}`, description },
  { name: `--no-${name}`, description: off },
];

const flag = (name: string, description: string): Fig.Option => ({
  name,
  description,
});

const value = (
  name: string,
  description: string,
  arg: string,
  extra: Partial<Fig.Option> = {}
): Fig.Option => ({ name, description, args: { name: arg }, ...extra });

const path = (
  name: string,
  description: string,
  required = false,
  template: Fig.Template = "filepaths"
): Fig.Option => ({
  name,
  description,
  ...(required && { isRequired: true }),
  args: { name: "path", template },
});

const json = (description = "Output as JSON"): Fig.Option =>
  flag("--json", description);

const daemonPort = value(
  "--port",
  "Daemon port; required when more than one is registered",
  "port"
);

const daemonClient = (url: string, token: string): Fig.Option[] => [
  value("--daemon-url", url, "url"),
  value("--token", token, "token"),
  value("--timeout", "Request timeout in milliseconds", "ms"),
];

const approvalModes: Fig.Suggestion[] = [
  {
    name: "plan",
    description: "Analyze only, do not modify files or run commands",
  },
  {
    name: "default",
    description: "Require approval for file edits or shell commands",
  },
  { name: "auto-edit", description: "Automatically approve file edits" },
  {
    name: "auto",
    description: "LLM classifier auto-approves safe actions, blocks risky ones",
  },
  { name: "yolo", description: "Automatically approve all tools" },
];

const sandbox: Fig.Option = {
  name: ["-s", "--sandbox"],
  description:
    "Run in a sandbox. Use --sandbox -p <prompt> for automatic selection",
  args: {
    name: "backend",
    isOptional: true,
    suggestions: ["true", "false", "docker", "podman", "sandbox-exec"],
  },
};

const sandboxImage: Fig.Option = {
  name: "--sandbox-image",
  description: "Sandbox image URI",
  deprecated: deprecatedSetting("tools.sandboxImage"),
  args: { name: "uri" },
};

// autofix-pr

const pr: Fig.Arg = { name: "pr", description: "PR number" };

const task = value(
  "--task",
  "The scheduled task that woke the round; refused unless it still drives the watch",
  "id"
);

const autofixPr: Fig.Subcommand = {
  name: "autofix-pr",
  description: "Internal helpers used by the /autofix-pr skill",
  subcommands: [
    {
      name: "prepare",
      description:
        "Check that a PR can be watched and pushed to, then create its worktree and state file",
      args: pr,
      options: [
        value("--repo", "The PR repository as <owner>/<repo>", "owner/repo", {
          isRequired: true,
        }),
        value(
          "--host",
          "GitHub host (default: GH_HOST, else github.com)",
          "host"
        ),
        flag(
          "--take-over",
          "Move a watch of this PR that another session owns to this session"
        ),
        flag(
          "--in-place",
          "Fix in the user's own checkout of the PR head branch (attended, foreground)"
        ),
        flag(
          "--watch",
          "With --in-place: record that the start consented to scheduled rounds"
        ),
      ],
    },
    {
      name: "snapshot",
      description:
        "Read a PR and print what changed since the last check, plus the next action",
      args: pr,
      options: [
        value("--repo", "The PR repository as <owner>/<repo>", "owner/repo"),
        value(
          "--host",
          "GitHub host (default: GH_HOST, else github.com)",
          "host"
        ),
        flag(
          "--gate",
          "Probe mode for a scheduled task gate: print only new transitions"
        ),
        value(
          "--session",
          "With --gate: the session whose scheduled task runs the gate",
          "id"
        ),
        value("--task", "The scheduled task's id (schedule's task)", "id"),
      ],
    },
    {
      name: "ci-log",
      description:
        "Save the tail of a GitHub Actions run's failed job logs to a file and print its path",
      args: [pr, { name: "run-id", description: "Workflow run id" }],
      options: [
        value("--lines", "Lines to keep from the end of each failed job", "n"),
        task,
      ],
    },
    {
      name: "push",
      description:
        "Push the worktree's commits to the PR branch: fast-forward only, never to the default branch",
      args: pr,
      options: [
        task,
        value(
          "--snapshot-round",
          "Round id from the initiating snapshot",
          "id"
        ),
      ],
    },
    {
      name: "sync",
      description:
        "Adopt a PR head pushed by someone else: fast-forward the worktree to it",
      args: pr,
      options: [
        flag(
          "--discard",
          "Return the worktree to the PR head, dropping unpushed and uncommitted work"
        ),
        task,
      ],
    },
    {
      name: "reply",
      description: "Post a round's replies from a plan file",
      args: [
        pr,
        {
          name: "plan",
          description: "Reply plan (JSON)",
          template: "filepaths",
        },
      ],
      options: [
        ...toggle(
          "post",
          "Post the replies and the summary",
          "Only record what was handled"
        ),
        ...toggle(
          "resolve",
          "Resolve review threads marked fixed in the plan",
          "Leave review threads open"
        ),
        task,
      ],
    },
    {
      name: "rerun",
      description: "Re-run a run's failed jobs once per check and head",
      args: [pr, { name: "run-id", description: "Actions run id" }],
      options: [task],
    },
    {
      name: "schedule",
      description:
        "Record a watch's scheduled task and print its cron, gate and prompt",
      args: pr,
      options: [
        {
          name: "--every",
          description: "Minutes between checks (default 2)",
          args: {
            name: "minutes",
            suggestions: ["1", "2", "5", "10", "15", "30", "60"],
          },
        },
        ...toggle(
          "reply",
          "Rounds post their replies",
          "Rounds record what they handled without posting"
        ),
        ...toggle(
          "resolve",
          "Rounds resolve review threads they fixed",
          "Leave review threads open"
        ),
        flag(
          "--instructions",
          "Take the user's instructions for every round from .qwen/tmp"
        ),
        flag(
          "--again",
          "Schedule the recorded task again under a new id (after a take-over)"
        ),
      ],
    },
    {
      name: "fix-start",
      description: "Open the attempt of a background fix agent",
      args: pr,
      options: [
        value("--attempt", "The id the session opened the attempt with", "id", {
          isRequired: true,
        }),
      ],
    },
    {
      name: "fix-end",
      description: "Claim a background fix's attempt once its agent ended",
      args: pr,
      options: [
        value("--attempt", "The id the session opened the attempt with", "id", {
          isRequired: true,
        }),
        task,
        flag("--abandon", "End an attempt no round claims"),
      ],
    },
    {
      name: "status",
      description: "List this clone's watches and what needs a human",
      args: { ...pr, description: "Only this PR", isOptional: true },
      options: toggle(
        "work",
        "Say what each worktree holds that the PR does not",
        "Skip the git scan, for a quick ownership check"
      ),
    },
    {
      name: "cleanup",
      description: "End a watch: remove its worktree, branch and state file",
      args: pr,
      options: [
        flag(
          "--force",
          "Remove even with unpushed work or when another session owns the watch"
        ),
        flag(
          "--take-over",
          "Take the watch from the session that owns it first"
        ),
      ],
    },
  ],
};

// batch

const taskId: Fig.Arg = { name: "task-id", description: "Task id" };

const batch: Fig.Subcommand = {
  name: "batch",
  description: "Run many independent requests through the DashScope Batch API",
  subcommands: [
    {
      name: "run",
      description:
        "Run an agent-prepared batch plan: assemble requests, submit, record the task",
      args: { name: "plan", description: "Plan JSON", template: "filepaths" },
      options: [
        flag(
          "--dry-run",
          "Assemble and show items, settings and the estimate without uploading"
        ),
        value(
          "--expect",
          "Submit only if the batch still matches this --dry-run snapshot digest",
          "digest"
        ),
      ],
    },
    {
      name: "collect",
      description:
        "Collect a workflow task: reconcile, download, validate, and deliver results",
      args: taskId,
      options: [
        flag("--wait", "Poll until the batch settles, then collect"),
        value(
          "--timeout",
          "Seconds to wait with --wait before giving up",
          "seconds"
        ),
      ],
    },
    {
      name: "retry",
      description: "Resubmit only the failed items of a workflow task",
      args: taskId,
      options: [
        value(
          "--max-output-tokens",
          "Output limit for the new attempt",
          "tokens"
        ),
      ],
    },
    {
      name: "cancel",
      description: "Cancel a workflow task's active batch",
      args: taskId,
    },
    {
      name: "list",
      description: "List all recorded workflow tasks with their project",
    },
    {
      name: "check",
      description: "Verify credentials and the Batch route (no billed request)",
    },
    {
      name: "clean",
      description: "Delete a workflow task's local record (cancels nothing)",
      args: taskId,
      options: [
        flag(
          "--force",
          "Delete even if a batch may still be running or uncollected"
        ),
      ],
    },
  ],
};

// board

const id: Fig.Arg = { name: "id" };

const board: Fig.Subcommand = {
  name: "board",
  description: "Share work with other agents through a board",
  options: persistent([
    value("--board", "Board name", "name"),
    value("--as", "Declared actor name", "name"),
    json("Emit JSON"),
  ]),
  subcommands: [
    { name: "show", description: "Print the board once" },
    {
      name: "task",
      description: "Create a task",
      args: { name: "subject" },
      options: [value("--owner", "Task owner", "name")],
    },
    { name: "claim", description: "Take ownership of a task", args: id },
    {
      name: "done",
      description: "Complete a task you own",
      args: id,
      options: [value("--note", "Completion note", "text")],
    },
    {
      name: "ask",
      description: "Ask another actor a question",
      args: [{ name: "to" }, { name: "question" }],
      options: [
        value("--about", "What the question is about", "id"),
        flag("--wait", "Wait for the answer"),
        value("--timeout", "Seconds to wait (default 30)", "seconds"),
        value("--ttl", "Seconds the ask stays open (default 900)", "seconds"),
      ],
    },
    {
      name: "answer",
      description: "Answer an ask addressed to you",
      args: [id, { name: "answer" }],
    },
    {
      name: "decline",
      description: "Decline an ask addressed to you",
      args: [id, { name: "reason" }],
    },
    {
      name: "prune",
      description: "Remove settled items older than a cutoff",
      options: [
        value("--older-than", "Age cutoff in days (default 7)", "days"),
      ],
    },
  ],
};

// channel

const channelName: Fig.Arg = { name: "name", description: "Channel name" };

const channelCwd = path(
  "--cwd",
  "Workspace directory the channel runs in (defaults to the current directory)",
  false,
  "folders"
);

const channel: Fig.Subcommand = {
  name: "channel",
  description: "Manage messaging channels (Telegram, Discord, etc.)",
  subcommands: [
    {
      name: "start",
      description:
        "Start channels (all if no name given, or a single named channel)",
      args: { ...channelName, isOptional: true },
    },
    {
      name: "stop",
      description: "Stop the running channel service",
      options: daemonClient(
        "Stop channels managed by the daemon at this URL",
        "Daemon bearer token"
      ),
    },
    {
      name: "status",
      description: "Show channel service status",
      options: daemonClient(
        "Read channel state from the daemon at this URL",
        "Daemon bearer token"
      ),
    },
    {
      name: "reload",
      description:
        "Reload the daemon-managed channel worker so it re-reads settings.json",
      options: daemonClient(
        "Daemon base URL (default: $QWEN_DAEMON_URL or http://127.0.0.1:4170)",
        "Bearer token (default: $QWEN_SERVER_TOKEN or $QWEN_DAEMON_TOKEN)"
      ),
    },
    {
      name: "set",
      description: "Set the channel selection for a running qwen serve daemon",
      args: {
        name: "names",
        description: 'Channel names, or the single value "all"',
        isVariadic: true,
        suggestions: ["all"],
      },
      options: daemonClient(
        "Daemon base URL (default: $QWEN_DAEMON_URL or http://127.0.0.1:4170)",
        "Bearer token (default: $QWEN_SERVER_TOKEN or $QWEN_DAEMON_TOKEN)"
      ),
    },
    {
      name: "pairing",
      description: "Manage DM and group pairing requests",
      subcommands: [
        {
          name: "list",
          description: "List pending pairing requests for a channel",
          args: channelName,
          options: [channelCwd],
        },
        {
          name: "approve",
          description: "Approve a pending pairing request",
          args: [channelName, { name: "code", description: "Pairing code" }],
          options: [channelCwd],
        },
      ],
    },
    {
      name: "configure-weixin",
      description: "Configure WeChat channel (login via QR code)",
      args: {
        name: "action",
        isOptional: true,
        suggestions: [
          { name: "clear", description: "Remove stored credentials" },
        ],
      },
    },
  ],
};

// daemon

const daemon: Fig.Subcommand = {
  name: "daemon",
  description: "Inspect and control local qwen serve daemons",
  subcommands: [
    {
      name: "start",
      description: "Start a local qwen serve daemon in the background",
      options: [
        value(
          "--port",
          "TCP port (default 4170; 0 picks an ephemeral port)",
          "port"
        ),
        value("--hostname", "Interface to bind (default 127.0.0.1)", "host"),
        {
          ...path(
            "--workspace",
            "Workspace path; defaults to the current directory",
            false,
            "folders"
          ),
          isRepeatable: true,
        },
        path(
          "--conversations-dir",
          "Absolute Conversations working-directory root",
          false,
          "folders"
        ),
        ...toggle("web", "Serve the Web Shell (default)", "API-only daemon"),
        flag("--require-auth", "Require the bearer token even on loopback"),
        value(
          "--token",
          "Bearer token for the child; prefer QWEN_SERVER_TOKEN",
          "token"
        ),
        flag(
          "--save-token",
          "Persist the bearer token in a 0600 sidecar for daemon token"
        ),
        flag(
          "--wait",
          "Wait until the daemon runtime is serving before returning"
        ),
        json("Output a JSON summary"),
      ],
    },
    {
      name: "status",
      description: "List local qwen serve daemons and their health",
      options: [
        json("Output one JSON object per daemon"),
        flag("--prune", "Remove records whose process is gone"),
        flag(
          "--detail",
          "Fetch version, uptime, active sessions, and issue count"
        ),
      ],
    },
    {
      name: "logs",
      description: "Show or follow a local daemon log file",
      options: [
        daemonPort,
        { name: ["-f", "--follow"], description: "Keep printing new lines" },
        {
          name: ["-n", "--lines"],
          description: "Number of trailing lines to print first (default 50)",
          args: { name: "lines" },
        },
      ],
    },
    {
      name: "stop",
      description: "Stop a local qwen serve daemon",
      options: [
        daemonPort,
        flag("--all", "Stop every registered daemon"),
        flag("--force", "SIGKILL a daemon that does not exit after SIGTERM"),
      ],
    },
    {
      name: "restart",
      description:
        "Restart a local qwen serve daemon on its recorded port and workspaces",
      options: [
        daemonPort,
        value(
          "--token",
          "Bearer token for the restarted daemon; prefer QWEN_SERVER_TOKEN",
          "token"
        ),
        ...toggle(
          "web",
          "Serve the Web Shell (defaults to the recorded mode)",
          "API-only daemon"
        ),
        flag("--require-auth", "Require the bearer token even on loopback"),
        flag("--force", "Pass --force to daemon stop"),
      ],
    },
    {
      name: "token",
      description: "Show or remove a persisted daemon bearer token",
      options: [
        daemonPort,
        json("Output a JSON object"),
        flag("--remove", "Remove the persisted token"),
      ],
    },
    {
      name: "link",
      description:
        "Manage the grants that let other daemons start sub-sessions here",
      options: persistent([daemonPort]),
      subcommands: [
        {
          name: "grant",
          description:
            "Let another daemon start sub-sessions here; prints the secret once",
          args: {
            name: "label",
            description: "A name for the daemon this grant is for",
          },
          options: [
            {
              name: "--workspace",
              description:
                "A workspace path or id the grant reaches (default: every trusted workspace)",
              isRepeatable: true,
              args: { name: "path|id", template: "folders" },
            },
          ],
        },
        {
          name: "revoke",
          description: "Revoke a grant; its next request is refused",
          args: { name: "label", description: "The grant to revoke" },
        },
        { name: "list", description: "List the grants other daemons hold" },
      ],
    },
  ],
};

// extensions

const extensionScope = (description: string): Fig.Option => ({
  name: "--scope",
  description,
  args: { name: "scope", suggestions: ["user", "workspace"] },
});

const extensions: Fig.Subcommand = {
  name: "extensions",
  description: "Manage Qwen Code extensions",
  subcommands: [
    {
      name: "install",
      description:
        "Installs an extension from a git URL, local path or archive, archive URL, npm package, or claude marketplace",
      args: {
        name: "source",
        description: "URL, path, npm package or marketplace-url:plugin-name",
        template: ["filepaths", "folders"],
      },
      options: [
        value("--ref", "The git ref to install from", "ref"),
        flag("--auto-update", "Enable auto-update for this extension"),
        flag("--pre-release", "Enable pre-release versions for this extension"),
        value(
          "--registry",
          "Custom npm registry URL (only for npm extensions)",
          "url"
        ),
        flag(
          "--consent",
          "Acknowledge the security risks and skip the confirmation prompt"
        ),
        {
          name: "--scope",
          description: "The scope to install the extension in",
          args: {
            name: "scope",
            suggestions: ["user", "project", "workspace"],
          },
        },
      ],
    },
    {
      name: "uninstall",
      description: "Uninstalls an extension",
      args: { name: "name", description: "Extension name or source path" },
    },
    { name: "list", description: "Lists installed extensions" },
    {
      name: "update",
      description:
        "Updates all extensions or a named extension to the latest version",
      args: { name: "name", isOptional: true },
      options: [flag("--all", "Update all extensions")],
    },
    {
      name: "disable",
      description: "Disables an extension",
      args: { name: "name" },
      options: [
        extensionScope("The scope to disable the extension in (default user)"),
      ],
    },
    {
      name: "enable",
      description: "Enables an extension",
      args: { name: "name" },
      options: [
        extensionScope(
          "The scope to enable the extension in (default all scopes)"
        ),
      ],
    },
    {
      name: "link",
      description: "Links an extension from a local path",
      args: { name: "path", template: "folders" },
    },
    {
      name: "new",
      description: "Create a new extension from a boilerplate example",
      args: [
        { name: "path", template: "folders" },
        {
          name: "template",
          isOptional: true,
          suggestions: [
            "agent",
            "commands",
            "context",
            "mcp-server",
            "skills",
            "starter",
          ],
        },
      ],
    },
    {
      name: "settings",
      description: "Manage extension settings",
      subcommands: [
        {
          name: "set",
          description: "Set a specific setting for an extension",
          args: [
            { name: "name" },
            { name: "setting", description: "Setting name or env var" },
          ],
          options: [extensionScope("The scope to set the setting in")],
        },
        {
          name: "list",
          description: "List all settings for an extension",
          args: { name: "name" },
        },
      ],
    },
    {
      name: "sources",
      description: "Manage marketplace sources for discovering extensions",
      subcommands: [
        {
          name: "add",
          description: "Adds a marketplace source (Claude format)",
          args: {
            name: "source",
            description: "Owner/repo, a git or https URL, or a local path",
            template: "folders",
          },
        },
        {
          name: "remove",
          description: "Removes a marketplace source",
          args: { name: "name" },
        },
        { name: "list", description: "Lists configured marketplace sources" },
        {
          name: "update",
          description: "Re-fetches a marketplace source and its plugin listing",
          args: { name: "name" },
        },
      ],
    },
  ],
};

// mcp

const mcpScope: Fig.Option = {
  name: ["-s", "--scope"],
  description: "Configuration scope",
  args: { name: "scope", suggestions: ["user", "project"], default: "user" },
};

const mcp: Fig.Subcommand = {
  name: "mcp",
  description: "Manage MCP servers",
  subcommands: [
    {
      name: "add",
      description: "Add a server",
      args: [
        { name: "name", description: "Name of the server" },
        {
          name: "commandOrUrl",
          description: "Command (stdio) or URL (sse, http)",
        },
        { name: "args", isVariadic: true, isOptional: true },
      ],
      options: [
        mcpScope,
        {
          name: ["-t", "--transport"],
          description:
            "Transport type (auto-detected from URL if not specified)",
          args: { name: "transport", suggestions: ["stdio", "sse", "http"] },
        },
        {
          name: ["-e", "--env"],
          description: "Set environment variables (e.g. -e KEY=value)",
          isRepeatable: true,
          args: { name: "KEY=value" },
        },
        {
          name: ["-H", "--header"],
          description: "Set HTTP headers for SSE and HTTP transports",
          isRepeatable: true,
          args: { name: "header" },
        },
        value("--timeout", "Set connection timeout in milliseconds", "ms"),
        flag(
          "--trust",
          "Trust the server (bypass its tool call confirmations)"
        ),
        value("--description", "Set the description for the server", "text"),
        repeatable("--include-tools", "Tools to include", "tools"),
        repeatable("--exclude-tools", "Tools to exclude", "tools"),
        value("--oauth-client-id", "OAuth client ID", "id"),
        value("--oauth-client-secret", "OAuth client secret", "secret"),
        value(
          "--oauth-redirect-uri",
          "OAuth redirect URI (defaults to localhost)",
          "uri"
        ),
        value("--oauth-authorization-url", "OAuth authorization URL", "url"),
        value("--oauth-token-url", "OAuth token URL", "url"),
        repeatable("--oauth-scopes", "OAuth scopes", "scopes"),
      ],
    },
    {
      name: "remove",
      description: "Remove a server",
      args: { name: "name" },
      options: [mcpScope],
    },
    { name: "list", description: "List all configured MCP servers" },
    {
      name: "reconnect",
      description: "Reconnect to MCP servers",
      args: { name: "server-name", isOptional: true },
      options: [
        {
          name: ["-a", "--all"],
          description: "Reconnect all configured servers",
        },
      ],
    },
    {
      name: "approve",
      description: "Approve a pending MCP server",
      args: { name: "name", isOptional: true },
      options: [flag("--all", "Approve all gated servers in this workspace")],
    },
    {
      name: "reject",
      description: "Reject a pending MCP server",
      args: { name: "name", isOptional: true },
      options: [flag("--all", "Reject all gated servers in this workspace")],
    },
  ],
};

const memory: Fig.Subcommand = {
  name: "memory",
  description: "Preview and import external memories",
  subcommands: [
    {
      name: "import",
      description:
        "Preview Codex memory; explicitly confirm selected sections to consolidate",
      args: {
        name: "source",
        description: "External memory source",
        suggestions: ["codex"],
      },
      options: [
        path("--source", "Codex memories directory", false, "folders"),
        flag("--dry-run", "Offline preview; no model or memory writes"),
        json(),
        flag(
          "--apply",
          "Authorize model consolidation of an explicit selection"
        ),
        value("--selection", "JSON array of {id, scope: project|user}", "json"),
        value(
          "--idempotency-key",
          "Stable caller key for this selection",
          "key"
        ),
        flag("--retry", "Retry unfinished items of this submitted batch"),
      ],
    },
  ],
};

// review

const out = (description = "Write the JSON report here", required = false) =>
  path("--out", description, required);

const plan = (description = "Path to the plan report from Step 1") =>
  path("--plan", description, true);

const worktree = (description: string, required = true) =>
  path("--worktree", description, required, "folders");

const host = value(
  "--host",
  "The host the target lives on (an Aone host selects the a1 backend; default: detected, else GitHub)",
  "host"
);

const repo = (required = true) =>
  value(
    "--repo",
    "The repository, owner/repo",
    "owner/repo",
    required ? { isRequired: true } : {}
  );

const effort: Fig.Option = {
  name: "--effort",
  description:
    "The review effort (medium drops the adversarial and specialist agents)",
  args: { name: "effort", suggestions: ["low", "medium", "high"] },
};

const deadline = value(
  "--deadline",
  "The review's wall in minutes, or none (default: the topology's default)",
  "minutes",
  { args: { name: "minutes", suggestions: ["none"] } }
);

const maxChunkLines = value(
  "--max-chunk-lines",
  "Target size, in diff lines, of each review chunk (default 400)",
  "lines"
);

const timeout = (description: string) =>
  value("--timeout", description, "seconds");

const prNumber: Fig.Arg = { name: "pr_number", description: "PR number" };
const ownerRepo: Fig.Arg = {
  name: "owner_repo",
  description: 'GitHub "owner/repo"',
};

const review: Fig.Subcommand = {
  name: "review",
  description:
    "Run a review non-interactively (run), plus the internal helpers used by the /review skill",
  subcommands: [
    {
      name: "run",
      description: "Run a full /review non-interactively and print the verdict",
      args: {
        name: "target",
        description:
          "A PR number, a PR URL, or a file path; omit to review the working tree",
        isOptional: true,
        template: "filepaths",
      },
      options: [
        {
          ...effort,
          description:
            "The review effort (default: high for a PR, medium locally)",
        },
        flag(
          "--comment",
          "Authorise posting the review to GitHub (PR targets only)"
        ),
        flag(
          "--resume",
          "Continue an interrupted review of this PR (PR targets only)"
        ),
        json("Print the full result as JSON on stdout"),
        {
          name: "--fail-on",
          description: "Exit 3 when the review completes with this outcome",
          args: {
            name: "outcome",
            suggestions: ["none", "request-changes"],
            default: "none",
          },
        },
        value(
          "--timeout-minutes",
          "Terminate the review after this long without a verdict",
          "minutes"
        ),
        {
          name: "--approval-mode",
          description: "Approval mode for the child CLI",
          args: { name: "mode", suggestions: approvalModes, default: "yolo" },
        },
        flag("--quiet", "Suppress the child CLI progress stream on stderr"),
      ],
    },
    {
      name: "parse-args",
      description:
        "Parse the /review skill argument string and emit the verdict as JSON",
      args: {
        name: "raw",
        description: "The raw argument string",
        isOptional: true,
      },
      options: [
        flag("--stdin", "Read the raw argument string from stdin"),
        out("Also write the JSON verdict to this path"),
      ],
    },
    {
      name: "match-remote",
      description: "Print the git remote whose URL matches an owner/repo",
      options: [
        value("--owner", "The repository owner", "owner", { isRequired: true }),
        value("--repo", "The repository name", "repo", { isRequired: true }),
        value(
          "--host",
          "The PR's host (default: GH_HOST, else github.com)",
          "host"
        ),
        value(
          "--group-path",
          "The target's full group path (group/subgroup/project)",
          "path"
        ),
      ],
    },
    {
      name: "meta",
      description:
        "Print the review platform identity facts for this repository as JSON",
      args: { ...prNumber, isOptional: true },
      options: [repo(false), host],
    },
    {
      name: "issue-context",
      description:
        "Fetch a PR's closing issues and render them as one Markdown evidence file",
      args: prNumber,
      options: [
        repo(),
        host,
        {
          name: "--issue",
          description: "Also fetch this issue: 123 or owner/repo#123",
          isRepeatable: true,
          args: { name: "issue" },
        },
        out("Where to write the Markdown evidence file", true),
      ],
    },
    {
      name: "fetch-diff",
      description: "Write a PR's full unified diff to a file",
      args: prNumber,
      options: [repo(), host, out("Where to write the diff", true)],
    },
    {
      name: "comment-body",
      description: "Print one comment body",
      args: {
        name: "id",
        description: "Review, inline-comment, or issue-comment id",
      },
      options: [
        {
          name: "--kind",
          description: "Which collection the id belongs to",
          isRequired: true,
          args: { name: "kind", suggestions: ["review", "inline", "issue"] },
        },
        value("--pr", "The PR number (required with --kind review)", "number"),
        repo(),
        host,
        out("Write the body to this file instead of stdout"),
      ],
    },
    {
      name: "fetch-pr",
      description: "Prepare a PR review worktree and write a JSON state report",
      args: [prNumber, ownerRepo],
      options: [
        value(
          "--remote",
          "Git remote to fetch from (default origin)",
          "remote"
        ),
        out("Output JSON path (will be overwritten)", true),
        host,
        maxChunkLines,
        flag(
          "--resume",
          "Continue an interrupted run of this PR when its on-disk state still matches"
        ),
        effort,
        deadline,
        value(
          "--since",
          "Incremental anchor: the head sha the last clean review round covered",
          "sha"
        ),
        value(
          "--since-model",
          "Who certified the --since anchor (copy it verbatim)",
          "model"
        ),
      ],
    },
    {
      name: "capture-local",
      description:
        "Capture staged, unstaged and untracked changes as one diff and chunk it",
      options: [
        out("Output JSON path for the chunk plan (will be overwritten)", true),
        path("--file", "Scope the capture to a single path"),
        value(
          "--target",
          "Target suffix for the artifact names (default local)",
          "target"
        ),
        ...toggle(
          "untracked",
          "Include untracked, non-ignored files (default)",
          "Skip untracked files"
        ),
        effort,
        deadline,
        path(
          "--cache",
          "The previous local round's review cache file or directory"
        ),
      ],
    },
    {
      name: "capture-tui",
      description:
        "Run a command in a private tmux server and capture what it rendered",
      options: [
        value(
          "--command",
          "The command to run inside the capture terminal",
          "command",
          {
            isRequired: true,
          }
        ),
        path("--cwd", "Working directory for the command", false, "folders"),
        value("--cols", "Terminal width (default 80)", "cols"),
        value("--rows", "Terminal height (default 24)", "rows"),
        value(
          "--settle-ms",
          "Fixed delay before capturing (default 3000)",
          "ms"
        ),
        value(
          "--until",
          "Capture as soon as the pane text matches this regex",
          "regex"
        ),
        value(
          "--ready",
          "Send --keys only after the pane matches this regex",
          "regex"
        ),
        {
          name: "--keys",
          description: "Tmux send-keys tokens sent after start, one per token",
          isRepeatable: true,
          args: { name: "keys", isVariadic: true },
        },
        path(
          "--out",
          "Output basename for the .ans, .png and .json files",
          true
        ),
        value(
          "--timeout-ms",
          "Shared deadline for the --ready gate and --until polling",
          "ms"
        ),
      ],
    },
    {
      name: "plan-diff",
      description:
        "Partition a captured diff file into review chunks and write the plan as JSON",
      args: { name: "diff_path", template: "filepaths" },
      options: [
        out("Output JSON path (will be overwritten)", true),
        value(
          "--pr",
          "The PR number this diff came from (with --repo)",
          "number"
        ),
        repo(false),
        value(
          "--host",
          "The PR's host (GitHub Enterprise), with --pr/--repo",
          "host"
        ),
        maxChunkLines,
        effort,
        deadline,
      ],
    },
    {
      name: "cache-commit",
      description:
        "Promote a capture's cache candidate into .qwen/review-cache/",
      options: [
        path("--candidate", "The capture's cache candidate", true),
        path("--ledger", "JSON file with the round ledger", true),
        out("The cache file to write", true),
        value(
          "--state-id",
          "The plan's cacheCandidateStateId (local and file rounds)",
          "id"
        ),
      ],
    },
    {
      name: "repo-context",
      description:
        "Attach bounded repository-specific context to a review plan",
      options: [
        plan("Existing review plan JSON to update"),
        worktree("Repository worktree used to resolve context"),
        out("Independent repository-context artifact path", true),
      ],
    },
    {
      name: "pr-context",
      description:
        "Fetch PR metadata and comments into a Markdown context file",
      args: [
        prNumber,
        { ...ownerRepo, description: 'The repository, "owner/repo"' },
      ],
      options: [out("Output Markdown path (will be overwritten)", true), host],
    },
    {
      name: "comment-status",
      description:
        "Emit a per-thread status index for a PR's existing inline comments",
      args: [prNumber, ownerRepo],
      options: [out("Output JSON path (will be overwritten)", true), host],
    },
    {
      name: "load-rules",
      description:
        "Read project review rules from the base branch into one Markdown file",
      args: { name: "base_ref", description: "Base ref, e.g. origin/main" },
      options: [out("Output Markdown path (will be overwritten)", true)],
    },
    {
      name: "agent-prompt",
      description: "Build a review agent's launch prompt from the plan",
      options: [
        plan(
          "Path to the plan report from fetch-pr / plan-diff / capture-local"
        ),
        {
          name: "--role",
          description: "The dimension this agent owns; builds its whole prompt",
          args: {
            name: "role",
            suggestions: [
              "0",
              "2",
              "4",
              "5",
              "7",
              "docs-nav",
              "1a",
              "1b",
              "1c",
              "1d",
              "1e",
              "3a",
              "3b",
              "3c",
              "6a",
              "6b",
              "6c",
              "6d",
              "prose-exec",
              "test-matrix",
              "invariant-a",
              "invariant-b",
              "invariant-c",
              "verify",
              "reverse-audit",
              "fix-audit",
            ],
          },
        },
        value("--chunk", "Which chunk id this agent owns", "id"),
        path("--file", "The heavily-rewritten file an invariant agent owns"),
        flag(
          "--all-chunks",
          "With --role reverse-audit --findings: one block per chunk"
        ),
        flag("--roster", "Build every prompt the plan requires in one call"),
        flag("--batch", "Emit a JSON batch manifest for emit-workflow"),
        flag("--whole-diff", "Build only the diff-reading block"),
        path("--rules", "Path to the project rules file from load-rules"),
        path(
          "--findings",
          "Path to a file of findings for a verify or reverse-audit build"
        ),
        path(
          "--hunks",
          "Path to the hunks --fix applied, for a fix-audit build"
        ),
        value(
          "--round",
          "Which round of a findings role this is (1-based)",
          "n"
        ),
      ],
    },
    {
      name: "emit-workflow",
      description:
        "Emit a review roster or selected batch as a runnable workflow script",
      options: [
        plan(),
        path("--rules", "Path to the project rules from Step 2"),
        {
          name: "--batch",
          description: "Manifest paths emitted by agent-prompt --batch",
          isRepeatable: true,
          args: { name: "path", template: "filepaths", isVariadic: true },
        },
      ],
    },
    {
      name: "build-test",
      description:
        "Build the workspaces the diff changes and test them plus their dependents",
      options: [
        plan(
          "Path to the plan report from fetch-pr / plan-diff / capture-local"
        ),
        worktree("The tree to build in"),
        out(),
        timeout("Per-command deadline in seconds (default 540)"),
        value(
          "--budget",
          "Whole-call wall-clock budget in seconds (default 570)",
          "seconds"
        ),
        flag(
          "--install",
          "Fetch dependencies first when node_modules is absent (default)"
        ),
        flag(
          "--build-only",
          "Build, then stop: skip the changed workspaces' tests"
        ),
        flag("--resume", "Continue the run recorded in --out"),
      ],
    },
    {
      name: "base-tree",
      description: "Build the PR's merge base in a sibling worktree",
      options: [
        plan("The plan report from fetch-pr"),
        worktree("The PR's worktree; the base tree is created beside it"),
        out(),
        timeout("Per-command deadline in seconds (default 300)"),
        flag(
          "--install",
          "Run npm ci (or pnpm install) first when node_modules is absent (default)"
        ),
      ],
    },
    {
      name: "scratch-tree",
      description:
        "Create this agent's own throwaway worktree at the commit under review",
      options: [
        worktree("The PR worktree; the scratch tree is created beside it"),
        value("--label", "The record key from your launch block", "label", {
          isRequired: true,
        }),
        value(
          "--fetched-sha",
          "The commit the worktree must hold, as fetch-pr recorded it",
          "sha"
        ),
        flag("--standalone", "Stand the tree up as a standalone repository"),
        out(),
      ],
    },
    {
      name: "test-delta",
      description: "Rerun the PR side's failed test commands on the base tree",
      options: [
        path("--report", "Agent 7's build-test report", true),
        path(
          "--baseline",
          "The built base tree from qwen review base-tree",
          true,
          "folders"
        ),
        path(
          "--plan",
          "Optional review plan JSON for tiered sandbox trust classification"
        ),
        path(
          "--pr-worktree",
          "The PR worktree the report's failures were produced in",
          false,
          "folders"
        ),
        out(),
        timeout("Per-command deadline in seconds (default 300)"),
      ],
    },
    {
      name: "fix-delta",
      description:
        "Record the working tree before --fix edits it, then diff against that record",
      options: [
        flag("--snapshot", "Record the working tree now into --out"),
        path("--since", "A snapshot file from --snapshot"),
        out("Where to write the snapshot (JSON) or the diff", true),
      ],
    },
    {
      name: "drive",
      description:
        "Start something, wait until it is up, drive it, and capture what it did",
      options: [
        path("--script", "Shell script to drive", true),
        path(
          "--cwd",
          "Working directory, usually the PR or base worktree",
          true,
          "folders"
        ),
        value(
          "--ready",
          "Command polled until it exits 0 before driving",
          "command"
        ),
        value(
          "--ready-timeout",
          "Seconds to wait for readiness (default 60)",
          "seconds"
        ),
        timeout(
          "Seconds to wait for the script to reach its sentinel (default 300)"
        ),
        value("--server", "Tmux server name", "name"),
        {
          name: "--capture",
          description: "Name=<regex> read back out of this run's own output",
          isRepeatable: true,
          args: { name: "name=regex" },
        },
        out(),
      ],
    },
    {
      name: "ab-drive",
      description:
        "Drive the same script against two trees and report the paired captures",
      options: [
        path("--script", "Shell script both arms run verbatim"),
        path(
          "--arm-a",
          "Tree for arm a, conventionally the PR worktree",
          false,
          "folders"
        ),
        path(
          "--arm-b",
          "Tree for arm b, conventionally the base tree",
          false,
          "folders"
        ),
        value("--ready", "Command polled per arm until it exits 0", "command"),
        value(
          "--ready-timeout",
          "Seconds to wait for each arm's readiness (default 60)",
          "seconds"
        ),
        timeout("Seconds each arm gets to reach its sentinel (default 300)"),
        path(
          "--shared",
          "Script for a shared upstream (a daemon, a mock provider)"
        ),
        value(
          "--shared-ready",
          "Command polled until it exits 0 after starting --shared",
          "command"
        ),
        value(
          "--shared-ready-timeout",
          "Seconds to wait for the shared process (default 60)",
          "seconds"
        ),
        flag("--shared-once", "One shared instance across both arms"),
        path(
          "--shared-cwd",
          "Working directory for --shared",
          false,
          "folders"
        ),
        value("--server", "Tmux server name", "name"),
        out(),
      ],
    },
    {
      name: "mock-provider",
      description:
        "Serve mock OpenAI and Anthropic endpoints, recording every request",
      options: [
        path("--responder", "Module exporting respond(req)"),
        path("--log", "Where to append the JSONL request record", true),
        value(
          "--ttl",
          "Seconds to serve before shutting down (default 600)",
          "seconds"
        ),
        out(),
      ],
    },
    {
      name: "extract-step",
      description: "Extract one workflow step's run script into an executable",
      options: [
        path("--workflow", "Path to the workflow YAML", true),
        value("--job", "Job id", "id", { isRequired: true }),
        value(
          "--step",
          "Step name, id, or 0-based index within the job",
          "step",
          {
            isRequired: true,
          }
        ),
        out("Where to write the executable script", true),
      ],
    },
    {
      name: "script-lint",
      description:
        "Run shellcheck/actionlint/hadolint over the scripts a diff changed",
      options: [
        plan(),
        worktree("Path to the checkout whose files are linted"),
        path("--diff", "Override the plan's captured diff"),
        out("Also write the report JSON to this path"),
      ],
    },
    {
      name: "dedup-candidates",
      description:
        "Drop pooled review candidates the carried ledger already holds",
      options: [
        plan(),
        path("--candidates", "JSON array of pooled candidates", true),
      ],
    },
    {
      name: "revert-hunk",
      description:
        "List the diff's hunks, or apply exactly one in reverse in a tree",
      options: [
        path("--diff", "The unified diff file the plan records"),
        flag("--list", "Enumerate the hunks and their ids"),
        value(
          "--hunk",
          "The hunk to revert, as <path>:<n> from --list",
          "hunk"
        ),
        path("--tree", "The tree to revert in", false, "folders"),
        out("Also write the report JSON here"),
      ],
    },
    {
      name: "resolve-anchors",
      description:
        "Compute each finding's diff line from its quoted code snippet",
      options: [
        path("--diff", "Path to the captured diff", true),
        path(
          "--input",
          "JSON array of findings: [{id, path, anchor, line?}]",
          true
        ),
        out("Output JSON path (will be overwritten)", true),
      ],
    },
    {
      name: "check-coverage",
      description:
        "Prove the diff was read, from the harness's own per-agent transcripts",
      options: [plan(), out("Output JSON path (will be overwritten)", true)],
    },
    {
      name: "cost-ledger",
      description:
        "Aggregate this review's model-call cost from the harness's usage records",
      options: [plan(), out("Also write the full ledger as JSON to this path")],
    },
    {
      name: "presubmit",
      description: "Pre-submission checks for /review Step 7",
      args: [
        prNumber,
        { name: "commit_sha", description: "PR HEAD commit SHA" },
        {
          name: "owner_repo",
          description: 'GitHub "owner/repo" or Aone "group/project"',
        },
        {
          name: "out_path",
          description: "Output JSON path",
          template: "filepaths",
        },
      ],
      options: [
        host,
        path(
          "--new-findings",
          "JSON file with the anchors of the comments about to be posted"
        ),
      ],
    },
    {
      name: "test-efficacy",
      description:
        "Check whether the diff's new tests actually gate its new behaviour",
      args: {
        name: "report",
        description: "The fetch-pr / plan-diff report JSON",
        template: "filepaths",
      },
      options: [
        worktree("Worktree to probe in"),
        value("--base", "Base SHA to revert source files to", "sha", {
          isRequired: true,
        }),
        out("Output JSON path", true),
      ],
    },
    {
      name: "test-plan",
      description:
        "Rule on the PR Test Plan's checkable claims against the reviewed tree",
      options: [
        plan(),
        value("--pr", "PR number", "number", { isRequired: true }),
        repo(),
        worktree("The PR's worktree"),
        path("--build-test", "Agent 7's build-test report"),
        out(),
        host,
      ],
    },
    {
      name: "findings",
      description:
        "Validate and canonicalize the review's findings into a JSON artifact",
      options: [
        path("--input", "JSON array of findings written by the review", true),
        out("Where to write the canonical findings artifact", true),
        path(
          "--outcomes",
          "JSON array of {id, outcome, note?} recording what --fix did"
        ),
        path("--test-delta", "The test-delta artifact"),
        path("--to-anchors", "Also write the Step 7 resolver input"),
        flag("--print", "Also print one line per finding to stdout"),
      ],
    },
    {
      name: "recover-findings",
      description:
        "Recover the certified agent results of an interrupted review run",
      options: [
        plan("The plan report from Step 1 (fetch-pr output)"),
        out("Where to write the recovered final texts", true),
      ],
    },
    {
      name: "publish-assets",
      description: "Publish review evidence images to the assets repository",
      options: [
        value("--pr", "The pull request this evidence belongs to", "number", {
          isRequired: true,
        }),
        value(
          "--reviewed-repo",
          "The owner/repo the reviewed PR lives in",
          "owner/repo"
        ),
        {
          name: "--files",
          description: "Evidence image files to publish",
          isRepeatable: true,
          args: { name: "files", template: "filepaths", isVariadic: true },
        },
        path(
          "--findings",
          "Findings artifact whose assetFiles should be published"
        ),
        path(
          "--findings-out",
          "Where to write the findings artifact with published URLs"
        ),
        out("Where to write the publish manifest", true),
        value(
          "--host",
          "GitHub Enterprise host (defaults to github.com)",
          "host"
        ),
        flag(
          "--user-authorized",
          "Pass only when the user asked for this review to be published"
        ),
        path(
          "--skill-args",
          "Test seam: path to the recorded review arguments"
        ),
      ],
    },
    {
      name: "compose-review",
      description:
        "Compute the review event and body from the drafted comments and run states",
      options: [
        path("--input", "Path to the state JSON (omit to read stdin)"),
        path("--comments", "Path to the drafted inline comments JSON", true),
        out("Also write the {event, body} JSON to this path"),
        value("--host", "GitHub Enterprise host", "host"),
        value("--pr", "The PR this compose is for", "number"),
        repo(false),
        path(
          "--skill-args",
          "Path to the CLI-written record of the review's arguments"
        ),
      ],
    },
    {
      name: "save-artifact",
      description: "Create a durable versioned code-review JSON document",
      options: [
        path("--findings", "Canonical findings JSON", true),
        path("--composed", "Composed verdict JSON", true),
        path("--report", "Existing durable Markdown report", true),
        value("--target", "Review target label", "target", {
          isRequired: true,
        }),
        {
          name: "--effort",
          description: "Resolved review effort",
          isRequired: true,
          args: { name: "effort", suggestions: ["medium", "high"] },
        },
        out("Output path under .qwen/reviews/", true),
        path(
          "--workspace-root",
          "Root that relative paths resolve against",
          false,
          "folders"
        ),
      ],
    },
    {
      name: "submit",
      description:
        "Post the review to the pull request (the only write in this skill)",
      options: [
        value("--pr", "PR number", "number", { isRequired: true }),
        repo(),
        path(
          "--review",
          "Path to the review JSON (commit_id / comments / state)",
          true
        ),
        path(
          "--skill-args",
          "Path to the CLI-written record of the review's arguments"
        ),
        flag(
          "--user-authorized",
          "Pass only when the user asked for this review to be published"
        ),
        flag(
          "--comment-only",
          "Authorized CI only: publish a new COMMENT review, never APPROVE or thread mutations"
        ),
        path(
          "--prev-reviews",
          "Authorized CI only: prior own-account PR reviews JSON for ledger continuity"
        ),
        host,
        flag(
          "--dry-run",
          "Check authorisation and payload consistency, then stop"
        ),
      ],
    },
    {
      name: "cleanup",
      description:
        "Post-review cleanup: remove worktree, branch ref, and per-target temp files",
      args: {
        name: "target",
        description: 'Review target: "pr-<n>", "local", or a filename',
        suggestions: ["local"],
      },
    },
    {
      name: "watch-repo",
      description:
        "Print a repository's open PRs that changed since the last run",
      options: [
        repo(),
        value("--host", "GitHub host (default: GH_HOST or github.com)", "host"),
        value(
          "--limit",
          "Most recently updated open PRs to read, 1-100 (default 50)",
          "n"
        ),
        repeatable("--author", "Only PRs by these logins", "logins"),
        repeatable(
          "--label",
          "Only PRs carrying one of these labels",
          "labels"
        ),
        flag(
          "--review-requested",
          "Only PRs whose review was requested from you"
        ),
        flag("--exclude-drafts", "Skip draft PRs"),
        flag("--exclude-bots", "Skip PRs opened by bot accounts"),
        flag("--exclude-mine", "Skip your own PRs"),
      ],
    },
  ],
};

// serve

const ms = (name: string, description: string) =>
  value(name, description, "ms");
const count = (name: string, description: string) =>
  value(name, description, "n");
const choice = (
  name: string,
  description: string,
  values: string[]
): Fig.Option => ({
  name,
  description,
  args: { name: "mode", suggestions: values },
});
const rateLimit = (name: string, description: string): Fig.Option => ({
  ...count(name, description),
  dependsOn: ["--rate-limit"],
});

const serve: Fig.Subcommand = {
  name: "serve",
  description: "Run Qwen Code as a local HTTP daemon",
  options: [
    value(
      "--port",
      "TCP port to bind; 0 for an OS-assigned port (default 4170)",
      "port"
    ),
    value(
      "--hostname",
      "Interface to bind; non-loopback requires a token (default 127.0.0.1)",
      "host"
    ),
    choice("--profile", "Deployment profile", ["default", "hosted-harness"]),
    value(
      "--hosted-harness-capability-digest",
      "SHA-256 capability digest for the Hosted Harness profile",
      "digest"
    ),
    flag("--managed", "Start the daemon and Managed Agent (requires Java 21)"),
    path(
      "--managed-data-dir",
      "Private persistent data directory for --managed",
      false,
      "folders"
    ),
    path(
      "--managed-web-config",
      "Run only the Managed Web gateway using this JSON config"
    ),
    value(
      "--token",
      "Bearer token required on every request (falls back to QWEN_SERVER_TOKEN)",
      "token"
    ),
    count(
      "--max-sessions",
      "Cap on concurrent live sessions; 0 disables (default 32)"
    ),
    count(
      "--max-total-sessions",
      "Cap on concurrent live sessions across all workspace runtimes"
    ),
    ...toggle(
      "load-admission",
      "Refuse new sessions while host load stays saturated (default)",
      "Disable load admission"
    ),
    count(
      "--max-pending-prompts-per-session",
      "Per-session cap on accepted prompts (default 5)"
    ),
    {
      ...path(
        "--workspace",
        "Absolute workspace path to register; the first is primary",
        false,
        "folders"
      ),
      isRepeatable: true,
    },
    path(
      "--conversations-dir",
      "Absolute working-directory root for Conversations",
      false,
      "folders"
    ),
    {
      ...choice("--memory-project-scope", "Compatibility option", [
        "git-root",
        "workspace",
      ]),
      deprecated: {
        description: "Project memory uses the registered workspace path",
      },
    },
    count(
      "--max-connections",
      "Listener-level TCP connection cap (default 256)"
    ),
    count(
      "--max-sse-connections",
      "Admission cap on concurrent long-lived streams"
    ),
    flag(
      "--require-auth",
      "Refuse to start without a bearer token, even on loopback"
    ),
    flag(
      "--enable-session-shell",
      "Enable direct POST /session/:id/shell execution"
    ),
    {
      ...path("--tls-cert", "PEM certificate file; serve over HTTPS"),
      dependsOn: ["--tls-key"],
    },
    { ...path("--tls-key", "PEM private key file"), dependsOn: ["--tls-cert"] },
    flag(
      "--experimental-lsp",
      "Forward the experimental LSP opt-in to spawned agent sessions"
    ),
    flag(
      "--restore-ask-user-question",
      "Re-hang a trailing unanswered ask_user_question on load/resume"
    ),
    {
      name: "--channel",
      description:
        "Experimental: start a daemon-managed channel worker for the named channel",
      isRepeatable: true,
      args: { name: "name", suggestions: ["all"] },
    },
    ...toggle(
      "web",
      "Serve the Web Shell UI at the daemon root path (default)",
      "API-only daemon"
    ),
    flag(
      "--open",
      "Open the Web Shell in a browser once the daemon is listening"
    ),
    flag(
      "--open-with-auth",
      "Open the Web Shell with bearer authentication on loopback"
    ),
    ...toggle(
      "token-qr",
      "Print the token-bearing QR even when stdout is captured",
      "Suppress the startup quickstart token QR"
    ),
    flag(
      "--local-control",
      "Share the Web Shell on the local IPv4 network with a pairing token"
    ),
    value(
      "--local-control-address",
      "Which local IPv4 address to share",
      "address"
    ),
    value(
      "--join",
      "Join another Qwen Code as a runtime, with its one-line link",
      "link"
    ),
    value(
      "--agent-host-server",
      "Register this daemon as an Agent Host with a primary daemon",
      "url"
    ),
    value(
      "--agent-host-workspace-id",
      "Control-plane workspace id printed by the primary daemon",
      "id"
    ),
    value(
      "--agent-host-name",
      "Display name advertised for this Agent Host",
      "name"
    ),
    flag(
      "--agent-host-allow-http",
      "Allow unencrypted Agent Host HTTP outside loopback"
    ),
    count(
      "--event-ring-size",
      "Per-session SSE replay ring depth (default 8000)"
    ),
    value(
      "--event-ring-max-bytes",
      "Per-session SSE replay ring byte cap (default 8388608)",
      "bytes"
    ),
    value(
      "--compacted-replay-max-bytes",
      "Per-session compacted replay snapshot byte cap",
      "bytes"
    ),
    count(
      "--max-journal-events",
      "Per-session cap on live journal entries (default 10000)"
    ),
    value(
      "--max-journal-bytes",
      "Per-session live journal byte cap (default 8388608)",
      "bytes"
    ),
    flag(
      "--http-bridge",
      "HTTP bridge mode: preheat the primary qwen --acp child (default)"
    ),
    value(
      "--memory-budget-mb",
      "Total memory budget in MB for the daemon process tree",
      "mb"
    ),
    choice(
      "--memory-pressure-mode",
      "Whether the daemon derives a memory-pressure level",
      ["off", "observe"]
    ),
    choice(
      "--child-heap-mode",
      "Whether the daemon models a per-child heap partition",
      ["off", "observe", "admit", "enforce"]
    ),
    count(
      "--mcp-client-budget",
      "Cap on live MCP clients inside the ACP child"
    ),
    choice("--mcp-budget-mode", "How --mcp-client-budget is enforced", [
      "enforce",
      "warn",
      "off",
    ]),
    repeatable(
      "--allow-origin",
      "Cross-origin allowlist for browser clients",
      "origins"
    ),
    flag(
      "--allow-private-auth-base-url",
      "Allow private-network baseUrl values for auth providers"
    ),
    ms(
      "--prompt-deadline-ms",
      "Server-side wallclock cap on POST /session/:id/prompt"
    ),
    flag(
      "--experimental-paired-engines",
      "Experimental: build runtimes with paired Legacy and Managed engines"
    ),
    flag(
      "--experimental-managed-agents",
      "Reserved experimental mode; rejects startup"
    ),
    flag(
      "--experimental-managed-runtime-worker",
      "Reserved experimental mode; rejects startup"
    ),
    flag(
      "--experimental-managed-runtime-auto-local",
      "Reserved experimental mode; rejects startup"
    ),
    value(
      "--experimental-managed-runtime-url",
      "Reserved experimental Runtime URL; rejects startup",
      "url"
    ),
    value(
      "--experimental-managed-runtime-token",
      "Reserved experimental Runtime credential; rejects startup",
      "token"
    ),
    value(
      "--managed-runtime-broker-url",
      "Private Broker URL for --profile hosted-harness",
      "url"
    ),
    value(
      "--managed-runtime-broker-token",
      "Private Broker credential for --profile hosted-harness",
      "token"
    ),
    ms(
      "--writer-idle-timeout-ms",
      "Per-SSE-connection writer stall budget (default 60000)"
    ),
    ms(
      "--channel-idle-timeout-ms",
      "Auto-reap delay for an idle workspace ACP child"
    ),
    ms(
      "--initialize-timeout-ms",
      "ACP child request timeout, including initialize (default 10000)"
    ),
    ms(
      "--session-restore-timeout-ms",
      "ACP session load/resume timeout (default 60000)"
    ),
    ms(
      "--session-reap-interval-ms",
      "Session reaper scan interval; 0 disables (default 60000)"
    ),
    ms(
      "--session-idle-timeout-ms",
      "Idle timeout before a disconnected session is reaped (default 30 min)"
    ),
    ms(
      "--session-prompt-settled-close-grace-ms",
      "Grace period before an idle session may be auto-closed"
    ),
    ms(
      "--permission-response-timeout-ms",
      "Timeout for a human permission response; 0 waits forever"
    ),
    choice(
      "--external-tool-guard-mode",
      "Managed ACP pre-execution policy mode",
      ["off", "required"]
    ),
    value(
      "--external-tool-guard-endpoint",
      "Loopback HTTP(S) endpoint for external tool guarding",
      "url"
    ),
    ms(
      "--external-tool-guard-timeout-ms",
      "External tool guard timeout (default 3000)"
    ),
    flag("--rate-limit", "Enable per-tier HTTP rate limiting"),
    rateLimit(
      "--rate-limit-prompt",
      "Max prompt requests per window per client (default 10)"
    ),
    rateLimit(
      "--rate-limit-mutation",
      "Max mutation requests per window per client (default 30)"
    ),
    rateLimit(
      "--rate-limit-read",
      "Max read requests per window per client (default 120)"
    ),
    {
      ...ms(
        "--rate-limit-window-ms",
        "Rate limit window duration (default 60000)"
      ),
      dependsOn: ["--rate-limit"],
    },
    version,
  ],
};

// sessions

const sessionsCommand: Fig.Subcommand = {
  name: "sessions",
  description: "Manage Qwen Code sessions",
  subcommands: [
    {
      name: "list",
      description: "List sessions",
      options: [
        json("Output as JSON Lines"),
        value(
          "--limit",
          "Maximum number of sessions to show (default 20)",
          "n"
        ),
      ],
    },
    {
      name: "ps",
      description: "List registered and managed Qwen Code sessions",
      options: [json("Output as JSON Lines")],
    },
    {
      name: "controllers",
      description: "Manage the controller tokens that may drive your sessions",
      subcommands: [
        {
          name: "add",
          description: "Mint a controller token and print it once",
          options: [
            value(
              "--label",
              "What to call this controller, for later revocation",
              "label",
              {
                isRequired: true,
              }
            ),
            json("Output as a single JSON object"),
          ],
        },
        {
          name: "list",
          description: "List the controllers this Qwen home trusts",
          options: [json("Output as JSON Lines")],
        },
        {
          name: "remove",
          description: "Revoke a controller by id",
          args: {
            name: "id",
            description: 'The id shown by "qwen sessions controllers list"',
          },
        },
      ],
    },
  ],
};

const completionSpec: Fig.Spec = {
  name: "qwen",
  description:
    "Qwen Code - Launch an interactive CLI, use -p/--prompt for non-interactive mode",
  args: {
    name: "query",
    description:
      "Positional prompt. Defaults to one-shot; use -i/--prompt-interactive for interactive",
    isVariadic: true,
    isOptional: true,
  },
  subcommands: [
    {
      name: "agents",
      description: "Session agents: join a coordinator as a runtime",
      subcommands: [
        {
          name: "join",
          description:
            "Join a coordinator as an Agent Host from the running local qwen serve",
          args: {
            name: "link",
            description: "The join link shown by the coordinator",
          },
          options: [
            value(
              "--daemon-url",
              "Local daemon base URL (default: $QWEN_DAEMON_URL or http://127.0.0.1:4170)",
              "url"
            ),
            value("--token", "Local daemon bearer token", "token"),
            path(
              "--workspace",
              "Workspace on the local daemon that joins",
              false,
              "folders"
            ),
            flag(
              "--allow-http",
              "Allow a plain-HTTP coordinator outside loopback"
            ),
          ],
        },
      ],
    },
    {
      name: "attach",
      description: "Attach a terminal to a running daemon session",
      options: [
        daemonPort,
        value("--session", "Daemon session id to attach to", "id", {
          isRequired: true,
        }),
        path(
          "--workspace",
          "Workspace containing the session",
          false,
          "folders"
        ),
        value("--token", "Bearer token; prefer QWEN_SERVER_TOKEN", "token"),
        version,
      ],
    },
    autofixPr,
    {
      name: "auth",
      description: "Configure authentication (removed)",
      deprecated: {
        description: "Run qwen and use /auth, or set provider env vars",
      },
    },
    batch,
    board,
    channel,
    extensions,
    {
      name: ["hooks", "hook"],
      description: "Manage Qwen Code hooks (use /hooks in interactive mode)",
    },
    mcp,
    memory,
    review,
    {
      name: "sandbox",
      description:
        "Inspect tool confinement, verify it, or run one confined command",
      args: {
        name: "cmd",
        isVariadic: true,
        isOptional: true,
        isCommand: true,
      },
      options: [
        flag("--verify", "Verify the kernel boundary"),
        sandbox,
        sandboxImage,
        version,
      ],
    },
    serve,
    daemon,
    sessionsCommand,
    {
      name: "update",
      description: "Check for Qwen Code updates and install if available",
      options: [
        value(
          "--target-version",
          "Install an exact version without querying npm",
          "version"
        ),
        version,
      ],
    },
  ].map((command) =>
    command === mcp || command === memory ? command : withGlobalOptions(command)
  ),
  options: [
    ...globalOptions,
    help,
    version,
    { name: ["-m", "--model"], description: "Model", args: { name: "model" } },
    {
      name: "--advisor",
      description: "Advisor model selector for this session",
      args: {
        name: "model",
        suggestions: [
          { name: "off", description: "Disable native Advisor for this run" },
        ],
      },
    },
    {
      name: "--workflow-mode",
      description: "Set the persistent Workflow guidance mode for this session",
      args: { name: "mode", suggestions: ["on", "off"] },
    },
    repeatable(
      "--fallback-model",
      "Fallback model(s) for capacity errors (max 3)",
      "models"
    ),
    {
      name: ["-p", "--prompt"],
      description: "Prompt. Appended to input on stdin (if any)",
      deprecated: { description: "Use the positional prompt" },
      args: { name: "prompt" },
      exclusiveOn: ["-i", "--prompt-interactive"],
    },
    {
      name: ["-i", "--prompt-interactive"],
      description:
        "Execute the provided prompt and continue in interactive mode",
      args: { name: "prompt" },
      exclusiveOn: ["-p", "--prompt", "--json-schema"],
    },
    value(
      "--system-prompt",
      "Override the main session system prompt for this run",
      "prompt"
    ),
    value(
      "--append-system-prompt",
      "Append instructions to the main session system prompt",
      "prompt"
    ),
    {
      name: "--output-style",
      description: "Output style for this run; default selects no style",
      args: {
        name: "style",
        suggestions: ["default", "Concise", "Explanatory"],
      },
    },
    sandbox,
    sandboxImage,
    {
      name: ["-y", "--yolo"],
      description: "Automatically accept all actions (YOLO mode)",
      exclusiveOn: ["--approval-mode"],
    },
    {
      name: "--approval-mode",
      description: "Set the approval mode",
      exclusiveOn: ["-y", "--yolo"],
      args: { name: "mode", suggestions: approvalModes },
    },
    flag("--acp", "Starts the agent in ACP mode"),
    {
      name: "--experimental-acp",
      description: "Starts the agent in ACP mode",
      deprecated: { description: "Use --acp" },
    },
    {
      name: "--acp-execution-engine",
      description:
        "Private to qwen serve: the execution engine this ACP host runs",
      hidden: true,
      args: { name: "engine", suggestions: ["managed"] },
    },
    {
      name: "--experimental-skills",
      description: "Enable skills",
      deprecated: {
        description: "Skills are enabled by default; the flag is ignored",
      },
    },
    flag(
      "--experimental-lsp",
      "Enable experimental LSP (Language Server Protocol) code intelligence"
    ),
    flag(
      "--restore-ask-user-question",
      "On daemon session load/resume, re-hang a trailing unanswered ask_user_question"
    ),
    {
      name: "--channel",
      description: "Channel identifier",
      args: {
        name: "channel",
        suggestions: [
          "VSCode",
          "ACP",
          "SDK",
          "CI",
          "desktop",
          "daemon",
          "managed",
        ],
      },
    },
    repeatable(
      "--allowed-mcp-server-names",
      "Allowed MCP server names",
      "names"
    ),
    repeatable(
      "--disable-mcp-server",
      "MCP server names to disable for this invocation",
      "names"
    ),
    {
      name: "--mcp-config",
      description:
        'MCP server configuration as a JSON file path or inline {"mcpServers": {...}}',
      args: { name: "json|file", template: "filepaths" },
    },
    repeatable(
      "--allowed-tools",
      "Tools to allow, will bypass confirmation",
      "tools"
    ),
    {
      ...repeatable(
        "--extensions",
        "Extensions to use. If not provided, all extensions are used",
        "extensions"
      ),
      name: ["-e", "--extensions"],
    },
    {
      name: ["-l", "--list-extensions"],
      description: "List all available extensions and exit",
    },
    {
      name: ["--include-directories", "--add-dir"],
      description: "Additional directories to include in the workspace",
      isRepeatable: true,
      args: {
        name: "dirs",
        description: "Comma-separated or repeated",
        template: "folders",
      },
    },
    flag(
      "--openai-logging",
      "Enable logging of OpenAI API calls for debugging and analysis"
    ),
    path(
      "--openai-logging-dir",
      "Custom directory path for OpenAI API logs",
      false,
      "folders"
    ),
    value(
      "--openai-api-key",
      "OpenAI API key to use for authentication",
      "key"
    ),
    value("--openai-base-url", "OpenAI base URL (for custom endpoints)", "url"),
    flag("--screen-reader", "Enable screen reader mode for accessibility"),
    {
      name: "--input-format",
      description: "The format consumed from standard input",
      args: {
        name: "format",
        suggestions: ["text", "stream-json"],
        default: "text",
      },
    },
    {
      name: ["-o", "--output-format"],
      description: "The format of the CLI output",
      args: { name: "format", suggestions: ["text", "json", "stream-json"] },
    },
    flag(
      "--include-partial-messages",
      "Include partial assistant messages with stream-json output"
    ),
    {
      ...value(
        "--json-fd",
        "File descriptor for structured JSON event output (dual output mode)",
        "fd"
      ),
      exclusiveOn: ["--json-file"],
    },
    {
      ...path(
        "--json-file",
        "File path for structured JSON event output (dual output mode)"
      ),
      exclusiveOn: ["--json-fd"],
    },
    {
      name: "--json-schema",
      description:
        "JSON Schema the model's final output must conform to (headless only)",
      exclusiveOn: ["-i", "--prompt-interactive"],
      args: {
        name: "schema",
        description: "JSON literal or @path/to/schema.json",
      },
    },
    path(
      "--input-file",
      "File path for receiving remote input commands (JSONL)"
    ),
    {
      name: ["-c", "--continue"],
      description: "Resume the most recent session for the current project",
      exclusiveOn: ["-r", "--resume", "--session-id"],
    },
    {
      name: ["-r", "--resume"],
      description:
        "Resume a specific session by its ID; without an ID, show the session picker",
      exclusiveOn: ["-c", "--continue", "--session-id"],
      args: { name: "session", isOptional: true, generators: sessions },
    },
    {
      name: "--session-id",
      description: "Specify a session ID (UUID) for this run",
      exclusiveOn: ["-c", "--continue", "-r", "--resume"],
      args: { name: "uuid" },
    },
    flag(
      "--fork-session",
      "Create a new forked session from the resumed session (with --resume or --continue)"
    ),
    {
      name: "--sandbox-session-id",
      description: "Internal session id for sandbox re-launches",
      hidden: true,
      args: { name: "uuid" },
    },
    {
      name: "--worktree",
      description: "Start the session inside a git worktree",
      args: {
        name: "slug",
        description: "A slug, #<pr> or a PR URL; generated if omitted",
        isOptional: true,
      },
    },
    value("--max-session-turns", "Maximum number of session turns", "n"),
    value(
      "--max-wall-time",
      "Run-level wall-clock budget, e.g. 90, 30s, 5m, 1h",
      "duration"
    ),
    value(
      "--max-tool-calls",
      "Maximum cumulative tool calls during the run; -1 means no limit",
      "n"
    ),
    value(
      "--max-subagent-depth",
      "Maximum sub-agent nesting depth (default 5)",
      "n"
    ),
    repeatable("--core-tools", "Core tool paths", "tools"),
    repeatable("--exclude-tools", "Tools to exclude", "tools"),
    repeatable(
      "--disabled-slash-commands",
      "Slash command names to hide/disable",
      "names"
    ),
    {
      name: "--auth-type",
      description: "Authentication type",
      args: {
        name: "type",
        suggestions: [
          "openai",
          "openai-responses",
          "anthropic",
          "qwen-oauth",
          "qwen-subscription",
          "gemini",
          "vertex-ai",
        ],
      },
    },
  ],
};

export default completionSpec;
