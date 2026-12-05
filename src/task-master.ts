// Task Master v0.43.1 (npm "latest" of task-master-ai, 2026-12-04). Source: commander tree walked
// in-process via setupCLI() from dist/commands-*.js; statuses and rule profiles from the bundle.
// task-master-ai and task-master-mcp are the MCP server binaries, not this CLI.

const statuses = [
  "pending",
  "in-progress",
  "done",
  "review",
  "deferred",
  "cancelled",
  "blocked",
];

const profiles = [
  "amp",
  "claude",
  "cline",
  "codex",
  "cursor",
  "gemini",
  "kiro",
  "opencode",
  "kilo",
  "roo",
  "trae",
  "vscode",
  "windsurf",
  "zed",
];

type Task = { id: number | string; title?: string; subtasks?: Task[] };

// Tagged tasks.json: { <tag>: { tasks: Task[], metadata } }
const readTags = (out: string): [string, Task[]][] => {
  try {
    return Object.entries(JSON.parse(out))
      .map(([tag, v]) => [tag, (v as { tasks?: Task[] })?.tasks])
      .filter((e): e is [string, Task[]] => Array.isArray(e[1]));
  } catch {
    return [];
  }
};

const tasksJson = ".taskmaster/tasks/tasks.json";

const tagGenerator: Fig.Generator = {
  script: ["cat", tasksJson],
  postProcess: (out) =>
    readTags(out).map(([name, tasks]) => ({
      name,
      description: `${tasks.length} tasks`,
    })),
};

// ponytail: IDs from every tag (exact for single-tag projects); read
// .taskmaster/state.json currentTag if multi-tag projects need exact IDs.
const taskIdGenerator: Fig.Generator = {
  script: ["cat", tasksJson],
  postProcess: (out) => {
    const ids = new Map<string, string | undefined>();
    for (const [, tasks] of readTags(out))
      for (const t of tasks) {
        if (!ids.has(String(t.id))) ids.set(String(t.id), t.title);
        for (const s of t.subtasks ?? [])
          if (!ids.has(`${t.id}.${s.id}`)) ids.set(`${t.id}.${s.id}`, s.title);
      }
    return [...ids].map(([name, description]) => ({ name, description }));
  },
};

const taskArg = (name = "id", description?: string): Fig.Arg => ({
  name,
  description,
  generators: taskIdGenerator,
});

const tagArg = (name = "tag", description?: string): Fig.Arg => ({
  name,
  description,
  generators: tagGenerator,
});

const tag = (
  description = "Specify tag context for task operations",
  name: Fig.SingleOrArray<string> = "--tag"
): Fig.Option => ({ name, description, args: tagArg() });

const file = (
  name: Fig.SingleOrArray<string> = ["-f", "--file"]
): Fig.Option => ({
  name,
  description: `Path to the tasks file (default: ${tasksJson})`,
  args: { name: "file", template: "filepaths" },
});

const id = (
  description: string,
  name: Fig.SingleOrArray<string> = ["-i", "--id"],
  isRequired?: boolean
): Fig.Option => ({ name, description, isRequired, args: taskArg() });

const prompt = (description: string, isRequired?: boolean): Fig.Option => ({
  name: ["-p", "--prompt"],
  description,
  isRequired,
  args: { name: "text" },
});

const research = (description: string): Fig.Option => ({
  name: ["-r", "--research"],
  description,
});

const status = (description: string): Fig.Option => ({
  name: ["-s", "--status"],
  description,
  args: { name: "status", suggestions: statuses },
});

const format = (choices = ["text", "json"]): Fig.Option => ({
  name: ["-f", "--format"],
  description: `Output format (default: ${choices[0]})`,
  args: { name: "format", suggestions: choices },
});

const json: Fig.Option = {
  name: "--json",
  description: "Output in JSON format (shorthand for --format json)",
};

const silent: Fig.Option = {
  name: "--silent",
  description: "Suppress output (useful for programmatic usage)",
};

const project = (
  name: Fig.SingleOrArray<string> = ["-p", "--project"]
): Fig.Option => ({
  name,
  description: "Project root directory (auto-detected if not provided)",
  args: { name: "path", template: "folders" },
});

const yes = (description = "Skip confirmation prompt"): Fig.Option => ({
  name: ["-y", "--yes"],
  description,
});

const noHeader = (
  description = "Suppress the Task Master header banner"
): Fig.Option => ({ name: "--no-header", description });

const dryRun = (description: string): Fig.Option => ({
  name: "--dry-run",
  description,
});

const scope = (dir: "up" | "down", change: string): Fig.Option[] => [
  file(),
  id(`Comma-separated task/subtask IDs to scope ${dir}`, ["-i", "--id"], true),
  {
    name: ["-s", "--strength"],
    description: `Complexity ${change} strength (default: regular)`,
    args: { name: "level", suggestions: ["light", "regular", "heavy"] },
  },
  prompt("Custom instructions for targeted scope adjustments"),
  research("Use research AI for more informed adjustments"),
  tag(),
];

const dependency = (target: string, dep: string): Fig.Option[] => [
  id(target),
  id(dep, ["-d", "--depends-on"]),
  file(),
  tag(),
];

const contextOptions = [noHeader("Suppress the header display")];

const tagMetadata: Fig.Option[] = [
  { name: "--show-metadata", description: "Show additional tag metadata" },
  { name: "--ready", description: "Show only tags with ready tasks available" },
];

const customModel = (flag: string, provider: string): Fig.Option => ({
  name: `--${flag}`,
  description: `Allow setting a ${provider} model ID (use with --set-*)`,
});

const completionSpec: Fig.Spec = {
  name: "task-master",
  description:
    "AI-driven development task management (no command launches the interactive REPL)",
  options: [
    { name: ["-h", "--help"], description: "Display help", isPersistent: true },
    { name: ["-V", "--version"], description: "Output the version number" },
    {
      name: "--no-banner",
      description: "Hide the startup banner",
      isPersistent: true,
    },
  ],
  subcommands: [
    { name: "help", description: "Show help information (Hamster-aware)" },
    {
      name: "parse-prd",
      description: "Parse a PRD file and generate tasks",
      args: {
        name: "file",
        description: "Path to the PRD file",
        isOptional: true,
        template: "filepaths",
      },
      options: [
        {
          name: ["-i", "--input"],
          description:
            "Path to the PRD file (alternative to positional argument)",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: ["-o", "--output"],
          description: "Output file path",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: ["-n", "--num-tasks"],
          description: "Number of tasks to generate (default: 10)",
          args: { name: "number", default: "10" },
        },
        {
          name: ["-f", "--force"],
          description: "Skip confirmation when overwriting existing tasks",
        },
        {
          name: "--append",
          description:
            "Append new tasks to existing tasks.json instead of overwriting",
        },
        research(
          "Use Perplexity AI for research-backed task generation, providing more comprehensive and accurate task breakdown"
        ),
        tag(),
      ],
    },
    {
      name: "update",
      description:
        'Update multiple tasks with ID >= "from" based on new information or implementation changes',
      options: [
        file(),
        id(
          "Task ID to start updating from (tasks with ID >= this value will be updated, default: 1)",
          "--from"
        ),
        prompt("Prompt explaining the changes or new context", true),
        research("Use Perplexity AI for research-backed task updates"),
        tag(),
      ],
    },
    {
      name: "update-task",
      description: "Update a single specific task by ID with new information",
      args: [
        {
          ...taskArg("id", "Task ID to update (e.g., 1, 1.1, TAS-123)"),
          isOptional: true,
        },
        {
          name: "prompt",
          description: "Update prompt - multiple words, no quotes needed",
          isOptional: true,
          isVariadic: true,
        },
      ],
      options: [
        file(),
        id("Task ID to update (fallback if not using positional)"),
        prompt("Prompt (fallback if not using positional)"),
        research("Use Perplexity AI for research-backed task updates"),
        {
          name: "--append",
          description:
            "Append timestamped information to task details instead of full update",
        },
        tag(),
      ],
    },
    {
      name: "update-subtask",
      description:
        "Update a subtask by appending additional timestamped information",
      options: [
        file(),
        id("Subtask ID to update", ["-i", "--id"], true),
        prompt("Prompt explaining what information to add", true),
        research("Use Perplexity AI for research-backed updates"),
        tag(),
      ],
    },
    {
      name: "scope-up",
      description: "Increase task complexity with AI assistance",
      options: scope("up", "increase"),
    },
    {
      name: "scope-down",
      description: "Decrease task complexity with AI assistance",
      options: scope("down", "decrease"),
    },
    {
      name: ["list", "ls"],
      description: "List tasks with optional filtering",
      args: {
        name: "status",
        description:
          'Filter by status (e.g., pending, done, in-progress) or "all" to show with subtasks',
        isOptional: true,
        suggestions: [...statuses, "all"],
      },
      options: [
        status("Filter by status (fallback if not using positional)"),
        tag("Filter by tag", ["-t", "--tag"]),
        {
          name: "--with-subtasks",
          description: "Include subtasks in the output",
        },
        format(["text", "json", "compact"]),
        json,
        {
          name: ["-c", "--compact"],
          description:
            "Output in compact format (shorthand for --format compact)",
        },
        noHeader("Hide the command header"),
        silent,
        project(),
        {
          name: ["-w", "--watch"],
          description: "Watch for changes and update list automatically",
        },
        {
          name: "--ready",
          description:
            "Show only tasks ready to work on (dependencies satisfied)",
        },
        {
          name: "--blocking",
          description: "Show only tasks that block other tasks",
        },
        {
          name: "--all-tags",
          description:
            "Show tasks from all tags (combine with --ready for actionable tasks)",
        },
      ],
    },
    {
      name: "show",
      description: "Display detailed information about one or more tasks",
      args: {
        ...taskArg("id", "Task ID(s) to show (comma-separated for multiple)"),
        isOptional: true,
      },
      options: [
        id("Task ID(s) to show (comma-separated for multiple)"),
        status("Filter subtasks by status"),
        format(),
        json,
        silent,
        project(),
      ],
    },
    {
      name: "next",
      description: "Find the next available task to work on",
      options: [
        tag("Filter by tag", ["-t", "--tag"]),
        format(),
        silent,
        project(),
      ],
    },
    {
      name: "start",
      description:
        "Start working on a task by launching claude-code with context",
      args: {
        ...taskArg("id", "Task ID to start working on"),
        isOptional: true,
      },
      options: [
        id("Task ID to start working on"),
        format(),
        project(),
        dryRun("Show what would be executed without launching claude-code"),
        {
          name: "--force",
          description:
            "Force start even if another task is already in-progress",
        },
        {
          name: "--no-status-update",
          description: "Do not automatically update task status to in-progress",
        },
      ],
    },
    {
      name: ["set-status", "status"],
      description: "Update the status of one or more tasks",
      args: [
        {
          ...taskArg(
            "id",
            "Task ID(s) - comma-separated for multiple (e.g., 1 or 1,1.1,2)"
          ),
          isOptional: true,
        },
        {
          name: "status",
          description: "New status for the task(s)",
          isOptional: true,
          suggestions: statuses,
        },
      ],
      options: [
        id("Task ID(s) (fallback if not using positional)"),
        status("Status (fallback if not using positional)"),
        format(),
        silent,
        project(),
      ],
    },
    {
      name: "export",
      description:
        "Export tasks to Hamster by creating a new brief from your local tasks",
      options: [
        tag("Export tasks from a specific tag (non-interactive)"),
        {
          name: "--title",
          description:
            "Specify a title for the generated brief (non-interactive)",
          args: { name: "title" },
        },
        {
          name: "--description",
          description:
            "Specify a description for the generated brief (non-interactive)",
          args: { name: "description" },
        },
        {
          name: ["-I", "--invite"],
          description:
            "Prompt for email addresses to invite collaborators to the brief",
        },
      ],
    },
    {
      name: "export-tag",
      description:
        "Export a specific tag to Hamster (alias for: export --tag <tag>)",
      args: tagArg("tag", "Name of the tag to export"),
      options: [
        {
          name: "--title",
          description: "Specify a title for the generated brief",
          args: { name: "title" },
        },
        {
          name: "--description",
          description: "Specify a description for the generated brief",
          args: { name: "description" },
        },
      ],
    },
    {
      name: ["autopilot", "ap"],
      description: "AI agent orchestration for TDD workflow execution",
      options: [
        {
          name: "--json",
          description: "Output in JSON format for machine parsing",
          isPersistent: true,
        },
        {
          name: ["-v", "--verbose"],
          description: "Enable verbose output",
          isPersistent: true,
        },
        { ...project(["-p", "--project-root"]), isPersistent: true },
      ],
      subcommands: [
        {
          name: "start",
          description: "Initialize and start a new TDD workflow for a task",
          args: taskArg("taskId", "Task ID to start workflow for"),
          options: [
            {
              name: ["-f", "--force"],
              description: "Force start even if workflow state exists",
            },
            {
              name: "--max-attempts",
              description: "Maximum attempts per subtask (default: 3)",
              args: { name: "number", default: "3" },
            },
          ],
        },
        {
          name: "resume",
          description: "Resume a previously started TDD workflow",
        },
        {
          name: "next",
          description: "Get the next action to perform in the TDD workflow",
        },
        {
          name: "complete",
          description: "Complete the current TDD phase with result validation",
          options: [
            {
              name: ["-r", "--results"],
              description:
                "Test results JSON (with total, passed, failed, skipped)",
              args: { name: "json" },
            },
            {
              name: ["-c", "--coverage"],
              description: "Coverage percentage",
              args: { name: "percent" },
            },
          ],
        },
        {
          name: "commit",
          description: "Create a commit for the completed GREEN phase",
        },
        {
          name: "status",
          description: "Show current TDD workflow status and progress",
        },
        {
          name: "finalize",
          description:
            "Finalize and complete the workflow (validates the working tree is clean)",
        },
        {
          name: "abort",
          description: "Abort the current TDD workflow and clean up state",
          isDangerous: true,
          options: [
            {
              name: ["-f", "--force"],
              description: "Force abort without confirmation",
            },
          ],
        },
      ],
    },
    {
      name: "loop",
      description: "Run Claude Code in a loop, one task per iteration",
      options: [
        {
          name: ["-n", "--iterations"],
          description: "Maximum iterations",
          args: { name: "number" },
        },
        {
          name: ["-p", "--prompt"],
          description:
            "Preset name or path to a custom prompt file (default: default)",
          args: {
            name: "preset|path",
            suggestions: [
              "default",
              "test-coverage",
              "linting",
              "duplication",
              "entropy",
            ],
            template: "filepaths",
          },
        },
        {
          name: "--progress-file",
          description:
            "Path to progress log file (default: .taskmaster/progress.txt)",
          args: { name: "path", template: "filepaths" },
        },
        tag("Only work on tasks with this tag", ["-t", "--tag"]),
        project("--project"),
        { name: "--sandbox", description: "Run Claude in Docker sandbox mode" },
        {
          name: "--no-output",
          description: "Exclude full Claude output from iteration results",
        },
        {
          name: ["-v", "--verbose"],
          description: "Show Claude's work in real-time",
        },
      ],
    },
    {
      name: "auth",
      description: "Manage authentication with tryhamster.com",
      subcommands: [
        {
          name: "login",
          description: "Authenticate with tryhamster.com",
          args: {
            name: "token",
            description:
              "Authentication token (optional, for SSH/remote environments)",
            isOptional: true,
          },
          options: [yes("Skip interactive prompts"), noHeader()],
        },
        {
          name: "logout",
          description: "Logout and clear credentials",
          options: [noHeader()],
        },
        {
          name: "status",
          description: "Display authentication status",
          options: [noHeader()],
        },
        {
          name: "refresh",
          description: "Refresh authentication token",
          options: [noHeader()],
        },
      ],
    },
    {
      name: "login",
      description: 'Login to Hamster (alias for "auth login")',
      args: {
        name: "token",
        description:
          "Authentication token (optional, for SSH/remote environments)",
        isOptional: true,
      },
      options: [yes("Skip interactive prompts")],
    },
    {
      name: "logout",
      description: 'Logout from Hamster (alias for "auth logout")',
    },
    {
      name: "context",
      description:
        "Manage workspace context (organization and brief selection)",
      args: {
        name: "briefOrUrl",
        description: "Brief ID or Hamster brief URL",
        isOptional: true,
      },
      options: contextOptions,
      subcommands: [
        {
          name: "org",
          description: "Select an organization",
          args: {
            name: "orgId",
            description: "Organization ID or slug to select directly",
            isOptional: true,
          },
          options: contextOptions,
        },
        {
          name: "brief",
          description: "Select a brief within the current organization",
          args: {
            name: "briefIdOrUrl",
            description: "Brief ID or Hamster URL to select directly",
            isOptional: true,
          },
          options: contextOptions,
        },
        {
          name: "clear",
          description: "Clear all context selections",
          options: contextOptions,
        },
        {
          name: "set",
          description: "Set context directly",
          options: [
            {
              name: "--org",
              description: "Organization ID",
              args: { name: "id" },
            },
            {
              name: "--org-name",
              description: "Organization name",
              args: { name: "name" },
            },
            { name: "--brief", description: "Brief ID", args: { name: "id" } },
            {
              name: "--brief-name",
              description: "Brief name",
              args: { name: "name" },
            },
            ...contextOptions,
          ],
        },
      ],
    },
    {
      name: "tags",
      description: "Manage tags for task organization",
      options: tagMetadata,
      subcommands: [
        {
          name: "list",
          description: "List all tags with statistics (default action)",
          options: tagMetadata,
        },
        {
          name: "add",
          description: "Create a new tag",
          args: { name: "name", description: "Name of the tag to create" },
          options: [
            {
              name: "--description",
              description: "Tag description",
              args: { name: "desc" },
            },
            tag("Copy tasks from another tag", "--copy-from"),
            {
              name: "--from-branch",
              description: "Create tag from current git branch name",
            },
          ],
        },
        {
          name: "use",
          description: "Switch to a different tag",
          args: tagArg("name", "Name or ID of the tag to switch to"),
        },
        {
          name: "remove",
          description: "Remove a tag",
          isDangerous: true,
          args: tagArg("name", "Name or ID of the tag to remove"),
          options: [yes()],
        },
        {
          name: "rename",
          description: "Rename a tag",
          args: [
            tagArg("oldName", "Current tag name"),
            { name: "newName", description: "New tag name" },
          ],
        },
        {
          name: "copy",
          description: "Copy a tag with all its tasks",
          args: [
            tagArg("source", "Source tag name"),
            { name: "target", description: "Target tag name" },
          ],
          options: [
            {
              name: "--description",
              description: "Description for the new tag",
              args: { name: "desc" },
            },
          ],
        },
      ],
    },
    {
      name: ["briefs", "brief"],
      description: "Manage briefs (API storage only)",
      args: {
        name: "briefOrUrl",
        description: "Brief ID or Hamster brief URL",
        isOptional: true,
      },
      subcommands: [
        {
          name: "list",
          description: "List all briefs (default action)",
          options: [
            {
              name: "--show-metadata",
              description: "Show additional brief metadata",
            },
          ],
        },
        {
          name: "select",
          description: "Select a brief to work with",
          args: {
            name: "briefOrUrl",
            description:
              "Brief ID or Hamster URL (optional, interactive if omitted)",
            isOptional: true,
          },
        },
        {
          name: "create",
          description: "Create a new brief (redirects to web UI)",
          args: {
            name: "name",
            description: "Brief name (optional)",
            isOptional: true,
          },
        },
      ],
    },
    {
      name: "generate",
      description: "Generate individual task files from tasks.json",
      options: [
        tag("Tag context for task operations", ["-t", "--tag"]),
        {
          name: ["-o", "--output"],
          description:
            "Output directory for generated files (defaults to .taskmaster/tasks)",
          args: { name: "dir", template: "folders" },
        },
        project(),
        format(),
      ],
    },
    {
      name: "expand",
      description: "Expand a task into subtasks using AI",
      options: [
        id("ID of the task to expand"),
        {
          name: ["-a", "--all"],
          description: "Expand all pending tasks based on complexity analysis",
        },
        {
          name: ["-n", "--num"],
          description:
            "Number of subtasks to generate (uses complexity analysis by default if available)",
          args: { name: "number" },
        },
        research("Enable research-backed generation (e.g., using Perplexity)"),
        prompt("Additional context for subtask generation"),
        {
          name: ["-f", "--force"],
          description: "Force expansion even if subtasks exist",
        },
        file("--file"),
        {
          name: ["-cr", "--complexity-report"],
          description:
            "Path to the complexity report file (use this to specify the complexity report, not --file)",
          args: { name: "file", template: "filepaths" },
        },
        tag(),
      ],
    },
    {
      name: "analyze-complexity",
      description: "Analyze tasks and generate expansion recommendations",
      options: [
        {
          name: ["-o", "--output"],
          description: "Output file path for the report",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: ["-m", "--model"],
          description:
            "LLM model to use for analysis (defaults to configured model)",
          args: { name: "model" },
        },
        {
          name: ["-t", "--threshold"],
          description:
            "Minimum complexity score to recommend expansion (1-10, default: 5)",
          args: { name: "number", default: "5" },
        },
        file(),
        research(
          "Use configured research model for research-backed complexity analysis"
        ),
        id(
          'Comma-separated list of specific task IDs to analyze (e.g., "1,3,5")'
        ),
        id("Starting task ID in a range to analyze", "--from"),
        id("Ending task ID in a range to analyze", "--to"),
        tag(),
      ],
    },
    {
      name: "research",
      description: "Perform AI-powered research queries with project context",
      args: {
        name: "prompt",
        description: "Research prompt to investigate",
        isOptional: true,
      },
      options: [
        {
          name: "--file",
          description: "Path to the tasks file",
          args: { name: "file", template: "filepaths" },
        },
        id(
          'Comma-separated task/subtask IDs to include as context (e.g., "15,16.2")'
        ),
        {
          name: ["-f", "--files"],
          description: "Comma-separated file paths to include as context",
          args: { name: "paths", template: "filepaths" },
        },
        {
          name: ["-c", "--context"],
          description:
            "Additional custom context to include in the research prompt",
          args: { name: "text" },
        },
        {
          name: ["-t", "--tree"],
          description:
            "Include project file tree structure in the research context",
        },
        {
          name: ["-s", "--save"],
          description: "Save research results to the specified file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: ["-d", "--detail"],
          description: "Output detail level (default: medium)",
          args: { name: "level", suggestions: ["low", "medium", "high"] },
        },
        id(
          'Automatically save research results to specified task/subtask ID (e.g., "15" or "15.2")',
          "--save-to"
        ),
        {
          name: "--save-file",
          description:
            "Save research results to .taskmaster/docs/research/ directory",
        },
        tag(),
      ],
    },
    {
      name: "clear-subtasks",
      description: "Clear subtasks from specified tasks",
      isDangerous: true,
      options: [
        file(),
        id("Task IDs (comma-separated) to clear subtasks from"),
        { name: "--all", description: "Clear subtasks from all tasks" },
        tag(),
      ],
    },
    {
      name: "add-task",
      description:
        "Add a new task using AI, optionally providing manual details",
      options: [
        file(),
        prompt(
          "Description of the task to add (required if not using manual fields)"
        ),
        {
          name: ["-t", "--title"],
          description: "Task title (for manual task creation)",
          args: { name: "title" },
        },
        {
          name: ["-d", "--description"],
          description: "Task description (for manual task creation)",
          args: { name: "description" },
        },
        {
          name: "--details",
          description: "Implementation details (for manual task creation)",
          args: { name: "details" },
        },
        id(
          "Comma-separated list of task IDs this task depends on",
          "--dependencies"
        ),
        {
          name: "--priority",
          description: "Task priority (default: medium)",
          args: { name: "priority", suggestions: ["high", "medium", "low"] },
        },
        research("Whether to use research capabilities for task creation"),
        tag(),
      ],
    },
    {
      name: "add-dependency",
      description: "Add a dependency to a task",
      options: dependency(
        "Task ID to add dependency to",
        "Task ID that will become a dependency"
      ),
    },
    {
      name: "remove-dependency",
      description: "Remove a dependency from a task",
      options: dependency(
        "Task ID to remove dependency from",
        "Task ID to remove as a dependency"
      ),
    },
    {
      name: "validate-dependencies",
      description: "Identify invalid dependencies without fixing them",
      options: [file(), tag()],
    },
    {
      name: "fix-dependencies",
      description: "Fix invalid dependencies automatically",
      options: [file(), tag()],
    },
    {
      name: "complexity-report",
      description: "Display the complexity analysis report",
      options: [
        {
          name: ["-f", "--file"],
          description:
            "Path to the report file (default: .taskmaster/reports/task-complexity-report.json)",
          args: { name: "file", template: "filepaths" },
        },
        tag(),
      ],
    },
    {
      name: "add-subtask",
      description: "Add a subtask to an existing task",
      options: [
        file(),
        id("Parent task ID", ["-p", "--parent"], true),
        id("Existing task ID to convert to subtask", ["-i", "--task-id"]),
        {
          name: ["-t", "--title"],
          description:
            "Title for the new subtask (when creating a new subtask)",
          args: { name: "title" },
        },
        {
          name: ["-d", "--description"],
          description: "Description for the new subtask",
          args: { name: "text" },
        },
        {
          name: "--details",
          description: "Implementation details for the new subtask",
          args: { name: "text" },
        },
        id(
          "Comma-separated list of dependency IDs for the new subtask",
          "--dependencies"
        ),
        status("Status for the new subtask (default: pending)"),
        {
          name: "--generate",
          description: "Regenerate task files after adding subtask",
        },
        tag(),
      ],
    },
    {
      name: "remove-subtask",
      description: "Remove a subtask from its parent task",
      options: [
        file(),
        id(
          'Subtask ID(s) to remove in format "parentId.subtaskId" (comma-separated for multiple)'
        ),
        {
          name: ["-c", "--convert"],
          description:
            "Convert the subtask to a standalone task instead of deleting it",
        },
        {
          name: "--generate",
          description: "Regenerate task files after removing subtask",
        },
        tag(),
      ],
    },
    {
      name: "remove-task",
      description: "Remove one or more tasks or subtasks permanently",
      isDangerous: true,
      options: [
        id(
          'ID(s) of the task(s) or subtask(s) to remove (e.g., "5", "5.2", or "5,6.1,7")'
        ),
        file(),
        yes(),
        tag(),
      ],
    },
    {
      name: "init",
      description: "Initialize a new project with Task Master structure",
      options: [
        yes("Skip prompts and use default values"),
        {
          name: ["-n", "--name"],
          description: "Project name",
          args: { name: "name" },
        },
        {
          name: ["-d", "--description"],
          description: "Project description",
          args: { name: "description" },
        },
        {
          name: ["-v", "--version"],
          description: "Project version (default: 0.1.0)",
          args: { name: "version", default: "0.1.0" },
        },
        {
          name: ["-a", "--author"],
          description: "Author name",
          args: { name: "author" },
        },
        {
          name: ["-r", "--rules"],
          description: "Rule profiles to add (comma or space separated)",
          args: { name: "rules", isVariadic: true, suggestions: profiles },
        },
        { name: "--skip-install", description: "Skip installing dependencies" },
        dryRun("Show what would be done without making changes"),
        {
          name: "--aliases",
          description: "Add shell aliases (tm, taskmaster)",
        },
        {
          name: "--no-aliases",
          description: "Skip shell aliases (tm, taskmaster)",
        },
        { name: "--git", description: "Initialize Git repository" },
        { name: "--no-git", description: "Skip Git repository initialization" },
        { name: "--git-tasks", description: "Store tasks in Git" },
        { name: "--no-git-tasks", description: "No Git storage of tasks" },
      ],
    },
    {
      name: "models",
      description: "Manage AI model configurations",
      options: [
        {
          name: "--set-main",
          description: "Set the primary model for task generation/updates",
          args: { name: "model_id" },
        },
        {
          name: "--set-research",
          description: "Set the model for research-backed operations",
          args: { name: "model_id" },
        },
        {
          name: "--set-fallback",
          description: "Set the model to use if the primary fails",
          args: { name: "model_id" },
        },
        {
          name: "--setup",
          description: "Run interactive setup to configure models",
        },
        customModel("openrouter", "custom OpenRouter"),
        customModel("ollama", "custom Ollama"),
        customModel("bedrock", "custom Bedrock"),
        customModel("claude-code", "Claude Code"),
        customModel("azure", "custom Azure OpenAI"),
        customModel("vertex", "custom Vertex AI"),
        customModel("gemini-cli", "Gemini CLI"),
        customModel("codex-cli", "Codex CLI"),
        customModel("lmstudio", "custom LM Studio"),
        customModel("openai-compatible", "custom OpenAI-compatible"),
        {
          name: "--baseURL",
          description:
            "Custom base URL for openai-compatible, lmstudio, or ollama providers (e.g., http://localhost:8000/v1)",
          args: { name: "url" },
        },
      ],
    },
    {
      name: "lang",
      description: "Manage response language settings",
      options: [
        {
          name: "--response",
          description: "Set the response language",
          args: { name: "response_language" },
        },
        {
          name: "--setup",
          description: "Run interactive setup to configure response language",
        },
      ],
    },
    {
      name: "move",
      description:
        "Move tasks between tags or reorder within tags (supports cross-tag moves with dependency resolution)",
      options: [
        file(),
        id(
          'ID of the task/subtask to move (e.g., "5" or "5.2"); comma-separated to move multiple',
          "--from"
        ),
        id(
          'ID of the destination (e.g., "7" or "7.3"); must match the number of source IDs',
          "--to"
        ),
        tag(),
        tag("Source tag for cross-tag moves", "--from-tag"),
        tag("Target tag for cross-tag moves", "--to-tag"),
        {
          name: "--with-dependencies",
          description: "Move dependent tasks along with main task",
        },
        {
          name: "--ignore-dependencies",
          description: "Break cross-tag dependencies during move",
        },
      ],
    },
    {
      name: "rules",
      description: "Add or remove rules for one or more profiles",
      args: [
        { name: "action", isOptional: true, suggestions: ["add", "remove"] },
        {
          name: "profiles",
          isOptional: true,
          isVariadic: true,
          suggestions: profiles,
        },
      ],
      options: [
        {
          name: ["-f", "--force"],
          description:
            "Skip confirmation prompt when removing rules (dangerous)",
        },
        {
          name: "--setup",
          description: "Run interactive setup to select rule profiles to add",
        },
        {
          name: ["-m", "--mode"],
          description:
            "Operating mode for filtering rules/commands (auto-detected from config if not specified)",
          args: { name: "mode", suggestions: ["solo", "team"] },
        },
        yes(
          "Non-interactive mode: auto-detect IDEs and install rules without prompting"
        ),
      ],
    },
    {
      name: "migrate",
      description:
        "Migrate existing project to use the new .taskmaster directory structure",
      options: [
        {
          name: ["-f", "--force"],
          description:
            "Force migration even if .taskmaster directory already exists",
        },
        {
          name: "--backup",
          description: "Create backup of old files before migration",
        },
        {
          name: "--cleanup",
          description:
            "Remove old files after successful migration (default: true)",
        },
        yes("Skip confirmation prompts"),
        dryRun("Show what would be migrated without actually moving files"),
      ],
    },
    {
      name: "sync-readme",
      description:
        "Sync the current task list to README.md in the project root",
      options: [
        file(),
        {
          name: "--with-subtasks",
          description: "Include subtasks in the README output",
        },
        status("Show only tasks matching this status"),
        tag("Tag to use for the task list (default: master)", ["-t", "--tag"]),
      ],
    },
    {
      name: "add-tag",
      description:
        'Create a new tag context for organizing tasks (use "tags add" instead)',
      deprecated: true,
      args: {
        name: "tagName",
        description:
          "Name of the new tag to create (optional when using --from-branch)",
        isOptional: true,
      },
      options: [
        file(),
        {
          name: "--copy-from-current",
          description: "Copy tasks from the current tag to the new tag",
        },
        tag("Copy tasks from the specified tag to the new tag", "--copy-from"),
        {
          name: "--from-branch",
          description:
            "Create tag name from current git branch (ignores tagName argument)",
        },
        {
          name: ["-d", "--description"],
          description: "Optional description for the tag",
          args: { name: "text" },
        },
      ],
    },
    {
      name: "delete-tag",
      description:
        'Delete an existing tag and all its tasks (use "tags remove" instead)',
      deprecated: true,
      isDangerous: true,
      args: tagArg("tagName", "Name of the tag to delete"),
      options: [file(), yes("Skip confirmation prompts")],
    },
    {
      name: "use-tag",
      description: 'Switch to a different tag context (use "tags use" instead)',
      deprecated: true,
      args: tagArg("tagName", "Name of the tag to switch to"),
      options: [file()],
    },
    {
      name: "rename-tag",
      description: 'Rename an existing tag (use "tags rename" instead)',
      deprecated: true,
      args: [
        tagArg("oldName", "Current name of the tag"),
        { name: "newName", description: "New name for the tag" },
      ],
      options: [file()],
    },
    {
      name: "copy-tag",
      description:
        'Copy an existing tag to create a new tag with the same tasks (use "tags copy" instead)',
      deprecated: true,
      args: [
        tagArg("sourceName", "Name of the source tag to copy from"),
        { name: "targetName", description: "Name of the new tag to create" },
      ],
      options: [
        file(),
        {
          name: ["-d", "--description"],
          description: "Optional description for the new tag",
          args: { name: "text" },
        },
      ],
    },
    {
      name: ["tui", "repl"],
      description: "Launch the interactive TUI/REPL mode",
    },
  ],
};

export default completionSpec;
