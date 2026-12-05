// OpenHands CLI v1.16.0 (PyPI "openhands" latest, OpenHands/OpenHands-CLI release 1.16.0, 2026-12-04). Source: argparse
// definitions in openhands_cli/argparsers/*.py at the 1.16.0 tag, cross-checked with `--help` on every command.
// The `openhands` binary ships only in PyPI `openhands` (OpenHands/OpenHands-CLI, marked unmaintained 2026-08).
// PyPI `openhands-ai` and the OpenHands/OpenHands repo (now Agent Canvas, bin `agent-canvas`) install no `openhands`.
// Not listed: the `openhands-acp` script, whose module `openhands_cli.acp` is missing from the 1.16.0 wheel (use `openhands acp`).

const conversationId: Fig.Arg = { name: "conversation-id" };

const taskOptions: Fig.Option[] = [
  {
    name: ["-t", "--task"],
    description: "Initial task text to seed the conversation with",
    args: { name: "task" },
  },
  {
    name: ["-f", "--file"],
    description:
      "Path to a file whose contents will seed the initial conversation",
    args: { name: "file", template: "filepaths" },
  },
];

// Shared by the root command and `acp`.
const agentOptions: Fig.Option[] = [
  {
    name: "--resume",
    description:
      "Conversation ID to resume; without an ID, lists recent conversations",
    args: { ...conversationId, isOptional: true },
  },
  {
    name: "--last",
    description: "Resume the most recent conversation (use with --resume)",
    dependsOn: ["--resume"],
  },
  {
    name: ["--always-approve", "--yolo"],
    description: "Auto-approve all actions without asking for confirmation",
    exclusiveOn: ["--llm-approve"],
  },
  {
    name: "--llm-approve",
    description:
      "Enable LLM-based security analyzer (only confirm LLM-predicted high-risk actions)",
    exclusiveOn: ["--always-approve", "--yolo"],
  },
  {
    name: "--override-with-envs",
    description:
      "Override LLM settings with LLM_API_KEY, LLM_BASE_URL and LLM_MODEL (ignored by default)",
  },
];

const serverUrl = (description: string): Fig.Option => ({
  name: "--server-url",
  description,
  args: { name: "url" },
});

const mcpServer = (verb: string, description: string): Fig.Subcommand => ({
  name: verb,
  description,
  args: { name: "name", description: "Name of the MCP server" },
});

const completionSpec: Fig.Spec = {
  name: "openhands",
  description: "OpenHands CLI - Terminal User Interface for OpenHands AI Agent",
  subcommands: [
    {
      name: "acp",
      description:
        "Start OpenHands as an Agent Client Protocol (ACP) agent (e.g., Toad CLI, Zed IDE)",
      options: [
        ...agentOptions,
        {
          name: "--cloud",
          description:
            "Use OpenHands Cloud workspace instead of local workspace (requires 'openhands login')",
        },
        {
          name: "--cloud-url",
          description:
            "OpenHands Cloud API URL (default: $OPENHANDS_CLOUD_URL or https://app.all-hands.dev)",
          args: { name: "url" },
        },
      ],
    },
    {
      name: "serve",
      description:
        "Launch the OpenHands GUI server using Docker (web interface)",
      options: [
        {
          name: "--mount-cwd",
          description:
            "Mount the current working directory into the GUI server container",
        },
        {
          name: "--gpu",
          description:
            "Enable GPU support by mounting all GPUs into the Docker container via nvidia-docker",
        },
      ],
    },
    {
      name: "web",
      description:
        "Launch the OpenHands CLI as a web application (browser interface)",
      options: [
        {
          name: "--host",
          description: "Host to bind the web server to (default: 0.0.0.0)",
          args: { name: "host" },
        },
        {
          name: "--port",
          description: "Port to bind the web server to (default: 12000)",
          args: { name: "port" },
        },
        {
          name: "--debug",
          description: "Enable debug mode for the web server",
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage Model Context Protocol (MCP) server configurations",
      subcommands: [
        {
          name: "add",
          description: "Add a new MCP server",
          options: [
            {
              name: "--transport",
              description: "Transport type for the MCP server",
              isRequired: true,
              args: {
                name: "transport",
                suggestions: ["http", "sse", "stdio"],
              },
            },
            {
              name: "--header",
              description:
                "HTTP header for http/sse transports (format: 'key: value')",
              isRepeatable: true,
              args: { name: "header" },
            },
            {
              name: "--env",
              description:
                "Environment variable for stdio transport (format: KEY=value)",
              isRepeatable: true,
              args: { name: "env" },
            },
            {
              name: "--auth",
              description: "Authentication method for the MCP server",
              args: { name: "method", suggestions: ["oauth"] },
            },
            {
              name: "--enabled",
              description:
                "Enable the server immediately after adding (default)",
              exclusiveOn: ["--disabled"],
            },
            {
              name: "--disabled",
              description: "Add the server in disabled state",
              exclusiveOn: ["--enabled"],
            },
          ],
          args: [
            { name: "name", description: "Name of the MCP server" },
            {
              name: "target",
              description:
                "URL for http/sse transports or command for stdio transport",
            },
            {
              name: "args",
              description:
                "Additional arguments for stdio transport (after --)",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
        { name: "list", description: "List all configured MCP servers" },
        mcpServer("get", "Get details for a specific MCP server"),
        mcpServer("remove", "Remove an MCP server"),
        mcpServer("enable", "Enable an MCP server"),
        mcpServer("disable", "Disable an MCP server"),
      ],
    },
    {
      name: "cloud",
      description: "Create a new conversation in OpenHands Cloud",
      options: [
        ...taskOptions,
        serverUrl(
          "OpenHands server URL for cloud operations (default: $OPENHANDS_CLOUD_URL or https://app.all-hands.dev)"
        ),
      ],
    },
    {
      name: "login",
      description:
        "Authenticate with OpenHands Cloud using OAuth 2.0 Device Flow",
      options: [
        serverUrl(
          "OpenHands server URL (default: $OPENHANDS_CLOUD_URL or https://app.all-hands.dev)"
        ),
      ],
    },
    {
      name: "logout",
      description: "Log out from OpenHands Cloud",
      options: [
        serverUrl(
          "OpenHands server URL to log out from (default: all servers)"
        ),
      ],
    },
    {
      name: "view",
      description: "View the trajectory of an existing conversation",
      args: conversationId,
      options: [
        {
          name: ["-l", "--limit"],
          description: "Maximum number of events to display (default: 20)",
          args: { name: "limit" },
        },
      ],
    },
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help for openhands",
      isPersistent: true,
    },
    {
      name: ["-v", "--version"],
      description: "Show the version number and exit",
    },
    ...taskOptions,
    ...agentOptions,
    {
      name: "--headless",
      description:
        "Run in headless mode (no UI output, auto-approve actions); requires --task or --file",
    },
    {
      name: "--json",
      description: "Stream JSONL event output in headless mode",
      dependsOn: ["--headless"],
    },
    {
      name: "--exit-without-confirmation",
      description: "Exit the application without showing confirmation dialog",
    },
  ],
};
export default completionSpec;
