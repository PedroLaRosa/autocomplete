// Gortex v0.64.12 (brew + GitHub release v0.64.12, 2026-12-01). Source: `gortex help` walked recursively over all 180 command paths

// ponytail: static list (78 kinds in v0.64.12) baked from `gortex analyze kinds`,
// which prints text only; turn it into a generator if it ever grows --json.
const analyzeKinds: Fig.Suggestion[] = [
  ["annotation_users", "EdgeAnnotated rollup"],
  [
    "blame",
    "Stamp meta.last_authored on every blame-eligible node from git blame",
  ],
  ["bottlenecks", "Rank functions by computation-bottleneck risk"],
  ["cgo_users", "Files that import C"],
  ["channel_ops", "Channels grouped by sends/receives"],
  ["clusters", "Community detection as an analyzer"],
  ["components", "UI parent↔child fan-in/out from render edges"],
  ["concepts", "Concept clusters mined over the graph"],
  ["config_readers", "Config_key nodes grouped by reads_config edges"],
  ["connectivity_health", "Graph-extraction quality"],
  [
    "constructors_missing_fields",
    "Constructors that leave one or more struct fields unset",
  ],
  ["coverage", "Stamp meta.coverage_pct on executable symbols"],
  ["coverage_gaps", "Symbols inside [min_pct, max_pct)"],
  ["coverage_summary", "Per-directory coverage rollup"],
  ["cross_repo", "Repo-boundary-crossing call/implements/extends edges"],
  ["cycles", "Dependency cycles via Tarjan's SCC"],
  ["dbt_models", "Dbt/SQLMesh models, seeds, snapshots, sources"],
  ["dead_code", "Symbols with zero incoming edges"],
  ["def_use", "Per-function reaching-definition def→use chains"],
  [
    "doc_staleness",
    "Docs/decisions whose content→code links have gone dangling or pending",
  ],
  ["domain", "Results of pluggable TOML domain-extractor rules"],
  ["drupal_hooks", "Detected Drupal hook implementations"],
  ["edge_audit", "Graph-completeness / edge-sanity diagnostic"],
  ["env_var_users", "Reads_config edges restricted to env-var keys"],
  ["error_surface", "Function/method nodes with their throws targets"],
  ["event_emitters", "Event/log/metric emit sites grouped by emit edges"],
  ["external_calls", "Stdlib/module-cache attribution"],
  ["field_writers", "Mutability hotspots"],
  ["fixes_history", "Mine git for bug-fix commits and rank fix-prone files"],
  ["goroutine_spawns", "Spawn edges grouped by spawned target + mode"],
  ["health_score", "Composite per-symbol health 0-100 + A–F grade"],
  [
    "hotspots",
    "Over-coupled symbols ranked by fan-in, fan-out, and community crossings",
  ],
  ["hygiene", "SAST hygiene scan"],
  ["images", "Container images with consumer count"],
  ["impact", "Composite 0-100 change-impact score + risk label over 5 axes"],
  ["indirect_mutations", "Fields mutated indirectly via a method/sibling call"],
  ["k8s_resources", "Kubernetes resource fan-out"],
  ["kcore", "K-core decomposition"],
  ["kustomize", "Kustomize overlay tree with base/resource fan-out"],
  ["log_events", "Logging-call sites surfaced as events"],
  ["louvain", "Louvain community partitioning"],
  ["models", "ORM model→table edges"],
  ["named", "Run a named query bundle"],
  [
    "orphan_tables",
    "Tables queried but missing a migration that provides them",
  ],
  [
    "ownership",
    "Per-author rollup with symbol/file counts and oldest/newest timestamps",
  ],
  ["pagerank", "PageRank centrality"],
  ["pubsub", "Pub/sub topics with publishers + subscribers"],
  ["race_writes", "Concurrent-write race detection"],
  ["ref_facts", "Resolved-reference facts"],
  [
    "releases",
    "Read the precomputed release timeline and per-tag files from graph metadata",
  ],
  ["resolution_outcomes", "Classify unresolved call/ref edges"],
  ["retrieval_log", "Mine the retrieval query log"],
  ["review", "Idiomatic/correctness rulepack"],
  ["role", "Per-symbol architectural-role classification"],
  [
    "route_frameworks",
    "Registered structural route passes + route-contract node count per framework",
  ],
  ["routes", "Handler↔route pairs from route edges"],
  ["sast", "Bandit-parity SAST"],
  ["scc", "Strongly connected components of the directed graph"],
  ["speculative", "Audit best-guess speculative dynamic-dispatch edges"],
  ["sql_call_sites", "Query edges grouped by calling symbol"],
  [
    "sql_rebuild",
    "Re-derive the SQL table layer from the string-literal registry",
  ],
  [
    "stale_code",
    "Symbols whose last-author timestamp is older than older_than days",
  ],
  [
    "stale_flags",
    "Feature flags whose every toggling caller is older than older_than days",
  ],
  ["string_emitters", "String-literal emission sites surfaced as events"],
  ["suggest_boundaries", "Seed an architecture: block from Leiden communities"],
  ["swiftui_views", "SwiftUI types grouped by classified role"],
  ["synthesizers", "Framework-dispatch-synthesized edges"],
  ["temporal_orphans", "Temporal call-graph integrity"],
  ["temporal_verify", "LLM cleaning pass over Temporal dispatch edges"],
  ["tests_as_edges", "View over the test→code edge layer"],
  ["todos", "TODO/FIXME/HACK/XXX/NOTE nodes"],
  ["uikit_classes", "UIKit types grouped by classified role"],
  ["unclosed_channels", "Channels that are opened but never closed"],
  [
    "unreferenced_tables",
    "Tables provided by a migration but with zero queries against them",
  ],
  ["unsafe_patterns", "Panic-prone / undefined-behavior primitive scan"],
  ["wasm_users", "Files that use #[wasm_bindgen]"],
  ["wcc", "Weakly connected components of the graph"],
  [
    "would_create_cycle",
    "Pre-flight check before adding a dependency: would it close a cycle?",
  ],
].map(([name, description]) => ({ name, description }));

// ponytail: gateway presets from `gortex provider list` (text only) in v0.64.12.
const providerPresets = [
  "api-route",
  "cheapaimodel",
  "cheaperinference",
  "cloudgpu",
  "llm-buzz",
  "llmtr",
  "opper",
  "requesty",
  "runcrate",
  "standardcompute",
  "teamorouter",
  "uberllm",
];

const gitHooks = ["post-commit", "post-merge", "post-checkout"];
const profiles = ["core", "localization", "full"];
const memoryKinds = [
  "invariant",
  "constraint",
  "convention",
  "gotcha",
  "decision",
  "incident",
  "reference",
];
const memorySources = ["manual", "distilled", "incident", "review"];

// Shared option factories

const persist = (options: Fig.Option[]): Fig.Option[] =>
  options.map((o) => ({ ...o, isPersistent: true }));

const format = (
  choices: string[],
  name: Fig.SingleOrArray<string> = "--format"
): Fig.Option => ({
  name,
  description: `Output format (default: ${choices[0]})`,
  args: { name: "format", suggestions: choices },
});

const wireFormat = format(["json", "gcx", "toon", "text"]);
const textJson = format(["text", "json"]);
const markdownJson = format(["markdown", "json"]);

const index = (
  description = "Repository path the daemon must track (default: .)"
): Fig.Option => ({
  name: "--index",
  description,
  args: { name: "path", template: "folders" },
});

const repoAlias: Fig.Option = {
  name: "--repo",
  description: "Alias for --index",
  args: { name: "path", template: "folders" },
};

const daemonRepo: Fig.Option[] = [index(), repoAlias];

const json = (description = "Emit machine-readable JSON"): Fig.Option => ({
  name: "--json",
  description,
});

const flag = (name: Fig.SingleOrArray<string>, description: string) => ({
  name,
  description,
});

const valueOpt = (
  name: Fig.SingleOrArray<string>,
  description: string,
  arg: string,
  extra: Partial<Fig.Arg> = {}
): Fig.Option => ({ name, description, args: { name: arg, ...extra } });

const fileOpt = (
  name: Fig.SingleOrArray<string>,
  description: string,
  arg = "file"
) => valueOpt(name, description, arg, { template: "filepaths" });

const dirOpt = (
  name: Fig.SingleOrArray<string>,
  description: string,
  arg = "dir"
) => valueOpt(name, description, arg, { template: "folders" });

const repeatable = (
  name: string,
  description: string,
  arg: string,
  extra: Partial<Fig.Arg> = {}
): Fig.Option => ({
  ...valueOpt(name, description, arg, extra),
  isRepeatable: true,
});

const compact = (what: string) =>
  flag("--compact", `One-line-per-${what} text output`);
const dryRun = (description: string) => flag("--dry-run", description);
const confirm = (description: string) => flag("--confirm", description);
const limit = (description: string) => valueOpt("--limit", description, "n");
const ids = (description: string) => valueOpt("--ids", description, "ids");
const yes = (description: string) => flag(["-y", "--yes"], description);
const out = (description: string, name: Fig.SingleOrArray<string> = "--out") =>
  fileOpt(name, description, "path");
const outDir = (description: string) => dirOpt("--out-dir", description);
const pathPrefix = (description: string) =>
  valueOpt("--path-prefix", description, "prefix");
const minTier = valueOpt(
  "--min-tier",
  "Minimum per-edge provenance tier to traverse",
  "tier"
);
const maxDepth = (description: string) =>
  valueOpt("--max-depth", description, "n");
const globalConfig = (description: string) => flag("--global", description);

// A JSON payload flag paired with its `-file` variant
const jsonInput = (flagName: string, what: string): Fig.Option[] => [
  valueOpt(`--${flagName}`, `${what} JSON, or "-" to read from stdin`, "json", {
    suggestions: ["-"],
  }),
  fileOpt(`--${flagName}-file`, `Read the ${what} JSON from a file`),
];

const arg = (
  name: string,
  description: string,
  extra: Partial<Fig.Arg> = {}
): Fig.Arg => ({ name, description, ...extra });

const kvArg = repeatable(
  "--arg",
  "Add one key=value argument (repeatable; key:=<raw> forces a JSON parse)",
  "key=value"
);

const httpAllowedHost = repeatable(
  "--http-allowed-host",
  "Extra Host name a token-less HTTP listener answers to",
  "host"
);

const toolsPreset: Fig.Option[] = [
  valueOpt(
    "--tools",
    "Restrict the published MCP tool surface to a preset (optionally with ,+tool / ,-tool deltas)",
    "preset",
    { suggestions: ["core", "full", "readonly", "edit", "nav"] }
  ),
  valueOpt(
    "--tools-mode",
    "How a --tools preset hides tools (default: hide)",
    "mode",
    {
      suggestions: [
        { name: "hide", description: "Remove from tools/list and block calls" },
        { name: "defer", description: "Keep reachable via tools_search" },
      ],
    }
  ),
];

const embeddings: Fig.Option[] = [
  flag("--embeddings", "Enable semantic embeddings"),
  valueOpt(
    "--embeddings-model",
    "Embedding model name (default: auto-detect)",
    "model"
  ),
  valueOpt(
    "--embeddings-url",
    "OpenAI-compatible (or Ollama) embedding API base URL",
    "url"
  ),
];

const corsOrigin = valueOpt(
  "--cors-origin",
  "Trusted web origin allowed to call the server API (default: disabled)",
  "origin"
);

const authToken = (description: string) =>
  valueOpt("--auth-token", description, "token");

// Shared by `daemon server add` and `proxy add`
const rosterEntry: Fig.Option[] = [
  authToken("Literal bearer token (prefer --auth-token-env)"),
  valueOpt(
    "--auth-token-env",
    "Env-var name the daemon reads at request time",
    "var"
  ),
  flag("--default", "Mark this entry as the default server"),
  flag(
    "--read-only",
    "Mark this remote read-only (no write tools routed to it)"
  ),
  repeatable(
    "--workspaces",
    "Pre-declared workspace slugs (comma-separated)",
    "slugs"
  ),
];

const agentSelection: Fig.Option[] = [
  valueOpt(
    "--agents",
    "Comma-separated list of agents to configure ('auto' means every registered adapter)",
    "agents",
    { suggestions: ["auto"] }
  ),
  valueOpt(
    "--agents-skip",
    "Comma-separated list of agents to skip (composable with --agents)",
    "agents"
  ),
];

const hookMode = (choices: Fig.Suggestion[]) =>
  valueOpt("--hook-mode", "Hook posture (default: deny)", "mode", {
    suggestions: choices,
  });

const denyEnrich: Fig.Suggestion[] = [
  {
    name: "deny",
    description: "PreToolUse redirects Grep/Glob/Read of indexed source",
  },
  {
    name: "enrich",
    description: "PostToolUse appends graph context; never denies",
  },
];

const claudeConfigDir = (description: string): Fig.Option[] => [
  dirOpt("--claude-config-dir", description),
  dirOpt("--config-root", "Alias for --claude-config-dir"),
];

const symbolArg = arg(
  "symbol-id",
  "Graph symbol ID (e.g. internal/foo.go::Bar)"
);
const repoArg = arg(
  "repo",
  "Tracked repo: name, absolute path, or path suffix"
);
const hookArg = (isOptional = false): Fig.Arg => ({
  name: "hook",
  suggestions: gitHooks,
  ...(isOptional && { isOptional }),
});
const optionalPath = (description = "Repository path"): Fig.Arg => ({
  name: "path",
  description,
  isOptional: true,
  template: "folders",
});

// Shared by the memory surface
const memoryScope = (choices: string[]) =>
  valueOpt("--scope", "Memory scope (default: workspace)", "scope", {
    suggestions: choices,
  });
const memoryAnchors = (what: string): Fig.Option[] => [
  valueOpt("--file", `Return ${what} attached to this file path`, "path", {
    template: "filepaths",
  }),
  valueOpt("--symbol", `Return ${what} attached to this symbol`, "symbol-id"),
  valueOpt("--tag", `Return ${what} carrying this tag`, "tag"),
  valueOpt("--text", "Case-insensitive substring filter", "text"),
  valueOpt(
    "--since",
    `Only ${what} updated at/after this RFC-3339 timestamp`,
    "time"
  ),
  flag("--pinned", `Return only pinned ${what}`),
  limit("Cap the result set (default: 50)"),
];
const noAutolink = flag("--no-autolink", "Skip the body→symbol auto-linker");
const includeSuperseded = flag(
  "--include-superseded",
  "Include superseded memories"
);

// Used by `repos` children
const reposChild = (
  name: string,
  description: string,
  extra: Partial<Fig.Subcommand> = {}
): Fig.Subcommand => ({
  name,
  description,
  ...extra,
  options: [...(extra.options ?? []), textJson, ...daemonRepo],
});

// Query subcommands share their parent's persistent flags
const querySub = (
  name: string,
  description: string,
  argName?: string
): Fig.Subcommand => ({
  name,
  description,
  ...(argName && { args: { name: argName } }),
});

const completionShell = (shell: string): Fig.Subcommand => ({
  name: shell,
  description: `Generate the autocompletion script for ${shell}`,
  options: [flag("--no-descriptions", "Disable completion descriptions")],
});

const completionSpec: Fig.Spec = {
  name: "gortex",
  description:
    "Code intelligence engine: indexes repos into a queryable knowledge graph",
  subcommands: [
    // MCP server
    {
      name: "mcp",
      description: "Start the MCP server (stdio transport)",
      options: [
        authToken("Bearer token for --server's /v1/* requests"),
        valueOpt(
          "--bind",
          "Bind address for --server (default: 127.0.0.1)",
          "addr"
        ),
        dirOpt(
          "--cache-dir",
          "Directory for the side stores (default: ~/.gortex/cache/)"
        ),
        corsOrigin,
        valueOpt("--debounce", "Debounce delay in ms (default: 150)", "ms"),
        ...embeddings,
        httpAllowedHost,
        index("Repository path to index on startup"),
        {
          name: "--no-daemon",
          description: "No-op; embedded mode requires mcp.allow_embedded",
          deprecated: true,
        },
        flag("--no-semantic", "Disable semantic enrichment"),
        valueOpt(
          "--port",
          "Port for the HTTP server API with --server (default: 8765)",
          "port"
        ),
        valueOpt("--project", "Active project name", "name"),
        flag(
          "--proxy",
          "Require a running daemon and proxy through it (error if unavailable)"
        ),
        flag("--semantic", "Enable semantic enrichment (SCIP, go/types, LSP)"),
        valueOpt(
          "--semantic-mode",
          "Go analysis mode (default: typecheck)",
          "mode",
          { suggestions: ["typecheck", "callgraph"] }
        ),
        flag("--server", "Start HTTP server API alongside MCP stdio"),
        ...toolsPreset,
        repeatable("--track", "Additional repository paths to track", "path", {
          template: "folders",
        }),
        valueOpt("--transport", "Transport (default: stdio)", "transport", {
          suggestions: ["stdio"],
        }),
        flag("--watch", "Keep graph in sync with filesystem changes"),
      ],
    },

    // Daemon & repositories
    {
      name: "daemon",
      description: "Manage the long-living Gortex daemon",
      subcommands: [
        {
          name: "install-service",
          description:
            "Install a user-level launchd/systemd unit that keeps the daemon running",
        },
        {
          name: "logs",
          description: "Tail the daemon log file",
          options: [
            valueOpt(
              ["-n", "--tail"],
              "Show only the last N log lines (default: 50)",
              "n"
            ),
          ],
        },
        {
          name: "reload",
          description:
            "Re-read config and pick up new or removed repos without restart",
        },
        {
          name: "restart",
          description: "Stop and start the daemon (preserves tracked repos)",
        },
        {
          name: "server",
          description:
            "Manage the multi-server roster in ~/.gortex/servers.toml",
          subcommands: [
            {
              name: "add",
              description: "Add a server entry to ~/.gortex/servers.toml",
              args: arg("slug", "Unique server slug"),
              options: [
                ...rosterEntry,
                {
                  ...valueOpt(
                    "--url",
                    "Server URL (http://, https://, or unix:///path)",
                    "url"
                  ),
                  isRequired: true,
                },
              ],
            },
            {
              name: "list",
              description: "Print the current ~/.gortex/servers.toml roster",
            },
            {
              name: ["remove", "rm"],
              description: "Remove a server entry from ~/.gortex/servers.toml",
              args: arg("slug", "Server slug"),
            },
          ],
        },
        {
          name: "service-status",
          description:
            "Show whether the launchd/systemd unit is installed and active",
        },
        {
          name: "start",
          description: "Start the daemon",
          options: [
            valueOpt(
              "--backend",
              "Storage backend (default: sqlite)",
              "backend",
              {
                suggestions: ["sqlite"],
              }
            ),
            fileOpt(
              "--backend-path",
              "Path to the store file (default: ~/.gortex/store/store.sqlite)",
              "path"
            ),
            {
              ...repeatable(
                "--conversation-host",
                "Older spelling of --http-allowed-host",
                "host"
              ),
              deprecated: true,
            },
            corsOrigin,
            flag("--detach", "Fork to background after starting"),
            ...embeddings,
            valueOpt(
              "--http-addr",
              "Also expose /mcp and /v1 on this TCP address (e.g. 127.0.0.1:7411)",
              "addr"
            ),
            httpAllowedHost,
            repeatable(
              "--http-allowed-origin",
              "Web origin permitted to call /mcp and /v1 cross-origin",
              "origin"
            ),
            valueOpt(
              "--http-auth-token",
              "Bearer token required on every Streamable HTTP request (prefer $GORTEX_DAEMON_HTTP_TOKEN)",
              "token"
            ),
            ...toolsPreset,
          ],
        },
        {
          name: "status",
          description:
            "Show daemon PID, uptime, tracked repos, memory, sessions",
          options: [
            flag(
              "--exact",
              "Recount nodes and edges from the store and repair drifted counters"
            ),
            {
              ...textJson,
              exclusiveOn: ["--watch", "-w"],
            },
            valueOpt(
              "--interval",
              "Refresh interval in --watch mode (default: 2s)",
              "duration"
            ),
            flag(
              ["-w", "--watch"],
              "Continuously refresh the status until interrupted"
            ),
          ],
        },
        {
          name: "stop",
          description:
            "Stop the daemon gracefully (waits for the store to close cleanly)",
        },
        {
          name: "uninstall-service",
          description: "Remove the launchd/systemd unit and stop the daemon",
        },
      ],
    },
    {
      name: "proxy",
      description:
        "Manage the remote Gortex daemons this daemon federates with",
      subcommands: [
        {
          name: "add",
          description:
            "Add a remote to the roster (http://, https://, or unix:///path)",
          args: [arg("slug", "Remote slug"), arg("url", "Remote URL")],
          options: rosterEntry,
        },
        { name: "list", description: "Print the remote roster" },
        {
          name: "off",
          description:
            "Disable federation/proxy to a remote (persists across restarts)",
          args: arg("slug", "Remote slug"),
        },
        {
          name: "on",
          description:
            "Enable federation/proxy to a remote (default-on; clears the key)",
          args: arg("slug", "Remote slug"),
        },
        {
          name: ["remove", "rm"],
          description: "Remove a remote from the roster",
          args: arg("slug", "Remote slug"),
        },
        {
          name: "status",
          description: "Show each remote's enabled state and reachability",
        },
      ],
    },
    {
      name: "repos",
      description:
        "List every tracked repository with its git head and index freshness",
      options: [
        fileOpt(
          "--backend-path",
          "Read index freshness from this store file",
          "path"
        ),
        json("Emit machine-readable JSON instead of a table"),
      ],
      subcommands: [
        reposChild(
          "explain-view",
          "Explain which graph answers for a path, and why",
          { args: arg("path", "Filesystem path", { template: "filepaths" }) }
        ),
        reposChild(
          "families",
          "List the checkout families the daemon tracks, with their corpora, working copies and views",
          {
            options: [
              valueOpt(
                "--family",
                "Narrow to one family: a family id, graph id, repo prefix, or path",
                "family"
              ),
            ],
          }
        ),
        reposChild(
          "forget",
          "Remove a checkout, its corpus and everything rooted in it",
          {
            args: arg("path|prefix", "Checkout path or repo prefix", {
              template: "folders",
            }),
            options: [confirm("Run the removal instead of previewing it")],
          }
        ),
        reposChild(
          "reconcile",
          "Reconcile checkout families against git and the filesystem now",
          {
            args: arg(
              "family|prefix|path",
              "Family to reconcile (default: all)",
              {
                isOptional: true,
                template: "folders",
              }
            ),
          }
        ),
        reposChild(
          "set-primary",
          "Make one corpus the base its family's automatic checkouts compose over",
          {
            args: arg("graph|prefix|path", "Corpus to promote", {
              template: "folders",
            }),
            options: [confirm("Run the move instead of previewing it")],
          }
        ),
      ],
    },
    {
      name: "status",
      description:
        "Show the daemon's index status: tracked repos, node/edge counts, workspaces",
      options: [
        index(
          "Repository path (informational; status reports the whole tracked set)"
        ),
      ],
    },
    {
      name: "store",
      description: "Maintain the on-disk graph store",
      subcommands: [
        {
          name: "cleanup-backup",
          description: "Remove the store backups taken before schema upgrades",
          options: [
            fileOpt(
              "--backend-path",
              "Remove the backups of this store file",
              "path"
            ),
          ],
        },
      ],
    },
    {
      name: "track",
      description: "Add a repository to the tracked workspace",
      args: arg("path", "Repository path", { template: "folders" }),
      options: [
        flag(
          "--as-worktree",
          "Track a linked git worktree as an independent instance"
        ),
        flag(
          "--force",
          "Track a root the safety guard refuses (filesystem/drive root, home directory)"
        ),
        valueOpt(
          "--name",
          "Explicit repo prefix override (default: directory basename)",
          "name"
        ),
        flag(
          "--wait",
          "Block until the daemon has indexed the repo and the graph is queryable"
        ),
        {
          ...valueOpt(
            "--wait-timeout",
            "With --wait, fail if indexing has not settled in time (0 = forever; default: 10m)",
            "duration"
          ),
          dependsOn: ["--wait"],
        },
      ],
    },
    {
      name: "untrack",
      description: "Remove a repository from the tracked workspace",
      args: arg("path", "Repository path", { template: "folders" }),
      options: [
        confirm("Run a plan that removes rows (otherwise only previewed)"),
        textJson,
      ],
    },
    {
      name: "workspace",
      description: "Inspect and edit per-repo workspace declarations",
      subcommands: [
        {
          name: "deps",
          description:
            "Manage cross-workspace dependency declarations in a repo's .gortex.yaml",
          subcommands: [
            {
              name: "add",
              description: "Declare (or extend) a cross-workspace dependency",
              args: [
                repoArg,
                arg(
                  "target-workspace",
                  "Workspace to follow import stubs into"
                ),
                arg("module", "Module path whose stubs become eligible", {
                  isVariadic: true,
                }),
              ],
              options: [
                valueOpt(
                  "--mode",
                  "Access mode for the dependency (default: read-only)",
                  "mode",
                  { suggestions: ["read-only"] }
                ),
              ],
            },
            {
              name: "list",
              description:
                "Show cross-workspace dependencies declared by tracked repos",
              args: { ...repoArg, isOptional: true },
            },
            {
              name: "mode",
              description:
                "Set the access mode of an existing cross-workspace dependency",
              args: [
                repoArg,
                arg("target-workspace", "Target workspace"),
                arg("mode", "Access mode", { suggestions: ["read-only"] }),
              ],
            },
            {
              name: "remove",
              description:
                "Remove a cross-workspace dependency, or specific modules from it",
              args: [
                repoArg,
                arg("target-workspace", "Target workspace"),
                arg("module", "Module paths to remove (default: whole entry)", {
                  isOptional: true,
                  isVariadic: true,
                }),
              ],
            },
          ],
        },
        {
          name: "list",
          description:
            "Show the workspace and project declared in each tracked repo's .gortex.yaml",
          options: [json("Emit machine-readable JSON instead of a table")],
        },
        {
          name: "set",
          description:
            "Write workspace (and optional project) for a tracked repo",
          args: [
            repoArg,
            arg("workspace", "Workspace slug"),
            arg("project", "Project slug (default: the workspace)", {
              isOptional: true,
            }),
          ],
          options: [
            globalConfig(
              "Write to ~/.gortex/config.yaml instead of the repo's .gortex.yaml"
            ),
          ],
        },
        {
          name: "set-all",
          description:
            "Stamp the same workspace into every tracked repo (interactive confirmation)",
          args: arg("workspace", "Workspace slug"),
          options: [
            globalConfig(
              "Write to ~/.gortex/config.yaml instead of each repo's .gortex.yaml"
            ),
            valueOpt(
              "--root",
              "Only stamp repos whose path starts with this prefix",
              "path",
              { template: "folders" }
            ),
            yes("Skip interactive confirmation"),
          ],
        },
      ],
    },

    // Query & explore the graph
    {
      name: "analyze",
      description:
        "Run the unified graph-analysis dispatcher (analyze) by kind",
      options: [
        ...persist(daemonRepo),
        kvArg,
        compact("result"),
        wireFormat,
        {
          ...valueOpt("--kind", "Analysis kind", "kind", {
            suggestions: analyzeKinds,
          }),
          isRequired: true,
        },
        limit("Cap the number of rows returned (kind-dependent default)"),
        pathPrefix("Scope to nodes under this file-path prefix"),
      ],
      subcommands: [
        {
          name: "kinds",
          description:
            "List the valid analyze kinds with a one-line description (no daemon needed)",
        },
      ],
    },
    {
      name: "audit",
      description:
        "Compute a repo-level A-F health grade + emit a README-ready SVG badge",
      options: [
        flag("--badge", "Write an SVG shield (alias of --format svg)"),
        format(["svg", "json", "text"]),
        out(
          "Output path (default: .gortex/badge.svg for svg, stdout otherwise)"
        ),
        dirOpt(
          "--path",
          "Repository path to audit (the daemon must track it)",
          "path"
        ),
      ],
    },
    {
      name: "call",
      description: "Invoke any registered MCP tool by name over the daemon",
      args: arg("tool", "MCP tool name"),
      options: [
        kvArg,
        flag(
          "--dry",
          "Print the lowered argument object and target tool without calling the daemon"
        ),
        wireFormat,
        ...daemonRepo,
        valueOpt(
          "--json",
          'Base argument object as inline JSON, or "-" to read from stdin',
          "json",
          { suggestions: ["-"] }
        ),
        fileOpt(
          "--json-file",
          "Read the base argument object from a JSON file"
        ),
        flag("--legacy", "Use the legacy MCP contract for a shared tool name"),
        flag(
          "--quiet",
          "Suppress the stderr note when calling a mutating tool"
        ),
      ],
    },
    {
      name: "clones",
      description:
        "Surface near-duplicate (clone) function clusters (find_clones)",
      options: [
        flag("--dead-only", "Only clusters containing a dead-code symbol"),
        wireFormat,
        ...daemonRepo,
        limit("Maximum clusters to return (default: 50, largest-first)"),
        valueOpt(
          "--min-similarity",
          "Report clone pairs at or above this Jaccard similarity (0..1)",
          "float"
        ),
        pathPrefix(
          "Restrict to symbols whose file path starts with this prefix"
        ),
        valueOpt(
          "--repo-filter",
          "Restrict to symbols in a specific repository (exact prefix match)",
          "repo"
        ),
      ],
    },
    {
      name: "context",
      description: "Generate a portable context briefing for a task",
      options: [
        valueOpt(
          ["-e", "--entry-point"],
          "Symbol ID or file path to start from",
          "id"
        ),
        format(["markdown", "json"], ["-f", "--format"]),
        index(
          "Repository path the daemon must track (default: current directory)"
        ),
        valueOpt(
          ["-n", "--max-symbols"],
          "Max symbols to include (default: 5)",
          "n"
        ),
        {
          ...valueOpt(["-t", "--task"], "Task description", "task"),
          isRequired: true,
        },
        valueOpt(
          "--token-budget",
          "Approximate token budget for output (default: 2000)",
          "n"
        ),
      ],
    },
    {
      name: "docs",
      description:
        "Generate a docs bundle (recent changes + ownership + stale code + blame)",
      args: optionalPath(),
      options: [
        format(["markdown", "json"], ["-f", "--format"]),
        repeatable(
          "--include",
          "Sections to include (comma-separated; default: all)",
          "sections",
          { suggestions: ["recent", "ownership", "stale", "blame"] }
        ),
        out('Output path; empty or "-" for stdout', ["-o", "--out"]),
        pathPrefix("Filter ownership/stale to this file prefix"),
        flag(
          "--run-blame",
          "Re-run git blame across the indexed repo before rendering"
        ),
        valueOpt(
          "--since",
          "Include recent changes within this window (default: 168h)",
          "duration"
        ),
        valueOpt("--top", "Cap each section's row count (default: 20)", "n"),
        valueOpt("--workspace", "Restrict nodes to this WorkspaceID", "id"),
      ],
    },
    {
      name: "export",
      description:
        "Export the graph to Cypher (Neo4j/Memgraph) or GraphML (yEd/Gephi/Cytoscape)",
      args: optionalPath(),
      options: [
        format(["cypher", "graphml", "mermaid"]),
        repeatable(
          "--kinds",
          "Comma-separated node kinds to include (default: all)",
          "kinds",
          {
            suggestions: ["function", "method", "field", "type", "interface"],
          }
        ),
        repeatable(
          "--languages",
          "Comma-separated languages to include (default: all)",
          "languages"
        ),
        valueOpt(
          "--max-communities",
          "(mermaid) Maximum communities to include (default: 20)",
          "n"
        ),
        valueOpt(
          "--min-community",
          "(mermaid) Minimum community size to include (default: 3)",
          "n"
        ),
        flag(
          "--no-synthetic",
          "Drop synthetic stub nodes for unresolved/external/annotation endpoints"
        ),
        flag(
          "--on-commit",
          "Informational marker: this run was triggered by a post-commit hook"
        ),
        out("Output file (default: stdout)"),
        outDir(
          "Output directory (mermaid scope=all writes one file per scope)"
        ),
        valueOpt(
          "--repo",
          "Filter to one repo prefix (default: all)",
          "prefix"
        ),
        valueOpt(
          "--scope",
          "(mermaid) Diagram scope (default: architecture)",
          "scope",
          {
            suggestions: ["architecture", "communities", "processes", "all"],
          }
        ),
      ],
    },
    {
      name: "feedback",
      description:
        "Agent-learning feedback: score & query smart_context suggestions (feedback)",
      options: persist([wireFormat, ...daemonRepo]),
      subcommands: [
        {
          name: "query",
          description:
            "Aggregated feedback stats: most useful, most missed, accuracy",
          options: [
            compact("symbol"),
            valueOpt("--tool-source", "Filter by source", "source", {
              suggestions: ["smart_context", "prefetch_context", "all"],
            }),
            valueOpt(
              "--top-n",
              "Number of top symbols per category (default: 10)",
              "n"
            ),
          ],
        },
        {
          name: "record",
          description:
            "Report which context suggestions were useful / not needed / missing",
          options: [
            valueOpt(
              "--missing",
              "Comma-separated symbol IDs that should have been included",
              "ids"
            ),
            valueOpt(
              "--not-needed",
              "Comma-separated symbol IDs returned but not needed",
              "ids"
            ),
            valueOpt(
              "--task",
              "The task description used in the original context call",
              "task"
            ),
            valueOpt(
              "--tool-source",
              "Which tool produced the context (default: smart_context)",
              "source",
              { suggestions: ["smart_context", "prefetch_context"] }
            ),
            valueOpt(
              "--useful",
              "Comma-separated symbol IDs that were useful",
              "ids"
            ),
          ],
        },
      ],
    },
    {
      name: "flow",
      description:
        "Trace ranked dataflow paths between two symbols (flow_between)",
      options: [
        wireFormat,
        valueOpt("--from", "Source symbol node ID", "symbol-id"),
        ...daemonRepo,
        maxDepth("Maximum BFS hops (default: 8)"),
        valueOpt("--max-paths", "Maximum paths to return (default: 10)", "n"),
        minTier,
        valueOpt("--to", "Sink symbol node ID", "symbol-id"),
      ],
    },
    {
      name: "prs",
      description: "List open pull requests, or deep-dive a PR's blast radius",
      args: arg("number", "PR number to deep-dive", { isOptional: true }),
      options: [
        valueOpt(
          ["-b", "--base"],
          "Default base branch used to flag BASE_MISMATCH",
          "branch"
        ),
        flag(
          "--conflicts",
          "Render merge-order conflict clusters (PRs sharing a graph community)"
        ),
        textJson,
        dirOpt(
          "--repo",
          "Repository path the forge / daemon must own (default: current directory)",
          "path"
        ),
        flag(
          "--triage",
          "Render an AI-ranked review queue (highest-risk first)"
        ),
        {
          ...flag("--use-llm", "Re-rank the --triage queue with one LLM pass"),
          dependsOn: ["--triage"],
        },
        flag(
          "--worktrees",
          "Annotate each PR whose head branch is checked out in a local worktree"
        ),
      ],
      subcommands: [
        {
          name: "bundle",
          description:
            "Write a reviewer graph bundle for a PR (impact + receipt + reviewers)",
          args: arg("number", "PR number"),
          options: [
            out("Bundle output file (default: pr-<number>-bundle.json)", [
              "-o",
              "--out",
            ]),
            dirOpt(
              "--repo",
              "Repository path the forge / daemon must own (default: current directory)",
              "path"
            ),
          ],
        },
      ],
    },
    {
      name: "query",
      description: "Query the knowledge graph",
      options: persist([
        valueOpt("--depth", "Traversal depth (default: 3)", "n"),
        format(["text", "json", "dot", "mermaid"]),
        index(),
        limit("Max nodes in result (default: 50)"),
      ]),
      subcommands: [
        querySub("callers", "Show who calls a function", "func-id"),
        querySub("calls", "Show what a function calls", "func-id"),
        querySub("dependents", "Show blast radius for a symbol", "id"),
        querySub("deps", "Show dependencies of a symbol", "id"),
        querySub(
          "implementations",
          "Show implementations of an interface",
          "interface-id"
        ),
        querySub("stats", "Show graph statistics"),
        querySub("symbol", "Find symbols matching name", "name"),
        querySub("usages", "Show all usages of a symbol", "id"),
      ],
    },
    {
      name: "review",
      description:
        "Review a changeset and print line-anchored inline comments + a verdict",
      args: optionalPath(),
      options: [
        valueOpt(
          "--audience",
          "Text-render audience (default: human)",
          "audience",
          {
            suggestions: ["human", "agent"],
          }
        ),
        valueOpt(
          ["-b", "--base"],
          "Base git ref to compare against (forces compare scope)",
          "ref"
        ),
        flag(
          "--confirm-public",
          "Confirm posting to a public / fork PR (world-readable comments)"
        ),
        fileOpt(
          ["-d", "--diff"],
          'Review a pasted unified diff from a file ("-" for stdin)',
          "file"
        ),
        {
          ...dryRun(
            "With --post, print the would-post payloads without posting"
          ),
          dependsOn: ["--post"],
        },
        format(["text", "json"], ["-f", "--format"]),
        flag(
          "--post",
          "Post the findings as inline comments on a PR (requires --pr)"
        ),
        {
          ...valueOpt(
            "--pr",
            "The PR / MR number to post comments on",
            "number"
          ),
          dependsOn: ["--post"],
        },
        dirOpt(
          "--repo",
          "Repository path the daemon must track (default: current directory)",
          "path"
        ),
        valueOpt(
          ["-s", "--scope"],
          "Changeset scope (default: unstaged)",
          "scope",
          {
            suggestions: ["unstaged", "staged", "all", "compare"],
          }
        ),
        flag(
          "--use-llm",
          "Fold in LLM-found findings (requires a configured LLM provider)"
        ),
      ],
    },
    {
      name: "taint",
      description:
        "Pattern-driven dataflow sweep from matching sources to sinks (taint_paths)",
      options: [
        wireFormat,
        ...daemonRepo,
        limit("Maximum findings to return (default: 20)"),
        maxDepth("Maximum BFS hops per pair (default: 8)"),
        minTier,
        valueOpt(
          "--sink",
          "Sink pattern (bare token, exact:Foo, path:dir/, kind:method)",
          "pattern"
        ),
        valueOpt(
          "--source",
          "Source pattern (bare token, exact:Foo, path:dir/, kind:method)",
          "pattern"
        ),
      ],
    },
    {
      name: "tools",
      description: "Discover and describe the daemon's MCP tool surface",
      options: persist(daemonRepo),
      subcommands: [
        {
          name: "describe",
          description: "Print one tool's full parameter schema",
          args: arg("name", "MCP tool name"),
        },
        {
          name: "list",
          description:
            "List every registered tool with its category, R/W class, and presets",
          options: [
            valueOpt(
              "--category",
              "Show only tools in this functional category",
              "category"
            ),
            textJson,
            flag(
              "--mutating",
              "Show only tools that write to the working tree / graph"
            ),
            valueOpt(
              "--preset",
              "Show only tools published by this builtin preset",
              "preset",
              { suggestions: ["compact", "core", "edit", "nav", "readonly"] }
            ),
          ],
        },
        {
          name: "receipt",
          description:
            "Print a context-budget receipt: the MCP tool surface the CLI path did NOT mount",
          options: [
            format(["yaml", "json"]),
            valueOpt(
              "--since",
              "Include CLI verbs run within this window when GORTEX_SESSION_ID is unset (default: 1h)",
              "duration"
            ),
          ],
        },
        {
          name: "search",
          description:
            "Search the tool catalog and print matching tool names + summaries",
          args: arg("query", "Search query"),
          options: [
            textJson,
            limit("Max number of tools to return (default: 10)"),
          ],
        },
      ],
    },
    {
      name: "wakeup",
      description:
        "Emit a ~500-token markdown codebase digest (for paste-into-chat use)",
      options: [
        valueOpt(
          "--max-tokens",
          "Approximate output token budget (default: 500)",
          "n"
        ),
        dirOpt(
          "--path",
          "Repository path to digest (the daemon must track it)",
          "path"
        ),
        valueOpt(
          "--top-communities",
          "Communities to include (default: 4)",
          "n"
        ),
        valueOpt(
          "--top-entry-points",
          "Entry points to include (default: 5)",
          "n"
        ),
        valueOpt("--top-hotspots", "Hotspots to include (default: 5)", "n"),
      ],
    },
    {
      name: "wiki",
      description: "Generate a markdown wiki of the indexed graph",
      args: optionalPath(),
      options: [
        flag(
          "--enhance",
          "Use the daemon's LLM provider to enrich narrative sections"
        ),
        flag("--force", "Suppress any 'already exists' diagnostics"),
        format(["markdown", "html"], ["-f", "--format"]),
        valueOpt(
          "--max-communities",
          "Max number of communities to document (default: 20)",
          "n"
        ),
        valueOpt(
          "--min-community",
          "Minimum community size to document (default: 3)",
          "n"
        ),
        flag("--no-contracts", "Skip contracts page"),
        flag("--no-docs", "Skip docs bundle (changelog/ownership/stale)"),
        flag("--no-processes", "Skip process pages"),
        dirOpt(["-o", "--output"], "Output directory (default: wiki)"),
        valueOpt("--project", "Project label (multi-repo mode hint)", "name"),
        valueOpt(
          "--repo",
          "Per-repo slug under wiki/ (default: basename of path)",
          "slug"
        ),
        flag(
          "--wikilinks",
          "Use [[wikilink]] style links (Obsidian-compatible)"
        ),
        valueOpt(
          "--workspace",
          "Restrict emitted nodes to this WorkspaceID",
          "id"
        ),
      ],
    },

    // Edit safely & verify
    {
      name: "edit",
      description:
        "Edit safely & verify: the Layer-2 mutation verbs over the daemon",
      options: persist([textJson, ...daemonRepo]),
      subcommands: [
        {
          name: "apply",
          description: "Edit a file by exact string replacement (edit_file)",
          args: arg("file", "File to edit", { template: "filepaths" }),
          options: [
            flag("--allow-parse-errors", "Bypass the pre-write parse gate"),
            dryRun("Report what would change without writing"),
            valueOpt(
              "--expected",
              "Refuse unless old_string matches exactly N locations (0 disables)",
              "n"
            ),
            valueOpt("--new", "Replacement text", "text"),
            valueOpt("--old", "Exact text to replace", "text"),
            flag(
              "--replace-all",
              "Replace every occurrence instead of requiring uniqueness"
            ),
          ],
        },
        {
          name: "batch",
          description: "Apply multiple edits atomically in dependency order",
          options: [
            compact("edit"),
            dryRun("Return the dependency-ordered plan without applying"),
            ...jsonInput("edits", "Edit operations array"),
          ],
        },
        {
          name: "context",
          description: "Show the editing context for a file before changing it",
          args: arg("file", "File to inspect", { template: "filepaths" }),
          options: [
            flag("--compress", "Compress function bodies to stubs"),
            valueOpt("--detail", "Detail level", "level", {
              suggestions: ["brief", "full"],
            }),
          ],
        },
        {
          name: "contract",
          description:
            "Run a change through the full change-contract pipeline (one verdict)",
          options: [
            flag(
              "--ack",
              "Record a risk-gate acknowledgement instead of emitting a verdict"
            ),
            valueOpt(
              "--base",
              "Base ref for a compare-scope diff (implies source=diff scope=compare)",
              "ref"
            ),
            valueOpt(
              "--end-line",
              "1-based end line for the single-file ranges form",
              "n"
            ),
            valueOpt("--lens", "Analysis lens (e.g. api)", "lens"),
            fileOpt(
              "--path",
              "Source=ranges single-file form: the file whose range to lower",
              "path"
            ),
            ...jsonInput(
              "ranges",
              "Ranges array of {file,start_line,end_line}"
            ),
            flag(
              "--risk-gate",
              "Require an impact-review ack for load-bearing symbols"
            ),
            valueOpt("--source", "Change source (default: auto)", "source", {
              suggestions: ["auto", "diff", "edit", "symbols", "ranges"],
            }),
            valueOpt(
              "--start-line",
              "1-based start line for the single-file ranges form",
              "n"
            ),
            valueOpt(
              "--symbols",
              "Source=symbols: comma-separated symbol IDs",
              "ids"
            ),
            ...jsonInput("workspace-edit", "LSP WorkspaceEdit"),
          ],
        },
        {
          name: "guards",
          description:
            "Evaluate team guard rules against a set of changed symbols",
          options: [compact("rule"), ids("Comma-separated changed symbol IDs")],
        },
        {
          name: "plan",
          description:
            "Dependency-ordered file/symbol edit plan for a set of symbols",
          options: [
            valueOpt("--depth", "Dependent traversal depth (default: 3)", "n"),
            ids("Comma-separated symbol IDs to change"),
          ],
        },
        {
          name: "preview",
          description:
            "Speculatively apply one WorkspaceEdit and report the impact (disk untouched)",
          options: [
            flag(
              "--inherit-overlay",
              "Apply on top of the caller's current overlay"
            ),
            flag("--no-diagnostics", "Skip the LSP diagnostics round-trip"),
            ...jsonInput("workspace-edit", "LSP WorkspaceEdit"),
          ],
        },
        {
          name: "rename",
          description:
            "Apply a coordinated cross-file rename (--dry-run to preview)",
          args: symbolArg,
          options: [
            dryRun("Preview the edits without writing them"),
            valueOpt("--to", "New name for the symbol", "name"),
          ],
        },
        {
          name: "safe-delete",
          description:
            "Delete a symbol with a graph-aware safety gate (dry run by default)",
          args: symbolArg,
          options: [
            flag("--apply", "Commit the delete (default is a dry run)"),
            valueOpt("--cascade", "Orphan propagation mode", "mode", {
              suggestions: ["off", "preview", "apply"],
            }),
            flag(
              "--cascade-into-tests",
              "Let test-only references be eligible for the cascade closure"
            ),
            flag("--force", "Bypass the referencing-edge safety check"),
            flag(
              "--propagate",
              "Patch surviving call sites instead of refusing"
            ),
          ],
        },
        {
          name: "simulate",
          description:
            "Apply an ordered chain of WorkspaceEdits to a shadow view and report per-step impact",
          options: [
            flag(
              "--inherit-overlay",
              "Start from the caller's current overlay"
            ),
            flag(
              "--keep",
              "Persist the final simulated state as an overlay session"
            ),
            flag(
              "--no-stop-on-error",
              "Evaluate the whole chain even after an error"
            ),
            ...jsonInput("steps", "WorkspaceEdits array"),
          ],
        },
        {
          name: "symbol",
          description: "Edit a symbol's source by ID (edit_symbol)",
          args: symbolArg,
          options: [
            dryRun("Validate and preview the diff without writing"),
            valueOpt("--new", "Replacement source fragment", "source"),
            valueOpt("--old", "Exact source fragment to replace", "source"),
          ],
        },
        {
          name: "tests",
          description:
            "Find the test files & functions that exercise changed symbols",
          options: [
            compact("test-file"),
            valueOpt("--depth", "Caller traversal depth (default: 3)", "n"),
            ids("Comma-separated changed symbol IDs"),
          ],
        },
        {
          name: "verify",
          description:
            "Verify proposed signature changes against callers & implementors",
          options: [
            repeatable(
              "--change",
              "A 'symbol_id=new_signature' change; builds the changes array",
              "id=signature"
            ),
            ...jsonInput("changes", "Raw changes array"),
            compact("violation"),
          ],
        },
      ],
    },

    // Session & durable memory
    {
      name: "memory",
      description:
        "Session & durable memory: the Layer-2 note / memory verbs over the daemon",
      options: persist([textJson, ...daemonRepo]),
      subcommands: [
        {
          name: "distill",
          description: "Fold a session's notes into a digest (distill_session)",
          options: [
            valueOpt(
              "--max-files",
              "Cap on the top-files list (default: 10)",
              "n"
            ),
            valueOpt(
              "--max-recent",
              "Number of recent note excerpts (default: 8)",
              "n"
            ),
            valueOpt(
              "--max-symbols",
              "Cap on the top-symbols list (default: 10)",
              "n"
            ),
            valueOpt(
              "--max-tags",
              "Cap on the top-tags list (default: 10)",
              "n"
            ),
            valueOpt("--session", "Session to distill", "session", {
              suggestions: ["all"],
            }),
          ],
        },
        {
          name: "note",
          description: "Save a per-session note (save_note)",
          options: [
            valueOpt(
              "--body",
              "Note text (auto-linked to mentioned symbols)",
              "text"
            ),
            fileOpt("--file", "Primary file the note attaches to", "path"),
            valueOpt("--id", "Existing note ID to update", "id"),
            valueOpt(
              "--links",
              "Comma-separated symbol IDs to attach explicitly",
              "ids"
            ),
            noAutolink,
            flag("--pin", "Pin the note"),
            valueOpt(
              "--symbol",
              "Primary symbol the note attaches to",
              "symbol-id"
            ),
            valueOpt(
              "--tags",
              "Comma-separated labels (e.g. decision,bug,follow-up)",
              "tags"
            ),
          ],
        },
        {
          name: "notes",
          description: "Query session notes (query_notes)",
          options: [
            ...memoryAnchors("notes"),
            valueOpt("--session", "Limit to a session", "session", {
              suggestions: ["all"],
            }),
          ],
        },
        {
          name: "recall",
          description: "Query the durable memory store (query_memories)",
          options: [
            ...memoryAnchors("memories"),
            valueOpt("--author", "Filter by author agent", "agent"),
            includeSuperseded,
            valueOpt("--kind", "Filter by kind", "kind", {
              suggestions: memoryKinds,
            }),
            valueOpt(
              "--min-importance",
              "Only memories with importance >= this (1..5)",
              "n",
              { suggestions: ["1", "2", "3", "4", "5"] }
            ),
            memoryScope(["workspace", "global", "both"]),
            valueOpt("--source", "Filter by source", "source", {
              suggestions: memorySources,
            }),
          ],
        },
        {
          name: "store",
          description: "Store a durable cross-session memory (store_memory)",
          options: [
            valueOpt(
              "--body",
              "Memory text (auto-linked to mentioned symbols)",
              "text"
            ),
            valueOpt(
              "--confidence",
              "0.0..1.0: how sure this still holds (default: 1)",
              "float"
            ),
            valueOpt(
              "--files",
              "Comma-separated primary file anchors",
              "paths"
            ),
            valueOpt("--id", "Existing memory ID to update", "id"),
            valueOpt(
              "--importance",
              "1..5 operator-assigned weight (default: 3)",
              "n",
              { suggestions: ["1", "2", "3", "4", "5"] }
            ),
            valueOpt("--kind", "Memory kind", "kind", {
              suggestions: memoryKinds,
            }),
            noAutolink,
            flag("--pin", "Pin the memory"),
            memoryScope(["workspace", "global"]),
            valueOpt("--source", "Memory source", "source", {
              suggestions: memorySources,
            }),
            valueOpt(
              "--supersedes",
              "Comma-separated memory IDs this replaces",
              "ids"
            ),
            valueOpt(
              "--symbols",
              "Comma-separated primary symbol anchors",
              "ids"
            ),
            valueOpt(
              "--tags",
              "Comma-separated labels (e.g. invariant,gotcha)",
              "tags"
            ),
            valueOpt(
              "--title",
              "Short caption used as the surfacing headline",
              "title"
            ),
          ],
        },
        {
          name: "surface",
          description:
            "Proactively surface memories for a task / working set (surface_memories)",
          options: [
            valueOpt("--files", "Comma-separated anchor files", "paths"),
            includeSuperseded,
            limit("Cap the surfaced set (default: 10)"),
            valueOpt("--min-score", "Drop hits below this score", "float"),
            memoryScope(["workspace", "global", "both"]),
            valueOpt("--symbols", "Comma-separated anchor symbols", "ids"),
            valueOpt("--task", "Natural-language task description", "task"),
          ],
        },
      ],
    },

    // Index & enrich
    {
      name: "db",
      description: "Live database connectors",
      subcommands: [
        {
          name: "schema",
          description:
            "Introspect a live database and emit its schema as CREATE TABLE DDL",
          options: [
            out("Write DDL to this file (default: stdout)"),
            valueOpt(
              "--postgres",
              "PostgreSQL DSN (e.g. postgres://user:pass@host:5432/dbname)",
              "dsn"
            ),
            valueOpt(
              "--schema",
              'Schema to introspect ("*" for all non-system schemas; default: public)',
              "schema"
            ),
          ],
        },
      ],
    },
    {
      name: "enrich",
      description:
        "Run one-shot enrichments (churn, blame, coverage, releases, cochange) via the running daemon",
      subcommands: [
        {
          name: "all",
          description:
            "Run every enrichment against the daemon's graph in one invocation",
          args: optionalPath(),
          options: [
            flag("--blame", "Run blame enrichment (default: on)"),
            flag("--churn", "Run churn enrichment (default: on)"),
            flag("--cochange", "Run co-change enrichment (default: on)"),
            fileOpt(
              "--coverage",
              "Path to a Go cover.out profile (skipped when empty)",
              "profile"
            ),
            flag("--releases", "Run releases enrichment (default: on)"),
          ],
        },
        {
          name: "blame",
          description: "Stamp meta.last_authored on every symbol via git blame",
          args: optionalPath(),
        },
        {
          name: "churn",
          description:
            "Pre-compute per-symbol git churn from a fixed branch (default: origin/main)",
          args: optionalPath(),
          options: [
            valueOpt(
              "--branch",
              "Branch / tag / SHA to compute churn against",
              "ref"
            ),
          ],
        },
        {
          name: "cochange",
          description:
            "Add co_change edges between files that git history shows change together",
          args: optionalPath(),
        },
        {
          name: "coverage",
          description:
            "Stamp meta.coverage_pct on every symbol from a Go cover profile",
          args: [
            arg("profile", "Go cover profile", { template: "filepaths" }),
            optionalPath(),
          ],
        },
        {
          name: "releases",
          description: "Stamp meta.added_in on every file from git tag history",
          args: optionalPath(),
          options: [
            valueOpt(
              "--branch",
              "Restrict to tags reachable from this branch (empty means every tag)",
              "ref"
            ),
          ],
        },
      ],
    },

    // Setup & configuration
    {
      name: "agents",
      description: "Inspect and validate Gortex agent integrations",
      subcommands: [
        {
          name: "render",
          description:
            "Render every adapter's generated artifacts (skill-render drift fence)",
          options: [
            flag(
              "--check",
              "Fail if any adapter renders nothing or drops its gortex registration"
            ),
            dirOpt(
              "--target",
              "Write each adapter's manifest to <target>/<adapter>.txt"
            ),
          ],
        },
      ],
    },
    {
      name: "cloud",
      description: "Manage Gortex Cloud connections (login, list, logout)",
      subcommands: [
        {
          name: "list",
          description:
            "Show every cloud workspace this machine is connected to",
        },
        {
          name: "login",
          description: "Connect this machine to a Gortex Cloud workspace",
          options: [
            valueOpt(
              "--endpoint",
              "Cloud control-plane base URL (default: https://mcp.gortex.dev/v1)",
              "url"
            ),
            {
              ...valueOpt(
                "--token",
                "API token (gtx_live_… or gtx_test_…) issued in the admin console",
                "token"
              ),
              isRequired: true,
            },
            {
              ...valueOpt(
                "--workspace",
                "Workspace slug to bind this token to",
                "slug"
              ),
              isRequired: true,
            },
          ],
        },
        {
          name: "logout",
          description: "Remove a cloud workspace from ~/.gortex/servers.toml",
          options: [
            {
              ...valueOpt(
                "--workspace",
                "Workspace slug to disconnect",
                "slug"
              ),
              isRequired: true,
            },
          ],
        },
      ],
    },
    {
      name: "config",
      description: "Manage Gortex configuration",
      subcommands: [
        {
          name: "exclude",
          description: "Manage the effective ignore list (indexing + watching)",
          subcommands: [
            {
              name: "add",
              description: "Append a pattern to the selected target",
              args: arg("path-or-pattern", "Directory or gitignore pattern", {
                template: "filepaths",
              }),
              options: [
                globalConfig("Write to ~/.gortex/config.yaml"),
                valueOpt(
                  "--repo",
                  "Write to the named repo entry in the global config",
                  "name"
                ),
              ],
            },
            {
              name: "list",
              description:
                "Show the effective ignore list with source annotations",
            },
            {
              name: "remove",
              description: "Remove a pattern from the selected target",
              args: arg("path-or-pattern", "Directory or gitignore pattern", {
                template: "filepaths",
              }),
              options: [
                globalConfig("Write to ~/.gortex/config.yaml"),
                valueOpt(
                  "--repo",
                  "Write to the named repo entry in the global config",
                  "name"
                ),
              ],
            },
          ],
        },
      ],
    },
    {
      name: "githook",
      description: "Manage local git hooks that regenerate gortex artefacts",
      subcommands: [
        {
          name: "install",
          description:
            "Install a git hook (post-commit, post-merge, or post-checkout)",
          args: hookArg(),
          options: [
            valueOpt(
              "--binary",
              "Gortex binary name, resolved from $PATH at runtime (default: gortex)",
              "name"
            ),
            valueOpt(
              "--churn-branch",
              "Branch / tag / SHA the churn enricher pins to",
              "ref"
            ),
            fileOpt(
              "--docs-out-path",
              "Output path for the docs bundle (default: CHANGELOG_AUTO.md)",
              "path"
            ),
            valueOpt(
              "--hook-timeout",
              "Seconds a hook-invoked gortex command may run (0 = unbounded; default: 30)",
              "seconds"
            ),
            dirOpt(
              "--mermaid-out-dir",
              "Output directory for mermaid diagrams (default: docs/architecture/)"
            ),
            flag("--regen-churn", "Include gortex enrich churn in the hook"),
            flag("--regen-docs", "Include gortex docs in the hook"),
            flag(
              "--regen-mermaid",
              "Include gortex export --format mermaid --scope all in the hook"
            ),
            flag(
              "--regen-releases",
              "Include gortex enrich releases in the hook"
            ),
            flag("--regen-wiki", "Include gortex wiki in the hook"),
            valueOpt(
              "--releases-branch",
              "Branch / tag / SHA the releases enricher restricts to",
              "ref"
            ),
            dirOpt(
              "--wiki-out-dir",
              "Output directory for the wiki (default: wiki)"
            ),
          ],
        },
        {
          name: "status",
          description:
            "Report whether the named hook is gortex-managed (default: post-commit)",
          args: hookArg(true),
        },
        {
          name: "uninstall",
          description: "Remove the gortex-managed block from a git hook",
          args: hookArg(),
        },
      ],
    },
    {
      name: "init",
      description:
        "Wire Gortex into the current repository for every detected AI coding assistant",
      args: optionalPath(),
      options: [
        ...agentSelection,
        flag(
          "--analyze",
          "Index the repo to generate a richer CLAUDE.md with codebase overview"
        ),
        dryRun("Plan writes without modifying disk"),
        flag(
          "--dry-run-intake",
          "Emit a privacy-safe corpus intake manifest and exit"
        ),
        flag(
          "--force",
          "Overwrite keys preserved during a merge; bypass the root/home safety check"
        ),
        hookMode(denyEnrich),
        {
          ...flag("--hooks", "Install supported agent hooks (default: true)"),
          exclusiveOn: ["--no-hooks"],
        },
        flag(
          "--hooks-only",
          "Only install/update supported agent hooks, skip everything else"
        ),
        flag(["-i", "--interactive"], "Force the full-screen wizard"),
        json("Emit a structured JSON report on stdout"),
        {
          ...flag("--no-hooks", "Skip installing supported agent hooks"),
          exclusiveOn: ["--hooks"],
        },
        {
          ...flag("--no-skills", "Skip community-skill generation"),
          exclusiveOn: ["--skills"],
        },
        {
          ...flag(
            "--skills",
            "Generate per-community routing + SKILL.md files (default: true)"
          ),
          exclusiveOn: ["--no-skills"],
        },
        valueOpt(
          "--skills-max",
          "Maximum number of skills to generate (default: 20)",
          "n"
        ),
        valueOpt(
          "--skills-min-size",
          "Minimum community size to generate a skill (default: 3)",
          "n"
        ),
        yes("Skip the interactive wizard (implied when stdin is not a TTY)"),
      ],
    },
    {
      name: "install",
      description:
        "Install machine-wide Gortex integration for every detected AI assistant",
      options: [
        ...agentSelection,
        ...claudeConfigDir(
          "Claude Code config root to write into (default: $CLAUDE_CONFIG_DIR or ~/.claude)"
        ),
        {
          ...flag(
            "--claude-md",
            "Merge Gortex rule block into ~/.claude/CLAUDE.md (default: true)"
          ),
          exclusiveOn: ["--no-claude-md"],
        },
        dryRun("Plan writes without modifying disk"),
        flag(
          "--force",
          "Overwrite keys we would otherwise preserve during a merge"
        ),
        hookMode([
          ...denyEnrich,
          {
            name: "consult-unlock",
            description:
              "Deny fallback reads until the graph is queried once this session",
          },
          {
            name: "nudge",
            description:
              "Soft-deny once per burst of non-symbolic calls, then let the next proceed",
          },
        ]),
        {
          ...flag(
            "--hooks",
            "Install user-level hooks for supported agents (default: true)"
          ),
          exclusiveOn: ["--no-hooks"],
        },
        flag(["-i", "--interactive"], "Force the full-screen install wizard"),
        json("Emit a structured JSON report on stdout"),
        {
          ...flag("--no-claude-md", "Skip the ~/.claude/CLAUDE.md rule block"),
          exclusiveOn: ["--claude-md"],
        },
        {
          ...flag("--no-hooks", "Skip user-level hooks for supported agents"),
          exclusiveOn: ["--hooks"],
        },
        {
          ...flag(
            "--no-telemetry",
            "Explicitly opt out of anonymous usage telemetry"
          ),
          exclusiveOn: ["--telemetry"],
        },
        valueOpt(
          "--print-config",
          "Print the config a single agent would install (JSON, zero writes) and exit",
          "agent"
        ),
        flag("--start", "Start the daemon immediately after setup (detached)"),
        {
          ...flag(
            "--telemetry",
            "Opt in to anonymous usage telemetry (off by default)"
          ),
          exclusiveOn: ["--no-telemetry"],
        },
        flag("--track", "Track a repository with the daemon after setup"),
        {
          ...dirOpt(
            "--track-path",
            "Repository to track when --track is set (default: current directory)",
            "path"
          ),
          dependsOn: ["--track"],
        },
        yes("Skip any interactive prompts (implied when stdin is not a TTY)"),
      ],
    },
    {
      name: "plugin",
      description: "Manage Gortex marketplace plugin bundles",
      subcommands: [
        {
          name: "emit",
          description: "Emit a plugin bundle into a target directory",
          options: [
            {
              ...dirOpt("--target", "Target directory to emit the bundle into"),
              isRequired: true,
            },
            valueOpt(
              "--variant",
              "Marketplace layout variant (default: anthropic)",
              "variant",
              { suggestions: ["anthropic"] }
            ),
            valueOpt(
              "--version",
              "Gortex SemVer to bake into plugin.json (default: running binary's version)",
              "version"
            ),
          ],
        },
      ],
    },
    {
      name: "provider",
      description: "Manage custom OpenAI-compatible LLM providers",
      subcommands: [
        {
          name: "add",
          description:
            "Register (or replace) a custom OpenAI-compatible provider",
          args: arg("name", "Provider name"),
          options: [
            valueOpt(
              "--api-key-env",
              "Env var holding the bearer key (omit for keyless local endpoints)",
              "var"
            ),
            {
              ...valueOpt(
                "--base-url",
                "OpenAI-compatible API base, incl. version segment",
                "url"
              ),
              isRequired: true,
            },
            repeatable(
              "--header",
              "Extra request header as key=value",
              "key=value"
            ),
            valueOpt(
              "--max-tokens-field",
              "Override the output-token body key (default: max_completion_tokens)",
              "field"
            ),
            {
              ...valueOpt("--model", "Default model identifier", "model"),
              isRequired: true,
            },
            valueOpt(
              "--preset",
              "Start from a gateway preset's values; other flags override",
              "preset",
              { suggestions: providerPresets }
            ),
            valueOpt(
              "--price-input",
              "Informational USD per 1M input tokens",
              "usd"
            ),
            valueOpt(
              "--price-output",
              "Informational USD per 1M output tokens",
              "usd"
            ),
            valueOpt(
              "--prompt-profile",
              "Search-assist prompt tier (default: small)",
              "profile",
              { suggestions: ["small", "frontier"] }
            ),
            valueOpt(
              "--reasoning-effort",
              "Value sent as reasoning_effort",
              "effort",
              { suggestions: ["low", "medium", "high"] }
            ),
            valueOpt(
              "--schema-mode",
              "Structured-output mode (default: json_schema)",
              "mode",
              { suggestions: ["json_schema", "json_object", "prompt"] }
            ),
            valueOpt(
              "--temperature",
              "Temperature to send (only sent when set)",
              "float"
            ),
          ],
        },
        { name: "list", description: "List registered custom providers" },
        {
          name: ["remove", "rm", "delete"],
          description: "Remove a custom provider",
          args: arg("name", "Provider name"),
        },
        {
          name: "show",
          description: "Show one custom provider's full definition",
          args: arg("name", "Provider name"),
        },
      ],
    },
    {
      name: ["uninstall", "clean"],
      description:
        "Uninstall Gortex from this repository (remove per-repo config + generated files)",
      options: [
        ...claudeConfigDir(
          "Claude Code config root to clean (implies --global)"
        ),
        globalConfig(
          "Also remove the machine-level footprint of every configured host"
        ),
        flag(
          "--purge",
          "Also stop the daemon, remove its service unit, and delete ~/.gortex"
        ),
        yes("Skip the confirmation prompt (required when stdin is not a TTY)"),
      ],
    },

    // Additional commands
    {
      name: "affected",
      description: "List the test files affected by a set of changed files",
      args: {
        name: "files",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        index("Repository path the daemon tracks (default: current directory)"),
        json("Emit the affected test files as JSON"),
        flag(
          ["-q", "--quiet"],
          "Print nothing; communicate only via the exit code"
        ),
        flag("--stdin", "Read changed file paths from stdin"),
      ],
    },
    {
      name: "bench",
      description:
        "Run benchmark suite (recall + tokens + embedders + swebench) with USD-per-model savings",
      options: persist([
        markdownJson,
        outDir("Directory for per-run artifacts (default: stdout only)"),
      ]),
      subcommands: [
        {
          name: "all",
          description:
            "Run the three cheap benches (recall + tokens + embedders) and write a consolidated artifact",
          options: [
            valueOpt(
              "--responses-per-day",
              "Responses/day used to scale the USD-per-model card (default: 1000)",
              "n"
            ),
          ],
        },
        {
          name: "daemon-latency",
          description:
            "Per-MCP-tool dispatch latency (p50/p95/p99) against an in-process server",
          options: [
            valueOpt("--iter", "Iterations per tool (default: 200)", "n"),
            dirOpt(
              "--repo",
              "Corpus to index for the bench (default: .)",
              "path"
            ),
            valueOpt(
              "--tools",
              "Comma-separated subset (default: all known tools)",
              "tools"
            ),
          ],
        },
        {
          name: "embedders",
          description:
            "Quality vs latency across embedder choices (wraps gortex eval embedders)",
        },
        {
          name: "perf",
          description:
            "Reference-repo perf benchmark (cold-index + search p95 + impact p95/p99 + incremental + DB size)",
          options: [
            valueOpt(
              "--budget-impact-p95-ms",
              "Fail when impact p95 exceeds this (0 disables; default: 1)",
              "ms"
            ),
            valueOpt(
              "--budget-search-p95-ms",
              "Fail when search p95 exceeds this (0 disables; default: 50)",
              "ms"
            ),
            flag(
              "--include-linux",
              "Include the linux kernel preset (multi-GB clone)"
            ),
            dirOpt("--perf-cache-dir", "Override perf-bench clone cache"),
            fileOpt(
              "--queries",
              "JSON query set (default: bench/perf/queries.json)"
            ),
            valueOpt(
              "--repos",
              "Comma-separated repo set: preset slug, owner/repo, https URL, or local:/path",
              "repos",
              { suggestions: ["gin", "nestjs", "react", "linux"] }
            ),
            flag("--strict", "Exit 1 when any repo trips a budget gate"),
          ],
        },
        {
          name: "recall",
          description: "Recall@k + MRR per ranker (wraps gortex eval recall)",
          options: [
            fileOpt(
              "--fixture",
              "Fixture YAML path (default: bench/fixtures/retrieval.yaml)"
            ),
            index("Repository path to index (default: .)"),
            valueOpt(
              "--rankers",
              "Comma-separated subset of rankers (default: all)",
              "rankers"
            ),
          ],
        },
        {
          name: "swebench",
          description:
            "SWE-bench harness (skips gracefully when data isn't local)",
        },
        {
          name: "tokens",
          description:
            "GCX1 vs JSON wire-format scorecard + USD-per-model card",
          options: [
            dirOpt(
              "--cases",
              "Directory of fixture YAML files (default: bench/wire-format/cases)"
            ),
            valueOpt(
              "--responses-per-day",
              "Responses/day used to scale the USD-per-model card (default: 1000)",
              "n"
            ),
            valueOpt("--tokenizer", "Tokenizer (default: both)", "tokenizer", {
              suggestions: ["cl100k", "opus47", "both"],
            }),
          ],
        },
        {
          name: "tokens-efficiency",
          description:
            "Token efficiency vs ripgrep+read (3-pipeline comparison + recall@k by token budget)",
          options: [
            valueOpt(
              "--budget-ratio",
              "Fail when gortex median tokens > ratio × ripgrep+full-read median (default: 0.5)",
              "ratio"
            ),
            fileOpt(
              "--groundtruth",
              "JSON per-query expected file paths (default: bench/token-efficiency/groundtruth.json)"
            ),
            fileOpt(
              "--queries",
              "JSON query set (default: bench/token-efficiency/queries.json)"
            ),
            dirOpt("--repo", "Indexed corpus path (default: .)", "path"),
            flag(
              "--skip-ripgrep",
              "Skip ripgrep pipelines (gortex-only output)"
            ),
            flag("--strict", "Exit 1 when budget gate trips"),
            valueOpt(
              "--top-k",
              "Gortex pipeline candidate count (default: 5)",
              "n"
            ),
          ],
        },
      ],
    },
    {
      name: "completion",
      description: "Generate the autocompletion script for the specified shell",
      subcommands: ["bash", "fish", "powershell", "zsh"].map(completionShell),
    },
    {
      name: "doctor",
      description:
        "Diagnose the Gortex install: config, hook activity, agent adoption, savings",
      options: [
        flag(
          "--all",
          "List planned files for adapters that are not installed too"
        ),
        valueOpt(
          "--days",
          "Look-back window for hook activity, adoption, and savings (default: 7)",
          "n"
        ),
        json("Emit a structured JSON report on stdout"),
        flag(
          "--redact",
          "Rewrite repo and home paths and hash branch names for sharing"
        ),
      ],
    },
    {
      name: "eval",
      description: "Retrieval-quality and token-savings benchmarks",
      subcommands: [
        {
          name: "baselines",
          description:
            "Per-baseline NDCG@10 + latency across retrieval adapters (ripgrep, probe, colgrep, grepai, coderankembed, semble)",
          options: [
            valueOpt(
              "--against",
              "Comma-separated adapter names (default: all)",
              "adapters",
              {
                suggestions: [
                  "ripgrep",
                  "probe",
                  "colgrep",
                  "grepai",
                  "coderankembed",
                  "semble",
                ],
              }
            ),
            markdownJson,
            fileOpt(
              "--groundtruth",
              "JSON per-query expected file paths (default: bench/baselines/groundtruth.json)"
            ),
            fileOpt("--json", "Companion JSON metrics output", "path"),
            out("Primary output path (default: stdout)"),
            fileOpt(
              "--queries",
              "JSON query set (default: bench/baselines/queries.json)"
            ),
            dirOpt("--repo", "Indexed corpus path (default: .)", "path"),
            flag(
              "--smoke",
              "Skip runs; only probe Available() for each adapter"
            ),
            valueOpt("--top-k", "Top-K per query (default: 10)", "n"),
          ],
        },
        {
          name: "embedders",
          description:
            "Quality vs speed benchmark across ONNX variants of MiniLM-L6-v2",
          options: [
            fileOpt(
              "--fixture",
              "Fixture YAML path (default: bench/fixtures/retrieval.yaml)"
            ),
            markdownJson,
            index("Repo to index for the quality pass (default: .)"),
            out("Output file (default: stdout)"),
            valueOpt(
              "--probe-queries",
              "Number of query embeddings used for the latency probe (default: 64)",
              "n"
            ),
            flag(
              "--skip-quality",
              "Skip the re-index + fixture pass (size + latency only)"
            ),
            valueOpt(
              "--variants",
              "Comma-separated variant names (default: fp32 + arch-matched quantized)",
              "variants",
              {
                suggestions: [
                  "fp32",
                  "o2",
                  "o3",
                  "o4",
                  "qint8_arm64",
                  "qint8_avx512",
                  "quint8_avx2",
                ],
              }
            ),
          ],
          subcommands: [
            {
              name: "list",
              description:
                "List registered embedder model specs (next-gen + MiniLM variants) with availability",
            },
          ],
        },
        {
          name: "pack",
          description:
            "Precision@K / Recall@K / MRR over context-packing strategies",
          options: [
            flag(
              "--ablate",
              "Also run with RWR/PPR centrality disabled, to measure its contribution"
            ),
            valueOpt(
              "--comprehension-model",
              "LLM model for the format-comprehension probe (requires ANTHROPIC_API_KEY)",
              "model"
            ),
            valueOpt(
              "--fetch-limit",
              "Candidates gathered before packing (default: 50)",
              "n"
            ),
            fileOpt(
              "--fixture",
              "Fixture YAML path (default: bench/fixtures/retrieval.yaml)"
            ),
            markdownJson,
            index(
              "Repository path to index before running queries (default: .)"
            ),
            valueOpt("--k", "Precision/recall cutoff K (default: 10)", "n"),
            out("Output file (default: stdout)"),
            valueOpt(
              "--strategies",
              "Comma-separated strategies (default: all)",
              "strategies",
              { suggestions: ["top-k", "density", "file-grouped"] }
            ),
            valueOpt(
              "--token-budget",
              "Pack token budget (default: 8000)",
              "n"
            ),
          ],
        },
        {
          name: "parity",
          description:
            "Measure per-language cross-file coverage on benchmark repos and check it against the committed baseline",
          options: [
            dirOpt(
              "--cache-dir",
              "Where benchmark repos are cloned/cached (default: OS temp dir)"
            ),
            valueOpt(
              "--epsilon",
              "Tolerance below baseline before a language counts as a regression (default: 0.005)",
              "float"
            ),
            valueOpt(
              "--lang",
              "Only run the benchmark repo for this language",
              "lang"
            ),
            flag(
              "--update",
              "Print measured coverage as a baseline JSON document instead of asserting"
            ),
          ],
        },
        {
          name: "quality",
          description:
            "Measurement infrastructure: drift detection, confidence tracking, query-log replay, weight tuning",
          options: persist([markdownJson]),
          subcommands: [
            {
              name: "confidence",
              description:
                "Summarize the per-query confidence log (top-1/top-2 ratio, std-dev, low-confidence count)",
              options: [
                fileOpt(
                  "--log",
                  "Path to the JSONL confidence log (default: ~/.gortex/cache/confidence.jsonl)",
                  "path"
                ),
                valueOpt(
                  "--since",
                  "Summarize records newer than this (0 = all-time; default: 168h)",
                  "duration"
                ),
              ],
            },
            {
              name: "drift",
              description:
                "Report whether the active embedder has changed since the last fingerprint",
              options: [
                fileOpt(
                  "--fingerprint",
                  "Path to the embedder fingerprint persistence file",
                  "path"
                ),
              ],
            },
            {
              name: "replay",
              description:
                "Replay a query log against two ranker configurations (writes a placeholder when no log/runner is wired)",
            },
            {
              name: "tune",
              description:
                "Propose per-signal rerank weight adjustments from the feedback log (suggestion only; operator decides)",
            },
          ],
        },
        {
          name: "recall",
          description:
            "Recall@1/5/20 + latency + tokens-returned per ranker against a fixture",
          options: [
            valueOpt(
              "--embedder",
              "Embedder to use when --embeddings is set (default: auto)",
              "embedder",
              { suggestions: ["auto", "hugot", "static"] }
            ),
            ...embeddings,
            fileOpt(
              "--fixture",
              "Fixture YAML path (default: bench/fixtures/retrieval.yaml)"
            ),
            markdownJson,
            index(
              "Repository path to index before running queries (default: .)"
            ),
            valueOpt(
              "--judge",
              "LLM judge model that rescues plausible misses (requires ANTHROPIC_API_KEY)",
              "model"
            ),
            out("Output file (default: stdout)"),
            valueOpt(
              "--rankers",
              "Comma-separated subset of rankers to run (default: all)",
              "rankers",
              { suggestions: ["bm25", "semantic", "rrf", "winnow", "ripgrep"] }
            ),
            flag("--skip-ripgrep", "Skip the rg baseline row"),
            flag("--verbose", "Print per-case miss diagnostics to stderr"),
          ],
        },
        {
          name: "stdbench",
          description:
            "Run a standardized retrieval benchmark (CoIR / SWE-ContextBench / ContextBench)",
          options: [
            valueOpt("--bench", "Benchmark", "bench", {
              suggestions: ["coir", "swe-contextbench", "contextbench"],
            }),
            fileOpt(
              "--dataset",
              "Dataset path: a BEIR directory for coir, a .jsonl file for the others",
              "path"
            ),
            markdownJson,
            out("Output file (default: stdout)"),
          ],
        },
        {
          name: "swebench",
          description: "Run the SWE-bench harness (eval/run_eval.py)",
          args: {
            name: "args",
            description: "Arguments forwarded to run_eval.py",
            isOptional: true,
            isVariadic: true,
          },
          options: [
            valueOpt(
              "--python",
              "Python interpreter (default: $PYTHON or python3)",
              "python"
            ),
            fileOpt(
              "--script",
              "Path to the Python harness (default: eval/run_eval.py)",
              "path"
            ),
          ],
        },
        {
          name: "tokens",
          description:
            "GCX1 wire-format token savings vs JSON (bench/wire-format)",
          options: [
            fileOpt(
              "--binary",
              "Prebuilt bench/wire-format binary (default: go run ./bench/wire-format)",
              "path"
            ),
            dirOpt(
              "--cases",
              "Directory of fixture YAML files (default: bench/wire-format/cases)"
            ),
            fileOpt("--json", "Optional raw metrics JSON output path", "path"),
            out("Scorecard markdown output path (default: stdout)"),
          ],
        },
      ],
    },
    {
      name: "eval-server",
      description: "Start the eval HTTP server for benchmarking",
      options: [
        authToken(
          "Bearer token required for every request (prefer $GORTEX_EVAL_TOKEN)"
        ),
        valueOpt(
          "--bind",
          "Bind address; a non-loopback bind requires --auth-token (default: 127.0.0.1)",
          "addr"
        ),
        httpAllowedHost,
        index("Repository path to index on startup"),
        valueOpt("--port", "HTTP port to listen on (default: 4747)", "port"),
      ],
    },
    {
      name: "explore",
      description:
        "Assemble the relevant working set for a task (shell smart_context)",
      args: { name: "task", isVariadic: true },
      options: [
        valueOpt(
          ["-e", "--entry-point"],
          "Symbol ID or file path to start from",
          "id"
        ),
        valueOpt(
          ["-f", "--format"],
          "Output format (default: tool default)",
          "format",
          { suggestions: ["json", "gcx", "toon"] }
        ),
        index("Repository path the daemon tracks (default: current directory)"),
        valueOpt(
          ["-n", "--max-symbols"],
          "Max symbols to include source for (default: 5)",
          "n"
        ),
      ],
    },
    {
      name: "files",
      description:
        "List the indexed files in the repo, filtered and formatted for the shell",
      options: [
        valueOpt(
          "--filter",
          "Only files whose path contains this substring",
          "text"
        ),
        format(["tree", "flat", "grouped"]),
        index("Repository path the daemon tracks (default: current directory)"),
        valueOpt(
          "--pattern",
          "Only files matching this path glob (e.g. 'internal/**/*.go')",
          "glob"
        ),
      ],
    },
    {
      name: "gain",
      description:
        "Show typical per-call USD savings (from latest bench) + optional history",
      options: [
        fileOpt(
          "--bench-result",
          "Specific bench tokens JSON to use; skips auto-discovery",
          "path"
        ),
        dirOpt(
          "--cache-dir",
          "Override the ledger directory (its sidecar.sqlite)"
        ),
        json("Emit machine-readable JSON"),
        valueOpt("--model", "Headline a specific model in the output", "model"),
        flag("--no-history", "Skip the cumulative-history section"),
        valueOpt(
          "--responses-per-day",
          "Responses/day used to scale the USD-per-model card (default: 1000)",
          "n"
        ),
        valueOpt(
          "--since",
          "History window for the cumulative-savings section (default: 168h)",
          "duration"
        ),
      ],
    },
    {
      name: "guide",
      description:
        "Print the Gortex reference guide (providers, capabilities, tokens, analyze, search_ast, resources, workflow)",
      args: {
        name: "topic",
        isOptional: true,
        suggestions: [
          "providers",
          "capabilities",
          "tokens",
          "analyze",
          "search_ast",
          "resources",
          "workflow",
        ],
      },
    },
    {
      name: "instructions",
      description: "Manage instruction profiles (guidance depth per machine)",
      subcommands: [
        {
          name: "list",
          description: "List profiles and show which one is active",
        },
        {
          name: "regen",
          description:
            "Regenerate the profile files from this binary (keeps the active selection)",
        },
        {
          name: "show",
          description: "Print one profile's instructions body",
          args: { name: "profile", suggestions: profiles },
        },
        {
          name: "switch",
          description: "Make a profile active (takes effect for new sessions)",
          args: { name: "profile", suggestions: profiles },
        },
      ],
    },
    {
      name: "node",
      description: "Print one symbol's source (or its callers) by graph ID",
      args: symbolArg,
      options: [
        flag("--callers", "Print the symbol's callers instead of its source"),
        valueOpt(
          "--context",
          "Extra source lines above/below the symbol (default: 3)",
          "n"
        ),
        valueOpt(
          ["-f", "--format"],
          "Output format (default: tool default)",
          "format",
          { suggestions: ["json", "gcx", "toon"] }
        ),
        index("Repository path the daemon tracks (default: current directory)"),
      ],
    },
    {
      name: "savings",
      description:
        "Show token-savings dashboard (Today / Last 7 days / All time) + cost avoided",
      options: [
        valueOpt(
          "--bar-width",
          "Number of cells in each bar (default: 16)",
          "n"
        ),
        dirOpt(
          "--cache-dir",
          "Override the ledger directory (its sidecar.sqlite)"
        ),
        json("Emit machine-readable JSON instead of the dashboard"),
        valueOpt(
          "--model",
          "Highlight one model in USD output (default: show all)",
          "model"
        ),
        flag("--reset", "Wipe cumulative totals + event history and exit"),
        flag("--utc", "Bucket Today by UTC calendar (default: local time)"),
        flag(["-v", "--verbose"], "Include per-tool breakdown for each bucket"),
      ],
    },
    {
      name: "telemetry",
      description:
        "Show or change anonymous usage telemetry (on / off / status)",
      subcommands: [
        {
          name: "off",
          description:
            "Disable anonymous usage telemetry and delete any buffered data",
        },
        { name: "on", description: "Enable anonymous usage telemetry" },
        {
          name: "status",
          description:
            "Show whether telemetry is enabled, why, and what is collected",
        },
      ],
    },
    {
      name: "trace",
      description: "Trace the shortest call path between two symbols",
      args: [
        { ...symbolArg, name: "from-id" },
        { ...symbolArg, name: "to-id" },
      ],
      options: [
        valueOpt("--depth", "Maximum combined search depth (default: 24)", "n"),
        textJson,
        flag(
          "--include-references",
          "Traverse method-value wiring edges (default: true)"
        ),
        index(),
        valueOpt(
          "--k",
          "Number of distinct shortest paths to return (default: 1)",
          "n"
        ),
        valueOpt(
          "--max-frontier",
          "Cap on frontier nodes in the gap report (default: 25)",
          "n"
        ),
        minTier,
      ],
    },
    {
      name: ["upgrade", "update"],
      description:
        "Update gortex to the latest release using the method it was installed with",
      args: arg("version", "Release to pin (default: latest)", {
        isOptional: true,
      }),
      options: [
        flag("--no-migrate", "Skip refreshing agent config after the upgrade"),
        flag(
          "--run",
          "Execute the detected upgrade command instead of printing it"
        ),
      ],
    },
    {
      name: "version",
      description:
        "Print version information (SemVer + commit + build metadata)",
      options: [flag("--short", "Print just the canonical SemVer string")],
      subcommands: [
        {
          name: "bump",
          description:
            "Bump the version in cmd/gortex/main.go and print the tag-release command",
          args: { name: "part", suggestions: ["major", "minor", "patch"] },
          options: [
            valueOpt(
              "--pre",
              "Attach a prerelease identifier (e.g. rc.1, alpha.2)",
              "id"
            ),
          ],
        },
      ],
    },
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help for gortex",
      isPersistent: true,
    },
    ...persist([
      fileOpt("--config", "Config file (default: .gortex.yaml)"),
      valueOpt(
        "--loading-wait",
        "How long a graph query waits for a repository still loading (0 fails fast with exit 75)",
        "duration"
      ),
      valueOpt("--log-level", "Log level (default: info)", "level", {
        suggestions: ["debug", "info", "warn", "error"],
      }),
      flag("--no-progress", "Disable animated progress output"),
      flag(
        "--require-fresh",
        "Wait for graph freshness; exit 4 if the requested tier remains pending or failed"
      ),
    ]),
  ],
};

export default completionSpec;
