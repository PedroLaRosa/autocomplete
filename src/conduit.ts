// Conduit v0.22.0 (latest GitHub release of conduitio/conduit, 2026-12-04). Source: static read of the ecdysis
// command definitions under cmd/conduit/root, cmd/conduit/internal/scaffoldcmd and the flag tags of
// pkg/conduit/config.go at tag v0.22.0, cross-checked with https://conduitdata.io/docs/cli (binary not run).
// Inferred successor of the removed meroxa spec: the Meroxa platform shut down, and Conduit is Meroxa's
// open-source data-streaming tool.

// IDs/names from a running Conduit's `list --json` (empty when no server is reachable).
// Only plugin specs carry a summary; connectors and processors fall back to their plugin.
const listed = (group: string, key: string, field = "id"): Fig.Generator => ({
  script: ["conduit", group, "list", "--json"],
  postProcess: (out) => {
    try {
      return JSON.parse(out)[key].map((item) => ({
        name: item[field],
        description: item.summary ?? item.plugin ?? item.config?.description,
      }));
    } catch {
      return [];
    }
  },
});

const json: Fig.Option = {
  name: "--json",
  description: "Output the result as JSON",
};
const quiet: Fig.Option = {
  name: ["-q", "--quiet"],
  description: "Print only problems and the summary",
};
const noColor: Fig.Option = {
  name: "--no-color",
  description: "Disable colored/glyph output even on a color-capable terminal",
};
const yes = (description: string): Fig.Option => ({
  name: ["-y", "--yes"],
  description,
});
const force = (description: string): Fig.Option => ({
  name: "--force",
  description,
});
const archV2: Fig.Option = {
  name: "--preview.pipeline-arch-v2",
  description:
    "Report dead-letter-queue and destination batching settings that architecture v2 refuses",
};

const filepaths: Fig.Template = "filepaths";
const folders: Fig.Template = "folders";
const pipelinePath: Fig.Arg = {
  name: "path",
  description: "Pipeline config file or directory",
  template: [filepaths, folders],
};
const configFile: Fig.Arg = {
  name: "file",
  description: "Pipeline config file",
  template: filepaths,
};
const duration: Fig.Arg = { name: "duration", description: "E.g. 30s, 5m" };

const indexFlags: Fig.Option[] = [
  {
    name: "--index-url",
    description: "Registry index URL",
    args: { name: "url" },
  },
  {
    name: "--index-file",
    description: "Read the index from a local file instead of --index-url",
    args: { name: "file", template: filepaths },
  },
];

const installFlags: Fig.Option[] = [
  ...indexFlags,
  {
    name: "--lock-timeout",
    description: "Max time to wait to acquire the per-plugin install lock",
    args: duration,
  },
  {
    name: "--dry-run",
    description: "Report what would be installed without downloading anything",
  },
  {
    name: "--bundle",
    description:
      "Install fully offline from a bundle tarball (ignores the positional argument)",
    args: { name: "path", template: filepaths },
  },
  {
    name: "--allow-stale-bundle",
    description: "Tolerate a --bundle whose snapshot is older than allowed",
  },
  {
    name: "--allow-unsigned",
    description: "Install without signature/provenance verification",
    isDangerous: true,
  },
];

const repeatable = (
  name: string,
  description: string,
  args: Fig.Arg = { name: "value" }
): Fig.Option => ({ name, description, isRepeatable: true, args });

// Every conduit.Config flag except the root's persistent --config.path,
// --api.grpc.address and --api.token-file. run, config, doctor, mcp and the
// install/deploy commands embed the whole struct.
const configFlags: Fig.Option[] = [
  repeatable(
    "--env.allow",
    "Environment variable names that ${VAR} references in settings may expand",
    { name: "name" }
  ),
  repeatable(
    "--secrets.allowed-dirs",
    "Directories connector settings may read TLS and credential files from",
    { name: "dir", template: folders }
  ),
  {
    name: "--db.type",
    description: "Database type",
    args: {
      name: "type",
      suggestions: ["badger", "postgres", "inmemory", "sqlite"],
    },
  },
  {
    name: "--db.badger.path",
    description: "Path to badger DB",
    args: { name: "path", template: folders },
  },
  {
    name: "--db.postgres.connection-string",
    description: "Postgres connection string (database URL or keyword/value)",
    args: { name: "dsn" },
  },
  {
    name: "--db.postgres.table",
    description: "Postgres table in which to store data (created if missing)",
    args: { name: "table" },
  },
  {
    name: "--db.sqlite.path",
    description: "Path to sqlite3 DB",
    args: { name: "path", template: filepaths },
  },
  {
    name: "--db.sqlite.table",
    description: "SQLite table in which to store data (created if missing)",
    args: { name: "table" },
  },
  { name: "--api.enabled", description: "Enable HTTP and gRPC API" },
  {
    name: "--api.http.address",
    description:
      "Address for serving the HTTP API (non-loopback requires an API token)",
    args: { name: "address" },
  },
  repeatable(
    "--api.http.allowed-hosts",
    "Extra Host header names accepted on a loopback bind",
    { name: "host" }
  ),
  repeatable(
    "--api.http.cors.allowed-origins",
    "Allowed browser CORS origins for the HTTP API and websocket streams",
    { name: "origin" }
  ),
  {
    name: "--api.http.ui.enabled",
    description: "Serve the built-in web UI at '/'",
  },
  {
    name: "--api.token",
    description:
      "Bearer token required by the APIs (prefer --api.token-file or CONDUIT_API_TOKEN)",
    args: { name: "token" },
  },
  {
    name: "--api.allow-live-restart-apply",
    description:
      "Allow applying a restart-class change to a running pipeline via the API",
  },
  {
    name: "--log.level",
    description: "Logging level",
    args: {
      name: "level",
      suggestions: ["debug", "info", "warn", "error", "trace"],
    },
  },
  {
    name: "--log.format",
    description: "Logging format",
    args: { name: "format", suggestions: ["json", "cli"] },
  },
  {
    name: "--connectors.path",
    description: "Path to standalone connectors' directory",
    args: { name: "dir", template: folders },
  },
  {
    name: "--connectors.max-receive-record-size",
    description:
      "Maximum processed record size in bytes for standalone connectors",
    args: { name: "bytes" },
  },
  repeatable(
    "--connectors.file.allowed-dirs",
    "Directories the file connector may read and write",
    { name: "dir", template: folders }
  ),
  repeatable(
    "--connectors.egress.allow",
    "Host:port, ip:port or cidr:port targets built-in connectors may reach",
    { name: "target" }
  ),
  {
    name: "--connectors.standalone.env-warning",
    description:
      "Warn at startup about host environment variables standalone connectors no longer receive",
  },
  repeatable(
    "--connectors.standalone.env.allow",
    "Extra host environment variables standalone connector plugins receive",
    { name: "name" }
  ),
  {
    name: "--connectors.ambient-credentials.enabled",
    description:
      "Allow built-in connectors to use this process's ambient cloud credentials",
  },
  repeatable(
    "--connectors.ambient-credentials.allow-endpoints",
    "Custom https://host[:port] endpoints that may receive ambient-signed requests",
    { name: "endpoint" }
  ),
  repeatable(
    "--connectors.ambient-credentials.allow-resources",
    "Exact resource names (for s3, bucket names) the ambient identity may use",
    { name: "resource" }
  ),
  {
    name: "--connectors.ambient-credentials.allow-proxy",
    description:
      "Allow ambient credentials while HTTP_PROXY/HTTPS_PROXY/ALL_PROXY is set",
  },
  {
    name: "--install.allow-unsigned",
    description: "Operator policy: permit --allow-unsigned installs at all",
  },
  {
    name: "--install.max-staleness",
    description: "Maximum age of a verified registry index before it is stale",
    args: duration,
  },
  {
    name: "--install.allow-stale-bundle",
    description: "Operator policy: permit --allow-stale-bundle installs at all",
  },
  {
    name: "--processors.path",
    description: "Path to standalone processors' directory",
    args: { name: "dir", template: folders },
  },
  repeatable(
    "--processors.javascript.allowed-dirs",
    "Directories custom.javascript may load scripts and require() modules from",
    { name: "dir", template: folders }
  ),
  {
    name: "--processors.egress.enabled",
    description:
      "Open the engine-level host-egress ceiling for standalone processors",
  },
  repeatable(
    "--processors.egress.allow",
    "Engine-level egress allowlist entry: host[:port] or scheme://host[:port]",
    { name: "entry" }
  ),
  repeatable(
    "--processors.egress.secret-refs",
    "Secret names a pipeline may reference for host-injected Authorization",
    { name: "name" }
  ),
  {
    name: "--processors.egress.timeout",
    description: "Upper bound on the per-call egress timeout (0 = no cap)",
    args: duration,
  },
  {
    name: "--processors.egress.max-response-bytes",
    description:
      "Upper bound on the buffered egress response body (0 = no cap)",
    args: { name: "bytes" },
  },
  repeatable(
    "--processors.egress.builtin-allow",
    "Private/loopback destinations the built-in HTTP processors may reach",
    { name: "url" }
  ),
  {
    name: "--pipelines.path",
    description: "Path to a pipelines' directory or a pipeline config file",
    args: pipelinePath,
  },
  {
    name: "--pipelines.exit-on-degraded",
    description: "Exit Conduit if a pipeline is degraded",
  },
  {
    name: "--pipelines.error-recovery.min-delay",
    description: "Minimum delay before restart",
    args: duration,
  },
  {
    name: "--pipelines.error-recovery.max-delay",
    description: "Maximum delay before restart",
    args: duration,
  },
  {
    name: "--pipelines.error-recovery.backoff-factor",
    description: "Backoff factor applied to the last delay",
    args: { name: "factor" },
  },
  {
    name: "--pipelines.error-recovery.max-retries",
    description: "Maximum number of retries",
    args: { name: "count" },
  },
  {
    name: "--pipelines.error-recovery.max-retries-window",
    description:
      "Error-free run time after which a pipeline is considered healthy",
    args: duration,
  },
  {
    name: "--schema-registry.type",
    description: "Schema registry type",
    args: { name: "type", suggestions: ["builtin", "confluent"] },
  },
  {
    name: "--schema-registry.confluent.connection-string",
    description: "Confluent schema registry connection string",
    args: { name: "url" },
  },
  {
    name: "--schema-registry.confluent.auth.type",
    description: "Schema registry authentication type",
    args: { name: "type", suggestions: ["none", "basic", "bearer"] },
  },
  {
    name: "--schema-registry.confluent.auth.basic.username",
    description: "Schema registry basic authentication username",
    args: { name: "username" },
  },
  {
    name: "--schema-registry.confluent.auth.basic.password",
    description: "Schema registry basic authentication password",
    args: { name: "password" },
  },
  {
    name: "--schema-registry.confluent.auth.bearer.token",
    description: "Schema registry authentication bearer token",
    args: { name: "token" },
  },
  {
    name: "--schema.avro.max-elements",
    description:
      "Maximum elements in one decoded Avro array or map (0 = no limit)",
    args: { name: "count" },
  },
  {
    name: "--preview.pipeline-arch-v2",
    description:
      "Enable the preview pipeline engine (architecture v2), required for record fan-out",
  },
  {
    name: "--preview.pipeline-arch-v2-disable-metrics",
    description: "Disable data-volume metrics in pipeline architecture v2",
  },
  {
    name: "--dev.cpuprofile",
    description: "Write CPU profile to file",
    args: { name: "file", template: filepaths },
  },
  {
    name: "--dev.memprofile",
    description: "Write memory profile to file",
    args: { name: "file", template: filepaths },
  },
  {
    name: "--dev.blockprofile",
    description: "Write block profile to file",
    args: { name: "file", template: filepaths },
  },
  {
    name: "--dev.enabled",
    description: "Watch pipelines.path and hot-reload changes into the engine",
  },
  {
    name: "--dev.json",
    description: "Emit dev-watcher apply events as JSON lines",
  },
];

const runFlags: Fig.Option[] = [
  ...configFlags,
  {
    name: "--pipelines",
    description: "Alias for --pipelines.path",
    args: pipelinePath,
  },
  { name: "--dev", description: "Alias for --dev.enabled" },
];

const listCmd = (
  description: string,
  options: Fig.Option[] = []
): Fig.Subcommand => ({
  name: ["list", "ls"],
  description,
  options: [...options, json],
});

const describeCmd = (
  description: string,
  arg: string,
  generators: Fig.Generator
): Fig.Subcommand => ({
  name: ["describe", "desc"],
  description,
  args: { name: arg, generators },
  options: [json],
});

// `connectors new` and `processors new` share one implementation.
const newCmd = (
  kind: string,
  description: string,
  langs: string[]
): Fig.Subcommand => ({
  name: "new",
  description,
  args: { name: "name", isOptional: true },
  options: [
    {
      name: "--lang",
      description: "Target language (default: go)",
      args: { name: "lang", suggestions: langs },
    },
    {
      name: "--module",
      description: `Go module path, e.g. github.com/<you>/conduit-${kind}-<name> (required)`,
      args: { name: "module" },
    },
    {
      name: "--path",
      description: `Destination directory (default: ./conduit-${kind}-<name>)`,
      args: { name: "dir", template: folders },
    },
    {
      name: "--sdk-version",
      description: "Override the SDK version pinned in the embedded template",
      args: { name: "version" },
    },
    {
      name: "--git",
      description: "Initialize a git repository and create the first commit",
    },
    { name: "--no-git", description: "Skip git initialization" },
    {
      name: "--skip-generate",
      description:
        "Skip installing the code-gen tool and running code generation",
    },
    yes("Confirm without prompting"),
    force("Overwrite the destination directory if it already exists"),
    json,
  ],
});

const uninstallCmd = (description: string, what: string): Fig.Subcommand => ({
  name: "uninstall",
  description,
  args: { name: "name[@version]", description: `${what} name` },
  options: [
    ...configFlags,
    force("Remove the artifact even if a pipeline still references it"),
    json,
  ],
});

const pluginsGroup = (
  kind: "connector" | "processor",
  extra: Fig.Subcommand[] = []
): Fig.Subcommand => ({
  name: [
    `${kind}-plugins`,
    `${kind}-plugin`,
    `${kind}splugins`,
    `${kind}plugins`,
    `${kind}plugin`,
  ],
  description: `Manage ${kind === "connector" ? "Connector" : "Processor"} Plugins`,
  subcommands: [
    listCmd(`List ${kind} plugins available to pipelines`, [
      {
        name: "--name",
        description: `Name to filter ${kind} plugins by`,
        args: { name: "regex" },
      },
    ]),
    describeCmd(
      `Describe an existing ${kind} plugin`,
      "plugin",
      listed(`${kind}-plugins`, "plugins", "name")
    ),
    ...extra,
  ],
});

const pipelineIds = listed("pipelines", "pipelines");
const pipelineId: Fig.Arg = { name: "pipeline-id", generators: pipelineIds };

const subcommands: Fig.Subcommand[] = [
  {
    name: "config",
    description: "Show the configuration to be used when running Conduit",
    options: runFlags,
  },
  {
    name: ["connectors", "connector"],
    description: "Manage Conduit Connectors",
    subcommands: [
      listCmd(
        "List pipeline connector instances, or installed plugin artifacts",
        [
          ...configFlags,
          {
            name: "--pipeline-id",
            description: "Filter connectors by pipeline ID",
            exclusiveOn: ["--installed"],
            args: pipelineId,
          },
          ...indexFlags,
          {
            name: "--installed",
            description:
              "List installed connector plugin artifacts from the local manifest",
            exclusiveOn: ["--pipeline-id"],
          },
        ]
      ),
      describeCmd(
        "Describe an existing connector",
        "connector-id",
        listed("connectors", "connectors")
      ),
      newCmd("connector", "Scaffold a new connector (Go or Python)", [
        "go",
        "python",
      ]),
      {
        name: "install",
        description: "Install a standalone connector from the registry index",
        args: {
          name: "name[@version]",
          description: "Connector name, e.g. postgres or postgres@0.14.1",
          isOptional: true,
        },
        options: [...configFlags, ...installFlags, json],
      },
      uninstallCmd("Remove an installed standalone connector", "Connector"),
      {
        name: "audit",
        description:
          "Re-verify every installed connector against the current registry index",
        options: [
          ...configFlags,
          ...indexFlags,
          {
            name: "--max-staleness",
            description:
              "Maximum age of a verified registry index before it is stale",
            args: duration,
          },
          json,
        ],
      },
      {
        name: "bundle",
        description: "Prepare an offline install bundle for a connector",
        args: {
          name: "name[@version]",
          description: "Connector name, e.g. postgres or postgres@0.14.1",
        },
        options: [
          ...configFlags,
          {
            name: "--os",
            description: "Target operating system (default: this host's)",
            args: { name: "os", suggestions: ["darwin", "linux", "windows"] },
          },
          {
            name: "--arch",
            description: "Target architecture (default: this host's)",
            args: { name: "arch", suggestions: ["amd64", "arm64"] },
          },
          {
            name: "--output",
            description:
              "Output bundle path (default: <name>-<version>-<os>-<arch>.bundle.tar.gz)",
            args: { name: "path", template: filepaths },
          },
          ...indexFlags,
          json,
        ],
      },
    ],
  },
  pluginsGroup("connector"),
  {
    name: "doctor",
    description:
      "Check whether this machine and configuration are ready for `conduit run`",
    options: [
      ...configFlags,
      {
        name: "--deep",
        description:
          "Also run plugins.standalone_compat (dispenses standalone connector binaries)",
      },
      {
        name: "--require-server",
        description: "Fail instead of warn if the Conduit API isn't reachable",
      },
      quiet,
      {
        name: "--check",
        description: "Run only the named check",
        isRepeatable: true,
        args: {
          name: "check",
          suggestions: [
            "config.resolve",
            "config.validate",
            "connectors.ambient_credentials",
            "engine.reachable",
            "network.grpc",
            "network.http",
            "pipeline.archv2_batching",
            "plugins.builtin",
            "plugins.connectors_dir",
            "plugins.processors_dir",
            "plugins.standalone_compat",
            "plugins.standalone_env",
            "store.reachable",
          ],
        },
      },
      noColor,
      json,
    ],
  },
  {
    name: "__plugin-spec-check",
    description:
      "Internal: check a standalone connector plugin's specification",
    hidden: true,
    args: { name: "path", template: filepaths },
  },
  {
    name: ["docs", "documentation"],
    description: "Open Conduit documentation in a web browser",
    hidden: true,
  },
  {
    name: "generate",
    description:
      "Preview. Generate a pipeline configuration from a natural-language description",
    args: { name: "request", description: "Quoted pipeline description" },
    options: [
      {
        name: "--provider",
        description:
          "Generation provider (auto-detected when exactly one is configured)",
        args: {
          name: "provider",
          suggestions: ["anthropic", "openai", "ollama"],
        },
      },
      {
        name: "--model",
        description: "Provider-specific model identifier",
        args: { name: "model" },
      },
      {
        name: "--out",
        description: "Path to write the generated pipeline to",
        args: { name: "path", template: filepaths },
      },
      {
        name: "--max-retries",
        description: "How many provider calls one generate may make",
        args: { name: "count" },
      },
      force("Overwrite the output file if it already exists"),
      noColor,
      json,
    ],
  },
  {
    name: "init",
    description: "Set up a Conduit workspace: the config file and directories",
    options: [
      {
        name: "--path",
        description: "Path where Conduit will be initialized",
        args: { name: "dir", template: folders, default: "." },
      },
      json,
    ],
  },
  {
    name: "mcp",
    description:
      "Run Conduit's MCP server, exposing pipeline operations to AI agents",
    options: [
      ...configFlags,
      {
        name: "--http",
        description:
          "Serve the streamable-HTTP transport on this address instead of stdio (experimental)",
        dependsOn: ["--token-file", "--tls-cert", "--tls-key"],
        args: { name: "address" },
      },
      {
        name: "--allow-mutations",
        description:
          "Register the write tools (apply, start, stop, scaffold_connector, scaffold_processor)",
        isDangerous: true,
      },
      {
        name: "--token-file",
        description: "File containing the bearer token --http requires",
        args: { name: "file", template: filepaths },
      },
      {
        name: "--tls-cert",
        description: "TLS certificate file for --http",
        args: { name: "file", template: filepaths },
      },
      {
        name: "--tls-key",
        description: "TLS key file for --http",
        args: { name: "file", template: filepaths },
      },
      {
        name: "--api-address",
        description:
          "GRPC address of a running Conduit, dialed by the inspect/start/stop tools",
        args: { name: "address" },
      },
      {
        name: "--api-token-file",
        description: "File containing the bearer token --api-address requires",
        args: { name: "file", template: filepaths },
      },
    ],
  },
  {
    name: "migrate",
    description: "Migrate connectors from other systems to Conduit pipelines",
    hidden: true,
    subcommands: [
      {
        name: "kafka-connect",
        description:
          "Translate Kafka Connect connectors into Conduit pipelines and a compatibility report",
        args: {
          name: "input",
          description: "Connector config files or directories, or - for stdin",
          isVariadic: true,
          template: [filepaths, folders],
        },
        options: [
          {
            name: "--out",
            description: "Output directory",
            args: {
              name: "dir",
              template: folders,
              default: "./conduit-migration",
            },
          },
          force("Write into a non-empty --out directory, overwriting files"),
          {
            name: "--dry-run",
            description: "Produce the report only and write no files",
          },
          {
            name: "--worker",
            description:
              "Kafka Connect worker properties file supplying defaults",
            args: { name: "file", template: filepaths },
          },
          {
            name: "--format",
            description: "Input format instead of detection",
            args: {
              name: "format",
              suggestions: ["properties", "json", "rest-export"],
            },
          },
          {
            name: "--strict",
            description: "Also fail on approximated entries and accepted gaps",
          },
          {
            name: "--accept-gaps",
            description:
              "Do not fail on blocking entries; record them as accepted gaps",
          },
          {
            name: "--verbose",
            description: "Also list keys that were translated with no remark",
          },
          quiet,
          noColor,
          json,
        ],
      },
    ],
  },
  {
    name: "open",
    description: "Open in a web browser",
    subcommands: [
      {
        name: ["docs", "documentation"],
        description: "Open Conduit documentation in a web browser",
      },
    ],
  },
  {
    name: ["pipelines", "pipeline"],
    description: "Initialize and manage pipelines",
    subcommands: [
      {
        name: "init",
        description:
          "Initialize a pipeline via flags, a vendored template, or a demo pipeline",
        args: { name: "pipeline-name", isOptional: true },
        options: [
          {
            name: "--source",
            description: "Source connector (any built-in connector)",
            exclusiveOn: ["--template"],
            args: {
              name: "connector",
              default: "generator",
              suggestions: ["file", "generator", "kafka", "postgres", "s3"],
            },
          },
          {
            name: "--destination",
            description: "Destination connector (any built-in connector)",
            exclusiveOn: ["--template"],
            args: {
              name: "connector",
              default: "log",
              suggestions: ["file", "kafka", "log", "postgres", "s3"],
            },
          },
          {
            name: "--pipelines.path",
            description: "Path where the pipeline will be saved",
            args: { name: "dir", template: folders, default: "./pipelines" },
          },
          force("Overwrite the pipeline file if one already exists"),
          {
            name: "--dry-run",
            description: "Print the pipeline configuration without writing it",
          },
          {
            name: "--template",
            description:
              "Scaffold from a named vendored pipeline template ('list' to enumerate)",
            exclusiveOn: ["--source", "--destination"],
            args: {
              name: "template",
              suggestions: [
                "list",
                "generator-log",
                "generator-file",
                "postgres-s3",
                "postgres-cdc-kafka",
                "postgres-pgvector-rag",
              ],
            },
          },
          json,
        ],
      },
      listCmd("List existing Conduit pipelines"),
      describeCmd("Describe an existing pipeline", "pipeline-id", pipelineIds),
      {
        name: "inspect",
        description:
          "Inspect a running pipeline's live status and per-stage state",
        args: pipelineId,
        options: [json],
      },
      {
        name: "validate",
        description: "Validate pipeline configuration files",
        args: pipelinePath,
        options: [quiet, noColor, archV2, json],
      },
      {
        name: "lint",
        description:
          "Lint pipeline configuration files (validate + advisory warnings)",
        args: pipelinePath,
        options: [
          {
            name: "--strict",
            description: "Treat advisory warnings as failures (exit 2)",
          },
          quiet,
          noColor,
          archV2,
          json,
        ],
      },
      {
        name: "dry-run",
        description:
          "Show the enriched pipeline graph 'conduit run' would load, without running it",
        args: pipelinePath,
        options: [
          {
            name: "--resolve-plugins",
            description:
              "Check that referenced builtin plugins exist (default: true)",
          },
          quiet,
          noColor,
          archV2,
          json,
        ],
      },
      {
        name: "deploy",
        description:
          "Preview (and optionally apply) the changes needed to deploy a pipeline config file",
        args: configFile,
        options: [
          ...configFlags,
          {
            name: "--apply",
            description: "Compute the plan and apply it in one call",
          },
          yes("With --apply, skip the confirmation prompt"),
          quiet,
          noColor,
          json,
        ],
      },
      {
        name: "apply",
        description:
          "Apply the changes needed to deploy a pipeline config file",
        args: configFile,
        options: [
          ...configFlags,
          {
            name: "--plan-hash",
            description:
              "The hash from 'conduit pipelines deploy' to apply (required unless --yes)",
            args: { name: "hash" },
          },
          yes("Apply the freshly recomputed plan without --plan-hash"),
          noColor,
          json,
        ],
      },
      {
        name: "repair",
        description:
          "Preview (and optionally apply) machine-appliable fixes for a pipeline config file",
        args: configFile,
        options: [
          {
            name: "--apply",
            description: "Apply the plan instead of only previewing it",
          },
          {
            name: "--plan-hash",
            description:
              "The hash from a prior 'repair' read to apply (required with --apply unless --yes)",
            args: { name: "hash" },
          },
          yes("With --apply, apply the freshly recomputed plan directly"),
          {
            name: "--fix",
            description: "Apply only the fix at this configPath",
            isRepeatable: true,
            args: { name: "config-path" },
          },
          {
            name: "--escalate",
            description:
              "Permit applying an explicitly --fix-selected data-path-adjacent fix",
            isDangerous: true,
          },
          noColor,
          json,
        ],
      },
      {
        name: "start",
        description: "Start a pipeline registered in a running Conduit",
        args: pipelineId,
        options: [json],
      },
      {
        name: "stop",
        description: "Stop a pipeline registered in a running Conduit",
        args: pipelineId,
        options: [force("Skip graceful drain and stop immediately"), json],
      },
      {
        name: "dev",
        description:
          "Run Conduit with the hot-reload dev watcher (alias for 'conduit run --dev')",
        args: { name: "dir", isOptional: true, template: folders },
        options: configFlags,
      },
    ],
  },
  {
    name: ["processors", "processor"],
    description: "Manage Processors",
    subcommands: [
      listCmd("List existing Conduit processors"),
      describeCmd(
        "Describe an existing processor",
        "processor-id",
        listed("processors", "processors")
      ),
      newCmd("processor", "Scaffold a new Go processor", ["go"]),
    ],
  },
  pluginsGroup("processor", [
    {
      name: "install",
      description:
        "Install a standalone WASM processor from the registry index",
      args: {
        name: "name[@version]",
        description: "Processor name, e.g. ai.embed or ai.embed@0.1.0",
        isOptional: true,
      },
      options: [...configFlags, ...installFlags, json],
    },
    uninstallCmd("Remove an installed standalone WASM processor", "Processor"),
  ]),
  {
    name: "quickstart",
    description: "Run a demo pipeline to see Conduit working in under a minute",
    options: [
      {
        name: "--json",
        description:
          "Emit logs and records as JSON instead of human-readable text",
      },
    ],
  },
  { name: "version", description: "Show the current version of Conduit" },
  { name: "run", description: "Run Conduit", options: runFlags },
];

// cobra's `help <command>` walks the same tree.
const helpTree = (cmds: Fig.Subcommand[]): Fig.Subcommand[] =>
  cmds
    .filter((c) => !c.hidden)
    .map(({ name, description, subcommands }) => ({
      name,
      description,
      subcommands: subcommands && helpTree(subcommands),
    }));

const completionSpec: Fig.Spec = {
  name: "conduit",
  description: "Conduit data streaming CLI",
  subcommands: [
    ...subcommands,
    {
      name: "help",
      description: "Help about any command",
      subcommands: helpTree(subcommands),
    },
  ],
  options: [
    {
      name: ["-v", "--version"],
      description: "Show the current Conduit version",
    },
    {
      name: "--api.grpc.address",
      description: "Address where Conduit is running",
      isPersistent: true,
      args: { name: "address" },
    },
    {
      name: "--api.token-file",
      description:
        "File containing the API bearer token (or set CONDUIT_API_TOKEN / CONDUIT_API_TOKEN_FILE)",
      isPersistent: true,
      args: { name: "file", template: filepaths },
    },
    {
      name: "--config.path",
      description: "Path to the configuration file",
      isPersistent: true,
      args: { name: "file", template: filepaths, default: "./conduit.yaml" },
    },
  ],
};
export default completionSpec;
