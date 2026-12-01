// Mistral Vibe v3.2.0 (PyPI "latest" of mistral-vibe, 2026-12-01). Source: `--help` on every command
// via `uvx --from mistral-vibe==3.2.0 vibe`, cross-checked with the clap definitions in
// vibe/cli-rust/src/cli.rs and vibe/cli-rust/src/mcp_command/add_args.rs at the v3.2.0 tag.
// Not specced: `vibe-acp` (ACP server editors launch) and `vibe-app-server` (backend `vibe` starts itself).
// ponytail: model aliases are the two built-in defaults (DEFAULT_MODELS in
// vibe/core/config/vibe_schema.py); custom aliases live in config.toml and there is no list command.

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Print help",
  isPersistent: true,
};

const seconds: Fig.Arg = { name: "seconds" };

const apiKeyAuth = [
  "--header",
  "--api-key-env",
  "--bearer-token-env-var",
  "--api-key-header",
  "--api-key-format",
];

const completionSpec: Fig.Spec = {
  name: "vibe",
  description: "Run the Mistral Vibe interactive CLI",
  args: {
    name: "initial_prompt",
    description:
      "Initial prompt for the interactive session, or the prompt in headless mode",
    isOptional: true,
  },
  subcommands: [
    {
      name: "mcp",
      description: "Manage MCP server configuration without starting a session",
      subcommands: [
        {
          name: "add",
          description: "Add an MCP server to the user configuration",
          args: {
            name: "name_or_url",
            description:
              "Server name with --url or --transport stdio; otherwise a hosted server URL",
          },
          options: [
            {
              name: "--url",
              description: "Remote server URL (use a positional server name)",
              args: { name: "url" },
              exclusiveOn: ["--name"],
            },
            {
              name: "--name",
              description: "Server alias for the legacy URL-first syntax",
              args: { name: "name" },
            },
            {
              name: "--transport",
              description: "Server transport",
              args: {
                name: "transport",
                suggestions: ["http", "streamable-http", "stdio"],
                default: "streamable-http",
              },
            },
            {
              name: "--scope",
              description: "OAuth scope. Repeat for multiple scopes",
              isRepeatable: true,
              args: { name: "scope" },
              exclusiveOn: apiKeyAuth,
            },
            {
              name: "--no-login",
              description:
                "Save an OAuth server without starting browser login",
              exclusiveOn: apiKeyAuth,
            },
            {
              name: "--allow-insecure-http",
              description:
                "Allow plaintext HTTP to non-localhost hosts; credentials are unencrypted",
            },
            {
              name: "--header",
              description:
                "Static header NAME=VALUE. Stored in plaintext; use --api-key-env for secrets",
              isRepeatable: true,
              args: { name: "NAME=VALUE" },
            },
            {
              name: ["--api-key-env", "--bearer-token-env-var"],
              description: "Environment variable containing the API key",
              args: { name: "var" },
            },
            {
              name: "--api-key-header",
              description: "API key header (default: Authorization)",
              args: { name: "header" },
              dependsOn: ["--api-key-env"],
            },
            {
              name: "--api-key-format",
              description:
                "API key header format containing {token} (default: Bearer {token})",
              args: { name: "format" },
              dependsOn: ["--api-key-env"],
            },
            {
              name: "--command",
              description: "Executable for a stdio server",
              args: { name: "command" },
              exclusiveOn: ["--name", "--no-login", "--scope"],
            },
            {
              name: "--arg",
              description:
                "Argument for the stdio executable. Repeat for multiple arguments",
              isRepeatable: true,
              args: { name: "value" },
            },
            {
              name: "--env",
              description:
                "Environment variable for the stdio process. Repeat for multiple variables",
              isRepeatable: true,
              args: { name: "NAME=VALUE" },
            },
            {
              name: "--startup-timeout-sec",
              description: "Server startup timeout in seconds",
              args: seconds,
            },
            {
              name: "--tool-timeout-sec",
              description: "Tool execution timeout in seconds",
              args: seconds,
            },
          ],
        },
        {
          name: "remove",
          description: "Remove an MCP server from the user configuration",
          args: { name: "name" },
        },
        {
          name: "help",
          description: "Print help for the given subcommand(s)",
          args: {
            name: "subcommand",
            isOptional: true,
            suggestions: ["add", "remove"],
          },
        },
      ],
    },
    {
      name: "config",
      description: "Describe Vibe's configuration without starting a session",
      subcommands: [
        {
          name: "schema",
          description:
            "Print the JSON schema of config.toml, each builtin tool's settings included",
        },
        {
          name: "help",
          description: "Print help for the given subcommand(s)",
          args: {
            name: "subcommand",
            isOptional: true,
            suggestions: ["schema"],
          },
        },
      ],
    },
    {
      name: "update",
      description: "Check for a Vibe update now (same as --check-upgrade)",
    },
    {
      name: "run-server",
      description:
        "Serve many headless runs over JSON-RPC on stdin and stdout (experimental)",
      hidden: true,
      options: [
        {
          name: "--max-runs",
          description: "Refuse a run while this many are live",
          args: { name: "N" },
        },
        {
          name: "--runs-per-app-server",
          description: "Runs one app-server process serves at most",
          args: { name: "K", default: "16" },
        },
      ],
    },
    {
      name: "help",
      description: "Print help for the given subcommand(s)",
      args: {
        name: "subcommand",
        isOptional: true,
        isVariadic: true,
        suggestions: ["mcp", "config"],
      },
    },
  ],
  options: [
    help,
    { name: ["-v", "--version"], description: "Show version and exit" },
    {
      name: "--workdir",
      description: "Change to this directory before running",
      args: { name: "cwd", template: "folders" },
    },
    {
      name: ["-c", "--continue"],
      description:
        "Continue this terminal's last session in this folder, else the folder's most recent",
      exclusiveOn: ["--resume"],
    },
    {
      name: "--resume",
      description:
        "Resume a session. Without SESSION_ID, shows an interactive picker",
      args: { name: "session_id", isOptional: true },
      exclusiveOn: ["-c", "--continue"],
    },
    { name: "--setup", description: "Setup API key and exit" },
    {
      name: ["-p", "--prompt"],
      description:
        "Run in headless (programmatic) mode: send prompt, output response, exit",
      args: { name: "prompt", isOptional: true },
    },
    {
      name: "--output",
      description: "Output format for headless mode",
      args: {
        name: "output",
        suggestions: ["text", "json", "streaming"],
        default: "text",
      },
    },
    {
      name: "--max-turns",
      description: "Maximum number of assistant turns (headless mode only)",
      args: { name: "max_turns" },
    },
    {
      name: "--max-price",
      description:
        "Maximum cumulative cost in dollars of the run's root session and subagents (headless mode only)",
      args: { name: "max_price" },
    },
    {
      name: "--max-tokens",
      description:
        "Maximum cumulative prompt + completion tokens of the run's root session and subagents (headless mode only)",
      args: { name: "max_tokens" },
    },
    {
      name: "--time-limit",
      description:
        "Interrupt the run once SECONDS have passed since start, write the export and exit 3",
      args: seconds,
    },
    {
      name: "--prompt-file",
      description:
        "Run in programmatic mode with the prompt read from PATH, instead of -p TEXT or stdin",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--system-prompt-file",
      description:
        "Replace Vibe's own system prompt instructions with the text in PATH (headless mode only)",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--output-dir",
      description:
        "On every exit, write export.json and a copy of the session journal to DIR",
      args: { name: "dir", template: "folders" },
    },
    {
      name: "--agent",
      description:
        "Agent to use (built-in, or custom from ~/.vibe/agents/NAME.toml). Defaults to 'default_agent'",
      args: {
        name: "name",
        suggestions: [
          { name: "default", description: "Default agent" },
          {
            name: "lean",
            description:
              "Lean 4 code analysis, proof assistance, and theorem proving",
          },
        ],
      },
    },
    {
      name: "--approval-policy",
      description:
        "Approval policy to use. Defaults to the 'default_approval_policy' config setting",
      args: {
        name: "name",
        suggestions: ["ask", "accept-edits", "smart-approve", "auto-approve"],
      },
      exclusiveOn: ["--smart-approve"],
    },
    {
      name: "--model",
      description:
        "Model alias to use instead of 'active_model' (new sessions only). Not saved as the default",
      args: {
        name: "alias",
        suggestions: ["mistral-large-4-0", "mistral-medium-3.5"],
      },
    },
    {
      name: "--thinking",
      description:
        "Thinking level of the model (or a level the model lists), new sessions only. Not saved",
      args: {
        name: "level",
        suggestions: ["off", "low", "medium", "high", "xhigh", "max"],
      },
    },
    {
      name: ["--auto-approve", "--yolo"],
      description: "Approve all tool calls without prompting",
    },
    {
      name: "--smart-approve",
      description:
        "Classify each tool call and auto-run the safe ones, prompting only for risky ones",
      exclusiveOn: ["--approval-policy"],
    },
    {
      name: "--enabled-tools",
      description:
        "Enable specific tools (headless: disables all others). Repeat the flag",
      isRepeatable: true,
      args: { name: "tool" },
    },
    {
      name: "--disabled-tools",
      description:
        "Disable specific tools after --enabled-tools filtering. Repeat the flag",
      isRepeatable: true,
      args: { name: "tool" },
    },
    {
      name: "--trust",
      description: "Trust the working directory for this invocation only",
    },
    {
      name: "--worktree",
      description:
        "Run inside a git worktree under $VIBE_HOME/worktrees, created (or reused) as NAME",
      args: { name: "name", isOptional: true },
    },
    {
      name: "--add-dir",
      description:
        "Additional working directory for file access. Repeat the flag",
      isRepeatable: true,
      args: { name: "dir", template: "folders" },
    },
    {
      name: "--check-upgrade",
      description:
        "Check for a Vibe update now, prompt to install it, and exit",
    },
    {
      name: "--agent-socket",
      description:
        "Run the session's tools through the agent server on this Unix socket (experimental)",
      hidden: true,
      args: { name: "path", template: "filepaths" },
    },
  ],
};
export default completionSpec;
