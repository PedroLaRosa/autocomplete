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

const optComplianceFramework: Fig.Option = {
  name: "--compliance-framework",
  description:
    "Compliance Framework against which the Report must be generated. Eg: FEDRAMP_MODERATE",
  priority: 100,
  args: {
    name: "COMPLIANCE_FRAMEWORK",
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

const optParameterOverrides: Fig.Option = {
  name: "--parameter-overrides",
  description:
    "Overrides for the parameters of parameterized cloud controls, applied when the audit runs. Map from cloud control resource name to the overrides for that cloud control",
  args: {
    name: "PARAMETER_OVERRIDES",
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
  name: "audit-manager",
  description: "Enroll resources, audit workloads and generate reports",
  subcommands: [
    {
      name: "audit-reports",
      description: "Command group for Audit Manager Audit Reports",
      subcommands: [
        {
          name: "generate",
          description: "Generate Audit Report",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optComplianceFramework,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder Id for which to generate audit report",
              args: {
                name: "FOLDER",
                description: "String",
              },
            },
            optFormat,
            {
              name: "--gcs-uri",
              description:
                "Destination Cloud storage bucket where report and evidence must be uploaded. The Cloud storage bucket provided here must be selected among the buckets entered during the enrollment process",
              args: {
                name: "GCS_URI",
                description: "String",
              },
            },
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--location",
              description: "The location where the report should be generated",
              priority: 100,
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--organization",
              description: "Organization Id for which to generate audit report",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            optParameterOverrides,
            {
              name: "--project",
              description: "Project Id for which to generate audit report",
              args: {
                name: "PROJECT",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--report-export-formats",
              description:
                "Additional formats in which to export the audit report, in addition to the ODF report. _REPORT_EXPORT_FORMAT_ must be (only one value is supported): *pdf*",
              args: { name: "REPORT_EXPORT_FORMAT", description: "List" },
            },
            {
              name: "--report-format",
              description:
                "The format in which the audit report should be created. _REPORT_FORMAT_ must be (only one value is supported): *odf*",
              priority: 100,
              args: {
                name: "REPORT_FORMAT",
                description: "String",
                suggestions: ["odf"],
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
      name: "audit-schedules",
      description: "Command group for Audit Manager Audit Schedules",
      subcommands: [
        {
          name: "create",
          description: "Create Audit Schedule",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--audit-schedule-id",
              description: "ID to use for the audit schedule",
              priority: 100,
              args: {
                name: "AUDIT_SCHEDULE_ID",
                description: "String",
              },
            },
            optBillingProject,
            optComplianceFramework,
            optConfiguration,
            {
              name: "--display-name",
              description: "Display name for the audit schedule",
              args: {
                name: "DISPLAY_NAME",
                description: "String",
              },
            },
            {
              name: "--end-time",
              description:
                "Date and time that the schedule stops in RFC 3339 format",
              args: {
                name: "END_TIME",
                description: "String",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder Id for which to create audit schedule",
              args: {
                name: "FOLDER",
                description: "String",
              },
            },
            optFormat,
            {
              name: "--frequency",
              description:
                "Frequency of audit runs. _FREQUENCY_ must be one of: *daily*, *weekly*, *monthly*, *quarterly*, *annually*",
              priority: 100,
              args: {
                name: "FREQUENCY",
                description: "String",
                suggestions: [
                  "daily",
                  "weekly",
                  "monthly",
                  "quarterly",
                  "annually",
                ],
              },
            },
            {
              name: "--gcs-uri",
              description:
                "Destination Cloud storage bucket where report and evidence must be uploaded. The Cloud storage bucket provided here must be selected among the buckets entered during the enrollment process",
              args: {
                name: "GCS_URI",
                description: "String",
              },
            },
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--location",
              description:
                "The location where the audit schedule should be created",
              priority: 100,
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--organization",
              description: "Organization Id for which to create audit schedule",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            optParameterOverrides,
            {
              name: "--project",
              description: "Project Id for which to create audit schedule",
              args: {
                name: "PROJECT",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--report-export-formats",
              description:
                "Additional formats in which to export the audit report, in addition to the ODF report. _REPORT_EXPORT_FORMAT_ must be (only one value is supported): *pdf*",
              args: { name: "REPORT_EXPORT_FORMAT", description: "List" },
            },
            {
              name: "--report-format",
              description:
                "The format in which the audit report should be created. _REPORT_FORMAT_ must be (only one value is supported): *odf*",
              priority: 100,
              args: {
                name: "REPORT_FORMAT",
                description: "String",
                suggestions: ["odf"],
              },
            },
            {
              name: "--start-time",
              description:
                "Date and time when the first audit run is triggered in RFC 3339 format",
              priority: 100,
              args: {
                name: "START_TIME",
                description: "String",
              },
            },
            {
              name: "--time-zone",
              description:
                "Time zone for the audit schedule in IANA format (e.g. America/New_York)",
              args: {
                name: "TIME_ZONE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
        },
        {
          name: "describe",
          description: "Describe Audit Schedule",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--endpoint-mode",
              description:
                "Specifies endpoint mode for a given command. Regional endpoints provide enhanced data residency and reliability by ensuring your request is handled entirely within the specified Google Cloud region. This differs from global endpoints, which may process parts of the request outside the target region. Overrides the default *regional/endpoint_mode* property value for this command invocation. _ENDPOINT_MODE_ must be one of:",
              args: {
                name: "ENDPOINT_MODE",
                description: "String",
                suggestions: ["global", "regional", "regional-preferred"],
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
            name: "AUDIT_SCHEDULE",
            description: "Full resource name of the audit schedule",
          },
        },
        {
          name: "list",
          description: "List Audit Schedules",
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
              description: "Folder Id for which to list audit schedules",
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
              name: "--limit",
              description:
                "Maximum number of resources to list. The default is *unlimited*. This flag interacts with other flags that are applied in this order: *--flatten*, *--sort-by*, *--filter*, *--limit*",
              args: {
                name: "LIMIT",
              },
            },
            {
              name: "--location",
              description:
                "The location where audit schedules should be listed",
              priority: 100,
              args: {
                name: "LOCATION",
                description: "String",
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
              description: "Organization Id for which to list audit schedules",
              args: {
                name: "ORGANIZATION",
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
              description: "Project Id for which to list audit schedules",
              args: {
                name: "PROJECT",
                description: "String",
              },
            },
            optQuiet,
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
          description: "Update Audit Schedule",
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
            {
              name: "--state",
              description:
                "State to update the audit schedule to. _STATE_ must be one of: *active*, *paused*, *deleted*",
              priority: 100,
              args: {
                name: "STATE",
                description: "String",
                suggestions: ["active", "paused", "deleted"],
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "AUDIT_SCHEDULE",
            description: "Full resource name of the audit schedule",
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
      name: "audit-scopes",
      description: "Command group for Audit Manager Audit Scopes",
      subcommands: [
        {
          name: "generate",
          description: "Generate Audit Scope",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optComplianceFramework,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder Id for which to generate audit scope",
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
              name: "--location",
              description: "The location where the scope should be generated",
              priority: 100,
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--organization",
              description: "Organization Id for which to generate audit scope",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            {
              name: "--output-directory",
              description:
                "The directory path where the scope report should be created",
              args: {
                name: "OUTPUT_DIRECTORY",
                description: "String",
              },
            },
            {
              name: "--output-file-name",
              description: "The name by while scope report should be created",
              priority: 100,
              args: {
                name: "OUTPUT_FILE_NAME",
                description: "String",
              },
            },
            optParameterOverrides,
            {
              name: "--project",
              description: "Project Id for which to generate audit scope",
              args: {
                name: "PROJECT",
                description: "String",
              },
            },
            optQuiet,
            {
              name: "--report-format",
              description:
                "The format in which the audit scope report should be created. _REPORT_FORMAT_ must be (only one value is supported): *odf*",
              priority: 100,
              args: {
                name: "REPORT_FORMAT",
                description: "String",
                suggestions: ["odf"],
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
      name: "enrollments",
      description: "Command group for Audit Manager Enrollments",
      subcommands: [
        {
          name: "add",
          description: "Enroll a new scope",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--eligible-gcs-buckets",
              description:
                "Eligible cloud storage buckets where report and evidence can be uploaded",
              args: {
                name: "BUCKET URI",
                description: "List",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "Folder Id to enroll",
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
              description: "Organization Id to enroll",
              args: {
                name: "ORGANIZATION",
                description: "String",
              },
            },
            {
              name: "--project",
              description: "Project Id to enroll",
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
      name: "operations",
      description: "Check audit operation status",
      subcommands: [
        {
          name: "describe",
          description: "Describe Audit operation",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            optFlagsFile,
            optFlatten,
            {
              name: "--folder",
              description: "The folder for the operation",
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
              name: "--location",
              description: "The location for the operation",
              args: {
                name: "LOCATION",
                description: "String",
              },
            },
            optLogHttp,
            {
              name: "--organization",
              description: "The organization for the operation",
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
