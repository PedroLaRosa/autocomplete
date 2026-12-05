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

const optAsync: Fig.Option = {
  name: "--async",
  description:
    "Return immediately, without waiting for the operation in progress to complete",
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

const optBucket: Fig.Option = {
  name: "--bucket",
  description: "The bucket id of the dataset resource",
  args: {
    name: "BUCKET",
    description: "String",
  },
};

const optBucket2: Fig.Option = {
  name: "--bucket",
  description: "The bucket id of the link resource",
  args: {
    name: "BUCKET",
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

const optDataset: Fig.Option = {
  name: "--dataset",
  description: "The dataset id of the link resource",
  args: {
    name: "DATASET",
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
  description:
    "ID of the location or fully qualified identifier for the location",
  priority: 100,
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation2: Fig.Option = {
  name: "--location",
  description: "The location id of the bucket resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation3: Fig.Option = {
  name: "--location",
  description: "The location id of the dataset resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation4: Fig.Option = {
  name: "--location",
  description: "The location id of the link resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation5: Fig.Option = {
  name: "--location",
  description: "The location id of the traceScope resource",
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

const optNoAsync: Fig.Option = {
  name: "--no-async",
  description:
    "Return immediately, without waiting for the operation in progress to complete",
  hidden: true,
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
  name: "observability",
  description: "Manage Observability resources",
  subcommands: [
    {
      name: "buckets",
      description:
        "Commands to create, read, update, and delete Observability Buckets",
      subcommands: [
        {
          name: "create",
          description: "Create a bucket",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--cmek-settings-kms-key",
              description:
                "The resource name for the configured Cloud KMS key. The format is:",
              args: {
                name: "CMEK_SETTINGS_KMS_KEY",
                description: "String",
              },
            },
            optConfiguration,
            {
              name: "--description",
              description: "Description of the bucket",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description: "User friendly display name",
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
            optNoAsync,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BUCKET",
            description:
              "ID of the bucket or fully qualified identifier for the bucket",
          },
        },
        {
          name: "datasets",
          description:
            "Commands to create, read, update, and delete Datasets within Observability Buckets",
          subcommands: [
            {
              name: "describe",
              description: "Describe datasets",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optBucket,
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
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "DATASET",
                description:
                  "ID of the dataset or fully qualified identifier for the dataset",
              },
            },
            {
              name: "links",
              description:
                "Commands to create, read, update, and delete Links within Datasets",
              subcommands: [
                {
                  name: "create",
                  description: "Create links",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optAsync,
                    optBillingProject,
                    optBucket2,
                    optConfiguration,
                    optDataset,
                    {
                      name: "--description",
                      description: "Description of the link",
                      args: {
                        name: "DESCRIPTION",
                        description: "String",
                      },
                    },
                    {
                      name: "--display-name",
                      description: "A user friendly display name",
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
                    optLocation4,
                    optLogHttp,
                    optNoAsync,
                    optProject,
                    optQuiet,
                    optTraceToken,
                    optUserOutputEnabled,
                    optVerbosity,
                  ],
                  args: {
                    name: "LINK",
                    description:
                      "ID of the link or fully qualified identifier for the link",
                  },
                },
                {
                  name: "delete",
                  description: "Delete links",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optAsync,
                    optBillingProject,
                    optBucket2,
                    optConfiguration,
                    optDataset,
                    optFlagsFile,
                    optFlatten,
                    optFormat,
                    {
                      name: "--help",
                      description: "Display detailed help",
                    },
                    optImpersonateServiceAccount,
                    optLocation4,
                    optLogHttp,
                    optNoAsync,
                    optProject,
                    optQuiet,
                    optTraceToken,
                    optUserOutputEnabled,
                    optVerbosity,
                  ],
                  args: {
                    name: "LINK",
                    description:
                      "ID of the link or fully qualified identifier for the link",
                  },
                },
                {
                  name: "describe",
                  description: "Describe links",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optBillingProject,
                    optBucket2,
                    optConfiguration,
                    optDataset,
                    optFlagsFile,
                    optFlatten,
                    optFormat,
                    {
                      name: "--help",
                      description: "Display detailed help",
                    },
                    optImpersonateServiceAccount,
                    optLocation4,
                    optLogHttp,
                    optProject,
                    optQuiet,
                    optTraceToken,
                    optUserOutputEnabled,
                    optVerbosity,
                  ],
                  args: {
                    name: "LINK",
                    description:
                      "ID of the link or fully qualified identifier for the link",
                  },
                },
                {
                  name: "list",
                  description: "List links",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optBillingProject,
                    optBucket,
                    optConfiguration,
                    {
                      name: "--dataset",
                      description:
                        "ID of the dataset or fully qualified identifier for the dataset",
                      priority: 100,
                      args: {
                        name: "DATASET",
                        description: "String",
                      },
                    },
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
                  description: "Update links",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optAsync,
                    optBillingProject,
                    optBucket2,
                    optConfiguration,
                    optDataset,
                    {
                      name: "--description",
                      description: "Description of the link",
                      args: {
                        name: "DESCRIPTION",
                        description: "String",
                      },
                    },
                    {
                      name: "--display-name",
                      description: "A user friendly display name",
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
                    optLocation4,
                    optLogHttp,
                    optNoAsync,
                    optProject,
                    optQuiet,
                    optTraceToken,
                    optUserOutputEnabled,
                    optVerbosity,
                  ],
                  args: {
                    name: "LINK",
                    description:
                      "ID of the link or fully qualified identifier for the link",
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
              name: "list",
              description: "List datasets",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--bucket",
                  description:
                    "ID of the bucket or fully qualified identifier for the bucket",
                  priority: 100,
                  args: {
                    name: "BUCKET",
                    description: "String",
                  },
                },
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
                {
                  name: "--no-show-deleted",
                  description:
                    "If true, then the response will include deleted datasets",
                  hidden: true,
                },
                optNoUri,
                optPageSize,
                optProject,
                optQuiet,
                {
                  name: "--show-deleted",
                  description:
                    "If true, then the response will include deleted datasets",
                },
                optSortBy,
                optTraceToken,
                optUri,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "views",
              description: "Commands to read Views within Datasets",
              subcommands: [
                {
                  name: "describe",
                  description: "Describe views",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optBillingProject,
                    {
                      name: "--bucket",
                      description: "The bucket id of the view resource",
                      args: {
                        name: "BUCKET",
                        description: "String",
                      },
                    },
                    optConfiguration,
                    {
                      name: "--dataset",
                      description: "The dataset id of the view resource",
                      args: {
                        name: "DATASET",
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
                      name: "--location",
                      description: "The location id of the view resource",
                      args: {
                        name: "LOCATION",
                        description: "String",
                      },
                    },
                    optLogHttp,
                    optProject,
                    optQuiet,
                    optTraceToken,
                    optUserOutputEnabled,
                    optVerbosity,
                  ],
                  args: {
                    name: "VIEW",
                    description:
                      "ID of the view or fully qualified identifier for the view",
                  },
                },
                {
                  name: "list",
                  description: "List views",
                  options: [
                    optAccessTokenFile,
                    optAccount,
                    optBillingProject,
                    optBucket,
                    optConfiguration,
                    {
                      name: "--dataset",
                      description:
                        "ID of the dataset or fully qualified identifier for the dataset",
                      priority: 100,
                      args: {
                        name: "DATASET",
                        description: "String",
                      },
                    },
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
                    optProject,
                    optQuiet,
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
          name: "describe",
          description: "Describe buckets",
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
            name: "BUCKET",
            description:
              "ID of the bucket or fully qualified identifier for the bucket",
          },
        },
        {
          name: "list",
          description: "List buckets",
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
            optLocation,
            optLogHttp,
            {
              name: "--no-show-deleted",
              description:
                "If true, then the response will include deleted buckets",
              hidden: true,
            },
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            {
              name: "--show-deleted",
              description:
                "If true, then the response will include deleted buckets",
            },
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update a bucket",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--clear-cmek-settings",
              description: "Set bucket.cmekSettings back to default value",
            },
            {
              name: "--cmek-settings-kms-key",
              description:
                "The resource name for the configured Cloud KMS key. The format is:",
              args: {
                name: "CMEK_SETTINGS_KMS_KEY",
                description: "String",
              },
            },
            optConfiguration,
            {
              name: "--description",
              description: "Description of the bucket",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description: "User friendly display name",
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
            optNoAsync,
            {
              name: "--no-clear-cmek-settings",
              description: "Set bucket.cmekSettings back to default value",
              hidden: true,
            },
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BUCKET",
            description:
              "ID of the bucket or fully qualified identifier for the bucket",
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
      name: "scopes",
      description: "Manage Scope resources",
      subcommands: [
        {
          name: "describe",
          description: "Describe scopes",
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
            {
              name: "--location",
              description: "The location id of the scope resource",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SCOPE",
            description:
              "ID of the scope or fully qualified identifier for the scope",
          },
        },
        {
          name: "update",
          description: "Update scopes",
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
            {
              name: "--location",
              description: "The location id of the scope resource",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--log-scope",
              description:
                "The full resource name of the `LogScope`. For example:",
              args: {
                name: "LOG_SCOPE",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            {
              name: "--trace-scope",
              description:
                "The resource name of the `TraceScope`. For example:",
              args: {
                name: "TRACE_SCOPE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SCOPE",
            description:
              "ID of the scope or fully qualified identifier for the scope",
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
      name: "settings",
      description: "Manage Observability settings",
      subcommands: [
        {
          name: "describe",
          description: "Show details of Observability settings on a resource",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "The id of the folder",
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
            optLocation,
            optLogHttp,
            {
              name: "--organization",
              description: "The id of the organization",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description:
            "Update Observability settings configured on a project, folder, or organization",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--default-storage-location",
              description: "Updated default storage location",
              args: {
                name: "DEFAULT_STORAGE_LOCATION",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "The id of the folder",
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
            {
              name: "--kms-key-name",
              description: "Updated kms key name",
              args: {
                name: "KMS_KEY_NAME",
                description: "String",
              },
            },
            optLocation,
            optLogHttp,
            optNoAsync,
            {
              name: "--organization",
              description: "The id of the organization",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optTraceToken,
            {
              name: "--update-mask",
              description:
                "Comma-separated string containing list of fields to be updated",
              args: {
                name: "UPDATE_MASK",
                description: "String",
              },
            },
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
      name: "trace-scopes",
      description: "Commands to create, read, update, and delete TraceScopes",
      subcommands: [
        {
          name: "create",
          description: "Create traceScopes",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--description",
              description: "Describes this trace scope",
              args: {
                name: "DESCRIPTION",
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
            optLocation5,
            optLogHttp,
            optProject,
            optQuiet,
            {
              name: "--resource-names",
              description:
                "Names of the projects that are included in this trace scope",
              priority: 100,
              args: {
                name: "RESOURCE_NAMES",
                description: "List",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "TRACE_SCOPE",
            description:
              "ID of the traceScope or fully qualified identifier for the traceScope",
          },
        },
        {
          name: "delete",
          description: "Delete traceScopes",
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
            optLocation5,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "TRACE_SCOPE",
            description:
              "ID of the traceScope or fully qualified identifier for the traceScope",
          },
        },
        {
          name: "describe",
          description: "Describe traceScopes",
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
            optLocation5,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "TRACE_SCOPE",
            description:
              "ID of the traceScope or fully qualified identifier for the traceScope",
          },
        },
        {
          name: "list",
          description: "List traceScopes",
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
            optLocation,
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
          description: "Update traceScopes",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--description",
              description: "Describes this trace scope",
              args: {
                name: "DESCRIPTION",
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
            optLocation5,
            optLogHttp,
            optProject,
            optQuiet,
            {
              name: "--resource-names",
              description:
                "Names of the projects that are included in this trace scope",
              args: {
                name: "RESOURCE_NAMES",
                description: "List",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "TRACE_SCOPE",
            description:
              "ID of the traceScope or fully qualified identifier for the traceScope",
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
