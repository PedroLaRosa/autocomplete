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

const optLocation: Fig.Option = {
  name: "--location",
  description: "Location ID of the cluster resource",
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
  name: "cluster-director",
  description: "Manage Cluster Director resources",
  subcommands: [
    {
      name: "clusters",
      description:
        "Deploy and manage large-scale AI and high-performance computing (HPC) clusters",
      subcommands: [
        {
          name: "create",
          description: "Creates a Cluster Director resource",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
            optBillingProject,
            {
              name: "--buckets",
              description: "Reference of existing Google Cloud Storage bucket",
              args: {
                name: "BUCKETS",
                description: "Dict",
              },
            },
            optConfiguration,
            {
              name: "--create-buckets",
              description: "Parameters to create a Google Cloud Storage bucket",
              args: {
                name: "CREATE_BUCKETS",
                description: "Dict",
              },
            },
            {
              name: "--create-filestores",
              description: "Parameters to create a filestore instance",
              args: {
                name: "CREATE_FILESTORES",
                description: "Dict",
              },
            },
            {
              name: "--create-lustres",
              description: "Parameters to create a Lustre instance",
              args: {
                name: "CREATE_LUSTRES",
                description: "Dict",
              },
            },
            {
              name: "--create-network",
              description:
                "Parameters to create a VPC (Virtual Private Cloud) network",
              args: {
                name: "CREATE_NETWORK",
                description: "Dict",
              },
            },
            {
              name: "--description",
              description: "Description of the cluster",
              args: {
                name: "DESCRIPTION",
                description: "String",
              },
            },
            {
              name: "--filestores",
              description: "Reference of existing filestore instance",
              args: {
                name: "FILESTORES",
                description: "Dict",
              },
            },
            optFlagsFile,
            optFlatten,
            {
              name: "--flex-start-instances",
              description: "Parameters to define cluster Flex Start instances",
              args: {
                name: "FLEX_START_INSTANCES",
                description: "Dict",
              },
            },
            optFormat,
            {
              name: "--help",
              description: "Display detailed help",
            },
            optImpersonateServiceAccount,
            {
              name: "--labels",
              description: "Cluster labels as key value pairs",
              args: {
                name: "LABELS",
                description: "Dict",
              },
            },
            optLocation,
            optLogHttp,
            {
              name: "--lustres",
              description: "Reference of existing Lustre instance",
              args: {
                name: "LUSTRES",
                description: "Dict",
              },
            },
            {
              name: "--network",
              description:
                "Reference of existing network name. If the network is in a different project (Shared VPC), specify the project ID using --network-project",
              priority: 100,
              args: {
                name: "NETWORK",
                description: "String",
              },
            },
            {
              name: "--network-project",
              description:
                "Project ID of the project containing the network and subnetwork resources, if different from the cluster project (e.g. for Shared VPC)",
              args: {
                name: "NETWORK_PROJECT",
                description: "String",
              },
            },
            optNoAsync,
            {
              name: "--on-demand-instances",
              description: "Parameters to define cluster on demand instances",
              args: {
                name: "ON_DEMAND_INSTANCES",
                description: "Dict",
              },
            },
            optProject,
            optQuiet,
            {
              name: "--reference-architecture",
              description:
                "Reference a pre-defined architecture. Available options: - a3-ultra: 4x reserved nodes (requires --reserved-instances), 1x login node (n2-standard-16), 36TB Lustre storage, and 5.1TB Filestore storage. - a4-high-flex-start: 4x a4-highgpu-8g compute nodes (Flex Start), 1x login node (n2-standard-16), 18TB Lustre storage, and 2TB Filestore storage. - a4x-high: 18x reserved nodes (requires --reserved-instances), 1x login node (n2-standard-16), and 36TB Lustre storage. - g4-flex-start: 4x g4-standard-384 compute nodes (Flex Start), 1x login node (n2-standard-16), 36TB Lustre storage, and 10.2TB Filestore storage. - h4d-highmem-flex-start: 4x h4d-highmem-192 compute nodes (Flex Start), 1x login node (n2-standard-16), 18TB Lustre storage, and 1TB Filestore storage. - quickstart: 2x a3-megagpu-8g compute nodes (Flex Start, max duration 7 days), 1x login node (n2-standard-16), and 36TB Lustre storage. _REFERENCE_ARCHITECTURE_ must be one of: *a3-ultra*, *a4-high-flex-start*, *a4x-high*, *g4-flex-start*, *h4d-highmem-flex-start*, *quickstart*",
              args: {
                name: "REFERENCE_ARCHITECTURE",
                description: "String",
                suggestions: [
                  "a3-ultra",
                  "a4-high-flex-start",
                  "a4x-high",
                  "g4-flex-start",
                  "h4d-highmem-flex-start",
                  "quickstart",
                ],
              },
            },
            {
              name: "--reserved-instances",
              description: "Parameters to define cluster reserved instances",
              args: {
                name: "RESERVED_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--slurm-default-partition",
              description:
                "Parameters to define slurm cluster default partition",
              args: {
                name: "SLURM_DEFAULT_PARTITION",
                description: "String",
              },
            },
            {
              name: "--slurm-epilog-scripts",
              description: "Slurm epilog bash scripts",
              args: {
                name: "SLURM_EPILOG_SCRIPTS",
                description: "List",
              },
            },
            {
              name: "--slurm-login-node",
              description: "Parameters to define slurm cluster login node",
              args: {
                name: "SLURM_LOGIN_NODE",
                description: "Dict",
              },
            },
            {
              name: "--slurm-node-sets",
              description: "Parameters to define slurm cluster nodeset config",
              args: {
                name: "SLURM_NODE_SETS",
                description: "Dict",
              },
            },
            {
              name: "--slurm-partitions",
              description: "Parameters to define slurm cluster partitions",
              args: {
                name: "SLURM_PARTITIONS",
                description: "Dict",
              },
            },
            {
              name: "--slurm-prolog-scripts",
              description: "Slurm prolog bash scripts",
              args: {
                name: "SLURM_PROLOG_SCRIPTS",
                description: "List",
              },
            },
            {
              name: "--spot-instances",
              description: "Parameters to define cluster spot instances",
              args: {
                name: "SPOT_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--subnet",
              description:
                "Reference of existing subnetwork name. If the subnetwork is in a different project (Shared VPC), specify the project ID using --network-project",
              priority: 100,
              args: {
                name: "SUBNET",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "CLUSTER",
            description:
              "ID of the cluster or fully qualified identifier for the cluster",
          },
        },
        {
          name: "delete",
          description: "Deletes a Cluster Director resource",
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
            optLocation,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "CLUSTER",
            description:
              "ID of the cluster or fully qualified identifier for the cluster",
          },
        },
        {
          name: "describe",
          description: "Gets details of a Cluster Director resource",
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
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "CLUSTER",
            description:
              "ID of the cluster or fully qualified identifier for the cluster",
          },
        },
        {
          name: "export",
          description: "Exports a Cluster Director resource",
          options: [
            optAccessTokenFile,
            optAccount,
            optBillingProject,
            optConfiguration,
            {
              name: "--destination",
              description:
                "Path to a YAML file where the configuration will be exported. The exported data will not contain any output-only fields. Alternatively, you may omit this flag to write to standard output. For a schema describing the export/import format, see $CLOUDSDKROOT/lib/googlecloudsdk/schemas/",
              args: {
                name: "DESTINATION",
                description: "String",
              },
            },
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
            optLocation,
            optLogHttp,
            optProject,
            optQuiet,
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "CLUSTER",
            description:
              "ID of the cluster or fully qualified identifier for the cluster",
          },
        },
        {
          name: "import",
          description: "Imports a Cluster Director resource",
          options: [
            optAccessTokenFile,
            optAccount,
            optAsync,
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
            optLocation,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            {
              name: "--source",
              description:
                "Path to a YAML file containing the configuration export data. The YAML file must not contain any output-only fields. Alternatively, you may omit this flag to read from standard input. For a schema describing the export/import format, see: $CLOUDSDKROOT/lib/googlecloudsdk/schemas/",
              args: {
                name: "SOURCE",
                description: "String",
              },
            },
            optTraceToken,
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "CLUSTER",
            description:
              "ID of the cluster or fully qualified identifier for the cluster",
          },
        },
        {
          name: "list",
          description: "List Cluster Director resources",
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
                "ID of the location or fully qualified identifier for the location",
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
              name: "--page-size",
              description:
                "Some services group resource list output into pages. This flag specifies the maximum number of resources per page. The default is determined by the service if it supports paging, otherwise it is *unlimited* (no paging). Paging may be applied before or after *--filter* and *--limit* depending on the service",
              args: {
                name: "PAGE_SIZE",
              },
            },
            optProject,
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
          description: "Updates a Cluster Director resource",
          options: [
            optAccessTokenFile,
            optAccount,
            {
              name: "--add-filestore-instances",
              description: "Reference of existing filestore instance",
              args: {
                name: "ADD_FILESTORE_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-flex-start-instances",
              description: "Parameters to define cluster Flex Start instances",
              args: {
                name: "ADD_FLEX_START_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-labels",
              description: "Cluster labels as key value pairs",
              args: {
                name: "ADD_LABELS",
                description: "Dict",
              },
            },
            {
              name: "--add-lustre-instances",
              description: "Reference of existing Lustre instance",
              args: {
                name: "ADD_LUSTRE_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-new-filestore-instances",
              description: "Parameters to create a filestore instance",
              args: {
                name: "ADD_NEW_FILESTORE_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-new-lustre-instances",
              description: "Parameters to create a Lustre instance",
              args: {
                name: "ADD_NEW_LUSTRE_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-new-storage-buckets",
              description: "Parameters to create a Google Cloud Storage bucket",
              args: {
                name: "ADD_NEW_STORAGE_BUCKETS",
                description: "Dict",
              },
            },
            {
              name: "--add-on-demand-instances",
              description: "Parameters to define cluster on demand instances",
              args: {
                name: "ADD_ON_DEMAND_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-reserved-instances",
              description: "Parameters to define cluster reserved instances",
              args: {
                name: "ADD_RESERVED_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-slurm-epilog-scripts",
              description: "Slurm epilog bash scripts",
              args: {
                name: "ADD_SLURM_EPILOG_SCRIPTS",
                description: "List",
              },
            },
            {
              name: "--add-slurm-node-sets",
              description: "Parameters to define slurm cluster nodeset config",
              args: {
                name: "ADD_SLURM_NODE_SETS",
                description: "Dict",
              },
            },
            {
              name: "--add-slurm-partitions",
              description: "Parameters to define slurm cluster partitions",
              args: {
                name: "ADD_SLURM_PARTITIONS",
                description: "Dict",
              },
            },
            {
              name: "--add-slurm-prolog-scripts",
              description: "Slurm prolog bash scripts",
              args: {
                name: "ADD_SLURM_PROLOG_SCRIPTS",
                description: "List",
              },
            },
            {
              name: "--add-spot-instances",
              description: "Parameters to define cluster spot instances",
              args: {
                name: "ADD_SPOT_INSTANCES",
                description: "Dict",
              },
            },
            {
              name: "--add-storage-buckets",
              description: "Reference of existing Google Cloud Storage bucket",
              args: {
                name: "ADD_STORAGE_BUCKETS",
                description: "Dict",
              },
            },
            optAsync,
            optBillingProject,
            optConfiguration,
            {
              name: "--description",
              description: "Description of the cluster",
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
            optLocation,
            optLogHttp,
            optNoAsync,
            optProject,
            optQuiet,
            {
              name: "--remove-filestore-instances",
              description:
                "Parameters to remove filestore instance config by filestore name",
              args: {
                name: "REMOVE_FILESTORE_INSTANCES",
                description: "List",
              },
            },
            {
              name: "--remove-flex-start-instances",
              description:
                "Parameters to remove Flex Start instance config by compute id",
              args: {
                name: "REMOVE_FLEX_START_INSTANCES",
                description: "List",
              },
            },
            {
              name: "--remove-labels",
              description: "Parameters to remove cluster label by key",
              args: {
                name: "REMOVE_LABELS",
                description: "List",
              },
            },
            {
              name: "--remove-lustre-instances",
              description:
                "Parameters to remove lustre instance config by lustre name",
              args: {
                name: "REMOVE_LUSTRE_INSTANCES",
                description: "List",
              },
            },
            {
              name: "--remove-on-demand-instances",
              description:
                "Parameters to remove on demand instances config by compute id",
              args: {
                name: "REMOVE_ON_DEMAND_INSTANCES",
                description: "List",
              },
            },
            {
              name: "--remove-reserved-instances",
              description:
                "Parameters to remove reserved instance config by compute id",
              args: {
                name: "REMOVE_RESERVED_INSTANCES",
                description: "List",
              },
            },
            {
              name: "--remove-slurm-epilog-scripts",
              description: "Scripts to remove from Slurm epilog bash scripts",
              args: {
                name: "REMOVE_SLURM_EPILOG_SCRIPTS",
                description: "List",
              },
            },
            {
              name: "--remove-slurm-node-sets",
              description:
                "Parameters to remove slurm nodeset config by nodeset id",
              args: {
                name: "REMOVE_SLURM_NODE_SETS",
                description: "List",
              },
            },
            {
              name: "--remove-slurm-partitions",
              description:
                "Parameters to remove slurm partition config by partition id",
              args: {
                name: "REMOVE_SLURM_PARTITIONS",
                description: "List",
              },
            },
            {
              name: "--remove-slurm-prolog-scripts",
              description: "Scripts to remove from Slurm prolog bash scripts",
              args: {
                name: "REMOVE_SLURM_PROLOG_SCRIPTS",
                description: "List",
              },
            },
            {
              name: "--remove-spot-instances",
              description:
                "Parameters to remove spot instance config by compute id",
              args: {
                name: "REMOVE_SPOT_INSTANCES",
                description: "List",
              },
            },
            {
              name: "--remove-storage-buckets",
              description:
                "Parameters to remove Google Cloud Storage bucket by bucket name",
              args: {
                name: "REMOVE_STORAGE_BUCKETS",
                description: "List",
              },
            },
            {
              name: "--slurm-default-partition",
              description:
                "Parameters to define slurm cluster default partition",
              args: {
                name: "SLURM_DEFAULT_PARTITION",
                description: "String",
              },
            },
            optTraceToken,
            {
              name: "--update-slurm-login-node",
              description:
                "Parameters to update slurm cluster login node. Only bootDisk, count and startupScript can be updated",
              args: {
                name: "UPDATE_SLURM_LOGIN_NODE",
                description: "Dict",
              },
            },
            {
              name: "--update-slurm-node-sets",
              description:
                "Parameters to define and update slurm cluster nodeset config",
              args: {
                name: "UPDATE_SLURM_NODE_SETS",
                description: "Dict",
              },
            },
            {
              name: "--update-slurm-partitions",
              description:
                "Parameters to define and update slurm cluster partition config",
              args: {
                name: "UPDATE_SLURM_PARTITIONS",
                description: "Dict",
              },
            },
            optUserOutputEnabled,
            optVerbosity,
          ],
          args: {
            name: "CLUSTER",
            description:
              "ID of the cluster or fully qualified identifier for the cluster",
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
      name: "locations",
      description: "View supported locations",
      subcommands: [
        {
          name: "describe",
          description: "Describe locations",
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
            name: "LOCATION",
            description:
              "ID of the location or fully qualified identifier for the location",
          },
        },
        {
          name: "list",
          description: "List locations",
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
              name: "--page-size",
              description:
                "Some services group resource list output into pages. This flag specifies the maximum number of resources per page. The default is determined by the service if it supports paging, otherwise it is *unlimited* (no paging). Paging may be applied before or after *--filter* and *--limit* depending on the service",
              args: {
                name: "PAGE_SIZE",
              },
            },
            optProject,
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
      description: "Manage Operation resources",
      subcommands: [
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
            {
              name: "--location",
              description: "The location id of the operation resource",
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
