// Repomix v1.19.0 (npm "latest" of repomix, 2026-12-01). Source: `npx -y repomix@1.19.0 --help`, checked
// against the commander definitions in src/cli/cliRun.ts at the v1.19.0 tag; enums from src/config/configSchema.ts
// and src/core/metrics/tokenEncodings.ts. Single command, no subcommands.

const completionSpec: Fig.Spec = {
  name: "repomix",
  description: "Pack your repository into a single AI-friendly file",
  args: {
    name: "directories",
    description: "Directories to process (default: .)",
    template: "folders",
    isVariadic: true,
    isOptional: true,
  },
  options: [
    { name: ["-h", "--help"], description: "Display help for command" },
    {
      name: ["-v", "--version"],
      description: "Show version information and exit",
    },
    // CLI input/output
    {
      name: "--verbose",
      description:
        "Enable detailed debug logging (file processing, token counts, configuration)",
      exclusiveOn: ["--quiet"],
    },
    {
      name: "--quiet",
      description: "Suppress all console output except errors",
      exclusiveOn: ["--verbose"],
    },
    {
      name: "--stdout",
      description:
        "Write packed output directly to stdout instead of a file (suppresses all logging)",
      exclusiveOn: ["-o", "--output"],
    },
    {
      name: "--stdin",
      description: "Read file paths from stdin, one per line",
    },
    {
      name: "--copy",
      description: "Copy the generated output to the system clipboard",
    },
    {
      name: "--token-count-tree",
      description:
        "Show file tree with token counts; optional threshold shows only files with at least N tokens",
      args: { name: "threshold", isOptional: true },
    },
    {
      name: "--top-files-len",
      description: "Number of largest files to show in summary (default: 5)",
      args: { name: "number" },
    },
    // Repomix output
    {
      name: ["-o", "--output"],
      description:
        'Output file path (default: repomix-output.xml, use "-" for stdout)',
      exclusiveOn: ["--stdout"],
      args: { name: "file", template: "filepaths", suggestions: ["-"] },
    },
    {
      name: "--style",
      description: "Output format (default: xml)",
      args: {
        name: "type",
        suggestions: ["xml", "markdown", "json", "plain"],
      },
    },
    {
      name: "--output-file-path-style",
      description:
        "How file paths are shown in output (default: target-relative)",
      args: {
        name: "style",
        suggestions: ["target-relative", "cwd-relative"],
      },
    },
    {
      name: "--parsable-style",
      description: "Escape special characters to ensure valid XML/Markdown",
    },
    {
      name: "--compress",
      description:
        "Extract essential code structure (classes, functions, interfaces) using Tree-sitter",
    },
    {
      name: "--output-show-line-numbers",
      description: "Prefix each line with its line number in the output",
    },
    {
      name: "--no-file-summary",
      description: "Omit the file summary section from output",
    },
    {
      name: "--no-directory-structure",
      description: "Omit the directory tree visualization from output",
    },
    {
      name: "--no-files",
      description: "Generate metadata only without file contents",
    },
    {
      name: "--remove-comments",
      description: "Strip all code comments before packing",
    },
    {
      name: "--remove-empty-lines",
      description: "Remove blank lines from all files",
    },
    {
      name: "--truncate-base64",
      description: "Truncate long base64 data strings to reduce output size",
    },
    {
      name: "--header-text",
      description: "Custom text to include at the beginning of the output",
      args: { name: "text" },
    },
    {
      name: "--instruction-file-path",
      description:
        "Path to file containing custom instructions to include in output",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--split-output",
      description:
        "Split output into multiple numbered files of at most this size",
      args: { name: "size", suggestions: ["500kb", "1mb", "2mb"] },
    },
    {
      name: "--include-empty-directories",
      description: "Include folders with no files in directory structure",
    },
    {
      name: "--include-full-directory-structure",
      description:
        "Show the entire repository tree even when using --include patterns",
    },
    {
      name: "--no-git-sort-by-changes",
      description: "Don't sort files by git change frequency",
    },
    {
      name: "--include-diffs",
      description: "Add git diff section with working tree and staged changes",
    },
    {
      name: "--include-logs",
      description: "Add git commit history with messages and changed files",
    },
    {
      name: "--include-logs-count",
      // ponytail: no dependsOn, the count also applies when the config file enables git logs
      description:
        "Number of recent commits to include with --include-logs (default: 50)",
      args: { name: "count" },
    },
    // File selection
    {
      name: "--include",
      description:
        'Include only files matching these comma-separated globs, e.g. "src/**/*.js,*.md"',
      args: { name: "patterns" },
    },
    {
      name: ["-i", "--ignore"],
      description:
        'Additional comma-separated patterns to exclude, e.g. "*.test.js,docs/**"',
      args: { name: "patterns" },
    },
    {
      name: "--no-gitignore",
      description: "Don't use .gitignore rules for filtering files",
    },
    {
      name: "--no-dot-ignore",
      description: "Don't use .ignore rules for filtering files",
    },
    {
      name: "--no-default-patterns",
      description:
        "Don't apply built-in ignore patterns (node_modules, .git, build dirs, etc.)",
    },
    // Remote repository
    {
      name: "--remote",
      description:
        "Clone and pack a remote repository (GitHub URL or user/repo)",
      args: { name: "url" },
    },
    {
      name: "--remote-branch",
      description:
        "Branch, tag, or commit to use (default: the repository's default branch)",
      args: { name: "name" },
    },
    {
      name: "--remote-trust-config",
      description: "Trust and load config files from remote repositories",
    },
    // Configuration
    {
      name: ["-c", "--config"],
      description: "Use custom config file instead of repomix.config.json",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--init",
      description: "Create a new repomix.config.json file with defaults",
    },
    {
      name: "--global",
      description: "Create the config in the home directory",
      dependsOn: ["--init"],
    },
    // Security
    {
      name: "--no-security-check",
      description:
        "Skip scanning for sensitive data like API keys and passwords",
    },
    // Token count
    {
      name: "--token-count-encoding",
      description: "Tokenizer model for counting (default: o200k_base)",
      args: {
        name: "encoding",
        suggestions: [
          { name: "o200k_base", description: "GPT-4o" },
          { name: "cl100k_base", description: "GPT-3.5/4" },
          "p50k_base",
          "p50k_edit",
          "r50k_base",
        ],
      },
    },
    {
      name: "--token-budget",
      description:
        "Fail with a non-zero exit code when the packed output exceeds N tokens",
      args: { name: "number" },
    },
    // MCP
    {
      name: "--mcp",
      description: "Run as Model Context Protocol server",
    },
    {
      name: "--sandbox",
      description:
        "Confine the MCP server's file tools to a workspace directory (default: working directory)",
      dependsOn: ["--mcp"],
      args: { name: "dir", template: "folders", isOptional: true },
    },
    // Skill generation (experimental)
    {
      name: "--skill-generate",
      description:
        "Generate Claude Agent Skills output to .claude/skills/<name>/ (name auto-generated if omitted)",
      args: { name: "name", isOptional: true },
    },
    {
      name: "--skill-project-name",
      description:
        "Override the project name used in generated Skills descriptions",
      args: { name: "name" },
    },
    {
      name: "--skill-output",
      description: "Skill output directory path (skips location prompt)",
      args: { name: "path", template: "folders" },
    },
    {
      name: ["-f", "--force"],
      description:
        "Skip all confirmation prompts (skill directory overwrite, remote config trust)",
    },
    // Watch mode
    {
      name: ["-w", "--watch"],
      description: "Watch for file changes and automatically re-pack",
    },
  ],
};
export default completionSpec;
