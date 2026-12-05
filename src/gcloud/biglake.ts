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

const optCatalog: Fig.Option = {
  name: "--catalog",
  description: "Name of the Hive catalog to use",
  args: {
    name: "CATALOG",
    description: "String",
  },
};

const optCatalog2: Fig.Option = {
  name: "--catalog",
  description: "The Hive Catalog for the resource",
  args: {
    name: "CATALOG",
    description: "String",
  },
};

const optCatalog3: Fig.Option = {
  name: "--catalog",
  description: "The Iceberg Catalog for the resource",
  args: {
    name: "CATALOG",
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

const optDatabase: Fig.Option = {
  name: "--database",
  description: "The Hive Database for the resource",
  args: {
    name: "DATABASE",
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

const optLogHttp: Fig.Option = {
  name: "--log-http",
  description:
    "Log all HTTP server requests and responses to stderr. Overrides the default *core/log_http* property value for this command invocation",
};

const optNamespace: Fig.Option = {
  name: "--namespace",
  description: "The Iceberg Namespace for the resource",
  args: {
    name: "NAMESPACE",
    description: "String",
  },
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
  name: "biglake",
  description: "Create and manage Google Cloud BigLake resources",
  subcommands: [
    {
      name: "data-product-sharing",
      description:
        "Manage sharing of Knowledge Catalog Data Products or BigLake tables",
      subcommands: [
        {
          name: "publish",
          description:
            "Publish a Knowledge Catalog Data Product or BigLake tables to external partners",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--connection-catalog",
              description:
                "ID of the catalog or fully qualified identifier for the catalog",
              priority: 100,
              args: {
                name: "CONNECTION_CATALOG",
                description: "String",
              },
            },
            {
              name: "--data-product",
              description: "The Knowledge Catalog Data Product to publish",
              args: {
                name: "DATA_PRODUCT",
                description: "String",
              },
            },
            {
              name: "--description",
              description:
                "The optional detailed description of the published share",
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
            {
              name: "--iceberg-catalog",
              description:
                "ID of the catalog or fully qualified identifier for the catalog",
              priority: 100,
              args: {
                name: "ICEBERG_CATALOG",
                description: "String",
              },
            },
            optImpersonateServiceAccount,
            optLogHttp,
            optProject,
            optQuiet,
            {
              name: "--sap-federated-identity-provider",
              description:
                "The resource name of the Workload Identity Federation (WIF) provider resource representing the SAP federated identity. You must manually grant this identity the necessary IAM permissions (e.g., roles/biglake.viewer) on the underlying catalog",
              priority: 100,
              args: {
                name: "SAP_FEDERATED_IDENTITY_PROVIDER",
                description: "String",
              },
            },
            {
              name: "--share",
              description:
                "The desired name of the Share as it will be published to",
              priority: 100,
              args: {
                name: "SHARE",
                description: "String",
              },
            },
            {
              name: "--short-description",
              description:
                "The short, concise description of the published share. Required when publishing an Iceberg catalog",
              args: {
                name: "SHORT_DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--title",
              description:
                "The title of the published share. Required when publishing an Iceberg catalog",
              args: {
                name: "TITLE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "unpublish",
          description:
            "Unpublish a Knowledge Catalog Data Product or BigLake tables from external partners",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--connection-catalog",
              description:
                "ID of the catalog or fully qualified identifier for the catalog",
              priority: 100,
              args: {
                name: "CONNECTION_CATALOG",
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
            optLogHttp,
            optProject,
            optQuiet,
            {
              name: "--share",
              description:
                "Name of the Share to unpublish from external partners",
              priority: 100,
              args: {
                name: "SHARE",
                description: "String",
              },
            },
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
      name: "delta-sharing",
      description: "Biglake Delta Sharing Catalogs",
      subcommands: [
        {
          name: "catalogs",
          description: "Biglake Delta Sharing Catalogs",
          subcommands: [
            {
              name: "create",
              description: "Create a BigLake Delta Sharing catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                {
                  name: "--cross-cloud-cache",
                  description:
                    "Whether to enable caching of remote data on Google Cloud. This may result in data being temporarily persisted on Google Cloud. _MODE_ must be one of: *disabled*, *enabled*",
                  args: {
                    name: "MODE",
                    description: "String",
                    suggestions: ["disabled", "enabled"],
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
                  name: "--kms-key",
                  description:
                    "Cloud KMS key name for encryption of resources in the catalog",
                  args: {
                    name: "KMS_KEY",
                    description: "String",
                  },
                },
                {
                  name: "--location",
                  description: "The location of the catalog",
                  priority: 100,
                  args: {
                    name: "LOCATION",
                    description: "String",
                  },
                },
                optLogHttp,
                optProject,
                optQuiet,
                {
                  name: "--refresh-interval",
                  description:
                    "The interval for refreshing metadata from the remote catalog (e.g. 300s or 5m)",
                  args: {
                    name: "REFRESH_INTERVAL",
                  },
                },
                {
                  name: "--service-directory-name",
                  description:
                    "The service directory resource name for private networking",
                  args: {
                    name: "SERVICE_DIRECTORY_NAME",
                    description: "String",
                  },
                },
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "delete",
              description: "Delete a BigLake Delta Sharing catalog",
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
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "describe",
              description: "Describe a BigLake Delta Sharing catalog",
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
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "list",
              description: "List BigLake Delta Sharing catalogs",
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "update",
              description: "Update a BigLake Delta Sharing catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--clear-kms-key",
                  description:
                    "Clear the Cloud KMS key for the catalog and revert to Google-managed encryption",
                },
                optConfiguration,
                {
                  name: "--connector-endpoint",
                  description: "The SAP BDC Connector Endpoint",
                  args: {
                    name: "CONNECTOR_ENDPOINT",
                    description: "String",
                  },
                },
                {
                  name: "--cross-cloud-cache",
                  description:
                    "Whether to enable caching of remote data on Google Cloud. This may result in data being temporarily persisted on Google Cloud. _MODE_ must be one of: *disabled*, *enabled*",
                  args: {
                    name: "MODE",
                    description: "String",
                    suggestions: ["disabled", "enabled"],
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
                  name: "--invitation-code",
                  description: "The SAP BDC Invitation Code",
                  args: {
                    name: "INVITATION_CODE",
                    description: "String",
                  },
                },
                {
                  name: "--invitation-url",
                  description:
                    "The combined invitation URL containing both endpoint and code",
                  args: {
                    name: "INVITATION_URL",
                    description: "String",
                  },
                },
                {
                  name: "--kms-key",
                  description:
                    "Cloud KMS key name for encryption of resources in the catalog",
                  args: {
                    name: "KMS_KEY",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--no-clear-kms-key",
                  description:
                    "Clear the Cloud KMS key for the catalog and revert to Google-managed encryption",
                  hidden: true,
                },
                optProject,
                optQuiet,
                {
                  name: "--refresh-interval",
                  description:
                    "The interval for refreshing metadata from the remote catalog (e.g. 300s or 5m)",
                  args: {
                    name: "REFRESH_INTERVAL",
                  },
                },
                {
                  name: "--service-directory-name",
                  description:
                    "The service directory resource name for private networking",
                  args: {
                    name: "SERVICE_DIRECTORY_NAME",
                    description: "String",
                  },
                },
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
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
          name: "schemas",
          description: "Biglake Delta Sharing Schemas",
          subcommands: [
            {
              name: "list",
              description: "List BigLake Delta Sharing schemas",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog",
                  description: "The BigQuery catalog ID",
                  args: {
                    name: "CATALOG",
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                {
                  name: "--share",
                  description:
                    "ID of the share or fully qualified identifier for the share",
                  priority: 100,
                  args: {
                    name: "SHARE",
                    description: "String",
                  },
                },
                optSortBy,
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
          name: "shares",
          description: "Biglake Delta Sharing Shares",
          subcommands: [
            {
              name: "list",
              description: "List BigLake Delta Sharing shares",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog",
                  description:
                    "ID of the catalog or fully qualified identifier for the catalog",
                  priority: 100,
                  args: {
                    name: "CATALOG",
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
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
          name: "tables",
          description: "Biglake Delta Sharing Tables",
          subcommands: [
            {
              name: "list",
              description: "List BigLake Delta Sharing tables",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog",
                  description: "The BigQuery catalog ID",
                  args: {
                    name: "CATALOG",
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                {
                  name: "--schema",
                  description:
                    "ID of the schema or fully qualified identifier for the schema",
                  priority: 100,
                  args: {
                    name: "SCHEMA",
                    description: "String",
                  },
                },
                {
                  name: "--share",
                  description: "The share ID",
                  args: {
                    name: "SHARE",
                    description: "String",
                  },
                },
                optSortBy,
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
      name: "hive",
      description: "Biglake Hive Catalogs",
      subcommands: [
        {
          name: "catalogs",
          description: "Manage BigLake Hive catalogs",
          subcommands: [
            {
              name: "create",
              description: "Create a BigLake Hive catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                {
                  name: "--description",
                  description: "Description of the Hive catalog",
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
                {
                  name: "--location-uri",
                  description:
                    "The Cloud Storage location path where the catalog data will be stored. Format: gs://bucket/path/to/catalog",
                  priority: 100,
                  args: {
                    name: "LOCATION_URI",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--primary-location",
                  description:
                    "Google Cloud region that specifies where the catalog metadata is stored, e.g. us-central1",
                  priority: 100,
                  args: {
                    name: "PRIMARY_LOCATION",
                    description: "String",
                  },
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the hive_catalog or fully qualified identifier for the hive_catalog",
              },
            },
            {
              name: "delete",
              description: "Delete a BigLake Hive catalog",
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
              args: {
                name: "CATALOG",
                description:
                  "ID of the hive_catalog or fully qualified identifier for the hive_catalog",
              },
            },
            {
              name: "describe",
              description: "Describe a BigLake Hive catalog",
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
              args: {
                name: "CATALOG",
                description:
                  "ID of the hive_catalog or fully qualified identifier for the hive_catalog",
              },
            },
            {
              name: "get-iam-policy",
              description: "Get the IAM policy for a BigLake Hive catalog",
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "list",
              description: "List BigLake Hive catalogs",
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
              name: "set-iam-policy",
              description: "Set the IAM policy for a BigLake Hive catalog",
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
              args: [
                {
                  name: "CATALOG",
                  description:
                    "ID of the catalog or fully qualified identifier for the catalog",
                },
                {
                  name: "POLICY_FILE",
                  description:
                    "Path to a local JSON or YAML formatted file containing a valid policy",
                  template: "filepaths",
                },
              ],
            },
            {
              name: "update",
              description: "Update a BigLake Hive catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                {
                  name: "--description",
                  description: "Description of the Hive catalog",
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
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the hive_catalog or fully qualified identifier for the hive_catalog",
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
          name: "databases",
          description: "Manage BigLake Hive databases",
          subcommands: [
            {
              name: "create",
              description: "Creates a BigLake Hive database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
                optConfiguration,
                {
                  name: "--description",
                  description: "Description of the Hive database",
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
                {
                  name: "--location-uri",
                  description:
                    "The Cloud Storage location path where the database data will be stored. Format: gs://bucket/path/to/database",
                  args: {
                    name: "LOCATION_URI",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--parameters",
                  description:
                    "Additional parameters associated with the database",
                  args: {
                    name: "KEY=VALUE",
                  },
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "DATABASE",
                description:
                  "ID of the hive_database or fully qualified identifier for the hive_database",
              },
            },
            {
              name: "delete",
              description: "Deletes a BigLake Hive database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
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
              args: {
                name: "DATABASE",
                description:
                  "ID of the hive_database or fully qualified identifier for the hive_database",
              },
            },
            {
              name: "describe",
              description: "Describes a BigLake Hive database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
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
              args: {
                name: "DATABASE",
                description:
                  "ID of the hive_database or fully qualified identifier for the hive_database",
              },
            },
            {
              name: "get-iam-policy",
              description:
                "Get the IAM policy for a BigLake Hive catalog database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog2,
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "DATABASE",
                description:
                  "ID of the database or fully qualified identifier for the database",
              },
            },
            {
              name: "list",
              description: "List BigLake Hive databases in a catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog",
                  description:
                    "ID of the hive_catalog or fully qualified identifier for the hive_catalog",
                  priority: 100,
                  args: {
                    name: "CATALOG",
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
              name: "set-iam-policy",
              description:
                "Set the IAM policy for a BigLake Hive catalog database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog2,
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
              args: [
                {
                  name: "DATABASE",
                  description:
                    "ID of the database or fully qualified identifier for the database",
                },
                {
                  name: "POLICY_FILE",
                  description:
                    "Path to a local JSON or YAML formatted file containing a valid policy",
                  template: "filepaths",
                },
              ],
            },
            {
              name: "update",
              description: "Updates a BigLake Hive database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
                optConfiguration,
                {
                  name: "--description",
                  description: "The description of the Hive database",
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
                {
                  name: "--location-uri",
                  description:
                    "The Cloud Storage location path where the database exists. Format: gs://bucket/path/to/database",
                  args: {
                    name: "LOCATION_URI",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--parameters",
                  description:
                    "Additional parameters associated with the Hive database",
                  args: {
                    name: "KEY=VALUE",
                  },
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "DATABASE",
                description:
                  "ID of the hive_database or fully qualified identifier for the hive_database",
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
          name: "tables",
          description: "Manage BigLake Hive catalog tables",
          subcommands: [
            {
              name: "create",
              description: "Create a BigLake Hive table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog2,
                optConfiguration,
                optDatabase,
                {
                  name: "--file",
                  description:
                    "Path to a JSON or YAML file containing the Hive table definition. The format must follow the Hive Metastore API specification for `HiveTable`. The field `storageDescriptor` must be specified",
                  priority: 100,
                  args: {
                    name: "FILE",
                    description: "String",
                    template: "filepaths",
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
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
              },
            },
            {
              name: "delete",
              description: "Deletes a BigLake Hive table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
                optConfiguration,
                {
                  name: "--database",
                  description: "Name of the Hive database to use",
                  args: {
                    name: "DATABASE",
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
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the hive_table or fully qualified identifier for the hive_table",
              },
            },
            {
              name: "describe",
              description: "Describes a BigLake Hive table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
                optConfiguration,
                {
                  name: "--database",
                  description: "Name of the Hive database to use",
                  args: {
                    name: "DATABASE",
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
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the hive_table or fully qualified identifier for the hive_table",
              },
            },
            {
              name: "get-iam-policy",
              description:
                "Get the IAM policy for a BigLake Hive catalog table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog2,
                optConfiguration,
                optDatabase,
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
              },
            },
            {
              name: "list",
              description: "List BigLake Hive tables in a database",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog,
                optConfiguration,
                {
                  name: "--database",
                  description:
                    "ID of the hive_database or fully qualified identifier for the hive_database",
                  priority: 100,
                  args: {
                    name: "DATABASE",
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
              name: "set-iam-policy",
              description:
                "Set the IAM policy for a BigLake Hive catalog table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog2,
                optConfiguration,
                optDatabase,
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
              args: [
                {
                  name: "TABLE",
                  description:
                    "ID of the table or fully qualified identifier for the table",
                },
                {
                  name: "POLICY_FILE",
                  description:
                    "Path to a local JSON or YAML formatted file containing a valid policy",
                  template: "filepaths",
                },
              ],
            },
            {
              name: "update",
              description: "Update a BigLake Hive table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog2,
                {
                  name: "--columns-from-file",
                  description:
                    "Path to a JSON or YAML file containing the new columns list. The format must follow the Hive Metastore specification for `FieldSchema` list. The list will replace the existing columns",
                  args: {
                    name: "COLUMNS_FROM_FILE",
                    template: "filepaths",
                  },
                },
                optConfiguration,
                optDatabase,
                {
                  name: "--description",
                  description: "Description of the Hive table",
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
                {
                  name: "--location-uri",
                  description:
                    "The Cloud Storage location path where the table's data will be stored. Format: gs://bucket/path/to/table",
                  args: {
                    name: "LOCATION_URI",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--parameters",
                  description:
                    "Additional parameters associated with the table. Will replace existing parameters",
                  args: {
                    name: "KEY=VALUE",
                    description: "Dict",
                  },
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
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
    },
    {
      name: "iceberg",
      description: "Biglake Iceberg REST Catalogs",
      subcommands: [
        {
          name: "catalogs",
          description: "Manage BigLake Iceberg REST catalogs",
          subcommands: [
            {
              name: "create",
              description: "Create a BigLake Iceberg REST catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog-type",
                  description:
                    "Catalog type to create the catalog with. _CATALOG_TYPE_ must be one of:",
                  priority: 100,
                  args: {
                    name: "CATALOG_TYPE",
                    suggestions: [
                      "biglake",
                      "federated",
                      "gcs-bucket",
                      "lakehouse",
                    ],
                  },
                },
                optConfiguration,
                {
                  name: "--credential-mode",
                  description:
                    "Credential mode to create the catalog with. _CREDENTIAL_MODE_ must be one of:",
                  args: {
                    name: "CREDENTIAL_MODE",
                    suggestions: ["end-user", "vended-credentials"],
                  },
                },
                {
                  name: "--cross-cloud-cache",
                  description:
                    "Whether to enable caching of remote data on Google Cloud. This may result in data being temporarily persisted on Google Cloud. _MODE_ must be one of: *enabled*, *disabled*",
                  args: {
                    name: "MODE",
                    description: "String",
                    suggestions: ["enabled", "disabled"],
                  },
                },
                {
                  name: "--default-location",
                  description:
                    "Can only be used with BigLake catalogs. The default storage location for the catalog, e.g., `gs://my-bucket/...`",
                  args: {
                    name: "DEFAULT_LOCATION",
                  },
                },
                {
                  name: "--description",
                  description: "Description of the resource",
                  args: {
                    name: "DESCRIPTION",
                    description: "String",
                  },
                },
                {
                  name: "--federated-catalog-identity-mode",
                  description:
                    "The identity mode for the federated catalog. _FEDERATED_CATALOG_IDENTITY_MODE_ must be one of:",
                  args: {
                    name: "FEDERATED_CATALOG_IDENTITY_MODE",
                    suggestions: [
                      "service-identity",
                      "user-identity-federation",
                    ],
                  },
                },
                {
                  name: "--federated-catalog-type",
                  description:
                    "Type of the federated catalog. _FEDERATED_CATALOG_TYPE_ must be one of: *unity*, *glue*, *snowflake*, *workday*",
                  args: {
                    name: "FEDERATED_CATALOG_TYPE",
                    description: "String",
                    suggestions: ["unity", "glue", "snowflake", "workday"],
                  },
                },
                optFlagsFile,
                optFlatten,
                optFormat,
                {
                  name: "--glue-aws-region",
                  description:
                    "The AWS region of the Glue catalog to connect to",
                  args: {
                    name: "GLUE_AWS_REGION",
                    description: "String",
                  },
                },
                {
                  name: "--glue-aws-role-arn",
                  description:
                    "The AWS role ARN of the Glue catalog that the BigLake federated catalog will assume to access the catalog",
                  args: {
                    name: "GLUE_AWS_ROLE_ARN",
                    description: "String",
                  },
                },
                {
                  name: "--glue-warehouse",
                  description:
                    "The warehouse to connect to in AWS Glue Iceberg REST Catalog",
                  args: {
                    name: "GLUE_WAREHOUSE",
                    description: "String",
                  },
                },
                {
                  name: "--help",
                  description: "Display detailed help",
                },
                optImpersonateServiceAccount,
                {
                  name: "--kms-key",
                  description:
                    "ID of the key or fully qualified identifier for the key",
                  priority: 100,
                  args: {
                    name: "KMS_KEY",
                    description: "String",
                  },
                },
                {
                  name: "--kms-keyring",
                  description: "The KMS keyring of the key",
                  args: {
                    name: "KMS_KEYRING",
                    description: "String",
                  },
                },
                {
                  name: "--kms-location",
                  description: "The Google Cloud location for the key",
                  args: {
                    name: "KMS_LOCATION",
                    description: "String",
                  },
                },
                {
                  name: "--kms-project",
                  description: "The Google Cloud project for the key",
                  args: {
                    name: "KMS_PROJECT",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--metadata-service-directory-name",
                  description:
                    "The service directory resource name used to route metadata layer traffic with the remote catalog over a private network connection, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace}/services/{service_name}`. This is used to retrieve catalog metadata (such as Iceberg configurations, namespaces, and tables) and to fetch OAuth tokens. See https://docs.cloud.google.com/lakehouse/docs/set-up-cross-cloud-lakehouse#setup-cci",
                  args: {
                    name: "METADATA_SERVICE_DIRECTORY_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--namespace-filters",
                  description:
                    "Filters to determine which namespaces are included in the refresh process. Empty list means include all namespaces",
                  args: {
                    name: "NAMESPACE",
                    description: "List",
                  },
                },
                {
                  name: "--primary-location",
                  description:
                    "Primary location for mirroring the remote catalog metadata. It must be a BigLake-supported location, and it should be proximate to the remote catalog's location for better performance and lower cost",
                  args: {
                    name: "PRIMARY_LOCATION",
                    description: "String",
                  },
                },
                optProject,
                optQuiet,
                {
                  name: "--refresh-interval",
                  description:
                    'The interval for refreshing metadata from the remote catalog (e.g., "1hr5m30s"). Defaults to seconds if no unit is specified. If unset, the refresh interval will be set to 0s (background refresh disabled)',
                  args: {
                    name: "REFRESH_INTERVAL",
                  },
                },
                {
                  name: "--restricted-locations",
                  description:
                    "Additional Google Cloud Storage buckets and locations (e.g., `gs://my-other-bucket/...`) that are permitted for use by resources within a catalog. This field is currently only used for BigLake catalogs.If `restricted_locations` is empty and unrestricted catalog creation is enabled, all accessible locations are allowed. Otherwise, only `default_location` and locations in this list are allowed",
                  args: {
                    name: "LOCATION",
                    description: "List",
                  },
                },
                {
                  name: "--secret-name",
                  description:
                    "The secret resource name in Secret Manager, in the format `projects/{project_id}/locations/{location}/secrets/{secret_id}` or `projects/{project_id}/locations/{location}/secrets/{secret_id}/versions/{version_id}`",
                  args: {
                    name: "SECRET_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--service-directory-name",
                  description:
                    "The service directory resource name for request routing, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace}/services/{service_name}`. see https://docs.cloud.google.com/lakehouse/docs/set-up-cross-cloud-lakehouse#setup-cci",
                  args: {
                    name: "SERVICE_DIRECTORY_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--snowflake-account-identifier",
                  description:
                    "The account identifier of the Snowflake catalog to connect to",
                  args: {
                    name: "SNOWFLAKE_ACCOUNT_IDENTIFIER",
                    description: "String",
                  },
                },
                {
                  name: "--snowflake-role",
                  description:
                    "The specific role to request for the Snowflake catalog",
                  args: {
                    name: "SNOWFLAKE_ROLE",
                    description: "String",
                  },
                },
                {
                  name: "--snowflake-warehouse",
                  description: "The warehouse to connect to in Snowflake",
                  args: {
                    name: "SNOWFLAKE_WAREHOUSE",
                    description: "String",
                  },
                },
                optTraceToken,
                {
                  name: "--unity-catalog-name",
                  description: "Name of the catalog in Unity Catalog",
                  args: {
                    name: "UNITY_CATALOG_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--unity-instance-name",
                  description:
                    "The instance name is the first part of the URL when you log into your Databricks deployment. For example, for a Databricks on Google Cloud workspace URL https://1.1.gcp.databricks.com, the instance name is 1.1.gcp.databricks.com",
                  args: {
                    name: "UNITY_INSTANCE_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--unity-service-principal-application-id",
                  description:
                    "Optional. The application ID of the Databricks service principal that will be used to access the Unity Catalog in the OIDC authentication flow. With OIDC, the secret-name argument is not used",
                  args: {
                    name: "UNITY_SERVICE_PRINCIPAL_APPLICATION_ID",
                    description: "String",
                  },
                },
                optUserOutputEnabled,
                optVerbosity,
                {
                  name: "--workday-base-url",
                  description: "The base URL of the Workday instance",
                  args: {
                    name: "WORKDAY_BASE_URL",
                    description: "String",
                  },
                },
                {
                  name: "--workday-tenant",
                  description: "The Workday tenant name",
                  args: {
                    name: "WORKDAY_TENANT",
                    description: "String",
                  },
                },
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "delete",
              description: "Delete a BigLake Iceberg REST catalog",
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
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "describe",
              description: "Describe a BigLake Iceberg REST catalog",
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
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "failover",
              description: "Failover a BigLake Iceberg REST catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--conditional-failover-replication-time",
                  description:
                    'If not specified, wait for all data from the source region to replicate to the new primary region before completing the failover, with no data loss. If specified, the failover will be executed immediately, accepting data loss of any data commited after the specified timestamp. This timestamp must be in UTC format, e.g. "2025-10-09T01:13:34.038262Z". See `$ gcloud topic datetimes` for more information',
                  args: {
                    name: "CONDITIONAL_FAILOVER_REPLICATION_TIME",
                  },
                },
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
                {
                  name: "--no-validate-only",
                  description:
                    "If true, the failover will be validated but not executed",
                  hidden: true,
                },
                {
                  name: "--primary-replica",
                  description: "The primary replica region to failover to",
                  priority: 100,
                  args: {
                    name: "PRIMARY_REPLICA",
                    description: "String",
                  },
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                {
                  name: "--validate-only",
                  description:
                    "If true, the failover will be validated but not executed",
                },
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "get-iam-policy",
              description:
                "Get the IAM policy for a BigLake Iceberg REST catalog",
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
              },
            },
            {
              name: "list",
              description: "List BigLake Iceberg REST catalogs",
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
              name: "set-iam-policy",
              description:
                "Set the IAM policy for a BigLake Iceberg REST catalog",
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
              args: [
                {
                  name: "CATALOG",
                  description:
                    "ID of the catalog or fully qualified identifier for the catalog",
                },
                {
                  name: "POLICY_FILE",
                  description:
                    "Path to a local JSON or YAML formatted file containing a valid policy",
                  template: "filepaths",
                },
              ],
            },
            {
              name: "update",
              description: "Update a BigLake Iceberg REST catalog",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog-type",
                  description:
                    "Catalog type to update the catalog with. Currently only updating to a BigLake or Lakehouse catalog type is supported. _CATALOG_TYPE_ must be one of:",
                  args: {
                    name: "CATALOG_TYPE",
                    suggestions: ["biglake", "lakehouse"],
                  },
                },
                {
                  name: "--clear-kms-key",
                  description:
                    "Clear the Cloud KMS key for the catalog and revert to Google-managed encryption",
                },
                optConfiguration,
                {
                  name: "--credential-mode",
                  description:
                    "Credential mode to create the catalog with. _CREDENTIAL_MODE_ must be one of:",
                  args: {
                    name: "CREDENTIAL_MODE",
                    suggestions: ["end-user", "vended-credentials"],
                  },
                },
                {
                  name: "--cross-cloud-cache",
                  description:
                    "Whether to enable caching of remote data on Google Cloud. This may result in data being temporarily persisted on Google Cloud. _MODE_ must be one of: *enabled*, *disabled*",
                  args: {
                    name: "MODE",
                    description: "String",
                    suggestions: ["enabled", "disabled"],
                  },
                },
                {
                  name: "--description",
                  description: "Description of the resource",
                  args: {
                    name: "DESCRIPTION",
                    description: "String",
                  },
                },
                {
                  name: "--federated-catalog-identity-mode",
                  description:
                    "The identity mode for the federated catalog. _FEDERATED_CATALOG_IDENTITY_MODE_ must be one of:",
                  args: {
                    name: "FEDERATED_CATALOG_IDENTITY_MODE",
                    suggestions: [
                      "service-identity",
                      "user-identity-federation",
                    ],
                  },
                },
                optFlagsFile,
                optFlatten,
                optFormat,
                {
                  name: "--glue-aws-role-arn",
                  description:
                    "The AWS role ARN of the Glue catalog that the BigLake federated catalog will assume to access the catalog",
                  args: {
                    name: "GLUE_AWS_ROLE_ARN",
                    description: "String",
                  },
                },
                {
                  name: "--help",
                  description: "Display detailed help",
                },
                optImpersonateServiceAccount,
                {
                  name: "--kms-key",
                  description:
                    "ID of the key or fully qualified identifier for the key",
                  priority: 100,
                  args: {
                    name: "KMS_KEY",
                    description: "String",
                  },
                },
                {
                  name: "--kms-keyring",
                  description: "The KMS keyring of the key",
                  args: {
                    name: "KMS_KEYRING",
                    description: "String",
                  },
                },
                {
                  name: "--kms-location",
                  description: "The Google Cloud location for the key",
                  args: {
                    name: "KMS_LOCATION",
                    description: "String",
                  },
                },
                {
                  name: "--kms-project",
                  description: "The Google Cloud project for the key",
                  args: {
                    name: "KMS_PROJECT",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--metadata-service-directory-name",
                  description:
                    "The service directory resource name used to route metadata layer traffic with the remote catalog over a private network connection, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace}/services/{service_name}`. This is used to retrieve catalog metadata (such as Iceberg configurations, namespaces, and tables) and to fetch OAuth tokens. See https://docs.cloud.google.com/lakehouse/docs/set-up-cross-cloud-lakehouse#setup-cci",
                  args: {
                    name: "METADATA_SERVICE_DIRECTORY_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--namespace-filters",
                  description:
                    "Filters to determine which namespaces are included in the refresh process. Empty list means include all namespaces",
                  args: {
                    name: "NAMESPACE",
                    description: "List",
                  },
                },
                {
                  name: "--no-clear-kms-key",
                  description:
                    "Clear the Cloud KMS key for the catalog and revert to Google-managed encryption",
                  hidden: true,
                },
                optProject,
                optQuiet,
                {
                  name: "--refresh-interval",
                  description:
                    'Interval for refreshing metadata from the remote catalog (e.g., "1hr5m30s"). Defaults to seconds if no unit is specified. If unset, the refresh interval will be set to 0s (background refresh disabled)',
                  args: {
                    name: "REFRESH_INTERVAL",
                  },
                },
                {
                  name: "--restricted-locations",
                  description:
                    "Additional Google Cloud Storage buckets and locations (e.g., `gs://my-other-bucket/...`) that are permitted for use by resources within a catalog. This field is currently only used for BigLake catalogs.If `restricted_locations` is empty and unrestricted catalog creation is enabled, all accessible locations are allowed. Otherwise, only `default_location` and locations in this list are allowed",
                  args: {
                    name: "LOCATION",
                    description: "List",
                  },
                },
                {
                  name: "--secret-name",
                  description:
                    "Resource name of the Secret Manager secret, in the format `projects/{project_id}/locations/{location}/secrets/{secret_id}` or `projects/{project_id}/locations/{location}/secrets/{secret_id}/versions/{version_id}`",
                  args: {
                    name: "SECRET_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--service-directory-name",
                  description:
                    "The service directory resource name for request routing, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace}/services/{service_name}`. see https://docs.cloud.google.com/lakehouse/docs/set-up-cross-cloud-lakehouse#setup-cci",
                  args: {
                    name: "SERVICE_DIRECTORY_NAME",
                    description: "String",
                  },
                },
                {
                  name: "--snowflake-role",
                  description:
                    "The specific role to request for the Snowflake catalog",
                  args: {
                    name: "SNOWFLAKE_ROLE",
                    description: "String",
                  },
                },
                optTraceToken,
                {
                  name: "--unity-service-principal-application-id",
                  description:
                    "Optional. The application ID of the Databricks service principal that will be used to access the Unity Catalog in the OIDC authentication flow. With OIDC, the secret-name argument is not used",
                  args: {
                    name: "UNITY_SERVICE_PRINCIPAL_APPLICATION_ID",
                    description: "String",
                  },
                },
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "CATALOG",
                description:
                  "ID of the catalog or fully qualified identifier for the catalog",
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
          name: "namespaces",
          description: "Manage BigLake Iceberg REST catalog namespaces",
          subcommands: [
            {
              name: "create",
              description: "Create a BigLake Iceberg REST namespace",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                {
                  name: "--properties",
                  description: "Properties associated with the namespace",
                  args: {
                    name: "KEY=VALUE",
                    description: "Dict",
                  },
                },
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "NAMESPACE",
                description:
                  "ID of the namespace or fully qualified identifier for the namespace",
              },
            },
            {
              name: "delete",
              description: "Delete a BigLake Iceberg REST namespace",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
              args: {
                name: "NAMESPACE",
                description:
                  "ID of the namespace or fully qualified identifier for the namespace",
              },
            },
            {
              name: "describe",
              description: "Describe a BigLake Iceberg REST namespace",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
              args: {
                name: "NAMESPACE",
                description:
                  "ID of the namespace or fully qualified identifier for the namespace",
              },
            },
            {
              name: "get-iam-policy",
              description:
                "Get the IAM policy for a BigLake Iceberg REST catalog namespace",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                optLogHttp,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "NAMESPACE",
                description:
                  "ID of the namespace or fully qualified identifier for the namespace",
              },
            },
            {
              name: "list",
              description: "List BigLake Iceberg REST namespaces",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                {
                  name: "--catalog",
                  description:
                    "ID of the catalog or fully qualified identifier for the catalog",
                  priority: 100,
                  args: {
                    name: "CATALOG",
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
              name: "set-iam-policy",
              description:
                "Set the IAM policy for a BigLake Iceberg REST catalog namespace",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
              args: [
                {
                  name: "NAMESPACE",
                  description:
                    "ID of the namespace or fully qualified identifier for the namespace",
                },
                {
                  name: "POLICY_FILE",
                  description:
                    "Path to a local JSON or YAML formatted file containing a valid policy",
                  template: "filepaths",
                },
              ],
            },
            {
              name: "update",
              description: "Update a BigLake Iceberg REST namespace",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
                {
                  name: "--clear-properties",
                  description: "Clear all properties from the namespace",
                },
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
                {
                  name: "--no-clear-properties",
                  description: "Clear all properties from the namespace",
                  hidden: true,
                },
                optProject,
                optQuiet,
                {
                  name: "--remove-properties",
                  description: "List of properties to remove",
                  args: {
                    name: "KEY",
                    description: "List",
                  },
                },
                optTraceToken,
                {
                  name: "--update-properties",
                  description: "List of properties to update or add",
                  args: {
                    name: "KEY=VALUE",
                    description: "Dict",
                  },
                },
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "NAMESPACE",
                description:
                  "ID of the namespace or fully qualified identifier for the namespace",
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
          name: "tables",
          description: "Manage BigLake Iceberg REST catalog tables",
          subcommands: [
            {
              name: "create",
              description: "Create a BigLake Iceberg table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
                optConfiguration,
                {
                  name: "--create-from-file",
                  description:
                    "Path to a JSON file containing the table creation request. The format must follow the Apache Iceberg REST Catalog Open API specification for `CreateTableRequest`. The fields `name` and `schema` must be specified",
                  priority: 100,
                  args: {
                    name: "CREATE_FROM_FILE",
                    description: "String",
                    template: "filepaths",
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
                optLogHttp,
                {
                  name: "--namespace",
                  description:
                    "ID of the namespace or fully qualified identifier for the namespace",
                  priority: 100,
                  args: {
                    name: "NAMESPACE",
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
              name: "delete",
              description: "Delete a BigLake Iceberg table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                optNamespace,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
              },
            },
            {
              name: "describe",
              description: "Describe a BigLake Iceberg table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                optNamespace,
                optProject,
                optQuiet,
                {
                  name: "--snapshots",
                  description: "Snapshot to get",
                  args: {
                    name: "SNAPSHOTS",
                    description: "String",
                  },
                },
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
              },
            },
            {
              name: "get-iam-policy",
              description:
                "Get the IAM policy for a BigLake Iceberg REST catalog table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                optLogHttp,
                optNamespace,
                optPageSize,
                optProject,
                optQuiet,
                optSortBy,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
              },
            },
            {
              name: "list",
              description: "List BigLake Iceberg REST tables",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                optLogHttp,
                {
                  name: "--namespace",
                  description:
                    "ID of the namespace or fully qualified identifier for the namespace",
                  priority: 100,
                  args: {
                    name: "NAMESPACE",
                    description: "String",
                  },
                },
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
              name: "register",
              description: "Register a BigLake Iceberg table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                {
                  name: "--metadata-location",
                  description: "Metadata location of the table",
                  priority: 100,
                  args: {
                    name: "METADATA_LOCATION",
                    description: "String",
                  },
                },
                optNamespace,
                {
                  name: "--no-overwrite",
                  description: "Overwrite the table if it already exists",
                  hidden: true,
                },
                {
                  name: "--overwrite",
                  description: "Overwrite the table if it already exists",
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
              },
            },
            {
              name: "set-iam-policy",
              description:
                "Set the IAM policy for a BigLake Iceberg REST catalog table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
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
                optNamespace,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: [
                {
                  name: "TABLE",
                  description:
                    "ID of the table or fully qualified identifier for the table",
                },
                {
                  name: "POLICY_FILE",
                  description:
                    "Path to a local JSON or YAML formatted file containing a valid policy",
                  template: "filepaths",
                },
              ],
            },
            {
              name: "update",
              description: "Update a BigLake Iceberg table",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optCatalog3,
                {
                  name: "--clear-properties",
                  description: "Clear all properties from the namespace",
                },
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
                optNamespace,
                {
                  name: "--no-clear-properties",
                  description: "Clear all properties from the namespace",
                  hidden: true,
                },
                optProject,
                optQuiet,
                {
                  name: "--remove-properties",
                  description: "List of properties to remove",
                  args: {
                    name: "KEY",
                    description: "List",
                  },
                },
                optTraceToken,
                {
                  name: "--update-properties",
                  description: "List of properties to update or add",
                  args: {
                    name: "KEY=VALUE",
                    description: "Dict",
                  },
                },
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TABLE",
                description:
                  "ID of the table or fully qualified identifier for the table",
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
