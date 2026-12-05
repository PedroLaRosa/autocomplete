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

const optLogHttp: Fig.Option = {
  name: "--log-http",
  description:
    "Log all HTTP server requests and responses to stderr. Overrides the default *core/log_http* property value for this command invocation",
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

const optService: Fig.Option = {
  name: "--service",
  description: "Name of the service in which the quota is defined",
  priority: 100,
  args: {
    name: "SERVICE",
    description: "String",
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
  name: "quotas",
  description:
    "Manage Cloud Quotas quota info, quota preferences and quota adjuster settings",
  subcommands: [
    {
      name: "adjuster",
      description: "The command group for Cloud Quotas Adjuster",
      subcommands: [
        {
          name: "settings",
          description: "The command group for Cloud Quotas AdjusterSettings",
          subcommands: [
            {
              name: "describe",
              description:
                "Gets details of the QuotaAdjusterSettings for a resource container",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                optFlagsFile,
                optFlatten,
                {
                  name: "--folder",
                  description: "Folder of the container id",
                  args: {
                    name: "FOLDER_ID",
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
                  description: "Organization of the container id",
                  args: {
                    name: "ORGANIZATION_ID",
                    description: "String",
                  },
                },
                {
                  name: "--project",
                  description: "Project of the container id",
                  args: {
                    name: "PROJECT_ID_OR_NUMBER",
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
              description:
                "Update the QuotaAdjusterSettings of a resource container",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                {
                  name: "--enablement",
                  description:
                    "Enablement state of the QuotaAdjusterSettings. _ENABLEMENT_ must be one of: *enabled*, *disabled*, *inherited*",
                  priority: 100,
                  args: {
                    name: "ENABLEMENT",
                    description: "String",
                    suggestions: ["enabled", "disabled", "inherited"],
                  },
                },
                optFlagsFile,
                optFlatten,
                {
                  name: "--folder",
                  description: "Folder of the container id",
                  args: {
                    name: "FOLDER_ID",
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
                  name: "--no-validate-only",
                  description:
                    "If specified, only validates the request, but does not actually update. Note that a request being valid does not mean that the request is guaranteed to be fulfilled. Default is false",
                  hidden: true,
                },
                {
                  name: "--organization",
                  description: "Organization of the container id",
                  args: {
                    name: "ORGANIZATION_ID",
                    description: "String",
                  },
                },
                {
                  name: "--project",
                  description: "Project of the container id",
                  args: {
                    name: "PROJECT_ID_OR_NUMBER",
                    description: "String",
                  },
                },
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                {
                  name: "--validate-only",
                  description:
                    "If specified, only validates the request, but does not actually update. Note that a request being valid does not mean that the request is guaranteed to be fulfilled. Default is false",
                },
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
      name: "info",
      description: "Manage Cloud Quotas QuotaInfo",
      subcommands: [
        {
          name: "describe",
          description:
            "Retrieve the QuotaInfo of a quota for a project, folder or organization",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder of the quota info to describe",
              args: {
                name: "FOLDER_ID",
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
              description: "Organization of the quota info to describe",
              args: {
                name: "ORGANIZATION_ID",
                description: "String",
              },
            },
            {
              name: "--project",
              description: "Project of the quota info to describe",
              args: {
                name: "PROJECT_ID_OR_NUMBER",
                description: "String",
              },
            },
            optQuiet,
            optService,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "QUOTA_ID",
            description: "ID of the quota, which is unique within the service",
          },
        },
        {
          name: "list",
          description:
            "List QuotaInfos of all quotas for a given project, folder or organization",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--filter",
              description:
                "Apply a Boolean filter _EXPRESSION_ to each resource item to be listed. If the expression evaluates `True`, then that item is listed. For more details and examples of filter expressions, run $ gcloud topic filters. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "EXPRESSION",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder of the quota info to list",
              args: {
                name: "FOLDER_ID",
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
              name: "--limit",
              description:
                "Maximum number of resources to list. The default is *unlimited*. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "LIMIT",
              },
            },
            optLogHttp,
            {
              name: "--no-uri",
              description:
                "Print a list of resource URIs instead of the default output, and change the command output to a list of URIs. If this flag is used with *--format*, the formatting is applied on this URI list. To display URIs alongside other keys instead, use the *uri()* transform",
              hidden: true,
            },
            {
              name: "--organization",
              description: "Organization of the quota info to list",
              args: {
                name: "ORGANIZATION_ID",
                description: "String",
              },
            },
            {
              name: "--page-size",
              description:
                "Some services group resource list output into pages. This flag specifies the maximum number of resources per page. The default is determined by the service if it supports paging, otherwise it is *unlimited* (no paging). Paging may be applied before or after *--filter* and *--limit* depending on the service",
              args: {
                name: "PAGE_SIZE",
              },
            },
            {
              name: "--project",
              description: "Project of the quota info to list",
              args: {
                name: "PROJECT_ID_OR_NUMBER",
                description: "String",
              },
            },
            optQuiet,
            optService,
            {
              name: "--sort-by",
              description:
                "Comma-separated list of resource field key names to sort by. The default order is ascending. Prefix a field with ``~'' for descending order on that field. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "FIELD",
                description: "List",
              },
            },
            optTraceToken,
            {
              name: "--uri",
              description:
                "Print a list of resource URIs instead of the default output, and change the command output to a list of URIs. If this flag is used with *--format*, the formatting is applied on this URI list. To display URIs alongside other keys instead, use the *uri()* transform",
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
      name: "preferences",
      description: "Manage Cloud Quotas QuotaPreferences",
      subcommands: [
        {
          name: "create",
          description:
            "Create a new QuotaPreference that declares the desired value for a quota",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--allow-high-percentage-quota-decrease",
              description:
                "If specified, allows you to reduce your effective limit by more than 10 percent. Default is false",
            },
            {
              name: "--allow-quota-decrease-below-usage",
              description:
                "If specified, allows you to reduce your effective limit below your quota usage. Default is false",
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--dimensions",
              description: "Dimensions of the quota",
              isRepeatable: true,
              args: {
                name: "KEY=VALUE",
                description: "Dict",
              },
            },
            {
              name: "--email",
              description:
                "An optional email address that can be used for quota related communication between the Google Cloud and the user in case the Google Cloud needs further information to make a decision on whether the user preferred quota can be granted. The Google account for the email address must have quota update permission for the project, folder or organization this quota preference is for. If no contact email address is provided, or the provided email address does not have the required quota update permission, the quota preference request will be denied in case further information is required to make a decision",
              args: {
                name: "EMAIL",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder of the quota preference to create",
              args: {
                name: "FOLDER_ID",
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
              name: "--justification",
              description:
                "A short statement to justify quota increase requests",
              args: {
                name: "JUSTIFICATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-allow-high-percentage-quota-decrease",
              description:
                "If specified, allows you to reduce your effective limit by more than 10 percent. Default is false",
              hidden: true,
            },
            {
              name: "--no-allow-quota-decrease-below-usage",
              description:
                "If specified, allows you to reduce your effective limit below your quota usage. Default is false",
              hidden: true,
            },
            {
              name: "--organization",
              description: "Organization of the quota preference to create",
              args: {
                name: "ORGANIZATION_ID",
                description: "String",
              },
            },
            {
              name: "--preference-id",
              description:
                "ID of the Quota Preference object, must be unique under its parent",
              args: {
                name: "PREFERENCE_ID",
                description: "String",
              },
            },
            {
              name: "--preferred-value",
              description:
                'Preferred value. Must be greater than or equal to -1. If set to -1, it means the value is "unlimited"',
              priority: 100,
              args: {
                name: "PREFERRED_VALUE",
                description: "String",
              },
            },
            {
              name: "--project",
              description: "Project of the quota preference to create",
              args: {
                name: "PROJECT_ID_OR_NUMBER",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--quota-id",
              description:
                "ID of the quota, which is unique within the service",
              priority: 100,
              args: {
                name: "QUOTA_ID",
                description: "String",
              },
            },
            optService,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "describe",
          description: "Get details about a single QuotaPreference",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder of the quota preference to describe",
              args: {
                name: "FOLDER_ID",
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
              description: "Organization of the quota preference to describe",
              args: {
                name: "ORGANIZATION_ID",
                description: "String",
              },
            },
            {
              name: "--project",
              description: "Project of the quota preference to describe",
              args: {
                name: "PROJECT_ID_OR_NUMBER",
                description: "String",
              },
            },
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PREFERENCE_ID",
            description:
              "ID of the Quota Preference object, must be unique under its parent",
          },
        },
        {
          name: "list",
          description:
            "List QuotaPreferences in a given project, folder or organization",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--filter",
              description:
                "Apply a Boolean filter _EXPRESSION_ to each resource item to be listed. If the expression evaluates `True`, then that item is listed. For more details and examples of filter expressions, run $ gcloud topic filters. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "EXPRESSION",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder of the quota preferences to list",
              args: {
                name: "FOLDER_ID",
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
              name: "--limit",
              description:
                "Maximum number of resources to list. The default is *unlimited*. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "LIMIT",
              },
            },
            optLogHttp,
            {
              name: "--no-reconciling-only",
              description:
                "If specified, only displays quota preferences in unresolved states. Default is false",
              hidden: true,
            },
            {
              name: "--no-uri",
              description:
                "Print a list of resource URIs instead of the default output, and change the command output to a list of URIs. If this flag is used with *--format*, the formatting is applied on this URI list. To display URIs alongside other keys instead, use the *uri()* transform",
              hidden: true,
            },
            {
              name: "--organization",
              description: "Organization of the quota preferences to list",
              args: {
                name: "ORGANIZATION_ID",
                description: "String",
              },
            },
            {
              name: "--page-size",
              description:
                "Some services group resource list output into pages. This flag specifies the maximum number of resources per page. The default is determined by the service if it supports paging, otherwise it is *unlimited* (no paging). Paging may be applied before or after *--filter* and *--limit* depending on the service",
              args: {
                name: "PAGE_SIZE",
              },
            },
            {
              name: "--project",
              description: "Project of the quota preferences to list",
              args: {
                name: "PROJECT_ID_OR_NUMBER",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--reconciling-only",
              description:
                "If specified, only displays quota preferences in unresolved states. Default is false",
            },
            {
              name: "--sort-by",
              description:
                "Comma-separated list of resource field key names to sort by. The default order is ascending. Prefix a field with ``~'' for descending order on that field. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "FIELD",
                description: "List",
              },
            },
            optTraceToken,
            {
              name: "--uri",
              description:
                "Print a list of resource URIs instead of the default output, and change the command output to a list of URIs. If this flag is used with *--format*, the formatting is applied on this URI list. To display URIs alongside other keys instead, use the *uri()* transform",
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update the parameters of a single QuotaPreference",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--allow-high-percentage-quota-decrease",
              description:
                "If specified, allows you to reduce your effective limit by more than 10 percent. Default is false",
            },
            {
              name: "--allow-missing",
              description:
                "If specified and the quota preference is not found, a new one will be created. Default is false",
            },
            {
              name: "--allow-quota-decrease-below-usage",
              description:
                "If specified, allows you to reduce your effective limit below your quota usage. Default is false",
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--dimensions",
              description: "Dimensions of the quota",
              isRepeatable: true,
              args: {
                name: "KEY=VALUE",
                description: "Dict",
              },
            },
            {
              name: "--email",
              description:
                "An optional email address that can be used for quota related communication between the Google Cloud and the user in case the Google Cloud needs further information to make a decision on whether the user preferred quota can be granted. The Google account for the email address must have quota update permission for the project, folder or organization this quota preference is for. If no contact email address is provided, or the provided email address does not have the required quota update permission, the quota preference request will be denied in case further information is required to make a decision",
              args: {
                name: "EMAIL",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder of the quota preference to update",
              args: {
                name: "FOLDER_ID",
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
              name: "--justification",
              description:
                "A short statement to justify quota increase requests",
              args: {
                name: "JUSTIFICATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-allow-high-percentage-quota-decrease",
              description:
                "If specified, allows you to reduce your effective limit by more than 10 percent. Default is false",
              hidden: true,
            },
            {
              name: "--no-allow-missing",
              description:
                "If specified and the quota preference is not found, a new one will be created. Default is false",
              hidden: true,
            },
            {
              name: "--no-allow-quota-decrease-below-usage",
              description:
                "If specified, allows you to reduce your effective limit below your quota usage. Default is false",
              hidden: true,
            },
            {
              name: "--no-validate-only",
              description:
                "If specified, only validates the request, but does not actually update. Note that a request being valid does not mean that the request is guaranteed to be fulfilled. Default is false",
              hidden: true,
            },
            {
              name: "--organization",
              description: "Organization of the quota preference to update",
              args: {
                name: "ORGANIZATION_ID",
                description: "String",
              },
            },
            {
              name: "--preferred-value",
              description:
                'Preferred value. Must be greater than or equal to -1. If set to -1, it means the value is "unlimited"',
              priority: 100,
              args: {
                name: "PREFERRED_VALUE",
                description: "String",
              },
            },
            {
              name: "--project",
              description: "Project of the quota preference to update",
              args: {
                name: "PROJECT_ID_OR_NUMBER",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--quota-id",
              description:
                "ID of the quota, which is unique within the service",
              priority: 100,
              args: {
                name: "QUOTA_ID",
                description: "String",
              },
            },
            optService,
            optTraceToken,
            optUserOutputEnabled,
            {
              name: "--validate-only",
              description:
                "If specified, only validates the request, but does not actually update. Note that a request being valid does not mean that the request is guaranteed to be fulfilled. Default is false",
            },
            optVerbosity,
          ],
          args: {
            name: "PREFERENCE_ID",
            description:
              "ID of the Quota Preference object, must be unique under its parent",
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
