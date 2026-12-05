// Claude Code Router v3.1.6 (npm "latest" of @musistudio/claude-code-router, 2026-12-04). Source: `--help` on
// every command (help exits before any service starts), cross-checked with the argument parser in
// dist/main/cli.js of the 3.1.6 tarball and README.md. The desktop app's `ccr-app` command is not part of this package.

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show help",
  isPersistent: true,
};

type ServiceDescriptions = {
  daemon: string;
  open: string;
  noOpen: string;
  noGateway?: string;
};

// start, ui and serve share one parser; only the defaults in the help differ.
const serviceOptions = (d: ServiceDescriptions): Fig.Option[] => [
  { name: "--daemon", description: d.daemon },
  {
    name: "--host",
    description: "Management server host (default: CCR_WEB_HOST or 127.0.0.1)",
    args: { name: "host" },
  },
  {
    name: "--port",
    description: "Management server port (default: CCR_WEB_PORT or 3458)",
    args: { name: "port" },
  },
  { name: "--open", description: d.open, exclusiveOn: ["--no-open"] },
  { name: "--no-open", description: d.noOpen, exclusiveOn: ["--open"] },
  {
    name: "--gateway",
    description: "Start the configured model gateway (default)",
    exclusiveOn: ["--no-gateway"],
  },
  {
    name: "--no-gateway",
    description: d.noGateway ?? "Start only the web management server",
    exclusiveOn: ["--gateway"],
  },
  {
    name: "--daemon-child",
    description: "Run as the detached service child process",
    hidden: true,
  },
  {
    name: "--profile-managed",
    description: "Mark the service as started for a profile launch",
    hidden: true,
  },
];

const completionSpec: Fig.Spec = {
  name: "ccr",
  description:
    "Claude Code Router: local model gateway, management UI and Agent Profiles launcher",
  subcommands: [
    {
      name: "start",
      description:
        "Start the detached background management service and gateway",
      options: serviceOptions({
        daemon: "Run the management server in the background (default)",
        open: "Open the management page in the default browser",
        noOpen: "Do not open the management page",
      }),
    },
    {
      name: "ui",
      description:
        "Start the background service if needed and open the management UI",
      options: serviceOptions({
        daemon: "Run the management server in the background (default)",
        open: "Open the management page (default)",
        noOpen:
          "Start or find the service and print the management URL without opening a browser",
        noGateway:
          "Start only the web management server when the service is not already running",
      }),
    },
    {
      name: ["serve", "web"],
      description: "Run the management service and gateway in the foreground",
      options: serviceOptions({
        daemon:
          "Start the management server in the background instead of the foreground",
        open: "Open the management page in the default browser",
        noOpen: "Do not open the management page (default)",
      }),
    },
    {
      name: "stop",
      description: "Stop the background service started by `ccr start`",
    },
  ],
  options: [
    help,
    {
      name: "--cli",
      description: "Open the profile in its CLI surface",
      exclusiveOn: ["--app"],
    },
    {
      name: "--app",
      description: "Open the profile in its desktop App surface",
      exclusiveOn: ["--cli"],
    },
  ],
  args: [
    {
      name: "profile",
      description: "Agent Profiles profile name or ID to open",
      isOptional: true,
    },
    {
      name: "surface",
      description: "Surface to open (default: first one the profile allows)",
      isOptional: true,
      suggestions: [
        { name: "cli", description: "Agent CLI" },
        { name: "app", description: "Desktop App" },
      ],
    },
    {
      name: "agent args",
      description: "Arguments passed to the agent (put them after --)",
      isOptional: true,
      isVariadic: true,
    },
  ],
};

export default completionSpec;
