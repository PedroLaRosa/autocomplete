// Kiro CLI v3.8.2 (release manifest "latest" at desktop-release.q.us-east-1.amazonaws.com and Homebrew cask
// "kiro-cli", 2026-12-04). Source: `kiro-cli help` walked over every command of the 3.8.2 x86_64 Linux build (run
// offline), hidden commands and flags included (found from clap's "similar subcommand/argument" tips and the
// binary's strings), setting keys from `kiro-cli settings list --all --format json`, and the macOS-only voice,
// voice-serve and voice-cloud-setup commands and voice.* setting keys from the strings of the universal macOS
// binary (not run; `-i` on voice-cloud-setup is from kiro.dev cli/voice). Left out: clap's `help` subcommand and
// the Windows-only sandbox helpers. The q commands retired in 3.0
// (translate, theme, inline, dashboard, autocomplete, setup, hook, debug, internal, launch, quit, restart,
// completion) are gone.

const outputFormats: Fig.Suggestion[] = [
  { name: "plain", description: "Outputs the results as markdown" },
  { name: "json", description: "Outputs the results as JSON" },
  {
    name: "json-pretty",
    description: "Outputs the results as pretty print JSON",
  },
];

const formatOption = (description = "Output format"): Fig.Option => ({
  name: ["-f", "--format"],
  description,
  args: { name: "format", suggestions: outputFormats },
});

const scopes: Fig.Suggestion[] = [
  { name: "default", description: "The default MCP configuration" },
  { name: "workspace", description: "The current workspace" },
  { name: "global", description: "The global configuration" },
];

const engines: Fig.Suggestion[] = [
  { name: "v3", description: "V3 agent engine" },
  { name: "v2", description: "V2 agent engine" },
  {
    name: "v1",
    description: "Retired Classic interface (opens the upgrade prompt)",
  },
];

const efforts = ["low", "medium", "high", "xhigh", "max"];

const harnessOptions: Fig.Option[] = [
  {
    name: "--v3",
    description: "Launch the next generation Kiro agent (V3)",
    exclusiveOn: ["--v2", "--agent-engine"],
  },
  {
    name: "--v2",
    description: "Use the V2 agent engine",
    exclusiveOn: ["--v3", "--agent-engine", "--legacy-ui"],
  },
];

// Accepted both at the root and on `kiro-cli chat`
const uiOptions: Fig.Option[] = [
  {
    name: "--tui",
    description: "Launch chat in the new terminal UI",
  },
  {
    name: ["--legacy-ui", "--classic"],
    description: "Retired Classic interface: shows the upgrade prompt",
    deprecated: true,
    exclusiveOn: ["--v2"],
  },
];

const agentOption = (description = "Agent to use"): Fig.Option => ({
  name: "--agent",
  description,
  args: { name: "agent" },
});

const modelOption: Fig.Option = {
  name: "--model",
  description: "Model for this session",
  args: { name: "model" },
};

const effortOption: Fig.Option = {
  name: "--effort",
  description: "Initial reasoning effort level",
  args: { name: "level", suggestions: efforts },
};

const trustOptions: Fig.Option[] = [
  {
    name: ["-a", "--trust-all-tools"],
    description: "Allow the model to use any tool without confirmation",
  },
  {
    name: "--trust-tools",
    description:
      "Trust only these tools (comma-separated names, @server, @server/tool, @builtin or patterns; empty for none)",
    args: { name: "tools" },
  },
];

// Accepted both at the root and on `kiro-cli chat`
const sessionOptions: Fig.Option[] = [
  {
    name: ["-r", "--resume"],
    description: "Resume the most recent conversation from this directory",
  },
  {
    name: "--resume-id",
    description: "Resume a specific local or cloud session by its ID",
    args: { name: "session_id" },
  },
  {
    name: "--cloud",
    description: "Run this session in a cloud sandbox (V3 only)",
  },
  {
    name: "--repo",
    description:
      "Repository to open in a cloud session, as name or owner/name (comma-separated for several)",
    dependsOn: ["--cloud"],
    args: { name: "repo" },
  },
];

const resumePickerDescription =
  "Interactively select a conversation to resume from this directory";

const chatOptions: Fig.Option[] = [
  ...harnessOptions,
  ...uiOptions,
  ...sessionOptions,
  { name: "--resume-picker", description: resumePickerDescription },
  {
    name: "--agent-engine",
    description: "Agent engine for this session",
    exclusiveOn: ["--v2", "--v3"],
    args: { name: "engine", suggestions: engines },
  },
  agentOption(),
  {
    ...agentOption("Old name of --agent (context profile)"),
    name: "--profile",
    hidden: true,
  },
  modelOption,
  effortOption,
  ...trustOptions,
  {
    name: ["--no-interactive", "--non-interactive"],
    description: "Print the first response to STDOUT without interactive mode",
  },
  {
    name: "--trust-workspace",
    description:
      'Skip the "Trust this workspace?" prompt for this launch only (V3 only)',
  },
  {
    name: "--sessions",
    description: "Launch straight into the session dashboard (V3 only)",
  },
  {
    name: ["-l", "--list-sessions"],
    description: "List all saved chat sessions for the current directory",
  },
  {
    name: "--all-cwds",
    description: "With --list-sessions: span every workspace (local stores)",
    dependsOn: ["--list-sessions"],
  },
  {
    name: "--classic-only",
    description: "With --list-sessions: list only classic (v1) sessions",
    hidden: true,
    dependsOn: ["--list-sessions"],
  },
  {
    name: ["-d", "--delete-session"],
    description: "Delete a saved chat session by ID",
    args: { name: "session_id" },
  },
  {
    name: "--session-source",
    description: "Target only the v1 or v2 store for --delete-session",
    dependsOn: ["--delete-session"],
    args: { name: "store", suggestions: ["v1", "v2"] },
  },
  {
    name: "--list-models",
    description: "List available models and exit",
  },
  formatOption("Output format for --list-models and --list-sessions"),
  {
    name: "--mode",
    description: "V3 session mode",
    args: {
      name: "mode",
      suggestions: [
        { name: "default", description: "Default mode" },
        { name: "spec", description: "Spec-driven development" },
        { name: "vibe", description: "Alias of default", hidden: true },
      ],
    },
  },
  {
    name: "--output-format",
    description:
      "Response stream format (stream-json implies --no-interactive)",
    args: {
      name: "format",
      suggestions: [
        { name: "text", description: "Human-readable text (default)" },
        {
          name: "stream-json",
          description: "The run's ACP events as JSON Lines on stdout",
        },
      ],
    },
  },
  {
    name: "--sandbox",
    description: "Enable the configured local sandbox for this headless run",
    hidden: true,
  },
  {
    name: "--require-mcp-startup",
    description: "Exit with code 3 if any enabled MCP server fails to start",
  },
  {
    name: ["-w", "--wrap"],
    description: "Line wrapping mode (default: auto-detect)",
    args: {
      name: "mode",
      suggestions: [
        { name: "always", description: "Always wrap at terminal width" },
        { name: "never", description: "Never wrap (raw output)" },
        { name: "auto", description: "Auto-detect based on output target" },
      ],
    },
  },
];

// ponytail: static list from `kiro-cli settings list --all --format json` (3.8.2)
const settingKeys: Fig.Suggestion[] = [
  ["telemetry.enabled", "Enable/disable telemetry collection (boolean)"],
  [
    "app.warnOnElevatedPrivileges",
    "Warn when execution sessions run as root or Administrator (boolean, default: true)",
  ],
  ["telemetryClientId", "Legacy client identifier for telemetry (string)"],
  [
    "codeWhisperer.shareCodeWhispererContentWithAWS",
    "Share content with CodeWhisperer service (boolean)",
  ],
  [
    "chat.enableThinking",
    "Enable thinking tool for complex reasoning (boolean)",
  ],
  ["chat.enableKnowledge", "Enable knowledge base functionality (boolean)"],
  [
    "chat.enableCodeIntelligence",
    "Enable code intelligence with LSP integration (boolean)",
  ],
  [
    "knowledge.defaultIncludePatterns",
    "Default file patterns to include in knowledge base (array)",
  ],
  [
    "knowledge.defaultExcludePatterns",
    "Default file patterns to exclude from knowledge base (array)",
  ],
  [
    "knowledge.maxFiles",
    "Maximum number of files for knowledge indexing (number)",
  ],
  ["knowledge.chunkSize", "Text chunk size for knowledge processing (number)"],
  ["knowledge.chunkOverlap", "Overlap between text chunks (number)"],
  ["knowledge.indexType", "Type of knowledge index to use (string)"],
  [
    "chat.skimCommandKey",
    "Key binding for fuzzy search command (single character)",
  ],
  [
    "chat.autocompletionKey",
    "Key binding for autocompletion hint acceptance (single character)",
  ],
  ["chat.enableTangentMode", "Enable tangent mode feature (boolean)"],
  [
    "chat.tangentModeKey",
    "Key binding for tangent mode toggle (single character)",
  ],
  ["chat.enableSubagent", "Enable subagent feature (boolean)"],
  [
    "chat.delegateModeKey",
    "Key binding for delegate command (single character)",
  ],
  [
    "introspect.tangentMode",
    "Auto-enter tangent mode for introspect questions (boolean)",
  ],
  [
    "introspect.progressiveMode",
    "Use progressive loading instead of semantic search for introspect (boolean)",
  ],
  ["chat.greeting.enabled", "Show greeting message on chat start (boolean)"],
  ["api.timeout", "API request timeout in seconds (number)"],
  [
    "api.streamIdleSoftTimeout",
    "Stream idle soft timeout in seconds; warn after this much stream silence (number)",
  ],
  [
    "api.streamIdleHardTimeout",
    "Stream idle hard timeout in seconds; abandon the stream after this much silence (number)",
  ],
  [
    "api.subagentTimeout",
    "Per-subagent idle deadline in seconds; resets on that child's progress; 0 disables (number)",
  ],
  ["chat.editMode", "Enable edit mode for chat interface (boolean)"],
  ["chat.enableNotifications", "Enable desktop notifications (boolean)"],
  [
    "chat.notificationMethod",
    "Notification method: 'auto', 'bel', 'osc9' (string)",
  ],
  ["api.oidc.scopePrefix", "OIDC scope prefix (string)"],
  ["api.codewhisperer.service", "CodeWhisperer service endpoint URL (string)"],
  ["api.krs.service", "KRS endpoint override (JSON object)"],
  ["api.cps.service", "CPS endpoint override (JSON object)"],
  ["api.q.service", "Q service endpoint URL (string)"],
  [
    "api.kiroauth.service",
    "Kiro auth service endpoint; a non-prod browser sign-in also needs auth.portalUrl or KIRO_AUTH_PORTAL_URL set to the matching portal (string)",
  ],
  [
    "auth.portalUrl",
    "Browser sign-in portal URL, https only; an administrator policy or managed setting, then KIRO_AUTH_PORTAL_URL, take precedence (string)",
  ],
  ["mcp.initTimeout", "MCP server initialization timeout (number)"],
  ["mcp.noInteractiveTimeout", "Non-interactive MCP timeout (number)"],
  ["mcp.loadedBefore", "Track previously loaded MCP servers (boolean)"],
  [
    "chat.enableContextUsageIndicator",
    "Show context usage percentage in prompt (boolean)",
  ],
  ["chat.defaultModel", "Default AI model for conversations (string)"],
  [
    "chat.disableMarkdownRendering",
    "Disable markdown formatting in chat (boolean)",
  ],
  ["chat.defaultAgent", "Default agent configuration (string)"],
  [
    "chat.disableAutoCompaction",
    "Disable automatic conversation summarization (boolean)",
  ],
  [
    "compaction.autoCompactionThreshold",
    "Context usage percentage that triggers automatic compaction; requires KAS engine ([0, 100], current default: 80; active range is advertised by KAS)",
  ],
  [
    "compaction.excludeContextWindowPercent",
    "Percentage of context window to exclude from compaction ([0, 100])",
  ],
  [
    "compaction.excludeMessages",
    "Minimum message pairs to exclude from compaction (number)",
  ],
  ["chat.enableHistoryHints", "Show conversation history hints (boolean)"],
  [
    "chat.enablePromptHints",
    "Show rotating prompt hints on empty input (boolean)",
  ],
  ["chat.enableTodoList", "Enable the todo list feature (boolean)"],
  ["chat.enableCheckpoint", "Enable the checkpoint feature (boolean)"],
  [
    "chat.enableDelegate",
    "Enable the delegate tool for subagent management (boolean)",
  ],
  [
    "chat.uiMode",
    "UI mode: 'lite' or 'tui' for modern sessions; 'structured' for classic structured output (string)",
  ],
  ["chat.diffTool", "External diff tool command (string)"],
  ["chat.ui", "Chat UI mode: 'legacy' or 'tui' (string)"],
  [
    "cleanup.periodDays",
    "Days after which old conversations and data are deleted (number)",
  ],
  [
    "chat.disableGranularTrust",
    "Disable granular trust options for tool permissions (boolean)",
  ],
  ["app.disableAutoupdates", "Disable automatic updates on startup (boolean)"],
  ["install.releaseUrl", "Base URL that updates are downloaded from (string)"],
  [
    "hooks.showStatus",
    "Show hook execution status messages (boolean, default: true)",
  ],
  [
    "chat.autoExpandToolOutput",
    "Always show full tool output inline without truncation (boolean)",
  ],
  [
    "chat.disableTrustAllConfirmation",
    "Skip the trust-all-tools confirmation gate on startup (boolean)",
  ],
  ["toolSearch.enabled", "Enable tool search for MCP tool discovery (boolean)"],
  [
    "toolSearch.minPct",
    "Minimum context window percentage of MCP tool specs to activate tool search (number, e.g. 5 for 5%)",
  ],
  [
    "toolSearch.minTokens",
    "Minimum MCP tool spec token count to activate tool search (number)",
  ],
  [
    "chat.disableWrap",
    "Disable line wrapping in chat output; long lines soft-wrap visually but remain single logical lines for copy-paste (boolean)",
  ],
  [
    "chat.preserveScrollback",
    "Repaint only the viewport instead of clearing terminal scrollback on full redraws, on every surface; the left status bar spans only the repainted rows, so it stops short on taller messages (boolean, default: true)",
  ],
  [
    "chat.startFullscreen",
    "Start interactive TUI sessions in fullscreen mode (boolean)",
  ],
  [
    "chat.fullscreenWheelRows",
    "Rows the fullscreen TUI transcript moves per mouse wheel event: 1, 2, or 3 (number, default: 2)",
  ],
  [
    "chat.fullscreenCopyOnSelect",
    "Copy dragged text in the fullscreen TUI; off leaves copying to the terminal (boolean, default: true)",
  ],
  [
    "chat.modelDefaults",
    "Per-model additional field defaults (object of model ID → overrides)",
  ],
  [
    "chat.disabledModelFallbacks",
    "Models whose fallback the user switched off, per profile (object of profile ARN → model IDs)",
  ],
  ["chat.spinnerVerbs", "Custom spinner verb configuration (object)"],
  ["chat.enableCustomSpinnerVerbs", "Enable custom spinner verbs (boolean)"],
  ["chat.verbosity.lite", "Lite UI verbosity configuration (object)"],
  ["chat.verbosity.tui", "TUI verbosity configuration (object)"],
  ["chat.tools.filters", "Legacy tool visibility filters (object)"],
  ["chat.tools.showReasoning", "Show tool reasoning (boolean)"],
  ["chat.tools.argsMode", "Tool argument display mode (string)"],
  ["chat.tools.showElapsed", "Show elapsed tool time (boolean)"],
  ["chat.tools.argsMaxLines", "Maximum displayed tool argument lines (number)"],
  ["chat.tools.outputMaxLines", "Maximum displayed tool output lines (number)"],
  [
    "chat.tools.argsMaxChars",
    "Maximum displayed tool argument characters (number)",
  ],
  [
    "chat.tools.outputMaxChars",
    "Maximum displayed tool output characters (number)",
  ],
  [
    "chat.tools.persistOutput",
    "Keep completed tool output in scrollback (boolean)",
  ],
  ["chat.tools.showWriteDiffs", "Show diffs for file writes (boolean)"],
  ["chat.showTasks", "Show task progress (boolean)"],
  ["chat.subagent.showPipeline", "Show subagent pipeline (boolean)"],
  ["chat.subagent.showPrompts", "Show subagent prompts (boolean)"],
  ["chat.subagent.showRoles", "Show subagent roles (boolean)"],
  ["chat.subagent.showDeps", "Show subagent dependencies (boolean)"],
  ["chat.subagent.showResponses", "Show subagent responses (boolean)"],
  ["chat.statusLine.tui", "TUI status-line visibility overrides (object)"],
  ["chat.statusLine.lite", "Lite status-line visibility overrides (object)"],
  [
    "chat.keybindings.toggleSessionDashboard",
    "Key binding to toggle the session dashboard (string)",
  ],
  [
    "chat.keybindings.moveToBackground",
    "Key binding to move a running command to the background (string)",
  ],
  [
    "chat.notificationSound",
    "Play Kiro's tone with each notification (boolean, default: true)",
  ],
  [
    "chat.keybindings.viewDiagram",
    "Key binding to open a Mermaid diagram too wide for the terminal (string)",
  ],
  ["chat.sessionDashboard.groupBy", "Session dashboard grouping mode (string)"],
  ["chat.sessionDashboard.sortBy", "Session dashboard sorting mode (string)"],
  ["chat.sessionDashboard.scope", "Session dashboard directory scope (string)"],
  [
    "chat.memories.scope",
    "Scopes the /memories list shows: 'global', 'repo', 'other' (array)",
  ],
  ["chat.memories.sortBy", "/memories list sort key (string)"],
  [
    "chat.memories.sortDirection",
    "/memories list sort direction: 'desc' or 'asc' (string)",
  ],
  [
    "chat.sessionDashboard.indexResponses",
    "Index assistant responses for session search (boolean)",
  ],
  [
    "chat.modelPicker.sortBy",
    "Model picker sort: 'last-used', 'cost' or 'company' (string)",
  ],
  [
    "chat.modelPicker.lastUsed",
    "Model picker record of explicit picks, model id to epoch ms (object)",
  ],
  [
    "chat.modelPicker.hiddenModels",
    "Model ids the /model picker leaves out (array of strings)",
  ],
  [
    "chat.enableInfraSafetyMonitor",
    "Enable infrastructure safety monitoring (boolean)",
  ],
  [
    "chat.enableInfraSafetyEnforce",
    "Enable infrastructure safety enforcement (boolean)",
  ],
  [
    "trust.classifier.shadow",
    "Run the permission classifier in shadow mode beside approval prompts on internal nightly builds (boolean, default true)",
  ],
  [
    "trust.classifier.shadowLogPath",
    "Append classifier shadow-mode records to this JSONL file (string path, default off)",
  ],
  [
    "chat.workflowMonitor.mouseEnabled",
    "Enable workflow monitor mouse controls (boolean)",
  ],
  [
    "chat.workflow.continueInterrupted",
    "Continue interrupted workflows after reconnecting (boolean)",
  ],
  [
    "chat.specReview.mouseEnabled",
    "Enable spec review mouse controls (boolean)",
  ],
  [
    "chat.turnUsage.thisTurn",
    "Show this turn's credit usage in the turn summary line (boolean, default: true)",
  ],
  [
    "chat.turnUsage.thisSession",
    "Show the session's cumulative credit usage in the turn summary line (boolean, default: true)",
  ],
  [
    "chat.turnUsage.time",
    "Show the turn duration in the turn summary line (boolean, default: true)",
  ],
  [
    "chat.keybindings.cancelStream",
    "V2 TUI keybinding to cancel streaming response. Syntax: 'esc', 'ctrl+c', 'ctrl+shift+q' (string, default: 'esc')",
  ],
  [
    "chat.keybindings.closeMenu",
    "V2 TUI keybinding to close slash command menus and panels. Syntax: 'esc', 'ctrl+c', 'ctrl+shift+q' (string, default: 'esc')",
  ],
  [
    "chat.keybindings.quit",
    "V2 TUI keybinding to quit CLI. Double-press still required. Syntax: 'ctrl+c', 'ctrl+q' (string, default: 'ctrl+c')",
  ],
  [
    "chat.agentEngine",
    "Default agent engine: 'v1', 'v2', or 'v3', where 'v1' asks to upgrade from Classic interactively and takes the headless default otherwise (string, default: v3 interactively where it can run, v2 with --no-interactive or piped stdin; `kiro-cli chat --help` lists the exceptions)",
  ],
  [
    "acp.agentEngine",
    "Agent engine for `kiro-cli acp`: 'v2' or 'v3', where 'v1' runs v2 (string, default: v3, or v2 for v2-only launch flags, ACP clients known to need it, and systems that cannot run v3)",
  ],
  [
    "chat.allowAnimations",
    "Enable animated spinners and progress indicators (boolean)",
  ],
  [
    "chat.allowAsciiArt",
    "Enable Unicode/braille symbols and decorative art (boolean)",
  ],
  ["chat.allowIcons", "Show status indicator icons (boolean)"],
  [
    "chat.screenReader",
    "Keep the hidden cursor on streaming replies for screen readers: 'auto' (on if VoiceOver is running on a local Mac when auto first takes effect, usually at startup, or when /settings display opens; checked once), 'on', or 'off' (string, default: 'auto')",
  ],
  [
    "chat.hasSeenLogo",
    "Whether the braille logo has been shown on first launch (boolean)",
  ],
  [
    "chat.showThinking",
    "Show thinking/reasoning blocks in chat output (boolean, default: false; startup-only)",
  ],
  [
    "chat.showThinkingTips",
    "Show a feature tip below the thinking indicator while waiting (boolean, default: true)",
  ],
  [
    "chat.terminalTitle",
    "Set terminal window/tab title to current session info (boolean, default: false)",
  ],
  [
    "chat.historyMode",
    "Prompt history scope: 'session' (per-session) or 'global' (shared across sessions) (string)",
  ],
  ["chat.outputStyle", "Prompt-scoped KAS response style (string)"],
  [
    "chat.defaultInterruptBehavior",
    "Default follow-up delivery mode for new chat sessions: 'steer' or 'queue' (string)",
  ],
  [
    "chat.keybindings.toggleInterruptBehavior",
    "Key binding to toggle follow-up delivery mode (string, default: ctrl+s)",
  ],
  [
    "chat.disableInheritingDefaultResources",
    "Disable inheriting default resources — global/workspace steering, skills, and project marker files like AGENTS.md — in custom (user-defined) agents (boolean, default: false)",
  ],
  [
    "chat.enableAutoAgentUpgrade",
    "Auto-upgrade V2 agent configs, workspace and global, to the V3 format on V3 launches (boolean, default: true). When false, interactive V3 launches show a notice while any are pending",
  ],
  [
    "chat.enableWorkflows",
    "Enable workflows feature when available in the KAS engine (boolean)",
  ],
  [
    "chat.workflowLaunch",
    "Workflow use for new KAS workflow sessions: when-asked, large-tasks, or delegate-all (string)",
  ],
  [
    "chat.enableMainAgentSubagentTool",
    "Legacy setting with no effect: while workflows is enabled, chat delegates only through workflows (boolean)",
  ],
  [
    "chat.highPerformanceMode",
    "Stream content updates at up to 120 Hz instead of the default 16 ms cadence; higher CPU while streaming (boolean)",
  ],
  [
    "chat.enableC2s",
    "Kiro Code Analysis (Code-to-Spec) on the KAS engine where the rollout reaches, on by default; set false to turn it off (boolean)",
  ],
  [
    "chat.enableSessionRecap",
    "Show a short recap above the prompt when you return to the terminal after 3 minutes away; off by default, each recap is a billed model call, and requires the KAS engine (boolean)",
  ],
  [
    "chat.enableCodeReview",
    "Kiro Code Review and /review on the KAS engine where the rollout reaches; off by default, set true to turn it on; takes effect the next time Kiro starts (boolean)",
  ],
  [
    "memory.mode",
    "Default memory access for new sessions: read_write, read_only, or disabled; requires the KAS engine (string)",
  ],
  [
    "memory.reflection",
    "Automatic memory updates for new sessions; takes effect only with read_write access (boolean)",
  ],
  ["voice.language", "Voice language for transcription (string)"],
  ["voice.modelSize", "Whisper model size for voice transcription (string)"],
  // macOS only (in the macOS binary's setting table, not listed on Linux)
  [
    "voice.silenceTimeout",
    "Silence timeout in seconds for voice recording (number, default: 5)",
  ],
  [
    "voice.partialPause",
    "Pause duration in ms to trigger partial transcription (number, default: 500)",
  ],
  [
    "voice.maxSessionTime",
    "Maximum session time in seconds for voice recording (number)",
  ],
  ["voice.serverUrl", "Voice server URL for remote transcription (string)"],
  [
    "voice.backend",
    "Speech-to-text backend: local (on-device Whisper) or kiro (Kiro Voice) (string, default: local)",
  ],
  [
    "voice.autoSubmit",
    "Auto-submit voice transcription without review (boolean, default: true)",
  ],
].map(([name, description]) => ({ name, description }));

const silentOption: Fig.Option = {
  name: ["-s", "--silent"],
  description: "Suppress status messages",
};

const integrationAction = (
  name: string,
  description: string,
  options: Fig.Option[]
): Fig.Subcommand => ({
  name,
  description,
  options,
  subcommands: [
    {
      name: "kiro-command-router",
      description: "Route the kiro command between CLI and IDE",
    },
  ],
});

const forceOption = (description: string): Fig.Option => ({
  name: "--force",
  description,
});

const nameOption = (description = "Server name"): Fig.Option => ({
  name: "--name",
  description,
  args: { name: "name" },
});

// Older releases took the agent name as -n/--name; still accepted
const legacyAgentNameOption: Fig.Option = {
  ...nameOption("Agent name (same as the positional argument)"),
  name: ["-n", "--name"],
  hidden: true,
};

const mcpScopeOption: Fig.Option = {
  name: "--scope",
  description: "Scope (only meaningful without --agent)",
  args: { name: "scope", suggestions: scopes },
};

const scopeArg: Fig.Arg = {
  name: "scope",
  isOptional: true,
  suggestions: scopes,
};

const settingsFileOptions = (verb: string): Fig.Option[] => [
  {
    name: "--global",
    description: `${verb} the global settings file (default)`,
    exclusiveOn: ["--workspace"],
  },
  {
    name: "--workspace",
    description: `${verb} the current workspace's settings file`,
    exclusiveOn: ["--global"],
  },
];

const ignoredArgs: Fig.Arg = {
  name: "args",
  description: "Ignored",
  isOptional: true,
  isVariadic: true,
};

const daemonStopOptions: Fig.Option[] = [
  {
    name: "--yes",
    description: "End the sessions that are not quiet without asking",
  },
  {
    name: "--now",
    description:
      "End the sessions that are not quiet without asking or waiting for running work",
  },
];

const waitPidOption = (description: string): Fig.Option => ({
  name: "--wait-pid",
  description,
  args: { name: "pid" },
});

// Top-level and under the hidden `kiro-cli user` group
const accountCommands: Fig.Subcommand[] = [
  {
    name: "login",
    description: "Sign in with Builder ID, Identity Center or social login",
    options: [
      {
        name: "--license",
        description: "License type",
        args: {
          name: "license",
          suggestions: [
            { name: "free", description: "Free license with Builder ID" },
            { name: "pro", description: "Pro license with Identity Center" },
          ],
        },
      },
      {
        name: "--identity-provider",
        description: "Identity provider URL (for Identity Center)",
        args: { name: "url" },
      },
      {
        name: "--region",
        description: "AWS region (for Identity Center)",
        args: { name: "region" },
      },
      {
        name: "--social",
        description: "Social provider",
        args: { name: "provider", suggestions: ["google", "github"] },
      },
      {
        name: "--use-device-flow",
        description: "Always use the OAuth device flow (for remote/SSH hosts)",
      },
    ],
  },
  {
    name: "logout",
    description: "Sign out and clear authentication credentials",
  },
  {
    name: "whoami",
    description: "Display the current user and authentication status",
    options: [formatOption()],
  },
  {
    name: "profile",
    description: "Show the profile associated with this Identity Center user",
  },
];

const completion: Fig.Spec = {
  name: "kiro-cli",
  description: "Kiro agent in your terminal",
  subcommands: [
    {
      name: "chat",
      description: "Start an interactive chat session (the default command)",
      options: chatOptions,
      args: {
        name: "input",
        description: "The first question to ask",
        isOptional: true,
      },
    },
    {
      name: "agent",
      description: "Manage agent configurations",
      subcommands: [
        {
          name: "list",
          description:
            "List the available agents (local agents only from their directory)",
        },
        {
          name: "create",
          description: "Create an agent config (default: global directory)",
          options: [
            {
              name: ["-d", "--directory"],
              description: "Where to save the agent (default: global)",
              args: {
                name: "directory",
                template: "folders",
                suggestions: ["workspace", "global"],
              },
            },
            {
              name: ["-f", "--from"],
              description: "Agent to use as the starting point",
              args: { name: "agent" },
            },
            legacyAgentNameOption,
          ],
          args: { name: "name", isOptional: true },
        },
        {
          name: "edit",
          description: "Edit an existing agent config",
          options: [
            {
              name: "--path",
              description: "Path to the agent config file to edit",
              args: { name: "path", template: "filepaths" },
            },
            legacyAgentNameOption,
          ],
          args: { name: "name", isOptional: true },
        },
        {
          name: "validate",
          description: "Validate a config with the given path",
          options: [
            {
              name: ["-p", "--path"],
              description: "Path to the agent config",
              isRequired: true,
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
        {
          name: "migrate",
          description: "Migrate profiles to agents (may overwrite agents)",
          options: [forceOption("Overwrite existing agents")],
        },
        {
          name: "upgrade",
          description:
            "Upgrade the agent configs in a directory to the universal format",
          options: [
            {
              name: "--dry-run",
              description: "Report what would change without writing",
            },
            {
              name: "--no-backup",
              description: "Don't save each original as <name>.json.bak",
            },
          ],
          args: { name: "directory", template: "folders" },
        },
        {
          name: "set-default",
          description: "Define a default agent to use when chat launches",
          options: [legacyAgentNameOption],
          args: { name: "name", isOptional: true },
        },
      ],
    },
    {
      name: "acp",
      description: "Start an Agent Client Protocol server for an editor",
      hidden: true,
      options: [
        {
          name: "--agent-engine",
          description:
            "Agent engine for the server (overrides acp.agentEngine)",
          args: {
            name: "engine",
            suggestions: [
              { name: "v3", description: "V3 agent engine" },
              { name: "v2", description: "V2 agent engine" },
              { name: "v1", description: "Runs v2" },
            ],
          },
        },
        {
          name: ["--auth-method", "--authMethod"],
          description: "Who answers access-token requests (V3 only)",
          args: {
            name: "method",
            suggestions: [
              { name: "cli", description: "Your Kiro CLI login (default)" },
              { name: "client", description: "The ACP client" },
            ],
          },
        },
        {
          name: "--login",
          description: "Log in interactively, then exit",
        },
        agentOption("Agent for the first session (V2 only)"),
        {
          ...modelOption,
          description: "Model for the first session (V2 only)",
        },
        {
          ...effortOption,
          description: "Initial reasoning effort level (V2 only)",
        },
        ...trustOptions,
      ],
    },
    {
      name: "acp-client",
      description: "ACP test client",
      hidden: true,
      options: [
        {
          name: "--agent",
          description: "Path to the ACP agent executable",
          isRequired: true,
          args: { name: "agent", template: "filepaths" },
        },
      ],
    },
    {
      name: "crew",
      description: "Launch Kiro Crew, installing it if needed",
      options: [
        {
          name: ["-y", "--yes"],
          description: "Install Crew without prompting",
        },
      ],
      args: {
        name: "crew_arguments",
        description: "Arguments forwarded to Crew",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: ["update", "upgrade"],
      description: "Check for and install updates",
      options: [
        {
          name: "--check",
          description: "Only check for updates without installing",
        },
        forceOption("Install even if already on the latest version"),
        {
          name: "--channel",
          description:
            "Follow this release channel from now on, starting with its latest release",
          hidden: true,
          args: { name: "channel", suggestions: ["stable", "nightly"] },
        },
        {
          name: ["-y", "--non-interactive"],
          description: "Has no effect: update never prompts",
          hidden: true,
          deprecated: true,
        },
      ],
    },
    {
      name: "uninstall",
      description: "Uninstall Kiro CLI",
      options: [
        {
          name: ["-y", "--no-confirm"],
          description: "Uninstall without asking for confirmation",
        },
      ],
    },
    {
      name: ["integrations", "integration"],
      description: "Manage system integrations (macOS and Linux)",
      subcommands: [
        integrationAction("install", "Install an integration", [silentOption]),
        integrationAction("uninstall", "Uninstall an integration", [
          silentOption,
        ]),
        integrationAction("reinstall", "Reinstall an integration", [
          silentOption,
        ]),
        integrationAction("status", "Check integration status", [
          formatOption(),
        ]),
      ],
    },
    ...accountCommands,
    {
      name: "user",
      description: "Account commands, the same as the top-level ones",
      hidden: true,
      subcommands: accountCommands,
    },
    {
      name: ["settings", "setting"],
      description: "Manage kiro-cli configuration settings",
      subcommands: [
        {
          name: "open",
          description: "Open the settings file in the default editor",
          options: settingsFileOptions("Open"),
        },
        {
          name: "list",
          description: "List configured settings",
          options: [
            {
              name: "--all",
              description: "List all available settings with descriptions",
            },
            formatOption(),
            {
              name: ["-s", "--state"],
              description: "List state instead of settings",
              hidden: true,
            },
          ],
        },
      ],
      options: [
        {
          name: ["-d", "--delete"],
          description: "Delete a setting",
        },
        formatOption(),
        ...settingsFileOptions("Set or delete in"),
      ],
      args: [
        { name: "key", isOptional: true, suggestions: settingKeys },
        { name: "value", isOptional: true },
      ],
    },
    {
      name: ["diagnostic", "diagnostics"],
      description: "Generate a system information report",
      options: [formatOption(), forceOption("Force limited diagnostic output")],
    },
    {
      name: "doctor",
      description: "Removed in 3.0: use diagnostic or issue",
      deprecated: true,
      args: ignoredArgs,
    },
    {
      name: "serve",
      description: "Removed: use acp",
      hidden: true,
      deprecated: true,
      args: ignoredArgs,
    },
    {
      name: "init",
      description:
        "Accept and ignore the init calls of leftover autocomplete shell integration",
      hidden: true,
      args: ignoredArgs,
    },
    {
      name: "issue",
      description: "Create a GitHub issue for feedback or bug reports",
      options: [
        {
          name: ["-f", "--force"],
          description: "Force issue creation",
        },
      ],
      args: {
        name: "description",
        description: "Issue description",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "version",
      description: "Display version information and changelog",
      options: [
        {
          name: "--changelog",
          description:
            "Show the changelog (--changelog=all for all versions, --changelog=x.x.x for one)",
          requiresSeparator: true,
          args: { name: "version", isOptional: true, suggestions: ["all"] },
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage Model Context Protocol (MCP) servers",
      subcommands: [
        {
          name: "add",
          description: "Add or replace a configured server",
          options: [
            nameOption(
              "Server name (optional with a registry: shows an interactive menu)"
            ),
            {
              name: "--command",
              description: "Launch command for a stdio server",
              exclusiveOn: ["--url"],
              args: { name: "command" },
            },
            {
              name: "--args",
              description:
                "Launch command arguments (repeat, comma-separate or pass a JSON array)",
              isRepeatable: true,
              args: { name: "args" },
            },
            {
              name: "--url",
              description: "Endpoint of an HTTP server",
              exclusiveOn: ["--command"],
              args: { name: "url" },
            },
            {
              name: "--oauth-mode",
              description: "How the Kiro agent gets the server's access token",
              dependsOn: ["--url"],
              args: {
                name: "mode",
                suggestions: [
                  {
                    name: "browser",
                    description: "A browser sign-in to the server",
                  },
                  {
                    name: "enterprise",
                    description: "Only the organization sign-in",
                  },
                  {
                    name: "auto",
                    description:
                      "Organization sign-in when supported, else browser",
                  },
                ],
              },
            },
            {
              name: "--oauth-client-id",
              description:
                "Kiro's client ID at the server's authorization server",
              dependsOn: ["--url"],
              args: { name: "id" },
            },
            mcpScopeOption,
            agentOption("Add the server to this agent's configuration"),
            {
              name: "--env",
              description: "Environment variables (key1=value1,key2=value2)",
              args: { name: "env" },
            },
            {
              name: "--timeout",
              description: "Launch timeout in milliseconds",
              args: { name: "ms" },
            },
            { name: "--disabled", description: "Add the server disabled" },
            forceOption("Overwrite an existing server with the same name"),
          ],
        },
        {
          name: ["remove", "rm"],
          description: "Remove a server from the MCP configuration",
          options: [
            { ...nameOption(), isRequired: true },
            mcpScopeOption,
            agentOption("Remove the server from this agent's configuration"),
          ],
        },
        {
          name: "list",
          description: "List configured servers",
          args: scopeArg,
        },
        {
          name: "import",
          description: "Import server configuration from another file",
          options: [
            {
              name: "--file",
              description: "Configuration file",
              isRequired: true,
              args: { name: "file", template: "filepaths" },
            },
            forceOption("Overwrite existing servers with the same name"),
          ],
          args: scopeArg,
        },
        {
          name: "status",
          description: "Get the status of a configured server",
          options: [{ ...nameOption(), isRequired: true }],
        },
        {
          name: "idp",
          description: "Manage the organization sign-in for HTTP MCP servers",
          subcommands: [
            {
              name: "setup",
              description: "Store the organization's identity provider",
              options: [
                {
                  name: "--issuer",
                  description: "Identity provider issuer URL",
                  isRequired: true,
                  args: { name: "url" },
                },
                {
                  name: "--client-id",
                  description: "Client ID registered for Kiro at the provider",
                  isRequired: true,
                  args: { name: "id" },
                },
                nameOption("Display name (default: the issuer's host)"),
                {
                  name: "--authorization-endpoint",
                  description: "Authorization endpoint (no discovery metadata)",
                  args: { name: "url" },
                },
                {
                  name: "--token-endpoint",
                  description: "Token endpoint (no discovery metadata)",
                  args: { name: "url" },
                },
                forceOption("Replace an organization sign-in already set up"),
              ],
            },
            {
              name: "show",
              description: "Show the configured identity provider",
            },
            {
              name: "remove",
              description: "Delete the stored identity provider",
            },
          ],
        },
      ],
    },
    {
      name: "powers",
      description: "Manage Powers (install and uninstall plugins)",
      subcommands: [
        {
          name: "install",
          description: "Install a power by name or local path",
          args: {
            name: "name_or_path",
            description: "Catalog name or local filesystem path",
            template: "filepaths",
          },
        },
        {
          name: "uninstall",
          description: "Uninstall a power by name",
          args: { name: "name", description: "Power name to uninstall" },
        },
      ],
    },
    {
      name: "daemon",
      description: "Manage the Kiro daemon, which TUIs share",
      hidden: true,
      subcommands: [
        { name: "serve", description: "Run the daemon in the foreground" },
        { name: "status", description: "Show whether the daemon is running" },
        {
          name: "stop",
          description: "Stop the running daemon",
          options: daemonStopOptions,
        },
        {
          name: "disable",
          description: "Stop the daemon and keep one from starting",
          options: daemonStopOptions,
        },
        {
          name: "enable",
          description: "Let the daemon start again after daemon disable",
        },
        {
          name: "connect",
          description: "Connect a TUI's agent command to the daemon",
          hidden: true,
          args: {
            name: "command",
            description: "The agent command and its arguments, after --",
            isVariadic: true,
          },
        },
      ],
    },
    {
      name: "telemetry",
      description: "Turn telemetry on or off",
      hidden: true,
      subcommands: [
        { name: "enable", description: "Turn telemetry on" },
        { name: "disable", description: "Turn telemetry off" },
        {
          name: "status",
          description: "Show whether telemetry is on",
          options: [formatOption()],
        },
      ],
    },
    {
      name: "_",
      description: "Hidden helpers run by installers (not for direct use)",
      hidden: true,
      subcommands: [
        {
          name: "cleanup-autocomplete-artifacts",
          description:
            "Remove artifacts left by the autocomplete bundled distribution",
          options: [
            {
              name: "--dry-run",
              description: "Report what would be removed without removing",
            },
            forceOption("Also remove files and links under the legacy names"),
          ],
        },
        {
          name: "standalone-cohort",
          description: "Print this user's standalone cohort as one JSON line",
        },
        {
          name: "standalone-cutover",
          description:
            "Switch a macOS desktop app install to the standalone CLI",
          subcommands: [
            {
              name: "check",
              description: "Print whether this install should switch now",
            },
            {
              name: "run",
              description: "Install the standalone CLI, then start its finish",
              options: [
                waitPidOption(
                  "Pid of the desktop app process that started run"
                ),
              ],
            },
            {
              name: "finish",
              description:
                "Remove the desktop app once the standalone is in place",
              options: [
                waitPidOption("Pid of a process to wait for (up to 60 s)"),
              ],
            },
          ],
        },
        {
          name: "extract-runtime",
          description: "Install the embedded runtime into a shared directory",
          options: [
            {
              name: "--dir",
              description: "Runtime root (default: KIRO_RUNTIME_DIR)",
              args: { name: "dir", template: "folders" },
            },
          ],
        },
        {
          name: "bundled-skills",
          description: "Print the verified bundled skill pack as JSON",
        },
        {
          name: "validate-theme",
          description: "Check a user theme and print the result as JSON",
          args: {
            name: "theme_id",
            description: "File name in the Kiro themes folder without .json",
          },
        },
        {
          name: "theme",
          description: "Read or change the theme in use, printing JSON",
          subcommands: [
            {
              name: "get",
              description: "Print the theme in use and every available theme",
            },
            {
              name: "set",
              description:
                "Select a theme and optionally its colours: <theme>, <theme>:<colors> or plain words",
              args: { name: "request", isVariadic: true },
            },
            {
              name: "set-color",
              description: "Change one colour token of the user theme in use",
              options: [
                {
                  name: "--variant",
                  description: "Colour variant to change (default: selected)",
                  args: { name: "variant" },
                },
              ],
              args: [
                {
                  name: "token",
                  description: "Colour token, such as brand or syntax.string",
                },
                {
                  name: "color",
                  description:
                    "#rrggbb, an index 0-255, an ANSI name or a JSON colour object",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "voice",
      description:
        "Record voice and print the transcription (macOS, used by the TUI)",
      hidden: true,
      options: [
        {
          name: "--ptt",
          description: "Push-to-talk mode (disables silence auto-stop)",
        },
        {
          name: "--confirm-download",
          description: "Download the speech model if it is not present",
        },
        {
          name: "--input-wav",
          description: "Read audio from a 16-bit PCM WAV file",
          args: { name: "file", template: "filepaths" },
        },
      ],
    },
    {
      name: "voice-serve",
      description: "Start a voice recording server for a cloud desktop (macOS)",
      options: [
        {
          name: "--port",
          description: "Port to listen on (default: 19876)",
          args: { name: "port" },
        },
        {
          name: "--bind",
          description: "Address to bind to",
          args: { name: "address" },
        },
      ],
    },
    {
      name: "voice-cloud-setup",
      description: "Set up voice mode for a cloud desktop (run locally, macOS)",
      options: [
        {
          name: "--port",
          description: "Port for the voice server (default: 19876)",
          args: { name: "port" },
        },
        {
          name: "--remote-bin",
          description: "Path to kiro-cli on the cloud desktop",
          args: { name: "path" },
        },
        {
          name: "-i",
          description: "SSH identity file",
          args: { name: "identity", template: "filepaths" },
        },
      ],
      args: {
        name: "host",
        description: "Cloud desktop hostname or SSH config alias",
      },
    },
  ],
  options: [
    {
      name: ["-v", "--verbose"],
      description: "Increase logging verbosity",
      isRepeatable: true,
      isPersistent: true,
    },
    {
      name: ["-h", "--help"],
      description: "Print help",
      isPersistent: true,
    },
    {
      name: ["-V", "--version"],
      description: "Print version",
    },
    {
      name: "--help-all",
      description: "Print help for all subcommands",
      hidden: true,
    },
    {
      name: "--show-legacy-warning",
      description:
        "No-op flag passed by the legacy q and qchat wrapper scripts",
      hidden: true,
      isPersistent: true,
    },
    agentOption("Launch chat with this agent"),
    ...harnessOptions,
    ...uiOptions,
    ...sessionOptions,
    {
      name: ["--resume-picker", "--list"],
      description: resumePickerDescription,
    },
  ],
};

export default completion;
