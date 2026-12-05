// Tangram v0.0.0 (GitHub release v0.0.0 marked Latest, tag at commit 0456f1c of 2026-12-01, 2026-12-04). Source: the clap derive
// tree of packages/cli at that tag (main.rs and every tangram_cli_* crate it pulls in), read from the Rust sources with a script
// because no release binary could be downloaded here; enum values come from clap ValueEnum and FromStr impls in tangram_client.
// tangramdotdev/tangram is now a build system and package manager; the legacy Tangram ML CLI (app, migrate, predict, train; last
// crate release 0.7.0 in 2021) no longer exists upstream, so those commands are gone. The release also installs a `tg` symlink to
// this binary, which has no spec of its own here. Hidden internal commands (builtin, checkpoint, clock, id, tree, sandbox
// configure/init/run/serve/unshare, shell directory update) are listed as hidden without their flags.

// tangram_cli_checkin::CheckoutPointers
const checkinCheckoutPointers: Fig.Option[] = [
  {
    name: "--checkout-pointers",
    description: "Whether to create checkout pointers",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-checkout-pointers",
    description: "Negate --checkout-pointers",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_checkin::Options
const checkinOptions: Fig.Option[] = [
  ...checkinCheckoutPointers,
  {
    name: "--destructive",
    description:
      "Check in the artifact more quickly by allowing it to be destroyed",
  },
  {
    name: "--deterministic",
    description: "Check in the artifact deterministically",
  },
  {
    name: "--ignore",
    description: "Whether to use ignore files",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-ignore",
    description: "Negate --ignore",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--lock",
    description:
      "Whether to write the lock. Use --lock=auto to reuse an existing lock kind or prefer a lockattr for files. Use --lock=file to write a lockfile, and --lock=attr to write a lockattr. auto is the default if not specified",
    args: {
      name: "lock",
      isOptional: true,
      suggestions: ["auto", "attr", "file"],
    },
    requiresSeparator: true,
  },
  { name: "--no-lock", description: "Disable writing the lock" },
  {
    name: "--locked",
    description: "If this flag is set, the lock will not be updated",
  },
  {
    name: "--root",
    description: "Treat the provided path as the root path",
  },
  {
    name: "--solve",
    description: "Whether to solve dependencies",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-solve",
    description: "Negate --solve",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--source-dependencies",
    description: "Whether to use source dependencies",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-source-dependencies",
    description: "Negate --source-dependencies",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-tag-time-to-live",
    description: "Negate --tag-time-to-live",
  },
  { name: "--tag-time-to-live", args: { name: "duration" } },
  {
    name: "--unsolved-dependencies",
    description: "Whether to allow unsolved dependencies",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-unsolved-dependencies",
    description: "Negate --unsolved-dependencies",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-watch",
    description: "Negate --watch",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--watch",
    description:
      "Whether to watch the source. Defaults to true for non-destructive checkins",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_list::Entries
const listEntries: Fig.Option[] = [
  {
    name: "--groups",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  { name: "--no-groups", description: "Negate --groups" },
  {
    name: "--organizations",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  { name: "--no-organizations", description: "Negate --organizations" },
  {
    name: "--secrets",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  { name: "--no-secrets", description: "Negate --secrets" },
  {
    name: "--tags",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  { name: "--no-tags", description: "Negate --tags" },
  {
    name: "--users",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  { name: "--no-users", description: "Negate --users" },
];

// tangram_cli_list::TimeToLive
const listTimeToLive: Fig.Option[] = [
  { name: "--no-time-to-live", description: "Negate --time-to-live" },
  { name: "--time-to-live", args: { name: "duration" } },
];

// tangram_cli_core::location::Args
const locationArgs: Fig.Option[] = [
  {
    name: "--local",
    description: "Use the local server",
    exclusiveOn: ["--location"],
  },
  { name: "--location", args: { name: "location" } },
  {
    name: ["-r", "--remotes", "--remote"],
    description:
      "Use the specified remotes. Pass --remote for the default remote or --remote=<name>[,<name>...] for specific remotes. Can be specified multiple times or comma-separated",
    args: { name: "remotes", isOptional: true },
    requiresSeparator: true,
    isRepeatable: true,
    exclusiveOn: ["--location"],
  },
];

// tangram_cli_core::node::Ancestors
const nodeAncestors: Fig.Option[] = [
  {
    name: ["-p", "--create-ancestors", "--create-parents"],
    description: "Create missing ancestors after pulling",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: ["--no-create-ancestors", "--no-create-parents"],
    description: "Do not create missing ancestors",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: ["--no-pull-ancestors", "--no-pull-parents"],
    description: "Do not pull ancestors",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: ["--pull-ancestors", "--pull-parents"],
    description:
      "Pull ancestors using the specified policy: always, missing, or never",
    args: {
      name: "policy",
      isOptional: true,
      suggestions: ["always", "missing", "never"],
    },
    requiresSeparator: true,
  },
];

// tangram_cli_core::node::Options
const nodeOptions: Fig.Option[] = [
  {
    name: "--ancestors",
    description:
      "Transfer ancestors using the specified policy: always, missing, or never",
    args: {
      name: "policy",
      isOptional: true,
      suggestions: ["always", "missing", "never"],
    },
    requiresSeparator: true,
  },
  {
    name: "--no-ancestors",
    description: "Do not transfer ancestors",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_core::print::Options
const printOptions: Fig.Option[] = [
  { name: "--blobs", description: "Whether to print blobs in the value" },
  {
    name: "--depth",
    description: "The depth with which to print the value",
    args: { name: "depth" },
  },
  { name: "--pretty", description: "Whether to pretty print the value" },
  {
    name: "--no-tokens",
    description: "Do not print the tokens of the value's referents",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--tokens",
    description: "Print the tokens of the value's referents",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_sandbox::Owner
const sandboxOwner: Fig.Option[] = [
  {
    name: "--owner",
    args: { name: "owner" },
    exclusiveOn: ["--user", "--group", "--organization"],
  },
  {
    name: "--user",
    args: { name: "user" },
    exclusiveOn: ["--owner", "--group", "--organization"],
  },
  {
    name: "--group",
    args: { name: "group" },
    exclusiveOn: ["--owner", "--user", "--organization"],
  },
  {
    name: "--organization",
    args: { name: "organization" },
    exclusiveOn: ["--owner", "--user", "--group"],
  },
];

// tangram_cli_sandbox::Options
const sandboxOptions: Fig.Option[] = [
  { name: "--cpu", args: { name: "cpu" } },
  { name: "--cpu-min", args: { name: "cpu" } },
  { name: "--hostname", args: { name: "hostname" } },
  { name: "--memory", args: { name: "bytes" } },
  { name: "--memory-min", args: { name: "bytes" } },
  {
    name: ["-m", "--mount"],
    args: { name: "mount" },
    isRepeatable: true,
  },
  {
    name: "--network",
    description: "Enable networking",
    args: { name: "network", isOptional: true },
    requiresSeparator: true,
  },
  { name: "--no-network", description: "Negate --network" },
  ...sandboxOwner,
  { name: ["-p", "--port"], args: { name: "port" }, isRepeatable: true },
  { name: "--storage", args: { name: "bytes" } },
  { name: "--storage-min", args: { name: "bytes" } },
];

// tangram_cli_process::spawn::Options
const processSpawnOptions: Fig.Option[] = [
  {
    name: ["-a", "--arg-string"],
    description: "Set arguments as strings",
    args: { name: "string" },
    isRepeatable: true,
  },
  {
    name: ["-A", "--arg-value"],
    description: "Set arguments as values",
    args: { name: "value" },
    isRepeatable: true,
  },
  {
    name: ["-b", "--build"],
    description:
      "If this flag is set, then build the specified target and run its output",
  },
  { name: "--wait", description: "Wait for the process to start" },
  {
    name: "--cached",
    description:
      "Set this flag to true to require a cached process. Set this flag to false to require a new process to be created. Omit this flag to use a cached process if possible, and create a new process if not",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  ...checkinOptions,
  {
    name: "--checksum",
    description: "The output's expected checksum",
    args: { name: "checksum" },
  },
  {
    name: ["-C", "--cwd"],
    description: "Set the working directory for the process",
    args: { name: "path", template: "filepaths" },
  },
  { name: "--debug-addr", args: { name: "addr" } },
  { name: "--debug" },
  {
    name: "--inspect",
    args: { name: "addr", isOptional: true },
    requiresSeparator: true,
  },
  {
    name: "--inspect-brk",
    args: { name: "addr", isOptional: true },
    requiresSeparator: true,
  },
  {
    name: "--inspect-wait",
    args: { name: "addr", isOptional: true },
    requiresSeparator: true,
  },
  {
    name: "--debug-mode",
    args: { name: "mode", suggestions: ["normal", "break", "wait"] },
  },
  {
    name: ["-e", "--env-string"],
    description: "Set environment variables as strings",
    args: { name: "env" },
    isRepeatable: true,
  },
  {
    name: ["-E", "--env-value"],
    description: "Set environment variables as values",
    args: { name: "env" },
    isRepeatable: true,
  },
  {
    name: ["-x", "--executable"],
    description: "The executable to run",
    args: { name: "executable" },
  },
  { name: "--host", description: "Set the host", args: { name: "host" } },
  ...locationArgs,
  {
    name: "--public",
    description:
      "Grant temporary public read access to the process so that its result is reusable by anyone",
  },
  { name: "--retry", description: "Whether to retry failed processes" },
  ...sandboxOptions,
  {
    name: "--no-sandbox",
    description: "Negate --sandbox",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--no-time-to-live",
    description: "Keep the sandbox until it is destroyed",
  },
  {
    name: "--time-to-live",
    description:
      "The time that the sandbox may go unused before it is destroyed",
    args: { name: "duration" },
  },
  {
    name: "--no-time-to-stop",
    description: "Keep the sandbox running until it is stopped",
  },
  {
    name: "--time-to-stop",
    description:
      "The time that the sandbox may run without processes before it is stopped",
    args: { name: "duration" },
  },
  {
    name: "--sandbox",
    description:
      "Whether to sandbox the process, or an existing sandbox to use",
    args: { name: "sandbox", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--stderr",
    description: "Set the stderr mode",
    args: {
      name: "stdio",
      suggestions: ["inherit", "log", "null", "pipe", "tty"],
    },
  },
  {
    name: "--stdin",
    description: "Set the stdin mode",
    args: {
      name: "stdio",
      suggestions: ["inherit", "log", "null", "pipe", "tty"],
    },
  },
  {
    name: "--stdout",
    description: "Set the stdout mode",
    args: {
      name: "stdio",
      suggestions: ["inherit", "log", "null", "pipe", "tty"],
    },
  },
  {
    name: ["--create-tag-ancestors", "--create-tag-parents"],
    description: "Create the tag's missing ancestors after pulling",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
    dependsOn: ["--tag"],
  },
  {
    name: "--force-tag",
    description:
      "Replace a conflicting named node and its descendants when setting the tag",
    dependsOn: ["--tag"],
  },
  {
    name: ["--no-create-tag-ancestors", "--no-create-tag-parents"],
    description: "Do not create the tag's missing ancestors",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
    dependsOn: ["--tag"],
  },
  {
    name: ["--no-pull-tag-ancestors", "--no-pull-tag-parents"],
    description: "Do not pull the tag's ancestors",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
    dependsOn: ["--tag"],
  },
  {
    name: ["--pull-tag-ancestors", "--pull-tag-parents"],
    description:
      "Pull the tag's ancestors using the specified policy: always, missing, or never",
    args: {
      name: "policy",
      isOptional: true,
      suggestions: ["always", "missing", "never"],
    },
    requiresSeparator: true,
    dependsOn: ["--tag"],
  },
  { name: "--tag", description: "Tag the result", args: { name: "tag" } },
  {
    name: "--tty",
    description:
      "Whether to allocate a tty for the process. Optionally set the size as rows,cols",
    args: {
      name: "rows,cols",
      isOptional: true,
      suggestions: ["true", "false"],
    },
    requiresSeparator: true,
  },
  {
    name: "--no-tty",
    description: "Negate --tty",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_process::run::Options
const processRunOptions: Fig.Option[] = [
  {
    name: ["-c", "--checkout"],
    description: "Whether to check out the output",
    args: { name: "path", isOptional: true, template: "filepaths" },
    requiresSeparator: true,
  },
  {
    name: "--checkout-force",
    description:
      "Whether to overwrite an existing file system object at the path",
    dependsOn: ["--checkout"],
  },
  {
    name: ["-d", "--detach"],
    description:
      "If this flag is set, then exit immediately instead of waiting for the process to finish",
  },
  {
    name: "--echo",
    description:
      "Echo the process's logged stdout and stderr to stdout and stderr while waiting for the process to finish",
    exclusiveOn: ["--detach"],
  },
  ...printOptions,
  ...processSpawnOptions,
  {
    name: ["-v", "--verbose"],
    description: "Print the full spawn output instead of just the process ID",
  },
  {
    name: "--view",
    description: "The view to display if the process's stdio is not attached",
    args: { name: "view", suggestions: ["none", "inline", "fullscreen"] },
  },
];

// tangram_cli_process::stdio::read::Timeout
const processStdioReadTimeout: Fig.Option[] = [
  { name: "--timeout", args: { name: "duration" } },
  { name: "--no-timeout", description: "Negate --timeout" },
];

// tangram_cli_push::Eager
const pushEager: Fig.Option[] = [
  {
    name: "--eager",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--lazy",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_push::ProcessErrorObjects
const pushProcessErrorObjects: Fig.Option[] = [
  {
    name: "--no-process-error-objects",
    description: "Negate --process-error-objects",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--process-error-objects",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_push::ProcessOutputObjects
const pushProcessOutputObjects: Fig.Option[] = [
  {
    name: "--no-process-output-objects",
    description: "Negate --process-output-objects",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--process-output-objects",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_push::TagTargets
const pushTagTargets: Fig.Option[] = [
  {
    name: "--no-tag-targets",
    description: "Negate --tag-targets",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
  {
    name: "--tag-targets",
    args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
    requiresSeparator: true,
  },
];

// tangram_cli_reference::TimeToLive
const referenceTimeToLive: Fig.Option[] = [
  { name: "--no-time-to-live", description: "Negate --time-to-live" },
  { name: "--time-to-live", args: { name: "duration" } },
];

// tangram_cli_core::RemoteOptions
const remoteOptions: Fig.Option[] = [
  {
    name: "--no-remotes",
    description: "Override the remotes key in the config",
    exclusiveOn: ["--remotes", "--trusted-remotes"],
  },
  {
    name: "--trusted-remotes",
    description: "Mark remotes as trusted",
    args: { name: "remotes" },
    isRepeatable: true,
    exclusiveOn: ["--no-remotes"],
  },
  {
    name: ["-r", "--remotes"],
    description: "Override the remotes key in the config",
    args: { name: "remotes" },
    isRepeatable: true,
    exclusiveOn: ["--no-remotes"],
  },
];

// tangram_cli_usage::PeriodArgs
const usagePeriodArgs: Fig.Option[] = [
  {
    name: "--day",
    description: "Get usage for a UTC day in YYYY-MM-DD format",
    args: { name: "day" },
    exclusiveOn: ["--hour", "--month", "--week"],
  },
  {
    name: "--hour",
    description:
      "Get usage for a UTC hour as an hour-aligned RFC 3339 timestamp",
    args: { name: "hour" },
    exclusiveOn: ["--day", "--month", "--week"],
  },
  {
    name: "--month",
    description: "Get usage for a UTC month in YYYY-MM format",
    args: { name: "month" },
    exclusiveOn: ["--day", "--hour", "--week"],
  },
  {
    name: "--week",
    description: "Get usage for an ISO week in YYYY-Www format",
    args: { name: "week" },
    exclusiveOn: ["--day", "--hour", "--month"],
  },
];

const completionSpec: Fig.Spec = {
  name: "tangram",
  description: "Tangram is a build system and package manager",
  subcommands: [
    {
      name: "archive",
      description: "Archive an artifact",
      options: [
        ...processRunOptions,
        {
          name: "--compression",
          args: {
            name: "compression",
            suggestions: ["bz2", "gz", "xz", "zst"],
          },
        },
        {
          name: "--format",
          args: { name: "format", suggestions: ["tar", "zip"] },
          isRequired: true,
        },
      ],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "authorization",
      description: "Work with authorization",
      subcommands: [
        {
          name: "token",
          description: "Work with authorization tokens",
          subcommands: [
            {
              name: "decode",
              description:
                "Decode an authorization token without verifying its signature",
              args: { name: "token" },
            },
            {
              name: "encode",
              description:
                "Encode an authorization token signed with an all-zero secret, which no server accepts, for tests of how clients handle tokens",
              options: [
                {
                  name: "--expires-at",
                  description:
                    "The Unix time in seconds at which the token expires",
                  args: { name: "expires-at" },
                  isRequired: true,
                },
                {
                  name: "--permission",
                  description: "A permission that the token grants",
                  args: { name: "permissions" },
                  isRepeatable: true,
                  isRequired: true,
                },
                {
                  name: "--resource",
                  description: "The resource that the token authorizes",
                  args: { name: "resource" },
                  isRequired: true,
                },
                {
                  name: "--secret-id",
                  description: "The ID of the secret that the token names",
                  args: { name: "secret-id" },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "availability",
      description: "Get a process's or object's availability",
      options: [...locationArgs, ...printOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: ["build", "b"],
      description: "Build a target and print its output",
      options: [...processRunOptions],
      args: [
        {
          name: "reference",
          isOptional: true,
          description: "The reference to the command, artifact, or process",
          template: "filepaths",
        },
        {
          name: "trailing",
          isVariadic: true,
          isOptional: true,
          description: "Set arguments",
        },
      ],
    },
    {
      name: "builtin",
      subcommands: [
        {
          name: "archive",
        },
        {
          name: "checksum",
        },
        {
          name: "compress",
        },
        {
          name: "config",
          description:
            "Run an export of a config module with the module's runtime",
        },
        {
          name: "decompress",
        },
        {
          name: "download",
        },
        {
          name: "extract",
        },
        {
          name: "javascript",
        },
        {
          name: "python",
        },
      ],
      hidden: true,
    },
    {
      name: "bundle",
      description: "Bundle an artifact",
      options: [...printOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "cancel",
      description: "Cancel a process",
      options: [...locationArgs],
      args: [{ name: "reference", template: "filepaths" }, { name: "lease" }],
    },
    {
      name: "check",
      description: "Check",
      options: [
        {
          name: "--locked",
          description: "If this flag is set, the lock will not be updated",
        },
      ],
      args: {
        name: "references",
        isVariadic: true,
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: ["checkin", "ci"],
      description: "Check in an artifact",
      options: [
        ...checkinOptions,
        ...printOptions,
        { name: "--public", description: "Grant public read access" },
        {
          name: ["-u", "--update"],
          args: { name: "updates" },
          isRepeatable: true,
        },
      ],
      args: {
        name: "path",
        isOptional: true,
        description: "The path to check in",
        template: "filepaths",
      },
    },
    {
      name: ["checkout", "co"],
      description: "Check out nodes",
      options: [
        {
          name: "--dependencies",
          description: "Whether to check out the artifact's dependencies",
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
          requiresSeparator: true,
        },
        {
          name: "--no-dependencies",
          description: "Negate --dependencies",
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
          requiresSeparator: true,
        },
        {
          name: ["-f", "--force"],
          description:
            "Whether to overwrite an existing filesystem object at the path",
          dependsOn: ["--path"],
        },
        {
          name: "--lock",
          description:
            "Whether to write the lock. Use --lock=auto to reuse an existing lock kind or prefer a lockattr for files. Use --lock=file to write a lockfile, and --lock=attr to write a lockattr. auto is the default if not specified",
          args: {
            name: "lock",
            isOptional: true,
            suggestions: ["auto", "attr", "file"],
          },
          requiresSeparator: true,
        },
        { name: "--no-lock", description: "Disable writing the lock" },
        {
          name: "--path",
          description: "The path to check out the artifact to",
          args: { name: "path", template: "filepaths" },
        },
        ...printOptions,
      ],
      args: {
        name: "references",
        isVariadic: true,
        description: "The nodes to check out",
        template: "filepaths",
      },
    },
    {
      name: "checkpoint",
      subcommands: [
        {
          name: "abort",
        },
        {
          name: "continue",
        },
        {
          name: "panic",
        },
        {
          name: "unwatch",
        },
        {
          name: "wait",
        },
        {
          name: "watch",
        },
      ],
      hidden: true,
    },
    {
      name: "checksum",
      description: "Compute a checksum",
      options: [
        {
          name: "--algorithm",
          description: "The checksum algorithm to use",
          args: {
            name: "algorithm",
            suggestions: ["blake3", "sha256", "sha512"],
          },
        },
        ...processRunOptions,
      ],
      args: {
        name: "reference",
        description: "The blob or file to checksum",
        template: "filepaths",
      },
    },
    {
      name: "clean",
      description: "Remove unused checkouts, objects, processes, and sandboxes",
      options: [{ name: ["-f", "--force"] }, ...printOptions],
    },
    {
      name: "clock",
      subcommands: [
        {
          name: "advance",
          description: "Advance the server's virtual clock",
        },
        {
          name: "get",
          description: "Get the time of the server's virtual clock",
        },
        {
          name: "set",
          description: "Set the time of the server's virtual clock",
        },
      ],
      hidden: true,
    },
    {
      name: "compress",
      description: "Compress a blob or a file",
      options: [
        ...processRunOptions,
        {
          name: ["-f", "--format"],
          args: { name: "format", suggestions: ["bz2", "gz", "xz", "zst"] },
          isRequired: true,
        },
      ],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "decompress",
      description: "Decompress a blob or a file",
      options: [...processRunOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: ["document", "doc"],
      description: "Document a package",
      options: [
        ...locationArgs,
        {
          name: "--locked",
          description: "If this flag is set, the lock will not be updated",
        },
        ...printOptions,
        {
          name: "--runtime",
          description: "Generate the documentation for the runtime",
        },
      ],
      args: { name: "reference", isOptional: true, template: "filepaths" },
    },
    {
      name: "download",
      description: "Download a blob or an artifact",
      options: [
        {
          name: "--checksum-algorithm",
          args: {
            name: "checksum-algorithm",
            suggestions: ["blake3", "sha256", "sha512"],
          },
        },
        ...processRunOptions,
        {
          name: "--mode",
          args: { name: "mode", suggestions: ["raw", "decompress", "extract"] },
        },
      ],
      args: { name: "url" },
    },
    {
      name: "exec",
      description: "Spawn a process",
      options: [
        ...processSpawnOptions,
        ...printOptions,
        {
          name: ["-v", "--verbose"],
          description:
            "Print the full spawn output instead of just the process ID",
        },
      ],
      args: [
        {
          name: "reference",
          isOptional: true,
          description: "The reference to the command, artifact, or process",
          template: "filepaths",
        },
        {
          name: "trailing",
          isVariadic: true,
          isOptional: true,
          description: "Set arguments",
        },
      ],
    },
    {
      name: "extract",
      description: "Extract an artifact from a blob",
      options: [...processRunOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "format",
      description: "Format",
      args: {
        name: "paths",
        isVariadic: true,
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: "get",
      description: "Get a reference",
      options: [
        { name: "--availability", description: "Get the availability" },
        { name: "--bytes", description: "Get the object's raw bytes" },
        {
          name: "--cached",
          description:
            "Only use cached remote results. Do not fetch from remotes",
        },
        ...locationArgs,
        { name: "--metadata", description: "Get the metadata" },
        ...printOptions,
        ...referenceTimeToLive,
      ],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "grant",
      description: "Grant permissions to a subject on a resource",
      options: [
        {
          name: "--create",
          description:
            "Create a new grant instead of adding to the creator's existing grant",
        },
        ...printOptions,
      ],
      args: [
        { name: "subject" },
        { name: "permissions" },
        { name: "resource" },
      ],
    },
    {
      name: "grants",
      description: "Manage grants",
      subcommands: [
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a grant",
          options: [...locationArgs],
          args: { name: "grant" },
        },
        {
          name: "get",
          description: "Get a grant",
          options: [...locationArgs, ...printOptions],
          args: { name: "grant" },
        },
        {
          name: ["list", "ls"],
          description: "List grants",
          options: [
            { name: "--all", description: "Fetch all pages" },
            {
              name: "--cursor",
              description: "Continue from this cursor",
              args: { name: "cursor" },
            },
            {
              name: "--expand",
              description:
                "Return each of the grants with its data instead of a reference",
            },
            {
              name: "--limit",
              description:
                "The maximum number of entries per page (default: 100, maximum: 1000)",
              args: { name: "limit" },
            },
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...printOptions,
            {
              name: "--resource",
              description: "List the grants on this resource",
              args: { name: "resource" },
            },
            {
              name: "--subject",
              description: "List the grants held by this subject",
              args: { name: "subject" },
              exclusiveOn: ["--resource"],
            },
          ],
        },
      ],
    },
    {
      name: ["group", "groups"],
      description: "Manage groups",
      subcommands: [
        {
          name: ["create", "add"],
          description: "Create a group",
          options: [
            ...nodeAncestors,
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...printOptions,
          ],
          args: { name: "specifier" },
        },
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a group",
          options: [...locationArgs],
          args: { name: "group" },
        },
        {
          name: "get",
          description: "Get a group",
          options: [
            {
              name: "--cached",
              description:
                "Only use cached remote results. Do not fetch from remotes",
            },
            ...locationArgs,
            ...printOptions,
            ...referenceTimeToLive,
          ],
          args: { name: "group" },
        },
        {
          name: "members",
          description: "Manage group members",
          subcommands: [
            {
              name: "add",
              description: "Add a group member",
              options: [...locationArgs],
              args: [{ name: "group" }, { name: "member" }],
            },
            {
              name: ["list", "ls"],
              description: "List group members",
              options: [
                { name: "--all", description: "Fetch all pages" },
                {
                  name: "--cursor",
                  description: "Continue from this cursor",
                  args: { name: "cursor" },
                },
                {
                  name: "--limit",
                  description:
                    "The maximum number of entries per page (default: 100, maximum: 1000)",
                  args: { name: "limit" },
                },
                ...locationArgs,
                {
                  name: "--verbose",
                  description: "Print the complete operation output",
                },
                ...printOptions,
              ],
              args: { name: "group" },
            },
            {
              name: ["remove", "delete", "rm"],
              description: "Remove a group member",
              options: [...locationArgs],
              args: [{ name: "group" }, { name: "member" }],
            },
          ],
        },
      ],
    },
    {
      name: "health",
      description: "Get the server's health",
      options: [
        {
          name: "--fields",
          args: { name: "fields" },
          isRepeatable: true,
        },
        ...printOptions,
      ],
    },
    {
      name: "id",
      hidden: true,
    },
    {
      name: "index",
      description: "Index processes and objects",
      options: [
        {
          name: "--capture",
          description:
            "Also wait for the permission capture queue to be empty, and for the index updates that the captures produce",
        },
        {
          name: "--database",
          description:
            "Also wait for the database index queue to be empty, so that the index reflects every database write",
        },
        {
          name: "--usage",
          description:
            "Also do everything that --capture does, and aggregate usage for every hour before the server's current hour",
        },
      ],
    },
    {
      name: "init",
      description: "Initialize a package",
      args: { name: "path", isOptional: true, template: "filepaths" },
    },
    {
      name: "interface",
      description: "Get the interface of a module",
      options: [
        {
          name: "--language",
          description:
            "The language to print the interface in, which is json, python, or typescript",
          args: {
            name: "language",
            suggestions: ["json", "python", "typescript"],
          },
        },
      ],
      args: { name: "reference", isOptional: true, template: "filepaths" },
    },
    {
      name: ["list", "ls"],
      description: "List nodes",
      options: [
        { name: "--all", description: "Fetch all pages" },
        {
          name: "--cached",
          description:
            "Only use cached remote results. Do not fetch from remotes",
        },
        {
          name: "--cursor",
          description: "Continue from this cursor",
          args: { name: "cursor" },
        },
        ...listEntries,
        {
          name: "--limit",
          description:
            "The maximum number of entries per page (default: 100, maximum: 1000)",
          args: { name: "limit" },
        },
        ...locationArgs,
        {
          name: "--verbose",
          description: "Print the complete operation output",
        },
        ...printOptions,
        { name: "--recursive" },
        { name: "--reverse" },
        ...listTimeToLive,
      ],
      args: { name: "reference", isOptional: true, template: "filepaths" },
    },
    {
      name: "log",
      description: "Read a process's stdio",
      options: [
        { name: "--length", args: { name: "length" } },
        ...locationArgs,
        { name: "--position", args: { name: "position" } },
        { name: "--size", args: { name: "size" } },
        {
          name: ["--streams", "--stream"],
          args: { name: "streams", suggestions: ["stdin", "stdout", "stderr"] },
          isRepeatable: true,
        },
        ...processStdioReadTimeout,
      ],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "login",
      description: "Log in",
      options: [
        { name: "--email", args: { name: "email" } },
        ...locationArgs,
        { name: ["-n", "--name"], args: { name: "name" }, hidden: true },
        { name: "--verbose", description: "Print the token and user" },
        ...printOptions,
      ],
    },
    {
      name: "logout",
      description: "Log out",
      options: [...locationArgs],
    },
    {
      name: "lsp",
      description: "Run the language server",
    },
    {
      name: "match",
      description: "Match specifiers",
      options: [
        { name: "--all", description: "Fetch all pages" },
        {
          name: "--cached",
          description:
            "Only use cached remote results. Do not fetch from remotes",
        },
        {
          name: "--cursor",
          description: "Continue from this cursor",
          args: { name: "cursor" },
        },
        ...listEntries,
        {
          name: "--limit",
          description:
            "The maximum number of entries per page (default: 100, maximum: 1000)",
          args: { name: "limit" },
        },
        ...locationArgs,
        {
          name: "--verbose",
          description: "Print the complete operation output",
        },
        ...printOptions,
        { name: "--reverse" },
        ...listTimeToLive,
      ],
      args: { name: "pattern" },
    },
    {
      name: "metadata",
      description: "Get process or object metadata",
      options: [...locationArgs, ...printOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "new",
      description: "Create a new package",
      args: { name: "path", isOptional: true, template: "filepaths" },
    },
    {
      name: ["object", "obj"],
      description: "Manage objects",
      subcommands: [
        {
          name: "availability",
          description: "Get an object's availability",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "children",
          description: "Get an object's children",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "get",
          description: "Get an object",
          options: [
            {
              name: "--availability",
              description: "Get the object's availability",
            },
            {
              name: "--bytes",
              description: "Get the object's raw bytes",
            },
            ...locationArgs,
            {
              name: "--metadata",
              description: "Get the object's metadata",
            },
            ...printOptions,
          ],
          args: {
            name: "reference",
            description: "The object to print",
            template: "filepaths",
          },
        },
        {
          name: "metadata",
          description: "Get object metadata",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: ["put", "add"],
          description: "Put an object",
          options: [
            {
              name: "--bytes",
              description: "Put the object's raw bytes",
            },
            {
              name: ["-k", "--kind"],
              args: {
                name: "kind",
                suggestions: [
                  "blob",
                  "directory",
                  "file",
                  "symlink",
                  "graph",
                  "command",
                  "error",
                ],
              },
            },
            ...locationArgs,
            ...printOptions,
            { name: "--public", description: "Grant public read access" },
          ],
          args: [
            { name: "id", isOptional: true },
            { name: "input", isOptional: true },
          ],
        },
        {
          name: "touch",
          description: "Touch an object",
          options: [...locationArgs],
          args: { name: "reference", template: "filepaths" },
        },
      ],
    },
    {
      name: ["organization", "org"],
      description: "Manage organizations",
      subcommands: [
        {
          name: "billing",
          description: "Manage organization billing",
          subcommands: [
            {
              name: "manage",
              description: "Manage an organization's billing payment method",
              options: [...locationArgs],
              args: { name: "organization" },
            },
          ],
        },
        {
          name: ["create", "add"],
          description: "Create an organization",
          options: [
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...printOptions,
          ],
          args: { name: "specifier" },
        },
        {
          name: ["delete", "remove", "rm"],
          description: "Delete an organization",
          options: [...locationArgs],
          args: { name: "organization" },
        },
        {
          name: "get",
          description: "Get an organization",
          options: [
            {
              name: "--cached",
              description:
                "Only use cached remote results. Do not fetch from remotes",
            },
            ...locationArgs,
            ...printOptions,
            ...referenceTimeToLive,
          ],
          args: { name: "organization" },
        },
        {
          name: "members",
          description: "Manage organization members",
          subcommands: [
            {
              name: "add",
              description: "Add an organization member",
              options: [...locationArgs],
              args: [{ name: "organization" }, { name: "member" }],
            },
            {
              name: ["list", "ls"],
              description: "List organization members",
              options: [
                { name: "--all", description: "Fetch all pages" },
                {
                  name: "--cursor",
                  description: "Continue from this cursor",
                  args: { name: "cursor" },
                },
                {
                  name: "--limit",
                  description:
                    "The maximum number of entries per page (default: 100, maximum: 1000)",
                  args: { name: "limit" },
                },
                ...locationArgs,
                {
                  name: "--verbose",
                  description: "Print the complete operation output",
                },
                ...printOptions,
              ],
              args: { name: "organization" },
            },
            {
              name: ["remove", "delete", "rm"],
              description: "Remove an organization member",
              options: [...locationArgs],
              args: [{ name: "organization" }, { name: "member" }],
            },
          ],
        },
        {
          name: "usage",
          description: "Get an organization's usage",
          options: [...locationArgs, ...usagePeriodArgs, ...printOptions],
          args: { name: "organization" },
        },
      ],
    },
    {
      name: "outdated",
      description: "Get a package's outdated dependencies",
      options: [{ name: "--json" }, ...printOptions],
      args: { name: "path", isOptional: true, template: "filepaths" },
    },
    {
      name: "output",
      description: "Get a process's output",
      options: [...locationArgs, ...printOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: ["process", "pcs"],
      description: "Manage processes",
      subcommands: [
        {
          name: "availability",
          description: "Get a process's availability",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "cancel",
          description: "Cancel a process",
          options: [...locationArgs],
          args: [
            { name: "reference", template: "filepaths" },
            { name: "lease" },
          ],
        },
        {
          name: "children",
          description: "Get a process's children",
          options: [
            { name: "--length", args: { name: "length" } },
            ...locationArgs,
            { name: "--position", args: { name: "position" } },
            ...printOptions,
            { name: "--size", args: { name: "size" } },
            { name: "--timeout", args: { name: "duration" } },
            { name: "--no-timeout", description: "Negate --timeout" },
          ],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "exec",
          description: "Spawn a process",
          options: [
            ...processSpawnOptions,
            ...printOptions,
            {
              name: ["-v", "--verbose"],
              description:
                "Print the full spawn output instead of just the process ID",
            },
          ],
          args: [
            {
              name: "reference",
              isOptional: true,
              description: "The reference to the command, artifact, or process",
              template: "filepaths",
            },
            {
              name: "trailing",
              isVariadic: true,
              isOptional: true,
              description: "Set arguments",
            },
          ],
        },
        {
          name: "get",
          description: "Get a process",
          options: [
            {
              name: "--availability",
              description: "Get the process's availability",
            },
            ...locationArgs,
            {
              name: "--metadata",
              description: "Get the process's metadata",
            },
            ...printOptions,
          ],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "list",
          description: "List processes",
          options: [
            { name: "--all", description: "Fetch all pages" },
            {
              name: "--any-status",
              description: "List processes with any status",
              exclusiveOn: ["--status"],
            },
            {
              name: "--creator",
              description:
                "List the processes created by this principal. This defaults to the current principal when no owner is given",
              args: { name: "creator" },
              exclusiveOn: ["--owner", "--user", "--group", "--organization"],
            },
            {
              name: "--cursor",
              description: "Continue from this cursor",
              args: { name: "cursor" },
            },
            {
              name: "--expand",
              description:
                "Return each of the processes with its data instead of a reference",
            },
            {
              name: "--limit",
              description:
                "The maximum number of entries per page (default: 100, maximum: 1000)",
              args: { name: "limit" },
            },
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...sandboxOwner,
            ...printOptions,
            {
              name: "--status",
              description: "List processes with this status",
              args: {
                name: "status",
                suggestions: ["finished", "queued", "started"],
              },
            },
          ],
        },
        {
          name: "log",
          description: "Read a process's stdio",
          options: [
            { name: "--length", args: { name: "length" } },
            ...locationArgs,
            { name: "--position", args: { name: "position" } },
            { name: "--size", args: { name: "size" } },
            {
              name: ["--streams", "--stream"],
              args: {
                name: "streams",
                suggestions: ["stdin", "stdout", "stderr"],
              },
              isRepeatable: true,
            },
            ...processStdioReadTimeout,
          ],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "metadata",
          description: "Get process metadata",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "output",
          description: "Get a process's output",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: ["put", "add"],
          description: "Put a process",
          options: [
            ...locationArgs,
            { name: "--public", description: "Grant public read access" },
          ],
          args: [{ name: "id" }, { name: "bytes", isOptional: true }],
        },
        {
          name: ["signal", "kill"],
          description: "Signal a process",
          options: [
            ...locationArgs,
            {
              name: ["-s", "--signal"],
              args: {
                name: "signal",
                suggestions: [
                  "ABRT",
                  "ALRM",
                  "FPE",
                  "HUP",
                  "ILL",
                  "INT",
                  "KILL",
                  "PIPE",
                  "QUIT",
                  "SEGV",
                  "TERM",
                  "USR1",
                  "USR2",
                ],
              },
            },
          ],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "spawn",
          description: "Spawn a process",
          options: [
            ...processSpawnOptions,
            ...printOptions,
            {
              name: ["-v", "--verbose"],
              description:
                "Print the full spawn output instead of just the process ID",
            },
          ],
          args: [
            {
              name: "reference",
              isOptional: true,
              description: "The reference to the command, artifact, or process",
              template: "filepaths",
            },
            {
              name: "trailing",
              isVariadic: true,
              isOptional: true,
              description: "Set arguments",
            },
          ],
        },
        {
          name: "status",
          description: "Get a process's status",
          options: [
            ...locationArgs,
            ...printOptions,
            { name: "--timeout", args: { name: "duration" } },
            { name: "--no-timeout", description: "Negate --timeout" },
            {
              name: "--until",
              description:
                "Wait until the process's status is this status, and fail if the process can no longer have it",
              args: {
                name: "until",
                suggestions: ["finished", "queued", "started"],
              },
            },
          ],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "stdio",
          description: "Read and write process stdio",
          subcommands: [
            {
              name: "read",
              description: "Read a process's stdio",
              options: [
                { name: "--length", args: { name: "length" } },
                ...locationArgs,
                { name: "--position", args: { name: "position" } },
                { name: "--size", args: { name: "size" } },
                {
                  name: ["--streams", "--stream"],
                  args: {
                    name: "streams",
                    suggestions: ["stdin", "stdout", "stderr"],
                  },
                  isRepeatable: true,
                },
                ...processStdioReadTimeout,
              ],
              args: { name: "reference", template: "filepaths" },
            },
            {
              name: "write",
              description: "Write to a process's stdio",
              options: [
                ...locationArgs,
                {
                  name: ["--streams", "--stream"],
                  args: {
                    name: "streams",
                    suggestions: ["stdin", "stdout", "stderr"],
                  },
                  isRepeatable: true,
                },
              ],
              args: { name: "reference", template: "filepaths" },
            },
          ],
        },
        {
          name: "touch",
          description: "Touch a process",
          options: [...locationArgs],
          args: { name: "reference", template: "filepaths" },
        },
        {
          name: "wait",
          description: "Wait for a process to finish",
          options: [...locationArgs, ...printOptions],
          args: { name: "reference", template: "filepaths" },
        },
      ],
    },
    {
      name: "ps",
      description: "List processes",
      options: [
        { name: "--all", description: "Fetch all pages" },
        {
          name: "--any-status",
          description: "List processes with any status",
          exclusiveOn: ["--status"],
        },
        {
          name: "--creator",
          description:
            "List the processes created by this principal. This defaults to the current principal when no owner is given",
          args: { name: "creator" },
          exclusiveOn: ["--owner", "--user", "--group", "--organization"],
        },
        {
          name: "--cursor",
          description: "Continue from this cursor",
          args: { name: "cursor" },
        },
        {
          name: "--expand",
          description:
            "Return each of the processes with its data instead of a reference",
        },
        {
          name: "--limit",
          description:
            "The maximum number of entries per page (default: 100, maximum: 1000)",
          args: { name: "limit" },
        },
        ...locationArgs,
        {
          name: "--verbose",
          description: "Print the complete operation output",
        },
        ...sandboxOwner,
        ...printOptions,
        {
          name: "--status",
          description: "List processes with this status",
          args: {
            name: "status",
            suggestions: ["finished", "queued", "started"],
          },
        },
      ],
    },
    {
      name: "publish",
      description: "Publish packages with their transitive source dependencies",
      options: [
        { name: "--dry-run" },
        {
          name: "--export",
          description:
            "Build only these exports of the published packages. Can be specified multiple times",
          args: { name: "exports" },
          isRepeatable: true,
        },
        {
          name: ["-f", "--force"],
          description: "Replace conflicting named nodes and their descendants",
        },
        {
          name: "--host",
          description:
            "Build only on these hosts. Can be specified multiple times",
          args: { name: "hosts" },
          isRepeatable: true,
        },
        ...locationArgs,
        {
          name: "--no-builds",
          description: "Do not build the exports of the published packages",
        },
        { name: "--public", description: "Grant public read access" },
        { name: "--retry", description: "Retry failed builds" },
        { name: ["-t", "--tag"], args: { name: "tag" } },
        {
          name: "--update-interfaces",
          description:
            "Write the interface beside each config whose interface differs from the interface that its runtime generates",
        },
      ],
      args: {
        name: "paths",
        isVariadic: true,
        isOptional: true,
        description: "The paths of the packages to publish",
        template: "filepaths",
      },
    },
    {
      name: "pull",
      description: "Pull nodes",
      options: [
        ...nodeOptions,
        ...pushEager,
        {
          name: ["-f", "--force"],
          description: "Replace conflicting named nodes and their descendants",
        },
        { name: "--group-children" },
        { name: "--metadata" },
        { name: "--organization-children" },
        ...printOptions,
        { name: "--process-children" },
        { name: "--process-command-objects" },
        ...pushProcessErrorObjects,
        { name: "--process-log-objects" },
        ...pushProcessOutputObjects,
        { name: "--sandbox-processes" },
        ...locationArgs,
        ...pushTagTargets,
        { name: "--user-children" },
      ],
      args: { name: "references", isVariadic: true, template: "filepaths" },
    },
    {
      name: "push",
      description: "Push nodes",
      options: [
        ...nodeOptions,
        ...locationArgs,
        ...pushEager,
        {
          name: ["-f", "--force"],
          description: "Replace conflicting named nodes and their descendants",
        },
        { name: "--group-children" },
        { name: "--metadata" },
        { name: "--organization-children" },
        ...printOptions,
        { name: "--process-children" },
        { name: "--process-command-objects" },
        ...pushProcessErrorObjects,
        { name: "--process-log-objects" },
        ...pushProcessOutputObjects,
        { name: "--public", description: "Grant public read access" },
        { name: "--sandbox-processes" },
        ...pushTagTargets,
        { name: "--user-children" },
      ],
      args: { name: "references", isVariadic: true, template: "filepaths" },
    },
    {
      name: ["put", "add"],
      description: "Put an object or a process",
      options: [
        { name: "--bytes", description: "Put the object's raw bytes" },
        { name: "--id", args: { name: "id" } },
        {
          name: ["-k", "--kind"],
          args: {
            name: "kind",
            suggestions: [
              "blob",
              "directory",
              "file",
              "symlink",
              "graph",
              "command",
              "error",
            ],
          },
        },
        ...locationArgs,
        ...printOptions,
        { name: "--public", description: "Grant public read access" },
      ],
      args: { name: "input", isOptional: true },
    },
    {
      name: ["read", "cat"],
      description: "Read files and blobs",
      args: {
        name: "references",
        isVariadic: true,
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: "remote",
      description: "Manage remotes",
      subcommands: [
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a remote",
          options: [{ name: "--principal", args: { name: "principal" } }],
          args: { name: "remote", description: "The remote's ID or name" },
        },
        {
          name: "get",
          description: "Get a remote",
          options: [
            { name: "--principal", args: { name: "principal" } },
            ...printOptions,
          ],
          args: { name: "remote", description: "The remote's ID or name" },
        },
        {
          name: ["list", "ls"],
          description: "List remotes",
          options: [
            { name: "--all", description: "Fetch all pages" },
            {
              name: "--cursor",
              description: "Continue from this cursor",
              args: { name: "cursor" },
            },
            {
              name: "--expand",
              description:
                "Return each of the remotes with its data instead of a reference",
            },
            {
              name: "--limit",
              description:
                "The maximum number of entries per page (default: 100, maximum: 1000)",
              args: { name: "limit" },
            },
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            { name: "--principal", args: { name: "principal" } },
            ...printOptions,
          ],
        },
        {
          name: ["put", "add"],
          description: "Put a remote",
          options: [
            { name: "--principal", args: { name: "principal" } },
            { name: "--trusted" },
          ],
          args: [
            { name: "remote", description: "The remote's ID or name" },
            { name: "url" },
          ],
        },
      ],
    },
    {
      name: "repl",
      description: "Run a REPL",
      options: [
        {
          name: "--engine",
          description: "The JavaScript engine to use",
          args: { name: "engine", suggestions: ["auto", "quickjs", "v8"] },
        },
      ],
    },
    {
      name: "revoke",
      description:
        "Revoke permissions from the grant to a subject on a resource",
      args: [
        { name: "subject" },
        { name: "permissions" },
        { name: "resource" },
      ],
    },
    {
      name: ["run", "r"],
      description: "Spawn and await a process",
      options: [...processRunOptions],
      args: [
        {
          name: "reference",
          isOptional: true,
          description: "The reference to the command, artifact, or process",
          template: "filepaths",
        },
        {
          name: "trailing",
          isVariadic: true,
          isOptional: true,
          description: "Set arguments",
        },
      ],
    },
    {
      name: "runner",
      description: "Manage runners",
      subcommands: [
        {
          name: "create",
          description: "Create a runner",
          options: [
            ...locationArgs,
            { name: "--owner", args: { name: "owner" } },
            ...printOptions,
          ],
        },
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a runner",
          options: [...locationArgs],
          args: { name: "runner" },
        },
        {
          name: "get",
          description: "Get a runner",
          options: [...locationArgs, ...printOptions],
          args: { name: "runner" },
        },
        {
          name: ["list", "ls"],
          description: "List runners",
          options: [
            { name: "--all", description: "Fetch all pages" },
            { name: "--all-owners", exclusiveOn: ["--owner"] },
            {
              name: "--cursor",
              description: "Continue from this cursor",
              args: { name: "cursor" },
            },
            {
              name: "--expand",
              description:
                "Return each of the runners with its data instead of a reference",
            },
            {
              name: "--limit",
              description:
                "The maximum number of entries per page (default: 100, maximum: 1000)",
              args: { name: "limit" },
            },
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            {
              name: "--owner",
              args: { name: "owner" },
              exclusiveOn: ["--all-owners"],
            },
            ...printOptions,
          ],
        },
        {
          name: "token",
          description: "Manage runner tokens",
          subcommands: [
            {
              name: "create",
              description: "Create a runner token",
              options: [...locationArgs, ...printOptions],
              args: { name: "runner" },
            },
            {
              name: ["delete", "remove", "rm"],
              description: "Delete a runner token",
              options: [...locationArgs],
              args: [{ name: "runner" }, { name: "token" }],
            },
            {
              name: "get",
              description: "Get a runner token",
              options: [...locationArgs, ...printOptions],
              args: [{ name: "runner" }, { name: "token" }],
            },
            {
              name: ["list", "ls"],
              description: "List runner tokens",
              options: [
                { name: "--all", description: "Fetch all pages" },
                {
                  name: "--cursor",
                  description: "Continue from this cursor",
                  args: { name: "cursor" },
                },
                {
                  name: "--expand",
                  description:
                    "Return each of the runner tokens with its data instead of a reference",
                },
                {
                  name: "--limit",
                  description:
                    "The maximum number of entries per page (default: 100, maximum: 1000)",
                  args: { name: "limit" },
                },
                ...locationArgs,
                {
                  name: "--verbose",
                  description: "Print the complete operation output",
                },
                ...printOptions,
              ],
              args: { name: "runner" },
            },
          ],
        },
      ],
    },
    {
      name: ["sandbox", "sbx"],
      description: "Manage sandboxes",
      subcommands: [
        {
          name: "configure",
          hidden: true,
        },
        {
          name: "create",
          description: "Create a sandbox",
          options: [
            ...sandboxOptions,
            { name: "--host", args: { name: "host" } },
            ...locationArgs,
            ...printOptions,
            {
              name: "--no-time-to-live",
              description: "Keep the sandbox until it is destroyed",
            },
            {
              name: "--time-to-live",
              description:
                "The time that the sandbox may go unused before it is destroyed",
              args: { name: "duration" },
            },
            {
              name: "--no-time-to-stop",
              description: "Keep the sandbox running until it is stopped",
            },
            {
              name: "--time-to-stop",
              description:
                "The time that the sandbox may run without processes before it is stopped",
              args: { name: "duration" },
            },
            {
              name: "--wait",
              description: "Wait for the sandbox to start",
            },
          ],
        },
        {
          name: "destroy",
          description: "Destroy a sandbox",
          options: [
            {
              name: "--wait",
              description: "Wait for the sandbox to be destroyed",
            },
          ],
          args: { name: "sandbox" },
        },
        {
          name: "get",
          description: "Get a sandbox",
          options: [
            {
              name: "--cached",
              description:
                "Only use cached remote results. Do not fetch from remotes",
            },
            ...locationArgs,
            ...printOptions,
            ...referenceTimeToLive,
          ],
          args: { name: "sandbox" },
        },
        {
          name: "init",
          hidden: true,
        },
        {
          name: ["list", "ls"],
          description: "List sandboxes",
          options: [
            { name: "--all", description: "Fetch all pages" },
            {
              name: "--any-status",
              description: "List sandboxes with any status",
              exclusiveOn: ["--status"],
            },
            {
              name: "--creator",
              description:
                "List the sandboxes created by this principal. This defaults to the current principal when no owner is given",
              args: { name: "creator" },
              exclusiveOn: ["--owner", "--user", "--group", "--organization"],
            },
            {
              name: "--cursor",
              description: "Continue from this cursor",
              args: { name: "cursor" },
            },
            {
              name: "--expand",
              description:
                "Return each of the sandboxes with its data instead of a reference",
            },
            {
              name: "--limit",
              description:
                "The maximum number of entries per page (default: 100, maximum: 1000)",
              args: { name: "limit" },
            },
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...sandboxOwner,
            ...printOptions,
            {
              name: "--status",
              description: "List sandboxes with this status",
              args: {
                name: "status",
                suggestions: [
                  "destroyed",
                  "destroying",
                  "started",
                  "starting",
                  "stopped",
                  "stopping",
                ],
              },
            },
          ],
        },
        {
          name: "run",
          description:
            "Run a sandbox with the launch configuration from a file, from the launch options, or otherwise from the standard input, a socket on which the configuration's descriptors are sent and that stays open for the sandbox server",
          hidden: true,
        },
        {
          name: "serve",
          description: "Serve sandbox requests",
          hidden: true,
        },
        {
          name: "start",
          description: "Start a sandbox",
          options: [
            {
              name: "--wait",
              description: "Wait for the sandbox to be started",
            },
          ],
          args: { name: "sandbox" },
        },
        {
          name: "status",
          description: "Get a sandbox's status",
          options: [
            ...locationArgs,
            ...printOptions,
            { name: "--timeout", args: { name: "duration" } },
            { name: "--no-timeout", description: "Negate --timeout" },
            {
              name: "--until",
              description:
                "Wait until the sandbox's status is this status, and fail if the sandbox can no longer have it",
              args: {
                name: "until",
                suggestions: [
                  "destroyed",
                  "destroying",
                  "started",
                  "starting",
                  "stopped",
                  "stopping",
                ],
              },
            },
          ],
          args: { name: "sandbox" },
        },
        {
          name: "stop",
          description: "Stop a sandbox",
          options: [
            {
              name: "--wait",
              description: "Wait for the sandbox to be stopped",
            },
          ],
          args: { name: "sandbox" },
        },
        {
          name: "unshare",
          description:
            "Perform an operation on sandbox paths in a user namespace that the parent maps",
          hidden: true,
        },
        {
          name: "wait",
          description: "Wait for a sandbox to be destroyed",
          options: [...locationArgs, ...printOptions],
          args: { name: "sandbox" },
        },
      ],
    },
    {
      name: ["secret", "secrets"],
      description: "Manage secrets",
      subcommands: [
        {
          name: ["create", "add"],
          description:
            "Create a secret with a value that is read from stdin, or prompted for without echo on a terminal, and print the value's checksum",
          options: [
            {
              name: "--algorithm",
              description: "The algorithm of the printed checksum",
              args: {
                name: "algorithm",
                suggestions: ["blake3", "sha256", "sha512"],
              },
            },
            ...nodeAncestors,
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...printOptions,
          ],
          args: { name: "specifier" },
        },
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a secret",
          options: [...locationArgs],
          args: { name: "secret" },
        },
        {
          name: "get",
          description:
            "Get a secret's metadata, without its value or its checksum",
          options: [
            {
              name: "--checksum",
              description:
                "The checksum that the value must match, which allows the get without network access",
              args: { name: "checksum" },
            },
            ...locationArgs,
            ...printOptions,
          ],
          args: { name: "secret" },
        },
        {
          name: "read",
          description: "Print a secret's value",
          options: [
            {
              name: "--checksum",
              description: "The checksum that the value must match",
              args: { name: "checksum" },
            },
            ...locationArgs,
          ],
          args: { name: "secret" },
        },
        {
          name: "write",
          description:
            "Replace a secret's value with one that is read from stdin, or prompted for without echo on a terminal, and print the value's checksum",
          options: [
            {
              name: "--algorithm",
              description: "The algorithm of the printed checksum",
              args: {
                name: "algorithm",
                suggestions: ["blake3", "sha256", "sha512"],
              },
            },
            ...locationArgs,
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...printOptions,
          ],
          args: { name: "secret" },
        },
      ],
    },
    {
      name: "self",
      description: "Manage Tangram",
      subcommands: [
        {
          name: "update",
          description: "Update Tangram to the latest version",
        },
      ],
    },
    {
      name: "serve",
      description: "Run the server in the foreground",
      options: [
        {
          name: "--access",
          description:
            "Override the server.access key in the config, which says who may use the local socket, the lock file, and checkouts: user for only the server's user, or group for the members of the server's group too",
          args: {
            name: "access",
            suggestions: [
              {
                name: "group",
                description:
                  "The server's user and the members of the server's group",
              },
              { name: "user", description: "Only the server's user" },
            ],
          },
        },
        {
          name: ["-c", "--config"],
          description: "The path to the config file",
          args: { name: "config", template: "filepaths" },
        },
        {
          name: ["-d", "--directory"],
          description:
            "Override the server.directory and directory keys in the config",
          args: { name: "directory", template: "folders" },
        },
        {
          name: "--log",
          description:
            "Write the server's output to its log directory, because the output has nowhere else to go. This enables the log with the default limits when the config does not set the log key, and discards the output when the config sets it to false",
        },
        {
          name: "--manager",
          description:
            "Override the manager key in the config, which names the manager that starts and stops the server: app, cli, openrc, or systemd. A server run without a manager can only be stopped by stopping its process",
          args: {
            name: "manager",
            suggestions: ["app", "cli", "openrc", "systemd"],
          },
        },
        ...remoteOptions,
        {
          name: "--tracing",
          description: "Override the tracing filter",
          args: { name: "tracing" },
        },
        {
          name: ["-u", "--url"],
          description: "Override the HTTP listener URL in the config",
          args: { name: "url" },
        },
      ],
      args: { name: "token", isOptional: true, description: "The token" },
    },
    {
      name: "server",
      description: "Manage the server",
      subcommands: [
        {
          name: "log",
          description: "Print the server's log",
          options: [
            {
              name: ["-f", "--follow"],
              description:
                "Print the last lines of the log, and then print what the server writes until interrupted",
            },
            {
              name: ["-n", "--lines"],
              description: "Print only the last lines of the log",
              args: { name: "lines" },
            },
          ],
        },
        {
          name: "restart",
          description: "Restart the server",
        },
        {
          name: "run",
          description: "Run the server in the foreground",
          options: [
            {
              name: "--access",
              description:
                "Override the server.access key in the config, which says who may use the local socket, the lock file, and checkouts: user for only the server's user, or group for the members of the server's group too",
              args: {
                name: "access",
                suggestions: [
                  {
                    name: "group",
                    description:
                      "The server's user and the members of the server's group",
                  },
                  { name: "user", description: "Only the server's user" },
                ],
              },
            },
            {
              name: ["-c", "--config"],
              description: "The path to the config file",
              args: { name: "config", template: "filepaths" },
            },
            {
              name: ["-d", "--directory"],
              description:
                "Override the server.directory and directory keys in the config",
              args: { name: "directory", template: "folders" },
            },
            {
              name: "--log",
              description:
                "Write the server's output to its log directory, because the output has nowhere else to go. This enables the log with the default limits when the config does not set the log key, and discards the output when the config sets it to false",
            },
            {
              name: "--manager",
              description:
                "Override the manager key in the config, which names the manager that starts and stops the server: app, cli, openrc, or systemd. A server run without a manager can only be stopped by stopping its process",
              args: {
                name: "manager",
                suggestions: ["app", "cli", "openrc", "systemd"],
              },
            },
            ...remoteOptions,
            {
              name: "--tracing",
              description: "Override the tracing filter",
              args: { name: "tracing" },
            },
            {
              name: ["-u", "--url"],
              description: "Override the HTTP listener URL in the config",
              args: { name: "url" },
            },
          ],
          args: { name: "token", isOptional: true, description: "The token" },
        },
        {
          name: "start",
          description: "Start the server",
        },
        {
          name: "status",
          description: "Get the server's status",
          options: [...printOptions],
        },
        {
          name: "stop",
          description: "Stop the server",
          options: [
            {
              name: "--force",
              description:
                "Whether to send SIGKILL to the server if it does not exit after SIGTERM",
              args: {
                name: "bool",
                isOptional: true,
                suggestions: ["true", "false"],
              },
              requiresSeparator: true,
            },
            {
              name: "--no-force",
              description: "Negate --force",
              args: {
                name: "bool",
                isOptional: true,
                suggestions: ["true", "false"],
              },
              requiresSeparator: true,
            },
          ],
        },
      ],
    },
    {
      name: "shell",
      description: "Manage shell integration",
      subcommands: [
        {
          name: "activate",
          description: "Activate a shell environment",
          options: [{ name: "--permanent" }],
          args: [
            { name: "shell", suggestions: ["bash", "fish", "nu", "zsh"] },
            { name: "reference", template: "filepaths" },
          ],
        },
        {
          name: "completion",
          description: "Generate shell completions",
          args: {
            name: "shell",
            description: "The shell to generate completions for",
            suggestions: ["bash", "fish", "zsh", "nu"],
          },
        },
        {
          name: "deactivate",
          description: "Deactivate the shell environment",
          args: { name: "shell", suggestions: ["bash", "fish", "nu", "zsh"] },
        },
        {
          name: "directory",
          description: "Manage shell directories",
          subcommands: [
            {
              name: "add",
              description: "Put a shell directory",
              args: [
                { name: "path", template: "filepaths" },
                { name: "export" },
              ],
            },
            {
              name: ["list", "ls"],
              description: "List shell directories",
              options: [...printOptions],
            },
            {
              name: ["remove", "rm"],
              description: "Delete a shell directory",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "update",
              description:
                "Update the shell environment from the current directory configuration",
              hidden: true,
            },
          ],
        },
        {
          name: "integration",
          description: "Generate shell integration",
          args: { name: "shell", suggestions: ["bash", "fish", "nu", "zsh"] },
        },
      ],
    },
    {
      name: ["signal", "kill"],
      description: "Signal a process",
      options: [
        ...locationArgs,
        {
          name: ["-s", "--signal"],
          args: {
            name: "signal",
            suggestions: [
              "ABRT",
              "ALRM",
              "FPE",
              "HUP",
              "ILL",
              "INT",
              "KILL",
              "PIPE",
              "QUIT",
              "SEGV",
              "TERM",
              "USR1",
              "USR2",
            ],
          },
        },
      ],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "spawn",
      description: "Spawn a process",
      options: [
        ...processSpawnOptions,
        ...printOptions,
        {
          name: ["-v", "--verbose"],
          description:
            "Print the full spawn output instead of just the process ID",
        },
      ],
      args: [
        {
          name: "reference",
          isOptional: true,
          description: "The reference to the command, artifact, or process",
          template: "filepaths",
        },
        {
          name: "trailing",
          isVariadic: true,
          isOptional: true,
          description: "Set arguments",
        },
      ],
    },
    {
      name: "tag",
      description: "Manage tags",
      subcommands: [
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a tag",
          options: [...locationArgs, ...printOptions, { name: "--recursive" }],
          args: { name: "pattern" },
        },
        {
          name: "get",
          description: "Get a tag",
          options: [
            {
              name: "--cached",
              description:
                "Only use cached remote results. Do not fetch from remotes",
            },
            ...locationArgs,
            ...printOptions,
            ...referenceTimeToLive,
          ],
          args: { name: "tag" },
        },
        {
          name: ["put", "add"],
          description: "Put a tag",
          options: [
            ...nodeAncestors,
            ...checkinOptions,
            {
              name: ["-f", "--force"],
              description:
                "Replace a conflicting named node and its descendants",
            },
            ...locationArgs,
            { name: "--public" },
          ],
          args: [
            { name: "specifier", isOptional: true },
            { name: "reference", isOptional: true, template: "filepaths" },
          ],
        },
      ],
      options: [
        ...nodeAncestors,
        ...checkinOptions,
        {
          name: ["-f", "--force"],
          description: "Replace a conflicting named node and its descendants",
        },
        ...locationArgs,
        { name: "--public" },
      ],
      args: [
        { name: "specifier", isOptional: true },
        { name: "reference", isOptional: true, template: "filepaths" },
      ],
    },
    {
      name: "touch",
      description: "Touch an object or a process",
      options: [...locationArgs],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "tree",
      description: "Display a tree for a node",
      hidden: true,
    },
    {
      name: "update",
      description: "Update a lock",
      options: [...checkinOptions, { name: "--json" }, ...printOptions],
      args: [
        { name: "path", isOptional: true, template: "filepaths" },
        { name: "updates", isVariadic: true, isOptional: true },
      ],
    },
    {
      name: "usage",
      description: "Get usage for a user or organization",
      options: [...locationArgs, ...usagePeriodArgs, ...printOptions],
      args: { name: "selector", isOptional: true },
    },
    {
      name: "user",
      description: "Manage the user",
      subcommands: [
        {
          name: "billing",
          description: "Manage the user's billing",
          subcommands: [
            {
              name: "manage",
              description: "Manage the current user's billing payment method",
              options: [...locationArgs],
            },
          ],
        },
        {
          name: "get",
          description: "Get a user",
          options: [
            {
              name: "--cached",
              description:
                "Only use cached remote results. Do not fetch from remotes",
            },
            ...locationArgs,
            ...printOptions,
            ...referenceTimeToLive,
          ],
          args: { name: "user" },
        },
        {
          name: "login",
          description: "Log in",
          options: [
            { name: "--email", args: { name: "email" } },
            ...locationArgs,
            {
              name: ["-n", "--name"],
              args: { name: "name" },
              hidden: true,
            },
            {
              name: "--verbose",
              description: "Print the token and user",
            },
            ...printOptions,
          ],
        },
        {
          name: "logout",
          description: "Log out",
          options: [...locationArgs],
        },
        {
          name: "token",
          description: "Manage user tokens",
          subcommands: [
            {
              name: "create",
              description: "Create a user token",
              options: [...locationArgs, ...printOptions],
            },
            {
              name: ["delete", "remove", "rm"],
              description: "Delete a user token",
              options: [...locationArgs],
              args: { name: "token" },
            },
            {
              name: "get",
              description: "Get a user token",
              options: [...locationArgs, ...printOptions],
              args: { name: "token" },
            },
            {
              name: ["list", "ls"],
              description: "List user tokens",
              options: [
                { name: "--all", description: "Fetch all pages" },
                {
                  name: "--cursor",
                  description: "Continue from this cursor",
                  args: { name: "cursor" },
                },
                {
                  name: "--expand",
                  description:
                    "Return each of the user tokens with its data instead of a reference",
                },
                {
                  name: "--limit",
                  description:
                    "The maximum number of entries per page (default: 100, maximum: 1000)",
                  args: { name: "limit" },
                },
                ...locationArgs,
                {
                  name: "--verbose",
                  description: "Print the complete operation output",
                },
                ...printOptions,
              ],
            },
          ],
        },
        {
          name: "usage",
          description: "Get the current user's usage",
          options: [...locationArgs, ...usagePeriodArgs, ...printOptions],
        },
        {
          name: "whoami",
          description: "Get the current user",
          options: [...locationArgs, ...printOptions],
        },
      ],
    },
    {
      name: "view",
      description: "View a node",
      options: [
        {
          name: "--collapse-process-children",
          description: "Collapse process children when processes finish",
        },
        {
          name: "--depth",
          description:
            "The maximum depth to render, in levels below the root. Zero renders only the root",
          args: { name: "depth" },
        },
        { name: "--expand-groups", description: "Expand groups" },
        { name: "--expand-metadata", description: "Expand metadata" },
        { name: "--expand-objects", description: "Expand objects" },
        {
          name: "--expand-organizations",
          description: "Expand organizations",
        },
        { name: "--expand-processes", description: "Expand processes" },
        { name: "--expand-sandboxes", description: "Expand sandboxes" },
        { name: "--expand-tags", description: "Expand tags" },
        { name: "--expand-users", description: "Expand users" },
        {
          name: "--mode",
          description: "Choose the mode, either inline or fullscreen",
          args: { name: "mode", suggestions: ["inline", "fullscreen"] },
        },
        {
          name: "--alternate-screen",
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
          requiresSeparator: true,
          hidden: true,
        },
        {
          name: "--no-alternate-screen",
          description: "Negate --alternate-screen",
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
          requiresSeparator: true,
          hidden: true,
        },
      ],
      args: {
        name: "reference",
        isOptional: true,
        description: "The reference to view",
        template: "filepaths",
      },
    },
    {
      name: "wait",
      description: "Wait for a process to finish or a sandbox to be destroyed",
      options: [...locationArgs, ...printOptions],
      args: { name: "reference", template: "filepaths" },
    },
    {
      name: "watch",
      description: "Manage watches",
      subcommands: [
        {
          name: ["delete", "remove", "rm"],
          description: "Delete a watch",
          args: { name: "watch", description: "The watch's ID or path" },
        },
        {
          name: "get",
          description: "Get a watch",
          options: [...printOptions],
          args: { name: "watch", description: "The watch's ID or path" },
        },
        {
          name: ["list", "ls"],
          description: "List watches",
          options: [
            { name: "--all", description: "Fetch all pages" },
            {
              name: "--cursor",
              description: "Continue from this cursor",
              args: { name: "cursor" },
            },
            {
              name: "--limit",
              description:
                "The maximum number of entries per page (default: 100, maximum: 1000)",
              args: { name: "limit" },
            },
            {
              name: "--verbose",
              description: "Print the complete operation output",
            },
            ...printOptions,
          ],
          args: {
            name: "path",
            isOptional: true,
            description: "Filter watches by path",
            template: "filepaths",
          },
        },
        {
          name: "touch",
          description: "Touch a watch",
          options: [
            {
              name: "--kind",
              description: "The file system event kind",
              args: { name: "kind", suggestions: ["any", "remove", "rename"] },
            },
          ],
          args: [
            { name: "watch", description: "The watch's ID or path" },
            {
              name: "paths",
              isVariadic: true,
              isOptional: true,
              description: "The paths to touch",
              template: "filepaths",
            },
          ],
        },
      ],
    },
    {
      name: "whoami",
      description: "Get the current user",
      options: [...locationArgs, ...printOptions],
    },
    {
      name: "write",
      description: "Write a blob",
      options: [...checkinCheckoutPointers, ...printOptions],
      args: { name: "bytes", isOptional: true },
    },
  ],
  options: [
    { name: ["-h", "--help"], description: "Print help", isPersistent: true },
    { name: ["-V", "--version"], description: "Print version" },
    {
      name: ["-c", "--config"],
      description: "The path to the config file",
      args: { name: "config", template: "filepaths" },
    },
    {
      name: ["-d", "--directory"],
      description: "Override the directory key in the config",
      args: { name: "directory", template: "folders" },
    },
    {
      name: ["-q", "--quiet"],
      description: "Whether to show progress and other helpful information",
      args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
      requiresSeparator: true,
    },
    {
      name: "--no-quiet",
      description: "Negate --quiet",
      args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
      requiresSeparator: true,
    },
    ...remoteOptions,
    {
      name: "--start",
      description: "Whether to start a local server if none is running",
      args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
      requiresSeparator: true,
    },
    {
      name: "--no-start",
      description: "Negate --start",
      args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
      requiresSeparator: true,
    },
    { name: "--token", args: { name: "token" } },
    {
      name: "--tracing",
      description: "Override the tracing filter",
      args: { name: "tracing" },
    },
    {
      name: ["-u", "--url"],
      description: "Override the HTTP listener URL in the config",
      args: { name: "url" },
    },
  ],
  args: {
    name: "reference",
    description:
      "Run a process directly: tangram <reference> [options] [-- args]",
    isOptional: true,
  },
};
export default completionSpec;
