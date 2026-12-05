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

const optAddServiceAttachments: Fig.Option = {
  name: "--add-service-attachments",
  description: "Add new value to service_attachments list",
  args: {
    name: "ADD_SERVICE_ATTACHMENTS",
  },
};

const optAiApplication: Fig.Option = {
  name: "--ai-application",
  description:
    "ID of the aiApplication or fully qualified identifier for the aiApplication",
  priority: 100,
  args: {
    name: "AI_APPLICATION",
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

const optClearServiceAttachments: Fig.Option = {
  name: "--clear-service-attachments",
  description: "Clear service_attachments value and set to empty list",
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
  description: "The location id of the agent resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation3: Fig.Option = {
  name: "--location",
  description: "The location id of the aiApplication resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation4: Fig.Option = {
  name: "--location",
  description: "The location id of the binding resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation5: Fig.Option = {
  name: "--location",
  description: "The location id of the endpoint resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation6: Fig.Option = {
  name: "--location",
  description: "The location id of the mcpServer resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation7: Fig.Option = {
  name: "--location",
  description: "The location id of the operation resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation8: Fig.Option = {
  name: "--location",
  description: "The location id of the revision resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation9: Fig.Option = {
  name: "--location",
  description: "The location id of the service resource",
  args: {
    name: "LOCATION",
    description: "String",
  },
};

const optLocation10: Fig.Option = {
  name: "--location",
  description: "The location id of the skill resource",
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

const optNoClearServiceAttachments: Fig.Option = {
  name: "--no-clear-service-attachments",
  description: "Clear service_attachments value and set to empty list",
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

const optRemoveServiceAttachments: Fig.Option = {
  name: "--remove-service-attachments",
  description: "Remove existing value from service_attachments list",
  args: {
    name: "REMOVE_SERVICE_ATTACHMENTS",
  },
};

const optRequestId: Fig.Option = {
  name: "--request-id",
  description: "An optional request ID to identify requests",
  args: {
    name: "REQUEST_ID",
    description: "String",
  },
};

const optRequestId2: Fig.Option = {
  name: "--request-id",
  description:
    "An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request",
  args: {
    name: "REQUEST_ID",
    description: "String",
  },
};

const optRequestId3: Fig.Option = {
  name: "--request-id",
  description: "Signed UUID request idempotency token",
  args: {
    name: "REQUEST_ID",
    description: "String",
  },
};

const optServiceAttachments: Fig.Option = {
  name: "--service-attachments",
  description: "Set service_attachments to new value",
  args: {
    name: "SERVICE_ATTACHMENTS",
  },
};

const optSkill: Fig.Option = {
  name: "--skill",
  description: "The skill id of the revision resource",
  args: {
    name: "SKILL",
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

const optSourceIdentifier: Fig.Option = {
  name: "--source-identifier",
  description: "The identifier of the source Agent. Format:",
  args: {
    name: "SOURCE_IDENTIFIER",
    description: "String",
  },
};

const optTargetIdentifier: Fig.Option = {
  name: "--target-identifier",
  description:
    "The identifier of the target Agent, MCP Server, or Endpoint. Format:",
  args: {
    name: "TARGET_IDENTIFIER",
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
  name: "agent-registry",
  description: "Manage Agent Registry resources",
  subcommands: [
    {
      name: "agents",
      description: "Manage Agent resources",
      subcommands: [
        {
          name: "describe",
          description: "Get details of an agent",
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
            name: "AGENT",
            description:
              "ID of the agent or fully qualified identifier for the agent",
          },
        },
        {
          name: "list",
          description: "List accessible agents",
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
          name: "search",
          description: "Search for agents matching a query",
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
            {
              name: "--page-size",
              description:
                "The maximum number of agents to return. The service may return fewer than this value. If unspecified, at most 20 agents will be returned. The maximum value is 100; values above 100 will be coerced to 100",
              args: {
                name: "PAGE_SIZE",
                description: "Int",
              },
            },
            {
              name: "--page-token",
              description:
                "A page token, received from a previous `SearchAgents` call",
              args: {
                name: "PAGE_TOKEN",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            {
              name: "--search-string",
              description:
                "Search criteria used to select the Agents to return. If no search criteria is specified then all accessible Agents will be returned",
              args: {
                name: "SEARCH_STRING",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Modify agent parameters",
          hidden: true,
          options: [
            optAccessTokenFile,
            optAccount,
            optAddServiceAttachments,
            optAsync,
            optBillingProject,
            optClearServiceAttachments,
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
            optNoAsync,
            optNoClearServiceAttachments,
            optProject,
            optQuiet,
            optRemoveServiceAttachments,
            optServiceAttachments,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AGENT",
            description:
              "ID of the agent or fully qualified identifier for the agent",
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
      name: "ai-applications",
      description: "Manage AI Application resources",
      hidden: true,
      subcommands: [
        {
          name: "agents",
          description: "Manage Agent subresources under an AI Application",
          hidden: true,
          subcommands: [
            {
              name: "create",
              description: "Add an Agent to an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                optAiApplication,
                optAsync,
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
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TARGET_AGENT",
                description:
                  "The resource URI of the Agent to add (e.g., `//agentregistry.googleapis.com/projects/...`)",
              },
            },
            {
              name: "delete",
              description: "Remove an Agent from an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--ai-application",
                  description: "The aiApplication id of the agent resource",
                  args: {
                    name: "AI_APPLICATION",
                    description: "String",
                  },
                },
                optAsync,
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
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "AGENT",
                description:
                  "ID of the agent or fully qualified identifier for the agent",
              },
            },
            {
              name: "describe",
              description: "Get details of an Agent in an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--ai-application",
                  description: "The aiApplication id of the agent resource",
                  args: {
                    name: "AI_APPLICATION",
                    description: "String",
                  },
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
                optLocation2,
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "AGENT",
                description:
                  "ID of the agent or fully qualified identifier for the agent",
              },
            },
            {
              name: "list",
              description: "List Agents in an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                optAiApplication,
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
          name: "create",
          description: "Create a new AI Application",
          hidden: true,
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--business-owners",
              description: "Business owners of the application",
              args: {
                name: "BUSINESS_OWNERS",
              },
            },
            optConfiguration,
            {
              name: "--criticality-type",
              description:
                "Criticality type of the application. _CRITICALITY_TYPE_ must be one of:",
              args: {
                name: "CRITICALITY_TYPE",
                suggestions: ["high", "low", "medium", "mission-critical"],
              },
            },
            {
              name: "--description",
              description: "User-defined description of the AI Application",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--developer-owners",
              description: "Developer owners of the application",
              args: {
                name: "DEVELOPER_OWNERS",
              },
            },
            {
              name: "--display-name",
              description: "User-defined display name for the AI Application",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            optEndpointMode,
            {
              name: "--environment-type",
              description:
                "Environment type of the application. _ENVIRONMENT_TYPE_ must be one of:",
              args: {
                name: "ENVIRONMENT_TYPE",
                suggestions: ["development", "production", "staging", "test"],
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
            optNoAsync,
            {
              name: "--operator-owners",
              description: "Operator owners of the application",
              args: {
                name: "OPERATOR_OWNERS",
              },
            },
            optProject,
            optQuiet,
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AI_APPLICATION",
            description:
              "ID of the aiApplication or fully qualified identifier for the aiApplication",
          },
        },
        {
          name: "delete",
          description: "Delete an AI Application",
          hidden: true,
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            {
              name: "--force",
              description:
                "If set to true, any child resources under this AI Application will also be deleted. Otherwise, the request will only succeed if the AI Application has no child resources",
            },
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation3,
            optLogHttp,
            optNoAsync,
            {
              name: "--no-force",
              description:
                "If set to true, any child resources under this AI Application will also be deleted. Otherwise, the request will only succeed if the AI Application has no child resources",
              hidden: true,
            },
            optProject,
            optQuiet,
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AI_APPLICATION",
            description:
              "ID of the aiApplication or fully qualified identifier for the aiApplication",
          },
        },
        {
          name: "describe",
          description: "Get details of an AI Application",
          hidden: true,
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
            optLocation3,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AI_APPLICATION",
            description:
              "ID of the aiApplication or fully qualified identifier for the aiApplication",
          },
        },
        {
          name: "endpoints",
          description: "Manage Endpoint subresources under an AI Application",
          hidden: true,
          subcommands: [
            {
              name: "create",
              description: "Add an Endpoint to an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                optAiApplication,
                optAsync,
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
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TARGET_ENDPOINT",
                description:
                  "The resource URI of the Endpoint to add (e.g., `//agentregistry.googleapis.com/projects/...`)",
              },
            },
            {
              name: "delete",
              description: "Remove an Endpoint from an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--ai-application",
                  description: "The aiApplication id of the endpoint resource",
                  args: {
                    name: "AI_APPLICATION",
                    description: "String",
                  },
                },
                optAsync,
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
                optLocation5,
                optLogHttp,
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "ENDPOINT",
                description:
                  "ID of the endpoint or fully qualified identifier for the endpoint",
              },
            },
            {
              name: "describe",
              description: "Get details of an Endpoint in an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--ai-application",
                  description: "The aiApplication id of the endpoint resource",
                  args: {
                    name: "AI_APPLICATION",
                    description: "String",
                  },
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
                optLocation5,
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "ENDPOINT",
                description:
                  "ID of the endpoint or fully qualified identifier for the endpoint",
              },
            },
            {
              name: "list",
              description: "List Endpoints in an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                optAiApplication,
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
          name: "list",
          description: "List AI Applications",
          hidden: true,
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
        {
          name: "mcp-servers",
          description: "Manage McpServer subresources under an AI Application",
          hidden: true,
          subcommands: [
            {
              name: "create",
              description: "Add an MCP Server to an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                optAiApplication,
                optAsync,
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
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "TARGET_MCP_SERVER",
                description:
                  "The resource URI of the MCP Server to add (e.g., `//agentregistry.googleapis.com/projects/...`)",
              },
            },
            {
              name: "delete",
              description: "Remove an MCP Server from an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--ai-application",
                  description: "The aiApplication id of the mcpServer resource",
                  args: {
                    name: "AI_APPLICATION",
                    description: "String",
                  },
                },
                optAsync,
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
                optLocation6,
                optLogHttp,
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "MCP_SERVER",
                description:
                  "ID of the mcpServer or fully qualified identifier for the mcpServer",
              },
            },
            {
              name: "describe",
              description: "Get details of an MCP Server in an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--ai-application",
                  description: "The aiApplication id of the mcpServer resource",
                  args: {
                    name: "AI_APPLICATION",
                    description: "String",
                  },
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
                optLocation6,
                optLogHttp,
                optProject,
                optQuiet,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "MCP_SERVER",
                description:
                  "ID of the mcpServer or fully qualified identifier for the mcpServer",
              },
            },
            {
              name: "list",
              description: "List MCP Servers in an AI Application",
              hidden: true,
              options: [
                optAccessTokenFile,
                optAccount,
                optAiApplication,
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
          name: "update",
          description: "Modify AI Application parameters",
          hidden: true,
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-business-owners",
              description:
                "Add new value to business_owners list. Business owners of the application",
              args: {
                name: "ADD_BUSINESS_OWNERS",
              },
            },
            {
              name: "--add-developer-owners",
              description:
                "Add new value to developer_owners list. Developer owners of the application",
              args: {
                name: "ADD_DEVELOPER_OWNERS",
              },
            },
            {
              name: "--add-operator-owners",
              description:
                "Add new value to operator_owners list. Operator owners of the application",
              args: {
                name: "ADD_OPERATOR_OWNERS",
              },
            },
            optAsync,
            optBillingProject,
            {
              name: "--business-owners",
              description:
                "Set business_owners to new value. Business owners of the application",
              args: {
                name: "BUSINESS_OWNERS",
              },
            },
            {
              name: "--clear-business-owners",
              description: "Clear business_owners value and set to empty list",
            },
            {
              name: "--clear-developer-owners",
              description: "Clear developer_owners value and set to empty list",
            },
            {
              name: "--clear-operator-owners",
              description: "Clear operator_owners value and set to empty list",
            },
            optConfiguration,
            {
              name: "--criticality-type",
              description:
                "Criticality type of the application. _CRITICALITY_TYPE_ must be one of:",
              args: {
                name: "CRITICALITY_TYPE",
                suggestions: ["high", "low", "medium", "mission-critical"],
              },
            },
            {
              name: "--description",
              description: "User-defined description of the AI Application",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--developer-owners",
              description:
                "Set developer_owners to new value. Developer owners of the application",
              args: {
                name: "DEVELOPER_OWNERS",
              },
            },
            {
              name: "--display-name",
              description: "User-defined display name for the AI Application",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            optEndpointMode,
            {
              name: "--environment-type",
              description:
                "Environment type of the application. _ENVIRONMENT_TYPE_ must be one of:",
              args: {
                name: "ENVIRONMENT_TYPE",
                suggestions: ["development", "production", "staging", "test"],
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
            optNoAsync,
            {
              name: "--no-clear-business-owners",
              description: "Clear business_owners value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-developer-owners",
              description: "Clear developer_owners value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-operator-owners",
              description: "Clear operator_owners value and set to empty list",
              hidden: true,
            },
            {
              name: "--operator-owners",
              description:
                "Set operator_owners to new value. Operator owners of the application",
              args: {
                name: "OPERATOR_OWNERS",
              },
            },
            optProject,
            optQuiet,
            {
              name: "--remove-business-owners",
              description:
                "Remove existing value from business_owners list. Business owners of the application",
              args: {
                name: "REMOVE_BUSINESS_OWNERS",
              },
            },
            {
              name: "--remove-developer-owners",
              description:
                "Remove existing value from developer_owners list. Developer owners of the application",
              args: {
                name: "REMOVE_DEVELOPER_OWNERS",
              },
            },
            {
              name: "--remove-operator-owners",
              description:
                "Remove existing value from operator_owners list. Operator owners of the application",
              args: {
                name: "REMOVE_OPERATOR_OWNERS",
              },
            },
            optRequestId,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AI_APPLICATION",
            description:
              "ID of the aiApplication or fully qualified identifier for the aiApplication",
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
      name: "bindings",
      description: "Manage Binding resources",
      subcommands: [
        {
          name: "create",
          description: "Create a new binding",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            {
              name: "--auth-provider-binding",
              description:
                "The resource name of the target AuthProvider. Format:",
              priority: 100,
              args: {
                name: "AUTH_PROVIDER_BINDING",
                description: "String",
              },
            },
            {
              name: "--auth-provider-binding-continue-uri",
              description:
                "The continue URI of the AuthProvider. The URI is used to reauthenticate the user and finalize the managed OAuth flow",
              args: {
                name: "AUTH_PROVIDER_BINDING_CONTINUE_URI",
                description: "String",
              },
            },
            {
              name: "--auth-provider-binding-scopes",
              description: "The list of OAuth2 scopes of the AuthProvider",
              args: {
                name: "AUTH_PROVIDER_BINDING_SCOPES",
                description: "List",
              },
            },
            optBillingProject,
            optConfiguration,
            {
              name: "--description",
              description:
                "User-defined description of a Binding. Can have a maximum length of `2048` characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description:
                "User-defined display name for the Binding. Can have a maximum length of `63` characters",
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
            optRequestId2,
            optSourceIdentifier,
            optTargetIdentifier,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BINDING",
            description:
              "ID of the binding or fully qualified identifier for the binding",
          },
        },
        {
          name: "delete",
          description: "Delete a binding connection",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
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
            optLocation4,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            {
              name: "--request-id",
              description:
                "An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request",
              args: {
                name: "REQUEST_ID",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BINDING",
            description:
              "ID of the binding or fully qualified identifier for the binding",
          },
        },
        {
          name: "describe",
          description: "Retrieve binding details",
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
            optLocation4,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BINDING",
            description:
              "ID of the binding or fully qualified identifier for the binding",
          },
        },
        {
          name: "fetch-available",
          description: "Fetch bindings",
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
            optPageSize,
            optProject,
            optQuiet,
            optSortBy,
            optSourceIdentifier,
            optTargetIdentifier,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "list",
          description: "List bindings",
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
          description: "Modify binding parameters",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-auth-provider-binding-scopes",
              description: "Add new value to auth_provider_binding_scopes list",
              args: {
                name: "ADD_AUTH_PROVIDER_BINDING_SCOPES",
              },
            },
            optAsync,
            {
              name: "--auth-provider-binding",
              description:
                "The resource name of the target AuthProvider. Format:",
              args: {
                name: "AUTH_PROVIDER_BINDING",
                description: "String",
              },
            },
            {
              name: "--auth-provider-binding-continue-uri",
              description:
                "The continue URI of the AuthProvider. The URI is used to reauthenticate the user and finalize the managed OAuth flow",
              args: {
                name: "AUTH_PROVIDER_BINDING_CONTINUE_URI",
                description: "String",
              },
            },
            {
              name: "--auth-provider-binding-scopes",
              description: "Set auth_provider_binding_scopes to new value",
              args: {
                name: "AUTH_PROVIDER_BINDING_SCOPES",
              },
            },
            optBillingProject,
            {
              name: "--clear-auth-provider-binding",
              description:
                "Set binding.authProviderBinding back to default value",
            },
            {
              name: "--clear-auth-provider-binding-scopes",
              description:
                "Clear auth_provider_binding_scopes value and set to empty list",
            },
            {
              name: "--clear-source",
              description: "Set binding.source back to default value",
            },
            {
              name: "--clear-target",
              description: "Set binding.target back to default value",
            },
            optConfiguration,
            {
              name: "--description",
              description:
                "User-defined description of a Binding. Can have a maximum length of `2048` characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description:
                "User-defined display name for the Binding. Can have a maximum length of `63` characters",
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
            {
              name: "--no-clear-auth-provider-binding",
              description:
                "Set binding.authProviderBinding back to default value",
              hidden: true,
            },
            {
              name: "--no-clear-auth-provider-binding-scopes",
              description:
                "Clear auth_provider_binding_scopes value and set to empty list",
              hidden: true,
            },
            {
              name: "--no-clear-source",
              description: "Set binding.source back to default value",
              hidden: true,
            },
            {
              name: "--no-clear-target",
              description: "Set binding.target back to default value",
              hidden: true,
            },
            optProject,
            optQuiet,
            {
              name: "--remove-auth-provider-binding-scopes",
              description:
                "Remove existing value from auth_provider_binding_scopes list",
              args: {
                name: "REMOVE_AUTH_PROVIDER_BINDING_SCOPES",
              },
            },
            optRequestId2,
            optSourceIdentifier,
            optTargetIdentifier,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "BINDING",
            description:
              "ID of the binding or fully qualified identifier for the binding",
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
      name: "endpoints",
      description: "Manage Endpoint resources",
      subcommands: [
        {
          name: "describe",
          description: "Retrieve endpoint details",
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
            name: "ENDPOINT",
            description:
              "ID of the endpoint or fully qualified identifier for the endpoint",
          },
        },
        {
          name: "list",
          description: "Enumerate service endpoints",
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
          description: "Modify endpoint parameters",
          hidden: true,
          options: [
            optAccessTokenFile,
            optAccount,
            optAddServiceAttachments,
            optAsync,
            optBillingProject,
            optClearServiceAttachments,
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
            optLocation5,
            optLogHttp,
            optNoAsync,
            optNoClearServiceAttachments,
            optProject,
            optQuiet,
            optRemoveServiceAttachments,
            optServiceAttachments,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "ENDPOINT",
            description:
              "ID of the endpoint or fully qualified identifier for the endpoint",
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
      name: "findings",
      description: "Manage Finding resources",
      subcommands: [
        {
          name: "describe",
          description: "Get details of a finding",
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
              description: "The location id of the finding resource",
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
            name: "FINDING",
            description:
              "ID of the finding or fully qualified identifier for the finding",
          },
        },
        {
          name: "list",
          description: "List findings",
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
      name: "mcp-servers",
      description: "Manage Mcp Server resources",
      subcommands: [
        {
          name: "describe",
          description: "Get details of an MCP server",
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
            optLocation6,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "MCP_SERVER",
            description:
              "ID of the mcpServer or fully qualified identifier for the mcpServer",
          },
        },
        {
          name: "list",
          description: "List registered MCP servers",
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
          name: "search",
          description: "Search MCP servers matching criteria",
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
            {
              name: "--page-size",
              description:
                "The maximum number of MCP servers to return. The service may return fewer than this value. If unspecified, at most 20 servers will be returned. The maximum value is 100; values above 100 will be coerced to 100",
              args: {
                name: "PAGE_SIZE",
                description: "Int",
              },
            },
            {
              name: "--page-token",
              description:
                "A page token, received from a previous `SearchMcpServers` call",
              args: {
                name: "PAGE_TOKEN",
                description: "String",
              },
            },
            optProject,
            optQuiet,
            {
              name: "--search-string",
              description:
                "Search criteria used to select the MCP Servers to return. If no search criteria is specified then all accessible MCP Servers will be returned",
              args: {
                name: "SEARCH_STRING",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "update",
          description: "Modify MCP server parameters",
          hidden: true,
          options: [
            optAccessTokenFile,
            optAccount,
            optAddServiceAttachments,
            optAsync,
            optBillingProject,
            optClearServiceAttachments,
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
            optLocation6,
            optLogHttp,
            optNoAsync,
            optNoClearServiceAttachments,
            optProject,
            optQuiet,
            optRemoveServiceAttachments,
            optServiceAttachments,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "MCP_SERVER",
            description:
              "ID of the mcpServer or fully qualified identifier for the mcpServer",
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
      name: "operations",
      description: "Manage Operation resources",
      subcommands: [
        {
          name: "cancel",
          description: "Cancel operations",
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
            optLocation7,
            optLogHttp,
            optProject,
            optQuiet,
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
          name: "delete",
          description: "Delete operations",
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
            optLocation7,
            optLogHttp,
            optProject,
            optQuiet,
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
          name: "describe",
          description: "Describe operations",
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
            optLocation7,
            optLogHttp,
            optProject,
            optQuiet,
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
          description: "List operations",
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
          name: "wait",
          description: "Wait operations",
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
            optLocation7,
            optLogHttp,
            optProject,
            optQuiet,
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
      name: "publishers",
      description: "Manage Publisher resources",
      subcommands: [
        {
          name: "describe",
          description: "Describe publishers",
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
              description: "The location id of the publisher resource",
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
            name: "PUBLISHER",
            description:
              "ID of the publisher or fully qualified identifier for the publisher",
          },
        },
        {
          name: "list",
          description: "List publishers",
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
      name: "services",
      description: "Manage Service resources",
      subcommands: [
        {
          name: "create",
          description: "Register a new service",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--agent-spec-content",
              description:
                "The content of the Agent spec in the JSON format. This payload is validated against the schema for the specified type. The content size is limited to `10KB`",
              args: {
                name: "AGENT_SPEC_CONTENT",
              },
            },
            {
              name: "--agent-spec-type",
              description:
                "The type of the agent spec content. _AGENT_SPEC_TYPE_ must be one of:",
              priority: 100,
              args: {
                name: "AGENT_SPEC_TYPE",
                suggestions: ["a2a-agent-card", "no-spec"],
              },
            },
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--description",
              description:
                "User-defined description of an Service. Can have a maximum length of `2048` characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description:
                "User-defined display name for the Service. Can have a maximum length of `63` characters",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            {
              name: "--endpoint-spec-content",
              description:
                "The content of the endpoint spec. Reserved for future use",
              args: {
                name: "ENDPOINT_SPEC_CONTENT",
              },
            },
            {
              name: "--endpoint-spec-type",
              description:
                "The type of the endpoint spec content. _ENDPOINT_SPEC_TYPE_ must be (only one value is supported):",
              priority: 100,
              args: {
                name: "ENDPOINT_SPEC_TYPE",
                suggestions: ["no-spec", "openapi-spec"],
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
              name: "--interfaces",
              description: "The connection details for the Service",
              args: {
                name: "INTERFACES",
              },
            },
            optLocation9,
            optLogHttp,
            {
              name: "--mcp-server-spec-content",
              description:
                "The content of the MCP Server spec. This payload is validated against the schema for the specified type. The content size is limited to `10KB`",
              args: {
                name: "MCP_SERVER_SPEC_CONTENT",
              },
            },
            {
              name: "--mcp-server-spec-type",
              description:
                "The type of the MCP Server spec content. _MCP_SERVER_SPEC_TYPE_ must be one of:",
              priority: 100,
              args: {
                name: "MCP_SERVER_SPEC_TYPE",
                suggestions: ["no-spec", "tool-spec"],
              },
            },
            optNoAsync,
            optProject,
            optQuiet,
            optRequestId2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SERVICE",
            description:
              "ID of the service or fully qualified identifier for the service",
          },
        },
        {
          name: "delete",
          description: "Remove a registered service",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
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
            optLocation9,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            {
              name: "--request-id",
              description:
                "An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request",
              args: {
                name: "REQUEST_ID",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SERVICE",
            description:
              "ID of the service or fully qualified identifier for the service",
          },
        },
        {
          name: "describe",
          description: "Get details of a registered service",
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
            optLocation9,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SERVICE",
            description:
              "ID of the service or fully qualified identifier for the service",
          },
        },
        {
          name: "list",
          description: "List registered services",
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
          description: "Modify service parameters",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-interfaces",
              description:
                "Add new value to interfaces list. The connection details for the Service",
              args: {
                name: "ADD_INTERFACES",
              },
            },
            {
              name: "--agent-spec-content",
              description:
                "The content of the Agent spec in the JSON format. This payload is validated against the schema for the specified type. The content size is limited to `10KB`",
              args: {
                name: "AGENT_SPEC_CONTENT",
              },
            },
            optAsync,
            optBillingProject,
            {
              name: "--clear-interfaces",
              description: "Clear interfaces value and set to empty list",
            },
            optConfiguration,
            {
              name: "--description",
              description:
                "User-defined description of an Service. Can have a maximum length of `2048` characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description:
                "User-defined display name for the Service. Can have a maximum length of `63` characters",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            {
              name: "--endpoint-spec-content",
              description:
                "The content of the endpoint spec. Reserved for future use",
              args: {
                name: "ENDPOINT_SPEC_CONTENT",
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
              name: "--interfaces",
              description:
                "Set interfaces to new value. The connection details for the Service",
              args: {
                name: "INTERFACES",
              },
            },
            optLocation9,
            optLogHttp,
            {
              name: "--mcp-server-spec-content",
              description:
                "The content of the MCP Server spec. This payload is validated against the schema for the specified type. The content size is limited to `10KB`",
              args: {
                name: "MCP_SERVER_SPEC_CONTENT",
              },
            },
            optNoAsync,
            {
              name: "--no-clear-interfaces",
              description: "Clear interfaces value and set to empty list",
              hidden: true,
            },
            optProject,
            optQuiet,
            {
              name: "--remove-interfaces",
              description:
                "Remove existing value from interfaces list. The connection details for the Service",
              args: {
                name: "REMOVE_INTERFACES",
              },
            },
            optRequestId2,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SERVICE",
            description:
              "ID of the service or fully qualified identifier for the service",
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
      name: "skill-encryption-spec",
      description: "Manage the Skill encryption spec of a location",
      subcommands: [
        {
          name: "describe",
          description: "Describe the Skill encryption spec of a location",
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
          ],
        },
        {
          name: "update",
          description: "Update the Skill encryption spec of a location",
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
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--kms-key",
              description:
                "Resource name of the Cloud KMS key that is used to encrypt Skills in the location, in the format `projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY`",
              priority: 100,
              args: {
                name: "KMS_KEY",
                description: "String",
              },
            },
            optLocation,
            optLogHttp,
            optNoAsync,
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
      name: "skills",
      description: "Manage Skill resources",
      subcommands: [
        {
          name: "add-iam-policy-binding",
          description: "Add IAM policy binding for a skill",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            {
              name: "--condition",
              description:
                "A condition to include in the binding. When the condition is explicitly specified as `None` (`--condition=None`), a binding without a condition is added. When the condition is specified and is not `None`, `--role` cannot be a basic role. Basic roles are `roles/editor`, `roles/owner`, and `roles/viewer`. For more on conditions, refer to the conditions overview guide: https://cloud.google.com/iam/docs/conditions-overview",
              args: {
                name: "KEY=VALUE",
                description: "Dict",
              },
            },
            {
              name: "--condition-from-file",
              description:
                "Path to a local JSON or YAML file that defines the condition. To see available fields, see the help for `--condition`. Use a full or relative path to a local file containing the value of condition",
              args: {
                name: "CONDITION_FROM_FILE",
                template: "filepaths",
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
            optLocation10,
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
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
          },
        },
        {
          name: "create",
          description: "Create skills",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--default-revision",
              description:
                "ID of the revision or fully qualified identifier for the revision",
              priority: 100,
              args: {
                name: "DEFAULT_REVISION",
                description: "String",
              },
            },
            {
              name: "--description",
              description:
                "Brief summary describing the capabilities of the skill. Maximum length is 2048 characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description:
                "Human-readable display name of the skill. Maximum length is 128 characters",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            optEndpointMode,
            optFlagsFile,
            optFlatten,
            optFormat,
            {
              name: "--gcs-source-generation",
              description:
                "Cloud Storage object generation ID. If not specified, the latest generation is used",
              args: {
                name: "GCS_SOURCE_GENERATION",
                description: "Int",
              },
            },
            {
              name: "--gcs-source-uri",
              description:
                "Cloud Storage object URI. Format: `gs://{bucket_name}/{object_name}`",
              priority: 100,
              args: {
                name: "GCS_SOURCE_URI",
                description: "String",
              },
            },
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--initial-revision-name",
              description:
                "Identifier. Resource name of the SkillRevision. Format: `projects/{project}/locations/{location}/skills/{skill}/revisions/{revision}`",
              args: {
                name: "INITIAL_REVISION_NAME",
                description: "String",
              },
            },
            {
              name: "--location",
              description:
                "For resources [skill, default-revision, publisher], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optNoAsync,
            {
              name: "--payload",
              description:
                "Local path to the ZIP archive payload containing the skill",
              priority: 100,
              args: {
                name: "PAYLOAD",
                description: "String",
              },
            },
            optProject,
            {
              name: "--publisher",
              description:
                "ID of the publisher or fully qualified identifier for the publisher",
              priority: 100,
              args: {
                name: "PUBLISHER",
                description: "String",
              },
            },
            optQuiet,
            optRequestId3,
            {
              name: "--scanning-policy",
              description:
                "Scanning policy for security analysis. _SCANNING_POLICY_ must be one of:",
              args: {
                name: "SCANNING_POLICY",
                suggestions: [
                  "disabled",
                  "enabled-blocking",
                  "enabled-nonblocking",
                ],
              },
            },
            {
              name: "--target-state",
              description:
                "User-managed target state of the skill. _TARGET_STATE_ must be one of:",
              args: {
                name: "TARGET_STATE",
                suggestions: [
                  "active",
                  "decommissioned",
                  "deprecated",
                  "disabled",
                  "draft",
                  "target-state-active",
                  "target-state-decommissioned",
                  "target-state-deprecated",
                  "target-state-disabled",
                  "target-state-draft",
                ],
              },
            },
            optTraceToken,
            {
              name: "--type",
              description:
                "Structural deployment type (SIMPLE leaf vs COMPOSITE bundle). _TYPE_ must be (only one value is supported):",
              args: {
                name: "TYPE",
                suggestions: ["simple"],
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
          },
        },
        {
          name: "delete",
          description: "Delete skills",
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
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            optLocation10,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optRequestId3,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
          },
        },
        {
          name: "describe",
          description: "Describe skills",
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
            optLocation10,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
          },
        },
        {
          name: "get-iam-policy",
          description: "Get the IAM policy for a skill",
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
            optLocation10,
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
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
          },
        },
        {
          name: "list",
          description: "List skills",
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
        {
          name: "remove-iam-policy-binding",
          description: "Remove IAM policy binding from a skill",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--all",
              description:
                "Remove all bindings with this role and principal, irrespective of any conditions",
            },
            optBillingProject,
            {
              name: "--condition",
              description:
                "The condition of the binding that you want to remove. When the condition is explicitly specified as `None` (`--condition=None`), a binding without a condition is removed. Otherwise, only a binding with a condition that exactly matches the specified condition (including the optional description) is removed. For more on conditions, refer to the conditions overview guide: https://cloud.google.com/iam/docs/conditions-overview",
              args: {
                name: "KEY=VALUE",
                description: "Dict",
              },
            },
            {
              name: "--condition-from-file",
              description:
                "Path to a local JSON or YAML file that defines the condition. To see available fields, see the help for `--condition`. Use a full or relative path to a local file containing the value of condition",
              args: {
                name: "CONDITION_FROM_FILE",
                template: "filepaths",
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
            optLocation10,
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
            {
              name: "--no-all",
              description:
                "Remove all bindings with this role and principal, irrespective of any conditions",
              hidden: true,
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
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
          },
        },
        {
          name: "revisions",
          description: "Manage Skill Revision resources",
          subcommands: [
            {
              name: "create",
              description: "Create a Skill Revision",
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
                {
                  name: "--gcs-source-generation",
                  description:
                    "Cloud Storage object generation ID. If not specified, the latest generation is used",
                  args: {
                    name: "GCS_SOURCE_GENERATION",
                    description: "Int",
                  },
                },
                {
                  name: "--gcs-source-uri",
                  description:
                    "Cloud Storage object URI. Format: `gs://{bucket_name}/{object_name}`",
                  priority: 100,
                  args: {
                    name: "GCS_SOURCE_URI",
                    description: "String",
                  },
                },
                {
                  name: "--help",
                  description: "Display detailed help",
                },
                optImpersonateServiceAccount,
                optLocation8,
                optLogHttp,
                optNoAsync,
                {
                  name: "--payload",
                  description:
                    "Local path to the ZIP archive payload containing the skill",
                  priority: 100,
                  args: {
                    name: "PAYLOAD",
                    description: "String",
                  },
                },
                optProject,
                optQuiet,
                optRequestId3,
                optSkill,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "REVISION",
                description:
                  "ID of the revision or fully qualified identifier for the revision",
              },
            },
            {
              name: "delete",
              description: "Delete skillRevisions",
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
                {
                  name: "--help",
                  description: "Display detailed help",
                },
                optImpersonateServiceAccount,
                optLocation8,
                optLogHttp,
                optNoAsync,
                optProject,
                optQuiet,
                optRequestId3,
                optSkill,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "REVISION",
                description:
                  "ID of the revision or fully qualified identifier for the revision",
              },
            },
            {
              name: "describe",
              description: "Describe skillRevisions",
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
                optLocation8,
                optLogHttp,
                optProject,
                optQuiet,
                optSkill,
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "REVISION",
                description:
                  "ID of the revision or fully qualified identifier for the revision",
              },
            },
            {
              name: "download",
              description: "Download the payload of a Skill Revision",
              options: [
                optAccessTokenFile,
                optAccount,
                {
                  name: "--allow-overwrite",
                  description: "Overwrite the local file if it already exists",
                },
                optBillingProject,
                optConfiguration,
                {
                  name: "--destination",
                  description:
                    "The path (directory or file) where you want to download the payload",
                  priority: 100,
                  args: {
                    name: "DESTINATION",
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
                  description: "The Cloud location for the revision",
                  args: {
                    name: "LOCATION",
                    description: "String",
                  },
                },
                optLogHttp,
                {
                  name: "--no-allow-overwrite",
                  description: "Overwrite the local file if it already exists",
                  hidden: true,
                },
                optProject,
                optQuiet,
                {
                  name: "--skill",
                  description: "The Skill ID for the revision",
                  args: {
                    name: "SKILL",
                    description: "String",
                  },
                },
                optTraceToken,
                optUserOutputEnabled,
                optVerbosity,
              ],
              args: {
                name: "REVISION",
                description:
                  "ID of the revision or fully qualified identifier for the revision",
              },
            },
            {
              name: "list",
              description: "List skillRevisions",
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
                optLocation10,
                optLogHttp,
                optNoUri,
                optPageSize,
                optProject,
                optQuiet,
                {
                  name: "--skill",
                  description:
                    "ID of the skill or fully qualified identifier for the skill",
                  priority: 100,
                  args: {
                    name: "SKILL",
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
          name: "search",
          description: "Search skills",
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
            optPageSize,
            optProject,
            {
              name: "--query",
              description:
                "Search criteria used to select the Skills to return. If no search criteria is specified then all accessible Skills will be returned",
              args: {
                name: "QUERY",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--search-type",
              description: "The type of search. _SEARCH_TYPE_ must be one of:",
              args: {
                name: "SEARCH_TYPE",
                suggestions: ["keyword", "semantic"],
              },
            },
            optSortBy,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "set-iam-policy",
          description: "Set the IAM policy for a skill",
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
            optLocation10,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: [
            {
              name: "SKILL",
              description:
                "ID of the skill or fully qualified identifier for the skill",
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
          description: "Update skills",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--clear-default-revision",
              description: "Clear default_revision value and set to null",
            },
            {
              name: "--clear-initial-revision",
              description: "Set skill.initialRevision back to default value",
            },
            optConfiguration,
            {
              name: "--default-revision",
              description:
                "ID of the revision or fully qualified identifier for the revision",
              priority: 100,
              args: {
                name: "DEFAULT_REVISION",
                description: "String",
              },
            },
            {
              name: "--description",
              description:
                "Brief summary describing the capabilities of the skill. Maximum length is 2048 characters",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--display-name",
              description:
                "Human-readable display name of the skill. Maximum length is 128 characters",
              args: {
                name: "DISPLAY_NAME",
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
              name: "--initial-revision-name",
              description:
                "Identifier. Resource name of the SkillRevision. Format: `projects/{project}/locations/{location}/skills/{skill}/revisions/{revision}`",
              args: {
                name: "INITIAL_REVISION_NAME",
                description: "String",
              },
            },
            {
              name: "--location",
              description:
                "For resources [skill, default-revision, publisher], provides fallback value for resource location attribute. When the resource's full URI path is not provided, location will fallback to this flag value",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            optNoAsync,
            {
              name: "--no-clear-default-revision",
              description: "Clear default_revision value and set to null",
              hidden: true,
            },
            {
              name: "--no-clear-initial-revision",
              description: "Set skill.initialRevision back to default value",
              hidden: true,
            },
            optProject,
            {
              name: "--publisher",
              description:
                "ID of the publisher or fully qualified identifier for the publisher",
              priority: 100,
              args: {
                name: "PUBLISHER",
                description: "String",
              },
            },
            optQuiet,
            optRequestId3,
            {
              name: "--scanning-policy",
              description:
                "Scanning policy for security analysis. _SCANNING_POLICY_ must be one of:",
              args: {
                name: "SCANNING_POLICY",
                suggestions: [
                  "disabled",
                  "enabled-blocking",
                  "enabled-nonblocking",
                ],
              },
            },
            {
              name: "--target-state",
              description:
                "User-managed target state of the skill. _TARGET_STATE_ must be one of:",
              args: {
                name: "TARGET_STATE",
                suggestions: [
                  "active",
                  "decommissioned",
                  "deprecated",
                  "disabled",
                  "draft",
                  "target-state-active",
                  "target-state-decommissioned",
                  "target-state-deprecated",
                  "target-state-disabled",
                  "target-state-draft",
                ],
              },
            },
            optTraceToken,
            {
              name: "--type",
              description:
                "Structural deployment type (SIMPLE leaf vs COMPOSITE bundle). _TYPE_ must be (only one value is supported):",
              args: {
                name: "TYPE",
                suggestions: ["simple"],
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "SKILL",
            description:
              "ID of the skill or fully qualified identifier for the skill",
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
