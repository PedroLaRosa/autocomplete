// Hugging Face Hub CLI (hf) v2.6.0 (PyPI "latest" of huggingface_hub, 2026-12-04). Source: the click command
// tree of huggingface_hub==2.6.0 walked in-process (every command, argument and option, hidden ones included),
// diffed against the 2.5.0 tree, cross-checked with `hf <cmd> --help` and src/huggingface_hub/cli/*.py of 2.6.0.
// The package's other console script, `tiny-agents`, is a separate CLI, not an alias of hf.
// Every leaf command accepts the global formatting flags (--format, --json, -q/--quiet, --no-truncate) except the
// pass-through ones: jobs run and its uv/scheduled variants declare --format/--json/-q themselves, and sandbox
// exec/spawn and extensions exec take none.
// Flavor lists are the JobFlavor/SpaceHardware enums and --inference-provider the PROVIDER_T literal of v2.6.0;
// the CLI also accepts other values.
// ponytail: re-bake on sync, `hf jobs hardware` needs the network.

const jobFlavors = [
  "cpu-basic",
  "cpu-upgrade",
  "cpu-performance",
  "cpu-xl",
  "t4-small",
  "t4-medium",
  "l4x1",
  "l4x4",
  "l40sx1",
  "l40sx4",
  "l40sx8",
  "a10g-small",
  "a10g-large",
  "a10g-largex2",
  "a10g-largex4",
  "a100-large",
  "a100x4",
  "a100x8",
  "h200",
  "h200x2",
  "h200x4",
  "h200x8",
  "rtx-pro-6000",
  "rtx-pro-6000x2",
  "rtx-pro-6000x4",
  "rtx-pro-6000x8",
];

const spaceFlavors = [
  "cpu-basic",
  "cpu-upgrade",
  "zero-a10g",
  "t4-small",
  "t4-medium",
  "l4x1",
  "l4x4",
  "l40sx1",
  "l40sx4",
  "l40sx8",
  "a10g-small",
  "a10g-large",
  "a10g-largex2",
  "a10g-largex4",
  "a100-large",
  "a100x4",
  "a100x8",
  "rtx-pro-6000",
  "rtx-pro-6000x2",
  "rtx-pro-6000x4",
  "rtx-pro-6000x8",
];

// Local only: `hf cache list -q` prints one cache id (`type/repo_id`) per line.
const cachedRepos: Fig.Generator = {
  script: {
    command: "hf",
    args: ["cache", "list", "-q"],
    env: { HF_HUB_DISABLE_UPDATE_CHECK: "1" },
  },
  postProcess: (out) =>
    out
      .split("\n")
      .filter(Boolean)
      .map((name) => ({ name, description: "Cached repo" })),
};

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show this message and exit",
  isPersistent: true,
};

const format: Fig.Option = {
  name: "--format",
  description:
    "Output format; 'auto' picks 'agent' or 'human' based on the terminal",
  exclusiveOn: ["--json", "-q", "--quiet"],
  args: {
    name: "format",
    suggestions: ["auto", "human", "agent", "json", "quiet"],
  },
};

const json: Fig.Option = {
  name: "--json",
  description: "JSON output, same as --format json",
  exclusiveOn: ["--format", "-q", "--quiet"],
};

const quiet: Fig.Option = {
  name: ["-q", "--quiet"],
  description: "Quiet output (one ID per line), same as --format quiet",
  exclusiveOn: ["--format", "--json"],
};

const noTruncate: Fig.Option = {
  name: "--no-truncate",
  description: "Do not truncate scalar values in human tables",
};

// Declared by the pass-through commands themselves
const formatOptions = [format, json, quiet];
// Consumed by every other leaf command
const formatting = [...formatOptions, noTruncate];

const repoIdArg: Fig.Arg = {
  name: "repo_id",
  description:
    "The ID of the repo (e.g. `username/repo-name` or `spaces/username/repo-name`)",
};

const bucketIdArg: Fig.Arg = {
  name: "bucket_id",
  description:
    "Bucket ID: namespace/bucket_name or hf://buckets/namespace/bucket_name",
};

const collectionSlugArg: Fig.Arg = {
  name: "collection_slug",
  description: "The collection slug (e.g., 'username/collection-slug')",
};

const datasetIdArg: Fig.Arg = {
  name: "dataset_id",
  description: "The dataset ID (e.g. `username/repo-name`)",
};

const numArg: Fig.Arg = {
  name: "num",
  description: "The discussion or pull request number",
};

const commandArg: Fig.Arg = {
  name: "command",
  description: "The command to run",
  isVariadic: true,
};

const jobIdArg: Fig.Arg = {
  name: "job_id",
  description: "Job ID (or 'namespace/job_id')",
};

const scheduleArg: Fig.Arg = {
  name: "schedule",
  description:
    "One of @annually, @yearly, @monthly, @weekly, @daily, @hourly, or a CRON schedule expression",
};

const scheduledJobIdArg: Fig.Arg = {
  name: "scheduled_job_id",
  description: "Scheduled Job ID (or 'namespace/scheduled_job_id')",
};

const sandboxIdArg: Fig.Arg = {
  name: "sandbox_id",
  description: "The sandbox id as printed by `hf sandbox create`",
};

const spaceIdArg: Fig.Arg = {
  name: "space_id",
  description: "The space ID (e.g. `username/repo-name`)",
};

const endpointNameArg: Fig.Arg = { name: "name", description: "Endpoint name" };

const token: Fig.Option = {
  name: "--token",
  description:
    "A User Access Token generated from https://huggingface.co/settings/tokens",
  args: { name: "token" },
};

const repoType: Fig.Option = {
  name: ["--type", "--repo-type"],
  description: "The type of repository (model, dataset, space, or kernel)",
  args: {
    name: "repo_type",
    suggestions: ["model", "dataset", "space", "kernel"],
  },
};

const revision: Fig.Option = {
  name: "--revision",
  description:
    "Git revision id which can be a branch name, a tag, or a commit hash",
  args: { name: "revision" },
};

const noDryRun: Fig.Option = {
  name: "--no-dry-run",
  description: "Disable --dry-run",
};

const privateRepo: Fig.Option = {
  name: "--private",
  description:
    "Whether to create a private repo if repo doesn't exist on the Hub",
};

const noPrivate: Fig.Option = {
  name: "--no-private",
  description: "Disable --private",
};

const commitMessage: Fig.Option = {
  name: "--commit-message",
  description: "The summary / title / first line of the generated commit",
  args: { name: "commit_message" },
};

const commitDescription: Fig.Option = {
  name: "--commit-description",
  description: "The description of the generated commit",
  args: { name: "commit_description" },
};

const noCreatePr: Fig.Option = {
  name: "--no-create-pr",
  description: "Disable --create-pr",
};

const addToGitCredential: Fig.Option = {
  name: "--add-to-git-credential",
  description: "Save to git credential helper",
};

const noAddToGitCredential: Fig.Option = {
  name: "--no-add-to-git-credential",
  description: "Disable --add-to-git-credential",
};

const tree: Fig.Option = {
  name: "--tree",
  description: "List files in tree format (only for listing files)",
};

const recursive: Fig.Option = {
  name: ["-R", "--recursive"],
  description: "List files recursively (only for listing files)",
};

const search: Fig.Option = {
  name: "--search",
  description: "Search query",
  args: { name: "search" },
};

const yes: Fig.Option = {
  name: ["-y", "--yes"],
  description: "Skip confirmation prompt",
};

const cacheDir: Fig.Option = {
  name: "--cache-dir",
  description: "Cache directory to scan (defaults to Hugging Face cache)",
  args: { name: "cache_dir", template: "folders" },
};

const cacheDryRun: Fig.Option = {
  name: "--dry-run",
  description: "Preview deletions without removing anything",
};

const limit: Fig.Option = {
  name: "--limit",
  description: "Limit the number of results",
  args: { name: "limit" },
};

const noExistsOk: Fig.Option = {
  name: "--no-exists-ok",
  description: "Disable --exists-ok",
};

const noMissingOk: Fig.Option = {
  name: "--no-missing-ok",
  description: "Disable --missing-ok",
};

const author: Fig.Option = {
  name: "--author",
  description: "Filter by author or organization",
  args: { name: "author" },
};

const filter: Fig.Option = {
  name: "--filter",
  description: "Filter by tags (e.g. 'text-classification')",
  isRepeatable: true,
  args: { name: "filter" },
};

const sort: Fig.Option = {
  name: "--sort",
  description: "Sort results",
  args: {
    name: "sort",
    suggestions: [
      "created_at",
      "downloads",
      "last_modified",
      "likes",
      "trending_score",
    ],
  },
};

const expand: Fig.Option = {
  name: "--expand",
  description: "Comma-separated properties to return",
  args: { name: "expand" },
};

const humanReadable: Fig.Option = {
  name: ["-h", "--human-readable"],
  description: "Show sizes in human readable format (only for listing files)",
};

const metadata: Fig.Option = {
  name: "--metadata",
  description: "Output only the metadata from the card",
};

const text: Fig.Option = {
  name: "--text",
  description: "Output only the text body (no metadata)",
};

const attach: Fig.Option = {
  name: "--attach",
  description:
    "Attach an image, video or audio file, as 'FILE' or 'FILE#alt text'",
  isRepeatable: true,
  args: { name: "attach", template: "filepaths" },
};

const env: Fig.Option = {
  name: ["-e", "--env"],
  description: "Set environment variables",
  isRepeatable: true,
  args: { name: "env" },
};

const secrets: Fig.Option = {
  name: ["-s", "--secrets"],
  description: "Set secret environment variables",
  isRepeatable: true,
  args: { name: "secrets" },
};

const jobName: Fig.Option = {
  name: "--name",
  description: "Name the Job",
  args: { name: "name" },
};

const label: Fig.Option = {
  name: ["-l", "--label"],
  description: "Set labels",
  isRepeatable: true,
  args: { name: "label" },
};

const volume: Fig.Option = {
  name: ["-v", "--volume"],
  description: "Mount one or more volumes",
  isRepeatable: true,
  args: { name: "volume" },
};

const envFile: Fig.Option = {
  name: "--env-file",
  description: "Read in a file of environment variables",
  args: { name: "env_file", template: "filepaths" },
};

const secretsFile: Fig.Option = {
  name: "--secrets-file",
  description: "Read in a file of secret environment variables",
  args: { name: "secrets_file", template: "filepaths" },
};

const jobFlavor: Fig.Option = {
  name: "--flavor",
  description: "Flavor for the hardware",
  args: { name: "flavor", suggestions: jobFlavors },
};

const jobTimeout: Fig.Option = {
  name: "--timeout",
  description:
    "Max duration: int with s (seconds, default), m (minutes), h (hours) or d (days)",
  args: { name: "timeout" },
};

const schedulingTimeout: Fig.Option = {
  name: "--scheduling-timeout",
  description:
    "Max time to wait for hardware before the Job fails: int with s (seconds, default), m, h or d; between 5s and 1d",
  args: { name: "scheduling_timeout" },
};

const attempts: Fig.Option = {
  name: "--attempts",
  description: "Maximum attempts, including the first run",
  args: { name: "attempts" },
};

const detach: Fig.Option = {
  name: ["-d", "--detach"],
  description: "Run the Job in the background and print the Job ID",
};

const jobDryRun: Fig.Option = {
  name: "--dry-run",
  description:
    "Print the resolved Job configuration without submitting the Job",
};

const expose: Fig.Option = {
  name: "--expose",
  description: "Expose a container port through the jobs proxy",
  isRepeatable: true,
  args: { name: "expose" },
};

const exposePublic: Fig.Option = {
  name: "--expose-public",
  description:
    "Expose a container port through the jobs proxy without authentication",
  isRepeatable: true,
  args: { name: "expose_public" },
};

const ssh: Fig.Option = {
  name: "--ssh",
  description: "Make the job's container reachable over SSH",
};

const networkGroup: Fig.Option = {
  name: "--network-group",
  description: "Join a network group",
  args: { name: "network_group" },
};

const networkAlias: Fig.Option = {
  name: "--network-alias",
  description: "Claim an alias in the network group",
  isRepeatable: true,
  dependsOn: ["--network-group"],
  args: { name: "network_alias" },
};

const resourceGroupId: Fig.Option = {
  name: "--resource-group-id",
  description: "The ID of the resource group to create the Job in",
  args: { name: "resource_group_id" },
};

const jobNamespace: Fig.Option = {
  name: "--namespace",
  description: "The namespace where the job will be running",
  args: { name: "namespace" },
};

const tail: Fig.Option = {
  name: ["-n", "--tail"],
  description: "Number of lines to show from the end of the logs",
  args: { name: "tail" },
};

const waitTimeout: Fig.Option = {
  name: "--timeout",
  description:
    "Max time to wait: int with s (seconds, default), m (minutes), h (hours) or d (days)",
  args: { name: "timeout" },
};

const identityFile: Fig.Option = {
  name: ["-i", "--identity-file"],
  description: "Path to the SSH identity file (forwarded to `ssh -i`)",
  args: { name: "identity_file", template: "filepaths" },
};

const sshDryRun: Fig.Option = {
  name: "--dry-run",
  description: "Print the SSH command instead of running it",
};

const uvImage: Fig.Option = {
  name: "--image",
  description: "Use a custom Docker image with `uv` installed",
  args: { name: "image" },
};

const uvWith: Fig.Option = {
  name: "--with",
  description: "Run with the given packages installed",
  isRepeatable: true,
  args: { name: "with" },
};

const uvPython: Fig.Option = {
  name: ["-p", "--python"],
  description: "The Python interpreter to use for the run environment",
  args: { name: "python" },
};

const suspend: Fig.Option = {
  name: "--suspend",
  description: "Suspend (pause) the scheduled Job",
};

const noSuspend: Fig.Option = {
  name: "--no-suspend",
  description: "Disable --suspend",
};

const concurrency: Fig.Option = {
  name: "--concurrency",
  description: "Allow multiple instances of this Job to run concurrently",
};

const noConcurrency: Fig.Option = {
  name: "--no-concurrency",
  description: "Disable --concurrency",
};

const noExistOk: Fig.Option = {
  name: "--no-exist-ok",
  description: "Disable --exist-ok",
};

const publicRepo: Fig.Option = {
  name: "--public",
  description: "Whether to make the repo public",
};

const protectedSpace: Fig.Option = {
  name: "--protected",
  description: "Whether to make the Space protected (Spaces only)",
};

const existOk: Fig.Option = {
  name: "--exist-ok",
  description: "Do not raise an error if repo already exists",
};

const spaceFlavor: Fig.Option = {
  name: "--flavor",
  description: "Space hardware flavor (e.g. 'cpu-basic', 't4-medium', 'l4x4')",
  args: { name: "hardware", suggestions: spaceFlavors },
};

const sleepTime: Fig.Option = {
  name: "--sleep-time",
  description: "Seconds of inactivity before the Space is put to sleep",
  args: { name: "sleep_time" },
};

const workdir: Fig.Option = {
  name: ["-w", "--workdir"],
  description: "Working directory",
  args: { name: "workdir" },
};

// `us` and `eu`; deploy also takes a cloud region (e.g. 'us-east-1') with the deprecated --vendor
const endpointRegions = ["us", "eu"];

const endpointNamespace: Fig.Option = {
  name: "--namespace",
  description: "The namespace associated with the Inference Endpoint",
  args: { name: "namespace" },
};

const task: Fig.Option = {
  name: "--task",
  description:
    "The task on which to deploy the model (e.g. 'text-classification')",
  args: { name: "task" },
};

const minReplica: Fig.Option = {
  name: "--min-replica",
  description:
    "The minimum number of replicas (instances) to keep running for the Inference Endpoint",
  args: { name: "min_replica" },
};

const maxReplica: Fig.Option = {
  name: "--max-replica",
  description:
    "The maximum number of replicas (instances) to scale to for the Inference Endpoint",
  args: { name: "max_replica" },
};

const scaleToZeroTimeout: Fig.Option = {
  name: "--scale-to-zero-timeout",
  description:
    "The duration in minutes before an inactive endpoint is scaled to zero",
  args: { name: "scale_to_zero_timeout" },
};

const scalingMetric: Fig.Option = {
  name: "--scaling-metric",
  description: "The metric reference for scaling",
  args: {
    name: "scaling_metric",
    suggestions: ["pendingRequests", "hardwareUsage"],
  },
};

const scalingThreshold: Fig.Option = {
  name: "--scaling-threshold",
  description: "The scaling metric threshold used to trigger a scale up",
  args: { name: "scaling_threshold" },
};

const customImage: Fig.Option = {
  name: "--custom-image",
  description:
    "Docker image URL for the container to run (e.g. 'nexagi/sglang:v0.5.12')",
  args: { name: "custom_image" },
};

const engine: Fig.Option = {
  name: "--engine",
  description: "Managed engine image to run --custom-image with (e.g. 'vllm')",
  dependsOn: ["--custom-image"],
  args: {
    name: "engine",
    suggestions: [
      "custom",
      "hf-serve",
      "llamacpp",
      "sglang",
      "tei",
      "tgi",
      "tgi-neuron",
      "vllm",
      "vllm-neuron",
    ],
  },
};

const healthRoute: Fig.Option = {
  name: "--health-route",
  description: "Health check route exposed by the container (e.g. '/health')",
  dependsOn: ["--custom-image"],
  args: { name: "health_route" },
};

const port: Fig.Option = {
  name: "--port",
  description: "Port the container listens on (e.g. 30000)",
  dependsOn: ["--custom-image"],
  args: { name: "port" },
};

const tensorParallelSize: Fig.Option = {
  name: "--tensor-parallel-size",
  description:
    "Number of accelerators to shard a single model copy across (vLLM and SGLang engines only)",
  args: { name: "tensor_parallel_size" },
};

const dataParallelSize: Fig.Option = {
  name: "--data-parallel-size",
  description:
    "Number of model copies to run, one per accelerator (vLLM engine only)",
  args: { name: "data_parallel_size" },
};

const containerCommand: Fig.Option = {
  name: "--container-command",
  description:
    'Override the container entrypoint, as a quoted string split into tokens (e.g. "python -m sglang.launch_server")',
  args: { name: "container_command" },
};

const billingNamespace: Fig.Option = {
  name: "--namespace",
  description:
    "The user or organization to use. Defaults to the authenticated user",
  args: { name: "namespace" },
};

const resourceGroupIdArg: Fig.Arg = {
  name: "resource_group_id",
  description:
    "The 24-character hexadecimal ID of the resource group (last part of its settings URL)",
};

const resourceGroupItemArg: Fig.Arg = {
  name: "item",
  description:
    "The item to update: a repo ID (e.g. `my-org/my-model`), a collection slug or a blog ID (`my-org/my-post`)",
};

const resourceGroupItemType: Fig.Option = {
  name: "--type",
  description: "The type of the item",
  args: {
    name: "type",
    suggestions: [
      "model",
      "dataset",
      "space",
      "bucket",
      "container",
      "collection",
      "blog",
    ],
  },
};

const resourceGroupOrg: Fig.Option = {
  name: "--org",
  description: "Name of the organization",
  isRequired: true,
  args: { name: "org" },
};

const resourceGroupRoles = [
  "admin",
  "write",
  "contributor",
  "read",
  "no_access",
  "inherit",
];

const spendLimitKeys = [
  "total",
  "inferenceProviders",
  "spaces",
  "jobs",
  "endpoints",
];

const sync: Fig.Subcommand = {
  name: "sync",
  description: "Sync files between local directory and a bucket",
  args: [
    {
      name: "source",
      description:
        "Source path: local directory or hf://buckets/namespace/bucket_name(/prefix)",
      template: "folders",
      isOptional: true,
    },
    {
      name: "dest",
      description:
        "Destination path: local directory or hf://buckets/namespace/bucket_name(/prefix)",
      template: "folders",
      isOptional: true,
    },
  ],
  options: [
    {
      name: "--delete",
      description: "Delete destination files not present in source",
    },
    { name: "--no-delete", description: "Disable --delete" },
    {
      name: "--ignore-times",
      description: "Skip files only based on size, ignoring modification times",
    },
    {
      name: "--ignore-sizes",
      description:
        "Skip files only based on modification times, ignoring sizes",
    },
    {
      name: "--plan",
      description:
        "Save sync plan to JSONL file for review instead of executing",
      args: { name: "plan", template: "filepaths" },
    },
    {
      name: "--apply",
      description: "Apply a previously saved plan file",
      args: { name: "apply", template: "filepaths" },
    },
    {
      name: "--dry-run",
      description: "Print sync plan to stdout as JSONL without executing",
    },
    {
      name: "--include",
      description: "Include files matching pattern (can specify multiple)",
      isRepeatable: true,
      args: { name: "include" },
    },
    {
      name: "--exclude",
      description: "Exclude files matching pattern (can specify multiple)",
      isRepeatable: true,
      args: { name: "exclude" },
    },
    {
      name: "--filter-from",
      description: "Read include/exclude patterns from file",
      args: { name: "filter_from", template: "filepaths" },
    },
    {
      name: "--existing",
      description:
        "Skip creating new files on receiver (only update existing files)",
    },
    {
      name: "--ignore-existing",
      description:
        "Skip updating files that exist on receiver (only create new files)",
    },
    {
      name: ["-v", "--verbose"],
      description: "Show detailed logging with reasoning",
    },
    token,
    ...formatting,
  ],
};

const cp: Fig.Subcommand = {
  name: "cp",
  description: "Copy files between local paths, repositories, and buckets",
  args: [
    {
      name: "src",
      description:
        "Source: local file, hf:// URI (repo or bucket), or - for stdin",
      template: "filepaths",
    },
    {
      name: "dst",
      description:
        "Destination: local path, hf:// URI (repo or bucket), or - for stdout",
      template: "filepaths",
      isOptional: true,
    },
  ],
  options: [token, ...formatting],
};

const catalogList: Fig.Subcommand = {
  name: ["list", "ls"],
  description: "List the models available in the Model Catalog",
  options: [
    {
      name: "--accelerator",
      description: "Only show recipes running on this accelerator",
      args: { name: "accelerator", suggestions: ["cpu", "gpu", "neuron"] },
    },
    {
      name: "--engine",
      description: "Only show recipes running this inference engine",
      args: {
        name: "engine",
        suggestions: ["llamacpp", "sglang", "tei", "vllm"],
      },
    },
    {
      name: "--license",
      description: "Only show models under this license (e.g. 'Apache 2.0')",
      args: { name: "license" },
    },
    {
      name: "--task",
      description: "Only show models for this task (e.g. 'text-generation')",
      args: { name: "task" },
    },
    search,
    {
      name: "--limit",
      description: "Limit the number of models to return",
      args: { name: "limit" },
    },
    token,
    ...formatting,
  ],
};

const completionSpec: Fig.Spec = {
  name: "hf",
  description: "Hugging Face Hub CLI",
  subcommands: [
    sync,
    cp,
    {
      name: "download",
      description: "Download files from the Hub",
      args: [
        repoIdArg,
        {
          name: "filenames",
          description:
            "Files to download (e.g. `config.json`, `data/metadata.jsonl`)",
          isVariadic: true,
          isOptional: true,
        },
      ],
      options: [
        repoType,
        revision,
        {
          name: "--include",
          description: "Glob patterns to include from files to download",
          isRepeatable: true,
          args: { name: "include" },
        },
        {
          name: "--exclude",
          description: "Glob patterns to exclude from files to download",
          isRepeatable: true,
          args: { name: "exclude" },
        },
        {
          name: "--cache-dir",
          description: "Directory where to save files",
          args: { name: "cache_dir", template: "folders" },
        },
        {
          name: "--local-dir",
          description:
            "If set, the downloaded file will be placed under this directory",
          args: { name: "local_dir", template: "folders" },
        },
        {
          name: "--force-download",
          description:
            "If True, the files will be downloaded even if they are already cached",
        },
        {
          name: "--no-force-download",
          description: "Disable --force-download",
        },
        {
          name: "--dry-run",
          description:
            "If True, perform a dry run without actually downloading the file",
        },
        noDryRun,
        token,
        {
          name: "--max-workers",
          description: "Maximum number of workers to use for downloading files",
          args: { name: "max_workers" },
        },
        ...formatting,
      ],
    },
    {
      name: "upload",
      description: "Upload a file or a folder to the Hub",
      args: [
        repoIdArg,
        {
          name: "local_path",
          description: "Local path to the file or folder to upload",
          template: "filepaths",
          isOptional: true,
        },
        {
          name: "path_in_repo",
          description: "Path of the file or folder in the repo",
          isOptional: true,
        },
      ],
      options: [
        repoType,
        revision,
        privateRepo,
        noPrivate,
        {
          name: "--include",
          description: "Glob patterns to match files to upload",
          isRepeatable: true,
          args: { name: "include" },
        },
        {
          name: "--exclude",
          description: "Glob patterns to exclude from files to upload",
          isRepeatable: true,
          args: { name: "exclude" },
        },
        {
          name: "--delete",
          description:
            "Glob patterns for file to be deleted from the repo while committing",
          isRepeatable: true,
          args: { name: "delete" },
        },
        commitMessage,
        commitDescription,
        {
          name: "--create-pr",
          description: "Whether to upload content as a new Pull Request",
        },
        noCreatePr,
        {
          name: "--every",
          description:
            "If set, a background job is scheduled to create commits every `every` minutes",
          args: { name: "every" },
        },
        token,
        ...formatting,
      ],
    },
    {
      name: "env",
      description: "Print information about the environment",
      options: formatting,
    },
    {
      name: "update",
      description: "Update the `hf` CLI to the latest version",
      options: formatting,
    },
    {
      name: "version",
      description: "Print information about the hf version",
      options: formatting,
    },
    {
      name: "lfs-enable-largefiles",
      description: "Configure your repository to enable upload of files > 5GB",
      hidden: true,
      args: {
        name: "path",
        description: "Local path to repository you want to configure",
        template: "folders",
      },
      options: formatting,
    },
    {
      name: "lfs-multipart-upload",
      description:
        "Internal git-lfs custom transfer agent for multipart uploads",
      hidden: true,
      options: formatting,
    },
    {
      name: "auth",
      description: "Manage authentication (login, logout, etc.)",
      subcommands: [
        {
          name: "login",
          description:
            "Login from your browser, or using a token from huggingface.co/settings/tokens",
          options: [
            token,
            addToGitCredential,
            noAddToGitCredential,
            {
              name: "--force",
              description:
                "No-op kept for backward compatibility; `hf auth login` always logs in again",
              hidden: true,
              deprecated: true,
            },
            {
              name: "--no-force",
              description: "No-op kept for backward compatibility",
              hidden: true,
              deprecated: true,
            },
            ...formatting,
          ],
        },
        {
          name: "logout",
          description: "Logout from a specific token",
          options: [
            {
              name: "--token-name",
              description: "Name of token to logout",
              args: { name: "token_name" },
            },
            ...formatting,
          ],
        },
        {
          name: "revoke",
          description: "Revoke access tokens, e.g. leaked ones",
          args: {
            name: "tokens",
            description: "The token(s) to revoke",
            isVariadic: true,
          },
          options: formatting,
        },
        {
          name: "switch",
          description: "Switch between access tokens",
          options: [
            {
              name: "--token-name",
              description: "Name of the token to switch to",
              args: { name: "token_name" },
            },
            addToGitCredential,
            noAddToGitCredential,
            ...formatting,
          ],
        },
        {
          name: ["list", "ls"],
          description: "List all stored access tokens",
          options: formatting,
        },
        {
          name: "token",
          description: "Print the current access token to stdout",
          options: formatting,
        },
        {
          name: "whoami",
          description:
            "Find out which huggingface.co account you are logged in as",
          options: [
            {
              name: "--raw",
              description:
                "Print the raw whoami response from the Hub as JSON (token role and fine-grained permissions, orgs, etc.)",
            },
            { name: "--no-raw", description: "Disable --raw" },
            ...formatting,
          ],
        },
      ],
    },
    {
      name: "billing",
      description: "Manage billing on the Hub",
      subcommands: [
        {
          name: "credits",
          description: "Check credits balance and purchase credits",
          subcommands: [
            {
              name: "info",
              description:
                "Show the credits balance of a user or an organization",
              options: [billingNamespace, token, ...formatting],
            },
            {
              name: "purchase-link",
              description:
                "Create a link to purchase credits; nothing is charged until the purchase is confirmed in a browser",
              args: {
                name: "amount_usd",
                description: "Amount of credits to purchase, in USD",
              },
              options: [
                billingNamespace,
                {
                  name: "--wait",
                  description:
                    "Block until credits are purchased (polls every 10s for up to 15 minutes)",
                },
                token,
                ...formatting,
              ],
            },
          ],
        },
      ],
    },
    {
      name: "buckets",
      description: "Commands to interact with buckets",
      subcommands: [
        {
          name: "create",
          description: "Create a new bucket",
          args: {
            name: "bucket_id",
            description:
              "Bucket ID: bucket_name, namespace/bucket_name, or hf://buckets/namespace/bucket_name",
          },
          options: [
            { name: "--private", description: "Create a private bucket" },
            {
              name: "--region",
              description: "Cloud region in which to create the bucket",
              args: { name: "region", suggestions: ["us", "eu"] },
            },
            {
              name: "--exist-ok",
              description: "Do not raise an error if the bucket already exists",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: ["list", "ls"],
          description: "List buckets or files in a bucket",
          args: {
            name: "argument",
            description:
              "Namespace (user or org) to list buckets, or bucket ID (namespace/bucket_name(/prefix) or hf://buckets/...) to list files",
            isOptional: true,
          },
          options: [
            {
              name: ["-h", "--human-readable"],
              description: "Show sizes in human readable format",
            },
            tree,
            recursive,
            search,
            token,
            ...formatting,
          ],
        },
        {
          name: "info",
          description: "Get info about a bucket",
          args: bucketIdArg,
          options: [token, ...formatting],
        },
        {
          name: "delete",
          description: "Delete a bucket",
          args: bucketIdArg,
          options: [
            yes,
            {
              name: "--missing-ok",
              description: "Do not raise an error if the bucket does not exist",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: ["remove", "rm"],
          description: "Remove files from a bucket",
          args: {
            name: "argument",
            description:
              "Bucket path: namespace/bucket_name/path or hf://buckets/namespace/bucket_name/path",
          },
          options: [
            {
              name: ["-R", "--recursive"],
              description: "Remove files recursively under the given prefix",
            },
            yes,
            {
              name: "--dry-run",
              description:
                "Preview what would be deleted without actually deleting",
            },
            {
              name: "--include",
              description:
                "Include only files matching pattern (can specify multiple)",
              isRepeatable: true,
              dependsOn: ["--recursive"],
              args: { name: "include" },
            },
            {
              name: "--exclude",
              description:
                "Exclude files matching pattern (can specify multiple)",
              isRepeatable: true,
              dependsOn: ["--recursive"],
              args: { name: "exclude" },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "move",
          description: "Move (rename) a bucket to a new name or namespace",
          args: [
            {
              name: "from_id",
              description:
                "Source bucket ID: namespace/bucket_name or hf://buckets/namespace/bucket_name",
            },
            {
              name: "to_id",
              description:
                "Destination bucket ID: namespace/bucket_name or hf://buckets/namespace/bucket_name",
            },
          ],
          options: [token, ...formatting],
        },
        {
          name: "settings",
          description: "Update bucket settings (visibility)",
          args: bucketIdArg,
          options: [
            { name: "--private", description: "Make the bucket private" },
            { name: "--public", description: "Make the bucket public" },
            token,
            ...formatting,
          ],
        },
        sync,
        cp,
      ],
    },
    {
      name: "cache",
      description: "Manage local cache directory",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List cached repositories or revisions",
          options: [
            cacheDir,
            {
              name: "--revisions",
              description:
                "Include revisions in the output instead of aggregated repositories",
            },
            { name: "--no-revisions", description: "Disable --revisions" },
            {
              name: ["-f", "--filter"],
              description:
                "Filter entries (e.g. 'size>1GB', 'type=model', 'accessed>7d')",
              isRepeatable: true,
              args: { name: "filter" },
            },
            {
              name: "--sort",
              description: "Sort entries by key",
              args: {
                name: "sort",
                suggestions: [
                  "accessed",
                  "accessed:asc",
                  "accessed:desc",
                  "modified",
                  "modified:asc",
                  "modified:desc",
                  "name",
                  "name:asc",
                  "name:desc",
                  "size",
                  "size:asc",
                  "size:desc",
                ],
              },
            },
            {
              name: "--limit",
              description: "Limit the number of results returned",
              args: { name: "limit" },
            },
            {
              name: "--show-warnings",
              description: "Show warnings about cache inconsistencies",
            },
            {
              name: "--no-show-warnings",
              description: "Disable --show-warnings",
            },
            ...formatting,
          ],
        },
        {
          name: "rm",
          description: "Remove cached repositories, revisions or files",
          args: {
            name: "targets",
            description:
              "One or more repo IDs (e.g. model/bert-base-uncased), hf:// URIs (repo or file), or revision hashes to delete",
            generators: cachedRepos,
            isVariadic: true,
          },
          options: [cacheDir, yes, cacheDryRun, noDryRun, ...formatting],
        },
        {
          name: "prune",
          description:
            "Remove detached revisions and incomplete downloads from the cache",
          options: [cacheDir, yes, cacheDryRun, noDryRun, ...formatting],
        },
        {
          name: "verify",
          description:
            "Verify checksums for a single repo revision from cache or a local directory",
          args: repoIdArg,
          options: [
            repoType,
            revision,
            {
              name: "--cache-dir",
              description:
                "Cache directory to use when verifying files from cache (defaults to Hugging Face cache)",
              args: { name: "cache_dir", template: "folders" },
            },
            {
              name: "--local-dir",
              description:
                "If set, verify files under this directory instead of the cache",
              args: { name: "local_dir", template: "folders" },
            },
            {
              name: "--fail-on-missing-files",
              description:
                "Fail if some files exist on the remote but are missing locally",
            },
            {
              name: "--fail-on-extra-files",
              description:
                "Fail if some files exist locally but are not present on the remote revision",
            },
            token,
            ...formatting,
          ],
        },
      ],
    },
    {
      name: "collections",
      description: "Interact with collections on the Hub",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List collections on the Hub",
          options: [
            {
              name: "--owner",
              description: "Filter by owner username or organization",
              args: { name: "owner" },
            },
            {
              name: "--item",
              description:
                'Filter collections containing a specific item (e.g., "models/gpt2", "datasets/squad", "papers/2311.12983")',
              args: { name: "item" },
            },
            {
              name: "--sort",
              description:
                "Sort results by last modified, trending, or upvotes",
              args: {
                name: "sort",
                suggestions: ["lastModified", "trending", "upvotes"],
              },
            },
            limit,
            token,
            ...formatting,
          ],
        },
        {
          name: "info",
          description: "Get info about a collection on the Hub",
          args: collectionSlugArg,
          options: [token, ...formatting],
        },
        {
          name: "create",
          description: "Create a new collection on the Hub",
          args: { name: "title", description: "The title of the collection" },
          options: [
            {
              name: "--namespace",
              description: "The namespace (username or organization)",
              args: { name: "namespace" },
            },
            {
              name: "--description",
              description:
                "A description for the collection (max 150 characters)",
              args: { name: "description" },
            },
            { name: "--private", description: "Create a private collection" },
            noPrivate,
            {
              name: "--exists-ok",
              description:
                "Do not raise an error if the collection already exists",
            },
            noExistsOk,
            token,
            ...formatting,
          ],
        },
        {
          name: "update",
          description: "Update a collection's metadata on the Hub",
          args: collectionSlugArg,
          options: [
            {
              name: "--title",
              description: "The new title for the collection",
              args: { name: "title" },
            },
            {
              name: "--description",
              description:
                "The new description for the collection (max 150 characters)",
              args: { name: "description" },
            },
            {
              name: "--position",
              description:
                "The new position of the collection in the owner's list",
              args: { name: "position" },
            },
            {
              name: "--private",
              description: "Whether the collection should be private",
            },
            noPrivate,
            {
              name: "--theme",
              description:
                "The theme color for the collection (e.g., 'green', 'blue')",
              args: { name: "theme" },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "delete",
          description: "Delete a collection from the Hub",
          args: collectionSlugArg,
          options: [
            {
              name: "--missing-ok",
              description:
                "Do not raise an error if the collection doesn't exist",
            },
            noMissingOk,
            token,
            ...formatting,
          ],
        },
        {
          name: "add-item",
          description: "Add an item to a collection",
          args: [
            collectionSlugArg,
            {
              name: "item_id",
              description:
                "The ID of the item to add (repo_id for repos, paper ID for papers)",
            },
            {
              name: "item_type",
              description:
                "The type of item (model, dataset, space, paper, collection, or bucket)",
              suggestions: [
                "model",
                "dataset",
                "space",
                "paper",
                "collection",
                "bucket",
              ],
            },
          ],
          options: [
            {
              name: "--note",
              description: "A note to attach to the item (max 500 characters)",
              args: { name: "note" },
            },
            {
              name: "--exists-ok",
              description:
                "Do not raise an error if the item is already in the collection",
            },
            noExistsOk,
            token,
            ...formatting,
          ],
        },
        {
          name: "update-item",
          description: "Update an item in a collection",
          args: [
            collectionSlugArg,
            {
              name: "item_object_id",
              description:
                "The ID of the item in the collection (from 'item_object_id' field, not the repo_id)",
            },
          ],
          options: [
            {
              name: "--note",
              description: "A new note for the item (max 500 characters)",
              args: { name: "note" },
            },
            {
              name: "--position",
              description: "The new position of the item in the collection",
              args: { name: "position" },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "delete-item",
          description: "Delete an item from a collection",
          args: [
            collectionSlugArg,
            {
              name: "item_object_id",
              description:
                "The ID of the item in the collection (retrieved from `item_object_id` field returned by 'hf collections info'",
            },
          ],
          options: [
            {
              name: "--missing-ok",
              description: "Do not raise an error if the item doesn't exist",
            },
            noMissingOk,
            token,
            ...formatting,
          ],
        },
      ],
    },
    {
      name: "datasets",
      description: "Interact with datasets on the Hub",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List datasets on the Hub, or files in a dataset repo",
          args: {
            name: "repo_id",
            description:
              "Dataset ID (e.g. `username/repo-name`) to list files from",
            isOptional: true,
          },
          options: [
            search,
            author,
            filter,
            sort,
            limit,
            expand,
            humanReadable,
            tree,
            recursive,
            revision,
            token,
            ...formatting,
          ],
        },
        {
          name: "leaderboard",
          description: "List model scores from a dataset leaderboard",
          args: {
            name: "dataset_id",
            description:
              "The benchmark dataset ID (e.g. `SWE-bench/SWE-bench_Verified`)",
          },
          options: [limit, token, ...formatting],
        },
        {
          name: "info",
          description: "Get info about a dataset on the Hub",
          args: datasetIdArg,
          options: [revision, expand, token, ...formatting],
        },
        {
          name: "parquet",
          description: "List parquet file URLs available for a dataset",
          args: datasetIdArg,
          options: [
            {
              name: "--subset",
              description: "Filter parquet entries by subset/config",
              args: { name: "subset" },
            },
            {
              name: "--split",
              description: "Filter parquet entries by split",
              args: { name: "split" },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "sql",
          description:
            "Execute a raw SQL query with DuckDB against dataset parquet URLs",
          args: { name: "sql", description: "Raw SQL query to execute" },
          options: [token, ...formatting],
        },
        {
          name: "card",
          description: "Get the dataset card (README) for a dataset on the Hub",
          args: datasetIdArg,
          options: [metadata, text, token, ...formatting],
        },
      ],
    },
    {
      name: "discussions",
      description: "Manage discussions and pull requests on the Hub",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List discussions and pull requests on a repo",
          args: repoIdArg,
          options: [
            {
              name: ["-s", "--status"],
              description:
                "Filter by status (open, closed, merged, draft, all)",
              args: {
                name: "status",
                suggestions: ["open", "closed", "merged", "draft", "all"],
              },
            },
            {
              name: ["-k", "--kind"],
              description: "Filter by kind (discussion, pull_request, all)",
              args: {
                name: "kind",
                suggestions: ["all", "discussion", "pull_request"],
              },
            },
            author,
            limit,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "info",
          description: "Get info about a discussion or pull request",
          args: [repoIdArg, numArg],
          options: [repoType, token, ...formatting],
        },
        {
          name: "create",
          description: "Create a new discussion or pull request on a repo",
          args: repoIdArg,
          options: [
            {
              name: "--title",
              description: "The title of the discussion or pull request",
              isRequired: true,
              args: { name: "title" },
            },
            {
              name: "--body",
              description: "The description (supports Markdown)",
              args: { name: "body" },
            },
            {
              name: "--body-file",
              description: "Read the description from a file",
              args: { name: "body_file", template: "filepaths" },
            },
            {
              name: ["--pull-request", "--pr"],
              description: "Create a pull request instead of a discussion",
            },
            attach,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "comment",
          description: "Comment on a discussion or pull request",
          args: [repoIdArg, numArg],
          options: [
            {
              name: "--body",
              description: "The comment text (supports Markdown)",
              args: { name: "body" },
            },
            {
              name: "--body-file",
              description: "Read the comment from a file",
              args: { name: "body_file", template: "filepaths" },
            },
            attach,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "edit",
          description:
            "Edit an existing comment on a discussion or pull request",
          args: [
            repoIdArg,
            numArg,
            {
              name: "comment_id",
              description:
                "The ID of the comment to edit (see 'hf discussions info ... --format json')",
            },
          ],
          options: [
            {
              name: "--body",
              description: "The new comment text (supports Markdown)",
              args: { name: "body" },
            },
            {
              name: "--body-file",
              description: "Read the new comment from a file",
              args: { name: "body_file", template: "filepaths" },
            },
            attach,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "close",
          description: "Close a discussion or pull request",
          args: [repoIdArg, numArg],
          options: [
            {
              name: "--comment",
              description: "An optional comment to post when closing",
              args: { name: "comment" },
            },
            yes,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "reopen",
          description: "Reopen a closed discussion or pull request",
          args: [repoIdArg, numArg],
          options: [
            {
              name: "--comment",
              description: "An optional comment to post when reopening",
              args: { name: "comment" },
            },
            yes,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "rename",
          description: "Rename a discussion or pull request",
          args: [
            repoIdArg,
            numArg,
            { name: "new_title", description: "The new title" },
          ],
          options: [repoType, token, ...formatting],
        },
        {
          name: "merge",
          description: "Merge a pull request",
          args: [repoIdArg, numArg],
          options: [
            {
              name: "--comment",
              description: "An optional comment to post when merging",
              args: { name: "comment" },
            },
            yes,
            repoType,
            token,
            ...formatting,
          ],
        },
        {
          name: "diff",
          description: "Show the diff of a pull request",
          args: [repoIdArg, numArg],
          options: [repoType, token, ...formatting],
        },
      ],
    },
    {
      name: "jobs",
      description: "Run and manage Jobs on the Hub",
      subcommands: [
        {
          name: "run",
          description: "Run a Job",
          args: [
            { name: "image", description: "The Docker image to use" },
            commandArg,
          ],
          options: [
            env,
            secrets,
            jobName,
            label,
            volume,
            envFile,
            secretsFile,
            jobFlavor,
            jobTimeout,
            schedulingTimeout,
            attempts,
            detach,
            jobDryRun,
            expose,
            exposePublic,
            ssh,
            networkGroup,
            networkAlias,
            resourceGroupId,
            jobNamespace,
            token,
            ...formatOptions,
          ],
        },
        {
          name: "logs",
          description: "Fetch the logs of a Job",
          args: jobIdArg,
          options: [
            {
              name: ["-f", "--follow"],
              description: "Follow log output (stream until the job completes)",
            },
            tail,
            jobNamespace,
            token,
            ...formatting,
          ],
        },
        {
          name: "stats",
          description:
            "Fetch the resource usage statistics and metrics of Jobs",
          args: {
            name: "job_ids",
            description: "Job IDs (or 'namespace/job_id')",
            isVariadic: true,
            isOptional: true,
          },
          options: [
            {
              name: ["-f", "--follow"],
              description:
                "Follow stats output (live view until the Jobs complete)",
            },
            jobNamespace,
            token,
            ...formatting,
          ],
        },
        {
          name: ["list", "ls", "ps"],
          description: "List Jobs",
          options: [
            {
              name: ["-a", "--all"],
              description:
                "Show all Jobs (default shows running and scheduling)",
              exclusiveOn: ["--status"],
            },
            {
              name: "--status",
              description: "Only show Jobs with the given status",
              isRepeatable: true,
              exclusiveOn: ["-a", "--all"],
              args: {
                name: "status",
                suggestions: [
                  "COMPLETED",
                  "CANCELED",
                  "ERROR",
                  "DELETED",
                  "SCHEDULING",
                  "RUNNING",
                ],
              },
            },
            {
              name: ["-l", "--label"],
              description: "Only show Jobs with the given `key=value` label",
              isRepeatable: true,
              args: { name: "label" },
            },
            {
              name: "--name",
              description:
                "Only show Jobs with the given name (shortcut for `--label name=NAME`)",
              args: { name: "name" },
            },
            {
              name: "--limit",
              description: "Maximum number of Jobs to display",
              args: { name: "limit" },
            },
            jobNamespace,
            token,
            ...formatting,
          ],
        },
        {
          name: "hardware",
          description: "List available hardware options for Jobs",
          options: formatting,
        },
        {
          name: "inspect",
          description: "Display detailed information on one or more Jobs",
          args: {
            name: "job_ids",
            description: "Job IDs to inspect (or 'namespace/job_id')",
            isVariadic: true,
          },
          options: [jobNamespace, token, ...formatting],
        },
        {
          name: "rerun",
          description: "Run a new Job with an existing Job's spec",
          args: jobIdArg,
          options: [detach, jobNamespace, token, ...formatting],
        },
        {
          name: "expose",
          description: "Replace exposed ports on a running Job",
          args: [
            jobIdArg,
            {
              name: "ports",
              description: "Ports to expose through the jobs proxy",
              isVariadic: true,
              isOptional: true,
            },
          ],
          options: [
            {
              name: "--public",
              description: "Expose a port without authentication",
              isRepeatable: true,
              args: { name: "public" },
            },
            { name: "--clear", description: "Close all exposed ports" },
            jobNamespace,
            token,
            ...formatting,
          ],
        },
        {
          name: "cancel",
          description: "Cancel a Job",
          args: jobIdArg,
          options: [jobNamespace, token, ...formatting],
        },
        {
          name: "wait",
          description: "Wait for one or more Jobs to reach a terminal state",
          args: {
            name: "job_ids",
            description: "Job IDs to wait for (or 'namespace/job_id')",
            isVariadic: true,
          },
          options: [waitTimeout, jobNamespace, token, ...formatting],
        },
        {
          name: "labels",
          description: "Update labels on a Job",
          args: jobIdArg,
          options: [
            jobName,
            label,
            { name: "--clear", description: "Remove all labels from the job" },
            jobNamespace,
            token,
            ...formatting,
          ],
        },
        {
          name: "ssh",
          description: "SSH into a running Job",
          args: jobIdArg,
          options: [
            identityFile,
            sshDryRun,
            jobNamespace,
            token,
            ...formatting,
          ],
        },
        {
          name: "uv",
          description:
            "Run UV scripts (Python with inline dependencies) on HF infrastructure",
          subcommands: [
            {
              name: "run",
              description:
                "Run a UV script (local file or URL) on HF infrastructure",
              args: [
                {
                  name: "script",
                  description: "UV script to run (local file or URL)",
                  template: "filepaths",
                },
                {
                  name: "script_args",
                  description: "Arguments for the script",
                  isVariadic: true,
                  isOptional: true,
                },
              ],
              options: [
                uvImage,
                jobFlavor,
                env,
                secrets,
                jobName,
                label,
                volume,
                envFile,
                secretsFile,
                jobTimeout,
                schedulingTimeout,
                attempts,
                detach,
                jobDryRun,
                expose,
                exposePublic,
                ssh,
                networkGroup,
                networkAlias,
                resourceGroupId,
                jobNamespace,
                token,
                uvWith,
                uvPython,
                ...formatOptions,
              ],
            },
          ],
        },
        {
          name: "scheduled",
          description: "Create and manage scheduled Jobs on the Hub",
          subcommands: [
            {
              name: "run",
              description: "Schedule a Job",
              args: [
                scheduleArg,
                { name: "image", description: "The Docker image to use" },
                commandArg,
              ],
              options: [
                suspend,
                noSuspend,
                concurrency,
                noConcurrency,
                env,
                secrets,
                jobName,
                label,
                volume,
                envFile,
                secretsFile,
                jobFlavor,
                jobTimeout,
                schedulingTimeout,
                attempts,
                jobDryRun,
                expose,
                exposePublic,
                resourceGroupId,
                jobNamespace,
                token,
                ...formatOptions,
              ],
            },
            {
              name: ["list", "ls", "ps"],
              description: "List scheduled Jobs",
              options: [
                {
                  name: ["-a", "--all"],
                  description:
                    "Show all scheduled Jobs (default hides suspended)",
                  exclusiveOn: ["--status"],
                },
                {
                  name: "--status",
                  description: "Only show scheduled Jobs with the given status",
                  isRepeatable: true,
                  exclusiveOn: ["-a", "--all"],
                  args: {
                    name: "status",
                    suggestions: ["active", "suspended"],
                  },
                },
                {
                  name: ["-l", "--label"],
                  description:
                    "Only show scheduled Jobs with the given `key=value` label",
                  isRepeatable: true,
                  args: { name: "label" },
                },
                {
                  name: "--name",
                  description:
                    "Only show scheduled Jobs with the given name (shortcut for `--label name=NAME`)",
                  args: { name: "name" },
                },
                jobNamespace,
                token,
                ...formatting,
              ],
            },
            {
              name: "inspect",
              description:
                "Display detailed information on one or more scheduled Jobs",
              args: {
                name: "scheduled_job_ids",
                description:
                  "Scheduled Job IDs to inspect (or 'namespace/scheduled_job_id')",
                isVariadic: true,
              },
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "delete",
              description: "Delete a scheduled Job",
              args: scheduledJobIdArg,
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "suspend",
              description: "Suspend (pause) a scheduled Job",
              args: scheduledJobIdArg,
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "resume",
              description: "Resume (unpause) a scheduled Job",
              args: scheduledJobIdArg,
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "reschedule",
              description: "Change when a scheduled Job runs",
              args: [scheduledJobIdArg, scheduleArg],
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "trigger",
              description:
                "Trigger a scheduled Job to run immediately (does not change the schedule)",
              args: scheduledJobIdArg,
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "labels",
              description: "Update labels on a scheduled Job",
              args: scheduledJobIdArg,
              options: [
                jobName,
                label,
                {
                  name: "--clear",
                  description: "Remove all labels from the scheduled job",
                },
                jobNamespace,
                token,
                ...formatting,
              ],
            },
            {
              name: "uv",
              description: "Schedule UV scripts on HF infrastructure",
              subcommands: [
                {
                  name: "run",
                  description:
                    "Run a UV script (local file or URL) on HF infrastructure",
                  args: [
                    scheduleArg,
                    {
                      name: "script",
                      description: "UV script to run (local file or URL)",
                      template: "filepaths",
                    },
                    {
                      name: "script_args",
                      description: "Arguments for the script",
                      isVariadic: true,
                      isOptional: true,
                    },
                  ],
                  options: [
                    suspend,
                    noSuspend,
                    concurrency,
                    noConcurrency,
                    uvImage,
                    jobFlavor,
                    env,
                    secrets,
                    jobName,
                    label,
                    volume,
                    envFile,
                    secretsFile,
                    jobTimeout,
                    schedulingTimeout,
                    attempts,
                    jobDryRun,
                    expose,
                    exposePublic,
                    resourceGroupId,
                    jobNamespace,
                    token,
                    uvWith,
                    uvPython,
                    ...formatOptions,
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "models",
      description: "Interact with models on the Hub",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List models on the Hub, or files in a model repo",
          args: {
            name: "repo_id",
            description:
              "Model ID (e.g. `username/repo-name`) to list files from",
            isOptional: true,
          },
          options: [
            search,
            author,
            filter,
            {
              name: "--pipeline-tag",
              description:
                "Filter by pipeline tag (canonical task), e.g. 'summarization'",
              args: { name: "pipeline_tag" },
            },
            { name: "--gated", description: "Filter by gated status" },
            { name: "--no-gated", description: "Disable --gated" },
            {
              name: "--apps",
              description:
                "Filter by app(s) that can run the model, e.g. 'ollama' or 'vllm'",
              isRepeatable: true,
              args: { name: "apps" },
            },
            {
              name: "--num-parameters",
              description: "Filter by parameter count, e.g. 'min:6B,max:128B'",
              args: { name: "num_parameters" },
            },
            {
              name: "--inference-provider",
              description:
                "Filter by inference provider(s) serving the model, e.g. 'fal-ai'",
              isRepeatable: true,
              args: {
                name: "inference_provider",
                suggestions: [
                  "deepinfra",
                  "fal-ai",
                  "hf-inference",
                  "openai",
                  "replicate",
                  "wavespeed",
                ],
              },
            },
            {
              name: "--warm",
              description:
                "Only list models currently served by at least one inference provider",
            },
            sort,
            limit,
            expand,
            humanReadable,
            tree,
            recursive,
            revision,
            token,
            ...formatting,
          ],
        },
        {
          name: "info",
          description: "Get info about a model on the Hub",
          args: {
            name: "model_id",
            description: "The model ID (e.g. `username/repo-name`)",
          },
          options: [revision, expand, token, ...formatting],
        },
        {
          name: "card",
          description: "Get the model card (README) for a model on the Hub",
          args: {
            name: "model_id",
            description: "The model ID (e.g. `username/repo-name`)",
          },
          options: [metadata, text, token, ...formatting],
        },
      ],
    },
    {
      name: "papers",
      description: "Interact with papers on the Hub",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List daily papers on the Hub",
          options: [
            {
              name: "--date",
              description: "Date in ISO format (YYYY-MM-DD) or 'today'",
              args: { name: "date" },
            },
            {
              name: "--week",
              description: "ISO week to filter by, e.g. '2025-W09'",
              args: { name: "week" },
            },
            {
              name: "--month",
              description:
                "Month to filter by in ISO format (YYYY-MM), e.g. '2025-02'",
              args: { name: "month" },
            },
            {
              name: "--submitter",
              description: "Filter by username of the submitter",
              args: { name: "submitter" },
            },
            {
              name: "--sort",
              description: "Sort results",
              args: { name: "sort", suggestions: ["publishedAt", "trending"] },
            },
            limit,
            token,
            ...formatting,
          ],
        },
        {
          name: "search",
          description: "Search papers on the Hub",
          args: { name: "query", description: "Search query string" },
          options: [limit, token, ...formatting],
        },
        {
          name: "info",
          description: "Get info about a paper on the Hub",
          args: {
            name: "paper_id",
            description: "The arXiv paper ID (e.g. '2502.08025')",
          },
          options: [token, ...formatting],
        },
        {
          name: "read",
          description: "Read a paper as markdown",
          args: {
            name: "paper_id",
            description: "The arXiv paper ID (e.g. '2502.08025')",
          },
          options: [token, ...formatting],
        },
      ],
    },
    {
      name: "repos",
      description: "Manage repos on the Hub",
      subcommands: [
        {
          name: "tag",
          description: "Manage tags for a repo on the Hub",
          subcommands: [
            {
              name: "create",
              description: "Create a tag for a repo",
              args: [
                repoIdArg,
                { name: "tag", description: "The name of the tag to create" },
              ],
              options: [
                {
                  name: ["-m", "--message"],
                  description: "The description of the tag to create",
                  args: { name: "message" },
                },
                revision,
                token,
                repoType,
                ...formatting,
              ],
            },
            {
              name: ["list", "ls"],
              description: "List tags for a repo",
              args: repoIdArg,
              options: [token, repoType, ...formatting],
            },
            {
              name: "delete",
              description: "Delete a tag for a repo",
              args: [
                repoIdArg,
                { name: "tag", description: "The name of the tag to delete" },
              ],
              options: [yes, token, repoType, ...formatting],
            },
          ],
        },
        {
          name: "branch",
          description: "Manage branches for a repo on the Hub",
          subcommands: [
            {
              name: "create",
              description: "Create a new branch for a repo on the Hub",
              args: [
                repoIdArg,
                {
                  name: "branch",
                  description: "The name of the branch to create",
                },
              ],
              options: [
                revision,
                token,
                repoType,
                {
                  name: "--exist-ok",
                  description:
                    "If set to True, do not raise an error if branch already exists",
                },
                noExistOk,
                ...formatting,
              ],
            },
            {
              name: "delete",
              description: "Delete a branch from a repo on the Hub",
              args: [
                repoIdArg,
                {
                  name: "branch",
                  description: "The name of the branch to delete",
                },
              ],
              options: [token, repoType, ...formatting],
            },
          ],
        },
        {
          name: ["list", "ls"],
          description:
            "List all repos (models, datasets, spaces, buckets) with storage info",
          options: [
            {
              name: "--namespace",
              description: "Organization name",
              args: { name: "namespace" },
            },
            {
              name: ["--type", "--repo-type"],
              description:
                "Filter by repository type (model, dataset, space, or bucket)",
              args: {
                name: "repo_type",
                suggestions: ["model", "dataset", "space", "bucket"],
              },
            },
            search,
            limit,
            {
              name: "--explore",
              description: "Explore your repos as an interactive 3D city",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "create",
          description: "Create a new repo on the Hub",
          args: repoIdArg,
          options: [
            repoType,
            {
              name: ["--sdk", "--space-sdk"],
              description: "Hugging Face Spaces SDK type",
              args: { name: "sdk" },
            },
            {
              name: "--template",
              description: "Create a Space from an official template",
              args: { name: "template" },
            },
            privateRepo,
            noPrivate,
            publicRepo,
            protectedSpace,
            token,
            existOk,
            noExistOk,
            {
              name: "--resource-group-id",
              description: "Resource group in which to create the repo",
              args: { name: "resource_group_id" },
            },
            {
              name: "--region",
              description: "Cloud region in which to create the repo",
              args: { name: "region", suggestions: ["us", "eu"] },
            },
            spaceFlavor,
            sleepTime,
            secrets,
            secretsFile,
            env,
            envFile,
            volume,
            ...formatting,
          ],
        },
        {
          name: "duplicate",
          description: "Duplicate a repo on the Hub (model, dataset, or Space)",
          args: [
            {
              name: "from_id",
              description:
                "The ID of the repo (e.g. `username/repo-name` or `spaces/username/repo-name`)",
            },
            {
              name: "to_id",
              description: "Destination repo ID (e.g. `myorg/my-copy`)",
              isOptional: true,
            },
          ],
          options: [
            repoType,
            privateRepo,
            noPrivate,
            publicRepo,
            protectedSpace,
            token,
            existOk,
            noExistOk,
            {
              name: "--resource-group-id",
              description: "Resource group in which to create the new repo",
              args: { name: "resource_group_id" },
            },
            spaceFlavor,
            sleepTime,
            secrets,
            secretsFile,
            env,
            envFile,
            volume,
            ...formatting,
          ],
        },
        {
          name: "delete",
          description: "Delete a repo from the Hub",
          args: repoIdArg,
          options: [
            repoType,
            token,
            {
              name: "--missing-ok",
              description:
                "If set to True, do not raise an error if repo does not exist",
            },
            noMissingOk,
            yes,
            ...formatting,
          ],
        },
        {
          name: "move",
          description:
            "Move a repository from a namespace to another namespace",
          args: [
            {
              name: "from_id",
              description:
                "The ID of the repo (e.g. `username/repo-name` or `spaces/username/repo-name`)",
            },
            {
              name: "to_id",
              description:
                "The ID of the repo (e.g. `username/repo-name` or `spaces/username/repo-name`)",
            },
          ],
          options: [token, repoType, ...formatting],
        },
        {
          name: "settings",
          description: "Update the settings of a repository",
          args: repoIdArg,
          options: [
            {
              name: "--gated",
              description: "The gated status for the repository",
              args: { name: "gated", suggestions: ["auto", "manual", "false"] },
            },
            { name: "--private", description: "Make the repo private" },
            noPrivate,
            { name: "--public", description: "Make the repo public" },
            {
              name: "--protected",
              description: "Make the Space protected (Spaces only)",
            },
            token,
            repoType,
            ...formatting,
          ],
        },
        {
          name: "delete-files",
          description: "Delete files from a repo on the Hub",
          args: [
            repoIdArg,
            {
              name: "patterns",
              description: "Glob patterns to match files to delete",
              isVariadic: true,
            },
          ],
          options: [
            repoType,
            revision,
            commitMessage,
            commitDescription,
            {
              name: "--create-pr",
              description:
                "Whether to create a new Pull Request for these changes",
            },
            noCreatePr,
            token,
            ...formatting,
          ],
        },
        cp,
      ],
    },
    {
      name: "resource-groups",
      description: "Manage resource groups of an organization on the Hub",
      subcommands: [
        {
          name: "assign",
          description:
            "Assign an item to a resource group; an item already in another group is moved to this one",
          args: [resourceGroupIdArg, resourceGroupItemArg],
          options: [resourceGroupItemType, token, ...formatting],
        },
        {
          name: "unassign",
          description: "Remove an item from its resource group",
          args: resourceGroupItemArg,
          options: [resourceGroupItemType, token, ...formatting],
        },
        {
          name: ["list", "ls"],
          description: "List the resource groups of an organization",
          options: [resourceGroupOrg, token, ...formatting],
        },
        {
          name: "info",
          description: "Show a resource group",
          args: resourceGroupIdArg,
          options: [resourceGroupOrg, token, ...formatting],
        },
        {
          name: "create",
          description: "Create a resource group in an organization",
          args: { name: "name", description: "Name of the resource group" },
          options: [
            resourceGroupOrg,
            {
              name: "--description",
              description: "Description of the resource group",
              args: { name: "description" },
            },
            {
              name: "--user",
              description: `Member to add, as \`username:role\` (role: ${resourceGroupRoles.join(", ")})`,
              isRepeatable: true,
              args: { name: "user" },
            },
            {
              name: "--repo",
              description:
                "Repo to assign to the group; prefix non-model repos by their type (e.g. `datasets/my-org/my-data`)",
              isRepeatable: true,
              args: { name: "repo" },
            },
            {
              name: "--auto-join",
              description:
                "Make organization members join the group automatically, with this role",
              args: { name: "auto_join", suggestions: resourceGroupRoles },
            },
            {
              name: "--auto-join-scope",
              description:
                "Which members auto-join: all of them, or those with at least the read role (read_plus)",
              args: {
                name: "auto_join_scope",
                suggestions: ["all", "read_plus"],
              },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "update",
          description:
            "Update the name, description or spend limits of a resource group",
          args: resourceGroupIdArg,
          options: [
            resourceGroupOrg,
            {
              name: "--name",
              description: "New name of the resource group",
              args: { name: "name" },
            },
            {
              name: "--description",
              description: "New description of the resource group",
              args: { name: "description" },
            },
            {
              name: "--spend-limit",
              description: `Spend limit to set, in cents, as \`key=value\` (key: ${spendLimitKeys.join(", ")})`,
              isRepeatable: true,
              args: { name: "spend_limit" },
            },
            {
              name: "--no-spend-limit",
              description: "Spend limit to remove",
              isRepeatable: true,
              args: { name: "key", suggestions: spendLimitKeys },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "delete",
          description:
            "Delete a resource group; its items stay in the organization, without a group",
          args: resourceGroupIdArg,
          options: [resourceGroupOrg, yes, token, ...formatting],
        },
      ],
    },
    {
      name: "sandbox",
      description: "Run and manage experimental sandboxes on Hugging Face Jobs",
      subcommands: [
        {
          name: "pool",
          description:
            "Warm host VM pools and spawn experimental shared sandboxes for workloads within the same trust boundary",
          subcommands: [
            {
              name: "create",
              description:
                "Warm a pool: boot one host VM now, tagged so it can be found later by its pool id",
              args: {
                name: "image",
                description: "Docker image for the hosts (needs /bin/sh)",
                isOptional: true,
              },
              options: [
                jobFlavor,
                {
                  name: "--per-host",
                  description: "Sandboxes packed per host VM (default 50)",
                  args: { name: "per_host" },
                },
                {
                  name: "--max-hosts",
                  description: "Optional cap on the number of host VMs",
                  args: { name: "max_hosts" },
                },
                {
                  name: "--idle-timeout",
                  description:
                    "Shut a host down once it has had no sandboxes for this long (e.g. '10m')",
                  args: { name: "idle_timeout" },
                },
                jobNamespace,
                token,
                ...formatting,
              ],
            },
            {
              name: ["ls", "list"],
              description:
                "List running sandbox pools (grouped from their host VMs)",
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: ["delete", "rm"],
              description:
                "Terminate every host VM of a pool (and therefore all its sandboxes)",
              args: { name: "pool_id", description: "Pool id to delete" },
              options: [yes, jobNamespace, token, ...formatting],
            },
          ],
        },
        {
          name: "process",
          description:
            "List and stop background processes running in a sandbox",
          subcommands: [
            {
              name: ["ls", "list"],
              description:
                "List the background processes running in a sandbox (started with `hf sandbox spawn`)",
              args: sandboxIdArg,
              options: [jobNamespace, token, ...formatting],
            },
            {
              name: "kill",
              description: "Stop a background process running in a sandbox",
              args: [
                sandboxIdArg,
                {
                  name: "pid",
                  description: "The pid as printed by `hf sandbox process ls`",
                },
              ],
              options: [jobNamespace, token, ...formatting],
            },
          ],
        },
        {
          name: "create",
          description:
            "Create a sandbox: a dedicated VM by default, or a cheap shared one with `--pool`",
          args: {
            name: "image",
            description: "Docker image (needs /bin/sh)",
            isOptional: true,
          },
          options: [
            {
              name: "--pool",
              description:
                "Spawn a cheap shared sandbox in this pool (from `hf sandbox pool create`)",
              args: { name: "pool" },
            },
            jobFlavor,
            {
              name: "--idle-timeout",
              description:
                "Auto-terminate the sandbox after this much inactivity (e.g. '10m')",
              args: { name: "idle_timeout" },
            },
            env,
            secrets,
            label,
            envFile,
            secretsFile,
            volume,
            jobNamespace,
            {
              name: "--forward-hf-token",
              description: "Inject your HF token as HF_TOKEN in the sandbox",
            },
            {
              name: "--network",
              description:
                "Restrict outbound access: 'none' (no network), or a comma-separated allowlist of IP ranges, IPs and hostnames with optional ports (e.g. '10.0.0.0/8,203.0.113.10:443,huggingface.co')",
              args: { name: "network" },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "exec",
          description: "Run a command in a sandbox, streaming output",
          args: [sandboxIdArg, commandArg],
          options: [
            workdir,
            env,
            envFile,
            {
              name: "--timeout",
              description: "Kill the command after this many seconds",
              args: { name: "exec_timeout" },
            },
            jobNamespace,
            token,
          ],
        },
        {
          name: "spawn",
          description:
            "Start a long-running command in the background and return its pid (don't wait)",
          args: [
            sandboxIdArg,
            {
              name: "command",
              description: "The command to run in the background",
              isVariadic: true,
            },
          ],
          options: [workdir, env, envFile, jobNamespace, token],
        },
        {
          name: "cp",
          description:
            "Copy a file between the local machine and a sandbox (docker-style)",
          args: [
            {
              name: "src",
              description: "Source: a local path or <sandbox_id>:<path>",
              template: "filepaths",
            },
            {
              name: "dst",
              description: "Destination: a local path or <sandbox_id>:<path>",
              template: "filepaths",
            },
          ],
          options: [jobNamespace, token, ...formatting],
        },
        {
          name: "kill",
          description:
            "Terminate a sandbox, a whole shared host, or everything (--all)",
          args: {
            name: "sandbox_id",
            description: "The sandbox or host id to terminate",
            isOptional: true,
          },
          options: [
            {
              name: "--all",
              description: "Terminate every sandbox and host in the namespace",
            },
            yes,
            jobNamespace,
            token,
            ...formatting,
          ],
        },
      ],
    },
    {
      name: "skills",
      description: "Manage skills for AI assistants",
      subcommands: [
        {
          name: "preview",
          description: "Print the generated `hf-cli` SKILL.md to stdout",
          options: formatting,
        },
        {
          name: ["list", "ls"],
          description:
            "List available skills from the Hugging Face marketplace",
          options: [token, ...formatting],
        },
        {
          name: "add",
          description: "Install a Hugging Face skill for an AI assistant",
          args: {
            name: "name",
            description: "Marketplace skill name",
            isOptional: true,
          },
          options: [
            {
              name: ["-g", "--global"],
              description:
                "Install globally (user-level) instead of in the current project directory",
            },
            {
              name: "--dest",
              description:
                "Install into a custom destination (path to skills directory)",
              args: { name: "dest", template: "folders" },
            },
            {
              name: "--force",
              description: "Overwrite existing skills in the destination",
            },
            ...formatting,
          ],
        },
        {
          name: "update",
          description: "Update installed Hugging Face marketplace skills",
          args: {
            name: "name",
            description: "Optional installed skill name to update",
            isOptional: true,
          },
          options: [
            {
              name: ["-g", "--global"],
              description:
                "Use global skills directories instead of the current project",
            },
            {
              name: "--dest",
              description: "Update skills in a custom skills directory",
              args: { name: "dest", template: "folders" },
            },
            ...formatting,
          ],
        },
      ],
    },
    {
      name: "spaces",
      description: "Interact with spaces on the Hub",
      subcommands: [
        {
          name: "volumes",
          description: "Manage volumes for a Space on the Hub",
          subcommands: [
            {
              name: ["list", "ls"],
              description: "List volumes mounted in a Space",
              args: spaceIdArg,
              options: [token, ...formatting],
            },
            {
              name: "set",
              description: "Set (replace) volumes for a Space",
              args: spaceIdArg,
              options: [volume, token, ...formatting],
            },
            {
              name: "delete",
              description: "Remove all volumes from a Space",
              args: spaceIdArg,
              options: [yes, token, ...formatting],
            },
          ],
        },
        {
          name: "secrets",
          description: "Manage secrets for a Space on the Hub",
          subcommands: [
            {
              name: ["list", "ls"],
              description: "List secrets for a Space",
              args: spaceIdArg,
              options: [token, ...formatting],
            },
            {
              name: "add",
              description: "Add or update secrets for a Space",
              args: spaceIdArg,
              options: [secrets, secretsFile, token, ...formatting],
            },
            {
              name: "delete",
              description: "Remove a secret from a Space",
              args: [
                spaceIdArg,
                { name: "key", description: "Name of the secret to remove" },
              ],
              options: [yes, token, ...formatting],
            },
          ],
        },
        {
          name: "variables",
          description: "Manage environment variables for a Space on the Hub",
          subcommands: [
            {
              name: ["list", "ls"],
              description: "List environment variables for a Space",
              args: spaceIdArg,
              options: [token, ...formatting],
            },
            {
              name: "add",
              description: "Add or update environment variables for a Space",
              args: spaceIdArg,
              options: [env, envFile, token, ...formatting],
            },
            {
              name: "delete",
              description: "Remove an environment variable from a Space",
              args: [
                spaceIdArg,
                { name: "key", description: "Name of the variable to remove" },
              ],
              options: [yes, token, ...formatting],
            },
          ],
        },
        {
          name: "zero-gpu",
          description: "Manage your ZeroGPU usage on the Hub",
          subcommands: [
            {
              name: "quota",
              description:
                "Show your ZeroGPU quota (remaining GPU time and reset date)",
              options: [token, ...formatting],
            },
          ],
        },
        {
          name: ["list", "ls"],
          description: "List spaces on the Hub, or files in a space repo",
          args: {
            name: "repo_id",
            description:
              "Space ID (e.g. `username/repo-name`) to list files from",
            isOptional: true,
          },
          options: [
            search,
            author,
            filter,
            {
              name: "--sort",
              description: "Sort results",
              args: {
                name: "sort",
                suggestions: [
                  "created_at",
                  "last_modified",
                  "likes",
                  "trending_score",
                ],
              },
            },
            limit,
            expand,
            humanReadable,
            tree,
            recursive,
            revision,
            token,
            ...formatting,
          ],
        },
        {
          name: "info",
          description: "Get info about a space on the Hub",
          args: spaceIdArg,
          options: [revision, expand, token, ...formatting],
        },
        {
          name: "card",
          description: "Get the Space card (README) for a Space on the Hub",
          args: spaceIdArg,
          options: [metadata, text, token, ...formatting],
        },
        {
          name: "templates",
          description: "List the available Space templates",
          options: [token, ...formatting],
        },
        {
          name: "search",
          description: "Search spaces on the Hub using semantic search",
          args: { name: "query", description: "Search query" },
          options: [
            filter,
            {
              name: "--sdk",
              description: "Filter by SDK (e.g. gradio, docker, static)",
              isRepeatable: true,
              args: { name: "sdk" },
            },
            {
              name: "--include-non-running",
              description: "Include non-running spaces in results",
            },
            {
              name: "--no-include-non-running",
              description: "Disable --include-non-running",
            },
            {
              name: "--description",
              description: "Show AI-generated descriptions",
            },
            { name: "--no-description", description: "Disable --description" },
            limit,
            token,
            ...formatting,
          ],
        },
        {
          name: "wait",
          description: "Wait for a Space to finish building/starting",
          args: spaceIdArg,
          options: [waitTimeout, token, ...formatting],
        },
        {
          name: "dev-mode",
          description: "Enable or disable dev mode on a Space",
          args: spaceIdArg,
          options: [
            { name: "--stop", description: "Stop dev mode" },
            { name: "--no-stop", description: "Disable --stop" },
            token,
            ...formatting,
          ],
        },
        {
          name: "ssh",
          description: "SSH into a Space's Dev Mode container",
          args: spaceIdArg,
          options: [
            identityFile,
            sshDryRun,
            {
              name: "--auto",
              description:
                "Enable Dev Mode without prompting if not already enabled",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "pause",
          description: "Pause a Space",
          args: spaceIdArg,
          options: [token, ...formatting],
        },
        {
          name: "restart",
          description: "Restart a Space",
          args: spaceIdArg,
          options: [
            {
              name: "--factory-reboot",
              description:
                "Rebuild the Space from scratch without using the build cache",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "hardware",
          description: "List available hardware options for Spaces",
          options: [token, ...formatting],
        },
        {
          name: "settings",
          description: "Update the settings of a Space",
          args: spaceIdArg,
          options: [
            {
              name: "--sleep-time",
              description:
                "Idle time in seconds after which the Space goes to sleep",
              args: { name: "sleep_time" },
            },
            {
              name: "--hardware",
              description:
                "Space hardware flavor (e.g. 'cpu-basic', 't4-medium', 'l4x4')",
              args: { name: "hardware", suggestions: spaceFlavors },
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "logs",
          description: "Fetch the run or build logs of a Space",
          args: spaceIdArg,
          options: [
            {
              name: "--build",
              description:
                "Fetch the container build logs instead of the run logs",
            },
            {
              name: ["-f", "--follow"],
              description:
                "Follow log output (stream until the server closes the stream)",
            },
            tail,
            token,
            ...formatting,
          ],
        },
        {
          name: "hot-reload",
          description:
            "Hot-reload any Python file of a Space without a full rebuild + restart",
          args: [
            spaceIdArg,
            {
              name: "filename",
              description: "Path to the Python file in the Space repository",
              isOptional: true,
            },
          ],
          options: [
            {
              name: ["-f", "--local-file"],
              description: "Path of local file",
              args: { name: "local_file", template: "filepaths" },
            },
            {
              name: "--skip-checks",
              description: "Skip hot-reload compatibility checks",
            },
            { name: "--no-skip-checks", description: "Disable --skip-checks" },
            {
              name: "--skip-summary",
              description: "Skip summary display after hot-reload is triggered",
            },
            {
              name: "--no-skip-summary",
              description: "Disable --skip-summary",
            },
            token,
            ...formatting,
          ],
        },
      ],
    },
    {
      name: "webhooks",
      description: "Manage webhooks on the Hub",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "List all webhooks for the current user",
          options: [token, ...formatting],
        },
        {
          name: "info",
          description: "Show full details for a single webhook",
          args: { name: "webhook_id", description: "The ID of the webhook" },
          options: [token, ...formatting],
        },
        {
          name: "create",
          description: "Create a new webhook",
          options: [
            {
              name: "--watch",
              description:
                "Item to watch, in 'type:name' format (e.g. 'model:bert-base-uncased')",
              isRepeatable: true,
              isRequired: true,
              args: { name: "watch" },
            },
            {
              name: "--url",
              description: "URL to send webhook payloads to",
              exclusiveOn: ["--job-id"],
              args: { name: "url" },
            },
            {
              name: "--job-id",
              description:
                "ID of a Job to trigger (from job.id) instead of pinging a URL",
              exclusiveOn: ["--url"],
              args: { name: "job_id" },
            },
            {
              name: "--domain",
              description: "Domain to watch: 'repo' or 'discussion'",
              isRepeatable: true,
              args: { name: "domain", suggestions: ["repo", "discussion"] },
            },
            {
              name: "--secret",
              description: "Optional secret used to sign webhook payloads",
              args: { name: "secret" },
            },
            secrets,
            secretsFile,
            token,
            ...formatting,
          ],
        },
        {
          name: "update",
          description: "Update an existing webhook",
          args: {
            name: "webhook_id",
            description: "The ID of the webhook to update",
          },
          options: [
            {
              name: "--watch",
              description:
                "Complete list of items to watch, in type:name format",
              isRepeatable: true,
              isRequired: true,
              args: { name: "watch" },
            },
            {
              name: "--domain",
              description:
                "Complete list of domains to watch: repo or discussion",
              isRepeatable: true,
              isRequired: true,
              args: { name: "domain", suggestions: ["repo", "discussion"] },
            },
            {
              name: "--url",
              description: "New URL to send webhook payloads to",
              args: { name: "url" },
            },
            {
              name: "--job-id",
              description:
                "ID of the source Job to trigger (can be the current one)",
              args: { name: "job_id" },
            },
            {
              name: "--secret",
              description: "New secret used to sign webhook payloads",
              args: { name: "secret" },
            },
            secrets,
            secretsFile,
            token,
            ...formatting,
          ],
        },
        {
          name: "enable",
          description: "Enable a disabled webhook",
          args: {
            name: "webhook_id",
            description: "The ID of the webhook to enable",
          },
          options: [token, ...formatting],
        },
        {
          name: "disable",
          description: "Disable an active webhook",
          args: {
            name: "webhook_id",
            description: "The ID of the webhook to disable",
          },
          options: [token, ...formatting],
        },
        {
          name: "delete",
          description: "Delete a webhook permanently",
          args: {
            name: "webhook_id",
            description: "The ID of the webhook to delete",
          },
          options: [yes, token, ...formatting],
        },
      ],
    },
    {
      name: "endpoints",
      description: "Manage Hugging Face Inference Endpoints",
      subcommands: [
        {
          name: ["list", "ls"],
          description: "Lists all Inference Endpoints for the given namespace",
          options: [endpointNamespace, token, ...formatting],
        },
        {
          name: "hardware",
          description:
            "List the hardware available to deploy an Inference Endpoint on",
          options: [
            endpointNamespace,
            {
              name: "--region",
              description: "Only show hardware offered in this region",
              args: { name: "region", suggestions: endpointRegions },
            },
            {
              name: "--accelerator",
              description:
                "Only show hardware with this accelerator (e.g. 'cpu', 'gpu', 'neuron')",
              args: { name: "accelerator" },
            },
            {
              name: "--instance-type",
              description:
                "Only show hardware of this instance type (e.g. 'nvidia-l4')",
              args: { name: "instance_type" },
            },
            {
              name: ["-a", "--all"],
              description:
                "Also show hardware that cannot be deployed on right now (unavailable, deprecated or out of quota)",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "deploy",
          description: "Deploy an Inference Endpoint from a Hub repository",
          args: endpointNameArg,
          options: [
            {
              name: "--repo",
              description:
                "The name of the model repository associated with the Inference Endpoint (e.g. 'openai/gpt-oss-120b')",
              isRequired: true,
              args: { name: "repo" },
            },
            {
              name: "--framework",
              description:
                "The machine learning framework used for the model (e.g. 'vllm')",
              isRequired: true,
              args: { name: "framework" },
            },
            {
              name: "--accelerator",
              description:
                "The hardware accelerator to be used for inference (e.g. 'cpu')",
              isRequired: true,
              args: { name: "accelerator" },
            },
            {
              name: "--instance-size",
              description:
                "The size or type of the instance to be used for hosting the model (e.g. 'x4')",
              isRequired: true,
              args: { name: "instance_size" },
            },
            {
              name: "--instance-type",
              description:
                "The cloud instance type where the Inference Endpoint will be deployed (e.g. 'intel-icl')",
              isRequired: true,
              args: { name: "instance_type" },
            },
            {
              name: "--region",
              description:
                "Region to deploy in; the platform picks a cloud provider and cloud region there (with the deprecated --vendor, a cloud region such as 'us-east-1')",
              args: { name: "region", suggestions: endpointRegions },
            },
            {
              name: "--vendor",
              description:
                "Deprecated, set --region alone. Pins the Inference Endpoint to this cloud provider (e.g. 'aws'), in the cloud region given by --region",
              deprecated: true,
              dependsOn: ["--region"],
              args: { name: "vendor" },
            },
            endpointNamespace,
            task,
            token,
            minReplica,
            maxReplica,
            scaleToZeroTimeout,
            scalingMetric,
            scalingThreshold,
            revision,
            customImage,
            engine,
            healthRoute,
            port,
            {
              name: "--container-registry-username",
              description:
                "Username used to authenticate with the registry hosting --custom-image",
              dependsOn: ["--custom-image"],
              args: { name: "container_registry_username" },
            },
            {
              name: "--container-registry-password",
              description:
                "Optional password used to authenticate with the registry hosting --custom-image",
              dependsOn: ["--custom-image"],
              args: { name: "container_registry_password" },
            },
            tensorParallelSize,
            dataParallelSize,
            containerCommand,
            {
              name: "--container-args",
              description:
                'Arguments appended to the container entrypoint, as a quoted string split into tokens (e.g. "--tp 8 --reasoning-parser qwen3")',
              args: { name: "container_args" },
            },
            env,
            envFile,
            secrets,
            secretsFile,
            {
              name: "--type",
              description: "Endpoint access type",
              args: {
                name: "endpoint_type",
                suggestions: ["public", "authenticated", "private"],
              },
            },
            ...formatting,
          ],
        },
        {
          ...catalogList,
          name: "list-catalog",
          hidden: true,
          description: "Deprecated alias of `hf endpoints catalog list`",
          deprecated: true,
        },
        {
          name: "catalog",
          description: "Interact with the Inference Endpoints catalog",
          subcommands: [
            {
              name: "deploy",
              description:
                "Deploy an Inference Endpoint from the Model Catalog",
              options: [
                {
                  name: "--repo",
                  description:
                    "The name of the model repository associated with the Inference Endpoint (e.g. 'openai/gpt-oss-120b')",
                  exclusiveOn: ["--recipe"],
                  args: { name: "repo" },
                },
                {
                  name: "--recipe",
                  description:
                    "The id of the catalog recipe to deploy, as listed by 'hf endpoints catalog ls'",
                  exclusiveOn: ["--repo"],
                  args: { name: "recipe" },
                },
                {
                  name: "--name",
                  description: "Endpoint name",
                  args: { name: "name" },
                },
                {
                  name: "--accelerator",
                  description:
                    "The hardware accelerator to be used for inference",
                  dependsOn: ["--repo"],
                  args: {
                    name: "accelerator",
                    suggestions: ["cpu", "gpu", "neuron"],
                  },
                },
                {
                  name: "--gguf-file",
                  description:
                    "The GGUF file to deploy, for models that have one recipe per quant",
                  dependsOn: ["--repo"],
                  args: { name: "gguf_file" },
                },
                endpointNamespace,
                token,
                ...formatting,
              ],
            },
            catalogList,
          ],
        },
        {
          name: "describe",
          description: "Get information about an existing endpoint",
          args: endpointNameArg,
          options: [endpointNamespace, token, ...formatting],
        },
        {
          name: "update",
          description: "Update an existing endpoint",
          args: endpointNameArg,
          options: [
            endpointNamespace,
            {
              name: "--repo",
              description:
                "The name of the model repository associated with the Inference Endpoint (e.g. 'openai/gpt-oss-120b')",
              args: { name: "repo" },
            },
            {
              name: "--accelerator",
              description:
                "The hardware accelerator to be used for inference (e.g. 'cpu')",
              args: { name: "accelerator" },
            },
            {
              name: "--instance-size",
              description:
                "The size or type of the instance to be used for hosting the model (e.g. 'x4')",
              args: { name: "instance_size" },
            },
            {
              name: "--instance-type",
              description:
                "The cloud instance type where the Inference Endpoint will be deployed (e.g. 'intel-icl')",
              args: { name: "instance_type" },
            },
            {
              name: "--region",
              description:
                "Region to move the Inference Endpoint to; the platform picks a cloud provider and cloud region there",
              args: { name: "region", suggestions: endpointRegions },
            },
            {
              name: "--framework",
              description:
                "The machine learning framework used for the model (e.g. 'custom')",
              args: { name: "framework" },
            },
            {
              name: "--revision",
              description:
                "The specific model revision to deploy on the Inference Endpoint (e.g. '6c0e6080953db56375760c0471a8c5f2929baf11')",
              args: { name: "revision" },
            },
            task,
            customImage,
            engine,
            healthRoute,
            port,
            tensorParallelSize,
            dataParallelSize,
            containerCommand,
            {
              name: "--container-args",
              description:
                'Arguments appended to the container entrypoint, as a quoted string split into tokens (e.g. "--enable-auto-tool-choice --tool-call-parser lfm2")',
              args: { name: "container_args" },
            },
            minReplica,
            maxReplica,
            scaleToZeroTimeout,
            scalingMetric,
            scalingThreshold,
            token,
            ...formatting,
          ],
        },
        {
          name: "delete",
          description: "Delete an Inference Endpoint permanently",
          args: endpointNameArg,
          options: [
            endpointNamespace,
            { name: "--yes", description: "Skip confirmation prompts" },
            token,
            ...formatting,
          ],
        },
        {
          name: "pause",
          description: "Pause an Inference Endpoint",
          args: endpointNameArg,
          options: [endpointNamespace, token, ...formatting],
        },
        {
          name: "resume",
          description: "Resume an Inference Endpoint",
          args: endpointNameArg,
          options: [
            endpointNamespace,
            {
              name: "--fail-if-already-running",
              description:
                "If `True`, the method will raise an error if the Inference Endpoint is already running",
            },
            token,
            ...formatting,
          ],
        },
        {
          name: "scale-to-zero",
          description: "Scale an Inference Endpoint to zero",
          args: endpointNameArg,
          options: [endpointNamespace, token, ...formatting],
        },
      ],
    },
    {
      name: ["extensions", "ext"],
      description: "Manage hf CLI extensions",
      subcommands: [
        {
          name: "install",
          description: "Install an extension from a public GitHub repository",
          args: {
            name: "repo_id",
            description:
              "GitHub extension repository in `[OWNER/]hf-<name>` format",
          },
          options: [
            { name: "--force", description: "Overwrite if already installed" },
            ...formatting,
          ],
        },
        {
          name: "update",
          description: "Update installed extension(s) to their latest version",
          args: {
            name: "name",
            description:
              "Extension to update (with or without `hf-` prefix, optionally as `OWNER/hf-<name>`)",
            isOptional: true,
          },
          options: formatting,
        },
        {
          name: "exec",
          description: "Execute an installed extension",
          args: [
            {
              name: "name",
              description: "Extension name (with or without `hf-` prefix)",
            },
            {
              name: "args",
              description: "Arguments passed to the extension",
              isVariadic: true,
              isOptional: true,
            },
          ],
        },
        {
          name: ["list", "ls"],
          description: "List installed extension commands",
          options: formatting,
        },
        {
          name: "search",
          description:
            "Search extensions available on GitHub (tagged with 'hf-extension' topic)",
          options: formatting,
        },
        {
          name: ["remove", "rm"],
          description: "Remove an installed extension",
          args: {
            name: "name",
            description:
              "Extension name to remove (with or without `hf-` prefix)",
          },
          options: formatting,
        },
      ],
    },
  ],
  options: [
    help,
    {
      name: ["-v", "--version"],
      description: "Show the version and exit",
      hidden: true,
    },
    {
      name: "--skills",
      description:
        "Print the `hf-cli` SKILL.md to stdout (alias for `hf skills preview`)",
    },
    {
      name: "--install-completion",
      description: "Install completion for the current shell",
    },
    {
      name: "--show-completion",
      description:
        "Show completion for the current shell, to copy it or customize the installation",
    },
  ],
};

export default completionSpec;
