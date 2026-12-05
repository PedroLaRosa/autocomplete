// Cursor CLI v2026.12.04-3564be9 (Homebrew cask cursor-cli and Docker Hub
// sbx/cursor-mixin tags, 2026-12-04). Source: the commander tree in the
// release bundle's index.js (sbx/cursor-mixin:2026.12.04-3564be9), read
// statically: every command, argument, option and choice list. Hidden
// commands (acp, sandbox, dev, repo, local-worker, worker-server, worker
// self-test, upgrade, set-channel, get-channel, install, record, per-model
// shortcuts) and hidden root flags (-k, --auth-token, --token-command,
// --data-dir and other internal ones) are intentionally omitted. The
// `automations` and `cloud` groups are registered only when the account's
// feature gates (automations_config_as_code, cli_factory) are on.

const formatOption: Fig.Option = {
  name: "--format",
  description: "Output format",
  args: { name: "format", suggestions: ["text", "json"] },
};

const yesOption: Fig.Option = {
  name: "--yes",
  description: "Skip confirmation (required unless --dry-run)",
};

const dryRunOption = (what: string): Fig.Option => ({
  name: "--dry-run",
  description: `Print the ${what} request without executing`,
});

const promptArg: Fig.Arg = {
  name: "prompt",
  description: "Initial prompt for the agent",
  isOptional: true,
  isVariadic: true,
};

const sessionOptions: Fig.Option[] = [
  {
    name: ["-p", "--print"],
    description: "Print responses to console (non-interactive, all tools)",
  },
  {
    name: "--output-format",
    description: "Output format (only with --print)",
    args: { name: "format", suggestions: ["text", "json", "stream-json"] },
  },
  {
    name: "--stream-partial-output",
    description: "Stream partial output as text deltas (stream-json only)",
  },
  {
    name: "--mode",
    description: "Start in the given execution mode",
    args: {
      name: "mode",
      suggestions: [
        { name: "plan", description: "Read-only planning, no edits" },
        { name: "ask", description: "Read-only Q&A" },
      ],
    },
  },
  {
    name: "--plan",
    description: "Start in plan mode (shorthand for --mode=plan)",
  },
  {
    name: "--resume",
    description: "Resume a chat session",
    args: { name: "chatId", isOptional: true },
  },
  {
    name: "--continue",
    description: "Continue the previous session",
  },
  {
    name: "--model",
    description: "Model to use",
    args: { name: "model" },
  },
  {
    name: "--list-models",
    description: "List available models and exit",
  },
  {
    name: ["-f", "--force"],
    description: "Force allow commands unless explicitly denied",
  },
  {
    name: "--yolo",
    description: "Alias for --force (Run Everything)",
  },
  {
    name: "--auto-review",
    description: "Use Auto-review run mode for approvals",
  },
  {
    name: "--sandbox",
    description: "Enable or disable sandbox mode (overrides config)",
    args: { name: "mode", suggestions: ["enabled", "disabled"] },
  },
  {
    name: "--approve-mcps",
    description: "Automatically approve all MCP servers",
  },
  {
    name: "--trust",
    description: "Trust the current workspace without prompting",
  },
  {
    name: "--workspace",
    description: "Workspace directory or saved workspace name to use",
    args: { name: "path-or-name", template: "folders" },
  },
  {
    name: "--add-dir",
    description: "Add a directory to the workspace at launch",
    isRepeatable: true,
    args: { name: "path", template: "folders" },
  },
  {
    name: "--plugin-dir",
    description: "Load a local plugin directory",
    isRepeatable: true,
    args: { name: "path", template: "folders" },
  },
  {
    name: ["-w", "--worktree"],
    description: "Run in a new Git worktree under ~/.cursor/worktrees",
    args: { name: "name", isOptional: true },
  },
  {
    name: "--worktree-base",
    description: "Branch or ref to base the new worktree on",
    args: { name: "branch" },
  },
  {
    name: "--skip-worktree-setup",
    description: "Skip setup scripts from .cursor/worktrees.json",
  },
  {
    name: "--image",
    description: "Attach an image to a headless prompt (internal)",
    hidden: true,
    isRepeatable: true,
    args: { name: "path", template: "filepaths" },
  },
];

const identifierArg: Fig.Arg = {
  name: "identifier",
  description: "MCP server identifier",
};

const workerOptions: Fig.Option[] = [
  {
    name: "--auth-token-file",
    description: "File containing the worker auth token",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--worker-dir",
    description: "Workspace root to expose to agents",
    isRepeatable: true,
    args: { name: "path", template: "folders" },
  },
  {
    name: "--management-addr",
    description: "Listen address for /healthz, /readyz and /metrics",
    args: { name: "address" },
  },
  {
    name: "--bridge-http-version",
    description: "HTTP version for the worker's stream to Cursor",
    args: { name: "version", suggestions: ["2", "1.1"] },
  },
  {
    name: "--label",
    description: "Add a worker label",
    isRepeatable: true,
    args: { name: "key=value" },
  },
  {
    name: "--labels-file",
    description: "JSON or TOML labels file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--idle-release-timeout",
    description: "Seconds to stay connected while idle (0 disables)",
    args: { name: "seconds" },
  },
  {
    name: "--pool",
    description: "Join a team Self-Hosted Pool (default pool: default)",
    args: { name: "name", isOptional: true },
  },
  {
    name: "--single-use",
    description: "Legacy alias for --pool",
  },
  {
    name: "--pool-name",
    description: "Deprecated alias for --pool <name>",
    deprecated: true,
    args: { name: "name" },
  },
  {
    name: "--mint-scm-token",
    description: "Receive short-lived SCM tokens during claimed runs",
  },
  {
    name: "--mint-github-token",
    description: "Legacy alias for --mint-scm-token",
    deprecated: true,
  },
  {
    name: "--clone-git-repos",
    description: "Check out the agent's Git repos on claim",
  },
  {
    name: "--sync-dashboard-secrets",
    description: "Receive Cloud Agent secrets as env vars during runs",
  },
  {
    name: "--on-session-start",
    description: "Command to run after each claim",
    args: { name: "command" },
  },
  {
    name: "--on-session-end",
    description: "Command to run before each claim is torn down",
    args: { name: "command" },
  },
  {
    name: "--mcp-tool-timeout",
    description: "Stdio MCP tool call timeout",
    isRepeatable: true,
    args: { name: "server[/tool]=seconds" },
  },
  {
    name: "--identity-socket",
    description: "Serve a per-claim OIDC token socket to agents",
  },
  {
    name: "--computer-use",
    description: "Let agents drive this machine's desktop",
  },
  {
    name: "--no-computer-use",
    description: "Disable agent computer use on this worker",
  },
  {
    name: "--display",
    description: "Linux only: X11 display to use for --computer-use",
    args: { name: "display" },
  },
  {
    name: "--share-desktop",
    description: "Let viewers watch or control the desktop",
    args: {
      name: "mode",
      isOptional: true,
      suggestions: ["view", "view_and_control", "off"],
    },
  },
  {
    name: "--no-share-desktop",
    description: "Disable desktop sharing on this worker",
  },
  {
    name: "--connect-workspace",
    description: "Linux only: allow opening a live workspace",
  },
  {
    name: "--no-connect-workspace",
    description: "Disable live workspace (cursor-server) on this worker",
  },
  {
    name: "--name",
    description: "Display name (default: hostname)",
    args: { name: "name" },
  },
  {
    name: "--data-dir",
    description: "Base directory for logs, artifacts and recordings",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--wait",
    description: "Wait for another worker on this data directory to stop",
    args: { name: "seconds", isOptional: true },
  },
  {
    name: "--debug",
    description: "Print debug diagnostics before starting bridge mode",
  },
  {
    name: "--worker-id",
    description: "Stable worker ID to register with",
    hidden: true,
    args: { name: "id" },
  },
];

const helpSubcommand: Fig.Subcommand = {
  name: "help",
  description: "Display help for command",
  args: { name: "command", isOptional: true, template: "help" },
};

const automationKeyArg: Fig.Arg = {
  name: "keyOrId",
  description: "Deploy key or automation UUID",
};

const managedBySuggestions = ["UI", "DEPLOY", "ANY", "all"];

const automationsSubcommand: Fig.Subcommand = {
  name: "automations",
  description: "Validate and deploy declarative automation YAML files",
  subcommands: [
    {
      name: "validate",
      description: "Validate a declarative automation YAML file",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "deploy",
      description: "Deploy a declarative automation YAML file",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "list",
      description: "List automations visible to the authenticated user",
      options: [
        formatOption,
        {
          name: "--scope",
          description: "Filter by automation scope",
          args: {
            name: "scope",
            suggestions: [
              "user",
              "team_visible",
              "team_editable_user",
              "team_editable",
              "team",
              "all",
            ],
          },
        },
        {
          name: "--managed-by",
          description: "Filter by authoring mode",
          args: { name: "managedBy", suggestions: managedBySuggestions },
        },
      ],
    },
    {
      name: "get",
      description: "Fetch a single automation",
      args: automationKeyArg,
      options: [
        formatOption,
        {
          name: "--yaml",
          description: "Emit the automation as a deploy-ready YAML document",
        },
      ],
    },
    {
      name: "delete",
      description: "Delete an automation",
      args: automationKeyArg,
      options: [yesOption, dryRunOption("delete")],
    },
    {
      name: "adopt",
      description: "Bind a deploy key to an existing automation",
      args: automationKeyArg,
      options: [
        {
          name: "--key",
          description: "Deploy key to bind to the automation",
          isRequired: true,
          args: { name: "deployKey" },
        },
        {
          name: "--managed-by",
          description: "Authoring mode after adoption",
          args: { name: "managedBy", suggestions: ["ANY", "DEPLOY"] },
        },
        dryRunOption("adopt"),
      ],
    },
    {
      name: "pull",
      description: "Download visible automations as YAML deploy specs",
      args: {
        name: "directory",
        isOptional: true,
        template: "folders",
        description: "Output directory (default: ./automations)",
      },
      options: [
        {
          name: "--include-ui",
          description: "Include UI-managed automations",
        },
        {
          name: "--stdout",
          description: "Emit JSON-per-line records instead of writing to disk",
        },
      ],
    },
    {
      name: "test",
      description: "Trigger a test run with a synthetic sample payload",
      args: automationKeyArg,
      options: [
        formatOption,
        {
          name: "--trigger",
          description: "Which trigger kind to simulate",
          isRequired: true,
          args: {
            name: "kind",
            suggestions: [
              "cron",
              "pr",
              "push",
              "slack",
              "linear",
              "ci",
              "webhook",
              "slack-channel-created",
              "pagerduty",
              "sentry",
            ],
          },
        },
        {
          name: "--payload-file",
          description: "JSON file whose fields populate the sample payload",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--payload",
          description: "Inline JSON whose fields populate the sample payload",
          args: { name: "json" },
        },
        {
          name: "--trigger-index",
          description: "Index of the trigger to test (0-based)",
          args: { name: "n" },
        },
        {
          name: "--test-repo",
          description: "Workflow-level repo override for non-git triggers",
          args: { name: "url" },
        },
        {
          name: "--test-branch",
          description: "Workflow-level branch override for non-git triggers",
          args: { name: "name" },
        },
      ],
    },
    {
      name: "runs",
      description: "Inspect automation runs",
      subcommands: [
        {
          name: "list",
          description: "List recent runs for an automation",
          args: automationKeyArg,
          options: [
            formatOption,
            {
              name: "--limit",
              description: "Max number of runs to return (default 50)",
              args: { name: "n" },
            },
            {
              name: "--cursor",
              description: "Pagination cursor (UUID of last run)",
              args: { name: "cursor" },
            },
            {
              name: "--kind",
              description: "Which category of runs to list",
              args: { name: "kind", suggestions: ["execution", "filter"] },
            },
          ],
        },
        {
          name: "get",
          description: "Fetch a single automation run",
          args: { name: "backgroundComposerId" },
          options: [formatOption],
        },
        helpSubcommand,
      ],
    },
  ],
};

const cloudSubcommand: Fig.Subcommand = {
  name: "cloud",
  description: "Manage cloud agents",
  subcommands: [
    {
      name: "list",
      description: "List cloud agents",
      options: [
        formatOption,
        {
          name: ["-n", "--limit"],
          description: "Maximum number of agents to return (default 20)",
          args: { name: "number" },
        },
        {
          name: "--repo",
          description: "Filter by repository URL",
          args: { name: "url" },
        },
        { name: "--team", description: "Include team-wide agents" },
        {
          name: "--status",
          description: "Filter by status",
          args: {
            name: "status",
            suggestions: [
              "running",
              "finished",
              "error",
              "creating",
              "expired",
              "archived",
              "all",
            ],
          },
        },
      ],
    },
    {
      name: "get",
      description: "Fetch a single cloud agent by background composer ID",
      args: { name: "id" },
      options: [formatOption],
    },
    {
      name: "transcript",
      description: "Fetch a cloud agent's conversation transcript as JSONL",
      args: { name: "id" },
      options: [
        formatOption,
        {
          name: "--stdout",
          description: "Print the transcript to stdout instead of to disk",
        },
      ],
    },
  ],
};

const completionSpec: Fig.Spec = {
  name: "cursor-agent",
  description: "Cursor CLI: AI coding agent in your terminal",
  subcommands: [
    {
      name: "agent",
      description: "Start the Cursor Agent",
      options: sessionOptions,
      args: promptArg,
    },
    { name: "login", description: "Authenticate with Cursor" },
    {
      name: "logout",
      description: "Sign out and clear stored authentication",
    },
    {
      name: ["status", "whoami"],
      description: "View authentication status",
      options: [formatOption],
    },
    {
      name: "about",
      description: "Display version, system, and account information",
      options: [formatOption],
    },
    { name: "models", description: "List available models for this account" },
    automationsSubcommand,
    cloudSubcommand,
    {
      name: "mcp",
      description: "Manage MCP servers",
      subcommands: [
        {
          name: "login",
          description: "Authenticate with an MCP server from mcp.json",
          args: identifierArg,
        },
        {
          name: "list",
          description: "List configured MCP servers and their status",
        },
        {
          name: "list-tools",
          description: "List available tools for an MCP server",
          args: identifierArg,
        },
        {
          name: "enable",
          description: "Add an MCP server to the local approved list",
          args: identifierArg,
        },
        {
          name: "disable",
          description: "Disable an MCP server",
          args: identifierArg,
        },
      ],
    },
    {
      name: "plugin",
      description: "Manage plugins and plugin marketplaces",
      subcommands: [
        {
          name: "marketplace",
          description: "Manage plugin marketplaces",
          subcommands: [
            {
              name: "add",
              description: "Add a marketplace from a git repository URL",
              args: { name: "gitUrl" },
              options: [
                {
                  name: "--git-ref",
                  description: "Branch, tag, or commit to index",
                  args: { name: "ref" },
                },
              ],
            },
            {
              name: "list",
              description: "List plugin marketplaces visible to this account",
              options: [formatOption],
            },
            {
              name: "update",
              description: "Re-index a marketplace from its git repository",
              args: { name: "nameOrUrl" },
            },
            {
              name: "remove",
              description: "Remove a marketplace by name or git URL",
              args: { name: "nameOrUrl" },
            },
          ],
        },
      ],
    },
    {
      name: "persist",
      description: "Start a session that survives terminal disconnects",
      options: sessionOptions,
      args: promptArg,
      subcommands: [
        {
          name: "attach",
          description: "Attach to a persistent session",
          args: { name: "session" },
        },
        { name: "list", description: "List persistent sessions" },
        {
          name: "stop",
          description: "Stop a persistent session",
          args: { name: "session" },
        },
      ],
    },
    {
      name: "env",
      description: "Manage Cloud Agent environments",
      subcommands: [
        {
          name: "list",
          description: "List environments and their IDs",
          options: [
            formatOption,
            {
              name: "--scope",
              description: "Filter by environment scope",
              args: {
                name: "scope",
                suggestions: ["personal", "team", "all"],
              },
            },
            {
              name: ["-n", "--limit"],
              description: "Maximum number of environments",
              args: { name: "number" },
            },
          ],
        },
        {
          name: "get",
          description: "Show your personal environments for a repository",
          args: { name: "repoUrl" },
          options: [formatOption],
        },
        {
          name: "deploy",
          description: "Save an environment.json file for a repository",
          args: { name: "file", template: "filepaths" },
          options: [
            {
              name: "--repo",
              description: "Repository URL this environment applies to",
              args: { name: "url" },
            },
            {
              name: "--team",
              description: "Save as a team environment instead of personal",
            },
            {
              name: "--scm-repo-node-id",
              description: "GitHub node_id or GitLab project ID for the repo",
              args: { name: "id" },
            },
            {
              name: "--git-enterprise-uuid",
              description: "Git enterprise UUID for GHE or GitLab self-hosted",
              args: { name: "uuid" },
            },
            {
              name: "--name",
              description: "Display name for the environment",
              args: { name: "name" },
            },
            {
              name: "--env",
              description: "Public ID of an existing environment to update",
              args: { name: "publicId" },
            },
          ],
        },
        {
          name: "delete",
          description: "Delete an environment by public ID",
          args: { name: "publicId" },
          options: [
            {
              name: "--team",
              description: "The environment is a team environment",
            },
            yesOption,
            dryRunOption("delete"),
          ],
        },
      ],
    },
    {
      name: "team",
      description: "View or switch the active team",
      subcommands: [
        {
          name: "list",
          description: "List the teams this account belongs to (default)",
          options: [formatOption],
        },
        {
          name: "switch",
          description: "Switch the active team by ID or name",
          args: { name: "team", isOptional: true },
          options: [formatOption],
        },
        helpSubcommand,
      ],
    },
    {
      name: "bedrock",
      description: "Configure AWS Bedrock access",
      subcommands: [
        {
          name: "configure",
          description: "Configure AWS Bedrock credentials, region, test model",
          options: [
            {
              name: "--access-key",
              description: "AWS Access Key ID",
              args: { name: "key" },
            },
            {
              name: "--secret-key",
              description: "AWS Secret Access Key",
              args: { name: "key" },
            },
            {
              name: "--from-env",
              description: "Read credentials from AWS_* environment variables",
            },
            {
              name: "--region",
              description: "AWS region (e.g. us-east-1)",
              args: { name: "region" },
            },
            {
              name: "--test-model",
              description: "Bedrock model ID used for validation",
              args: { name: "model" },
            },
          ],
        },
        {
          name: "enable",
          description: "Enable Bedrock mode (requires stored credentials)",
        },
        {
          name: "use-team-role",
          description: "Enable Bedrock configured by your team",
        },
        {
          name: "status",
          description: "Show Bedrock configuration and team-role availability",
        },
        {
          name: "test",
          description: "Validate stored Bedrock credentials with the backend",
        },
        {
          name: "clear",
          description: "Clear stored Bedrock credentials and disable mode",
        },
        {
          name: "disable",
          description: "Disable Bedrock mode but keep stored credentials",
        },
        helpSubcommand,
      ],
    },
    {
      name: "worker",
      description: "Run a self-hosted Cloud Agent worker on this machine",
      options: workerOptions,
      subcommands: [
        {
          name: "start",
          description: "Start the worker and connect to Cursor",
          options: [
            ...workerOptions,
            { name: "--verbose", description: "Enable verbose startup logs" },
          ],
        },
        {
          name: "debug",
          description: "Run preflight diagnostics for auth, privacy, routing",
          options: [{ name: "--json", description: "Output report as JSON" }],
        },
        {
          name: "controller",
          description: "Start workers from a spawn hook for pools",
          options: [
            {
              name: "--spawn",
              description: "Script to run per claim or missing warm worker",
              isRequired: true,
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--worker-endpoint",
              description: "Worker backend URL for --identity-token-file",
              args: { name: "url" },
            },
            {
              name: "--pool",
              description: "Pool to watch",
              isRepeatable: true,
              exclusiveOn: ["--all-pools"],
              args: { name: "name" },
            },
            {
              name: "--all-pools",
              description: "Watch the team-wide pending-requests list",
              exclusiveOn: ["--pool"],
            },
            {
              name: "--warm-idle",
              description: "Keep this many idle workers per pool",
              args: { name: "count" },
            },
            {
              name: "--repository",
              description: "Filter pending requests by repository",
              args: { name: "url" },
            },
            {
              name: "--grok-bot",
              description: "Serve one Grok Bot pool (warm-idle only)",
            },
            {
              name: "--state-dir",
              description: "Directory for the pool's worker records",
              args: { name: "dir", template: "folders" },
            },
            {
              name: "--session-token",
              description: "Give the spawn hook a session token per claim",
            },
            {
              name: "--identity-audience",
              description: "Request a signed identity token per claim",
              args: { name: "aud" },
            },
            {
              name: "--identity-token-file",
              description: "Authenticate with an OIDC identity token file",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--team-id",
              description: "Team that owns the pool (--identity-token-file)",
              args: { name: "id" },
            },
          ],
        },
        helpSubcommand,
      ],
    },
    {
      name: "update",
      description: "Update Cursor Agent to the latest version",
      options: [
        {
          name: "--channel",
          description: "Update from this release channel",
          args: {
            name: "channel",
            suggestions: [
              "cursor",
              "prod",
              "lab",
              {
                name: "grok",
                description: "Switch to the Grok CLI (when enabled)",
              },
            ],
          },
        },
      ],
    },
    { name: "ls", description: "List previous chats and pick one to resume" },
    { name: "resume", description: "Resume the latest chat session" },
    {
      name: "create-chat",
      description: "Create a new empty chat and return its ID",
    },
    {
      name: ["generate-rule", "rule"],
      description: "Generate a new Cursor rule with interactive prompts",
    },
    {
      name: "install-shell-integration",
      description: "Install shell integration to ~/.zshrc",
    },
    {
      name: "uninstall-shell-integration",
      description: "Remove shell integration from ~/.zshrc",
    },
    helpSubcommand,
  ],
  options: [
    { name: ["-v", "--version"], description: "Output the version number" },
    {
      name: "--api-key",
      description: "API key for authentication (or CURSOR_API_KEY)",
      isPersistent: true,
      args: { name: "key" },
    },
    {
      name: ["-H", "--header"],
      description: "Add a custom request header ('Name: Value')",
      isPersistent: true,
      isRepeatable: true,
      args: { name: "header" },
    },
    {
      name: ["-e", "--endpoint"],
      description: "Target API endpoint URL (or CURSOR_API_ENDPOINT)",
      isPersistent: true,
      args: { name: "url" },
    },
    ...sessionOptions,
    {
      name: ["-h", "--help"],
      description: "Display help for command",
      isPersistent: true,
    },
  ],
  args: promptArg,
};

export default completionSpec;
