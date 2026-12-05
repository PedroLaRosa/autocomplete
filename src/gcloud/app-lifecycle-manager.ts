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

const optClearLabels: Fig.Option = {
  name: "--clear-labels",
  description: "Clear labels value and set to empty map",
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

const optLabels: Fig.Option = {
  name: "--labels",
  description:
    "Labels on the resource, which can be used for categorization, similar to Kubernetes resource labels",
  args: {
    name: "LABELS",
  },
};

const optLabels2: Fig.Option = {
  name: "--labels",
  description:
    "Set labels to new value. Labels on the resource, which can be used for categorization, similar to Kubernetes resource labels",
  args: {
    name: "LABELS",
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
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation2: Fig.Option = {
  name: "--location",
  description: "Location ID",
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

const optNoClearLabels: Fig.Option = {
  name: "--no-clear-labels",
  description: "Clear labels value and set to empty map",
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

const optRemoveLabels: Fig.Option = {
  name: "--remove-labels",
  description:
    "Remove existing value from map labels. Sets `remove_labels` value",
  args: {
    name: "REMOVE_LABELS",
    description: "Dict",
  },
};

const optSaas: Fig.Option = {
  name: "--saas",
  description: "ID of the saas or fully qualified identifier for the saas",
  priority: 100,
  args: {
    name: "SAAS",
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

const optUnitKind: Fig.Option = {
  name: "--unit-kind",
  description:
    "ID of the unitKind or fully qualified identifier for the unitKind",
  priority: 100,
  args: {
    name: "UNIT_KIND",
    description: "String",
  },
};

const optUpdateLabels: Fig.Option = {
  name: "--update-labels",
  description:
    "Update labels value or add key value pair. Labels on the resource, which can be used for categorization, similar to Kubernetes resource labels",
  args: {
    name: "UPDATE_LABELS",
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
  name: "app-lifecycle-manager",
  description: "Commands for App Lifecycle Manager",
  subcommands: [
    {
      name: "releases",
      description: "Manage App Lifecycle Manager releases",
      subcommands: [
        {
          name: "create",
          description: "Create a release",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            {
              name: "--blueprint-package",
              description:
                "URI of the blueprint used by the unit. The blueprint package cannot be changed after the release is created",
              priority: 100,
              args: {
                name: "BLUEPRINT_PACKAGE",
                description: "String",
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
            {
              name: "--input-variable-defaults",
              description:
                "Mapping of input variables to default values. A maximum of 100 input variables can be specified",
              args: {
                name: "INPUT_VARIABLE_DEFAULTS",
              },
            },
            optLabels,
            {
              name: "--location",
              description:
                "For resources [release, unit-kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUnitKind,
            {
              name: "--upgradeable-from-releases",
              description:
                "Releases from which a unit can be upgraded to this release. If empty, no constraints are applied. If provided, unit upgrade requests to this release check and enforce this constraint",
              args: {
                name: "UPGRADEABLE_FROM_RELEASES",
                description: "List",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "RELEASE",
            description:
              "ID of the release or fully qualified identifier for the release",
          },
        },
        {
          name: "delete",
          description: "Delete a release",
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
            name: "RELEASE",
            description:
              "ID of the release or fully qualified identifier for the release",
          },
        },
        {
          name: "describe",
          description: "Describe a release",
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
            name: "RELEASE",
            description:
              "ID of the release or fully qualified identifier for the release",
          },
        },
        {
          name: "list",
          description: "List releases",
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
          description: "Update a release",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-input-variable-defaults",
              description:
                "Add new value to input_variable_defaults list. Mapping of input variables to default values. A maximum of 100 input variables can be specified",
              args: {
                name: "ADD_INPUT_VARIABLE_DEFAULTS",
              },
            },
            {
              name: "--add-upgradeable-from-releases",
              description: "Add new value to upgradeable_from_releases list",
              args: {
                name: "ADD_UPGRADEABLE_FROM_RELEASES",
              },
            },
            optBillingProject,
            {
              name: "--clear-input-variable-defaults",
              description:
                "Clear input_variable_defaults value and set to empty list",
            },
            optClearLabels,
            {
              name: "--clear-upgradeable-from-releases",
              description:
                "Clear upgradeable_from_releases value and set to empty list",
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
            {
              name: "--input-variable-defaults",
              description:
                "Set input_variable_defaults to new value. Mapping of input variables to default values. A maximum of 100 input variables can be specified",
              args: {
                name: "INPUT_VARIABLE_DEFAULTS",
              },
            },
            optLabels2,
            optLocation2,
            optLogHttp,
            {
              name: "--no-clear-input-variable-defaults",
              description:
                "Clear input_variable_defaults value and set to empty list",
              hidden: true,
            },
            optNoClearLabels,
            {
              name: "--no-clear-upgradeable-from-releases",
              description:
                "Clear upgradeable_from_releases value and set to empty list",
              hidden: true,
            },
            optProject,
            optQuiet,
            {
              name: "--remove-input-variable-defaults",
              description:
                "Remove existing value from input_variable_defaults list. Mapping of input variables to default values. A maximum of 100 input variables can be specified",
              args: {
                name: "REMOVE_INPUT_VARIABLE_DEFAULTS",
              },
            },
            optRemoveLabels,
            {
              name: "--remove-upgradeable-from-releases",
              description:
                "Remove existing value from upgradeable_from_releases list",
              args: {
                name: "REMOVE_UPGRADEABLE_FROM_RELEASES",
              },
            },
            optTraceToken,
            optUpdateLabels,
            {
              name: "--upgradeable-from-releases",
              description: "Set upgradeable_from_releases to new value",
              args: {
                name: "UPGRADEABLE_FROM_RELEASES",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "RELEASE",
            description:
              "ID of the release or fully qualified identifier for the release",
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
      name: "rollout-kinds",
      description: "Manage App Lifecycle Manager rollout kinds",
      subcommands: [
        {
          name: "create",
          description: "Create a rollout kind",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--error-budget-allowed-count",
              description:
                "Maximum number of failed units allowed in a location without pausing the rollout",
              args: {
                name: "ERROR_BUDGET_ALLOWED_COUNT",
                description: "Int",
              },
            },
            {
              name: "--error-budget-allowed-percentage",
              description:
                "Maximum percentage of units allowed to fail in a location without pausing the rollout. Must be greater than 0 and at most 100",
              args: {
                name: "ERROR_BUDGET_ALLOWED_PERCENTAGE",
                description: "Int",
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
            optLabels,
            {
              name: "--location",
              description:
                "For resources [rollout_kind, unit-kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optProject,
            optQuiet,
            {
              name: "--rollout-orchestration-strategy",
              description:
                "Strategy to use for executing rollouts. Supported values are `Google.Cloud.Simple.AllAtOnce`, `Google.Cloud.Simple.OneLocationAtATime`, `Google.Cloud.Progressive.Gradual.v1`, and `Google.Cloud.Progressive.SingleLocation.v1`",
              args: {
                name: "ROLLOUT_ORCHESTRATION_STRATEGY",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--unit-filter",
              description:
                "Filter, in Common Expression Language (CEL) format, that selects the eligible units. The filter can only reduce, not expand, the scope of the rollout. For more information about CEL, see https://github.com/google/cel-spec",
              args: {
                name: "UNIT_FILTER",
                description: "String",
              },
            },
            optUnitKind,
            {
              name: "--update-unit-kind-strategy",
              description:
                "Strategy for updating the unit kind. By default, the unit kind is updated when the rollout starts. _UPDATE_UNIT_KIND_STRATEGY_ must be one of:",
              args: {
                name: "UPDATE_UNIT_KIND_STRATEGY",
                suggestions: ["never", "on-start"],
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ROLLOUT_KIND",
            description:
              "ID of the rolloutKindId or fully qualified identifier for the rolloutKindId",
          },
        },
        {
          name: "delete",
          description: "Delete a rollout kind",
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
            name: "ROLLOUT_KIND",
            description:
              "ID of the rolloutKindId or fully qualified identifier for the rolloutKindId",
          },
        },
        {
          name: "describe",
          description: "Describe a rollout kind",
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
            name: "ROLLOUT_KIND",
            description:
              "ID of the rolloutKindId or fully qualified identifier for the rolloutKindId",
          },
        },
        {
          name: "list",
          description: "List rollout kinds",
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
          description: "Update a rollout kind",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            {
              name: "--clear-error-budget",
              description: "Set rolloutKind.errorBudget back to default value",
            },
            optClearLabels,
            optConfiguration,
            {
              name: "--error-budget-allowed-count",
              description:
                "Maximum number of failed units allowed in a location without pausing the rollout",
              args: {
                name: "ERROR_BUDGET_ALLOWED_COUNT",
                description: "Int",
              },
            },
            {
              name: "--error-budget-allowed-percentage",
              description:
                "Maximum percentage of units allowed to fail in a location without pausing the rollout. Must be greater than 0 and at most 100",
              args: {
                name: "ERROR_BUDGET_ALLOWED_PERCENTAGE",
                description: "Int",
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
            optLabels2,
            optLocation2,
            optLogHttp,
            {
              name: "--no-clear-error-budget",
              description: "Set rolloutKind.errorBudget back to default value",
              hidden: true,
            },
            optNoClearLabels,
            optProject,
            optQuiet,
            optRemoveLabels,
            {
              name: "--rollout-orchestration-strategy",
              description:
                "Strategy to use for executing rollouts. Supported values are `Google.Cloud.Simple.AllAtOnce`, `Google.Cloud.Simple.OneLocationAtATime`, `Google.Cloud.Progressive.Gradual.v1`, and `Google.Cloud.Progressive.SingleLocation.v1`",
              args: {
                name: "ROLLOUT_ORCHESTRATION_STRATEGY",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--unit-filter",
              description:
                "Filter, in Common Expression Language (CEL) format, that selects the eligible units. The filter can only reduce, not expand, the scope of the rollout. For more information about CEL, see https://github.com/google/cel-spec",
              args: {
                name: "UNIT_FILTER",
                description: "String",
              },
            },
            optUpdateLabels,
            {
              name: "--update-unit-kind-strategy",
              description:
                "Strategy for updating the unit kind. If not set, the unit kind is updated when the rollout starts. _UPDATE_UNIT_KIND_STRATEGY_ must be one of:",
              args: {
                name: "UPDATE_UNIT_KIND_STRATEGY",
                suggestions: ["never", "on-start"],
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ROLLOUT_KIND",
            description:
              "ID of the rolloutKindId or fully qualified identifier for the rolloutKindId",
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
      name: "rollouts",
      description: "Manage App Lifecycle Manager rollouts",
      subcommands: [
        {
          name: "create",
          description: "Create a rollout",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--control-action",
              description:
                "Action to perform on the rollout. By default, the rollout runs until it naturally reaches a terminal state. _CONTROL_ACTION_ must be one of:",
              priority: 100,
              args: {
                name: "CONTROL_ACTION",
                suggestions: ["cancel", "pause", "run"],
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
            optLabels,
            {
              name: "--location",
              description:
                "For resources [release, rollout, rollout-kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-retry-failed-operations",
              description:
                "Retry failed operations when the rollout is resumed. Applies only if the rollout is paused",
              priority: 100,
            },
            optProject,
            optQuiet,
            {
              name: "--release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "RELEASE",
                description: "String",
              },
            },
            {
              name: "--retry-failed-operations",
              description:
                "Retry failed operations when the rollout is resumed. Applies only if the rollout is paused. Use *--retry-failed-operations* to enable and *--no-retry-failed-operations* to disable",
              priority: 100,
            },
            {
              name: "--rollout-kind",
              description:
                "ID of the rolloutKindId or fully qualified identifier for the rolloutKindId",
              priority: 100,
              args: {
                name: "ROLLOUT_KIND",
                description: "String",
              },
            },
            {
              name: "--rollout-orchestration-strategy",
              description:
                "Strategy to use for executing this rollout. Supported values are `Google.Cloud.Simple.AllAtOnce`, `Google.Cloud.Simple.OneLocationAtATime`, `Google.Cloud.Progressive.Gradual.v1`, and `Google.Cloud.Progressive.SingleLocation.v1`. If not set, the strategy from the rollout kind is used",
              args: {
                name: "ROLLOUT_ORCHESTRATION_STRATEGY",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--unit-filter",
              description:
                "Filter, in Common Expression Language (CEL) format, that selects the eligible units. The filter can only reduce, not expand, the scope of the rollout. If empty, the unit filter from the rollout kind is used. For more information about CEL, see https://github.com/google/cel-spec",
              args: {
                name: "UNIT_FILTER",
                description: "String",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ROLLOUT",
            description:
              "ID of the rolloutId or fully qualified identifier for the rolloutId",
          },
        },
        {
          name: "delete",
          description: "Delete a rollout",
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
            name: "ROLLOUT",
            description:
              "ID of the rolloutId or fully qualified identifier for the rolloutId",
          },
        },
        {
          name: "describe",
          description: "Describe a rollout",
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
            name: "ROLLOUT",
            description:
              "ID of the rolloutId or fully qualified identifier for the rolloutId",
          },
        },
        {
          name: "list",
          description: "List rollouts",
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
          description: "Update a rollout",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            {
              name: "--clear-control",
              description: "Set rollout.control back to default value",
            },
            optClearLabels,
            optConfiguration,
            {
              name: "--control-action",
              description:
                "Action to perform on the rollout. If no action is set, the rollout runs until it naturally reaches a terminal state. _CONTROL_ACTION_ must be one of:",
              args: {
                name: "CONTROL_ACTION",
                suggestions: ["cancel", "pause", "run"],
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
            optLabels2,
            optLocation2,
            optLogHttp,
            {
              name: "--no-clear-control",
              description: "Set rollout.control back to default value",
              hidden: true,
            },
            optNoClearLabels,
            {
              name: "--no-retry-failed-operations",
              description:
                "Retry failed operations when the rollout is resumed. Applies only if the rollout is paused",
            },
            optProject,
            optQuiet,
            optRemoveLabels,
            {
              name: "--retry-failed-operations",
              description:
                "Retry failed operations when the rollout is resumed. Applies only if the rollout is paused. Use *--retry-failed-operations* to enable and *--no-retry-failed-operations* to disable",
            },
            {
              name: "--rollout-orchestration-strategy",
              description:
                "Strategy to use for executing this rollout. Supported values are `Google.Cloud.Simple.AllAtOnce`, `Google.Cloud.Simple.OneLocationAtATime`, `Google.Cloud.Progressive.Gradual.v1`, and `Google.Cloud.Progressive.SingleLocation.v1`. If not set when the rollout is created, the strategy from the rollout kind is used",
              args: {
                name: "ROLLOUT_ORCHESTRATION_STRATEGY",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--unit-filter",
              description:
                "Filter, in Common Expression Language (CEL) format, that selects the eligible units. The filter can only reduce, not expand, the scope of the rollout. If empty, the unit filter from the rollout kind is used. For more information about CEL, see https://github.com/google/cel-spec",
              args: {
                name: "UNIT_FILTER",
                description: "String",
              },
            },
            optUpdateLabels,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ROLLOUT",
            description:
              "ID of the rolloutId or fully qualified identifier for the rolloutId",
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
      name: "saas",
      description: "Manage App Lifecycle Manager SaaS offerings",
      subcommands: [
        {
          name: "create",
          description: "Create a SaaS offering",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--application-template",
              description:
                "Full resource name of the Application Design Center composite application template to import",
              priority: 100,
              args: {
                name: "APPLICATION_TEMPLATE",
                description: "String",
              },
            },
            {
              name: "--application-template-revision",
              description:
                "Revision of the application template to use. Changes to the revision trigger manual resynchronization. If empty, the application template is ignored",
              args: {
                name: "APPLICATION_TEMPLATE_REVISION",
                description: "String",
              },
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
            optLabels,
            optLocation2,
            {
              name: "--locations",
              description:
                "Required, Locations in which the SaaS offering is available. Rollouts use this list to generate a rollout plan. Repeat the flag to specify multiple locations",
              priority: 100,
              args: {
                name: "LOCATIONS",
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
            name: "SAAS",
            description:
              "ID of the saas or fully qualified identifier for the saas",
          },
        },
        {
          name: "delete",
          description: "Delete a SaaS offering",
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
            name: "SAAS",
            description:
              "ID of the saas or fully qualified identifier for the saas",
          },
        },
        {
          name: "describe",
          description: "Describe a SaaS offering",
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
            name: "SAAS",
            description:
              "ID of the saas or fully qualified identifier for the saas",
          },
        },
        {
          name: "list",
          description: "List SaaS offerings",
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
          description: "Update a SaaS offering",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-locations",
              description:
                "Add new value to locations list. Locations in which the SaaS offering is available. Rollouts use this list to generate a rollout plan. Repeat the flag to specify multiple locations",
              args: {
                name: "ADD_LOCATIONS",
              },
            },
            {
              name: "--application-template",
              description:
                "Full resource name of the Application Design Center composite application template to import",
              args: {
                name: "APPLICATION_TEMPLATE",
                description: "String",
              },
            },
            {
              name: "--application-template-revision",
              description:
                "Revision of the application template to use. Changes to the revision trigger manual resynchronization. If empty, the application template is ignored",
              args: {
                name: "APPLICATION_TEMPLATE_REVISION",
                description: "String",
              },
            },
            optBillingProject,
            {
              name: "--clear-application-template",
              description: "Set saas.applicationTemplate back to default value",
            },
            optClearLabels,
            {
              name: "--clear-locations",
              description: "Clear locations value and set to empty list",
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
            optLabels2,
            optLocation2,
            {
              name: "--locations",
              description:
                "Set locations to new value. Locations in which the SaaS offering is available. Rollouts use this list to generate a rollout plan. Repeat the flag to specify multiple locations",
              args: {
                name: "LOCATIONS",
              },
            },
            optLogHttp,
            {
              name: "--no-clear-application-template",
              description: "Set saas.applicationTemplate back to default value",
              hidden: true,
            },
            optNoClearLabels,
            {
              name: "--no-clear-locations",
              description: "Clear locations value and set to empty list",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRemoveLabels,
            {
              name: "--remove-locations",
              description:
                "Remove existing value from locations list. Locations in which the SaaS offering is available. Rollouts use this list to generate a rollout plan. Repeat the flag to specify multiple locations",
              args: {
                name: "REMOVE_LOCATIONS",
              },
            },
            optTraceToken,
            optUpdateLabels,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SAAS",
            description:
              "ID of the saas or fully qualified identifier for the saas",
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
      name: "tenants",
      description: "Manage App Lifecycle Manager tenants",
      subcommands: [
        {
          name: "create",
          description: "Create a tenant",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--consumer-resource",
              description:
                "Consumer resource that this tenant represents. The consumer resource cannot be changed after it is set",
              args: {
                name: "CONSUMER_RESOURCE",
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
            optLabels,
            {
              name: "--location",
              description:
                "For resources [tenant, saas], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optProject,
            optQuiet,
            optSaas,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "TENANT",
            description:
              "ID of the tenant or fully qualified identifier for the tenant",
          },
        },
        {
          name: "delete",
          description: "Delete a tenant",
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
            name: "TENANT",
            description:
              "ID of the tenant or fully qualified identifier for the tenant",
          },
        },
        {
          name: "describe",
          description: "Describe a tenant",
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
            name: "TENANT",
            description:
              "ID of the tenant or fully qualified identifier for the tenant",
          },
        },
        {
          name: "list",
          description: "List tenants",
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
          description: "Update a tenant",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optClearLabels,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLabels2,
            optLocation2,
            optLogHttp,
            optNoClearLabels,
            optProject,
            optQuiet,
            optRemoveLabels,
            optTraceToken,
            optUpdateLabels,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "TENANT",
            description:
              "ID of the tenant or fully qualified identifier for the tenant",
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
      name: "unit-kinds",
      description: "Manage App Lifecycle Manager unit kinds",
      subcommands: [
        {
          name: "create",
          description: "Create a unit kind",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--app-params-group",
              description:
                "Grouping used to construct the name of the App Hub application. Multiple unit kinds can specify the same group to use the same application across their respective units. Corresponds to `app_boundary_id` in the Application Design Center composite application template. Defaults to the name of the unit kind",
              args: {
                name: "APP_PARAMS_GROUP",
                description: "String",
              },
            },
            {
              name: "--application-template-component",
              description:
                "Name of the component in the Application Design Center composite application template",
              args: {
                name: "APPLICATION_TEMPLATE_COMPONENT",
                description: "String",
              },
            },
            {
              name: "--application-template-component-revision",
              description:
                "Revision of the component. If the component does not have a revision, this defaults to the revision of the composite application template",
              args: {
                name: "APPLICATION_TEMPLATE_COMPONENT_REVISION",
                description: "String",
              },
            },
            optBillingProject,
            {
              name: "--composite-ref-application-template",
              description:
                "Full resource name of the Application Design Center composite application template",
              priority: 100,
              args: {
                name: "COMPOSITE_REF_APPLICATION_TEMPLATE",
                description: "String",
              },
            },
            {
              name: "--composite-ref-revision",
              description:
                "Revision of the composite application template to use. Changes to the revision trigger manual resynchronization. If empty, the application template is ignored",
              args: {
                name: "COMPOSITE_REF_REVISION",
                description: "String",
              },
            },
            optConfiguration,
            {
              name: "--default-release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "DEFAULT_RELEASE",
                description: "String",
              },
            },
            {
              name: "--dependencies",
              description:
                "Other unit kinds that this unit kind depends on. Dependencies are automatically provisioned if not found. A maximum of 10 dependencies can be specified. Dependencies cannot be changed after the unit kind is created",
              args: {
                name: "DEPENDENCIES",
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
              name: "--input-variable-mappings",
              description:
                "Input variables of this unit kind that are either retrieved from the output variables of a dependency or passed on to the input variables of a dependency. A maximum of 100 mappings can be specified",
              args: {
                name: "INPUT_VARIABLE_MAPPINGS",
              },
            },
            optLabels,
            {
              name: "--location",
              description:
                "For resources [default-release, saas, unit_kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--output-variable-mappings",
              description:
                "Output variables of this unit kind that are passed to the output variables of the unit. A maximum of 100 mappings can be specified",
              args: {
                name: "OUTPUT_VARIABLE_MAPPINGS",
              },
            },
            optProject,
            optQuiet,
            optSaas,
            {
              name: "--scope-type",
              description:
                "Scope type of the application. Corresponds to `scope` in the Application Design Center composite application template. Defaults to `type-regional`. _SCOPE_TYPE_ must be one of:",
              priority: 100,
              args: {
                name: "SCOPE_TYPE",
                suggestions: ["type-global", "type-regional"],
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "UNIT_KIND",
            description:
              "ID of the unitKind or fully qualified identifier for the unitKind",
          },
        },
        {
          name: "delete",
          description: "Delete a unit kind",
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
            name: "UNIT_KIND",
            description:
              "ID of the unitKind or fully qualified identifier for the unitKind",
          },
        },
        {
          name: "describe",
          description: "Describe a unit kind",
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
            name: "UNIT_KIND",
            description:
              "ID of the unitKind or fully qualified identifier for the unitKind",
          },
        },
        {
          name: "list",
          description: "List unit kinds",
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
          description: "Update a unit kind",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-dependencies",
              description:
                "Add new value to dependencies list. Other unit kinds that this unit kind depends on. Dependencies are automatically provisioned if not found. A maximum of 10 dependencies can be specified. Dependencies cannot be changed after the unit kind is created",
              args: {
                name: "ADD_DEPENDENCIES",
              },
            },
            {
              name: "--add-input-variable-mappings",
              description:
                "Add new value to input_variable_mappings list. Input variables of this unit kind that are either retrieved from the output variables of a dependency or passed on to the input variables of a dependency. A maximum of 100 mappings can be specified",
              args: {
                name: "ADD_INPUT_VARIABLE_MAPPINGS",
              },
            },
            {
              name: "--add-output-variable-mappings",
              description:
                "Add new value to output_variable_mappings list. Output variables of this unit kind that are passed to the output variables of the unit. A maximum of 100 mappings can be specified",
              args: {
                name: "ADD_OUTPUT_VARIABLE_MAPPINGS",
              },
            },
            {
              name: "--app-params-group",
              description:
                "Grouping used to construct the name of the App Hub application. Multiple unit kinds can specify the same group to use the same application across their respective units. Corresponds to `app_boundary_id` in the Application Design Center composite application template. Defaults to the name of the unit kind",
              args: {
                name: "APP_PARAMS_GROUP",
                description: "String",
              },
            },
            {
              name: "--application-template-component",
              description:
                "Name of the component in the Application Design Center composite application template",
              args: {
                name: "APPLICATION_TEMPLATE_COMPONENT",
                description: "String",
              },
            },
            {
              name: "--application-template-component-revision",
              description:
                "Revision of the component. If the component does not have a revision, this defaults to the revision of the composite application template",
              args: {
                name: "APPLICATION_TEMPLATE_COMPONENT_REVISION",
                description: "String",
              },
            },
            optBillingProject,
            {
              name: "--clear-app-params",
              description: "Set unitKind.appParams back to default value",
            },
            {
              name: "--clear-application-template-component",
              description:
                "Set unitKind.applicationTemplateComponent back to default value",
            },
            {
              name: "--clear-default-release",
              description: "Clear default_release value and set to null",
            },
            {
              name: "--clear-dependencies",
              description: "Clear dependencies value and set to empty list",
            },
            {
              name: "--clear-input-variable-mappings",
              description:
                "Clear input_variable_mappings value and set to empty list",
            },
            optClearLabels,
            {
              name: "--clear-output-variable-mappings",
              description:
                "Clear output_variable_mappings value and set to empty list",
            },
            {
              name: "--composite-ref-application-template",
              description:
                "Full resource name of the Application Design Center composite application template",
              args: {
                name: "COMPOSITE_REF_APPLICATION_TEMPLATE",
                description: "String",
              },
            },
            {
              name: "--composite-ref-revision",
              description:
                "Revision of the composite application template to use. Changes to the revision trigger manual resynchronization. If empty, the application template is ignored",
              args: {
                name: "COMPOSITE_REF_REVISION",
                description: "String",
              },
            },
            optConfiguration,
            {
              name: "--default-release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "DEFAULT_RELEASE",
                description: "String",
              },
            },
            {
              name: "--dependencies",
              description:
                "Set dependencies to new value. Other unit kinds that this unit kind depends on. Dependencies are automatically provisioned if not found. A maximum of 10 dependencies can be specified. Dependencies cannot be changed after the unit kind is created",
              args: {
                name: "DEPENDENCIES",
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
              name: "--input-variable-mappings",
              description:
                "Set input_variable_mappings to new value. Input variables of this unit kind that are either retrieved from the output variables of a dependency or passed on to the input variables of a dependency. A maximum of 100 mappings can be specified",
              args: {
                name: "INPUT_VARIABLE_MAPPINGS",
              },
            },
            optLabels2,
            {
              name: "--location",
              description:
                "For resources [default-release, saas, unit_kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-clear-app-params",
              description: "Set unitKind.appParams back to default value",
              hidden: true,
            },
            {
              name: "--no-clear-application-template-component",
              description:
                "Set unitKind.applicationTemplateComponent back to default value",
              hidden: true,
            },
            {
              name: "--no-clear-default-release",
              description: "Clear default_release value and set to null",
              hidden: true,
            },
            {
              name: "--no-clear-dependencies",
              description: "Clear dependencies value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-input-variable-mappings",
              description:
                "Clear input_variable_mappings value and set to empty list",
              hidden: true,
            },
            optNoClearLabels,
            {
              name: "--no-clear-output-variable-mappings",
              description:
                "Clear output_variable_mappings value and set to empty list",
              hidden: true,
            },
            {
              name: "--output-variable-mappings",
              description:
                "Set output_variable_mappings to new value. Output variables of this unit kind that are passed to the output variables of the unit. A maximum of 100 mappings can be specified",
              args: {
                name: "OUTPUT_VARIABLE_MAPPINGS",
              },
            },
            optProject,
            optQuiet,
            {
              name: "--remove-dependencies",
              description:
                "Remove existing value from dependencies list. Other unit kinds that this unit kind depends on. Dependencies are automatically provisioned if not found. A maximum of 10 dependencies can be specified. Dependencies cannot be changed after the unit kind is created",
              args: {
                name: "REMOVE_DEPENDENCIES",
              },
            },
            {
              name: "--remove-input-variable-mappings",
              description:
                "Remove existing value from input_variable_mappings list. Input variables of this unit kind that are either retrieved from the output variables of a dependency or passed on to the input variables of a dependency. A maximum of 100 mappings can be specified",
              args: {
                name: "REMOVE_INPUT_VARIABLE_MAPPINGS",
              },
            },
            optRemoveLabels,
            {
              name: "--remove-output-variable-mappings",
              description:
                "Remove existing value from output_variable_mappings list. Output variables of this unit kind that are passed to the output variables of the unit. A maximum of 100 mappings can be specified",
              args: {
                name: "REMOVE_OUTPUT_VARIABLE_MAPPINGS",
              },
            },
            optSaas,
            {
              name: "--scope-type",
              description:
                "Scope type of the application. Corresponds to `scope` in the Application Design Center composite application template. Defaults to `type-regional`. _SCOPE_TYPE_ must be one of:",
              args: {
                name: "SCOPE_TYPE",
                suggestions: ["type-global", "type-regional"],
              },
            },
            optTraceToken,
            optUpdateLabels,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "UNIT_KIND",
            description:
              "ID of the unitKind or fully qualified identifier for the unitKind",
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
      name: "unit-operations",
      description: "Manage App Lifecycle Manager unit operations",
      subcommands: [
        {
          name: "create",
          description: "Create a unit operation",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            {
              name: "--cancel",
              description:
                "Attempt to cancel the operation. Cancellation might fail if the operation is already running",
            },
            optConfiguration,
            {
              name: "--deprovision",
              description: "Deprovision the unit",
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLabels,
            {
              name: "--location",
              description:
                "For resources [parent-unit-operation, provision-release, rollout, unit, unit_operation, upgrade-release], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-cancel",
              description:
                "Attempt to cancel the operation. Cancellation might fail if the operation is already running",
              hidden: true,
            },
            {
              name: "--no-deprovision",
              description: "Deprovision the unit",
              hidden: true,
            },
            {
              name: "--no-provision",
              description: "Provision the unit",
              hidden: true,
            },
            {
              name: "--no-upgrade",
              description: "Upgrade the unit",
              hidden: true,
            },
            {
              name: "--parent-unit-operation",
              description:
                "ID of the parentUnitOperation or fully qualified identifier for the parentUnitOperation",
              priority: 100,
              args: {
                name: "PARENT_UNIT_OPERATION",
                description: "String",
              },
            },
            optProject,
            {
              name: "--provision",
              description: "Provision the unit",
            },
            {
              name: "--provision-input-variables",
              description:
                "Input variables for the provision operation. A maximum of 100 input variables can be specified",
              args: {
                name: "PROVISION_INPUT_VARIABLES",
              },
            },
            {
              name: "--provision-release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "PROVISION_RELEASE",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--rollout",
              description:
                "ID of the rolloutId or fully qualified identifier for the rolloutId",
              priority: 100,
              args: {
                name: "ROLLOUT",
                description: "String",
              },
            },
            {
              name: "--schedule-start-time",
              description:
                "Start time of the operation. If not set, the start of the next maintenance window is used",
              args: {
                name: "SCHEDULE_START_TIME",
              },
            },
            optTraceToken,
            {
              name: "--unit",
              description:
                "ID of the unit or fully qualified identifier for the unit",
              priority: 100,
              args: {
                name: "UNIT",
                description: "String",
              },
            },
            {
              name: "--upgrade",
              description: "Upgrade the unit",
            },
            {
              name: "--upgrade-input-variables",
              description:
                "Input variables for the upgrade operation. A maximum of 100 input variables can be specified",
              args: {
                name: "UPGRADE_INPUT_VARIABLES",
              },
            },
            {
              name: "--upgrade-release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "UPGRADE_RELEASE",
                description: "String",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "UNIT_OPERATION",
            description:
              "ID of the unitOperation or fully qualified identifier for the unitOperation",
          },
        },
        {
          name: "delete",
          description: "Delete a unit operation",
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
            name: "UNIT_OPERATION",
            description:
              "ID of the unitOperation or fully qualified identifier for the unitOperation",
          },
        },
        {
          name: "describe",
          description: "Describe a unit operation",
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
            name: "UNIT_OPERATION",
            description:
              "ID of the unitOperation or fully qualified identifier for the unitOperation",
          },
        },
        {
          name: "list",
          description: "List unit operations",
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
          description: "Update a unit operation",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-provision-input-variables",
              description:
                "Add new value to provision_input_variables list. Input variables for the provision operation. A maximum of 100 input variables can be specified",
              args: {
                name: "ADD_PROVISION_INPUT_VARIABLES",
              },
            },
            {
              name: "--add-upgrade-input-variables",
              description:
                "Add new value to upgrade_input_variables list. Input variables for the upgrade operation. A maximum of 100 input variables can be specified",
              args: {
                name: "ADD_UPGRADE_INPUT_VARIABLES",
              },
            },
            optBillingProject,
            {
              name: "--cancel",
              description:
                "Attempt to cancel the operation. Cancellation might fail if the operation is already running",
            },
            optClearLabels,
            {
              name: "--clear-parent-unit-operation",
              description: "Clear parent_unit_operation value and set to null",
            },
            {
              name: "--clear-provision-input-variables",
              description:
                "Clear provision_input_variables value and set to empty list",
            },
            {
              name: "--clear-provision-release",
              description: "Clear provision_release value and set to null",
            },
            {
              name: "--clear-rollout",
              description: "Clear rollout value and set to null",
            },
            {
              name: "--clear-upgrade-input-variables",
              description:
                "Clear upgrade_input_variables value and set to empty list",
            },
            {
              name: "--clear-upgrade-release",
              description: "Clear upgrade_release value and set to null",
            },
            optConfiguration,
            {
              name: "--deprovision",
              description: "Deprovision the unit",
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLabels2,
            {
              name: "--location",
              description:
                "For resources [parent-unit-operation, provision-release, rollout, unit_operation, upgrade-release], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-cancel",
              description:
                "Attempt to cancel the operation. Cancellation might fail if the operation is already running",
              hidden: true,
            },
            optNoClearLabels,
            {
              name: "--no-clear-parent-unit-operation",
              description: "Clear parent_unit_operation value and set to null",
              hidden: true,
            },
            {
              name: "--no-clear-provision-input-variables",
              description:
                "Clear provision_input_variables value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-provision-release",
              description: "Clear provision_release value and set to null",
              hidden: true,
            },
            {
              name: "--no-clear-rollout",
              description: "Clear rollout value and set to null",
              hidden: true,
            },
            {
              name: "--no-clear-upgrade-input-variables",
              description:
                "Clear upgrade_input_variables value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-upgrade-release",
              description: "Clear upgrade_release value and set to null",
              hidden: true,
            },
            {
              name: "--no-deprovision",
              description: "Deprovision the unit",
              hidden: true,
            },
            {
              name: "--no-provision",
              description: "Provision the unit",
              hidden: true,
            },
            {
              name: "--no-upgrade",
              description: "Upgrade the unit",
              hidden: true,
            },
            {
              name: "--parent-unit-operation",
              description:
                "ID of the parentUnitOperation or fully qualified identifier for the parentUnitOperation",
              priority: 100,
              args: {
                name: "PARENT_UNIT_OPERATION",
                description: "String",
              },
            },
            optProject,
            {
              name: "--provision",
              description: "Provision the unit",
            },
            {
              name: "--provision-input-variables",
              description:
                "Set provision_input_variables to new value. Input variables for the provision operation. A maximum of 100 input variables can be specified",
              args: {
                name: "PROVISION_INPUT_VARIABLES",
              },
            },
            {
              name: "--provision-release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "PROVISION_RELEASE",
                description: "String",
              },
            },
            optQuiet,
            optRemoveLabels,
            {
              name: "--remove-provision-input-variables",
              description:
                "Remove existing value from provision_input_variables list. Input variables for the provision operation. A maximum of 100 input variables can be specified",
              args: {
                name: "REMOVE_PROVISION_INPUT_VARIABLES",
              },
            },
            {
              name: "--remove-upgrade-input-variables",
              description:
                "Remove existing value from upgrade_input_variables list. Input variables for the upgrade operation. A maximum of 100 input variables can be specified",
              args: {
                name: "REMOVE_UPGRADE_INPUT_VARIABLES",
              },
            },
            {
              name: "--rollout",
              description:
                "ID of the rolloutId or fully qualified identifier for the rolloutId",
              priority: 100,
              args: {
                name: "ROLLOUT",
                description: "String",
              },
            },
            {
              name: "--schedule-start-time",
              description:
                "Start time of the operation. If not set, the start of the next maintenance window is used",
              args: {
                name: "SCHEDULE_START_TIME",
              },
            },
            optTraceToken,
            optUpdateLabels,
            {
              name: "--upgrade",
              description: "Upgrade the unit",
            },
            {
              name: "--upgrade-input-variables",
              description:
                "Set upgrade_input_variables to new value. Input variables for the upgrade operation. A maximum of 100 input variables can be specified",
              args: {
                name: "UPGRADE_INPUT_VARIABLES",
              },
            },
            {
              name: "--upgrade-release",
              description:
                "ID of the release or fully qualified identifier for the release",
              priority: 100,
              args: {
                name: "UPGRADE_RELEASE",
                description: "String",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "UNIT_OPERATION",
            description:
              "ID of the unitOperation or fully qualified identifier for the unitOperation",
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
      name: "units",
      description: "Manage App Lifecycle Manager units",
      subcommands: [
        {
          name: "create",
          description: "Create a unit",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--application",
              description:
                "App Hub application that this unit belongs to. All resources deployed in this unit are associated with the specified application",
              args: {
                name: "APPLICATION",
                description: "String",
              },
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
            optLabels,
            {
              name: "--location",
              description:
                "For resources [unit, tenant, unit-kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--maintenance-pinned-until-time",
              description:
                "Time until which the release of the unit is pinned. Until this time, changes to the release of the unit are rejected, and rollouts do not request an upgrade of the unit",
              args: {
                name: "MAINTENANCE_PINNED_UNTIL_TIME",
              },
            },
            {
              name: "--management-mode",
              description:
                "Management mode of the unit, which indicates whether the lifecycle of the unit is controlled by the user or by the system. The management mode cannot be changed after the unit is created. _MANAGEMENT_MODE_ must be one of:",
              args: {
                name: "MANAGEMENT_MODE",
                suggestions: ["system", "user"],
              },
            },
            optProject,
            optQuiet,
            {
              name: "--tenant",
              description:
                "ID of the tenant or fully qualified identifier for the tenant",
              priority: 100,
              args: {
                name: "TENANT",
                description: "String",
              },
            },
            optTraceToken,
            optUnitKind,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "UNIT",
            description:
              "ID of the unit or fully qualified identifier for the unit",
          },
        },
        {
          name: "delete",
          description: "Delete a unit",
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
            name: "UNIT",
            description:
              "ID of the unit or fully qualified identifier for the unit",
          },
        },
        {
          name: "describe",
          description: "Describe a unit",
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
            name: "UNIT",
            description:
              "ID of the unit or fully qualified identifier for the unit",
          },
        },
        {
          name: "list",
          description: "List units",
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
          description: "Update a unit",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--application",
              description: "Set application to new value",
              args: {
                name: "APPLICATION",
              },
            },
            optBillingProject,
            {
              name: "--clear-application",
              description: "Clear application value and set to null",
            },
            optClearLabels,
            {
              name: "--clear-tenant",
              description: "Clear tenant value and set to null",
            },
            {
              name: "--clear-unit-kind",
              description: "Clear unit_kind value and set to null",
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
            optLabels2,
            {
              name: "--location",
              description:
                "For resources [unit, tenant, unit-kind], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--maintenance-pinned-until-time",
              description:
                "Time until which the release of the unit is pinned. Until this time, changes to the release of the unit are rejected, and rollouts do not request an upgrade of the unit",
              args: {
                name: "MAINTENANCE_PINNED_UNTIL_TIME",
              },
            },
            {
              name: "--no-clear-application",
              description: "Clear application value and set to null",
              hidden: true,
            },
            optNoClearLabels,
            {
              name: "--no-clear-tenant",
              description: "Clear tenant value and set to null",
              hidden: true,
            },
            {
              name: "--no-clear-unit-kind",
              description: "Clear unit_kind value and set to null",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRemoveLabels,
            {
              name: "--tenant",
              description:
                "ID of the tenant or fully qualified identifier for the tenant",
              priority: 100,
              args: {
                name: "TENANT",
                description: "String",
              },
            },
            optTraceToken,
            optUnitKind,
            optUpdateLabels,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "UNIT",
            description:
              "ID of the unit or fully qualified identifier for the unit",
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
