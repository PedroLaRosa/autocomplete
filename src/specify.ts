// Spec Kit specify v1.4.8 (latest GitHub release of github/spec-kit = specify-cli 1.4.8 on PyPI, 2026-12-04).
// Source: the Typer/Click command tree walked in-process from the specify-cli 1.4.8 wheel (all 111 command
// paths with their options and arguments; identical to v1.4.5), plus INTEGRATION_REGISTRY from the same wheel.
// `--ai` was removed in v1.x in favor of `--integration`; integration keys are baked from
// INTEGRATION_REGISTRY (= AGENT_CONFIG keys, 43 in v1.4.8). ponytail: re-bake on sync.

const integrations: Fig.Suggestion[] = [
  ["agy", "Antigravity"],
  ["alquimia", "Alquimia AI"],
  ["amp", "Amp"],
  ["auggie", "Auggie CLI"],
  ["bob", "IBM Bob"],
  ["claude", "Claude Code"],
  ["cline", "Cline"],
  ["codebuddy", "CodeBuddy"],
  ["codex", "Codex CLI"],
  ["command-code", "Command Code"],
  ["copilot", "GitHub Copilot"],
  ["cursor-agent", "Cursor"],
  ["devin", "Devin for Terminal"],
  ["docker-agent", "Docker Agent"],
  ["droid", "Factory Droid"],
  ["dsh", "DeepSeek Harness"],
  ["firebender", "Firebender"],
  ["forge", "Forge"],
  ["gemini", "Gemini CLI"],
  ["generic", "Generic (bring your own agent)"],
  ["goose", "Goose"],
  ["grok", "Grok Build"],
  ["hermes", "Hermes Agent"],
  ["junie", "Junie"],
  ["kilocode", "Kilo Code"],
  ["kimi", "Kimi Code"],
  ["kiro-cli", "Kiro CLI"],
  ["lingma", "Lingma"],
  ["mcode", "MiniMax Code"],
  ["muse", "Muse Code"],
  ["none", "None (shared scaffolding only)"],
  ["omp", "Oh My Pi"],
  ["opencode", "opencode"],
  ["pi", "Pi Coding Agent"],
  ["qodercli", "Qoder CLI"],
  ["qwen", "Qwen Code"],
  ["rovodev", "RovoDev ACLI"],
  ["shai", "SHAI"],
  ["tabnine", "Tabnine CLI"],
  ["trae", "Trae"],
  ["vibe", "Mistral Vibe"],
  ["zcode", "ZCode"],
  ["zed", "Zed"],
].map(([name, description]) => ({ name, description }));

const integrationArg = (
  name: string,
  description: string,
  isOptional = false
): Fig.Arg => ({
  name,
  description,
  suggestions: integrations,
  ...(isOptional && { isOptional }),
});

// `extension list --json` and `preset list --json` share one array-of-records contract.
const installed = (kind: "extension" | "preset"): Fig.Generator => ({
  script: ["specify", kind, "list", "--json"],
  postProcess: (output) => {
    try {
      const items = JSON.parse(output);
      return Array.isArray(items)
        ? items.map((item) => ({
            name: item.id,
            description: [
              item.name,
              item.version && `v${item.version}`,
              item.enabled === false && "(disabled)",
            ]
              .filter(Boolean)
              .join(" "),
          }))
        : [];
    } catch (error) {
      return [];
    }
  },
});

const extensionArg = (description: string, isOptional = false): Fig.Arg => ({
  name: "extension",
  description,
  generators: installed("extension"),
  ...(isOptional && { isOptional }),
});

const presetArg = (description: string): Fig.Arg => ({
  name: "preset_id",
  description,
  generators: installed("preset"),
});

const help: Fig.Option = {
  name: "--help",
  description: "Show help and exit",
  isPersistent: true,
};

const json = (description: string): Fig.Option => ({
  name: "--json",
  description,
});

const force = (description: string): Fig.Option => ({
  name: "--force",
  description,
});

const priority = (description: string): Fig.Option => ({
  name: "--priority",
  description,
  args: { name: "priority", default: "10" },
});

const newPriority: Fig.Arg = {
  name: "priority",
  description: "New priority (lower = higher precedence)",
};

const exactVersion = (description: string): Fig.Option => ({
  name: "--version",
  description,
  args: { name: "version" },
});

const versions = (description = "List catalog versions"): Fig.Option => ({
  name: "--versions",
  description,
});

const offline: Fig.Option = {
  name: "--offline",
  description: "Do not access the network",
};

const from = (description: string): Fig.Option => ({
  name: "--from",
  description,
  args: { name: "url" },
});

const devDir = (description: string): Fig.Option => ({
  name: "--dev",
  description,
  args: { name: "dir", template: "folders" },
});

const filters: Fig.Option[] = [
  { name: "--tag", description: "Filter by tag", args: { name: "tag" } },
  {
    name: "--author",
    description: "Filter by author",
    args: { name: "author" },
  },
];

const query = (description = "Search query"): Fig.Arg => ({
  name: "query",
  description,
  isOptional: true,
});

const scriptType: Fig.Option = {
  name: "--script",
  description:
    "Script type (default: from init-options.json or platform default)",
  args: {
    name: "type",
    suggestions: [
      { name: "sh", description: "POSIX Shell (bash/zsh)" },
      { name: "ps", description: "PowerShell" },
      { name: "py", description: "Python" },
    ],
  },
};

const integrationOptions = (description: string): Fig.Option => ({
  name: "--integration-options",
  description,
  args: { name: "options" },
});

const trustIntegration = (what = "package"): Fig.Option => ({
  name: "--trust-integration",
  description: `Authorize executing a reviewed external integration ${what} without prompting`,
});

const integrationOverride: Fig.Option = {
  name: "--integration",
  description: "Override integration",
  args: { name: "key", suggestions: integrations },
};

// Extension and preset catalogs: YAML-backed, removed by name.
const namedCatalog = (
  kind: "extension" | "preset",
  installAllowed: string
): Fig.Subcommand => ({
  name: "catalog",
  description: `Manage ${kind} catalogs`,
  subcommands: [
    { name: "list", description: `List all active ${kind} catalogs` },
    {
      name: "add",
      description: `Add a catalog to .specify/${kind}-catalogs.yml`,
      args: { name: "url", description: "Catalog URL (must use HTTPS)" },
      options: [
        {
          name: "--name",
          description: "Catalog name",
          isRequired: true,
          args: { name: "name" },
        },
        priority("Priority (lower = higher priority)"),
        { name: "--install-allowed", description: installAllowed },
        {
          name: "--no-install-allowed",
          description: "Keep this catalog discovery-only (default)",
        },
        {
          name: "--description",
          description: "Description of the catalog",
          args: { name: "description" },
        },
      ],
    },
    {
      name: "remove",
      description: `Remove a catalog from .specify/${kind}-catalogs.yml`,
      args: { name: "name", description: "Catalog name to remove" },
    },
  ],
});

// Integration, workflow and step catalogs: removed by 0-based index.
const indexedCatalog = (
  description: string,
  what: string,
  listCommand = "catalog list",
  a = /^[aeiou]/.test(what) ? "an" : "a"
): Fig.Subcommand => ({
  name: "catalog",
  description,
  subcommands: [
    { name: "list", description: `List configured ${what} catalog sources` },
    {
      name: "add",
      description: `Add ${a} ${what} catalog source`,
      args: { name: "url", description: "Catalog URL to add" },
      options: [
        {
          name: "--name",
          description: "Catalog name",
          args: { name: "name" },
        },
      ],
    },
    {
      name: "remove",
      description: `Remove ${a} ${what} catalog source by 0-based index`,
      args: {
        name: "index",
        description: `Catalog index to remove (from '${listCommand}')`,
      },
    },
  ],
});

const extension: Fig.Subcommand = {
  name: "extension",
  description: "Manage spec-kit extensions",
  subcommands: [
    {
      name: "add",
      description: "Install an extension",
      args: {
        name: "extension",
        description: "Extension name or path (optional when --from is given)",
        isOptional: true,
        template: "folders",
      },
      options: [
        { name: "--dev", description: "Install from local directory" },
        from("Install from custom URL"),
        force(
          "Overwrite if already installed, and overwrite modified or unowned skill resource copies"
        ),
        priority("Resolution priority (lower = higher precedence, default 10)"),
        exactVersion("Install an exact version from a catalog"),
      ],
    },
    {
      name: "disable",
      description: "Disable an extension without removing it",
      args: extensionArg("Extension ID or name to disable"),
    },
    {
      name: "enable",
      description: "Enable a disabled extension",
      args: extensionArg("Extension ID or name to enable"),
    },
    {
      name: "info",
      description: "Show detailed information about an extension",
      args: extensionArg("Extension ID or name"),
      options: [versions(), json("Output the installed extension as JSON")],
    },
    {
      name: "list",
      description: "List installed extensions",
      options: [
        {
          name: "--available",
          description: "Show installed extensions and an installation hint",
        },
        {
          name: "--all",
          description: "Show installed extensions and an installation hint",
        },
        json("Output installed extensions as JSON"),
      ],
    },
    {
      name: "remove",
      description: "Uninstall an extension",
      args: extensionArg("Extension ID or name to remove"),
      options: [
        { name: "--keep-config", description: "Don't remove config files" },
        force("Skip confirmation"),
      ],
    },
    {
      name: "search",
      description: "Search for available extensions in catalog",
      args: query(),
      options: [
        ...filters,
        { name: "--verified", description: "Show only verified extensions" },
      ],
    },
    {
      name: "set-priority",
      description: "Set the resolution priority of an installed extension",
      args: [extensionArg("Extension ID or name"), newPriority],
    },
    {
      name: "update",
      description: "Update extension(s) to latest version",
      args: extensionArg("Extension ID or name to update (or all)", true),
    },
    namedCatalog(
      "extension",
      "Mark this catalog as a trusted install source. Only enable this for a catalog you own and vet"
    ),
  ],
};

const integration: Fig.Subcommand = {
  name: "integration",
  description: "Manage coding agent integrations",
  subcommands: [
    {
      name: "install",
      description: "Install an integration into an existing project",
      args: integrationArg("key", "Integration key to install"),
      options: [
        scriptType,
        force("Allow multi-install when integrations are not declared safe"),
        integrationOptions(
          'Options for the integration (e.g. --integration-options="--commands-dir .myagent/cmds")'
        ),
        trustIntegration(),
      ],
    },
    {
      name: "uninstall",
      description: "Uninstall an integration, safely preserving modified files",
      args: integrationArg(
        "key",
        "Integration key to uninstall (default: current integration)",
        true
      ),
      options: [force("Remove files even if modified")],
    },
    {
      name: "switch",
      description: "Switch from the current integration to a different one",
      args: integrationArg("target", "Integration key to switch to"),
      options: [
        scriptType,
        force(
          "Force removal of modified files during uninstall of the previous integration"
        ),
        {
          name: "--refresh-shared-infra",
          description:
            "Overwrite customized shared scripts, templates, and .specify/.gitignore",
        },
        integrationOptions("Options for the target integration"),
        trustIntegration(),
      ],
    },
    {
      name: "upgrade",
      description:
        "Upgrade an integration by reinstalling with diff-aware file handling",
      args: integrationArg(
        "key",
        "Integration key to upgrade (default: current integration)",
        true
      ),
      options: [
        force("Force upgrade even if files are modified"),
        scriptType,
        integrationOptions("Options for the integration"),
        trustIntegration("update"),
      ],
    },
    {
      name: "list",
      description: "List available integrations and installed status",
      options: [
        {
          name: "--catalog",
          description: "Browse full catalog (built-in + community)",
        },
      ],
    },
    {
      name: "status",
      description:
        "Report the current project's integration status without changing files",
      options: [json("Emit machine-readable integration status")],
    },
    {
      name: "use",
      description:
        "Set the default integration without uninstalling other integrations",
      args: integrationArg("key", "Installed integration key to make default"),
      options: [
        force(
          "Overwrite existing shared infrastructure files, including customizations"
        ),
      ],
    },
    {
      name: "search",
      description: "Search for integrations in the active catalog stack",
      args: query(),
      options: filters,
    },
    {
      name: "info",
      description: "Show catalog details for a single integration",
      args: integrationArg("integration_id", "Integration ID"),
      options: [versions()],
    },
    {
      name: "scaffold",
      description:
        "Create a minimal built-in integration package and test skeleton",
      args: {
        name: "key",
        description: "Integration key in lowercase kebab-case, e.g. my-agent",
      },
      options: [
        {
          name: "--type",
          description: "Scaffold type",
          args: {
            name: "type",
            suggestions: ["markdown", "skills", "toml", "yaml"],
            default: "markdown",
          },
        },
      ],
    },
    indexedCatalog("Manage integration catalog sources", "integration"),
  ],
};

const preset: Fig.Subcommand = {
  name: "preset",
  description: "Manage spec-kit presets",
  subcommands: [
    {
      name: "list",
      description: "List installed presets",
      options: [json("Output installed presets as JSON")],
    },
    {
      name: "add",
      description: "Install a preset",
      args: {
        name: "preset_id",
        description: "Preset ID to install from catalog",
        isOptional: true,
      },
      options: [
        from("Install from a .zip, .tar.gz, or .tgz URL"),
        devDir("Install from local directory (development mode)"),
        priority("Resolution priority (lower = higher precedence, default 10)"),
        exactVersion("Install an exact version from a catalog"),
      ],
    },
    {
      name: "remove",
      description: "Remove an installed preset",
      args: presetArg("Preset ID to remove"),
    },
    {
      name: "update",
      description:
        "Replace an installed preset using the normal remove and add flows",
      args: presetArg("Installed preset ID to replace"),
      options: [
        from("Install the replacement from a .zip, .tar.gz, or .tgz URL"),
        devDir("Install the replacement from a local directory"),
        priority("Resolution priority for the replacement (default 10)"),
      ],
    },
    {
      name: "search",
      description: "Search for presets in the catalog",
      args: query(),
      options: filters,
    },
    {
      name: "resolve",
      description:
        "Show which command, template or script will be resolved for a given name",
      args: {
        name: "template_name",
        description: "Artifact name to resolve (command, template, or script)",
      },
    },
    {
      name: "info",
      description: "Show detailed information about a preset",
      args: presetArg("Preset ID to get info about"),
      options: [versions(), json("Output the installed preset as JSON")],
    },
    {
      name: "set-priority",
      description: "Set the resolution priority of an installed preset",
      args: [presetArg("Preset ID"), newPriority],
    },
    {
      name: "enable",
      description: "Enable a disabled preset",
      args: presetArg("Preset ID to enable"),
    },
    {
      name: "disable",
      description: "Disable a preset without removing it",
      args: presetArg("Preset ID to disable"),
    },
    namedCatalog("preset", "Allow presets from this catalog to be installed"),
  ],
};

const bundleSource: Fig.Arg = {
  name: "bundle_id",
  description:
    "Bundle id (from the catalog stack) or a local path to a .zip artifact, bundle directory, or bundle.yml",
  template: ["filepaths", "folders"],
};

const bundleInstall = (name: string, description: string): Fig.Subcommand => ({
  name,
  description,
  args: bundleSource,
  options: [
    integrationOverride,
    offline,
    {
      name: "--refresh",
      description: "Refresh owned components from this bundle source",
    },
    exactVersion("Install an exact bundle release from the catalog"),
  ],
});

const bundle: Fig.Subcommand = {
  name: "bundle",
  description: "Discover, install, and author Spec Kit bundles",
  subcommands: [
    {
      name: "search",
      description: "List matching bundles across the active catalog stack",
      args: query("Optional text query"),
      options: [offline, json("Emit JSON to stdout")],
    },
    {
      name: "info",
      description:
        "Show full metadata and the fully expanded component set (== what install adds)",
      args: { name: "bundle_id", description: "Bundle id to inspect" },
      options: [offline, json("Emit JSON to stdout"), versions()],
    },
    {
      name: "list",
      description:
        "List bundles currently installed in the project with versions",
      options: [json("Emit JSON to stdout")],
    },
    bundleInstall(
      "install",
      "Install a bundle's full component set through each primitive's machinery"
    ),
    bundleInstall(
      "add",
      "Install a bundle's full component set (alias for install)"
    ),
    {
      name: "update",
      description:
        "Re-resolve and refresh a bundle's components via each primitive's update path",
      args: {
        name: "bundle_id",
        description: "Bundle id, or omit with --all",
        isOptional: true,
      },
      options: [
        { name: "--all", description: "Update every installed bundle" },
        integrationOverride,
        offline,
      ],
    },
    {
      name: "remove",
      description:
        "Uninstall only the components this bundle contributed (no collateral removals)",
      args: { name: "bundle_id", description: "Installed bundle id to remove" },
    },
    {
      name: "validate",
      description:
        "Report whether the manifest is well-formed and references resolve",
      options: [
        {
          name: "--path",
          description: "Bundle directory or bundle.yml (default: cwd)",
          args: { name: "path", template: ["filepaths", "folders"] },
        },
        {
          name: "--offline",
          description:
            "Do not access catalogs; verify references against bundled/installed only",
        },
      ],
    },
    {
      name: "build",
      description: "Produce a single versioned distributable artifact (.zip)",
      options: [
        {
          name: "--path",
          description: "Bundle directory (default: cwd)",
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--output",
          description: "Output directory for the artifact",
          args: { name: "dir", template: "folders" },
        },
      ],
    },
    {
      name: "init",
      description:
        "Ensure the project is initialized (idempotent), then optionally install a bundle",
      args: {
        ...bundleSource,
        name: "bundle",
        description: "Optional bundle to install after init",
        isOptional: true,
      },
      options: [
        { ...integrationOverride, description: "Integration override" },
        offline,
      ],
    },
    {
      name: "catalog",
      description: "Manage bundle catalog sources",
      subcommands: [
        {
          name: "list",
          description:
            "Print the active, priority-ordered catalog stack with scope and policy",
        },
        {
          name: "add",
          description:
            "Register a project-scoped catalog source and persist it",
          args: { name: "url", description: "Catalog URL" },
          options: [
            {
              name: "--policy",
              description: "Catalog policy",
              args: {
                name: "policy",
                suggestions: ["install-allowed", "discovery-only"],
                default: "install-allowed",
              },
            },
            priority("Source priority (lower = higher)"),
            {
              name: "--id",
              description: "Explicit source id",
              args: { name: "id" },
            },
          ],
        },
        {
          name: "remove",
          description:
            "Remove a project-scoped catalog source (built-in defaults can't be deleted)",
          args: {
            name: "id_or_url",
            description: "Source id or url to remove",
          },
        },
      ],
    },
  ],
};

const workflowId = (description: string, isOptional = false): Fig.Arg => ({
  name: "workflow_id",
  description,
  ...(isOptional && { isOptional }),
});

const overlayArgs: Fig.Arg[] = [
  workflowId("Workflow ID the overlay extends"),
  { name: "overlay_id", description: "Overlay ID" },
];

const workflowInput = (description: string): Fig.Option => ({
  name: ["-i", "--input"],
  description,
  isRepeatable: true,
  args: { name: "key=value" },
});

const stepId = (description = "Step type ID"): Fig.Arg => ({
  name: "step_id",
  description,
});

const workflow: Fig.Subcommand = {
  name: "workflow",
  description: "Manage and run automation workflows",
  subcommands: [
    {
      name: "run",
      description: "Run a workflow from an installed ID or local YAML path",
      args: {
        name: "source",
        description: "Workflow ID or YAML file path",
        template: "filepaths",
      },
      options: [
        workflowInput("Input values as key=value pairs"),
        json(
          "Emit the run outcome as a single JSON object instead of formatted text"
        ),
      ],
    },
    {
      name: "resume",
      description: "Resume a paused or failed workflow run",
      args: { name: "run_id", description: "Run ID to resume" },
      options: [
        workflowInput("Updated input values as key=value pairs"),
        json(
          "Emit the resume outcome as a single JSON object instead of formatted text"
        ),
      ],
    },
    {
      name: "status",
      description: "Show workflow run status",
      args: {
        name: "run_id",
        description: "Run ID to inspect (shows all if omitted)",
        isOptional: true,
      },
      options: [
        json(
          "Emit run status as a single JSON object instead of formatted text"
        ),
      ],
    },
    {
      name: "definition",
      description: "Show the workflow definition a run was started with",
      args: { name: "run_id", description: "Run ID to inspect" },
      options: [
        json("Emit the run's workflow definition as a JSON object on stdout"),
      ],
    },
    { name: "list", description: "List installed workflows" },
    {
      name: "add",
      description: "Install a workflow from catalog, URL, or local path",
      args: {
        name: "source",
        description: "Workflow ID, URL, or local path",
        template: ["filepaths", "folders"],
      },
      options: [
        {
          name: "--dev",
          description: "Install from a local workflow YAML file or directory",
        },
        from("Install from a custom URL"),
        exactVersion("Install an exact catalog release"),
      ],
    },
    {
      name: "remove",
      description: "Uninstall a workflow",
      args: workflowId("Workflow ID to uninstall"),
    },
    {
      name: "update",
      description: "Update installed workflow(s) to the latest catalog version",
      args: workflowId("Workflow ID to update (default: all)", true),
    },
    {
      name: "enable",
      description: "Enable a disabled workflow",
      args: workflowId("Workflow ID to enable"),
    },
    {
      name: "disable",
      description: "Disable a workflow without removing it",
      args: workflowId("Workflow ID to disable"),
    },
    {
      name: "search",
      description: "Search workflow catalogs",
      args: query(),
      options: filters,
    },
    {
      name: "info",
      description: "Show workflow details and step graph",
      args: workflowId("Workflow ID"),
      options: [versions("Show versions available in workflow catalogs")],
    },
    {
      name: "resolve",
      description: "Show layer attribution for a resolved workflow",
      args: workflowId("Workflow ID to resolve"),
    },
    indexedCatalog("Manage workflow catalogs", "workflow"),
    {
      name: "step",
      description: "Manage workflow step types",
      subcommands: [
        {
          name: "list",
          description: "List installed step types (built-in and custom)",
        },
        {
          name: "add",
          description:
            "Install a custom step type from the catalog, a local directory, or a URL",
          args: stepId(),
          options: [
            devDir("Install from a local step package directory"),
            from("Install from a .zip/.tar.gz/.tgz archive URL"),
            force("Replace an existing installation"),
            exactVersion("Install an exact catalog release"),
          ],
        },
        {
          name: "remove",
          description: "Uninstall a custom step type",
          args: stepId("Step type ID to uninstall"),
        },
        {
          name: "search",
          description: "Search the step type catalog",
          args: query(),
        },
        {
          name: "info",
          description: "Show details for a step type",
          args: stepId(),
          options: [versions("List releases in the winning catalog")],
        },
        indexedCatalog("Manage step catalogs", "step", "step catalog list"),
      ],
    },
    {
      name: "function",
      description: "Manage workflow expression functions",
      subcommands: [
        {
          name: "add",
          description: "Install project workflow expression functions",
          args: { name: "function_id", description: "Function package ID" },
          options: [
            devDir("Install from a local package directory"),
            from("Install from an archive URL"),
            force("Replace an existing installation"),
          ],
        },
        {
          name: "list",
          description:
            "List installed workflow functions without importing package code",
          options: [json("Emit machine-readable JSON")],
        },
        {
          name: "remove",
          description:
            "Remove a project workflow function package and its metadata",
          args: {
            name: "function_id",
            description: "Function package ID to remove",
          },
        },
      ],
    },
    {
      name: "overlay",
      description: "Manage workflow overlays",
      subcommands: [
        {
          name: "add",
          description: "Add a project-local overlay for a workflow",
          args: {
            name: "source",
            description: "Path to overlay YAML file",
            template: "filepaths",
          },
          options: [
            priority(
              "Resolution priority (lower = higher precedence, default 10)"
            ),
          ],
        },
        {
          name: "set-priority",
          description: "Set the priority of a project-local overlay",
          args: [...overlayArgs, newPriority],
        },
        {
          name: "enable",
          description: "Enable a project-local overlay",
          args: overlayArgs,
        },
        {
          name: "disable",
          description: "Disable a project-local overlay",
          args: overlayArgs,
        },
        {
          name: "remove",
          description: "Remove a project-local overlay",
          args: overlayArgs,
        },
        {
          name: "list",
          description: "List overlays for a workflow",
          args: workflowId("Workflow ID"),
        },
      ],
    },
  ],
};

const completionSpec: Fig.Spec = {
  name: "specify",
  description: "Setup tool for Specify spec-driven development projects",
  subcommands: [
    {
      name: "init",
      description: "Initialize a new Specify project",
      args: {
        name: "project_name",
        description:
          "Name for your new project directory (optional with --here; '.' for current directory)",
        isOptional: true,
        template: "folders",
        suggestions: ["."],
      },
      options: [
        {
          ...scriptType,
          description: "Script type to use",
        },
        {
          name: "--ignore-agent-tools",
          description: "Skip checks for coding agent tools like Claude Code",
        },
        {
          name: "--here",
          description:
            "Initialize project in the current directory instead of creating a new one",
        },
        force("Force merge/overwrite when using --here (skip confirmation)"),
        {
          name: "--allow-symlinks",
          description:
            "Persist permission for contained symlinks in migrated FileHelper operations (default: deny)",
        },
        {
          name: "--non-interactive",
          description:
            "Never prompt. Use documented defaults and fail instead of hanging when a choice has no safe default",
        },
        {
          name: "--preset",
          description: "Install a preset during initialization (by preset ID)",
          args: { name: "preset_id" },
        },
        {
          name: "--integration",
          description: "AI coding agent integration to use",
          args: { name: "key", suggestions: integrations },
        },
        integrationOptions(
          'Options for the integration (e.g. --integration-options="--commands-dir .myagent/cmds")'
        ),
        {
          name: "--extension",
          description:
            "Install an extension during initialization (bundled name, local path, or HTTPS URL)",
          isRepeatable: true,
          args: { name: "extension", template: "folders" },
        },
        {
          name: "--trust-extension-urls",
          description:
            "Pre-authorize installing extensions from external URLs without the interactive trust prompt",
        },
        trustIntegration(),
        {
          name: "--skip-tls",
          description: "Skip SSL/TLS verification",
          hidden: true,
          deprecated: { description: "No-op" },
        },
        {
          name: "--debug",
          description: "Show verbose diagnostic output",
          hidden: true,
          deprecated: {
            description: "Only prints extra diagnostic details on failure",
          },
        },
        {
          name: "--github-token",
          description: "GitHub token for API requests",
          hidden: true,
          deprecated: { description: "No-op" },
          args: { name: "token" },
        },
        {
          name: "--offline",
          description: "Scaffold without network access",
          hidden: true,
          deprecated: {
            description: "No-op; all scaffolding now uses bundled assets",
          },
        },
      ],
    },
    {
      name: "check",
      description: "Check that all required tools are installed",
    },
    {
      name: "version",
      description: "Display version and system information",
      options: [
        {
          name: "--features",
          description: "Show local CLI feature capabilities",
        },
        json("Emit complete version information as JSON"),
      ],
    },
    { name: "mcp", description: "Run the experimental MCP server over stdio" },
    {
      name: "self",
      description:
        "Manage the specify CLI itself: check for newer releases, preview upgrades, and upgrade in place",
      subcommands: [
        {
          name: "check",
          description:
            "Check whether a newer specify-cli release is available. Read-only",
        },
        {
          name: "upgrade",
          description:
            "Upgrade specify-cli to the latest release (or a pinned --tag)",
          options: [
            {
              name: "--dry-run",
              description:
                "Print the preview (method, current, target, installer argv) and exit without installing",
            },
            {
              name: "--tag",
              description: "Pin the target version (vX.Y.Z[suffix])",
              args: { name: "tag" },
            },
          ],
        },
      ],
    },
    extension,
    integration,
    {
      name: "event",
      description: "Manage and execute event-driven commands",
      subcommands: [
        {
          name: "run",
          description:
            "Resolve and run an event-driven command script with stdin payload",
          args: [
            {
              name: "command_name",
              description: "Name of the command to execute",
            },
            {
              name: "event_name",
              description: "Canonical event name (e.g., session_start)",
            },
            {
              name: "timeout",
              description: "Per-handler timeout in seconds",
              isOptional: true,
              default: "120",
            },
          ],
        },
      ],
    },
    preset,
    {
      name: "artifact",
      description:
        "Introspect commands, templates, scripts, and hooks Spec Kit exposes",
      subcommands: [
        {
          name: "list",
          description:
            "List every command, template, script, and hook Spec Kit exposes",
          options: [json("Emit the inventory as a JSON array on stdout")],
        },
        {
          name: "info",
          description: "Show one artifact and its full composition stack",
          args: {
            name: "name",
            description: "Artifact name, optionally 'kind:name'",
          },
          options: [
            json("Emit the composition stack as a JSON object on stdout"),
            {
              name: "--kind",
              description: "Narrow the lookup to one artifact family",
              args: {
                name: "kind",
                suggestions: ["command", "template", "script", "hook"],
              },
            },
          ],
        },
        {
          name: "lookup",
          description:
            "Resolve a stack lookupId to its effective preset or extension contribution",
          args: {
            name: "lookup_id",
            description: "Contribution lookupId from an artifact stack",
          },
          options: [
            json(
              "Emit the validated manifest contribution used by Spec Kit as JSON"
            ),
          ],
        },
      ],
    },
    bundle,
    workflow,
  ],
  options: [
    help,
    { name: ["-V", "--version"], description: "Show version and exit" },
  ],
};

export default completionSpec;
