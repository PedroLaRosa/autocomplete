// GitHub Copilot CLI v1.0.120 (npm "latest" of @github/copilot, 2026-12-04). Source: `copilot <cmd> --help` walked
// over every subcommand, plus repeatable/optional markers, conflicts and hidden flags from `copilot completion zsh`
// and `copilot completion fish`. Flags only in the completion scripts (not in --help) are `hidden`, except -w/--worktree,
// which --help itself refers to.
// Model list and config keys baked from `copilot completion fish`. ponytail: re-bake on sync. No generators: the
// `mcp/skill/plugin list --json` shapes were not sampled (only help/version invocations were run).

const models = [
  "auto",
  "fusion",
  "claude-sonnet-5.5",
  "claude-sonnet-5",
  "claude-fable-5.2",
  "claude-fable-5.1",
  "claude-fable-5",
  "claude-opus-5.5",
  "claude-opus-4.8",
  "claude-opus-4.8-fast",
  "claude-sonnet-4.6",
  "claude-haiku-5.5",
  "claude-haiku-4.5",
  "gpt-6.2-sol",
  "gpt-6.2-astra",
  "gpt-6.1-sol",
  "gpt-6.1-terra",
  "gpt-6-sol",
  "gpt-6-luna",
  "gpt-6-astra",
  "gpt-5.6-sol",
  "gpt-5.6-luna",
  "gpt-5.3-codex",
  "mai-code-2",
  "mai-code-2-flash",
  "mai-code-1.1-flash",
  "gemini-4-neon",
  "gemini-4-hydrogen",
  "gemini-4-carbon",
  "gemini-4-argon",
  "gemini-3.8-flash",
  "grok-4.7",
  "grok-4.6",
  "kimi-k3",
  "claude-mythos-5",
  "claude-mythos-5.1",
  "claude-mythos-5.2",
];

// Readable keys for every scope; `sandbox.credentials.envVars.*.injectHosts` left out (needs a name in place of *)
const configKeys = `
ahpEnvironment.acceptRemoteConnections ahpEnvironment.allowCreatingNewSessions
ahpEnvironment.computeId ahpEnvironment.name ahpEnvironment.publishNewSessionsByDefault
ahpEnvironment.requireConnectionBinding aiSecretDetection allowedUrls askUser
assistedApprovalInstructions assistedApprovalShareFeedback autoTier autoUpdate
autoUpdatesChannel banner bannerStyle bashEnv beep beepOnSchedule builtInAgents.rubberDuck
builtInAgents.rubberDuckAutoInvoke commandHistoryMaxSize compactPaste companyAnnouncements
connectors contextManagementTools contextTier continueOnAutoMode copilotUrl copyOnCodeBlockClick
copyOnSelect customAgents.defaultLocalOnly defaultMode defaultPermissionMode deniedUrls
disableAllHooks disabledHooks disabledMcpServers disabledSkills dynamicRetrieval.mcp
dynamicRetrieval.skills editorMode effortLevel enableAllGithubMcpTools enabledMcpServers
experimental extensions.disabledExtensions extensions.enabled extensions.mode
feature_flags.enabled footer.showAgent footer.showAiUsed footer.showBranch footer.showCiStatus
footer.showCodeChanges footer.showContextWindow footer.showCustom footer.showDirectory
footer.showModelEffort footer.showPullRequest footer.showQuota footer.showSandbox
footer.showSchedules footer.showUsername footer.showYolo fusionTier githubMcpInsiders
githubMcpTools githubMcpToolsets ide.autoConnect ide.codeProduct ide.openDiffOnEdit
ignoredSkillsLocations imageGeneration imageGenerationWatermark includeCoAuthoredBy
inlineImageLiveWindow inlineImages keepAlive logLevel memory mergeStrategy model modelProviderId
mouse notifications permissions.disableBypassPermissionsMode pinnedPrompts planContextTier
planEffortLevel planModel planModelProviderId powershellFlags proxyKerberosServicePrincipal
proxyUrl remoteExport remoteSessions renderHexColors renderMarkdown respectGitignore
sandbox.addCurrentWorkingDirectory sandbox.allowBypass sandbox.allowDevToolAccess
sandbox.auth.gh sandbox.auth.git sandbox.enabled sandbox.sandboxExtensions
sandbox.sandboxLspServers sandbox.sandboxMcpServers sandbox.userPolicy.capabilities
sandbox.userPolicy.experimental.seatbelt.keychainAccess
sandbox.userPolicy.filesystem.deniedPaths sandbox.userPolicy.filesystem.enumeratePaths
sandbox.userPolicy.filesystem.readonlyPaths sandbox.userPolicy.filesystem.readwritePaths
sandbox.userPolicy.network.allowedHosts sandbox.userPolicy.network.allowLocalNetwork
sandbox.userPolicy.network.allowOutbound sandbox.userPolicy.network.blockedHosts
sandbox.userPolicy.network.extraCaCertificates sandbox.userPolicy.network.proxy.password
sandbox.userPolicy.network.proxy.url sandbox.userPolicy.network.proxy.username
sandbox.userPolicy.seatbelt.extraMachLookups sandbox.userPolicy.seatbelt.keychainAccess
screenReader scrollbar sessionDirectoryTool sessionManagementTools.close sessionManagementTools.create
sessionManagementTools.enabled sessionManagementTools.list sessionManagementTools.message
sessionManagementTools.scope shellShortcut showReasoning showTimelineTimestamps showTimestamps
showTipsOnStartup showToolDurations sidebar.accentActiveSession sidebar.coloredHints
sidebar.ctrlCClosesSession sidebar.enabled sidebar.exitClosesSession sidebar.hoverFocus
sidebar.showCloseButton sidebar.showHeaderButtons sidebar.showResumableSessions skillDirectories
statusLine.command statusLine.padding statusLine.refreshInterval statusLine.type stayInAutopilot
storeTokenPlaintext stream streamerMode subagents.contextManagementTools
subagents.disabledSubagents subagents.maxConcurrency subagents.maxDepth tabs.enabled tabs.hide
tabs.sort taskbarPresence telemetry.capture.identity telemetry.capture.policyDetail
telemetry.capture.prompts telemetry.capture.responses telemetry.capture.toolArguments
telemetry.capture.toolOutput telemetry.captureContent terminalNotifications terminalProgress
theme timelineExpansion toolSearch updateTerminalTitle voice.enabled voice.selectedDevice.name
voice.selectedDevice.occurrence voice.selectedModel workflows.defaultLimits.maxAiCredits
workflows.defaultLimits.maxConcurrentSubagents workflows.defaultLimits.maxTotalSubagents
workflows.defaultLimits.timeoutSeconds workflows.logPhaseNames workflows.maxConcurrentRuns
worktreeBaseRef worktreePathTemplate
`
  .trim()
  .split(/\s+/);

const helpTopics: Fig.Suggestion[] = [
  { name: "acp", description: "Agent Client Protocol and foreground activity" },
  { name: "agents", description: "Custom agents" },
  { name: "billing", description: "AI credit usage" },
  { name: "commands", description: "Interactive Mode Commands" },
  { name: "config", description: "Configuration Settings" },
  { name: "environment", description: "Environment Variables" },
  { name: "extensions", description: "Extensions" },
  { name: "hooks", description: "Hooks" },
  { name: "input", description: "Input and Keys" },
  { name: "limits", description: "Session Limits Controls" },
  { name: "logging", description: "Logging" },
  { name: "lsp", description: "Language Servers" },
  { name: "mcp", description: "MCP Servers" },
  { name: "monitoring", description: "Monitoring with OpenTelemetry" },
  { name: "network", description: "Corporate proxies and certificates" },
  { name: "parallel-work", description: "Working in Parallel" },
  { name: "permissions", description: "Permissions" },
  { name: "providers", description: "Models and providers (BYOK)" },
  {
    name: "providers-env",
    description: "Provider environment variables (legacy)",
  },
  { name: "providers-local", description: "Models you bring or run yourself" },
  { name: "sandbox", description: "Command Sandboxing" },
  { name: "sessions", description: "Sessions" },
  { name: "skills", description: "Skills and custom slash commands" },
  { name: "timeline", description: "Timeline and Tool Output" },
];

const onOff = ["on", "off"];

const json: Fig.Option = { name: "--json", description: "Output as JSON" };

const configDir: Fig.Option = {
  name: "--config-dir",
  description: "Path to the configuration directory",
  hidden: true,
  deprecated: { description: "Use the COPILOT_HOME env var" },
  args: { name: "path", template: "folders" },
};

// Shared by the root command and `init`
const disableClientTelemetry: Fig.Option = {
  name: "--disable-client-telemetry",
  description:
    "Disable Copilot-owned GitHub and Entra telemetry (does not affect OpenTelemetry or server-side telemetry)",
};
const noEagerPowershellResolution: Fig.Option = {
  name: "--no-eager-powershell-resolution",
  description: "Disable background PowerShell prompt resolution on Windows",
};
const experimental: Fig.Option = {
  name: "--experimental",
  description: "Enable experimental features",
};
const noExperimental: Fig.Option = {
  name: "--no-experimental",
  description: "Disable experimental features",
};
const sandbox: Fig.Option = {
  name: "--sandbox",
  description:
    "Run this session's shell commands inside the OS-level sandbox for this run only",
};
const noSandbox: Fig.Option = {
  name: "--no-sandbox",
  description: "Disable the OS-level sandbox for this run only",
  hidden: true,
};

const outputFormat = (description: string): Fig.Option => ({
  name: "--output-format",
  description,
  args: { name: "format", suggestions: ["text", "json"] },
});

const outputJson: Fig.Option = {
  name: "--output",
  description: "Output format",
  args: { name: "format", suggestions: ["json"] },
};

const dryRun = (description: string): Fig.Option => ({
  name: "--dry-run",
  description,
});

// Leaf subcommand of plugin/mcp/skill/instruction/lsp; they all accept the deprecated --config-dir
const leaf = (
  name: string,
  description: string,
  rest: Partial<Fig.Subcommand> = {}
): Fig.Subcommand => ({
  name,
  description,
  ...rest,
  options: [...(rest.options ?? []), configDir],
});

const nameArg = (description: string, isOptional = false): Fig.Arg =>
  isOptional
    ? { name: "name", description, isOptional }
    : { name: "name", description };

// `[<tools>...]` in --help: each occurrence takes zero or more values
const toolRules = (name: string, description: string): Fig.Option => ({
  name,
  description,
  isRepeatable: true,
  args: { name: "tools", isOptional: true, isVariadic: true },
});

const urlRules = (name: string, description: string): Fig.Option => ({
  name,
  description,
  isRepeatable: true,
  args: { name: "urls", isOptional: true, isVariadic: true },
});

const effortLevels = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
];

const resumeConflicts = ["-r", "--resume", "--continue"];

// Only in `copilot completion zsh/fish`: server, Mission Control/AHP host and debugging internals
const hiddenOptions: Fig.Option[] = (
  [
    {
      name: "--effort",
      description: "Alias for --reasoning-effort",
      args: { name: "level", suggestions: effortLevels },
    },
    {
      name: "--remote",
      description:
        "Compatibility switch: enable session remote control (SDK servers retain legacy behavior)",
    },
    {
      name: "--no-remote",
      description: "Disable session remote control for this run",
    },
    {
      name: "--remote-export",
      description: "Compatibility spelling for --sync-session on",
      deprecated: { description: "Use --sync-session=on" },
    },
    {
      name: "--no-remote-export",
      description:
        "Disable account history sync and session remote control for this run",
    },
    {
      name: "--fusion-tier",
      description:
        "Set the Copilot Fusion tier (use with --model fusion or auto)",
      exclusiveOn: ["--auto-tier"],
      args: { name: "tier", suggestions: ["standard", "high", "max"] },
    },
    {
      name: "--new-session-id",
      description: "Create a new local session with the supplied UUID",
      exclusiveOn: ["--session-id", ...resumeConflicts, "--connect"],
      args: { name: "id" },
    },
    {
      name: "--cloud",
      description: "Create a cloud sandbox session and connect to it",
      exclusiveOn: [...resumeConflicts, "--connect"],
    },
    {
      name: "--config-dir",
      description: "Set the configuration directory (default: ~/.copilot)",
      deprecated: { description: "Use the COPILOT_HOME env var" },
      args: { name: "directory", template: "folders" },
    },
    {
      name: "--enable-reasoning-summaries",
      description: "Accepted but ignored",
      deprecated: true,
    },
    {
      name: "--plain-diff",
      description: "Accepted but ignored",
      deprecated: true,
    },
    {
      name: "--save-trajectory-output",
      description: "Save execution trajectory to specified file",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--prefer-version",
      description:
        "Load a specific cached package version (used by /downgrade)",
      args: { name: "version" },
    },
    {
      name: "--additional-content-exclusion-policies",
      description:
        "Additional content exclusion policies as JSON string or file path (prefix with @)",
      isRepeatable: true,
      args: { name: "json" },
    },
    {
      name: "--show-timing",
      description: "Show LLM turn duration timing information",
    },
    { name: "--server", description: "Enable headless JSON-RPC server mode" },
    {
      name: "--headless",
      description: "Enable headless JSON-RPC server mode (alias for --server)",
    },
    {
      name: "--ui-server",
      description: "Enable TUI with embedded JSON-RPC server",
    },
    {
      name: "--managed-server",
      description:
        "Bootstrap a managed-server session under headless --server so a controller's attach picker can drive it",
    },
    {
      name: "--stdio",
      description: "Use stdio transport for server mode (instead of TCP)",
    },
    {
      name: "--host",
      description: "Host address to bind server to (default: 127.0.0.1)",
      args: { name: "host" },
    },
    {
      name: "--port",
      description:
        "Port to listen on when in server mode (default: random available port)",
      args: { name: "port" },
    },
    {
      name: "--session-idle-timeout",
      description: "Session idle timeout in seconds (0 = disabled)",
      args: { name: "seconds" },
    },
    {
      name: "--auth-token-env",
      description:
        "Read auth token from specified environment variable (for SDK use)",
      args: { name: "var" },
    },
    {
      name: "--disable-remote-sessions",
      description: "Disable remote session access",
    },
    {
      name: "--log-interactive-shells",
      description: "Log raw PTY data from interactive shell sessions",
    },
    {
      name: "--print-debug-info",
      description:
        "Print CLI version, terminal capabilities, and detection-related env vars, then exit",
    },
    {
      name: "--collect-debug-logs",
      description: "Collect debug logs for a session and save to a .tgz file",
      args: { name: "sessionId" },
    },
    {
      name: "--collect-debug-logs-output",
      description: "Output path for --collect-debug-logs",
      dependsOn: ["--collect-debug-logs"],
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--ahp",
      description:
        "Experimental: attach to an Agent Host Protocol host and run its sessions (default: ws://127.0.0.1:8765)",
      exclusiveOn: ["--environment", "--cloud"],
      args: { name: "url", isOptional: true },
    },
    {
      name: "--ahp-authenticate",
      description:
        "Experimental: share your GitHub credential with the --ahp servers for this launch",
      dependsOn: ["--ahp"],
      args: { name: "scheme", suggestions: ["github"] },
    },
    {
      name: "--environment",
      description:
        "Experimental: connect to an existing Mission Control environment",
      exclusiveOn: ["--cloud", "--ahp"],
      args: { name: "uuid" },
    },
    {
      name: "--host-environment",
      description: "Start a headless Mission Control environment",
      args: { name: "name" },
    },
    {
      name: "--host-compute-id",
      description: "Stable environment compute identity override",
      args: { name: "id" },
    },
    {
      name: "--host-ahp",
      description:
        "Experimental: serve AHP 1.0 with copilotd's in-process backend",
    },
    {
      name: "--host-ahp-token",
      description:
        "Use a fixed, nonempty local connection token for --host-ahp",
      dependsOn: ["--host-ahp"],
      exclusiveOn: ["--host-ahp-disable-token"],
      args: { name: "value" },
    },
    {
      name: "--host-ahp-disable-token",
      description: "Disable only the local connection token for --host-ahp",
      dependsOn: ["--host-ahp"],
      exclusiveOn: ["--host-ahp-token"],
    },
    {
      name: "--host-ahp-listen",
      description: "Address --host-ahp binds, as host:port",
      dependsOn: ["--host-ahp"],
      args: { name: "address" },
    },
    {
      name: "--host-directory",
      description:
        "Hosted runtime working directory (default: current working directory)",
      args: { name: "directory", template: "folders" },
    },
    {
      name: "--host-allow-session-creation",
      description:
        "Allow remote clients to create new sessions on this host for this launch only",
    },
    {
      name: "--embedded-host",
      description: "Run as an in-process FFI embedded host",
    },
    {
      name: "--no-auto-login",
      description:
        "Disable automatic login detection (stored OAuth tokens and gh CLI)",
    },
  ] as Fig.Option[]
).map((option) => ({ ...option, hidden: true }));

const completionSpec: Fig.Spec = {
  name: "copilot",
  description: "GitHub Copilot CLI - An AI-powered coding assistant",
  subcommands: [
    { name: "app", description: "Open the GitHub Copilot app" },
    {
      name: "login",
      description: "Authenticate with Copilot",
      options: [
        {
          name: "--device-code",
          description: "Authenticate using the OAuth device code flow",
          exclusiveOn: ["--web-flow", "--with-token"],
        },
        {
          name: "--web-flow",
          description: "Authenticate using the browser (web) flow",
          exclusiveOn: ["--device-code", "--with-token"],
        },
        {
          name: "--with-token",
          description: "Read an authentication token from standard input",
          exclusiveOn: ["--device-code", "--web-flow"],
        },
        {
          name: "--host",
          description:
            "GitHub host URL (overrides COPILOT_GH_HOST and GH_HOST)",
          args: { name: "host" },
        },
        configDir,
      ],
    },
    {
      name: "help",
      description: "Display help information",
      args: {
        name: "topic",
        description: "Help topic",
        isOptional: true,
        suggestions: helpTopics,
      },
    },
    {
      name: "init",
      description: "Initialize Copilot instructions",
      options: [
        disableClientTelemetry,
        noEagerPowershellResolution,
        noExperimental,
        { ...experimental, hidden: true },
        { ...sandbox, hidden: true },
        noSandbox,
      ],
    },
    {
      name: "config",
      description: "Manage configuration settings",
      args: [
        {
          name: "key",
          description: "Setting key in dot notation",
          isOptional: true,
          suggestions: configKeys,
        },
        {
          name: "value",
          description: "Value to set, append, or remove from a list with --rm",
          isOptional: true,
        },
      ],
      options: [
        {
          name: "--list",
          description: "List settings as key=value lines",
          exclusiveOn: ["--rm"],
        },
        {
          name: "--json",
          description: "Output --list as JSON",
          dependsOn: ["--list"],
        },
        {
          name: "--rm",
          description: "Remove the key, or only the given item from a list",
          exclusiveOn: ["--list", "--json"],
        },
        {
          name: "--global",
          description: "Use your user settings file (the default)",
          exclusiveOn: ["--repo", "--local"],
        },
        {
          name: "--repo",
          description: "Use the repository's .github/copilot/settings.json",
          exclusiveOn: ["--global", "--local"],
        },
        {
          name: "--local",
          description:
            "Use the repository's .github/copilot/settings.local.json",
          exclusiveOn: ["--global", "--repo"],
        },
      ],
    },
    {
      name: "update",
      description: "Download the latest version",
      args: {
        name: "channel",
        description: "Update channel",
        isOptional: true,
        suggestions: ["stable", "prerelease"],
      },
    },
    { name: "version", description: "Display version information" },
    {
      name: "workflow",
      description: "Run dynamic workflows",
      subcommands: [
        {
          name: "run",
          description: "Run a registered dynamic workflow",
          args: {
            name: "name",
            description: "Registered dynamic workflow name",
          },
          options: [
            {
              name: "--args",
              description:
                "Workflow arguments as inline JSON or an @-prefixed JSON file",
              args: { name: "json|@path" },
            },
            outputFormat("Output format: 'text' (default) or 'json' (JSONL)"),
            {
              name: "--result-file",
              description: "Write only the workflow result to this JSON file",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: ["-s", "--silent"],
              description: "Suppress workflow progress output",
            },
          ],
        },
      ],
    },
    {
      name: "sessions",
      description: "Manage saved sessions",
      subcommands: [
        {
          name: "import",
          description: "Import a semantic session from JSONL",
          args: {
            name: "transcript.jsonl",
            description: "Semantic session JSONL file",
            template: "filepaths",
          },
          options: [
            dryRun("Validate without writing a session"),
            {
              name: "--name",
              description: "Override the imported session name",
              args: { name: "name" },
            },
            outputJson,
            {
              name: "--working-directory",
              description: "Override the imported working directory",
              args: { name: "path", template: "folders" },
            },
          ],
        },
      ],
    },
    {
      name: "memories",
      description: "Manage memories",
      subcommands: [
        {
          name: "import",
          description:
            "Import semantic memories through the native memory service",
          args: {
            name: "memories.jsonl",
            description: "Semantic memory JSONL file",
            template: "filepaths",
          },
          options: [
            dryRun("Validate without submitting memories"),
            {
              name: "--on-conflict",
              description: "Conflict behavior",
              args: {
                name: "behavior",
                suggestions: ["skip", "error"],
                default: "error",
              },
            },
            outputJson,
          ],
        },
      ],
    },
    {
      name: "plugin",
      description: "Manage plugins",
      subcommands: [
        leaf("install", "Install a plugin", {
          args: {
            name: "source",
            description:
              "Plugin source (plugin@marketplace, owner/repo, owner/repo:path, or URL)",
            isOptional: true,
          },
          options: [
            {
              name: "--from-github",
              description:
                "Install a verified Skill or plugin from GitHub by its resource and revision IDs",
              args: { name: "resource@revision" },
            },
            {
              name: "--descriptor-digest",
              description: "Descriptor digest for --from-github",
              dependsOn: ["--from-github"],
              args: { name: "sha256:digest" },
            },
            {
              name: "--bundle-digest",
              description: "Bundle digest for --from-github",
              dependsOn: ["--from-github"],
              args: { name: "sha256:digest" },
            },
            {
              name: "--schema-version",
              description: "Descriptor schema version for --from-github",
              dependsOn: ["--from-github"],
              args: { name: "version", default: "1.0.0" },
            },
          ],
        }),
        leaf("uninstall", "Uninstall a plugin", {
          args: nameArg(
            "Plugin name (plugin-name or plugin-name@marketplace-name)"
          ),
        }),
        leaf("update", "Update a plugin", {
          args: nameArg(
            "Plugin name (plugin-name@marketplace-name); omit when using --all",
            true
          ),
          options: [
            { name: "--all", description: "Update all installed plugins" },
          ],
        }),
        leaf("list", "List installed and --plugin-dir plugins", {
          options: [json],
        }),
        leaf("enable", "Enable a plugin", {
          args: nameArg(
            "Plugin name, name@marketplace, or direct-install source id"
          ),
        }),
        leaf("disable", "Disable a plugin", {
          args: nameArg(
            "Plugin name, name@marketplace, or direct-install source id"
          ),
        }),
        {
          name: "marketplace",
          description: "Manage plugin marketplaces",
          subcommands: [
            leaf("add", "Add a marketplace", {
              args: {
                name: "source",
                description:
                  "Marketplace source (owner/repo for GitHub, URL, or local path)",
                template: "folders",
              },
            }),
            leaf("remove", "Remove a marketplace", {
              args: nameArg("Marketplace name"),
              options: [
                {
                  name: ["-f", "--force"],
                  description: "Force removal even if plugins are installed",
                },
              ],
            }),
            leaf("list", "List registered marketplaces", { options: [json] }),
            leaf("browse", "Browse plugins in a marketplace", {
              args: nameArg("Marketplace name"),
              options: [json],
            }),
            leaf("update", "Update marketplace plugin catalogs", {
              args: nameArg("Marketplace name (omit to update all)", true),
            }),
          ],
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP servers",
      subcommands: [
        leaf("list", "List configured MCP servers", { options: [json] }),
        leaf("get", "Show server details", {
          args: nameArg("Server name"),
          options: [
            json,
            {
              name: "--show-secrets",
              description:
                "Show full environment variable and header values (masked by default)",
            },
          ],
        }),
        leaf("add", "Add an MCP server", {
          args: [
            nameArg("Server name"),
            {
              name: "url-or-command-and-args",
              description:
                "URL for remote servers, or command and args for local servers (after --)",
              isOptional: true,
              isVariadic: true,
            },
          ],
          options: [
            {
              name: "--transport",
              description: "Server transport",
              args: {
                name: "transport",
                suggestions: ["stdio", "http", "sse"],
                default: "stdio",
              },
            },
            {
              name: "--env",
              description: "Environment variable (KEY=VALUE)",
              isRepeatable: true,
              args: { name: "env" },
            },
            {
              name: "--header",
              description: "HTTP header for remote servers",
              isRepeatable: true,
              args: { name: "header" },
            },
            {
              name: "--tools",
              description:
                'Tool filter: "*" for all, comma-separated list, or "" for none',
              args: { name: "tools", default: "*" },
            },
            {
              name: "--timeout",
              description: "Timeout in milliseconds (1-4294967295)",
              args: { name: "ms" },
            },
            { name: "--json", description: "Output added config as JSON" },
            {
              name: "--show-secrets",
              description:
                "Show full environment variable and header values in output, masked by default",
            },
          ],
        }),
        leaf("remove", "Remove an MCP server", {
          args: nameArg("Server name"),
        }),
        leaf("enable", "Enable an MCP server", {
          args: nameArg("MCP server name"),
        }),
        leaf("disable", "Disable an MCP server", {
          args: nameArg("MCP server name"),
        }),
      ],
    },
    {
      name: "skill",
      description: "Manage skills",
      subcommands: [
        leaf("list", "List available skills", { options: [json] }),
        leaf("add", "Add a skill from a file, URL, or directory", {
          args: {
            name: "source",
            description: "Skill source (file path, URL, or directory)",
            template: ["filepaths", "folders"],
          },
          options: [
            {
              name: "--project",
              description:
                "Install the skill into the project's .github/skills directory",
            },
          ],
        }),
        leaf("remove", "Remove a skill or custom skill directory", {
          args: {
            name: "name-or-directory",
            description: "Skill name or custom skill directory",
          },
        }),
        leaf("enable", "Enable a skill", { args: nameArg("Skill name") }),
        leaf("disable", "Disable a skill", { args: nameArg("Skill name") }),
      ],
    },
    {
      name: "instruction",
      description: "Inspect instruction sources",
      subcommands: [
        leaf("list", "List discovered instruction sources", {
          options: [json],
        }),
      ],
    },
    {
      name: "lsp",
      description: "Inspect language server configuration",
      subcommands: [
        leaf("list", "List configured language servers", { options: [json] }),
      ],
    },
    {
      name: "sandbox",
      description: "Manage command sandboxing",
      subcommands: [
        {
          name: "ca",
          description: "Manage the credential proxy certificate authority",
          subcommands: [
            {
              name: "status",
              description:
                "Show whether the OS trusts the certificate authority",
            },
            {
              name: "rotate",
              description: "Replace the certificate authority",
            },
            {
              name: "remove",
              description: "Remove the certificate authority from OS trust",
            },
            {
              name: "create",
              description:
                "Create the certificate authority without trusting it",
            },
            {
              name: "trust",
              description: "Add the certificate authority to OS trust",
              args: {
                name: "certificate",
                description:
                  "Certificate file that `copilot sandbox ca create` printed (default: your own)",
                isOptional: true,
                template: "filepaths",
              },
              options: [
                {
                  name: "--allow-host",
                  description:
                    "Also allow a host the certificate may be constrained to",
                  isRepeatable: true,
                  args: { name: "host" },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "completion",
      description: "Generate a shell completion script",
      args: { name: "shell", suggestions: ["bash", "zsh", "fish"] },
    },
    {
      name: "taskbar-selftest",
      description:
        "Diagnose the Windows taskbar-presence (Forerunner) pipeline",
      hidden: true,
      options: [
        {
          name: "--strict",
          description: "Exit non-zero unless tasks.json was actually written",
        },
      ],
    },
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Print help",
      isPersistent: true,
    },
    { name: ["-v", "--version"], description: "Show version information" },
    {
      name: ["-p", "--prompt"],
      description:
        "Execute a prompt in non-interactive mode (exits after completion)",
      args: { name: "text" },
    },
    {
      name: ["-i", "--interactive"],
      description:
        "Start interactive mode and automatically execute this prompt",
      args: { name: "prompt" },
    },
    {
      name: "--model",
      description:
        "Set the AI model to use (use 'auto' to let Copilot pick automatically)",
      args: { name: "model", suggestions: models },
    },
    {
      name: "--reasoning-effort",
      description:
        "Set the reasoning effort level; supported levels depend on the model",
      args: { name: "level", suggestions: effortLevels },
    },
    {
      name: "--context",
      description: "Set the context window tier (overrides persisted setting)",
      args: { name: "tier", suggestions: ["default", "long_context"] },
    },
    {
      name: "--auto-tier",
      description:
        "Set the Auto routing profile by its exact advertised ID (validated against the available catalog)",
      args: { name: "preference" },
    },
    {
      name: "--mode",
      description: "Set the initial agent mode",
      exclusiveOn: ["--autopilot"],
      args: {
        name: "mode",
        suggestions: ["interactive", "plan", "autopilot"],
      },
    },
    {
      name: "--autopilot",
      description: "Start in autopilot mode",
      exclusiveOn: ["--mode", "--plan"],
    },
    {
      name: "--plan",
      description:
        "Start in plan mode (combine with --mode autopilot to auto-approve the plan and implement it autonomously)",
      exclusiveOn: ["--autopilot"],
    },
    {
      name: "--max-autopilot-continues",
      description: "Maximum number of continuation messages in autopilot mode",
      args: { name: "count", default: "5" },
    },
    {
      name: "--fleet",
      description:
        "Run the prompt in fleet mode (parallel subagent orchestration); combine with -i, -p, or piped stdin",
    },
    {
      name: "--decision",
      description:
        "Use one-shot decision inference instead of the agent loop (requires -p/--prompt and the DECISIONS_API opt-in)",
      exclusiveOn: ["-w", "--worktree"],
      args: { name: "kind", suggestions: ["boolean", "choice"] },
    },
    {
      name: "--choice",
      description:
        "Allowed answer for --decision choice (repeat at least twice)",
      isRepeatable: true,
      dependsOn: ["--decision"],
      args: { name: "value" },
    },
    {
      name: "--agent",
      description: "Specify a custom agent to use",
      args: { name: "agent" },
    },
    {
      name: "--blind",
      description:
        "Blind model evaluation: hide model identity and usage details for this launch; disables the Sessions sidebar",
      dependsOn: ["--model"],
      exclusiveOn: [...resumeConflicts, "--connect", "--cloud", "--agent"],
    },
    {
      name: ["-r", "--resume"],
      description:
        "Resume from a previous session (optionally specify existing session ID, task ID, ID prefix, or name)",
      exclusiveOn: ["--continue"],
      args: { name: "value", isOptional: true },
    },
    {
      name: "--continue",
      description: "Resume the most recent session",
      exclusiveOn: ["-r", "--resume"],
    },
    {
      name: ["-n", "--name"],
      description: "Set a name for the new session",
      exclusiveOn: [...resumeConflicts, "--connect"],
      args: { name: "name" },
    },
    {
      name: "--session-id",
      description:
        "Resume an existing session or task by ID, or set the UUID for a new session",
      exclusiveOn: [...resumeConflicts, "--connect", "--cloud"],
      args: { name: "id" },
    },
    {
      name: "--connect",
      description:
        "Connect directly to a remote session (optionally specify session ID or task ID)",
      exclusiveOn: resumeConflicts,
      args: { name: "sessionId", isOptional: true },
    },
    {
      name: ["-w", "--worktree"],
      description:
        "Create or reuse an isolated git worktree and start the session inside it (name is optional)",
      exclusiveOn: [...resumeConflicts, "--connect", "--cloud", "--session-id"],
      args: { name: "name", isOptional: true },
    },
    {
      name: "-C",
      description: "Change working directory before doing anything else",
      args: { name: "directory", template: "folders" },
    },
    {
      name: "--add-dir",
      description:
        "Allow file access to a directory and load its .github/skills and .github/agents as trusted configuration",
      isRepeatable: true,
      args: { name: "directory", template: "folders" },
    },
    {
      name: "--attachment",
      description:
        "Attach a file (image or native document) to the initial prompt; only valid in non-interactive mode",
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--plugin-dir",
      description: "Load a plugin from a local directory",
      isRepeatable: true,
      args: { name: "directory", template: "folders" },
    },
    {
      name: "--additional-mcp-config",
      description:
        "Additional MCP servers configuration as JSON string or file path (prefix with @)",
      isRepeatable: true,
      args: { name: "json" },
    },
    {
      name: "--mcp-github-auth",
      description:
        "Send the signed-in GitHub account credential only to this --additional-mcp-config server and approved origin",
      isRepeatable: true,
      args: { name: "server=origin" },
    },
    {
      name: "--disable-mcp-server",
      description: "Disable an MCP server by name (case-insensitive)",
      isRepeatable: true,
      args: { name: "server-name" },
    },
    {
      name: "--enable-mcp-server",
      description:
        "Enable an MCP server disabled in settings for this run only; nothing is persisted",
      isRepeatable: true,
      args: { name: "server-name" },
    },
    {
      name: "--disable-builtin-mcps",
      description:
        "Disable all built-in MCP servers (currently: github-mcp-server, githubiq)",
    },
    {
      name: "--enable-all-github-mcp-tools",
      description:
        "Enable all GitHub MCP server tools instead of the default CLI subset",
    },
    {
      name: "--add-github-mcp-toolset",
      description:
        "Add a toolset to enable for the GitHub MCP server in addition to the default CLI subset",
      isRepeatable: true,
      args: {
        name: "toolset",
        suggestions: [
          { name: "default", description: "The server's default toolsets" },
          { name: "all", description: "All toolsets" },
        ],
      },
    },
    {
      name: "--add-github-mcp-tool",
      description:
        "Add a tool to enable for the GitHub MCP server instead of the default CLI subset",
      isRepeatable: true,
      args: {
        name: "tool",
        suggestions: [{ name: "*", description: "All tools" }],
      },
    },
    {
      name: "--allow-all-mcp-server-instructions",
      description:
        "Include initialization instructions from all MCP servers in the system prompt",
    },
    toolRules(
      "--allow-tool",
      "Tools the CLI may use without prompting, as rules like 'shell(npm:*)' or 'write'"
    ),
    toolRules(
      "--deny-tool",
      "Tools the CLI may not use, as rules like 'shell(git push)'; deny wins over every allow"
    ),
    toolRules(
      "--available-tools",
      "Only these tools will be available to the model"
    ),
    toolRules(
      "--excluded-tools",
      "These tools will not be available to the model"
    ),
    urlRules("--allow-url", "Allow access to specific URLs or domains"),
    urlRules(
      "--deny-url",
      "Deny access to specific URLs or domains, takes precedence over --allow-url"
    ),
    {
      name: "--allow-all-tools",
      description: "Allow all tools to run automatically without confirmation",
    },
    {
      name: "--allow-all-paths",
      description:
        "Disable file path verification and allow access to any path",
    },
    {
      name: "--allow-all-urls",
      description: "Allow access to all URLs without confirmation",
    },
    {
      name: "--allow-all",
      description:
        "Enable all permissions (equivalent to --allow-all-tools --allow-all-paths --allow-all-urls)",
    },
    {
      name: "--yolo",
      description:
        "Enable all permissions (equivalent to --allow-all-tools --allow-all-paths --allow-all-urls)",
    },
    {
      name: "--assisted-approval",
      description:
        "Review tool permission requests with the assisted-approval safety judge instead of approving them outright",
    },
    {
      name: "--trust-folder",
      description:
        "Trust the resolved working directory's configuration for one new prompt-mode session only",
      exclusiveOn: [
        "-i",
        "--interactive",
        ...resumeConflicts,
        "--session-id",
        "--connect",
        "--cloud",
        "--acp",
      ],
    },
    {
      name: "--disallow-temp-dir",
      description:
        "Prevent automatic access to the system temporary directory (and your /tmp files on macOS)",
    },
    {
      name: "--secret-env-vars",
      description:
        "Environment variable names to remove from shell and MCP server environments",
      isRepeatable: true,
      args: { name: "vars", isOptional: true, isVariadic: true },
    },
    {
      name: "--dynamic-retrieval",
      description:
        "Enable or disable embeddings-based dynamic retrieval per category and persist the choice",
      isRepeatable: true,
      args: {
        name: "category=on|off",
        suggestions: ["skills=on", "skills=off"],
      },
    },
    {
      name: "--enable-memory",
      description: "Enable memory in prompt mode (disabled by default)",
    },
    {
      name: "--no-ask-user",
      description: "Disable the ask_user tool",
    },
    {
      name: "--no-custom-instructions",
      description:
        "Disable loading of custom instructions from AGENTS.md and related files",
    },
    {
      name: "--max-ai-credits",
      description: "Set max AI credits for this session",
      args: { name: "credits" },
    },
    outputFormat(
      "Output format: 'text' (default) or 'json' (JSONL, one JSON object per line)"
    ),
    {
      name: ["-s", "--silent"],
      description:
        "Output only the agent response (no stats), useful for scripting with -p",
    },
    {
      name: "--stream",
      description: "Enable or disable streaming mode",
      args: { name: "mode", suggestions: onOff },
    },
    {
      name: "--share",
      description:
        "Share session to markdown file after completion in non-interactive mode (default: ./copilot-session-<id>.md)",
      args: { name: "path", isOptional: true, template: "filepaths" },
    },
    {
      name: "--share-gist",
      description:
        "Share session to a secret GitHub gist after completion in non-interactive mode",
    },
    {
      name: "--usage-output-file",
      description:
        "Write final usage statistics as JSON to the specified file when the session ends",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--sync-session",
      description:
        "Enable or disable read-only account history sync for this run only (without a value, enables sync)",
      requiresSeparator: true,
      args: { name: "on|off", isOptional: true, suggestions: onOff },
    },
    {
      name: "--log-dir",
      description: "Set log file directory (default: ~/.copilot/logs/)",
      args: { name: "directory", template: "folders" },
    },
    {
      name: "--log-level",
      description: "Set the log level",
      args: {
        name: "level",
        suggestions: [
          "none",
          "error",
          "warning",
          "info",
          "debug",
          "all",
          "default",
        ],
      },
    },
    {
      name: "--extension-preload",
      description:
        "Load a trusted Node.js module (absolute .cjs or .mjs path) into every extension process before the extension",
      isRepeatable: true,
      exclusiveOn: [
        "--acp",
        "--ahp",
        "--host-ahp",
        "--host-environment",
        "--environment",
        "--connect",
        "--cloud",
        "--embedded-host",
        "--decision",
      ],
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--extension-sdk-path",
      description:
        "Override the bundled @microsoft/copilot-sdk injected into extension subprocesses with a local `copilot-sdk/` folder",
      args: { name: "directory", template: "folders" },
    },
    { name: "--acp", description: "Start as Agent Client Protocol server" },
    sandbox,
    noSandbox,
    experimental,
    noExperimental,
    disableClientTelemetry,
    noEagerPowershellResolution,
    { name: "--banner", description: "Show the startup banner" },
    {
      name: "--screen-reader",
      description: "Enable screen reader optimizations",
    },
    { name: "--no-color", description: "Disable all color output" },
    {
      name: "--bash-env",
      description: "Enable BASH_ENV support for bash shells",
      args: { name: "value", isOptional: true, suggestions: onOff },
    },
    {
      name: "--no-bash-env",
      description: "Disable BASH_ENV support for bash shells",
    },
    {
      name: "--mouse",
      description: "Enable mouse support in alt screen mode",
      args: { name: "value", isOptional: true, suggestions: onOff },
    },
    {
      name: "--no-mouse",
      description: "Disable mouse support in alt screen mode",
    },
    {
      name: "--no-auto-update",
      description: "Disable downloading CLI updates automatically",
    },
    ...hiddenOptions,
  ],
};
export default completionSpec;
