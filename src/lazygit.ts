// Lazygit v0.67.0 (Go module proxy @latest and Homebrew formula, 2026-12-04).
// Source: `lazygit --help` and `lazygit completion` of a v0.67.0 build from the
// module source, and pkg/app/entry_point.go at v0.67.0. The `completion`
// subcommand comes from flaggy v1.8.0, not lazygit's own parser

const completionSpec: Fig.Spec = {
  name: "lazygit",
  description: "Simple terminal UI for git commands",
  subcommands: [
    {
      name: "completion",
      description: "Generate shell completion script",
      args: {
        name: "shell",
        suggestions: ["bash", "zsh", "fish", "powershell", "nushell"],
      },
    },
  ],
  args: {
    name: "git-arg",
    description: "Panel to focus upon opening; ignored if --filter is passed",
    isOptional: true,
    suggestions: [
      { name: "status", description: "Focus the status panel" },
      { name: "branch", description: "Focus the branches panel" },
      { name: "log", description: "Focus the commits panel" },
      { name: "stash", description: "Focus the stash panel" },
    ],
  },
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help for lazygit",
    },
    {
      name: ["-p", "--path"],
      description:
        "Path of git repo (equivalent to --work-tree=<path> --git-dir=<path>/.git/)",
      args: { name: "path", template: "folders" },
      exclusiveOn: ["-w", "--work-tree", "-g", "--git-dir"],
    },
    {
      name: ["-f", "--filter"],
      description:
        "Path to filter on in `git log -- <path>`; filters commits, reflog and stash",
      args: { name: "path", template: ["filepaths", "folders"] },
    },
    {
      name: ["-v", "--version"],
      description: "Print the current version",
    },
    {
      name: ["-d", "--debug"],
      description:
        "Run in debug mode with logging; set LOG_LEVEL to debug/info/warn/error",
    },
    {
      name: ["-l", "--logs"],
      description:
        "Tail lazygit logs (use with `lazygit --debug` in another tab)",
    },
    {
      name: "--profile",
      description: "Start the profiler and serve it on http port 6060",
    },
    {
      name: ["-c", "--config"],
      description: "Print the default config",
    },
    {
      name: ["-cd", "--print-config-dir"],
      description: "Print the config directory",
    },
    {
      name: ["-ucd", "--use-config-dir"],
      description: "Override the default config directory",
      args: { name: "dir", template: "folders" },
    },
    {
      name: ["-w", "--work-tree"],
      description: "Equivalent of the --work-tree git argument",
      args: { name: "path", template: "folders" },
      exclusiveOn: ["-p", "--path"],
    },
    {
      name: ["-g", "--git-dir"],
      description: "Equivalent of the --git-dir git argument",
      args: { name: "path", template: "folders" },
      exclusiveOn: ["-p", "--path"],
    },
    {
      name: ["-ucf", "--use-config-file"],
      description: "Comma separated list of custom config file(s)",
      args: { name: "files", template: "filepaths" },
    },
    {
      name: ["-sm", "--screen-mode"],
      description:
        "Initial screen mode, which sets the size of the focused panel",
      args: {
        name: "mode",
        suggestions: ["normal", "half", "full"],
        default: "normal",
      },
    },
  ],
};

export default completionSpec;
