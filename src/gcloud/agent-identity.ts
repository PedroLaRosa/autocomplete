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

const optAuthProvider: Fig.Option = {
  name: "--auth-provider",
  description: "The authProvider id of the authorization resource",
  args: {
    name: "AUTH_PROVIDER",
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
  description: "The location id of the authProvider resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation3: Fig.Option = {
  name: "--location",
  description: "The location id of the authorization resource",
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

const optRequestId: Fig.Option = {
  name: "--request-id",
  description:
    "An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request",
  args: {
    name: "REQUEST_ID",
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
  name: "agent-identity",
  description: "Manage Agent Identity resources",
  subcommands: [
    {
      name: "access-summaries",
      description: "Manage Access Summary resources",
      subcommands: [
        {
          name: "describe",
          description: "Describe an access summary",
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
              name: "--location",
              description: "The location id of the accessSummary resource",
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
            name: "ACCESS_SUMMARY",
            description:
              "ID of the accessSummary or fully qualified identifier for the accessSummary",
          },
        },
        {
          name: "list",
          description: "List access summaries",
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
      name: "auth-providers",
      description: "Manage Auth Provider resources",
      subcommands: [
        {
          name: "add-iam-policy-binding",
          description:
            "Add IAM policy binding to an Agent Identity authProvider",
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
            optLocation2,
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
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "authorizations",
          description: "Manage Authorization resources",
          subcommands: [
            {
              name: "add-iam-policy-binding",
              description:
                "Add IAM policy binding to an Agent Identity authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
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
                name: "AUTHORIZATION",
                description:
                  "ID of the authorization or fully qualified identifier for the authorization",
              },
            },
            {
              name: "delete",
              description: "Delete an authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
                optLogHttp,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "AUTHORIZATION",
                description:
                  "ID of the authorization or fully qualified identifier for the authorization",
              },
            },
            {
              name: "describe",
              description: "Describe an authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "AUTHORIZATION",
                description:
                  "ID of the authorization or fully qualified identifier for the authorization",
              },
            },
            {
              name: "get-iam-policy",
              description:
                "Get the IAM policy for an Agent Identity authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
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
                name: "AUTHORIZATION",
                description:
                  "ID of the authorization or fully qualified identifier for the authorization",
              },
            },
            {
              name: "list",
              description: "List authorizations",
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--auth-provider",
                  description:
                    "ID of the authProvider or fully qualified identifier for the authProvider",
                  priority: 100,
                  args: {
                    name: "AUTH_PROVIDER",
                    description: "String",
                  },
                },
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
                optLocation2,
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
              name: "remove-iam-policy-binding",
              description:
                "Remove IAM policy binding from an Agent Identity authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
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
                name: "AUTHORIZATION",
                description:
                  "ID of the authorization or fully qualified identifier for the authorization",
              },
            },
            {
              name: "set-iam-policy",
              description:
                "Set the IAM policy for an Agent Identity authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: [
                {
                  name: "AUTHORIZATION",
                  description:
                    "ID of the authorization or fully qualified identifier for the authorization",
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
              name: "test-iam-permissions",
              description:
                "Test IAM permissions for an Agent Identity authorization",
              options: [
                optAccessTokenFile,
                optAccount,
                optAuthProvider,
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
                optLocation3,
                optLogHttp,
                {
                  name: "--permissions",
                  description: "The permissions to test",
                  priority: 100,
                  args: {
                    name: "PERMISSIONS",
                    description: "List",
                  },
                },
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "AUTHORIZATION",
                description:
                  "ID of the authorization or fully qualified identifier for the authorization",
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
          name: "create",
          description: "Create an auth provider",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--allowed-scopes",
              description:
                "List of scopes that are allowed to be requested for this auth provider. If this list is non-empty, only scopes within this list may be requested. If this list is empty, all scopes may be requested. Scopes appearing in `blocked_scopes` are disallowed even if they appear in `allowed_scopes`. The number of allowed scopes is limited to 200",
              args: {
                name: "ALLOWED_SCOPES",
                description: "List",
              },
            },
            {
              name: "--api-key",
              description: "The API key for this auth provider",
              args: {
                name: "API_KEY",
                description: "String",
              },
            },
            {
              name: "--auth-provider-type-params-ge",
              description: "Configuration for Gemini Enterprise authentication",
              hidden: true,
              args: {
                name: "AUTH_PROVIDER_TYPE_PARAMS_GE",
              },
            },
            optBillingProject,
            {
              name: "--blocked-scopes",
              description:
                "List of scopes that are blocked from being requested for this auth provider. If a scope appears in this list, it will not be requested, even if it also appears in `allowed_scopes`. `blocked_scopes` takes precedence over `allowed_scopes`. The number of blocked scopes is limited to 200",
              args: {
                name: "BLOCKED_SCOPES",
                description: "List",
              },
            },
            optConfiguration,
            {
              name: "--connector-reference-auth-provider",
              description: "The name of the referenced connector",
              priority: 100,
              args: {
                name: "CONNECTOR_REFERENCE_AUTH_PROVIDER",
                description: "String",
              },
            },
            {
              name: "--connector-reference-auth-provider-authorization-details",
              description:
                "Rich Authorization Requests (RFC 9396) detailing targeted OAuth resources/scopes, formatted as a JSON array of JSON objects",
              args: {
                name: "CONNECTOR_REFERENCE_AUTH_PROVIDER_AUTHORIZATION_DETAILS",
              },
            },
            {
              name: "--description",
              description:
                "Description of the resource. Must be less than 256 characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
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
              name: "--labels",
              description: "Labels as key-value pairs",
              args: {
                name: "LABELS",
              },
            },
            {
              name: "--location",
              description:
                "For resources [auth_provider, xaa-auth-provider-id-token-input-jag], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-three-legged-oauth-enable-pkce",
              description:
                "Enables Proof Key for Code Exchange (PKCE) for the OAuth flow to prevent authorization code interception attacks",
              hidden: true,
            },
            optProject,
            optQuiet,
            {
              name: "--request-id",
              description:
                "An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request",
              args: {
                name: "REQUEST_ID",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-authorization-url",
              description:
                'The authorization endpoint to send users to for consenting to delegate to the agent. For example, "https://auth.atlassian.com/authorize"',
              args: {
                name: "THREE_LEGGED_OAUTH_AUTHORIZATION_URL",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-client-id",
              description: "The client ID of the OAuth client",
              args: {
                name: "THREE_LEGGED_OAUTH_CLIENT_ID",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-client-secret",
              description: "The client secret of the OAuth client",
              args: {
                name: "THREE_LEGGED_OAUTH_CLIENT_SECRET",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-default-continue-uri",
              description:
                "The default continue URI for the 3LO flow, used when no continue URI is provided in the RetrieveCredentials request",
              args: {
                name: "THREE_LEGGED_OAUTH_DEFAULT_CONTINUE_URI",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-enable-pkce",
              description:
                "Enables Proof Key for Code Exchange (PKCE) for the OAuth flow to prevent authorization code interception attacks",
            },
            {
              name: "--three-legged-oauth-token-url",
              description:
                'The token endpoint for requesting tokens on behalf of an end user. For example, "https://auth.atlassian.com/oauth/token"',
              args: {
                name: "THREE_LEGGED_OAUTH_TOKEN_URL",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--two-legged-oauth-client-id",
              description: "The client ID of the OAuth client",
              args: {
                name: "TWO_LEGGED_OAUTH_CLIENT_ID",
                description: "String",
              },
            },
            {
              name: "--two-legged-oauth-client-secret",
              description: "The client secret of the OAuth client",
              args: {
                name: "TWO_LEGGED_OAUTH_CLIENT_SECRET",
                description: "String",
              },
            },
            {
              name: "--two-legged-oauth-token-url",
              description: "The token endpoint of the OAuth client",
              args: {
                name: "TWO_LEGGED_OAUTH_TOKEN_URL",
                description: "String",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
            {
              name: "--workload-ids",
              description:
                "Identifiers for the agents that will use this auth provider, starting with `principal://`. For example: `principal://agents.global.org-${ORG_ID}.system.id.goog/resources/aiplatform/projects/{PROJECT_ID}/locations/{LOCATIONS}/reasoningEngines/{ID}`",
              args: {
                name: "WORKLOAD_IDS",
                description: "List",
              },
            },
            {
              name: "--xaa-auth-provider-additional-parameters",
              description:
                "Additional parameters to be passed to the token endpoint",
              args: {
                name: "XAA_AUTH_PROVIDER_ADDITIONAL_PARAMETERS",
              },
            },
            {
              name: "--xaa-auth-provider-client-assertion-jwt-id",
              description: "The client identifier",
              priority: 100,
              args: {
                name: "XAA_AUTH_PROVIDER_CLIENT_ASSERTION_JWT_ID",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-client-secret",
              description: "The client secret",
              priority: 100,
              args: {
                name: "XAA_AUTH_PROVIDER_CLIENT_SECRET",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-client-secret-id",
              description: "The client identifier",
              priority: 100,
              args: {
                name: "XAA_AUTH_PROVIDER_CLIENT_SECRET_ID",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-custom-issuer",
              description:
                "The issuer identifier of the target Authorization Server",
              args: {
                name: "XAA_AUTH_PROVIDER_CUSTOM_ISSUER",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-custom-issuer-token-url",
              description:
                "The token endpoint of the target OAuth authorization server to retrieve resource tokens",
              priority: 100,
              args: {
                name: "XAA_AUTH_PROVIDER_CUSTOM_ISSUER_TOKEN_URL",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-google-account",
              description:
                "Configuration for Google Account usage as the issuer",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_GOOGLE_ACCOUNT",
              },
            },
            {
              name: "--xaa-auth-provider-id-jag-input",
              description:
                "Marker message indicating the input is already an ID-JAG, so no fetching is required",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_ID_JAG_INPUT",
              },
            },
            {
              name: "--xaa-auth-provider-id-token-input-agent-identity-pool",
              description:
                "Marker message to indicate the managed Agent Identity Pool is used",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_ID_TOKEN_INPUT_AGENT_IDENTITY_POOL",
              },
            },
            {
              name: "--xaa-auth-provider-id-token-input-jag",
              description:
                "ID of the authProvider or fully qualified identifier for the authProvider",
              priority: 100,
              args: {
                name: "XAA_AUTH_PROVIDER_ID_TOKEN_INPUT_JAG",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-id-token-input-jag-additional-claims",
              description:
                "Optional additional claims to include when fetching an ID-JAG",
              args: {
                name: "XAA_AUTH_PROVIDER_ID_TOKEN_INPUT_JAG_ADDITIONAL_CLAIMS",
              },
            },
            {
              name: "--xaa-auth-provider-workforce-identity-federation",
              description:
                "Configuration for Workforce Identity Federation usage as the issuer",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_WORKFORCE_IDENTITY_FEDERATION",
              },
            },
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "delete",
          description: "Delete an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "describe",
          description: "Describe an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "disable",
          description: "Disable an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "enable",
          description: "Enable an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "get-iam-policy",
          description: "Get the IAM policy for an Agent Identity authProvider",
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
            optLocation2,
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
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "list",
          description: "List auth providers",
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
            optLocation,
            optLogHttp,
            {
              name: "--no-show-deleted",
              description:
                "Deleted auth providers will be kept with a soft-delete for 30 days before being purged. If this field is set to `true`, deleted auth providers will also be returned",
              hidden: true,
            },
            optNoUri,
            optPageSize,
            optProject,
            optQuiet,
            {
              name: "--show-deleted",
              description:
                "Deleted auth providers will be kept with a soft-delete for 30 days before being purged. If this field is set to `true`, deleted auth providers will also be returned",
            },
            optSortBy,
            optTraceToken,
            optUri,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "query",
          description: "Query auth providers used by a workload",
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
            optLocation,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
            {
              name: "--workload-id",
              description: "The workload identifier to filter by",
              priority: 100,
              args: {
                name: "WORKLOAD_ID",
                description: "String",
              },
            },
          ],
        },
        {
          name: "query-workloads",
          description: "Query workloads using an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "remove-iam-policy-binding",
          description:
            "Remove IAM policy binding from an Agent Identity authProvider",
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
            optLocation2,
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
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "revoke-authorization",
          description: "Revoke authorization for a user on an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            {
              name: "--user-id",
              description:
                "The identity of the user to revoke authorization for",
              priority: 100,
              args: {
                name: "USER_ID",
                description: "String",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "set-iam-policy",
          description: "Set the IAM policy for an Agent Identity authProvider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: [
            {
              name: "AUTH_PROVIDER",
              description:
                "ID of the authProvider or fully qualified identifier for the authProvider",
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
          name: "test-iam-permissions",
          description:
            "Test IAM permissions for an Agent Identity authProvider",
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
            optLocation2,
            optLogHttp,
            {
              name: "--permissions",
              description: "The permissions to test",
              priority: 100,
              args: {
                name: "PERMISSIONS",
                description: "List",
              },
            },
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "undelete",
          description: "Undelete an auth provider",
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
            optLocation2,
            optLogHttp,
            optProject,
            optQuiet,
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
          },
        },
        {
          name: "update",
          description: "Update an auth provider",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-allowed-scopes",
              description: "Add new value to allowed_scopes list",
              args: {
                name: "ADD_ALLOWED_SCOPES",
              },
            },
            {
              name: "--add-blocked-scopes",
              description: "Add new value to blocked_scopes list",
              args: {
                name: "ADD_BLOCKED_SCOPES",
              },
            },
            {
              name: "--add-workload-ids",
              description: "Add new value to workload_ids list",
              args: {
                name: "ADD_WORKLOAD_IDS",
              },
            },
            {
              name: "--allowed-scopes",
              description: "Set allowed_scopes to new value",
              args: {
                name: "ALLOWED_SCOPES",
              },
            },
            {
              name: "--api-key",
              description: "The API key for this auth provider",
              args: {
                name: "API_KEY",
                description: "String",
              },
            },
            {
              name: "--auth-provider-type-params-ge",
              description: "Configuration for Gemini Enterprise authentication",
              hidden: true,
              args: {
                name: "AUTH_PROVIDER_TYPE_PARAMS_GE",
              },
            },
            optBillingProject,
            {
              name: "--blocked-scopes",
              description: "Set blocked_scopes to new value",
              args: {
                name: "BLOCKED_SCOPES",
              },
            },
            {
              name: "--clear-allowed-scopes",
              description: "Clear allowed_scopes value and set to empty list",
            },
            {
              name: "--clear-auth-provider-type-params",
              description:
                "Set authProvider.authProviderTypeParams back to default value",
            },
            {
              name: "--clear-blocked-scopes",
              description: "Clear blocked_scopes value and set to empty list",
            },
            {
              name: "--clear-labels",
              description: "Clear labels value and set to empty map",
            },
            {
              name: "--clear-workload-ids",
              description: "Clear workload_ids value and set to empty list",
            },
            {
              name: "--clear-xaa-auth-provider-additional-parameters",
              description:
                "Clear xaa_auth_provider_additional_parameters value and set to empty map",
            },
            {
              name: "--clear-xaa-auth-provider-id-token-input-jag",
              description:
                "Clear xaa_auth_provider_id_token_input_jag value and set to null",
            },
            optConfiguration,
            {
              name: "--connector-reference-auth-provider",
              description: "The name of the referenced connector",
              args: {
                name: "CONNECTOR_REFERENCE_AUTH_PROVIDER",
                description: "String",
              },
            },
            {
              name: "--connector-reference-auth-provider-authorization-details",
              description:
                "Rich Authorization Requests (RFC 9396) detailing targeted OAuth resources/scopes, formatted as a JSON array of JSON objects",
              args: {
                name: "CONNECTOR_REFERENCE_AUTH_PROVIDER_AUTHORIZATION_DETAILS",
              },
            },
            {
              name: "--description",
              description:
                "Description of the resource. Must be less than 256 characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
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
              name: "--labels",
              description: "Set labels to new value. Labels as key-value pairs",
              args: {
                name: "LABELS",
              },
            },
            {
              name: "--location",
              description:
                "For resources [auth_provider, xaa-auth-provider-id-token-input-jag], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--no-clear-allowed-scopes",
              description: "Clear allowed_scopes value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-auth-provider-type-params",
              description:
                "Set authProvider.authProviderTypeParams back to default value",
              hidden: true,
            },
            {
              name: "--no-clear-blocked-scopes",
              description: "Clear blocked_scopes value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-labels",
              description: "Clear labels value and set to empty map",
              hidden: true,
            },
            {
              name: "--no-clear-workload-ids",
              description: "Clear workload_ids value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-xaa-auth-provider-additional-parameters",
              description:
                "Clear xaa_auth_provider_additional_parameters value and set to empty map",
              hidden: true,
            },
            {
              name: "--no-clear-xaa-auth-provider-id-token-input-jag",
              description:
                "Clear xaa_auth_provider_id_token_input_jag value and set to null",
              hidden: true,
            },
            {
              name: "--no-three-legged-oauth-enable-pkce",
              description:
                "Enables Proof Key for Code Exchange (PKCE) for the OAuth flow to prevent authorization code interception attacks",
            },
            optProject,
            optQuiet,
            {
              name: "--remove-allowed-scopes",
              description: "Remove existing value from allowed_scopes list",
              args: {
                name: "REMOVE_ALLOWED_SCOPES",
              },
            },
            {
              name: "--remove-blocked-scopes",
              description: "Remove existing value from blocked_scopes list",
              args: {
                name: "REMOVE_BLOCKED_SCOPES",
              },
            },
            {
              name: "--remove-labels",
              description:
                "Remove existing value from map labels. Sets `remove_labels` value",
              args: {
                name: "REMOVE_LABELS",
                description: "Dict",
              },
            },
            {
              name: "--remove-workload-ids",
              description: "Remove existing value from workload_ids list",
              args: {
                name: "REMOVE_WORKLOAD_IDS",
              },
            },
            {
              name: "--remove-xaa-auth-provider-additional-parameters",
              description:
                "Remove existing value from map xaa_auth_provider_additional_parameters. Sets `remove_xaa_auth_provider_additional_parameters` value",
              args: {
                name: "REMOVE_XAA_AUTH_PROVIDER_ADDITIONAL_PARAMETERS",
                description: "Dict",
              },
            },
            {
              name: "--request-id",
              description:
                "An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request",
              args: {
                name: "REQUEST_ID",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-authorization-url",
              description:
                'The authorization endpoint to send users to for consenting to delegate to the agent. For example, "https://auth.atlassian.com/authorize"',
              args: {
                name: "THREE_LEGGED_OAUTH_AUTHORIZATION_URL",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-client-id",
              description: "The client ID of the OAuth client",
              args: {
                name: "THREE_LEGGED_OAUTH_CLIENT_ID",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-client-secret",
              description: "The client secret of the OAuth client",
              args: {
                name: "THREE_LEGGED_OAUTH_CLIENT_SECRET",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-default-continue-uri",
              description:
                "The default continue URI for the 3LO flow, used when no continue URI is provided in the RetrieveCredentials request",
              args: {
                name: "THREE_LEGGED_OAUTH_DEFAULT_CONTINUE_URI",
                description: "String",
              },
            },
            {
              name: "--three-legged-oauth-enable-pkce",
              description:
                "Enables Proof Key for Code Exchange (PKCE) for the OAuth flow to prevent authorization code interception attacks. Use *--three-legged-oauth-enable-pkce* to enable and *--no-three-legged-oauth-enable-pkce* to disable",
            },
            {
              name: "--three-legged-oauth-token-url",
              description:
                'The token endpoint for requesting tokens on behalf of an end user. For example, "https://auth.atlassian.com/oauth/token"',
              args: {
                name: "THREE_LEGGED_OAUTH_TOKEN_URL",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--two-legged-oauth-client-id",
              description: "The client ID of the OAuth client",
              args: {
                name: "TWO_LEGGED_OAUTH_CLIENT_ID",
                description: "String",
              },
            },
            {
              name: "--two-legged-oauth-client-secret",
              description: "The client secret of the OAuth client",
              args: {
                name: "TWO_LEGGED_OAUTH_CLIENT_SECRET",
                description: "String",
              },
            },
            {
              name: "--two-legged-oauth-token-url",
              description: "The token endpoint of the OAuth client",
              args: {
                name: "TWO_LEGGED_OAUTH_TOKEN_URL",
                description: "String",
              },
            },
            {
              name: "--update-labels",
              description:
                "Update labels value or add key value pair. Labels as key-value pairs",
              args: {
                name: "UPDATE_LABELS",
              },
            },
            {
              name: "--update-xaa-auth-provider-additional-parameters",
              description:
                "Update xaa_auth_provider_additional_parameters value or add key value pair. Additional parameters to be passed to the token endpoint",
              args: {
                name: "UPDATE_XAA_AUTH_PROVIDER_ADDITIONAL_PARAMETERS",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
            {
              name: "--workload-ids",
              description: "Set workload_ids to new value",
              args: {
                name: "WORKLOAD_IDS",
              },
            },
            {
              name: "--xaa-auth-provider-additional-parameters",
              description:
                "Set xaa_auth_provider_additional_parameters to new value. Additional parameters to be passed to the token endpoint",
              args: {
                name: "XAA_AUTH_PROVIDER_ADDITIONAL_PARAMETERS",
              },
            },
            {
              name: "--xaa-auth-provider-client-assertion-jwt-id",
              description: "The client identifier",
              args: {
                name: "XAA_AUTH_PROVIDER_CLIENT_ASSERTION_JWT_ID",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-client-secret",
              description: "The client secret",
              args: {
                name: "XAA_AUTH_PROVIDER_CLIENT_SECRET",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-client-secret-id",
              description: "The client identifier",
              args: {
                name: "XAA_AUTH_PROVIDER_CLIENT_SECRET_ID",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-custom-issuer",
              description:
                "The issuer identifier of the target Authorization Server",
              args: {
                name: "XAA_AUTH_PROVIDER_CUSTOM_ISSUER",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-custom-issuer-token-url",
              description:
                "The token endpoint of the target OAuth authorization server to retrieve resource tokens",
              args: {
                name: "XAA_AUTH_PROVIDER_CUSTOM_ISSUER_TOKEN_URL",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-google-account",
              description:
                "Configuration for Google Account usage as the issuer",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_GOOGLE_ACCOUNT",
              },
            },
            {
              name: "--xaa-auth-provider-id-jag-input",
              description:
                "Marker message indicating the input is already an ID-JAG, so no fetching is required",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_ID_JAG_INPUT",
              },
            },
            {
              name: "--xaa-auth-provider-id-token-input-agent-identity-pool",
              description:
                "Marker message to indicate the managed Agent Identity Pool is used",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_ID_TOKEN_INPUT_AGENT_IDENTITY_POOL",
              },
            },
            {
              name: "--xaa-auth-provider-id-token-input-jag",
              description:
                "ID of the authProvider or fully qualified identifier for the authProvider",
              priority: 100,
              args: {
                name: "XAA_AUTH_PROVIDER_ID_TOKEN_INPUT_JAG",
                description: "String",
              },
            },
            {
              name: "--xaa-auth-provider-id-token-input-jag-additional-claims",
              description:
                "Optional additional claims to include when fetching an ID-JAG",
              args: {
                name: "XAA_AUTH_PROVIDER_ID_TOKEN_INPUT_JAG_ADDITIONAL_CLAIMS",
              },
            },
            {
              name: "--xaa-auth-provider-workforce-identity-federation",
              description:
                "Configuration for Workforce Identity Federation usage as the issuer",
              hidden: true,
              args: {
                name: "XAA_AUTH_PROVIDER_WORKFORCE_IDENTITY_FEDERATION",
              },
            },
          ],
          args: {
            name: "AUTH_PROVIDER",
            description:
              "ID of the authProvider or fully qualified identifier for the authProvider",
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
