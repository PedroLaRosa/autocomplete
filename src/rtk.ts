// RTK v1.3.0 (GitHub release v1.3.0, 2026-12-04). Source: `rtk help` walked
// recursively on the v1.3.0 macOS release binary, plus src/lib.rs at v1.3.0
// for the deprecated `proxy` alias and the native-tool passthroughs.

// ponytail: wrappers that hand every arg to a tool with a spec in this repo
// load that spec. Groups with RTK-only subcommands (git, docker, ...) also
// forward unknown subcommands to the native tool; that fallback isn't modelled.
const wrapper = (
  name: string,
  description: string,
  loadSpec = name
): Fig.Subcommand => ({ name, description, loadSpec });

const rest = (description?: string): Fig.Arg => ({
  name: "args",
  description,
  isVariadic: true,
  isOptional: true,
});

const passthrough = (
  name: string,
  description: string,
  argDescription?: string
): Fig.Subcommand => ({ name, description, args: rest(argDescription) });

const command = (description: string, isOptional?: true): Fig.Arg => ({
  name: "command",
  description,
  isCommand: true,
  isVariadic: true,
  isOptional,
});

const shell: Fig.Option = {
  name: "--shell",
  description:
    "Execute one quoted command string with this shell instead of direct argv execution",
  args: { name: "shell" },
};

const format = (choices: string[]): Fig.Option => ({
  name: ["-f", "--format"],
  description: `Output format (default: ${choices[0]})`,
  args: { name: "format", suggestions: choices },
});

const breakdowns: Fig.Option[] = [
  { name: ["-d", "--daily"], description: "Show detailed daily breakdown" },
  { name: ["-w", "--weekly"], description: "Show weekly breakdown" },
  { name: ["-m", "--monthly"], description: "Show monthly breakdown" },
  {
    name: ["-a", "--all"],
    description: "Show all time breakdowns (daily + weekly + monthly)",
  },
];

const historyScan: Fig.Option[] = [
  {
    name: ["-p", "--project"],
    description:
      "Filter by project path (substring match; case-insensitive on Windows)",
    args: { name: "project", template: "folders" },
  },
  {
    name: ["-a", "--all"],
    description: "Scan all projects (default: current project only)",
  },
  {
    name: ["-s", "--since"],
    description: "Limit to sessions from last N days (default: 30)",
    args: { name: "days" },
  },
  format(["text", "json"]),
];

const bind: Fig.Option = {
  name: "--bind",
  description: "Proxy address (default: 127.0.0.1:8080)",
  args: { name: "addr" },
};

const kubeOptions: Fig.Option[] = [
  { name: ["-n", "--namespace"], args: { name: "namespace" } },
  { name: ["-A", "--all"], description: "All namespaces" },
];

const kube = (
  name: string,
  description: string,
  platform: string
): Fig.Subcommand => ({
  name,
  description,
  subcommands: [
    passthrough(
      "get",
      `Get ${platform} resources (compact for pods/services)`,
      `Arguments for ${name} get`
    ),
    {
      name: "pods",
      description: "List pods",
      options: kubeOptions,
      args: rest("Further arguments forwarded to `get pods`"),
    },
    {
      name: "services",
      description: "List services",
      options: kubeOptions,
      args: rest("Further arguments forwarded to `get services`"),
    },
    {
      name: "logs",
      description: "Show pod logs (deduplicated)",
      options: [{ name: ["-c", "--container"], args: { name: "container" } }],
      args: { name: "pod" },
    },
  ],
});

const agents: Fig.Suggestion[] = [
  ["claude", "Claude Code (default)"],
  ["cursor", "Cursor Agent (editor and CLI)"],
  ["trae", "Trae IDE"],
  ["windsurf", "Windsurf IDE (Cascade)"],
  ["cline", "Cline / Roo Code (VS Code)"],
  ["kilocode", "Kilo Code"],
  ["antigravity", "Google Antigravity"],
  ["kimi", "Kimi AI"],
  ["pi", "Pi coding agent"],
  ["hermes", "Hermes CLI"],
  ["droid", "Factory Droid CLI"],
  ["vibe", "Mistral Vibe CLI"],
  ["omp", "Oh My Pi (OMP)"],
].map(([name, description]) => ({ name, description }));

const bypass: Fig.Subcommand = {
  name: "bypass",
  description: "Execute command without filtering but track usage",
  args: command("Command and arguments to execute", true),
};

const completionSpec: Fig.Spec = {
  name: "rtk",
  description:
    "A high-performance CLI proxy designed to filter and summarize system outputs before they reach your LLM context",
  subcommands: [
    wrapper(
      "ls",
      "List directory contents with token-optimized output (proxy to native ls)"
    ),
    wrapper(
      "tree",
      "Directory tree with token-optimized output (proxy to native tree)"
    ),
    {
      name: "read",
      description: "Read file with intelligent filtering",
      options: [
        {
          name: ["-l", "--level"],
          description: "Filter level (default: none, full content)",
          args: {
            name: "level",
            suggestions: ["none", "minimal", "aggressive"],
          },
        },
        {
          name: ["-m", "--max-lines"],
          description:
            "Structural preview capped at N lines (keeps signatures and imports; use --head-lines for the first N lines)",
          args: { name: "n" },
        },
        {
          name: "--head-lines",
          description: "Keep only the first N lines",
          args: { name: "n" },
        },
        {
          name: "--tail-lines",
          description: "Keep only last N lines",
          args: { name: "n" },
        },
        { name: ["-n", "--line-numbers"], description: "Show line numbers" },
      ],
      args: {
        name: "files",
        description: "Files to read (supports multiple, like cat)",
        template: "filepaths",
        isVariadic: true,
      },
    },
    {
      name: "smart",
      description: "Generate 2-line technical summary (heuristic-based)",
      options: [
        {
          name: ["-m", "--model"],
          description: "Model (default: heuristic)",
          args: { name: "model", suggestions: ["heuristic"] },
        },
        { name: "--force-download", description: "Force model download" },
      ],
      args: {
        name: "file",
        description: "File to analyze",
        template: "filepaths",
      },
    },
    {
      name: "git",
      description: "Git commands with compact output",
      subcommands: [
        passthrough(
          "diff",
          "Condensed diff output",
          "Git arguments (supports all git diff flags like --stat, --cached, etc)"
        ),
        passthrough(
          "log",
          "One-line commit history",
          "Git arguments (supports all git log flags like --oneline, --graph, --all)"
        ),
        passthrough(
          "status",
          "Compact status (supports all git status flags)",
          "Git arguments (supports all git status flags like --porcelain, --short, -s)"
        ),
        passthrough(
          "show",
          "Compact show (commit summary + stat + compacted diff)",
          "Git arguments (supports all git show flags)"
        ),
        {
          name: "add",
          description: 'Add files → "ok"',
          args: {
            ...rest(
              "Files and flags to add (supports all git add flags like -A, -p, --all, etc)"
            ),
            template: "filepaths",
          },
        },
        passthrough(
          "commit",
          'Commit → "ok <hash>"',
          "Git commit arguments (supports -a, -m, --amend, --allow-empty, etc)"
        ),
        passthrough(
          "checkout",
          'Checkout branch or restore paths → "ok"',
          "Git checkout arguments (supports -b, branch names, refs, -- paths)"
        ),
        passthrough(
          "push",
          'Push → "ok <branch>"',
          "Git push arguments (supports -u, remote, branch, etc.)"
        ),
        passthrough(
          "pull",
          'Pull → "ok <stats>"',
          "Git pull arguments (supports --rebase, remote, branch, etc.)"
        ),
        passthrough(
          "branch",
          "Compact branch listing (current/local/remote)",
          "Git branch arguments (supports -d, -D, -m, etc.)"
        ),
        passthrough(
          "fetch",
          'Fetch → "ok fetched (N new refs)"',
          "Git fetch arguments"
        ),
        {
          name: "stash",
          description: "Stash management (list, show, pop, apply, drop)",
          args: [
            {
              name: "subcommand",
              isOptional: true,
              suggestions: ["list", "show", "pop", "apply", "drop", "push"],
            },
            rest("Additional arguments"),
          ],
        },
        passthrough(
          "worktree",
          "Compact worktree listing",
          "Git worktree arguments (add, remove, prune, or empty for list)"
        ),
        passthrough(
          "ls-tree",
          "List tree entries; plain path lists are folded by directory",
          "Git ls-tree arguments (tree-ish, paths, flags)"
        ),
      ],
      options: [
        {
          name: "-C",
          description: "Change to directory before executing",
          isRepeatable: true,
          args: { name: "directory", template: "folders" },
        },
        {
          name: "-c",
          description: "Git configuration override (key=value)",
          isRepeatable: true,
          args: { name: "config" },
        },
        {
          name: "--git-dir",
          description: "Set the path to the .git directory",
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--work-tree",
          description: "Set the path to the working tree",
          args: { name: "dir", template: "folders" },
        },
        { name: "--no-pager", description: "Disable pager" },
        { name: "--no-optional-locks", description: "Skip optional locks" },
        { name: "--bare", description: "Treat repository as bare" },
        {
          name: "--literal-pathspecs",
          description: "Treat pathspecs literally",
        },
      ],
    },
    wrapper("gh", "GitHub CLI (gh) commands with token-optimized output"),
    {
      name: "glab",
      description: "GitLab CLI (glab) commands with token-optimized output",
      options: [
        {
          name: ["-R", "--repo"],
          description: "Target repository (owner/repo), passed as glab -R flag",
          args: { name: "repo" },
        },
        {
          name: ["-g", "--group"],
          description: "Target group, passed as glab -g flag",
          args: { name: "group" },
        },
      ],
      args: [
        {
          name: "subcommand",
          suggestions: ["mr", "issue", "ci", "pipeline", "api"],
        },
        rest("Additional arguments"),
      ],
    },
    wrapper("aws", "AWS CLI with compact output (force JSON, compress)"),
    wrapper(
      "psql",
      "PostgreSQL client with compact output (strip borders, compress tables)"
    ),
    {
      name: "pnpm",
      description: "Run pnpm commands with ultra-compact output",
      subcommands: [
        {
          name: "list",
          description: "List installed packages (ultra-dense)",
          options: [
            {
              name: ["-d", "--depth"],
              description: "Depth level (default: 0)",
              args: { name: "depth" },
            },
          ],
          args: rest("Additional pnpm arguments"),
        },
        passthrough(
          "outdated",
          'Show outdated packages (condensed: "pkg: old → new")',
          "Additional pnpm arguments"
        ),
        passthrough(
          "install",
          "Install packages (filter progress bars)",
          "Additional pnpm arguments"
        ),
        passthrough(
          "typecheck",
          "Typecheck (delegates to tsc filter)",
          "Additional typecheck arguments"
        ),
      ],
      options: [
        {
          name: ["-F", "--filter"],
          description: "Pnpm filter arguments",
          isRepeatable: true,
          args: { name: "filter" },
        },
        {
          name: ["-r", "--recursive"],
          description: "Recursive across workspace packages (pnpm -r)",
        },
        {
          name: ["-w", "--workspace-root"],
          description: "Run in the workspace root (pnpm -w)",
        },
      ],
    },
    {
      name: "err",
      description: "Run command and show only errors/warnings",
      options: [shell],
      args: command("Command to run"),
    },
    {
      name: "test",
      description: "Run tests and show only failures",
      options: [shell],
      args: command("Test command (e.g. cargo test)", true),
    },
    {
      name: "json",
      description:
        "Show JSON (compact values by default, or keys-only with --keys-only)",
      options: [
        {
          name: ["-d", "--depth"],
          description: "Max depth (default: 5)",
          args: { name: "depth" },
        },
        {
          name: "--keys-only",
          description: "Show keys only (strip all values, show structure)",
        },
      ],
      args: { name: "file", description: "JSON file", template: "filepaths" },
    },
    {
      name: "deps",
      description: "Summarize project dependencies",
      args: {
        name: "path",
        description: "Project path (default: .)",
        template: "folders",
        isOptional: true,
      },
    },
    {
      name: "env",
      description: "Show environment variables (filtered)",
      options: [
        {
          name: ["-f", "--filter"],
          description: "Filter by name (e.g. PATH, AWS)",
          args: { name: "filter" },
        },
      ],
    },
    wrapper(
      "find",
      "Find files with compact tree output (accepts native find flags like -name, -type)"
    ),
    {
      name: "diff",
      description: "Ultra-condensed diff (only changed lines)",
      args: [
        {
          name: "file1",
          description: "First file or - for stdin (unified diff)",
          template: "filepaths",
          suggestions: ["-"],
        },
        {
          name: "file2",
          description: "Second file (omit only when the first is - for stdin)",
          template: "filepaths",
          isOptional: true,
        },
      ],
    },
    {
      name: "log",
      description: "Filter and deduplicate log output",
      args: {
        name: "file",
        description: "Log file (omit for stdin)",
        template: "filepaths",
        isOptional: true,
      },
    },
    {
      name: "dotnet",
      description:
        ".NET commands with compact output (build/test/restore/format)",
      subcommands: [
        passthrough("build", "Build with compact output"),
        passthrough("test", "Test with compact output"),
        passthrough("restore", "Restore with compact output"),
        passthrough("format", "Format with compact output"),
      ],
    },
    {
      name: "docker",
      description: "Docker commands with compact output",
      subcommands: [
        {
          name: "ps",
          description: "List running containers",
          options: [{ name: ["-a", "--all"] }],
        },
        { name: "images", description: "List images" },
        {
          name: "logs",
          description: "Show container logs (deduplicated)",
          args: { name: "container" },
        },
        {
          name: "compose",
          description: "Docker Compose commands with compact output",
          subcommands: [
            {
              name: "ps",
              description: "List compose services (compact)",
              options: [{ name: ["-a", "--all"] }],
            },
            {
              name: "logs",
              description: "Show compose logs (deduplicated)",
              options: [
                {
                  name: "--tail",
                  description: "Number of log lines to fetch (default: 100)",
                  args: { name: "n" },
                },
              ],
              args: {
                name: "service",
                description: "Optional service name",
                isOptional: true,
              },
            },
            {
              name: "build",
              description: "Build compose services (summary)",
              args: {
                name: "service",
                description: "Optional service name",
                isOptional: true,
              },
            },
          ],
        },
      ],
    },
    kube("kubectl", "Kubectl commands with compact output", "Kubernetes"),
    kube("oc", "OpenShift CLI (oc) commands with compact output", "OpenShift"),
    {
      name: "summary",
      description: "Run command and show heuristic summary",
      options: [shell],
      args: command("Command to run and summarize"),
    },
    {
      name: "grep",
      description:
        "Compact grep - strips whitespace, truncates, groups by file",
      options: [
        {
          name: "--max-len",
          description: "Max line length (default: 80)",
          args: { name: "n" },
        },
        {
          name: "--max",
          description: "Max results to show (default: 200)",
          args: { name: "n" },
        },
        {
          name: "--context-only",
          description: "Show only match context (not full line)",
        },
      ],
      args: rest(
        "Pattern, path, and any grep/rg flags (e.g. -v, -i, -A 3, --glob, --version)"
      ),
    },
    wrapper(
      "rg",
      "Compact ripgrep - runs rg natively, same output filter as grep"
    ),
    passthrough(
      "ast-grep",
      "Compact ast-grep - runs ast-grep natively, groups matches by file",
      "Ast-grep subcommand, pattern, path, and any flags (e.g. run -p '$$$', --json)"
    ),
    {
      name: "init",
      description: "Initialize rtk instructions for assistant CLI usage",
      options: [
        {
          name: ["-g", "--global"],
          description:
            "Add to global assistant config directory instead of local project file",
        },
        {
          name: "--opencode",
          description: "Install OpenCode plugin (in addition to Claude Code)",
        },
        {
          name: "--gemini",
          description: "Initialize for Gemini CLI instead of Claude Code",
        },
        {
          name: "--agent",
          description: "Target agent to install hooks for (default: claude)",
          args: { name: "agent", suggestions: agents },
        },
        { name: "--show", description: "Show current configuration" },
        {
          name: "--claude-md",
          description: "Inject full instructions into CLAUDE.md (legacy mode)",
        },
        { name: "--hook-only", description: "Hook only, no RTK.md" },
        {
          name: "--auto-patch",
          description: "Apply supported init changes without prompting",
        },
        {
          name: "--no-patch",
          description:
            "Skip optional init prompts and leave protected content unchanged",
        },
        {
          name: "--trust-filters",
          description:
            "Trust and enable detected custom filters without prompting",
        },
        {
          name: "--no-trust-filters",
          description:
            "Leave detected custom filters disabled without prompting",
        },
        {
          name: "--uninstall",
          description: "Remove RTK artifacts for the selected assistant mode",
        },
        {
          name: "--codex",
          description:
            "Target Codex CLI (uses PreToolUse hook + AGENTS.md + RTK.md)",
        },
        {
          name: "--copilot",
          description: "Install GitHub Copilot integration (VS Code + CLI)",
        },
        {
          name: "--dry-run",
          description:
            "Preview changes without writing any files (combine with -v to show content)",
        },
      ],
    },
    wrapper("wget", "Download with compact output (strips progress bars)"),
    wrapper(
      "wc",
      "Word/line/byte count with compact output (strips paths and padding)"
    ),
    {
      name: "gain",
      description: "Show token savings summary and history",
      options: [
        {
          name: ["-p", "--project"],
          description:
            "Filter statistics to current project (current working directory)",
        },
        {
          name: ["-g", "--graph"],
          description: "Show ASCII graph of daily savings",
        },
        {
          name: ["-H", "--history"],
          description: "Show recent command history",
        },
        {
          name: ["-q", "--quota"],
          description: "Show monthly quota savings estimate",
        },
        {
          name: ["-t", "--tier"],
          description: "Subscription tier for quota calculation (default: 20x)",
          args: { name: "tier", suggestions: ["pro", "5x", "20x"] },
        },
        {
          ...breakdowns[0],
          description: "Show detailed daily breakdown (all days)",
        },
        ...breakdowns.slice(1),
        format(["text", "json", "csv"]),
        {
          name: ["-F", "--failures"],
          description:
            "Show parse failure log (commands that fell back to raw execution)",
        },
        {
          name: "--recalls",
          description:
            "Show recall efficiency per filter (elisions vs agent recalls)",
        },
        {
          name: "--reset",
          description: "Reset token savings and recall stats to zero",
        },
        {
          name: "--yes",
          description: "Skip confirmation prompt when resetting",
          dependsOn: ["--reset"],
        },
        {
          name: "--watch",
          description:
            "Live full-screen dashboard (command-filtering + LLM-proxy savings)",
        },
        {
          name: "--text",
          description:
            "Force the static text view even if `rtk llm-proxy` is running",
        },
        {
          name: "--by-method",
          description: "Per-method savings attribution (hook + proxy sites)",
        },
        {
          name: "--by-rule",
          description:
            "Per-rule savings attribution (which pipeline rule fired)",
        },
        {
          name: "--by-layer",
          description:
            "Savings aggregated by token layer (read, tool_result, history, ...)",
        },
        {
          name: "--by-pipeline",
          description: "Per-pipeline savings attribution (hook + proxy sites)",
        },
        {
          name: "--pipeline",
          description: "One pipeline's savings, sliced by where they land",
          args: { name: "name" },
        },
        {
          name: "--shadow",
          description:
            "What shadow rules would have saved (recorded, never emitted)",
        },
      ],
    },
    {
      name: "pipeline",
      description: "Inspect, validate, and test the compression pipeline",
      subcommands: [
        {
          name: "show",
          description:
            "Print the resolved pipeline (or a built-in literal: rtk:default, rtk:posthook, ...)",
          args: {
            name: "name",
            description: "Built-in pipeline name to print verbatim",
            isOptional: true,
            suggestions: ["rtk:default", "rtk:posthook"],
          },
        },
        {
          name: "validate",
          description: "Validate every pipeline file; exits non-zero on errors",
        },
        {
          name: "explain",
          description:
            "Explain what fires for a given agent/tool/format and why",
          options: [
            {
              name: "--agent",
              description: "Agent to explain for (default: claude-code)",
              args: {
                name: "agent",
                suggestions: ["claude-code", "cursor", "cline"],
              },
            },
            {
              name: "--tool",
              description: "Tool name (default: Bash, or Read with --file)",
              args: {
                name: "tool",
                suggestions: ["Bash", "Read", "Grep", "WebFetch"],
              },
            },
            {
              name: "--file",
              description:
                "File path, for the before_tool.read conditions (file_lines, extension, ...)",
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--ranged",
              description:
                "Simulate a ranged read (offset/limit given) rather than a whole-file read",
              dependsOn: ["--file"],
            },
            {
              name: "--format",
              description: "Content format",
              args: {
                name: "format",
                suggestions: ["term", "json", "web", "matches", "lockfile"],
              },
            },
            {
              name: "--command",
              description: "Command line, for command_* conditions",
              args: { name: "command" },
            },
            {
              name: "--last",
              description:
                "Explain the most recent decision from the log instead",
            },
          ],
        },
        {
          name: "test",
          description:
            "Check every loaded pipeline file: parse, resolve, validate",
        },
        {
          name: "bench",
          description:
            "Run the resolved chain over a local file and report before/after tokens",
          args: {
            name: "file",
            description: "File to run through the pipeline",
            template: "filepaths",
          },
        },
        {
          name: "status",
          description: "Show the last recorded pipeline load problem, if any",
        },
        {
          name: "share",
          description:
            "Share a pipeline: a clean card in the terminal, markdown when piped or with --md",
          subcommands: [
            {
              name: "publish",
              description:
                "Publish this pipeline publicly — interactive: GitHub repo (recommended) or gist",
              options: [
                {
                  name: "--force",
                  description:
                    "Publish even if the pre-flight scan flags possible secrets or private paths",
                },
              ],
              args: {
                name: "name",
                description:
                  "Pipeline to publish (default: the active pipeline)",
                isOptional: true,
              },
            },
          ],
          options: [
            {
              name: "--md",
              description:
                "Print the paste-ready markdown card even on a terminal",
            },
            {
              name: "--gist",
              description:
                "Publish the card as a public GitHub gist (needs the `gh` CLI) and print the install URL",
            },
            {
              name: "--force",
              description:
                "Publish even if the pre-flight scan flags possible secrets or private paths",
            },
          ],
          args: {
            name: "name",
            description:
              "Pipeline to share, a built-in name or your active pipeline's name (default: the active pipeline)",
            isOptional: true,
          },
        },
        {
          name: "add",
          description:
            "Adopt a shared pipeline: validate it, install it, and report what it needs",
          options: [
            {
              name: "--name",
              description:
                "Name to install under (default: the pipeline's own name, or the file stem)",
              args: { name: "name" },
            },
            {
              name: "--force",
              description:
                "Replace an already-installed pipeline of the same name",
            },
            {
              name: "--shadow",
              description:
                "Install into the shadow slot: measured on your sessions, applied to nothing",
            },
          ],
          args: {
            name: "source",
            description:
              "A file path, `github:<owner>/<repo>`, an http(s) URL, or `-` for stdin",
            template: "filepaths",
            suggestions: ["-"],
          },
        },
        {
          name: "promote",
          description:
            "Promote a shadow-installed pipeline to live, or --discard it",
          options: [
            {
              name: "--discard",
              description: "Delete the shadow install instead of promoting it",
            },
            {
              name: "--force",
              description: "Promote without the interactive confirmation",
            },
          ],
          args: { name: "name", description: "Pipeline name" },
        },
        {
          name: "search",
          description:
            "Find shared pipelines on GitHub (topic rtk-pipeline; stars are the leaderboard)",
          args: {
            name: "query",
            description: "Free-text filter added to the topic search",
            isOptional: true,
          },
        },
        {
          name: "eval",
          description:
            "Shadow-evaluate an installed pipeline on your live sessions (changes nothing)",
          options: [
            {
              name: "--start",
              description: "Start collecting measurements for this candidate",
            },
            { name: "--stop", description: "Stop collecting" },
          ],
          args: { name: "name", description: "Installed pipeline name" },
        },
        {
          name: "log",
          description:
            "The opt-in decision log: decisions and commands, never content",
          subcommands: [
            { name: "on", description: "Enable the decision log" },
            { name: "off", description: "Disable the decision log" },
            {
              name: "tail",
              description: "Print the most recent entries",
              options: [
                {
                  name: "--limit",
                  description: "Number of entries (default: 20)",
                  args: { name: "n" },
                },
              ],
            },
            {
              name: "show",
              description: "Print entries, optionally filtered by rule name",
              options: [
                { name: "--rule", args: { name: "rule" } },
                {
                  name: "--limit",
                  description: "Number of entries (default: 50)",
                  args: { name: "n" },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "methods",
      description: "List registered compression methods and their contracts",
      subcommands: [
        {
          name: "list",
          description:
            "List every registered method with its MethodInfo contract",
        },
      ],
    },
    {
      name: "plugins",
      description:
        "Author, list, and build your own pipeline methods (Rust plugins)",
      subcommands: [
        {
          name: "new",
          description:
            "Scaffold a new plugin method crate in ~/.config/rtk/plugins/",
          args: {
            name: "name",
            description: "Method name (kebab-case), e.g. squeeze-blank",
          },
        },
        {
          name: "list",
          description:
            "List scaffolded plugin crates and methods linked into this binary",
        },
        {
          name: "build",
          description:
            "Build a custom rtk with your plugin methods linked in, and install it",
        },
      ],
    },
    {
      name: "tasks",
      description: "List configured delegation tasks and their bindings",
      subcommands: [
        {
          name: "list",
          description: "List every configured task with its kind and upstream",
        },
      ],
    },
    {
      name: "cc-economics",
      description:
        "Claude Code economics: spending (ccusage) vs savings (rtk) analysis",
      options: [...breakdowns, format(["text", "json", "csv"])],
    },
    {
      name: "config",
      description: "Show or modify configuration",
      subcommands: [
        {
          name: "recall",
          description: "Show or set the recovery mode",
          args: {
            name: "mode",
            description: "New mode; omit to show the current one",
            isOptional: true,
            suggestions: ["sqlite", "tee", "disabled"],
          },
        },
      ],
      options: [
        { name: "--create", description: "Create default config file" },
      ],
    },
    wrapper("jest", "Jest commands with compact output"),
    passthrough(
      "vitest",
      "Vitest commands with compact output",
      "Additional vitest arguments"
    ),
    passthrough(
      "ctest",
      "CTest with compact output",
      "Additional ctest arguments"
    ),
    {
      name: "prisma",
      description: "Prisma commands with compact output (no ASCII art)",
      subcommands: [
        passthrough(
          "generate",
          "Generate Prisma Client (strip ASCII art)",
          "Additional prisma arguments"
        ),
        {
          name: "migrate",
          description: "Manage migrations",
          subcommands: [
            {
              name: "dev",
              description: "Create and apply migration",
              options: [
                {
                  name: ["-n", "--name"],
                  description: "Migration name",
                  args: { name: "name" },
                },
              ],
              args: rest("Additional arguments"),
            },
            passthrough(
              "status",
              "Check migration status",
              "Additional arguments"
            ),
            passthrough(
              "deploy",
              "Deploy migrations to production",
              "Additional arguments"
            ),
          ],
        },
        passthrough(
          "db-push",
          "Push schema to database",
          "Additional prisma arguments"
        ),
      ],
    },
    wrapper("tsc", "TypeScript compiler with grouped error output"),
    wrapper(
      "ng",
      "Angular build with compact tables; other commands pass through"
    ),
    wrapper("next", "Next.js build with compact output"),
    passthrough(
      "nix",
      "Nix search with compact output. Every other nix command passes through",
      "Arguments passed to nix"
    ),
    wrapper("lint", "ESLint with grouped rule violations", "eslint"),
    wrapper("prettier", "Prettier format checker with compact output"),
    passthrough(
      "format",
      "Universal format checker (prettier, black, ruff format)",
      "Formatter arguments (auto-detects formatter from project files)"
    ),
    wrapper("playwright", "Playwright E2E tests with compact output"),
    wrapper("cargo", "Cargo commands with compact output"),
    wrapper("npm", "Run npm scripts with filtered output (strip boilerplate)"),
    wrapper(
      "npx",
      "Run npx with intelligent routing (tsc, eslint, prisma -> specialized filters)"
    ),
    {
      name: "bun",
      description: "Bun runtime commands with compact output",
      subcommands: [
        passthrough("install", "Install packages (filter progress bars)"),
        passthrough("run", "Run scripts"),
        passthrough("build", "Build project (errors only)"),
        passthrough("test", "Test with compact output (failures only)"),
        passthrough("add", "Add packages"),
        passthrough("remove", "Remove packages"),
        {
          name: "pm",
          description: "Package manager commands (pm ls, etc.)",
          subcommands: [
            passthrough("ls", "List installed packages (compact output)"),
          ],
        },
        wrapper("x", "Execute a package binary (space form of bunx)", "bunx"),
      ],
    },
    wrapper("bunx", "Run bunx with passthrough + auto-filter"),
    wrapper("curl", "Curl with auto-JSON detection and schema output"),
    {
      name: "discover",
      description: "Discover missed RTK savings from Claude Code history",
      options: [
        ...historyScan,
        {
          name: ["-l", "--limit"],
          description: "Max commands per section (default: 15)",
          args: { name: "n" },
        },
      ],
    },
    {
      name: "session",
      description: "Show RTK adoption across Claude Code sessions",
    },
    {
      name: "telemetry",
      description: "Manage telemetry consent and data (RGPD/GDPR)",
      subcommands: [
        { name: "status", description: "Show telemetry consent status" },
        { name: "enable", description: "Enable telemetry" },
        { name: "disable", description: "Disable telemetry" },
        { name: "forget", description: "Delete collected telemetry data" },
      ],
    },
    {
      name: "llm-proxy",
      description:
        "Transparent LLM proxy: run rtk-proxy and point AI agents at it",
      subcommands: [
        {
          name: "setup",
          description:
            "Check the daemon is available and report which AI agent(s) on this machine can be pointed at it",
        },
        {
          name: "start",
          description:
            "Launch the proxy as a background daemon (no-op if already running)",
          options: [
            bind,
            {
              name: "--env",
              description:
                "Print `export ...` lines instead of a human status report",
            },
          ],
        },
        {
          name: "stop",
          description: "Ask a running proxy to shut down",
          options: [bind],
        },
        {
          name: "status",
          description: "Check whether the proxy is running and reachable",
          options: [bind],
        },
        {
          name: "stats",
          description: "Print usage stats from a running proxy",
          options: [bind],
        },
        passthrough(
          "config",
          "Get/set runtime settings on a running proxy (forwarded to `rtk-proxy config`)"
        ),
        passthrough(
          "service",
          "Manage a per-user background service (forwarded to `rtk-proxy service`)"
        ),
      ],
    },
    {
      name: "learn",
      description: "Learn CLI corrections from Claude Code error history",
      options: [
        ...historyScan,
        {
          name: ["-w", "--write-rules"],
          description: "Generate .claude/rules/cli-corrections.md file",
        },
        {
          name: "--min-confidence",
          description: "Minimum confidence threshold, 0.0-1.0 (default: 0.6)",
          args: { name: "threshold" },
        },
        {
          name: "--min-occurrences",
          description: "Minimum occurrences to include in report (default: 1)",
          args: { name: "n" },
        },
      ],
    },
    {
      name: "run",
      description:
        "Execute argv directly, or a command string through an explicit shell",
      options: [
        {
          name: ["-c", "--command"],
          description: "Command string to execute through a shell",
          args: { name: "command" },
        },
        {
          name: "--shell",
          description:
            "Shell used with -c (defaults to sh on Unix and cmd on Windows)",
          args: { name: "shell" },
        },
      ],
      args: command(
        "Program and literal arguments for direct execution (alternative to -c)",
        true
      ),
    },
    bypass,
    {
      ...bypass,
      name: "proxy",
      description: "Deprecated alias for bypass",
      deprecated: { description: "Use bypass" },
      hidden: true,
    },
    {
      name: "recall",
      description: "Recall output a filter elided, by content hash",
      options: [
        {
          name: "--full",
          description: "Return the complete output, not just the missed part",
        },
        {
          name: "--from",
          description: "Start from this 1-based line of the full output",
          args: { name: "line" },
        },
        {
          name: "--lines",
          description: "Return only the first N lines of the full output",
          args: { name: "n" },
        },
        {
          name: "--grep",
          description: "Filter recalled lines by regex",
          args: { name: "regex" },
        },
        { name: "--list", description: "List stored entries" },
      ],
      args: {
        name: "hash",
        description: "Hash from a recovery hint (a unique prefix is enough)",
        isOptional: true,
      },
    },
    {
      name: "pipe",
      description:
        "Read stdin, apply filter, print filtered output (Unix pipe mode)",
      options: [
        {
          name: ["-f", "--filter"],
          description: "Filter name",
          args: {
            name: "filter",
            suggestions: [
              "cargo-test",
              "pytest",
              "phpunit",
              "phpstan",
              "pint",
              "grep",
              "find",
              "git-log",
            ],
          },
        },
        {
          name: "--passthrough",
          description: "Pass stdin through without filtering",
        },
      ],
    },
    {
      name: "trust",
      description: "Trust project-local TOML filters in current directory",
      options: [
        { name: "--list", description: "List all trusted filter files" },
        {
          name: ["-y", "--yes"],
          description: "Trust without prompting (for non-interactive use)",
        },
      ],
    },
    {
      name: "untrust",
      description: "Revoke trust for project-local TOML filters",
    },
    {
      name: "verify",
      description: "Verify hook integrity and run TOML filter inline tests",
      options: [
        {
          name: "--filter",
          description: "Run tests only for this filter name",
          args: { name: "filter" },
        },
        {
          name: "--require-all",
          description: "Fail if any filter has no inline tests (CI mode)",
        },
      ],
    },
    wrapper("ruff", "Ruff linter/formatter with compact output"),
    wrapper("sqlfluff", "SQLFluff SQL linter with compact output"),
    wrapper("pytest", "Pytest test runner with compact output"),
    wrapper("mypy", "Mypy type checker with grouped error output"),
    wrapper(
      "php",
      "PHP command runner with compact output for artisan and syntax checks"
    ),
    wrapper("phpunit", "PHPUnit test runner with compact output"),
    passthrough(
      "phpstan",
      "PHPStan analyzer with compact output",
      "PHPStan arguments (e.g., analyse src/)"
    ),
    passthrough(
      "pest",
      "Pest test runner with compact output",
      "Pest arguments"
    ),
    passthrough(
      "paratest",
      "ParaTest parallel test runner with compact output",
      "ParaTest arguments"
    ),
    passthrough(
      "ecs",
      "EasyCodingStandard (ECS) code style fixer with compact output",
      "ECS arguments (e.g., check src/, --fix)"
    ),
    passthrough(
      "pint",
      "Laravel Pint (PHP-CS-Fixer) code style fixer with compact output",
      "Pint arguments (e.g., --test, app/)"
    ),
    passthrough(
      "phpt",
      "PHP run-tests.php (.phpt) with compact summary and failure diffs",
      "Arguments forwarded to `php run-tests.php` (e.g., Zend/tests/, -q)"
    ),
    wrapper("rake", "Rake/Rails test with compact Minitest output (Ruby)"),
    wrapper("rubocop", "RuboCop linter with compact output (Ruby)"),
    passthrough(
      "rspec",
      "RSpec test runner with compact output (Rails/Ruby)",
      "RSpec arguments (e.g., spec/models, --tag focus)"
    ),
    wrapper("pip", "Pip package manager with compact output (auto-detects uv)"),
    wrapper(
      "uv",
      "Run uv with compact output while preserving uv-managed environment semantics"
    ),
    {
      name: "deno",
      description: "Deno runtime commands with compact output",
      subcommands: [
        passthrough("run", "Run a script"),
        passthrough("check", "Type-check without running"),
        passthrough("lint", "Lint source files"),
        passthrough("test", "Run tests (failures only)"),
        passthrough("task", "Run a task from deno.json"),
        passthrough(
          "compile",
          "Compile to standalone executable (errors only)"
        ),
        passthrough("install", "Install dependencies"),
      ],
    },
    {
      name: "go",
      description: "Go commands with compact output",
      subcommands: [
        passthrough(
          "test",
          "Run tests with compact output (90% token reduction via JSON streaming)",
          "Additional go test arguments"
        ),
        passthrough(
          "build",
          "Build with compact output (errors only)",
          "Additional go build arguments"
        ),
        passthrough(
          "vet",
          "Vet with compact output",
          "Additional go vet arguments"
        ),
      ],
    },
    {
      name: "sbt",
      description: "SBT (Scala Build Tool) commands with compact output",
      subcommands: [
        passthrough(
          "test",
          "Run tests with compact output (90% token reduction via ScalaTest filtering)",
          "Additional sbt test arguments"
        ),
        passthrough(
          "compile",
          "Compile with compact output (errors only)",
          "Additional sbt compile arguments"
        ),
        passthrough(
          "run",
          "Run application with noise-stripped output",
          "Additional sbt run arguments"
        ),
      ],
    },
    {
      name: "gt",
      description: "Graphite (gt) stacked PR commands with compact output",
      subcommands: [
        passthrough("log", "Compact stack log output"),
        passthrough("submit", "Compact submit output"),
        passthrough("sync", "Compact sync output"),
        passthrough("restack", "Compact restack output"),
        passthrough("create", "Compact create output"),
        passthrough("branch", "Branch info and management"),
      ],
    },
    passthrough(
      "golangci-lint",
      "Run golangci-lint with compact `run` support and passthrough for other invocations",
      "Additional golangci-lint arguments"
    ),
    wrapper(
      "gradlew",
      "Android Gradle wrapper with compact output (build, test, lint)",
      "gradle"
    ),
    wrapper(
      "mvn",
      "Apache Maven wrapper with compact output (test, integration-test, compile, package, install, verify, deploy)"
    ),
    wrapper(
      "mvnd",
      "Maven Daemon (mvnd) with compact output — same filters as `rtk mvn`",
      "mvn"
    ),
    {
      name: "hook-audit",
      description:
        "Show hook rewrite audit metrics (requires RTK_HOOK_AUDIT=1)",
      options: [
        {
          name: ["-s", "--since"],
          description:
            "Show entries from last N days, 0 = all time (default: 7)",
          args: { name: "days" },
        },
      ],
    },
    {
      name: "rewrite",
      description:
        "Rewrite a raw command to its RTK equivalent (single source of truth for hooks)",
      args: command(
        'Raw command to rewrite (e.g. "git status", "cargo test && git push")',
        true
      ),
    },
    {
      name: "hook",
      description:
        "Hook processors for LLM CLI tools (Gemini CLI, Copilot, etc.)",
      subcommands: [
        {
          name: "claude",
          description:
            "Process Claude Code PreToolUse hook (reads JSON from stdin)",
        },
        {
          name: "trae",
          description: "Process Trae PreToolUse hook (reads JSON from stdin)",
        },
        {
          name: "codex",
          description:
            "Process Codex CLI PreToolUse hook (reads JSON from stdin)",
        },
        {
          name: "cursor",
          description: "Process Cursor Agent hook (reads JSON from stdin)",
        },
        {
          name: "gemini",
          description:
            "Process Gemini CLI BeforeTool hook (reads JSON from stdin)",
        },
        {
          name: "copilot",
          description:
            "Process Copilot preToolUse hook (VS Code + Copilot CLI, reads JSON from stdin)",
        },
        {
          name: "droid",
          description:
            "Process Factory Droid PreToolUse hook (reads JSON from stdin)",
        },
        {
          name: "antigravity",
          description:
            "Process Google Antigravity PreToolUse hook (reads JSON from stdin)",
        },
        {
          name: "vibe",
          description:
            "Process Mistral Vibe CLI pre_tool hook (reads JSON from stdin)",
        },
        {
          name: "opencode",
          description:
            "Answer for OpenCode's plugin: the rewrite as JSON, or `{}` when rewriting would change what OpenCode's own permission rules decide",
          options: [
            {
              name: "--agent",
              description:
                "Active OpenCode agent, when its rules scope permissions by one",
              args: { name: "agent" },
            },
          ],
          args: command("Raw command to judge and rewrite", true),
        },
        {
          name: "check",
          description:
            "Check how a command would be rewritten by the hook engine (dry-run)",
          options: [
            {
              name: "--agent",
              description: "Target agent (default: claude)",
              args: { name: "agent" },
            },
          ],
          args: command("Command to check", true),
        },
      ],
    },
  ],
  options: [
    {
      name: ["-v", "--verbose"],
      description:
        "Verbosity level (-v, -vv, -vvv), only recognized before the subcommand",
      isRepeatable: true,
    },
    {
      name: "--skip-env",
      description:
        "Set SKIP_ENV_VALIDATION=1 for child processes (Next.js, tsc, lint, prisma)",
      isPersistent: true,
    },
    { name: ["-h", "--help"], description: "Print help" },
    { name: ["-V", "--version"], description: "Print version" },
  ],
};

export default completionSpec;
