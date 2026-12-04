// Graphify v0.9.126 (PyPI "graphifyy", 2026-12-04).
// Source: `graphify --help` of v0.9.126, plus the argv parsers in
// graphify/__main__.py, cli.py, install.py and prs.py at v0.9.126 for flags
// the help omits (no CLI changes since v0.9.124).

// ponytail: static; `graphify provider list` adds custom backends but has no
// --json and refreshes installed skills on every run, too heavy for a generator.
const backends = [
  "claude",
  "claude-cli",
  "gemini",
  "kimi",
  "openai",
  "deepseek",
  "ollama",
  "azure",
  "bedrock",
];

const platforms = [
  "claude",
  "codex",
  "opencode",
  "kilo",
  "aider",
  "copilot",
  "claw",
  "droid",
  "trae",
  "trae-cn",
  "hermes",
  "kiro",
  "pi",
  "codebuddy",
  "antigravity",
  "antigravity-windows",
  "windows",
  "kimi",
  "minimax",
  "amp",
  "agents",
  "skills",
  "devin",
  "gemini",
  "cursor",
];

const num = (name: string, description: string, arg = "n"): Fig.Option => ({
  name,
  description,
  args: { name: arg },
});

const file = (name: string, description: string, arg = "path"): Fig.Option => ({
  name,
  description,
  args: { name: arg, template: "filepaths" },
});

const graph = file(
  "--graph",
  "Path to graph.json (default graphify-out/graph.json)"
);
const labels = file("--labels", "Path to .graphify_labels.json");
const json: Fig.Option = { name: "--json", description: "Emit JSON" };
const timing: Fig.Option = {
  name: "--timing",
  description: "Print per-stage timings",
};

const direction: Fig.Option[] = [
  {
    name: "--directed",
    description: "Force a directed search",
    exclusiveOn: ["--undirected"],
  },
  {
    name: "--undirected",
    description: "Ignore edge direction",
    exclusiveOn: ["--directed"],
  },
];

const backend = (description: string): Fig.Option => ({
  name: "--backend",
  description,
  args: { name: "name", suggestions: backends },
});

const model: Fig.Option = {
  name: "--model",
  description: "Model to use (claude-cli also reads GRAPHIFY_CLAUDE_CLI_MODEL)",
  args: { name: "name" },
};

const resolution = num(
  "--resolution",
  "Leiden resolution; higher gives more, smaller communities (default 1.0)",
  "float"
);
const excludeHubs = num(
  "--exclude-hubs",
  "Drop nodes above this degree percentile (0-100) from hub rankings",
  "percentile"
);

// cluster-only and label share one parser.
const clusterOptions: Fig.Option[] = [
  {
    ...graph,
    description: "Path to graph.json (default <path>/graphify-out/graph.json)",
  },
  { name: "--no-viz", description: "Skip graph.html generation" },
  backend("Backend for community naming (default: auto-detect)"),
  model,
  num(
    "--max-concurrency",
    "Parallel labeling LLM calls (default 4; 1 for ollama/claude-cli)"
  ),
  num("--batch-size", "Communities per labeling LLM call (default 100)"),
  resolution,
  excludeHubs,
  {
    name: "--min-community-size",
    description: "Report communities smaller than N as thin (default 3)",
    requiresSeparator: true,
    args: { name: "n" },
  },
  timing,
];

const graphPath: Fig.Arg = {
  name: "path",
  description: "Project directory (default .)",
  isOptional: true,
  template: "folders",
};

const project = (action: "Install into" | "Remove from"): Fig.Option => ({
  name: "--project",
  description: `${action} this project instead of user scope`,
});

// `graphify <platform> install|uninstall` for each agent integration.
const platform = (
  name: string | string[],
  tool: string,
  install: string,
  uninstall: string,
  {
    scoped = true,
    installOptions = [] as Fig.Option[],
    extra = [] as Fig.Subcommand[],
  } = {}
): Fig.Subcommand => ({
  name,
  description: `Set up graphify for ${tool}`,
  subcommands: [
    {
      name: "install",
      description: install,
      options: [
        ...(scoped ? [project("Install into")] : []),
        ...installOptions,
      ],
    },
    {
      name: "uninstall",
      description: uninstall,
      options: scoped ? [project("Remove from")] : [],
    },
    ...extra,
  ],
});

const completionSpec: Fig.Spec = {
  name: "graphify",
  description:
    "Turn a codebase, docs and papers into a queryable knowledge graph",
  args: {
    name: "path",
    description: "Directory to extract (same as `graphify extract <path>`)",
    isOptional: true,
    template: "folders",
  },
  subcommands: [
    {
      name: "install",
      description: "Copy the graphify skill to a platform's config dir",
      args: {
        name: "platform",
        isOptional: true,
        suggestions: platforms,
      },
      options: [
        {
          name: "--platform",
          description: "Target platform (default: claude, windows on Windows)",
          args: { name: "platform", suggestions: platforms },
        },
        project("Install into"),
        {
          name: "--strict",
          description:
            "Project PreToolUse hook denies the first raw Read/Grep per session",
          dependsOn: ["--project"],
        },
      ],
    },
    {
      name: "uninstall",
      description: "Remove graphify from all detected platforms",
      args: { name: "platform", isOptional: true, suggestions: platforms },
      options: [
        { name: "--purge", description: "Also delete graphify-out/" },
        project("Remove from"),
        {
          name: "--platform",
          description: "Platform to remove (with --project)",
          args: { name: "platform", suggestions: platforms },
        },
      ],
    },
    {
      name: "path",
      description: "Shortest path between two nodes in graph.json",
      args: [{ name: "from" }, { name: "to" }],
      options: [graph, ...direction],
    },
    {
      name: "explain",
      description: "Plain-language explanation of a node and its neighbors",
      args: { name: "node" },
      options: [
        {
          name: "--all",
          description: "List every connection (default: the 20 most connected)",
        },
        graph,
      ],
    },
    {
      name: "section",
      description: "Print the text of a Markdown section and its subsections",
      args: {
        name: "heading",
        description:
          '"docs/api.md#X" picks X in one file when several share it',
      },
      options: [
        num("--max-chars", "Cap on printed characters (default 8000)"),
        graph,
      ],
    },
    {
      name: "diagnose",
      description: "Graph diagnostics",
      subcommands: [
        {
          name: "multigraph",
          description: "Report same-endpoint edge collapse risk in graph.json",
          options: [
            file("--graph", "Path to graph or extraction JSON"),
            json,
            num(
              "--max-examples",
              "Max same-endpoint examples to print (default 5)"
            ),
            ...direction,
            file("--extract-path", "Extractor source for suppression scan"),
          ],
        },
      ],
    },
    {
      name: "clone",
      description: "Clone a GitHub repo locally and print its path",
      args: { name: "github-url" },
      options: [
        {
          name: "--branch",
          description: "Branch to check out (default: repo default)",
          args: { name: "branch" },
        },
        {
          name: "--out",
          description: "Clone dir (default ~/.graphify/repos/<owner>/<repo>)",
          args: { name: "dir", template: "folders" },
        },
      ],
    },
    {
      name: "merge-driver",
      description: "Git merge driver: union-merge two graph.json files",
      args: [
        { name: "base", template: "filepaths" },
        { name: "current", template: "filepaths" },
        { name: "other", template: "filepaths" },
      ],
    },
    {
      name: "merge-graphs",
      description: "Merge graph.json files into one cross-repo graph",
      args: { name: "graph", isVariadic: true, template: "filepaths" },
      options: [
        file("--out", "Output path (default graphify-out/merged-graph.json)"),
        file(
          "--previous",
          "Reuse community ids from a previous merged graph (by node id)"
        ),
      ],
    },
    {
      name: "add",
      description: "Fetch a URL into ./raw, then update the graph",
      args: { name: "url" },
      options: [
        {
          name: "--author",
          description: "Author of the content",
          args: { name: "name" },
        },
        {
          name: "--contributor",
          description: "Who added it to the corpus",
          args: { name: "name" },
        },
        {
          name: "--dir",
          description: "Target directory (default ./raw)",
          args: { name: "path", template: "folders" },
        },
      ],
    },
    {
      name: "watch",
      description: "Watch a folder and rebuild the graph on code changes",
      args: { name: "path", template: "folders" },
    },
    {
      name: "update",
      description: "Re-extract code files and update the graph (no LLM)",
      args: { name: "path", template: "folders" },
      options: [
        {
          name: "--force",
          description:
            "Overwrite graph.json even if the rebuild has fewer nodes",
        },
        {
          name: "--no-cluster",
          description: "Skip clustering, write raw extraction only",
        },
      ],
    },
    {
      name: "cluster-only",
      description: "Rerun clustering on graph.json and regenerate the report",
      args: graphPath,
      options: [
        {
          name: "--no-label",
          description: "Keep 'Community N' placeholders (skip LLM naming)",
        },
        ...clusterOptions,
      ],
    },
    {
      name: "label",
      description: "(Re)name communities with the LLM backend",
      args: graphPath,
      options: [
        {
          name: "--missing-only",
          description: "Only name missing or placeholder communities",
        },
        ...clusterOptions,
      ],
    },
    {
      name: "query",
      description: "BFS traversal of graph.json for a question",
      args: { name: "question" },
      options: [
        { name: "--dfs", description: "Depth-first instead of breadth-first" },
        {
          name: "--context",
          description: "Edge-context filter",
          isRepeatable: true,
          args: { name: "context" },
        },
        {
          name: "--seed",
          description: "Start at this node (id, label or file path)",
          isRepeatable: true,
          args: { name: "node" },
        },
        num("--budget", "Cap output at N tokens (default 2000)"),
        {
          name: "--depth",
          description: "Traversal depth (default 2)",
          args: { name: "n", suggestions: ["1", "2", "3", "4", "5", "6"] },
        },
        { name: "--no-tests", description: "Skip test files" },
        {
          name: "--exclude",
          description: "Skip nodes whose source path matches this regex",
          isRepeatable: true,
          args: { name: "regex" },
        },
        {
          name: ["--no-doc-demotion", "--no-demote-docs"],
          description: "Don't rank documents below code",
          exclusiveOn: ["--demote-docs", "--doc-demotion"],
        },
        {
          name: ["--demote-docs", "--doc-demotion"],
          description: "Rank documents below code (overrides .graphifyrc)",
          exclusiveOn: ["--no-doc-demotion", "--no-demote-docs"],
        },
        graph,
      ],
    },
    {
      name: "affected",
      description: "Reverse traversal to find nodes impacted by a node",
      args: { name: "node" },
      options: [
        {
          name: "--relation",
          description: "Edge relation to traverse in reverse",
          isRepeatable: true,
          args: { name: "relation" },
        },
        num("--depth", "Reverse traversal depth (default 2)"),
        graph,
      ],
    },
    {
      name: ["god-nodes", "god_nodes"],
      description: "List the most connected nodes (architectural hubs)",
      options: [
        num("--top", "How many to show (default 10)"),
        excludeHubs,
        graph,
        json,
      ],
    },
    {
      name: ["cycles", "import-cycles", "import_cycles"],
      description: "Detect file-level circular import dependencies",
      options: [
        num("--max-length", "Maximum cycle length to report (default 5)"),
        num("--top", "Maximum number of cycles to show (default 20)"),
        graph,
        json,
      ],
    },
    {
      name: "prs",
      description: "PR dashboard: CI state, review status, worktree mapping",
      args: {
        name: "number",
        description: "PR to deep-dive",
        isOptional: true,
      },
      options: [
        { name: "--triage", description: "Rank your review queue with Opus" },
        {
          name: "--worktrees",
          description: "Show worktree, branch and PR mapping",
        },
        {
          name: "--conflicts",
          description: "PRs sharing graph communities (merge-order risk)",
        },
        { name: "--wrong-base", description: "Show PRs with the wrong base" },
        {
          name: ["--base", "-b"],
          description: "Only PRs targeting this base branch",
          args: { name: "branch" },
        },
        {
          name: ["--repo", "-R"],
          description: "GitHub repo (owner/name)",
          args: { name: "repo" },
        },
        graph,
      ],
    },
    {
      name: "save-result",
      description: "Save a Q&A result to graphify-out/memory/",
      options: [
        {
          name: "--question",
          description: "The question asked",
          isRequired: true,
          args: { name: "question" },
        },
        {
          name: "--answer",
          description: "The answer to save",
          args: { name: "answer" },
        },
        file("--answer-file", "Read the answer from a file"),
        {
          name: "--type",
          description: "Query type (default: query)",
          args: {
            name: "type",
            suggestions: ["query", "path_query", "explain"],
          },
        },
        {
          name: "--nodes",
          description: "Source node labels cited in the answer",
          args: { name: "node", isVariadic: true },
        },
        {
          name: "--outcome",
          description: "Work-memory signal",
          args: {
            name: "outcome",
            suggestions: ["useful", "dead_end", "corrected"],
          },
        },
        {
          name: "--correction",
          description: "What the right answer was (with --outcome corrected)",
          args: { name: "text" },
        },
        {
          name: "--memory-dir",
          description: "Memory directory (default graphify-out/memory)",
          args: { name: "dir", template: "folders" },
        },
      ],
    },
    {
      name: "reflect",
      description: "Aggregate memory outcomes into a lessons doc",
      options: [
        {
          name: "--memory-dir",
          description: "Memory directory (default graphify-out/memory)",
          args: { name: "dir", template: "folders" },
        },
        file(
          "--out",
          "Output path (default graphify-out/reflections/LESSONS.md)"
        ),
        file("--graph", "graph.json, for community grouping"),
        file("--analysis", "Path to .graphify_analysis.json"),
        labels,
        num(
          "--half-life-days",
          "Signal weight halves every N days (default 30)"
        ),
        num(
          "--min-corroboration",
          "Distinct useful results to prefer a node (default 2)"
        ),
        {
          name: "--if-stale",
          description: "Skip when LESSONS.md is newer than every input",
        },
      ],
    },
    {
      name: "check-update",
      description: "Notify if semantic re-extraction is pending (cron-safe)",
      args: { name: "path", template: "folders" },
    },
    {
      name: "tree",
      description: "Emit a D3 collapsible-tree HTML for graph.json",
      options: [
        graph,
        file("--output", "Output path (default graphify-out/GRAPH_TREE.html)"),
        {
          name: "--root",
          description: "Filesystem root for the hierarchy",
          args: { name: "path", template: "folders" },
        },
        num("--max-children", "Cap children per node (default 200)"),
        num(
          "--top-k-edges",
          "Per-symbol outbound edges in inspector (default 12)"
        ),
        {
          name: "--label",
          description: "Project label in header",
          args: { name: "name" },
        },
      ],
    },
    {
      name: "extract",
      description: "Headless full extraction (AST + semantic LLM)",
      args: {
        name: "path",
        description: "Directory to scan (optional with --postgres)",
        isOptional: true,
        template: "folders",
      },
      options: [
        backend("LLM backend (default: whichever API key is set)"),
        { ...model, description: "Override the backend's default model" },
        {
          name: "--mode",
          description: "Aggressive INFERRED-edge semantic extraction",
          args: { name: "mode", suggestions: ["deep"] },
        },
        {
          name: "--force",
          description:
            "Full re-scan: skip the manifest gate and semantic cache",
        },
        num("--max-workers", "AST extraction subprocess count (default: CPUs)"),
        num("--token-budget", "Per-chunk token cap (default 60000)"),
        num("--max-concurrency", "Parallel semantic chunks (default 4)"),
        num(
          "--api-timeout",
          "Per-request LLM timeout in seconds (default 600)",
          "s"
        ),
        {
          name: ["--out", "--output"],
          description:
            "Output dir (default <path>); writes <dir>/graphify-out/",
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--google-workspace",
          description: "Export .gdoc/.gsheet/.gslides shortcuts via gws first",
        },
        {
          name: "--no-gitignore",
          description: "Ignore .gitignore and .git/info/exclude",
        },
        {
          name: "--exclude",
          description: "Extra ignore pattern",
          isRepeatable: true,
          args: { name: "pattern" },
        },
        {
          name: "--no-cluster",
          description: "Skip clustering, write raw extraction only",
        },
        {
          name: "--code-only",
          description: "Index code only (local AST, no API key)",
        },
        {
          name: "--postgres",
          description: "Extract schema from a live PostgreSQL database",
          args: { name: "dsn" },
        },
        { name: "--cargo", description: "Extract crate deps from Cargo.toml" },
        {
          name: "--global",
          description: "Also merge the result into the global graph",
        },
        {
          name: "--as",
          description: "Repo tag for --global (default: directory name)",
          dependsOn: ["--global"],
          args: { name: "tag" },
        },
        { name: "--no-dedup", description: "Skip entity deduplication" },
        {
          name: "--dedup-llm",
          description: "Add the LLM pass to deduplication",
          exclusiveOn: ["--no-dedup"],
        },
        resolution,
        excludeHubs,
        {
          name: "--allow-partial",
          description: "Continue when the AST pass fails",
        },
        {
          name: "--allow-dedup-shrink",
          description: "Write a graph that shrank because dedup merged nodes",
        },
        timing,
      ],
    },
    {
      name: "provider",
      description: "Manage custom LLM providers",
      subcommands: [
        { name: "list", description: "List providers" },
        {
          name: "show",
          description: "Show a provider",
          args: { name: "name" },
        },
        {
          name: "add",
          description: "Add a custom OpenAI-compatible provider",
          args: { name: "name" },
          options: [
            {
              name: "--base-url",
              description: "API base URL",
              isRequired: true,
              args: { name: "url" },
            },
            {
              name: "--default-model",
              description: "Default model",
              isRequired: true,
              args: { name: "model" },
            },
            {
              name: "--env-key",
              description: "Env var holding the API key",
              isRequired: true,
              args: { name: "var" },
            },
            num("--pricing-input", "Input price per million tokens", "usd"),
            num("--pricing-output", "Output price per million tokens", "usd"),
          ],
        },
        {
          name: "remove",
          description: "Remove a custom provider",
          args: { name: "name" },
        },
      ],
    },
    {
      name: "global",
      description: "Manage the global graph (~/.graphify/global-graph.json)",
      subcommands: [
        {
          name: "add",
          description: "Add or update a project graph in the global graph",
          args: { name: "graph.json", template: "filepaths" },
          options: [
            {
              name: "--as",
              description: "Repo tag (default: parent directory name)",
              args: { name: "tag" },
            },
          ],
        },
        {
          name: "remove",
          description: "Remove a repo's nodes from the global graph",
          args: { name: "tag" },
        },
        { name: "list", description: "List repos in the global graph" },
        { name: "path", description: "Print the global graph file path" },
      ],
    },
    {
      name: "benchmark",
      description: "Measure token reduction vs the naive full-corpus approach",
      args: { name: "graph.json", isOptional: true, template: "filepaths" },
    },
    {
      name: "export",
      description: "Export the graph to other formats",
      subcommands: [
        {
          name: "html",
          description: "Emit interactive graph.html",
          options: [
            graph,
            labels,
            num("--node-limit", "Max nodes rendered (default 5000)"),
            { name: "--no-viz", description: "Skip the visualization" },
          ],
        },
        {
          name: "callflow-html",
          description: "Emit Mermaid-based architecture/call-flow HTML",
          args: {
            name: "graph-or-dir",
            isOptional: true,
            template: ["filepaths", "folders"],
          },
          options: [
            graph,
            labels,
            file("--report", "Path to GRAPH_REPORT.md"),
            file("--sections", "JSON section definitions"),
            file("--output", "Output HTML path"),
            {
              name: "--lang",
              description: "Output language",
              args: { name: "lang", suggestions: ["auto", "zh-CN", "en"] },
            },
            num("--max-sections", "Max sections"),
            num("--diagram-scale", "Diagram scale", "float"),
            num("--max-diagram-nodes", "Max nodes per diagram"),
            num("--max-diagram-edges", "Max edges per diagram"),
          ],
        },
        {
          name: "obsidian",
          description: "Emit Obsidian vault notes and canvas",
          options: [
            graph,
            labels,
            {
              name: "--dir",
              description: "Vault directory",
              args: { name: "path", template: "folders" },
            },
          ],
        },
        {
          name: "wiki",
          description: "Emit wiki markdown articles",
          options: [graph, labels],
        },
        {
          name: "svg",
          description: "Emit graph.svg",
          options: [graph, labels],
        },
        { name: "graphml", description: "Emit GraphML", options: [graph] },
        ...[
          ["neo4j", "Neo4j", "NEO4J_PASSWORD"],
          ["falkordb", "FalkorDB", "FALKORDB_PASSWORD"],
        ].map(([name, db, env]) => ({
          name,
          description: `Emit Cypher or push to ${db}`,
          options: [
            graph,
            {
              name: "--push",
              description: `Push to this ${db} URI`,
              args: { name: "uri" },
            },
            { name: "--user", description: "Username", args: { name: "user" } },
            {
              name: "--password",
              description: `Password (or set ${env} to keep it off argv)`,
              args: { name: "password" },
            },
          ],
        })),
      ],
    },
    {
      name: "hook",
      description: "Manage graphify git hooks",
      subcommands: [
        {
          name: "install",
          description: "Install post-commit/checkout/merge/rewrite git hooks",
        },
        { name: "uninstall", description: "Remove git hooks" },
        { name: "status", description: "Check if git hooks are installed" },
      ],
    },
    platform(
      "gemini",
      "Gemini CLI",
      "Write GEMINI.md section + BeforeTool hook",
      "Remove GEMINI.md section + BeforeTool hook"
    ),
    platform(
      "cursor",
      "Cursor",
      "Write .cursor/rules/graphify.mdc",
      "Remove .cursor/rules/graphify.mdc",
      { scoped: false }
    ),
    platform(
      "claude",
      "Claude Code",
      "Write graphify section to CLAUDE.md + PreToolUse hook",
      "Remove graphify section from CLAUDE.md + PreToolUse hook",
      {
        installOptions: [
          {
            name: "--strict",
            description: "Hook denies the first raw Read/Grep per session",
          },
        ],
      }
    ),
    platform(
      "codebuddy",
      "CodeBuddy",
      "Write graphify section to CODEBUDDY.md + PreToolUse hook",
      "Remove graphify section from CODEBUDDY.md + PreToolUse hook",
      { scoped: false }
    ),
    ...[
      ["codex", "Codex"],
      ["aider", "Aider"],
      ["claw", "OpenClaw"],
      ["droid", "Factory Droid"],
      ["trae", "Trae"],
      ["trae-cn", "Trae CN"],
    ].map(([name, tool]) =>
      platform(
        name,
        tool,
        "Write graphify section to AGENTS.md",
        "Remove graphify section from AGENTS.md"
      )
    ),
    platform(
      "opencode",
      "OpenCode",
      "Write AGENTS.md section + tool.execute.before plugin",
      "Remove AGENTS.md section + plugin"
    ),
    platform(
      "kilo",
      "Kilo Code",
      "Install Kilo skill + command + AGENTS.md + .kilo plugin",
      "Remove Kilo skill + command + AGENTS.md + .kilo plugin",
      { scoped: false }
    ),
    platform(
      "amp",
      "Amp",
      "Copy graphify skill + write AGENTS.md section",
      "Remove graphify skill + AGENTS.md section"
    ),
    platform(
      "copilot",
      "GitHub Copilot CLI",
      "Copy graphify skill to ~/.copilot/skills",
      "Remove graphify skill from ~/.copilot/skills"
    ),
    platform(
      "vscode",
      "VS Code Copilot Chat",
      "Configure skill + .github/copilot-instructions.md",
      "Remove VS Code Copilot Chat configuration",
      { scoped: false }
    ),
    platform(
      "antigravity",
      "Google Antigravity",
      "Write .agents/rules + .agents/workflows + skill",
      "Remove .agents/rules, .agents/workflows and skill"
    ),
    platform(
      "hermes",
      "Hermes",
      "Write skill to ~/.hermes/skills/graphify/",
      "Remove skill from ~/.hermes/skills/graphify/"
    ),
    platform(
      "kiro",
      "Kiro IDE/CLI",
      "Write skill to .kiro/skills/graphify/ + steering file",
      "Remove skill + steering file",
      { scoped: false }
    ),
    platform(
      "pi",
      "the Pi coding agent",
      "Write skill to ~/.pi/agent/skills/graphify/",
      "Remove skill from ~/.pi/agent/skills/graphify/",
      {
        extra: [
          {
            name: "guard",
            description: "Manage the native Pi guard extension",
            subcommands: [
              {
                name: "install",
                description: "Register the guard extension via `pi install`",
              },
              {
                name: "uninstall",
                description: "Unregister it via `pi remove`",
              },
              { name: "path", description: "Print the guard package path" },
            ],
          },
        ],
      }
    ),
    platform(
      "devin",
      "Devin CLI",
      "Write skill to ~/.config/devin/skills/graphify/",
      "Remove skill from ~/.config/devin/skills/graphify/"
    ),
    platform(
      ["agents", "skills"],
      "Agent Skills (~/.agents/skills/)",
      "Copy skill to ~/.agents/skills/",
      "Remove skill from ~/.agents/skills/"
    ),
    { name: "version", description: "Print the graphify version" },
    ...[
      "hook-check",
      "hook-guard",
      "cache-check",
      "merge-chunks",
      "merge-semantic",
    ].map((name) => ({
      name,
      description: "Internal (used by hooks and the skill)",
      hidden: true,
    })),
  ],
  options: [
    { name: ["--version", "-v"], description: "Print the graphify version" },
    { name: ["--help", "-h"], description: "Show help" },
  ],
};

export default completionSpec;
