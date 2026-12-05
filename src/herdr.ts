// Herdr v0.9.5 (GitHub release, 2026-10-14, 2026-12-04). Source: clap spec in
// src/cli/spec.rs and the hand-written parsers in src/cli/*.rs at v0.9.5,
// cross-checked with https://herdr.dev/tui/docs/cli-reference/

// JSON shapes from src/api/schema/*.rs at v0.9.5: list commands print
// {"id": ..., "result": {"type": "..._list", "<key>": [...]}}.
const apiList = (
  script: string[],
  key: string,
  toSuggestion: (item: Record<string, string>) => Fig.Suggestion
): Fig.Generator => ({
  script,
  postProcess: (output) => {
    try {
      return (JSON.parse(output).result?.[key] ?? []).map(toSuggestion);
    } catch (error) {
      return [];
    }
  },
});

const workspaces = apiList(
  ["herdr", "workspace", "list"],
  "workspaces",
  (w) => ({ name: w.workspace_id, description: w.label })
);
const tabs = apiList(["herdr", "tab", "list"], "tabs", (t) => ({
  name: t.tab_id,
  description: t.label,
}));
const panes = apiList(["herdr", "pane", "list"], "panes", (p) => ({
  name: p.pane_id,
  description: p.label ?? p.title ?? p.cwd,
}));
const terminals = apiList(["herdr", "pane", "list"], "panes", (p) => ({
  name: p.terminal_id,
  description: p.label ?? p.title ?? p.cwd,
}));
const agents = apiList(["herdr", "agent", "list"], "agents", (a) => ({
  name: a.name ?? a.pane_id,
  description: a.display_agent ?? a.agent,
}));
const plugins = apiList(
  ["herdr", "plugin", "list", "--json"],
  "plugins",
  (p) => ({ name: p.plugin_id, description: p.description ?? p.name })
);

// crate::detect::Agent::ALL labels at v0.9.5
const agentKinds = [
  "pi",
  "claude",
  "codex",
  "gemini",
  "cursor",
  "devin",
  "agy",
  "cline",
  "omp",
  "mastracode",
  "opencode",
  "copilot",
  "kimi",
  "kiro",
  "droid",
  "amp",
  "grok",
  "hermes",
  "kilo",
  "qodercli",
  "qwen",
  "letta",
  "maki",
  "muse",
];

// IntegrationTarget::ALL plus EXPERIMENTAL_INTEGRATION_TARGET_LABELS (letta)
const integrationTargets = [
  "pi",
  "omp",
  "claude",
  "codex",
  "copilot",
  "devin",
  "droid",
  "kimi",
  "opencode",
  "kilo",
  "hermes",
  "qodercli",
  "qwen",
  "letta",
  "cursor",
  "mastracode",
  "grok",
];

const agentStates = ["idle", "working", "blocked", "done", "unknown"];
const directions = ["left", "right", "up", "down"];
const splitDirections = ["right", "down"];

const val = (
  name: string | string[],
  arg: string,
  description: string,
  extra: Partial<Fig.Arg> = {}
): Fig.Option => ({ name, description, args: { name: arg, ...extra } });

const json: Fig.Option = { name: "--json", description: "Print JSON output" };
const label = val("--label", "text", "Display label");
const cwd = val("--cwd", "path", "Working directory", { template: "folders" });
const env: Fig.Option = {
  ...val("--env", "KEY=VALUE", "Set an environment variable for the process"),
  isRepeatable: true,
};
const focus: Fig.Option[] = [
  {
    name: "--focus",
    description: "Focus the new item",
    exclusiveOn: ["--no-focus"],
  },
  {
    name: "--no-focus",
    description: "Keep the current focus (default)",
    exclusiveOn: ["--focus"],
  },
];
const workspace = val("--workspace", "workspace_id", "Target workspace", {
  generators: workspaces,
});
const seq = val("--seq", "n", "Sequence number; stale reports are ignored");
const ttl = val("--ttl-ms", "ms", "Expire the metadata after this long", {
  description: "1 to 86400000",
});
const tokens: Fig.Option[] = [
  {
    ...val("--token", "NAME=VALUE", "Set a metadata token"),
    isRepeatable: true,
  },
  {
    ...val("--clear-token", "name", "Clear a metadata token"),
    isRepeatable: true,
  },
];
const takeover: Fig.Option = {
  name: "--takeover",
  description: "Take control from another attached client",
};
const size: Fig.Option[] = [
  val("--cols", "n", "Terminal columns"),
  val("--rows", "n", "Terminal rows"),
];
const timeout = (description: string): Fig.Option =>
  val("--timeout", "ms", description);

const paneId: Fig.Arg = { name: "pane_id", generators: panes };
const optionalPaneId: Fig.Arg = { ...paneId, isOptional: true };
const agentTarget: Fig.Arg = { name: "target", generators: agents };
const pane = (name: string, description: string): Fig.Option =>
  val(name, "pane_id", description, { generators: panes });
const paneTarget: Fig.Option[] = [
  {
    ...pane("--pane", "Target pane (default: the calling pane)"),
    exclusiveOn: ["--current"],
  },
  {
    name: "--current",
    description: "Use the calling pane ($HERDR_PANE_ID)",
    exclusiveOn: ["--pane"],
  },
];
const direction = (values: string[], isRequired?: true): Fig.Option => ({
  ...val("--direction", "direction", "Direction", { suggestions: values }),
  isRequired,
});
const ratio = val("--ratio", "float", "Split ratio");
const rightClick = val(
  "--right-click",
  "target",
  "Route right clicks to Herdr or the pane",
  { suggestions: ["herdr", "pane"] }
);
const keys: Fig.Arg = { name: "key", isVariadic: true };

const readOptions = (sources: string[]): Fig.Option[] => [
  val("--source", "source", "Terminal snapshot source (default: recent)", {
    suggestions: sources,
  }),
  val("--lines", "n", "Number of lines to read"),
  val("--format", "format", "Output format", { suggestions: ["text", "ansi"] }),
  { name: "--ansi", description: "Shorthand for --format ansi" },
];
const readSources = ["visible", "recent", "recent-unwrapped", "detection"];

const until = (wait?: true): Fig.Option => ({
  ...val("--until", "status", "State to match; repeat for several", {
    suggestions: agentStates,
  }),
  isRepeatable: true,
  dependsOn: wait && ["--wait"],
});

const agentReport: Fig.Option[] = [
  { ...val("--source", "id", "Reporter id"), isRequired: true },
  { ...val("--agent", "label", "Agent label"), isRequired: true },
  seq,
];
const agentSession: Fig.Option[] = [
  val("--agent-session-id", "id", "Agent session id"),
  val("--agent-session-path", "path", "Agent session file", {
    template: "filepaths",
  }),
];
const resumeCommand: Fig.Arg = {
  name: "resume_command",
  description: "After --: command that resumes this session after a restart",
  isOptional: true,
  isVariadic: true,
};

const idCommand = (
  name: string,
  description: string,
  args: Fig.Arg
): Fig.Subcommand => ({ name, description, args });

const pluginId: Fig.Arg = { name: "plugin_id", generators: plugins };
const pluginFilter = val("--plugin", "id", "Filter by plugin", {
  generators: plugins,
});
const yes: Fig.Option = { name: ["-y", "--yes"], description: "Skip prompts" };

const workspaceCommand: Fig.Subcommand = {
  name: "workspace",
  description: "Manage workspaces over the socket API",
  subcommands: [
    { name: "list", description: "List workspaces" },
    {
      name: "create",
      description: "Create a workspace",
      options: [cwd, label, env, ...focus],
    },
    idCommand("get", "Show a workspace", {
      name: "workspace_id",
      generators: workspaces,
    }),
    idCommand("focus", "Focus a workspace", {
      name: "workspace_id",
      generators: workspaces,
    }),
    {
      name: "rename",
      description: "Rename a workspace",
      args: [
        { name: "workspace_id", generators: workspaces },
        { name: "label", isVariadic: true },
      ],
    },
    {
      name: "report-metadata",
      description: "Report display-only workspace metadata",
      args: { name: "workspace_id", generators: workspaces },
      options: [
        { ...val("--source", "id", "Reporter id"), isRequired: true },
        ...tokens,
        seq,
        ttl,
      ],
    },
    {
      name: "close",
      description: "Close a workspace",
      args: { name: "workspace_id", generators: workspaces },
      options: [{ name: "--group", description: "Close the worktree group" }],
    },
  ],
};

const worktreeSource: Fig.Option[] = [
  { ...workspace, exclusiveOn: ["--cwd"] },
  { ...cwd, description: "Repository directory", exclusiveOn: ["--workspace"] },
];
const trust: Fig.Option = {
  name: "--trust-repository",
  description: "Trust the repository's worktree setup",
};

const worktreeCommand: Fig.Subcommand = {
  name: "worktree",
  description: "Manage Git worktree-backed workspaces",
  subcommands: [
    {
      name: "list",
      description: "List worktree workspaces",
      options: [...worktreeSource, trust],
    },
    {
      name: "create",
      description: "Create and open a Git worktree",
      options: [
        ...worktreeSource,
        val("--branch", "name", "Branch to create"),
        val("--base", "ref", "Base ref for the new branch"),
        val("--path", "path", "Worktree checkout path", {
          template: "folders",
        }),
        label,
        ...focus,
        trust,
      ],
    },
    {
      name: "open",
      description: "Open an existing Git worktree",
      options: [
        ...worktreeSource,
        {
          ...val("--path", "path", "Worktree checkout path", {
            template: "folders",
          }),
          exclusiveOn: ["--branch"],
        },
        {
          ...val("--branch", "name", "Worktree branch"),
          exclusiveOn: ["--path"],
        },
        label,
        ...focus,
        trust,
      ],
    },
    {
      name: "remove",
      description: "Remove a worktree checkout",
      options: [
        { ...workspace, isRequired: true },
        { name: "--force", description: "Remove even with local changes" },
        trust,
      ],
    },
  ],
};

const tabCommand: Fig.Subcommand = {
  name: "tab",
  description: "Manage tabs over the socket API",
  subcommands: [
    { name: "list", description: "List tabs", options: [workspace] },
    {
      name: "create",
      description: "Create a tab",
      options: [workspace, cwd, label, env, ...focus],
    },
    idCommand("get", "Show a tab", { name: "tab_id", generators: tabs }),
    idCommand("focus", "Focus a tab", { name: "tab_id", generators: tabs }),
    {
      name: "rename",
      description: "Rename a tab",
      args: [
        { name: "tab_id", generators: tabs },
        { name: "label", isVariadic: true },
      ],
    },
    idCommand("close", "Close a tab", { name: "tab_id", generators: tabs }),
  ],
};

const agentCommand: Fig.Subcommand = {
  name: "agent",
  description: "Control and inspect agent panes",
  subcommands: [
    { name: "list", description: "List agents" },
    idCommand("get", "Show an agent", agentTarget),
    {
      name: "read",
      description: "Read agent terminal output",
      args: agentTarget,
      options: readOptions(readSources),
    },
    {
      name: "send-keys",
      description: "Send key presses to an agent",
      args: [agentTarget, keys],
    },
    {
      name: "prompt",
      description: "Submit a prompt to an agent",
      args: [agentTarget, { name: "text" }],
      options: [
        {
          name: "--wait",
          description: "Wait for the first matching state after submission",
        },
        until(true),
        {
          ...timeout("Fail after this many milliseconds"),
          dependsOn: ["--wait"],
        },
      ],
    },
    {
      name: "rename",
      description: "Rename an agent",
      args: [agentTarget, { name: "name", isOptional: true }],
      options: [{ name: "--clear", description: "Clear the custom name" }],
    },
    idCommand("focus", "Focus an agent", agentTarget),
    {
      name: "wait",
      description: "Wait until an agent reaches one of the requested states",
      args: agentTarget,
      options: [
        until(),
        timeout("Fail after this many milliseconds (default: wait forever)"),
      ],
    },
    {
      name: "attach",
      description: "Attach directly to an agent terminal",
      args: agentTarget,
      options: [takeover],
    },
    {
      name: "start",
      description: "Start a supported interactive agent in an existing pane",
      args: [
        { name: "name", description: "Agent name ([a-z][a-z0-9_-]{0,31})" },
        {
          name: "agent_args",
          description: "After --: arguments for the agent",
          isOptional: true,
          isVariadic: true,
        },
      ],
      options: [
        {
          ...val("--kind", "kind", "Supported agent kind", {
            suggestions: agentKinds,
          }),
          isRequired: true,
        },
        {
          ...pane("--pane", "Existing pane at an interactive shell prompt"),
          isRequired: true,
        },
        timeout("Wait for interactive readiness (default: 30000; max: 300000)"),
      ],
    },
    {
      name: "explain",
      description: "Explain agent detection state",
      args: { ...agentTarget, isOptional: true },
      options: [
        val("--file", "path", "Explain a captured screen file instead", {
          template: "filepaths",
        }),
        val("--agent", "label", "Agent label for --file"),
        { ...json, exclusiveOn: ["-v", "--verbose"] },
        val("--format", "format", "Output format", {
          suggestions: ["text", "json"],
        }),
        {
          name: ["-v", "--verbose"],
          description: "Show detailed detection output",
          exclusiveOn: ["--json"],
        },
      ],
    },
  ],
};

const paneCommand: Fig.Subcommand = {
  name: "pane",
  description: "Control terminal panes",
  subcommands: [
    { name: "list", description: "List panes", options: [workspace] },
    {
      name: "current",
      description: "Show the current pane",
      options: paneTarget,
    },
    idCommand("get", "Show a pane", paneId),
    {
      name: "layout",
      description: "Show pane layout information",
      options: paneTarget,
    },
    {
      name: "process-info",
      description: "Show pane process information",
      options: paneTarget,
    },
    {
      name: "neighbor",
      description: "Find a pane neighbor",
      options: [direction(directions, true), ...paneTarget],
    },
    {
      name: "edges",
      description: "Show pane edge information",
      options: paneTarget,
    },
    {
      name: "focus",
      description: "Focus a neighboring pane",
      options: [direction(directions, true), ...paneTarget],
    },
    {
      name: "resize",
      description: "Resize a pane split",
      options: [
        direction(directions, true),
        val("--amount", "float", "Resize amount"),
        ...paneTarget,
      ],
    },
    {
      name: "zoom",
      description: "Toggle or set pane zoom",
      args: optionalPaneId,
      options: [
        ...paneTarget,
        {
          name: "--toggle",
          description: "Toggle zoom",
          exclusiveOn: ["--on", "--off"],
        },
        {
          name: "--on",
          description: "Zoom the pane",
          exclusiveOn: ["--toggle", "--off"],
        },
        {
          name: "--off",
          description: "Unzoom the pane",
          exclusiveOn: ["--toggle", "--on"],
        },
      ],
    },
    {
      name: "read",
      description: "Read pane terminal output",
      args: paneId,
      options: [
        ...readOptions(readSources),
        { name: "--raw", description: "Keep ANSI escape sequences" },
      ],
    },
    {
      name: "rename",
      description: "Rename a pane",
      args: [paneId, { name: "label", isOptional: true, isVariadic: true }],
      options: [{ name: "--clear", description: "Clear the custom label" }],
    },
    {
      name: "input",
      description: "Set pane input routing",
      args: optionalPaneId,
      options: [...paneTarget, { ...rightClick, isRequired: true }],
    },
    {
      name: "split",
      description: "Split a pane",
      args: optionalPaneId,
      options: [
        ...paneTarget,
        direction(splitDirections),
        ratio,
        cwd,
        env,
        rightClick,
        ...focus,
      ],
    },
    {
      name: "swap",
      description: "Swap panes",
      options: [
        direction(directions),
        ...paneTarget,
        pane("--source-pane", "First pane to swap"),
        pane("--target-pane", "Second pane to swap"),
      ],
    },
    {
      name: "move",
      description: "Move a pane",
      args: paneId,
      options: [
        {
          ...val("--tab", "tab_id", "Move into this tab", { generators: tabs }),
          exclusiveOn: ["--new-tab", "--new-workspace"],
        },
        val("--split", "direction", "Split direction in the target tab", {
          suggestions: splitDirections,
        }),
        pane("--target-pane", "Pane to split in the target tab"),
        ratio,
        {
          name: "--new-tab",
          description: "Move into a new tab",
          exclusiveOn: ["--tab", "--new-workspace"],
        },
        workspace,
        {
          name: "--new-workspace",
          description: "Move into a new workspace",
          exclusiveOn: ["--tab", "--new-tab"],
        },
        label,
        val("--tab-label", "text", "Label for the new workspace's tab"),
        ...focus,
      ],
    },
    idCommand("close", "Close a pane", paneId),
    {
      name: "send-text",
      description: "Send literal text to a pane",
      args: [paneId, { name: "text" }],
    },
    {
      name: "send-keys",
      description: "Send key presses to a pane",
      args: [paneId, keys],
    },
    {
      name: "wait-output",
      description: "Wait for matching pane output",
      args: paneId,
      options: [
        {
          ...val("--match", "text", "Match a literal substring"),
          exclusiveOn: ["--regex"],
        },
        {
          ...val("--regex", "pattern", "Match a Rust regular expression"),
          exclusiveOn: ["--match"],
        },
        val(
          "--source",
          "source",
          "Terminal snapshot source (default: recent)",
          {
            suggestions: ["visible", "recent", "recent-unwrapped"],
          }
        ),
        val("--lines", "n", "Restrict the searched snapshot to N lines"),
        timeout("Fail after this many milliseconds (default: wait forever)"),
        {
          name: "--raw",
          description: "Keep ANSI escape sequences while matching",
        },
      ],
    },
    {
      name: "run",
      description: "Run a command in a pane",
      args: [paneId, { name: "command", isVariadic: true }],
    },
    {
      name: "report-agent",
      description: "Report pane agent lifecycle state",
      args: [paneId, resumeCommand],
      options: [
        ...agentReport,
        {
          ...val("--state", "status", "Agent state", {
            suggestions: ["idle", "working", "blocked", "unknown"],
          }),
          isRequired: true,
        },
        val("--message", "text", "Status message"),
        ...agentSession,
      ],
    },
    {
      name: "report-agent-session",
      description: "Report pane agent session identity",
      args: [paneId, resumeCommand],
      options: [
        ...agentReport,
        ...agentSession,
        val("--session-start-source", "source", "What started the session"),
      ],
    },
    {
      name: "release-agent",
      description: "Release pane agent lifecycle authority",
      args: paneId,
      options: agentReport,
    },
    {
      name: "report-metadata",
      description: "Report display-only pane metadata",
      args: paneId,
      options: [
        { ...val("--source", "id", "Reporter id"), isRequired: true },
        val("--agent", "label", "Agent label"),
        val(
          "--applies-to-source",
          "id",
          "Only apply while this source reports"
        ),
        {
          ...val("--title", "text", "Pane title"),
          exclusiveOn: ["--clear-title"],
        },
        {
          name: "--clear-title",
          description: "Clear the pane title",
          exclusiveOn: ["--title"],
        },
        {
          ...val("--display-agent", "text", "Agent name to display"),
          exclusiveOn: ["--clear-display-agent"],
        },
        {
          name: "--clear-display-agent",
          description: "Clear the displayed agent name",
          exclusiveOn: ["--display-agent"],
        },
        val(
          "--state-label",
          "STATUS=TEXT",
          "Label for a state (idle, working, blocked, done, unknown)"
        ),
        { name: "--clear-state-labels", description: "Clear all state labels" },
        ...tokens,
        seq,
        ttl,
      ],
    },
  ],
};

const terminalCommand: Fig.Subcommand = {
  name: "terminal",
  description: "Attach to or observe raw terminal streams",
  subcommands: [
    {
      name: "attach",
      description: "Attach directly to a terminal stream",
      args: { name: "terminal_id", generators: terminals },
      options: [takeover],
    },
    {
      name: "session",
      description: "Work with terminal sessions",
      subcommands: [
        {
          name: "control",
          description: "Control a terminal stream",
          args: { name: "target" },
          options: [takeover, ...size],
        },
        {
          name: "observe",
          description: "Observe a terminal stream",
          args: { name: "target" },
          options: size,
        },
      ],
    },
    {
      name: "title",
      description: "Manage the outer terminal title",
      subcommands: [
        {
          name: "set",
          description: "Set the outer terminal title",
          args: { name: "title" },
        },
        { name: "clear", description: "Clear the outer terminal title" },
      ],
    },
  ],
};

const pluginCommand: Fig.Subcommand = {
  name: "plugin",
  description: "Install and run workflow plugins",
  subcommands: [
    {
      name: "install",
      description: "Install a plugin from GitHub",
      args: { name: "OWNER/REPO[/SUBDIR]" },
      options: [val("--ref", "ref", "Git ref to install"), yes],
    },
    {
      name: "uninstall",
      description: "Uninstall a plugin",
      args: { ...pluginId, description: "Plugin id or OWNER/REPO[/SUBDIR]" },
    },
    {
      name: "update",
      description: "Update GitHub-installed plugins (default: all)",
      args: { ...pluginId, isOptional: true, isVariadic: true },
      options: [yes],
    },
    {
      name: "link",
      description: "Link a local plugin",
      args: { name: "path", template: "folders" },
      options: [
        {
          name: "--disabled",
          description: "Link without enabling",
          exclusiveOn: ["--enabled"],
        },
        {
          name: "--enabled",
          description: "Link and enable",
          exclusiveOn: ["--disabled"],
        },
      ],
    },
    idCommand("unlink", "Unlink a local plugin", pluginId),
    idCommand("enable", "Enable a plugin", pluginId),
    idCommand("disable", "Disable a plugin", pluginId),
    {
      name: "list",
      description: "List installed plugins",
      options: [pluginFilter, json],
    },
    idCommand("config-dir", "Print a plugin config directory", pluginId),
    {
      name: "action",
      description: "List or invoke plugin actions",
      subcommands: [
        {
          name: "list",
          description: "List plugin actions",
          options: [pluginFilter],
        },
        {
          name: "invoke",
          description: "Invoke a plugin action",
          args: { name: "action_id" },
          options: [pluginFilter],
        },
      ],
    },
    {
      name: ["log", "logs"],
      description: "Inspect plugin command logs",
      subcommands: [
        {
          name: "list",
          description: "List plugin command logs",
          options: [pluginFilter, val("--limit", "n", "Maximum entries")],
        },
      ],
    },
    {
      name: "pane",
      description: "Manage plugin-owned panes",
      subcommands: [
        {
          name: "open",
          description: "Open a plugin pane",
          options: [
            { ...pluginFilter, description: "Plugin id", isRequired: true },
            {
              ...val("--entrypoint", "id", "Pane entrypoint"),
              isRequired: true,
            },
            val("--placement", "placement", "Where to open the pane", {
              suggestions: ["overlay", "popup", "split", "tab", "zoomed"],
            }),
            val(
              "--width",
              "size",
              "Popup width in cells or percent (e.g. 80%)"
            ),
            val("--height", "size", "Popup height in cells or percent"),
            workspace,
            pane("--target-pane", "Pane to split"),
            direction(splitDirections),
            cwd,
            env,
            ...focus,
          ],
        },
        idCommand("focus", "Focus a plugin pane", paneId),
        idCommand("close", "Close a plugin pane", paneId),
      ],
    },
  ],
};

const completionSpec: Fig.Spec = {
  name: "herdr",
  description: "Terminal workspace manager for AI coding agents",
  subcommands: [
    {
      name: ["completion", "completions"],
      description: "Generate shell completion scripts",
      args: {
        name: "shell",
        suggestions: ["bash", "elvish", "fish", "powershell", "zsh"],
      },
    },
    {
      name: "update",
      description: "Download and install the latest version",
      options: [
        { name: "--handoff", description: "Try live handoff after installing" },
      ],
    },
    {
      name: "status",
      description: "Show local client and running server status",
      options: [json],
      subcommands: [
        {
          name: "server",
          description: "Show running server status",
          options: [json],
        },
        {
          name: "client",
          description: "Show local client status",
          options: [json],
        },
      ],
    },
    {
      name: "config",
      description: "Manage local configuration",
      subcommands: [
        {
          name: "check",
          description: "Validate config.toml and print diagnostics",
        },
        { name: "reset-keys", description: "Reset custom keybindings" },
      ],
    },
    {
      name: "channel",
      description: "Manage stable and preview update channels",
      subcommands: [
        { name: "show", description: "Print the configured update channel" },
        {
          name: "set",
          description: "Choose the update channel",
          args: { name: "channel", suggestions: ["stable", "preview"] },
        },
      ],
    },
    {
      name: "machine",
      description: "Manage saved SSH machines",
      subcommands: [
        {
          name: "list",
          description: "List saved SSH machines",
          options: [json],
        },
        {
          name: "status",
          description:
            "Check saved machines without prompting for authentication",
          args: { name: "label_or_id", isOptional: true },
          options: [json],
        },
        {
          name: "reconnect",
          description:
            "Authenticate a saved machine in this terminal and verify connectivity",
          args: { name: "label_or_id" },
        },
        {
          name: "add",
          description:
            "Prepare the remote Herdr server and save an SSH machine",
          args: { name: "ssh_target" },
          options: [
            val("--label", "label", "Sidebar label (default: the SSH host)"),
            val("--remote-session", "name", "Remote session to use"),
          ],
        },
        {
          name: "rename",
          description: "Rename a saved SSH machine",
          args: { name: "profile_id" },
          options: [
            { ...val("--label", "label", "Sidebar label"), isRequired: true },
          ],
        },
        idCommand("remove", "Remove a saved SSH machine", {
          name: "profile_id",
        }),
        idCommand("enable", "Enable a saved SSH machine", {
          name: "profile_id",
        }),
        idCommand("disable", "Disable a saved SSH machine", {
          name: "profile_id",
        }),
      ],
    },
    {
      // ponytail: Windows-only --allow-unelevated-clients and the internal
      // --handoff-import/--import-exe flags are left out.
      name: "server",
      description: "Run or control the headless server",
      subcommands: [
        { name: "stop", description: "Stop the running server" },
        {
          name: "reload-config",
          description: "Reload config in the running server",
        },
        {
          name: "agent-manifests",
          description: "Show active agent detection manifests",
          options: [json],
        },
        {
          name: "update-agent-manifests",
          description: "Fetch and reload agent detection manifests",
          options: [json],
        },
        {
          name: "reload-agent-manifests",
          description: "Reload local agent detection manifest overrides",
        },
      ],
    },
    {
      name: "api",
      description: "Inspect socket API metadata and live runtime state",
      subcommands: [
        { name: "snapshot", description: "Print the live session snapshot" },
        {
          name: "schema",
          description: "Print or write the bundled API schema",
          options: [
            json,
            val("--output", "path", "Write the schema to a file", {
              template: "filepaths",
            }),
          ],
        },
      ],
    },
    workspaceCommand,
    worktreeCommand,
    tabCommand,
    {
      name: "notification",
      description: "Show Herdr notifications",
      subcommands: [
        {
          name: "show",
          description: "Show a notification",
          args: { name: "title" },
          options: [
            val("--body", "text", "Notification body"),
            val("--position", "position", "Screen position", {
              suggestions: [
                "top-left",
                "top-right",
                "bottom-left",
                "bottom-right",
              ],
            }),
            val("--sound", "sound", "Sound to play (default: none)", {
              suggestions: ["none", "done", "request"],
            }),
          ],
        },
      ],
    },
    agentCommand,
    paneCommand,
    terminalCommand,
    {
      name: "session",
      description: "Manage named persistent sessions",
      subcommands: [
        { name: "list", description: "List sessions", options: [json] },
        {
          name: "attach",
          description: "Attach to a session",
          args: { name: "name" },
        },
        {
          name: "stop",
          description: "Stop a session (use default for the default session)",
          args: { name: "name" },
          options: [json],
        },
        {
          name: "delete",
          description: "Delete a stopped session",
          args: { name: "name" },
          options: [json],
        },
      ],
    },
    {
      name: "integration",
      description: "Manage built-in agent integrations",
      subcommands: [
        {
          name: "install",
          description: "Install an integration",
          args: { name: "agent", suggestions: integrationTargets },
        },
        {
          name: "uninstall",
          description: "Uninstall an integration",
          args: { name: "agent", suggestions: integrationTargets },
        },
        {
          name: "status",
          description: "Show integration status",
          options: [
            {
              name: "--outdated-only",
              description: "Only show outdated integrations",
            },
          ],
        },
      ],
    },
    pluginCommand,
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help",
      isPersistent: true,
    },
    {
      ...val("--session", "name", "Use or create a named persistent session"),
      exclusiveOn: ["--machine"],
    },
    {
      ...val(
        "--machine",
        "label_or_id",
        "Run an API command on a saved SSH machine"
      ),
      exclusiveOn: ["--session", "--remote"],
    },
    {
      ...val(
        "--remote",
        "target",
        "Attach through SSH to a remote Herdr server"
      ),
      exclusiveOn: ["--machine"],
    },
    {
      ...val("--remote-keybindings", "mode", "Keybindings for remote attach", {
        suggestions: ["local", "server"],
      }),
      dependsOn: ["--remote"],
    },
    {
      name: "--handoff",
      description: "Opt into live handoff for remote attach (experimental)",
    },
    {
      name: "--default-config",
      description: "Print default configuration and exit",
    },
    { name: "--skill", description: "Print the agent skill file and exit" },
    { name: ["-V", "--version"], description: "Print version and exit" },
  ],
};

export default completionSpec;
