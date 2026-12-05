// Gemini CLI v0.72.0 (npm "latest" of @google/gemini-cli, 2026-12-04). Source: yargs definitions in
// packages/cli/src/config/config.ts and packages/cli/src/commands/** at the v0.72.0 tag (identical to v0.71.1).
// Not listed: hidden test flags (--fake-responses, --fake-responses-non-strict, --record-responses, --isCommand).
// Model list baked from packages/core/src/config/models.ts; `gemini models list -o json` needs auth and a
// full CLI boot, too slow for a generator. ponytail: re-bake on sync.

const models: Fig.Suggestion[] = [
  { name: "auto", description: "Let Gemini CLI pick the model" },
  { name: "pro", description: "Alias for the current Pro model" },
  { name: "flash", description: "Alias for the current Flash model" },
  { name: "flash-lite", description: "Alias for the current Flash Lite model" },
  { name: "gemini-3.1-pro-preview" },
  { name: "gemini-3-pro-preview" },
  { name: "gemini-3-flash-preview" },
  { name: "gemini-3.8-flash" },
  { name: "gemini-3.5-flash" },
  { name: "gemini-3.5-flash-lite" },
  { name: "gemini-3.1-flash-lite" },
  { name: "gemini-2.5-pro" },
];

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show help",
  isPersistent: true,
};

const consent = (what: string): Fig.Option => ({
  name: "--consent",
  description: `Acknowledge the security risks of ${what} and skip the confirmation prompt`,
});

const scope = (
  description: string,
  values = ["user", "workspace"],
  short = false
): Fig.Option => ({
  name: short ? ["-s", "--scope"] : "--scope",
  description,
  args: { name: "scope", suggestions: values },
});

const outputFormat = (values: string[]): Fig.Option => ({
  name: ["-o", "--output-format"],
  description: "The format of the CLI output",
  args: { name: "format", suggestions: values },
});

const port = (description: string): Fig.Option => ({
  name: "--port",
  description,
  args: { name: "port" },
});

const list = (name: string): Fig.Arg => ({
  name,
  description: "Comma-separated or repeated",
});

const extensions: Fig.Subcommand = {
  name: ["extensions", "extension"],
  description: "Manage Gemini CLI extensions",
  subcommands: [
    {
      name: "install",
      description:
        "Installs an extension from a git repository URL or a local path",
      args: { name: "source", template: "folders" },
      options: [
        {
          name: "--ref",
          description: "The git ref to install from",
          args: { name: "ref" },
        },
        {
          name: "--auto-update",
          description: "Enable auto-update for this extension",
        },
        {
          name: "--pre-release",
          description: "Enable pre-release versions for this extension",
        },
        consent("installing an extension"),
        {
          name: "--skip-settings",
          description: "Skip the configuration on install process",
        },
      ],
    },
    {
      name: "uninstall",
      description: "Uninstalls one or more extensions",
      args: {
        name: "names",
        description: "Extension names or source paths",
        isVariadic: true,
        isOptional: true,
      },
      options: [
        { name: "--all", description: "Uninstall all installed extensions" },
      ],
    },
    {
      name: "list",
      description: "Lists installed extensions",
      options: [outputFormat(["text", "json"])],
    },
    {
      name: "update",
      description:
        "Updates all extensions or a named extension to the latest version",
      args: { name: "name", isOptional: true },
      options: [{ name: "--all", description: "Update all extensions" }],
    },
    {
      name: "disable",
      description: "Disables an extension",
      args: { name: "name" },
      options: [scope("The scope to disable the extension in")],
    },
    {
      name: "enable",
      description: "Enables an extension",
      args: { name: "name" },
      options: [
        scope(
          "The scope to enable the extension in. If not set, will be enabled in all scopes"
        ),
      ],
    },
    {
      name: "link",
      description:
        "Links an extension from a local path. Updates made to the local path will always be reflected",
      args: { name: "path", template: "folders" },
      options: [consent("installing an extension")],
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
            "custom-commands",
            "exclude-tools",
            "hooks",
            "mcp-server",
            "policies",
            "skills",
            "themes-example",
          ],
        },
      ],
    },
    {
      name: "validate",
      description: "Validates an extension from a local path",
      args: { name: "path", template: "folders" },
    },
    {
      name: "config",
      description: "Configure extension settings",
      args: [
        { name: "name", isOptional: true },
        {
          name: "setting",
          description: "Setting name or env var",
          isOptional: true,
        },
      ],
      options: [scope("The scope to set the setting in")],
    },
  ],
  options: [help],
};

const mcpName: Fig.Arg = { name: "name", description: "MCP server name" };

const mcp: Fig.Subcommand = {
  name: "mcp",
  description: "Manage MCP servers",
  subcommands: [
    {
      name: "add",
      description: "Add a server",
      args: [
        mcpName,
        {
          name: "commandOrUrl",
          description: "Command (stdio) or URL (sse, http)",
        },
        { name: "args", isVariadic: true, isOptional: true },
      ],
      options: [
        scope("Configuration scope", ["user", "project"], true),
        {
          name: ["-t", "--transport", "--type"],
          description: "Transport type",
          args: {
            name: "transport",
            suggestions: ["stdio", "sse", "http"],
            default: "stdio",
          },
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
        {
          name: "--timeout",
          description: "Set connection timeout in milliseconds",
          args: { name: "ms" },
        },
        {
          name: "--trust",
          description:
            "Trust the server (bypass all tool call confirmation prompts)",
        },
        {
          name: "--description",
          description: "Set the description for the server",
          args: { name: "text" },
        },
        {
          name: "--include-tools",
          description: "A comma-separated list of tools to include",
          args: list("tools"),
        },
        {
          name: "--exclude-tools",
          description: "A comma-separated list of tools to exclude",
          args: list("tools"),
        },
      ],
    },
    {
      name: "remove",
      description: "Remove a server",
      args: mcpName,
      options: [scope("Configuration scope", ["user", "project"], true)],
    },
    { name: "list", description: "List all configured MCP servers" },
    {
      name: "enable",
      description: "Enable an MCP server",
      args: mcpName,
      options: [
        { name: "--session", description: "Clear session-only disable" },
      ],
    },
    {
      name: "disable",
      description: "Disable an MCP server",
      args: mcpName,
      options: [
        { name: "--session", description: "Disable for current session only" },
      ],
    },
  ],
  options: [help],
};

const skillName: Fig.Arg = { name: "name", description: "Skill name" };

const skills: Fig.Subcommand = {
  name: ["skills", "skill"],
  description: "Manage agent skills",
  subcommands: [
    {
      name: "list",
      description: "Lists discovered agent skills",
      options: [
        {
          name: "--all",
          description: "Show all skills, including built-in ones",
        },
      ],
    },
    {
      name: "enable",
      description: "Enables an agent skill",
      args: skillName,
    },
    {
      name: "disable",
      description: "Disables an agent skill",
      args: skillName,
      options: [scope("The scope to disable the skill in", undefined, true)],
    },
    {
      name: "install",
      description:
        "Installs an agent skill from a git repository URL or a local path",
      args: { name: "source", template: "folders" },
      options: [
        scope("The scope to install the skill into"),
        {
          name: "--path",
          description:
            "Sub-path within the repository to install from (git sources only)",
          args: { name: "path" },
        },
        consent("installing a skill"),
      ],
    },
    {
      name: "link",
      description:
        "Links an agent skill from a local path. Updates to the source will be reflected immediately",
      args: { name: "path", template: "folders" },
      options: [
        scope("The scope to link the skill into"),
        consent("linking a skill"),
      ],
    },
    {
      name: "uninstall",
      description: "Uninstalls an agent skill by name",
      args: skillName,
      options: [scope("The scope to uninstall the skill from")],
    },
  ],
  options: [help],
};

const gemma: Fig.Subcommand = {
  name: "gemma",
  description: "Manage local Gemma model routing",
  subcommands: [
    {
      name: "setup",
      description: "Download and configure Gemma local model routing",
      options: [
        port("Port for the LiteRT server"),
        {
          name: "--skip-model",
          description: "Skip model download (binary only)",
        },
        {
          name: "--start",
          description: "Start the server after setup (default true)",
        },
        {
          name: "--no-start",
          description: "Don't start the server after setup",
        },
        {
          name: "--force",
          description: "Re-download binary and model even if already present",
        },
        {
          name: "--consent",
          description: "Skip interactive consent prompt (implies acceptance)",
        },
      ],
    },
    {
      name: "start",
      description: "Start the LiteRT-LM server",
      options: [port("Port for the LiteRT server")],
    },
    {
      name: "stop",
      description: "Stop the LiteRT-LM server",
      options: [port("Port where the LiteRT server is running")],
    },
    {
      name: "status",
      description: "Check Gemma local model routing status",
      options: [port("Port to check for the LiteRT server")],
    },
    {
      name: "logs",
      description: "View LiteRT-LM server logs",
      options: [
        {
          name: ["-n", "--lines"],
          description: "Show the last N lines and exit (omit to follow live)",
          args: { name: "N" },
        },
        {
          name: ["-f", "--follow"],
          description:
            "Follow log output (defaults to true when --lines is omitted)",
        },
      ],
    },
  ],
  options: [help],
};

const completionSpec: Fig.Spec = {
  name: "gemini",
  description:
    "Gemini CLI - Defaults to interactive mode. Use -p/--prompt for non-interactive (headless) mode",
  args: {
    name: "query",
    description:
      "Initial prompt. Runs in interactive mode by default; use -p/--prompt for non-interactive",
    isVariadic: true,
    isOptional: true,
  },
  subcommands: [
    mcp,
    extensions,
    skills,
    {
      name: ["hooks", "hook"],
      description: "Manage Gemini CLI hooks",
      subcommands: [
        {
          name: "migrate",
          description: "Migrate hooks from Claude Code to Gemini CLI",
          options: [
            {
              name: "--from-claude",
              description: "Migrate from Claude Code hooks",
            },
          ],
        },
      ],
      options: [help],
    },
    gemma,
    {
      name: "models",
      description: "Manage or list Gemini models",
      subcommands: [
        {
          name: "list",
          description: "Lists available Gemini models",
          options: [outputFormat(["text", "json"])],
        },
      ],
      options: [outputFormat(["text", "json"]), help],
    },
  ],
  options: [
    help,
    { name: ["-v", "--version"], description: "Show version number" },
    {
      name: ["-d", "--debug"],
      description: "Run in debug mode (open debug console with F12)",
    },
    {
      name: ["-m", "--model"],
      description: "Model",
      args: { name: "model", suggestions: models },
    },
    {
      name: ["-p", "--prompt"],
      description:
        "Run in non-interactive (headless) mode with the given prompt. Appended to stdin input",
      args: { name: "prompt" },
      exclusiveOn: ["-i", "--prompt-interactive"],
    },
    {
      name: ["-i", "--prompt-interactive"],
      description:
        "Execute the provided prompt and continue in interactive mode",
      args: { name: "prompt" },
      exclusiveOn: ["-p", "--prompt"],
    },
    {
      name: "--skip-trust",
      description: "Trust the current workspace for this session",
    },
    {
      name: ["-w", "--worktree"],
      description:
        "Start Gemini in a new git worktree (requires experimental.worktrees)",
      args: {
        name: "name",
        isOptional: true,
        description: "Generated if omitted",
      },
    },
    { name: ["-s", "--sandbox"], description: "Run in sandbox" },
    {
      name: ["-y", "--yolo"],
      description: "Automatically accept all actions (YOLO mode)",
      exclusiveOn: ["--approval-mode"],
    },
    {
      name: "--approval-mode",
      description: "Set the approval mode",
      exclusiveOn: ["-y", "--yolo"],
      args: {
        name: "mode",
        suggestions: [
          { name: "default", description: "Prompt for approval" },
          { name: "auto_edit", description: "Auto-approve edit tools" },
          { name: "yolo", description: "Auto-approve all tools" },
          { name: "plan", description: "Read-only mode" },
        ],
      },
    },
    {
      name: "--policy",
      description: "Additional policy files or directories to load",
      isRepeatable: true,
      args: { name: "path", template: ["filepaths", "folders"] },
    },
    {
      name: "--admin-policy",
      description: "Additional admin policy files or directories to load",
      isRepeatable: true,
      args: { name: "path", template: ["filepaths", "folders"] },
    },
    { name: "--acp", description: "Starts the agent in ACP mode" },
    {
      name: "--experimental-acp",
      description: "Starts the agent in ACP mode",
      deprecated: { description: "Use --acp" },
    },
    {
      name: "--allowed-mcp-server-names",
      description: "Allowed MCP server names",
      isRepeatable: true,
      args: list("names"),
    },
    {
      name: "--allowed-tools",
      description: "Tools that are allowed to run without confirmation",
      deprecated: { description: "Use the Policy Engine (--policy)" },
      isRepeatable: true,
      args: list("tools"),
    },
    {
      name: ["-e", "--extensions"],
      description:
        "A list of extensions to use. If not provided, all extensions are used",
      isRepeatable: true,
      args: list("extensions"),
    },
    {
      name: ["-l", "--list-extensions"],
      description: "List all available extensions and exit",
    },
    {
      name: "--list-models",
      description: "List available Gemini models and exit",
    },
    {
      name: ["-r", "--resume"],
      description:
        'Resume a previous session. Use "latest" for most recent or an index number',
      exclusiveOn: ["--session-id", "--session-file"],
      args: { name: "session", isOptional: true, suggestions: ["latest"] },
    },
    {
      name: "--session-file",
      description: "Load a session from a JSON file",
      exclusiveOn: ["-r", "--resume", "--session-id"],
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--session-id",
      description: "Start a new session with a manually provided UUID",
      exclusiveOn: ["-r", "--resume", "--session-file"],
      args: { name: "id" },
    },
    {
      name: "--list-sessions",
      description: "List available sessions for the current project and exit",
    },
    {
      name: "--delete-session",
      description: "Delete a session by index number (see --list-sessions)",
      args: { name: "index" },
    },
    {
      name: "--include-directories",
      description: "Additional directories to include in the workspace",
      isRepeatable: true,
      args: { name: "dirs", template: "folders" },
    },
    {
      name: "--screen-reader",
      description: "Enable screen reader mode for accessibility",
    },
    outputFormat(["text", "json", "stream-json"]),
    {
      name: "--raw-output",
      description:
        "Disable sanitization of model output (e.g. allow ANSI escape sequences)",
    },
    {
      name: "--accept-raw-output-risk",
      description: "Suppress the security warning when using --raw-output",
    },
  ],
};

export default completionSpec;
