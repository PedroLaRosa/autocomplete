const optAccessTokenFile: Fig.Option = {
  name: "--access-token-file",
  description:
    "A file path to read the access token. This flag is used to authenticate `gcloud` with an access token. Any existing credentials for the active account will be ignored. The file should only contain an access token with no other information. Overrides the default *auth/access_token_file* property value for this command invocation",
  args: {
    name: "ACCESS_TOKEN_FILE",
    description: "String",
    template: "filepaths",
  },
};

const optAccount: Fig.Option = {
  name: "--account",
  description:
    "Google Cloud user account to use for invocation. Overrides the default *core/account* property value for this command invocation",
  args: {
    name: "ACCOUNT",
    description: "String",
  },
};

const optBillingProject: Fig.Option = {
  name: "--billing-project",
  description:
    "The Google Cloud project that will be charged quota for operations performed in `gcloud`. You can use this flag to specify the billing project when you need to operate on one project, but need quota against a different project. If both `billing/quota_project` and `--billing-project` are specified, `--billing-project` takes precedence. Run `$ gcloud config set --help` to see more information about `billing/quota_project`",
  args: {
    name: "BILLING_PROJECT",
    description: "String",
  },
};

const optConfiguration: Fig.Option = {
  name: "--configuration",
  description:
    "Named configuration to use for this command invocation. To set the equivalent of this flag for a terminal session, you can also use the CLOUDSDK_ACTIVE_CONFIG_NAME environment variable. For more information on how to use configurations, run: `gcloud topic configurations`",
  args: {
    name: "CONFIGURATION",
    description: "String",
  },
};

const optFilter: Fig.Option = {
  name: "--filter",
  description:
    "Apply a Boolean filter _EXPRESSION_ to each resource item to be listed. If the expression evaluates `True`, then that item is listed. For more details and examples of filter expressions, run $ gcloud topic filters. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
  args: {
    name: "EXPRESSION",
    description: "String",
  },
};

const optFlagsFile: Fig.Option = {
  name: "--flags-file",
  description:
    "A YAML or JSON file that specifies a *--flag*:*value* dictionary. Useful for specifying complex flag values with special characters that work with any command interpreter. Additionally, each *--flags-file* arg is replaced by its constituent flags. See $ gcloud topic flags-file for more information",
  args: {
    name: "YAML_FILE",
    description: "String",
    template: "filepaths",
  },
};

const optFlatten: Fig.Option = {
  name: "--flatten",
  description:
    "Flatten output resource slices in _KEY_ into separate records for each item in each slice. Multiple keys and slices may be specified. This also flattens keys for *--format* and *--filter*. For example, *--flatten=abc.def* flattens *abc.def[].ghi* references to *abc.def.ghi*. A resource record containing *abc.def[]* with N elements will expand to N records in the flattened output. This allows you to specify what `resource-key` the `filter` will operate on. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
  args: {
    name: "KEY",
    description: "List",
  },
};

const optFormat: Fig.Option = {
  name: "--format",
  description:
    "Sets the format for printing command output resources. The default is a command-specific human-friendly output format. If both `core/format` and `--format` are specified, `--format` takes precedence. `--format` and `core/format` both take precedence over `core/default_format`. The supported formats are limited to: `config`, `csv`, `default`, `diff`, `disable`, `flattened`, `get`, `json`, `list`, `multi`, `none`, `object`, `table`, `text`, `value`, `yaml`. For more details run $ gcloud topic formats. Run `$ gcloud config set --help` to see more information about `core/format`",
  args: {
    name: "FORMAT",
    description: "String",
  },
};

const optImpersonateServiceAccount: Fig.Option = {
  name: "--impersonate-service-account",
  description:
    "All API requests for this `gcloud` invocation, instead of using the currently selected account, will be made as the given service account or target service account in an impersonation delegation chain. You can specify either a single service account as the impersonator, or a comma-separated list of service accounts to create an impersonation delegation chain. The impersonation is done without needing to create, download, or activate a key for the service account(s)",
  args: {
    name: "SERVICE_ACCOUNT_EMAILS",
    description: "String",
  },
};

const optLimit: Fig.Option = {
  name: "--limit",
  description:
    "Maximum number of resources to list. The default is *unlimited*. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
  args: {
    name: "LIMIT",
  },
};

const optLocation: Fig.Option = {
  name: "--location",
  description: "The location of the lineage_event",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation2: Fig.Option = {
  name: "--location",
  description: "The location of the process",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation3: Fig.Option = {
  name: "--location",
  description: "The location of the run",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLogHttp: Fig.Option = {
  name: "--log-http",
  description:
    "Log all HTTP server requests and responses to stderr. Overrides the default *core/log_http* property value for this command invocation",
};

const optNoUri: Fig.Option = {
  name: "--no-uri",
  description:
    "Print a list of resource URIs instead of the default output, and change the command output to a list of URIs. If this flag is used with *--format*, the formatting is applied on this URI list. To display URIs alongside other keys instead, use the *uri()* transform",
  hidden: true,
};

const optPageSize: Fig.Option = {
  name: "--page-size",
  description:
    "Some services group resource list output into pages. This flag specifies the maximum number of resources per page. The default is determined by the service if it supports paging, otherwise it is *unlimited* (no paging). Paging may be applied before or after *--filter* and *--limit* depending on the service",
  args: {
    name: "PAGE_SIZE",
  },
};

const optProcess: Fig.Option = {
  name: "--process",
  description: "The name of the process",
  args: {
    name: "PROCESS",
    description: "String",
  },
};

const optProject: Fig.Option = {
  name: "--project",
  description:
    "The Google Cloud project ID to use for this invocation. If omitted, then the current project is assumed; the current project can be listed using `gcloud config list --format='text(core.project)'` and can be set using `gcloud config set project PROJECTID`",
  args: {
    name: "PROJECT_ID",
    description: "String",
  },
};

const optQuiet: Fig.Option = {
  name: "--quiet",
  description:
    "Disable all interactive prompts when running `gcloud` commands. If input is required, defaults will be used, or an error will be raised",
};

const optRun: Fig.Option = {
  name: "--run",
  description: "The name of the run",
  args: {
    name: "RUN",
    description: "String",
  },
};

const optSortBy: Fig.Option = {
  name: "--sort-by",
  description:
    "Comma-separated list of resource field key names to sort by. The default order is ascending. Prefix a field with ``~'' for descending order on that field. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
  args: {
    name: "FIELD",
    description: "List",
  },
};

const optTraceToken: Fig.Option = {
  name: "--trace-token",
  description:
    "Token used to route traces of service requests for investigation of issues. Overrides the default *core/trace_token* property value for this command invocation",
  args: {
    name: "TRACE_TOKEN",
    description: "String",
  },
};

const optUri: Fig.Option = {
  name: "--uri",
  description:
    "Print a list of resource URIs instead of the default output, and change the command output to a list of URIs. If this flag is used with *--format*, the formatting is applied on this URI list. To display URIs alongside other keys instead, use the *uri()* transform",
};

const optUserOutputEnabled: Fig.Option = {
  name: "--user-output-enabled",
  description:
    "Print user intended output to the console. Overrides the default *core/user_output_enabled* property value for this command invocation. Use *--no-user-output-enabled* to disable",
};

const optVerbosity: Fig.Option = {
  name: "--verbosity",
  description:
    "Sets the verbosity level for this command invocation. This overrides the default verbosity level and the configured `core/verbosity` property. _VERBOSITY_ must be one of: *debug*, *info*, *warning*, *error*, *critical*, *none*",
  args: {
    name: "VERBOSITY",
    description: "String",
    suggestions: ["debug", "info", "warning", "error", "critical", "none"],
  },
};

const completionSpec: Fig.Spec = {
  name: "datalineage",
  description: "Manage Google Cloud Data Lineage resources",
  subcommands: [
    {
      name: "config",
      description: "Manage Data Lineage configurations",
      subcommands: [
        {
          name: "describe",
          description: "Describe Data Lineage configuration",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder ID",
              args: {
                name: "FOLDER",
                description: "String",
              },
            },
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLogHttp,
            {
              name: "--organization",
              description: "Organization ID",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            {
              name: "--project",
              description:
                "Project ID or number. If none of --project, --folder, or --organization are provided, the current project will be used",
              args: {
                name: "PROJECT",
                description: "String",
              },
            },
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update Data Lineage configuration",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            {
              name: "--config",
              description:
                "Inline JSON/YAML config or path to a file containing it",
              priority: 100,
              args: {
                name: "CONFIG",
                description: "String",
              },
            },
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder ID",
              args: {
                name: "FOLDER",
                description: "String",
              },
            },
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLogHttp,
            {
              name: "--organization",
              description: "Organization ID",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            {
              name: "--project",
              description:
                "Project ID or number. If none of --project, --folder, or --organization are provided, the current project will be used",
              args: {
                name: "PROJECT",
                description: "String",
              },
            },
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
      ],
      options: [
        optAccessTokenFile,
        optAccount,
        optBillingProject,
        optConfiguration,
        optFlagsFile,
        optFlatten,
        optFormat,
        {
          name: "--help",
          description: "Display detailed help",
        },
        optImpersonateServiceAccount,
        optLogHttp,
        optProject,
        optQuiet,
        optTraceToken,
        optUserOutputEnabled,
        optVerbosity,
      ],
    },
    {
      name: "lineage-events",
      description: "Manage Data Lineage events",
      subcommands: [
        {
          name: "create",
          description: "Create a Data Lineage event",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--end-time",
              description: "The end time of the lineage event",
              args: {
                name: "END_TIME",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--links",
              description:
                "A list of source-target links representing data lineage",
              args: {
                name: "LINKS",
              },
            },
            optLocation,
            optLogHttp,
            optProcess,
            optProject,
            optQuiet,
            optRun,
            {
              name: "--start-time",
              description: "The start time of the lineage event",
              priority: 100,
              args: {
                name: "START_TIME",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "LINEAGE_EVENT",
            description:
              "ID of the lineage_event or fully qualified identifier for the lineage_event",
          },
        },
        {
          name: "delete",
          description: "Delete a Data Lineage event",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation,
            optLogHttp,
            optProcess,
            optProject,
            optQuiet,
            optRun,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "LINEAGE_EVENT",
            description:
              "ID of the lineage_event or fully qualified identifier for the lineage_event",
          },
        },
        {
          name: "describe",
          description: "Describe a Data Lineage event",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation,
            optLogHttp,
            optProcess,
            optProject,
            optQuiet,
            optRun,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "LINEAGE_EVENT",
            description:
              "ID of the lineage_event or fully qualified identifier for the lineage_event",
          },
        },
        {
          name: "list",
          description: "List Data Lineage events",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLimit,
            optLocation3,
            optLogHttp,
            optNoUri,
            optPageSize,
            optProcess,
            optProject,
            optQuiet,
            {
              name: "--run",
              description:
                "ID of the run or fully qualified identifier for the run",
              priority: 100,
              args: {
                name: "RUN",
                description: "String",
              },
            },
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
      ],
      options: [
        optAccessTokenFile,
        optAccount,
        optBillingProject,
        optConfiguration,
        optFlagsFile,
        optFlatten,
        optFormat,
        {
          name: "--help",
          description: "Display detailed help",
        },
        optImpersonateServiceAccount,
        optLogHttp,
        optProject,
        optQuiet,
        optTraceToken,
        optUserOutputEnabled,
        optVerbosity,
      ],
    },
    {
      name: "processes",
      description: "Manage Data Lineage processes",
      subcommands: [
        {
          name: "create",
          description: "Create a Data Lineage process",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--attributes",
              description: "Additional attributes for the process",
              args: {
                name: "ATTRIBUTES",
              },
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--display-name",
              description: "A human-readable name for the process",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation2,
            optLogHttp,
            {
              name: "--origin-name",
              description:
                "The name of the origin (e.g. the application or pipeline name)",
              args: {
                name: "ORIGIN_NAME",
                description: "String",
              },
            },
            {
              name: "--origin-source-type",
              description:
                "Type of the source. Use of a source type other than `custom` for process creation or updating is highly discouraged. It might be restricted in the future without notice. There will be increase in cost if you use any of the source types other than `custom`. _ORIGIN_SOURCE_TYPE_ must be one of: *bigquery*, *composer*, *custom*, *dataflow*, *dataproc*, *data-fusion*, *looker-core*, *looker-studio*, *source-type-unspecified*, *vertex-ai*",
              args: {
                name: "ORIGIN_SOURCE_TYPE",
                suggestions: [
                  "bigquery",
                  "composer",
                  "custom",
                  "dataflow",
                  "dataproc",
                  "data-fusion",
                  "looker-core",
                  "looker-studio",
                  "source-type-unspecified",
                  "vertex-ai",
                ],
              },
            },
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PROCESS",
            description:
              "ID of the process or fully qualified identifier for the process",
          },
        },
        {
          name: "delete",
          description: "Delete a Data Lineage process",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--async",
              description:
                "Return immediately, without waiting for the operation in progress to complete",
            },
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation2,
            optLogHttp,
            {
              name: "--no-async",
              description:
                "Return immediately, without waiting for the operation in progress to complete",
              hidden: true,
            },
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PROCESS",
            description:
              "ID of the process or fully qualified identifier for the process",
          },
        },
        {
          name: "describe",
          description: "Describe a Data Lineage process",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PROCESS",
            description:
              "ID of the process or fully qualified identifier for the process",
          },
        },
        {
          name: "list",
          description: "List Data Lineage processes",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLimit,
            {
              name: "--location",
              description:
                "ID of the location or fully qualified identifier for the location",
              priority: 100,
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update a data lineage process",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--attributes",
              description:
                "The new attributes of the process. This will replace any existing attributes",
              args: {
                name: "ATTRIBUTES",
              },
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--display-name",
              description: "The new display name of the process",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PROCESS",
            description:
              "ID of the process or fully qualified identifier for the process",
          },
        },
      ],
      options: [
        optAccessTokenFile,
        optAccount,
        optBillingProject,
        optConfiguration,
        optFlagsFile,
        optFlatten,
        optFormat,
        {
          name: "--help",
          description: "Display detailed help",
        },
        optImpersonateServiceAccount,
        optLogHttp,
        optProject,
        optQuiet,
        optTraceToken,
        optUserOutputEnabled,
        optVerbosity,
      ],
    },
    {
      name: "runs",
      description: "Manage Data Lineage runs",
      subcommands: [
        {
          name: "create",
          description: "Create a data lineage run",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--attributes",
              description: "Additional attributes for the run",
              args: {
                name: "ATTRIBUTES",
              },
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--display-name",
              description: "The display name of the run",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            {
              name: "--end-time",
              description: "The end time of the run",
              args: {
                name: "END_TIME",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation3,
            optLogHttp,
            optProcess,
            optProject,
            optQuiet,
            {
              name: "--start-time",
              description: "The start time of the run",
              priority: 100,
              args: {
                name: "START_TIME",
                description: "String",
              },
            },
            {
              name: "--state",
              description:
                "The state of the run. _STATE_ must be one of: *aborted*, *completed*, *failed*, *started*, *unknown*",
              priority: 100,
              args: {
                name: "STATE",
                suggestions: [
                  "aborted",
                  "completed",
                  "failed",
                  "started",
                  "unknown",
                ],
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "RUN",
            description:
              "ID of the run or fully qualified identifier for the run",
          },
        },
        {
          name: "delete",
          description: "Delete a Data Lineage run",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--async",
              description:
                "Return immediately, without waiting for the operation in progress to complete",
            },
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation3,
            optLogHttp,
            {
              name: "--no-async",
              description:
                "Return immediately, without waiting for the operation in progress to complete",
              hidden: true,
            },
            optProcess,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "RUN",
            description:
              "ID of the run or fully qualified identifier for the run",
          },
        },
        {
          name: "describe",
          description: "Describe a Data Lineage run",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation3,
            optLogHttp,
            optProcess,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "RUN",
            description:
              "ID of the run or fully qualified identifier for the run",
          },
        },
        {
          name: "list",
          description: "List Data Lineage runs",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLimit,
            optLocation2,
            optLogHttp,
            optNoUri,
            optPageSize,
            {
              name: "--process",
              description:
                "ID of the process or fully qualified identifier for the process",
              priority: 100,
              args: {
                name: "PROCESS",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update a data lineage run",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--attributes",
              description:
                "The new attributes of the run. This will replace any existing attributes",
              args: {
                name: "ATTRIBUTES",
              },
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--display-name",
              description: "The new display name of the run",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            {
              name: "--end-time",
              description: "The end time of the run",
              args: {
                name: "END_TIME",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation3,
            optLogHttp,
            optProcess,
            optProject,
            optQuiet,
            {
              name: "--state",
              description:
                "The new state of the run. _STATE_ must be one of: *aborted*, *completed*, *failed*, *started*, *unknown*",
              args: {
                name: "STATE",
                suggestions: [
                  "aborted",
                  "completed",
                  "failed",
                  "started",
                  "unknown",
                ],
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "RUN",
            description:
              "ID of the run or fully qualified identifier for the run",
          },
        },
      ],
      options: [
        optAccessTokenFile,
        optAccount,
        optBillingProject,
        optConfiguration,
        optFlagsFile,
        optFlatten,
        optFormat,
        {
          name: "--help",
          description: "Display detailed help",
        },
        optImpersonateServiceAccount,
        optLogHttp,
        optProject,
        optQuiet,
        optTraceToken,
        optUserOutputEnabled,
        optVerbosity,
      ],
    },
  ],
  options: [
    optAccessTokenFile,
    optAccount,
    optBillingProject,
    optConfiguration,
    optFlagsFile,
    optFlatten,
    optFormat,
    {
      name: "--help",
      description: "Display detailed help",
    },
    optImpersonateServiceAccount,
    optLogHttp,
    optProject,
    optQuiet,
    optTraceToken,
    optUserOutputEnabled,
    optVerbosity,
  ],
};

export default completionSpec;
