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

const optConfiguration: Fig.Option = {
  name: "--configuration",
  description:
    "Named configuration to use for this command invocation. To set the equivalent of this flag for a terminal session, you can also use the CLOUDSDK_ACTIVE_CONFIG_NAME environment variable. For more information on how to use configurations, run: `gcloud topic configurations`",
  args: {
    name: "CONFIGURATION",
    description: "String",
  },
};

const optEndpointMode: Fig.Option = {
  name: "--endpoint-mode",
  description:
    "Specifies endpoint mode for a given command. Regional endpoints provide enhanced data residency and reliability by ensuring your request is handled entirely within the specified Google Cloud region. This differs from global endpoints, which may process parts of the request outside the target region. Overrides the default *regional/endpoint_mode* property value for this command invocation. _ENDPOINT_MODE_ must be one of:",
  args: {
    name: "ENDPOINT_MODE",
    description: "String",
    suggestions: ["global", "regional", "regional-preferred"],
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

const optHelp: Fig.Option = {
  name: "--help",
  description: "Display detailed help",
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

const optIssue: Fig.Option = {
  name: "--issue",
  description: "Secure Source Manager issue",
  args: { name: "ISSUE", description: "String" },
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

const optPullRequest2: Fig.Option = {
  name: "--pull-request",
  description: "Secure Source Manager pull request",
  args: { name: "PULL_REQUEST", description: "String" },
};

const optPullRequest: Fig.Option = {
  name: "--pull-request",
  description:
    "ID of the pull_request or fully qualified identifier for the pull_request",
  priority: 100,
  args: { name: "PULL_REQUEST", description: "String" },
};

const optQuiet: Fig.Option = {
  name: "--quiet",
  description:
    "Disable all interactive prompts when running `gcloud` commands. If input is required, defaults will be used, or an error will be raised",
};

const optRegion: Fig.Option = {
  name: "--region",
  description:
    "ID of the location or fully qualified identifier for the location",
  priority: 100,
  args: {
    name: "REGION",
    description: "String",
  },
};

const optRegion2: Fig.Option = {
  name: "--region",
  description: "Secure Source Manager location",
  args: {
    name: "REGION",
    description: "String",
  },
};

const optRepository2: Fig.Option = {
  name: "--repository",
  description:
    "ID of the repository or fully qualified identifier for the repository",
  priority: 100,
  args: { name: "REPOSITORY", description: "String" },
};

const optRepository: Fig.Option = {
  name: "--repository",
  description: "Secure Source Manager repository",
  args: { name: "REPOSITORY", description: "String" },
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
  name: "source-manager",
  description: "Manage Secure Source Manager resources",
  subcommands: [
    {
      name: "branch-rules",
      description: "Manage Secure Source Manager branch rules",
      subcommands: [
        {
          name: "create",
          description: "Create a Secure Source Manager branch rule",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--allow-stale-reviews",
              description: "Allows stale reviews or approvals",
            },
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--disabled",
              description: "Determines if the branch rule is disabled",
            },
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            {
              name: "--include-pattern",
              description:
                "The pattern of the branch that can match to this branch rule",
              priority: 100,
              args: { name: "INCLUDE_PATTERN", description: "String" },
            },
            optLogHttp,
            {
              name: "--minimum-approvals-count",
              description: "The minimum number of approvals required",
              args: { name: "MINIMUM_APPROVALS_COUNT", description: "Int" },
            },
            {
              name: "--minimum-reviews-count",
              description: "The minimum number of reviews required",
              args: { name: "MINIMUM_REVIEWS_COUNT", description: "Int" },
            },
            {
              name: "--no-allow-stale-reviews",
              description: "Allows stale reviews or approvals",
              hidden: true,
            },
            optNoAsync,
            {
              name: "--no-disabled",
              description: "Determines if the branch rule is disabled",
              hidden: true,
            },
            {
              name: "--no-require-code-owner-approval",
              description: "Determines if code owners must approve",
              hidden: true,
            },
            {
              name: "--no-require-comments-resolved",
              description: "Determines if comments must be resolved",
              hidden: true,
            },
            {
              name: "--no-require-linear-history",
              description: "Requires linear history",
              hidden: true,
            },
            {
              name: "--no-require-pull-request",
              description: "Determines if a pull request is required",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            {
              name: "--require-code-owner-approval",
              description: "Determines if code owners must approve",
            },
            {
              name: "--require-comments-resolved",
              description: "Determines if comments must be resolved",
            },
            {
              name: "--require-linear-history",
              description: "Requires linear history",
            },
            {
              name: "--require-pull-request",
              description: "Determines if a pull request is required",
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BRANCH_RULE",
            description:
              "ID of the branch_rule or fully qualified identifier for the branch_rule",
          },
        },
        {
          name: "delete",
          description: "Delete a Secure Source Manager branch rule",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BRANCH_RULE",
            description:
              "ID of the branch_rule or fully qualified identifier for the branch_rule",
          },
        },
        {
          name: "describe",
          description: "Describe a Secure Source Manager branch rule",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BRANCH_RULE",
            description:
              "ID of the branch_rule or fully qualified identifier for the branch_rule",
          },
        },
        {
          name: "list",
          description: "List Secure Source Manager branch rules",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLimit,
            optLogHttp,
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            optRegion2,
            optRepository2,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update a Secure Source Manager branch rule",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--allow-stale-reviews",
              description:
                "Allows stale reviews or approvals. Use *--allow-stale-reviews* to enable and *--no-allow-stale-reviews* to disable",
            },
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--disabled",
              description:
                "Determines if the branch rule is disabled. Use *--disabled* to enable and *--no-disabled* to disable",
            },
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            {
              name: "--include-pattern",
              description:
                "The pattern of the branch that can match to this branch rule",
              args: { name: "INCLUDE_PATTERN", description: "String" },
            },
            optLogHttp,
            {
              name: "--minimum-approvals-count",
              description: "The minimum number of approvals required",
              args: { name: "MINIMUM_APPROVALS_COUNT", description: "Int" },
            },
            {
              name: "--minimum-reviews-count",
              description: "The minimum number of reviews required",
              args: { name: "MINIMUM_REVIEWS_COUNT", description: "Int" },
            },
            {
              name: "--no-allow-stale-reviews",
              description: "Allows stale reviews or approvals",
            },
            optNoAsync,
            {
              name: "--no-disabled",
              description: "Determines if the branch rule is disabled",
            },
            {
              name: "--no-require-code-owner-approval",
              description: "Determines if code owners must approve",
            },
            {
              name: "--no-require-comments-resolved",
              description: "Determines if comments must be resolved",
            },
            {
              name: "--no-require-linear-history",
              description: "Requires linear history",
            },
            {
              name: "--no-require-pull-request",
              description: "Determines if a pull request is required",
            },
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            {
              name: "--require-code-owner-approval",
              description:
                "Determines if code owners must approve. Use *--require-code-owner-approval* to enable and *--no-require-code-owner-approval* to disable",
            },
            {
              name: "--require-comments-resolved",
              description:
                "Determines if comments must be resolved. Use *--require-comments-resolved* to enable and *--no-require-comments-resolved* to disable",
            },
            {
              name: "--require-linear-history",
              description:
                "Requires linear history. Use *--require-linear-history* to enable and *--no-require-linear-history* to disable",
            },
            {
              name: "--require-pull-request",
              description:
                "Determines if a pull request is required. Use *--require-pull-request* to enable and *--no-require-pull-request* to disable",
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BRANCH_RULE",
            description:
              "ID of the branch_rule or fully qualified identifier for the branch_rule",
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
        optHelp,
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
      name: "hooks",
      description: "Manage Secure Source Manager hooks",
      subcommands: [
        {
          name: "create",
          description: "Create a Secure Source Manager hook",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--disabled",
              description: "Determines if the hook is disabled",
            },
            optEndpointMode,
            {
              name: "--events",
              description:
                "The events that trigger hook on. Can be PUSH, PULL_REQUEST, or PULL_REQUEST_COMMENT. _EVENT_ must be one of:",
              args: { name: "EVENT", description: "List" },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            {
              name: "--no-disabled",
              description: "Determines if the hook is disabled",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            {
              name: "--target-uri",
              description:
                "The target URI to which the payloads will be delivered",
              priority: 100,
              args: { name: "TARGET_URI", description: "String" },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "HOOK",
            description:
              "ID of the hook or fully qualified identifier for the hook",
          },
        },
        {
          name: "delete",
          description: "Delete a Secure Source Manager hook",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "HOOK",
            description:
              "ID of the hook or fully qualified identifier for the hook",
          },
        },
        {
          name: "describe",
          description: "Describe a Secure Source Manager hook",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "HOOK",
            description:
              "ID of the hook or fully qualified identifier for the hook",
          },
        },
        {
          name: "list",
          description: "List Secure Source Manager hooks under a repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLimit,
            optLogHttp,
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            optRegion2,
            optRepository2,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Update a Secure Source Manager hook",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--disabled",
              description:
                "Determines if the hook is disabled. Use *--disabled* to disable and *--no-disabled* to enable",
            },
            optEndpointMode,
            {
              name: "--events",
              description:
                "The events that trigger hook on. Can be PUSH, PULL_REQUEST, or PULL_REQUEST_COMMENT",
              args: { name: "EVENT", description: "List" },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            {
              name: "--no-disabled",
              description: "Determines if the hook is disabled",
            },
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            {
              name: "--target-uri",
              description:
                "The target URI to which the payloads will be delivered",
              args: { name: "TARGET_URI", description: "String" },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "HOOK",
            description:
              "ID of the hook or fully qualified identifier for the hook",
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
        optHelp,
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
      name: "instances",
      description: "Manage Secure Source Manager instances",
      subcommands: [
        {
          name: "add-iam-policy-binding",
          description:
            "Add an IAM policy binding to a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
              name: "--member",
              description:
                "The principal to add the binding for. Should be of the form `user|group|serviceAccount:email` or `domain:domain`",
              priority: 100,
              args: {
                name: "PRINCIPAL",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optRegion2,
            {
              name: "--role",
              description:
                "Role name to assign to the principal. The role name is the complete path of a predefined role, such as `roles/logging.viewer`, or the role ID for a custom role, such as `organizations/{ORGANIZATION_ID}/roles/logging.viewer`",
              priority: 100,
              args: {
                name: "ROLE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "INSTANCE",
            description:
              "ID of the instance or fully qualified identifier for the instance",
          },
        },
        {
          name: "create",
          description: "Create a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--async",
              description:
                "Return immediately, without waiting for the operation in progress to complete. The default is *True*. Enabled by default, use *--no-async* to disable",
            },
            optBillingProject,
            {
              name: "--ca-pool",
              description: "CA Pool path for private instance",
              args: {
                name: "CA_POOL",
                description: "String",
              },
            },
            optConfiguration,
            {
              name: "--custom-hostname-api",
              description: "Custom hostname for api",
              priority: 100,
              args: {
                name: "CUSTOM_HOSTNAME_API",
                description: "String",
              },
            },
            {
              name: "--custom-hostname-git-http",
              description: "Custom hostname for git http",
              priority: 100,
              args: {
                name: "CUSTOM_HOSTNAME_GIT_HTTP",
                description: "String",
              },
            },
            {
              name: "--custom-hostname-git-ssh",
              description: "Custom hostname for git ssh",
              priority: 100,
              args: {
                name: "CUSTOM_HOSTNAME_GIT_SSH",
                description: "String",
              },
            },
            {
              name: "--custom-hostname-html",
              description: "Custom hostname for html",
              priority: 100,
              args: {
                name: "CUSTOM_HOSTNAME_HTML",
                description: "String",
              },
            },
            {
              name: "--enable-workforce-identity-federation",
              description:
                "Bool indicator for workforce identity federation instance",
            },
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--is-private",
              description: "Bool indicator for private instance",
              priority: 100,
            },
            {
              name: "--kms-key",
              description: "KMS key used to encrypt instance optionally",
              args: {
                name: "KMS_KEY",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--max-wait",
              description:
                "Time to synchronously wait for the operation to complete, after which the operation continues asynchronously. Ignored if `--no-async` isn't specified. See $ gcloud topic datetimes for information on time formats",
              args: {
                name: "MAX_WAIT",
              },
            },
            {
              name: "--no-async",
              description:
                "Return immediately, without waiting for the operation in progress to complete",
              hidden: true,
            },
            {
              name: "--no-enable-workforce-identity-federation",
              description:
                "Bool indicator for workforce identity federation instance",
              hidden: true,
            },
            optProject,
            {
              name: "--psc-allowed-projects",
              description:
                "List of additional projects allowed to connect to the instance via private service connect",
              args: {
                name: "PROJECTS",
                description: "List",
              },
            },
            optQuiet,
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "INSTANCE",
            description:
              "ID of the instance or fully qualified identifier for the instance",
          },
        },
        {
          name: "delete",
          description: "Delete a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--async",
              description:
                "Return immediately, without waiting for the operation in progress to complete. The default is *True*. Enabled by default, use *--no-async* to disable",
            },
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
              name: "--max-wait",
              description:
                "Time to synchronously wait for the operation to complete, after which the operation continues asynchronously. Ignored if `--no-async` isn't specified. See $ gcloud topic datetimes for information on time formats",
              args: {
                name: "MAX_WAIT",
              },
            },
            {
              name: "--no-async",
              description:
                "Return immediately, without waiting for the operation in progress to complete",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "INSTANCE",
            description:
              "ID of the instance or fully qualified identifier for the instance",
          },
        },
        {
          name: "describe",
          description: "Describe a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "INSTANCE",
            description:
              "ID of the instance or fully qualified identifier for the instance",
          },
        },
        {
          name: "get-iam-policy",
          description:
            "Get the IAM policy for a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optSortBy,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "INSTANCE",
            description:
              "ID of the instance or fully qualified identifier for the instance",
          },
        },
        {
          name: "list",
          description: "List Secure Source Manager instances",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "remove-iam-policy-binding",
          description:
            "Remove an IAM policy binding to a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
              name: "--member",
              description:
                "The principal to remove the binding for. Should be of the form `user|group|serviceAccount:email` or `domain:domain`",
              priority: 100,
              args: {
                name: "PRINCIPAL",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optRegion2,
            {
              name: "--role",
              description: "The role to remove the principal from",
              priority: 100,
              args: {
                name: "ROLE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "INSTANCE",
            description:
              "ID of the instance or fully qualified identifier for the instance",
          },
        },
        {
          name: "set-iam-policy",
          description:
            "Set the IAM policy for a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: [
            {
              name: "INSTANCE",
              description:
                "ID of the instance or fully qualified identifier for the instance",
            },
            {
              name: "POLICY_FILE",
              description:
                "Path to a local JSON or YAML formatted file containing a valid policy",
              template: "filepaths",
            },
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
      name: "issues",
      description: "Manage Secure Source Manager issues",
      subcommands: [
        {
          name: "close",
          description: "Close a Secure Source Manager issue",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            {
              name: "--etag",
              description: "The current etag of the issue",
              args: { name: "ETAG", description: "String" },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ISSUE",
            description:
              "ID of the issue or fully qualified identifier for the issue",
          },
        },
        {
          name: "comments",
          description: "Manage Secure Source Manager issue comments",
          subcommands: [
            {
              name: "create",
              description: "Create a Secure Source Manager issue comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                {
                  name: "--body",
                  description: "The body of the issue comment",
                  priority: 100,
                  args: { name: "BODY", description: "String" },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                {
                  name: "--issue",
                  description:
                    "ID of the issue or fully qualified identifier for the issue",
                  priority: 100,
                  args: { name: "ISSUE", description: "String" },
                },
                optLogHttp,
                optNoAsync,
                optProject,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "delete",
              description: "Delete a Secure Source Manager issue comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optIssue,
                optLogHttp,
                optNoAsync,
                optProject,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "ISSUE_COMMENT",
                description:
                  "ID of the issue_comment or fully qualified identifier for the issue_comment",
              },
            },
            {
              name: "describe",
              description: "Describe a Secure Source Manager issue comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optIssue,
                optLogHttp,
                optProject,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "ISSUE_COMMENT",
                description:
                  "ID of the issue_comment or fully qualified identifier for the issue_comment",
              },
            },
            {
              name: "list",
              description: "List Secure Source Manager comments under an issue",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                optEndpointMode,
                optFilter,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                {
                  name: "--issue",
                  description:
                    "ID of the issue or fully qualified identifier for the issue",
                  priority: 100,
                  args: { name: "ISSUE", description: "String" },
                },
                optLimit,
                optLogHttp,
                optNoUri,
                optPageSize,
                optProject,
                optQuiet,
                optRegion2,
                optRepository,
                optSortBy,
                optTraceToken,
                optUri,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "update",
              description: "Update a Secure Source Manager issue comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                {
                  name: "--body",
                  description: "The new body of the issue comment",
                  priority: 100,
                  args: { name: "BODY", description: "String" },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optIssue,
                optLogHttp,
                optNoAsync,
                optProject,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "ISSUE_COMMENT",
                description:
                  "ID of the issue_comment or fully qualified identifier for the issue_comment",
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
            optHelp,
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
          name: "create",
          description: "Create a Secure Source Manager issue",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--body",
              description: "The body of the issue",
              args: { name: "BODY", description: "String" },
            },
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository2,
            {
              name: "--title",
              description: "The title of the issue",
              priority: 100,
              args: { name: "TITLE", description: "String" },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "delete",
          description: "Delete a Secure Source Manager issue",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ISSUE",
            description:
              "ID of the issue or fully qualified identifier for the issue",
          },
        },
        {
          name: "describe",
          description: "Describe a Secure Source Manager issue",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ISSUE",
            description:
              "ID of the issue or fully qualified identifier for the issue",
          },
        },
        {
          name: "list",
          description: "List Secure Source Manager issues under a repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLimit,
            optLogHttp,
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            optRegion2,
            optRepository2,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "open",
          description: "Open a Secure Source Manager issue",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            {
              name: "--etag",
              description: "The current etag of the issue",
              args: { name: "ETAG", description: "String" },
            },
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ISSUE",
            description:
              "ID of the issue or fully qualified identifier for the issue",
          },
        },
        {
          name: "update",
          description: "Update a Secure Source Manager issue",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--body",
              description: "The body of the issue",
              args: { name: "BODY", description: "String" },
            },
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            {
              name: "--title",
              description: "The title of the issue",
              args: { name: "TITLE", description: "String" },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ISSUE",
            description:
              "ID of the issue or fully qualified identifier for the issue",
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
        optHelp,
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
      name: "locations",
      description: "Manage Secure Source Manager locations",
      subcommands: [
        {
          name: "list",
          description: "List Secure Source Manager locations",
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
      name: "operations",
      description: "Manage Secure Source Manager operations",
      subcommands: [
        {
          name: "describe",
          description: "Describe a Secure Source Manager operation",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "OPERATION",
            description:
              "ID of the operation or fully qualified identifier for the operation",
          },
        },
        {
          name: "list",
          description: "List Secure Source Manager operations",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion,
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
      name: "pull-requests",
      description: "Manage Secure Source Manager pull requests",
      subcommands: [
        {
          name: "close",
          description: "Close a Secure Source Manager pull request",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PULL_REQUEST",
            description:
              "ID of the pull_request or fully qualified identifier for the pull_request",
          },
        },
        {
          name: "comments",
          description: "Manage Secure Source Manager pull request comments",
          subcommands: [
            {
              name: "batch-create",
              description:
                "Batch create Secure Source Manager pull request comments",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                {
                  name: "--comments-file",
                  description:
                    "Path to a YAML or JSON file containing a list of pull request comments to create",
                  priority: 100,
                  args: {
                    name: "COMMENTS_FILE",
                    description: "String",
                    template: "filepaths",
                  },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optNoAsync,
                optProject,
                optPullRequest,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "create",
              description:
                "Create a Secure Source Manager pull request comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                {
                  name: "--body",
                  description: "The body of the pull request comment",
                  priority: 100,
                  args: { name: "BODY", description: "String" },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optNoAsync,
                optProject,
                optPullRequest,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "delete",
              description:
                "Delete a Secure Source Manager pull request comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optNoAsync,
                optProject,
                optPullRequest2,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "PULL_REQUEST_COMMENT",
                description:
                  "ID of the pull_request_comment or fully qualified identifier for the pull_request_comment",
              },
            },
            {
              name: "describe",
              description:
                "Describe a Secure Source Manager pull request comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optProject,
                optPullRequest2,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "PULL_REQUEST_COMMENT",
                description:
                  "ID of the pull_request_comment or fully qualified identifier for the pull_request_comment",
              },
            },
            {
              name: "list",
              description:
                "List Secure Source Manager comments under a pull request",
              options: [
                optAccessTokenFile,
                optAccount,
                optBillingProject,
                optConfiguration,
                optEndpointMode,
                optFilter,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLimit,
                optLogHttp,
                optNoUri,
                optPageSize,
                optProject,
                optPullRequest,
                optQuiet,
                optRegion2,
                optRepository,
                optSortBy,
                optTraceToken,
                optUri,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "resolve",
              description:
                "Resolve Secure Source Manager pull request comments",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                {
                  name: "--auto-fill",
                  description:
                    "If set, at least one comment in a thread is required, and rest of the comments in the same thread will be automatically updated to resolved. If unset, all comments in the same thread need to be present",
                },
                optBillingProject,
                {
                  name: "--comments",
                  description:
                    "The list of pull request comment IDs to resolve",
                  priority: 100,
                  args: { name: "COMMENTS", description: "List" },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optNoAsync,
                {
                  name: "--no-auto-fill",
                  description:
                    "If set, at least one comment in a thread is required, and rest of the comments in the same thread will be automatically updated to resolved. If unset, all comments in the same thread need to be present",
                  hidden: true,
                },
                optProject,
                optPullRequest,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "unresolve",
              description:
                "Unresolve Secure Source Manager pull request comments",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                {
                  name: "--auto-fill",
                  description:
                    "If set, at least one comment in a thread is required, and rest of the comments in the same thread will be automatically updated to unresolved. If unset, all comments in the same thread need to be present",
                },
                optBillingProject,
                {
                  name: "--comments",
                  description:
                    "The list of pull request comment IDs to unresolve",
                  priority: 100,
                  args: { name: "COMMENTS", description: "List" },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optNoAsync,
                {
                  name: "--no-auto-fill",
                  description:
                    "If set, at least one comment in a thread is required, and rest of the comments in the same thread will be automatically updated to unresolved. If unset, all comments in the same thread need to be present",
                  hidden: true,
                },
                optProject,
                optPullRequest,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
            },
            {
              name: "update",
              description:
                "Update a Secure Source Manager pull request comment",
              options: [
                optAccessTokenFile,
                optAccount,
                optAsync,
                optBillingProject,
                {
                  name: "--body",
                  description: "The new body of the pull request comment",
                  priority: 100,
                  args: { name: "BODY", description: "String" },
                },
                optConfiguration,
                optEndpointMode,
                optFlagsFile,
                optFlatten,
                optFormat,
                optHelp,
                optImpersonateServiceAccount,
                optLogHttp,
                optNoAsync,
                optProject,
                optPullRequest2,
                optQuiet,
                optRegion2,
                optRepository,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "PULL_REQUEST_COMMENT",
                description:
                  "ID of the pull_request_comment or fully qualified identifier for the pull_request_comment",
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
            optHelp,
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
          name: "create",
          description: "Create a Secure Source Manager pull request",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            {
              name: "--base-branch",
              description: "The branch to merge changes in",
              priority: 100,
              args: { name: "BASE_BRANCH", description: "String" },
            },
            optBillingProject,
            {
              name: "--body",
              description: "The description of the pull request",
              args: { name: "BODY", description: "String" },
            },
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--head-branch",
              description: "The branch containing the changes to be merged",
              priority: 100,
              args: { name: "HEAD_BRANCH", description: "String" },
            },
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository2,
            {
              name: "--title",
              description: "The title of the pull request",
              priority: 100,
              args: { name: "TITLE", description: "String" },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "describe",
          description: "Describe a Secure Source Manager pull request",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PULL_REQUEST",
            description:
              "ID of the pull_request or fully qualified identifier for the pull_request",
          },
        },
        {
          name: "list",
          description:
            "List Secure Source Manager pull requests under a repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLimit,
            optLogHttp,
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            optRegion2,
            optRepository2,
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "list-file-diffs",
          description: "List Secure Source Manager pull request file diffs",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFilter,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLimit,
            optLogHttp,
            optPageSize,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optSortBy,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PULL_REQUEST",
            description:
              "ID of the pull_request or fully qualified identifier for the pull_request",
          },
        },
        {
          name: "merge",
          description: "Merge a Secure Source Manager pull request",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PULL_REQUEST",
            description:
              "ID of the pull_request or fully qualified identifier for the pull_request",
          },
        },
        {
          name: "open",
          description: "Open a Secure Source Manager pull request",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PULL_REQUEST",
            description:
              "ID of the pull_request or fully qualified identifier for the pull_request",
          },
        },
        {
          name: "update",
          description: "Update a Secure Source Manager pull request",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--body",
              description: "The description of the pull request",
              args: { name: "BODY", description: "String" },
            },
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            optHelp,
            optImpersonateServiceAccount,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRegion2,
            optRepository,
            {
              name: "--title",
              description: "The title of the pull request",
              args: { name: "TITLE", description: "String" },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "PULL_REQUEST",
            description:
              "ID of the pull_request or fully qualified identifier for the pull_request",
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
        optHelp,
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
      name: "repos",
      description: "Manage Secure Source Manager repositories",
      subcommands: [
        {
          name: "add-iam-policy-binding",
          description:
            "Add an IAM policy binding to a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
              name: "--member",
              description:
                "The principal to add the binding for. Should be of the form `user|group|serviceAccount:email` or `domain:domain`",
              priority: 100,
              args: {
                name: "PRINCIPAL",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optRegion2,
            {
              name: "--role",
              description:
                "Role name to assign to the principal. The role name is the complete path of a predefined role, such as `roles/logging.viewer`, or the role ID for a custom role, such as `organizations/{ORGANIZATION_ID}/roles/logging.viewer`",
              priority: 100,
              args: {
                name: "ROLE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
          },
        },
        {
          name: "create",
          description: "Create a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--default-branch",
              description: "Default branch name of the repository",
              args: {
                name: "DEFAULT_BRANCH",
                description: "String",
              },
            },
            {
              name: "--description",
              description:
                "Description of the repository. Cannot exceed 500 characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--enable-vulnerability-scanning",
              description:
                "Enable vulnerability scanning on the repository. Use *--enable-vulnerability-scanning* to enable and *--no-enable-vulnerability-scanning* to disable",
            },
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--gitignores",
              description:
                "List of gitignore template names user can choose from. Full list can be found here: https://cloud.google.com/secure-source-manager/docs/reference/rest/v1/projects.locations.repositories#InitialConfig",
              args: {
                name: "GITIGNORES",
                description: "List",
              },
            },
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--instance",
              description: "A Secure Source Manager instance ID",
              priority: 100,
              args: {
                name: "INSTANCE",
                description: "String",
              },
            },
            {
              name: "--license",
              description:
                "License template name user can choose from. Full list can be found here: https://cloud.google.com/secure-source-manager/docs/reference/rest/v1/projects.locations.repositories#InitialConfig",
              args: {
                name: "LICENSE",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-enable-vulnerability-scanning",
              description: "Enable vulnerability scanning on the repository",
            },
            optProject,
            optQuiet,
            {
              name: "--readme",
              description:
                "README template name. Valid template name(s) are: default",
              args: {
                name: "README",
                description: "String",
              },
            },
            optRegion2,
            {
              name: "--service-account",
              description: "The service account to attach to the repository",
              args: {
                name: "SERVICE_ACCOUNT",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
          },
        },
        {
          name: "delete",
          description: "Delete a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--allow-missing",
              description:
                "If set to true, and the resource is not found, the request will succeed but no action will be taken on the server",
            },
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
              name: "--no-allow-missing",
              description:
                "If set to true, and the resource is not found, the request will succeed but no action will be taken on the server",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
          },
        },
        {
          name: "describe",
          description: "Describe a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
          },
        },
        {
          name: "get-iam-policy",
          description:
            "Get the IAM policy for a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optSortBy,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
          },
        },
        {
          name: "list",
          description:
            "List all repositories under a Secure Source Manager instance",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--instance",
              description: "A Secure Source Manager instance ID",
              priority: 100,
              args: {
                name: "INSTANCE",
                description: "String",
              },
            },
            optLimit,
            optLogHttp,
            optPageSize,
            optProject,
            optQuiet,
            optRegion,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "remove-iam-policy-binding",
          description:
            "Remove an IAM policy binding from a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
              name: "--member",
              description:
                "The principal to remove the binding for. Should be of the form `user|group|serviceAccount:email` or `domain:domain`",
              priority: 100,
              args: {
                name: "PRINCIPAL",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            optRegion2,
            {
              name: "--role",
              description: "The role to remove the principal from",
              priority: 100,
              args: {
                name: "ROLE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
          },
        },
        {
          name: "set-iam-policy",
          description:
            "Set the IAM policy for a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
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
            optRegion2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: [
            {
              name: "REPOSITORY",
              description:
                "ID of the repository or fully qualified identifier for the repository",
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
          description: "Update a Secure Source Manager repository",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--description",
              description:
                "Description of the repository. Cannot exceed 500 characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--enable-vulnerability-scanning",
              description:
                "Enable vulnerability scanning on the repository. Use *--enable-vulnerability-scanning* to enable and *--no-enable-vulnerability-scanning* to disable",
            },
            optEndpointMode,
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
              name: "--no-enable-vulnerability-scanning",
              description: "Enable vulnerability scanning on the repository",
            },
            {
              name: "--no-validate-only",
              description:
                "If set to true, the request is validated and the user is provided with an expected result, but no actual change is made",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRegion2,
            {
              name: "--service-account",
              description: "The service account to attach to the repository",
              args: {
                name: "SERVICE_ACCOUNT",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            {
              name: "--validate-only",
              description:
                "If set to true, the request is validated and the user is provided with an expected result, but no actual change is made",
            },
            optVerbosity,
          ],
          args: {
            name: "REPOSITORY",
            description:
              "ID of the repository or fully qualified identifier for the repository",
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
