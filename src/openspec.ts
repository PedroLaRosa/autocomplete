// OpenSpec v2.3.0 (npm "latest" of @fission-ai/openspec, 2026-12-04). Source: `--help` on every
// subcommand of `npx @fission-ai/openspec@2.3.0`, plus dist/cli/index.js, dist/core/completions/command-registry.js,
// dist/core/config-schema.js, dist/core/openers.js and dist/core/lifecycle.js for hidden commands, enums,
// config keys and lifecycle hook names.
// Not listed: hidden options that only exist to reject input (--store-path, `new change` --initiative/--areas,
// `workset` --json, `workset open` --json).

// Built-in resolver behind openspec's own shell completions: prints `<id>\t<kind>` per line.
const complete = (type: string): Fig.Generator => ({
  script: ["openspec", "__complete", type],
  postProcess: (output) =>
    output
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [name, description] = line.split("\t");
        return { name, description };
      }),
});

const changes = complete("changes");
const specs = complete("specs");
const schemas = complete("schemas");

const jsonList =
  (key: string, field: string): Fig.Generator["postProcess"] =>
  (output) => {
    try {
      return JSON.parse(output)[key].map((item) => ({ name: item[field] }));
    } catch (error) {
      return [];
    }
  };

// Unlike `__complete`, these commands send a telemetry event and wait for its
// flush on every run, so opt out for completion lookups.
const quiet = (...args: string[]): Fig.ExecuteCommandInput => ({
  command: "openspec",
  args,
  env: { OPENSPEC_TELEMETRY: "0" },
});

const stores: Fig.Generator = {
  script: quiet("store", "list", "--json"),
  postProcess: jsonList("stores", "id"),
};

const worksets: Fig.Generator = {
  script: quiet("workset", "list", "--json"),
  postProcess: jsonList("worksets", "name"),
};

// Built-in hooks (LIFECYCLE_HOOKS) that OpenSpec's own skills invoke
const lifecycleHooks: Fig.Suggestion[] = ["create", "apply", "archive"].flatMap(
  (operation) => [
    {
      name: `change.${operation}.before`,
      description: `Before the ${operation} operation changes any files`,
    },
    {
      name: `change.${operation}.completed`,
      description: `After the ${operation} operation finishes`,
    },
  ]
);

// Custom hooks (custom.<name>) configured under `lifecycle:` in openspec/config.yaml
const customHooks: Fig.Generator = {
  script: quiet("lifecycle", "actions", "--json"),
  postProcess: (output) => {
    try {
      return JSON.parse(output)
        .hooks.map((item) => item.hook)
        .filter((hook: string) => hook.startsWith("custom."))
        .map((name: string) => ({ name }));
    } catch (error) {
      return [];
    }
  },
};

// Suggest each item of a comma-separated list
const commaList = (names: string[]): Fig.Generator => ({
  trigger: ",",
  getQueryTerm: ",",
  custom: async () => names.map((name) => ({ name })),
});

// ponytail: static list from `openspec init --help` in v2.3.0
const toolIds = [
  "all",
  "none",
  ...[
    "amp",
    "antigravity",
    "atomcode",
    "auggie",
    "bob",
    "claude",
    "cline",
    "command-code",
    "codeartsagent",
    "codex",
    "dsh",
    "devin",
    "forgecode",
    "codebuddy",
    "codestudio",
    "continue",
    "costrict",
    "crush",
    "cursor",
    "easycode",
    "factory",
    "gemini",
    "github-copilot",
    "gigacode",
    "grok",
    "gsd",
    "hermes",
    "iflow",
    "junie",
    "kilocode",
    "kimi",
    "kiro",
    "lingma",
    "minimax-code",
    "vibe",
    "oh-my-pi",
    "opencode",
    "pi",
    "codeassistant",
    "qoder",
    "qwen",
    "rovodev",
    "roocode",
    "trae",
    "veai",
    "warp",
    "zed",
    "zcode",
    "agents",
    "aider-desk",
    "antigravity-cli",
    "astrbot",
    "autohand-code",
    "openclaw",
    "codemaker",
    "cortex",
    "deepagents",
    "dexto",
    "eve",
    "firebender",
    "fx",
    "goose",
    "inference-sh",
    "jazz",
    "kimchi",
    "kode",
    "loaf",
    "mcpjam",
    "moxby",
    "mux",
    "openhands",
    "ona",
    "posit-assistant",
    "qoder-cn",
    "replit",
    "reasonix",
    "sarvam-code",
    "tabnine-cli",
    "terramind",
    "tinycloud",
    "trae-cn",
    "zencoder",
    "zenflow",
    "neovate",
    "pochi",
    "promptscript",
    "adal",
  ].sort(),
];

// Built-in openers; users can define more in their config
const openerIds: Fig.Suggestion[] = [
  { name: "code", description: "VS Code" },
  { name: "cursor", description: "Cursor" },
  { name: "claude", description: "Claude Code" },
  { name: "codex", description: "Codex" },
];

const shells = ["zsh", "bash", "fish", "powershell"];

const json: Fig.Option = { name: "--json", description: "Output as JSON" };

const noInteractive: Fig.Option = {
  name: "--no-interactive",
  description: "Disable interactive prompts",
};

const strict: Fig.Option = {
  name: "--strict",
  description: "Enable strict validation mode",
};

const force = (description: string): Fig.Option => ({
  name: "--force",
  description,
});

const store: Fig.Option = {
  name: "--store",
  description:
    "Store id to use as the OpenSpec root (a standalone OpenSpec repo you've registered)",
  args: { name: "id", generators: stores },
};

const changeOpt = (description: string): Fig.Option => ({
  name: "--change",
  description,
  args: { name: "id", generators: changes },
});

const schemaOpt = (description: string): Fig.Option => ({
  name: "--schema",
  description,
  args: { name: "name", generators: schemas },
});

const typeOpt: Fig.Option = {
  name: "--type",
  description: "Specify item type when ambiguous",
  args: { name: "type", suggestions: ["change", "spec"] },
};

const changeDisplay: Fig.Option[] = [
  { name: "--deltas-only", description: "Show only deltas (JSON only)" },
  {
    name: "--requirements-only",
    description: "Alias for --deltas-only",
    deprecated: { description: "Use --deltas-only" },
  },
  { name: "--diff", description: "Show per-requirement diffs for delta specs" },
];

const specDisplay: Fig.Option[] = [
  {
    name: "--requirements",
    description: "JSON only: show only requirements (exclude scenarios)",
  },
  {
    name: "--no-scenarios",
    description: "JSON only: exclude scenario content",
  },
  {
    name: ["-r", "--requirement"],
    description: "JSON only: show specific requirement by ID (1-based)",
    args: { name: "id" },
  },
];

const yes: Fig.Option = {
  name: ["-y", "--yes"],
  description: "Skip confirmation prompts",
};

const listLong: Fig.Option[] = [
  json,
  { name: "--long", description: "Show id and title with counts" },
];

const configKeys: Fig.Suggestion[] = [
  { name: "profile", description: "Workflow profile: core or custom" },
  { name: "delivery", description: "Legacy: both, skills or commands" },
  { name: "workflows", description: "Workflows for the custom profile" },
  { name: "defaultStore", description: "Fallback store id" },
  { name: "skillsScope", description: "Where skills go: global or project" },
  { name: "telemetry.enabled", description: "Enable anonymous telemetry" },
  { name: "featureFlags", description: "Feature flags (featureFlags.<name>)" },
];

const configKey: Fig.Arg = { name: "key", suggestions: configKeys };

const completionSpec: Fig.Spec = {
  name: "openspec",
  description: "AI-native system for spec-driven development",
  subcommands: [
    {
      name: "version",
      description:
        "Report the installed OpenSpec version and update availability",
      options: [
        json,
        {
          name: "--check",
          description: "Check the registry for a newer version",
        },
      ],
    },
    {
      name: "init",
      description: "Initialize OpenSpec in your project",
      args: { name: "path", isOptional: true, template: "folders" },
      options: [
        {
          name: "--tools",
          description:
            "Configure all, none, or a comma-separated list of tool IDs",
          args: { name: "tools", generators: commaList(toolIds) },
        },
        {
          name: "--language",
          description: "Write new OpenSpec artifacts in this language",
          args: { name: "language" },
        },
        force("Auto-cleanup legacy files without prompting"),
        {
          name: "--profile",
          description: "Override global config profile",
          args: { name: "profile", suggestions: ["core", "custom"] },
        },
        {
          name: "--no-animation",
          description:
            "Show a static welcome screen instead of the animated one",
        },
        {
          name: "--copilot-cloud",
          description:
            "Set up GitHub Copilot cloud coding-agent files without prompting",
          exclusiveOn: ["--no-copilot-cloud"],
        },
        {
          name: "--no-copilot-cloud",
          description:
            "Skip GitHub Copilot cloud coding-agent files without prompting",
          exclusiveOn: ["--copilot-cloud"],
        },
        {
          name: "--scope",
          description: "Where the skills go",
          args: {
            name: "scope",
            suggestions: [
              {
                name: "global",
                description: "This machine, for every project",
              },
              { name: "project", description: "This project only" },
            ],
          },
        },
      ],
    },
    {
      name: "experimental",
      description: "Alias for init",
      hidden: true,
      deprecated: { description: "Use openspec init" },
      options: [
        {
          name: "--tool",
          description: "Target AI tool (maps to --tools)",
          args: { name: "tool-id", suggestions: toolIds },
        },
        noInteractive,
      ],
    },
    {
      name: "update",
      description: "Update OpenSpec instruction files",
      args: { name: "path", isOptional: true, template: "folders" },
      options: [
        force("Force update even when tools are up to date"),
        {
          name: "--dry-run",
          description:
            "Report what the update would change without writing anything",
        },
        {
          name: "--json",
          description: "With --dry-run, print the planned changes as JSON",
          dependsOn: ["--dry-run"],
        },
      ],
    },
    {
      name: "install",
      description:
        "Install the standalone openspec, which runs without Node.js (latest release unless a version is given)",
      args: { name: "version", isOptional: true },
    },
    {
      name: "list",
      description: "List items (changes by default)",
      options: [
        { name: "--specs", description: "List specs instead of changes" },
        { name: "--changes", description: "List changes explicitly (default)" },
        { name: "--archived", description: "Show only archived changes" },
        { name: "--all", description: "Show both active and archived changes" },
        {
          name: "--sort",
          description: "Sort order (default: recent)",
          args: { name: "order", suggestions: ["recent", "name"] },
        },
        json,
        store,
      ],
    },
    {
      name: "view",
      description: "Display an interactive dashboard of specs and changes",
      options: [store],
    },
    {
      name: "change",
      description: "Manage OpenSpec change proposals",
      deprecated: { description: "Use openspec list, show and validate" },
      subcommands: [
        {
          name: "show",
          description: "Show a change proposal in JSON or markdown format",
          args: { name: "change-name", isOptional: true, generators: changes },
          options: [json, ...changeDisplay, noInteractive],
        },
        {
          name: "list",
          description: "List all active changes",
          deprecated: { description: "Use openspec list" },
          options: listLong,
        },
        {
          name: "validate",
          description: "Validate a change proposal",
          args: { name: "change-name", isOptional: true, generators: changes },
          options: [
            strict,
            { name: "--json", description: "Output validation report as JSON" },
            noInteractive,
          ],
        },
      ],
    },
    {
      name: "archive",
      description: "Archive a completed change and update main specs",
      args: { name: "change-name", isOptional: true, generators: changes },
      options: [
        yes,
        {
          name: "--skip-specs",
          description:
            "Skip spec update operations (useful for infrastructure, tooling, or doc-only changes)",
        },
        {
          name: "--no-validate",
          description:
            "Skip validation (not recommended, requires confirmation)",
        },
        { name: "--json", description: "Output as JSON (non-interactive)" },
        store,
      ],
    },
    {
      name: "spec",
      description: "Manage and view OpenSpec specifications",
      deprecated: {
        description: "Use openspec list --specs, show and validate",
      },
      subcommands: [
        {
          name: "show",
          description: "Display a specific specification",
          args: { name: "spec-id", isOptional: true, generators: specs },
          options: [json, ...specDisplay, noInteractive],
        },
        {
          name: "list",
          description: "List all available specifications",
          options: listLong,
        },
        {
          name: "validate",
          description: "Validate a specification structure",
          args: { name: "spec-id", isOptional: true, generators: specs },
          options: [
            strict,
            { name: "--json", description: "Output validation report as JSON" },
            noInteractive,
          ],
        },
      ],
    },
    {
      name: "config",
      description: "View and modify global OpenSpec configuration",
      options: [
        {
          name: "--scope",
          description: "Config scope (only global is supported)",
          isPersistent: true,
          args: { name: "scope", suggestions: ["global"] },
        },
      ],
      subcommands: [
        { name: "path", description: "Show config file location" },
        {
          name: "list",
          description: "Show all current settings",
          options: [json],
        },
        {
          name: "get",
          description: "Get a specific value (raw, scriptable)",
          args: configKey,
        },
        {
          name: "set",
          description: "Set a value (auto-coerce types)",
          args: [configKey, { name: "value" }],
          options: [
            {
              name: "--string",
              description: "Force value to be stored as string",
            },
            {
              name: "--allow-unknown",
              description: "Allow setting unknown keys",
            },
          ],
        },
        {
          name: "unset",
          description: "Remove a key (revert to default)",
          args: configKey,
        },
        {
          name: "reset",
          description: "Reset configuration to defaults",
          options: [
            {
              name: "--all",
              description: "Reset all configuration (required)",
            },
            yes,
          ],
        },
        { name: "edit", description: "Open config in $EDITOR" },
        {
          name: "profile",
          description:
            "Configure workflow profile (interactive picker or preset shortcut)",
          args: { name: "preset", isOptional: true, suggestions: ["core"] },
        },
      ],
    },
    {
      name: "schema",
      description: "Manage workflow schemas [experimental]",
      subcommands: [
        {
          name: "which",
          description: "Show where a schema resolves from",
          args: { name: "name", isOptional: true, generators: schemas },
          options: [
            json,
            {
              name: "--all",
              description: "List all schemas with their resolution sources",
            },
          ],
        },
        {
          name: "validate",
          description: "Validate a schema structure and templates",
          args: { name: "name", isOptional: true, generators: schemas },
          options: [
            json,
            {
              name: "--verbose",
              description: "Show detailed validation steps",
            },
          ],
        },
        {
          name: "fork",
          description: "Copy an existing schema to project for customization",
          args: [
            { name: "source", generators: schemas },
            { name: "name", isOptional: true },
          ],
          options: [json, force("Overwrite existing destination")],
        },
        {
          name: "init",
          description: "Create a new project-local schema",
          args: { name: "name" },
          options: [
            json,
            {
              name: "--description",
              description: "Schema description",
              args: { name: "text" },
            },
            {
              name: "--artifacts",
              description: "Comma-separated artifact IDs",
              args: {
                name: "list",
                generators: commaList(["proposal", "specs", "design", "tasks"]),
              },
            },
            {
              name: "--default",
              description: "Set as project default schema",
              exclusiveOn: ["--no-default"],
            },
            {
              name: "--no-default",
              description: "Do not prompt to set as default",
              exclusiveOn: ["--default"],
            },
            force("Overwrite existing schema"),
          ],
        },
      ],
    },
    {
      name: "store",
      description:
        "Create and manage stores - standalone OpenSpec repos you register on this machine",
      subcommands: [
        {
          name: "setup",
          description: "Create and register a local store",
          args: { name: "id", isOptional: true },
          options: [
            {
              name: "--path",
              description: "Folder where the store should live",
              args: { name: "path", template: "folders" },
            },
            {
              name: "--init-git",
              description:
                "Initialize a Git repository with an initial commit (default)",
              exclusiveOn: ["--no-init-git"],
            },
            {
              name: "--no-init-git",
              description: "Skip every Git action: no init, no initial commit",
              exclusiveOn: ["--init-git"],
            },
            {
              name: "--remote",
              description: "Canonical clone source recorded in store.yaml",
              args: { name: "url" },
            },
            json,
          ],
        },
        {
          name: "register",
          description: "Register an existing local store",
          args: { name: "path", isOptional: true, template: "folders" },
          options: [
            {
              name: "--id",
              description: "Store id; defaults to metadata or folder name",
              args: { name: "id" },
            },
            {
              name: "--yes",
              description:
                "Confirm creating store identity metadata for a healthy OpenSpec root",
            },
            json,
          ],
        },
        {
          name: "unregister",
          description:
            "Forget a local store registration without deleting files",
          args: { name: "id", generators: stores },
          options: [json],
        },
        {
          name: "remove",
          description:
            "Forget a local store registration and delete its local folder",
          args: { name: "id", generators: stores },
          options: [
            {
              name: "--yes",
              description: "Confirm local store folder deletion",
            },
            json,
          ],
        },
        {
          name: ["list", "ls"],
          description: "List locally registered stores",
          options: [json],
        },
        {
          name: "doctor",
          description: "Check local store registration and metadata",
          args: { name: "id", isOptional: true, generators: stores },
          options: [json],
        },
      ],
    },
    {
      name: "doctor",
      description: "Report relationship health for the resolved OpenSpec root",
      options: [store, json],
    },
    {
      name: "context",
      description: "Print the working context for the resolved OpenSpec root",
      options: [
        store,
        { name: "--json", description: "Output the agent brief as JSON" },
        {
          name: "--code-workspace",
          description: "Also write a VS Code workspace file for the set",
          args: { name: "path", template: "filepaths" },
        },
        force("Overwrite an existing --code-workspace file"),
      ],
    },
    {
      name: "workset",
      description:
        "Compose, keep, and open personal working views (purely local)",
      subcommands: [
        {
          name: "create",
          description:
            "Compose and save a named working view of folders you choose",
          args: { name: "name", isOptional: true },
          options: [
            {
              name: "--member",
              description:
                "Member folder as <path> or <name>=<path>; first is the primary",
              isRepeatable: true,
              args: { name: "member", template: "folders" },
            },
            {
              name: "--tool",
              description: "Preferred tool to open this workset with",
              args: { name: "id", suggestions: openerIds },
            },
            json,
          ],
        },
        {
          name: ["list", "ls"],
          description: "Show saved worksets with their members",
          options: [json],
        },
        {
          name: "open",
          description:
            "Open a saved workset in your tool (editor window or agent session)",
          args: { name: "name", generators: worksets },
          options: [
            {
              name: "--tool",
              description: "Open with this tool just this once",
              args: { name: "id", suggestions: openerIds },
            },
          ],
        },
        {
          name: "remove",
          description:
            "Delete a saved workset (member folders are never touched)",
          args: { name: "name", generators: worksets },
          options: [
            { name: "--yes", description: "Confirm removal non-interactively" },
            json,
          ],
        },
      ],
    },
    {
      name: "validate",
      description: "Validate changes and specs",
      args: {
        name: "item-name",
        isOptional: true,
        generators: [changes, specs],
      },
      options: [
        { name: "--all", description: "Validate all changes and specs" },
        { name: "--changes", description: "Validate all changes" },
        { name: "--specs", description: "Validate all specs" },
        {
          name: "--archived",
          description:
            "Validate that archived changes have all tasks completed (for pre-commit linting)",
        },
        {
          name: "--report",
          description:
            "Select bulk report content; combine with --json for JSON",
          args: { name: "report", suggestions: ["full", "findings"] },
        },
        typeOpt,
        strict,
        { name: "--json", description: "Output validation results as JSON" },
        {
          name: "--concurrency",
          description:
            "Max concurrent validations (defaults to env OPENSPEC_CONCURRENCY or 6)",
          args: { name: "n" },
        },
        noInteractive,
        store,
      ],
    },
    {
      name: "show",
      description: "Show a change or spec",
      args: {
        name: "item-name",
        isOptional: true,
        generators: [changes, specs],
      },
      options: [
        json,
        typeOpt,
        noInteractive,
        ...changeDisplay,
        ...specDisplay,
        store,
      ],
    },
    {
      name: "feedback",
      description: "Submit feedback about OpenSpec",
      args: { name: "message" },
      options: [
        {
          name: "--body",
          description: "Detailed description for the feedback",
          args: { name: "text" },
        },
      ],
    },
    {
      name: "completion",
      description: "Manage shell completions for OpenSpec CLI",
      subcommands: [
        {
          name: "generate",
          description:
            "Generate completion script for a shell (outputs to stdout)",
          args: { name: "shell", isOptional: true, suggestions: shells },
        },
        {
          name: "install",
          description: "Install completion script for a shell",
          args: { name: "shell", isOptional: true, suggestions: shells },
          options: [
            {
              name: "--verbose",
              description: "Show detailed installation output",
            },
          ],
        },
        {
          name: "uninstall",
          description: "Uninstall completion script for a shell",
          args: { name: "shell", isOptional: true, suggestions: shells },
          options: [yes],
        },
      ],
    },
    {
      name: "status",
      description: "Display artifact completion status for a change",
      options: [
        changeOpt("Change name to show status for"),
        { name: "--all", description: "Show status for all active changes" },
        schemaOpt("Schema override (auto-detected from config.yaml)"),
        json,
        store,
      ],
    },
    {
      name: "instructions",
      description:
        "Output enriched instructions for artifacts, create, apply, or archive",
      args: {
        name: "artifact",
        isOptional: true,
        suggestions: [
          "proposal",
          "specs",
          "design",
          "tasks",
          "create",
          "apply",
          "archive",
        ],
      },
      options: [
        changeOpt("Change name"),
        schemaOpt("Schema override (auto-detected from config.yaml)"),
        json,
        store,
      ],
    },
    {
      name: "lifecycle",
      description: "Inspect lifecycle actions configured for workflow hooks",
      subcommands: [
        {
          name: "actions",
          description:
            "List lifecycle actions by hook (read-only; runs nothing)",
          options: [
            {
              name: "--at",
              description: "Show the actions for one hook, in trigger order",
              args: {
                name: "hook",
                suggestions: lifecycleHooks,
                generators: customHooks,
              },
            },
            json,
            store,
          ],
        },
      ],
    },
    {
      name: "templates",
      description: "Show resolved template paths for all artifacts in a schema",
      options: [
        schemaOpt("Schema to use (default: spec-driven)"),
        {
          name: "--json",
          description: "Output as JSON mapping artifact IDs to template paths",
        },
      ],
    },
    {
      name: "schemas",
      description: "List available workflow schemas with descriptions",
      options: [json, store],
    },
    {
      name: "new",
      description: "Create new items",
      subcommands: [
        {
          name: "change",
          description: "Create a new change directory",
          args: { name: "name" },
          options: [
            {
              name: "--description",
              description: "Description to add to README.md",
              args: { name: "text" },
            },
            {
              name: "--goal",
              description: "Optional goal metadata to store with the change",
              args: { name: "text" },
            },
            schemaOpt("Workflow schema to use (default: spec-driven)"),
            json,
            store,
          ],
        },
      ],
    },
    {
      name: "__complete",
      description: "Output completion data in machine-readable format",
      hidden: true,
      args: {
        name: "type",
        suggestions: ["changes", "specs", "schemas", "archived-changes"],
      },
    },
    {
      name: "help",
      description: "Display help for command",
      args: { name: "command", isOptional: true, template: "help" },
    },
  ],
  options: [
    {
      name: ["-V", "--version"],
      description: "Output the version number",
    },
    {
      name: "--no-color",
      description: "Disable color output",
      isPersistent: true,
    },
    {
      name: ["-h", "--help"],
      description: "Display help for command",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
