// Kiro CLI v3.7.1 (Homebrew cask "kiro-cli" and release manifest "latest", 2026-11-29). Source: kiro.dev docs
// (reference/cli-commands, reference/settings, cli/headless, cli/agent-harness, cli/acp, cli/voice,
// cli/chat/session-management, cloud-sessions, cli/v3, cli/v3/upgrade-agent, custom-agents/creating,
// getting-started/installation) and the CLI changelog 3.0-3.6. Shape taken from src/q.ts (Amazon Q CLI 1.19.7).
// Not verified: the binary is closed source and was not run. The changelog stops at 3.6.2, so 3.7.x changes are
// unknown; short flags other than the documented ones (-v, -h, -V, -r, -f, -s, -d, -y, -a on acp, -i) and the
// clap `help` subcommand are left out; voice-serve options are undocumented; `settings set` (used on cli/voice)
// is not in the command reference; `--classic` is taken as an alias of `--legacy-ui`. Dropped from q as retired in 3.0 (desktop app gone) or undocumented for 3.x:
// translate, theme, inline, dashboard, autocomplete, setup, init, hook, debug, internal, launch, quit, restart,
// telemetry, completion, user, profile.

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

const scopes = ["workspace", "global"];

const engines: Fig.Suggestion[] = [
  { name: "v3", description: "V3 agent harness" },
  { name: "v2", description: "V2 agent harness" },
  {
    name: "v1",
    description: "Retired Classic interface (opens the upgrade prompt)",
  },
];

const efforts = ["low", "medium", "high", "xhigh", "max"];

const harnessOptions: Fig.Option[] = [
  {
    name: "--v3",
    description: "Use the V3 agent harness for this run",
    exclusiveOn: ["--v2", "--agent-engine"],
  },
  {
    name: "--v2",
    description: "Use the V2 agent harness for this run",
    exclusiveOn: ["--v3", "--agent-engine", "--legacy-ui"],
  },
];

const agentOption = (description = "Custom agent to use"): Fig.Option => ({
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

const trustOptions = (trustAllShort?: string): Fig.Option[] => [
  {
    name: trustAllShort
      ? [trustAllShort, "--trust-all-tools"]
      : "--trust-all-tools",
    description: "Allow the model to use any tool without confirmation",
  },
  {
    name: "--trust-tools",
    description:
      "Pre-approve the listed tools (comma-separated, e.g. --trust-tools=read_file,grep_search)",
    args: { name: "tools" },
  },
];

// Accepted both at the root and on `kiro-cli chat`
const sessionOptions: Fig.Option[] = [
  {
    name: ["-r", "--resume"],
    description: "Resume the previous conversation from this directory",
  },
  {
    name: "--resume-id",
    description: "Resume a specific local or cloud session by its ID",
    args: { name: "id" },
  },
  {
    name: "--cloud",
    description: "Run the V3 session in a managed cloud sandbox",
  },
  {
    name: "--repo",
    description:
      "Add one or more comma-separated repositories to a V3 cloud session",
    args: { name: "owner/repository" },
  },
];

const chatOptions: Fig.Option[] = [
  ...harnessOptions,
  ...sessionOptions,
  {
    name: "--agent-engine",
    description: "Agent harness for this session",
    exclusiveOn: ["--v2", "--v3"],
    args: { name: "engine", suggestions: engines },
  },
  agentOption(),
  modelOption,
  effortOption,
  ...trustOptions(),
  {
    name: "--no-interactive",
    description: "Print the first response to STDOUT without interactive mode",
  },
  {
    name: "--resume-picker",
    description: "Open the interactive picker to choose a session to resume",
  },
  {
    name: "--sessions",
    description: "Open the V3 session dashboard",
  },
  {
    name: "--list-sessions",
    description: "List all saved chat sessions for the current directory",
  },
  {
    name: "--delete-session",
    description: "Delete a saved chat session by ID",
    args: { name: "id" },
  },
  {
    name: "--list-models",
    description: "Display available models",
  },
  {
    name: "--format",
    description: "Output format of --list-models",
    args: { name: "format", suggestions: outputFormats },
  },
  {
    name: "--mode",
    description: "V3 session mode",
    args: {
      name: "mode",
      suggestions: [
        { name: "default", description: "Default mode" },
        { name: "spec", description: "Spec-driven development (local only)" },
        { name: "vibe", description: "Alias of default" },
      ],
    },
  },
  {
    name: "--output-format",
    description: "Emit run events as JSON Lines on stdout (V2/V3 only)",
    args: { name: "format", suggestions: ["stream-json"] },
  },
  {
    name: "--sandbox",
    description: "Require the local command sandbox for a V3 headless run",
  },
  {
    name: "--require-mcp-startup",
    description: "Exit with code 3 if any MCP server fails to start",
  },
  {
    name: "--wrap",
    description: "Line wrapping mode",
    args: { name: "mode", suggestions: ["always", "never", "auto"] },
  },
];

// ponytail: static list from reference/settings and cli/voice; settings marked "classic only" are left out
const settingKeys: Fig.Suggestion[] = [
  ["telemetry.enabled", "Enable/disable telemetry collection (boolean)"],
  ["telemetryClientId", "Client identifier for telemetry (string)"],
  ["chat.defaultModel", "Default AI model for conversations (string)"],
  ["chat.defaultAgent", "Default agent configuration (string)"],
  ["chat.agentEngine", "Agent harness: v3, v2 or v1 (string, global only)"],
  ["chat.greeting.enabled", "Show greeting message on chat start (boolean)"],
  ["chat.enableNotifications", "Enable notification alerts (boolean)"],
  ["chat.notificationMethod", "Notification delivery: auto, bel or osc9"],
  ["chat.notificationSound", "Play a tone with each notification (boolean)"],
  ["chat.disableWrap", "Emit output without hard line breaks (boolean)"],
  ["chat.disableAutoCompaction", "Disable automatic summarization (boolean)"],
  ["compaction.autoCompactionThreshold", "Context % that starts compaction"],
  ["compaction.excludeMessages", "Minimum message pairs kept (number)"],
  ["compaction.excludeContextWindowPercent", "Minimum context % kept"],
  ["chat.enablePromptHints", "Show startup hints (boolean)"],
  ["chat.historyMode", "Prompt history scope: session or global"],
  ["chat.sessionDashboard.scope", "Session dashboard scope: current or all"],
  ["chat.sessionDashboard.indexResponses", "Index agent responses (boolean)"],
  ["chat.disableGranularTrust", "Disable tiered trust options (boolean)"],
  ["chat.autoExpandToolOutput", "Auto-expand tool output (boolean)"],
  ["chat.outputStyle", "V3 response style (string)"],
  ["chat.allowAnimations", "Animated spinners and shimmers (boolean)"],
  ["chat.allowAsciiArt", "Unicode symbols and box-drawing (boolean)"],
  ["chat.allowIcons", "Status indicator icons (boolean)"],
  ["chat.showThinking", "Thinking blocks: expanded, collapsed or off"],
  ["chat.terminalTitle", "Set the terminal window title (boolean)"],
  ["chat.startFullscreen", "Start sessions in fullscreen (boolean)"],
  ["chat.preserveScrollback", "Preserve terminal history (boolean)"],
  ["chat.screenReader", "Screen reader support: auto, on or off"],
  ["chat.enableCustomSpinnerVerbs", "Use chat.spinnerVerbs (boolean)"],
  ["chat.enableKnowledge", "Enable knowledge base functionality (boolean)"],
  ["chat.enableCodeIntelligence", "Enable V3 code intelligence (boolean)"],
  ["knowledge.defaultIncludePatterns", "Default include patterns (array)"],
  ["knowledge.defaultExcludePatterns", "Default exclude patterns (array)"],
  ["knowledge.maxFiles", "Maximum files for indexing (number)"],
  ["knowledge.chunkSize", "Text chunk size for processing (number)"],
  ["knowledge.chunkOverlap", "Overlap between text chunks (number)"],
  ["knowledge.indexType", "Type of knowledge index (string)"],
  ["chat.keybindings.cancelStream", "Key to cancel a streaming response"],
  ["chat.keybindings.closeMenu", "Key to close overlay panels"],
  ["chat.keybindings.quit", "Key to exit the chat session"],
  ["chat.keybindings.viewDiagram", "Key to open a wide Mermaid diagram"],
  ["toolSearch.enabled", "Load MCP tools on demand (boolean)"],
  ["toolSearch.minPct", "Tool Search context-window threshold (number)"],
  ["toolSearch.minTokens", "Tool Search token threshold (number)"],
  ["chat.enableThinking", "Enable the thinking tool (boolean)"],
  ["chat.enableWorkflows", "Enable declarative Workflows in V3 (boolean)"],
  ["chat.workflowLaunch", "When-asked, large-tasks or delegate-all"],
  ["chat.enableSessionRecap", "Generate automatic session recaps (boolean)"],
  ["chat.enableAutoAgentUpgrade", "Upgrade V2 agents on V3 start (boolean)"],
  ["app.disableAutoupdates", "Disable background auto-updates (boolean)"],
  ["app.warnOnElevatedPrivileges", "Warn when started as root (boolean)"],
  ["api.timeout", "Streaming response timeout in seconds (number)"],
  ["api.streamIdleSoftTimeout", "Seconds of silence before a stall warning"],
  ["api.streamIdleHardTimeout", "Seconds of silence before cancelling"],
  ["api.subagentTimeout", "Seconds a subagent can sit idle (number)"],
  ["auth.portalUrl", "Sign-in portal opened by kiro-cli login (string)"],
  ["mcp.initTimeout", "MCP server initialization timeout in ms (number)"],
  ["mcp.noInteractiveTimeout", "Non-interactive MCP timeout in ms (number)"],
  ["mcp.loadedBefore", "Track previously loaded MCP servers (boolean)"],
  ["acp.agentEngine", "Agent harness for kiro-cli acp: v3, v2 or v1"],
  ["voice.modelSize", "Whisper model size: base or small"],
  ["voice.language", "Transcription language (auto to detect)"],
  ["voice.silenceTimeout", "Seconds of silence before recording stops"],
  ["voice.maxSessionTime", "Maximum recording length in seconds"],
  ["voice.autoSubmit", "Submit the transcription automatically (boolean)"],
  ["voice.serverUrl", "Remote voice server URL (string)"],
].map(([name, description]) => ({ name, description }));

const integrationArg: Fig.Arg = {
  name: "integration",
  suggestions: [
    {
      name: "kiro-command-router",
      description: "Route the kiro command between CLI and IDE",
    },
  ],
};

const silentOption: Fig.Option = {
  name: ["-s", "--silent"],
  description: "Suppress status messages",
};

const integrationAction = (
  name: string,
  description: string,
  options: Fig.Option[]
): Fig.Subcommand => ({ name, description, options, args: integrationArg });

const forceOption = (description: string): Fig.Option => ({
  name: "--force",
  description,
});

const nameOption = (description = "Server name"): Fig.Option => ({
  name: "--name",
  description,
  args: { name: "name" },
});

const mcpScopeOption: Fig.Option = {
  name: "--scope",
  description: "Scope",
  args: { name: "scope", suggestions: scopes },
};

const scopeArg: Fig.Arg = {
  name: "scope",
  isOptional: true,
  suggestions: scopes,
};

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
        { name: "list", description: "List the available agents" },
        {
          name: "create",
          description: "Create an agent config",
          options: [
            {
              name: "--directory",
              description: "Where to save the agent (default: global)",
              args: {
                name: "directory",
                template: "folders",
                suggestions: ["workspace", "global"],
              },
            },
            {
              name: "--from",
              description: "Template agent to base the new agent on",
              args: { name: "agent" },
            },
          ],
          args: { name: "name" },
        },
        {
          name: "edit",
          description: "Edit an existing agent config (default: current)",
          args: { name: "name", isOptional: true },
        },
        {
          name: "validate",
          description: "Validate a config with the given path",
          options: [
            {
              name: "--path",
              description: "Path to the agent config",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
        {
          name: "migrate",
          description: "Migrate profiles to agents (may overwrite agents)",
        },
        {
          name: "set-default",
          description: "Define a default agent to use when starting a session",
          args: { name: "name" },
        },
        {
          name: "upgrade",
          description: "Upgrade the V2 agent configs in a directory to V3",
          options: [
            {
              name: "--dry-run",
              description: "Preview changes and warnings without writing",
            },
            {
              name: "--no-backup",
              description: "Don't keep a .bak backup of each changed file",
            },
          ],
          args: { name: "directory", template: "folders" },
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
          description: "Agent harness for the server",
          args: { name: "engine", suggestions: engines },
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
          description: "Sign in in the terminal, then exit",
        },
        agentOption("Custom agent to start with (V2 only)"),
        { ...modelOption, description: "Model for the session (V2 only)" },
        {
          ...effortOption,
          description: "Initial reasoning effort level (V2 only)",
        },
        ...trustOptions("-a"),
      ],
    },
    {
      name: "crew",
      description: "Launch Kiro Crew or pass arguments to its CLI",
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
      name: "update",
      description: "Update Kiro CLI to the latest version",
      options: [
        {
          name: "--check",
          description: "Only check for updates without installing",
        },
        forceOption(
          "Install the advertised version even if it is not newer (can reinstall or downgrade)"
        ),
      ],
    },
    {
      name: "uninstall",
      description: "Remove ~/.local/bin/kiro-cli and sign out",
    },
    {
      name: "integrations",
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
              {
                name: "free",
                description: "Builder ID, Google or GitHub",
              },
              { name: "pro", description: "Identity Center" },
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
          description: "Force the device flow (for remote/SSH environments)",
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
      name: "settings",
      description: "Manage kiro-cli configuration settings",
      subcommands: [
        {
          name: "open",
          description: "Open the settings file in the default editor",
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
          ],
        },
      ],
      options: [
        {
          name: ["-d", "--delete"],
          description: "Delete a setting",
        },
        formatOption(),
        {
          name: "--global",
          description: "Use the global settings file (default)",
          exclusiveOn: ["--workspace"],
        },
        {
          name: "--workspace",
          description: "Use the current project's settings file",
          exclusiveOn: ["--global"],
        },
      ],
      args: [
        { name: "key", isOptional: true, suggestions: settingKeys },
        { name: "value", isOptional: true },
      ],
    },
    {
      name: "diagnostic",
      description: "Generate a system information report",
      options: [
        formatOption("Output format (plain prints TOML)"),
        { ...forceOption("Has no effect"), hidden: true },
      ],
    },
    {
      name: "doctor",
      description: "Retired in 3.0: use diagnostic or issue",
      deprecated: true,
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
            nameOption("Server name (required for a custom server)"),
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
              description: "How a V3 session gets the server's access token",
              dependsOn: ["--url"],
              args: {
                name: "mode",
                suggestions: [
                  {
                    name: "browser",
                    description: "Sign in in a browser (default)",
                  },
                  {
                    name: "enterprise",
                    description: "Use only the organization sign-in",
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
            forceOption("Overwrite an existing server"),
          ],
        },
        {
          name: "remove",
          description: "Remove a server",
          options: [nameOption(), mcpScopeOption],
        },
        {
          name: "list",
          description: "List configured servers",
          args: scopeArg,
        },
        {
          name: "import",
          description: "Import server configuration from a file",
          options: [
            {
              name: "--file",
              description: "Configuration file",
              args: { name: "file", template: "filepaths" },
            },
            forceOption("Overwrite existing servers"),
          ],
          args: scopeArg,
        },
        {
          name: "status",
          description: "Get the status of a server",
          options: [nameOption()],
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
                nameOption("Display name shown in /mcp"),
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
                forceOption("Replace a different existing identity provider"),
              ],
            },
            {
              name: "show",
              description: "Print the stored identity provider as JSON",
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
      name: "voice-serve",
      description: "Run the local voice server for a cloud desktop",
    },
    {
      name: "voice-cloud-setup",
      description: "Start the voice server and open a reverse SSH tunnel",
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
      args: { name: "cloud-hostname" },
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
    },
    agentOption("Start a conversation with this custom agent"),
    ...harnessOptions,
    ...sessionOptions,
    {
      name: ["--legacy-ui", "--classic"],
      description: "Retired Classic interface: offers V3 instead",
      deprecated: true,
      exclusiveOn: ["--v2"],
    },
  ],
};

export default completion;
