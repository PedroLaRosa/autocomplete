// mise v2026.12.3 (GitHub "latest" release, 2026-12-04). Source: mise.usage.kdl
// at the v2026.12.3 tag (every command, alias, flag and arg), diffed against
// v2026.11.14's. Internal commands (`[internal]`, `__*`) are left out.
// ponytail: subcommands that re-declare a root persistent flag (-y, -j, -q,
// --raw...) rely on the root one; `run` completes task names, not each task's
// own args (those come from `mise tasks --usage` at runtime).

// Generators only run local list commands; version lists (ls-remote) hit the
// network, so tool@version args complete tool names only.
const parseJson = <T>(out: string, fallback: T): T => {
  try {
    return JSON.parse(out) as T;
  } catch {
    return fallback;
  }
};

// `--complete` output: one `name:description` per line, colons escaped as `\:`
const colonLines = (out: string): Fig.Suggestion[] =>
  out
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [name, description] = line
        .replace(/\\:/g, "\u0000")
        .split(":")
        .map((s) => s.replace(/\u0000/g, ":"));
      return { name, description };
    });

const lines = (out: string): Fig.Suggestion[] =>
  out
    .split("\n")
    .map((line) => line.trim().split(/\s+/)[0])
    .filter(Boolean)
    .map((name) => ({ name }));

const tasks: Fig.Generator = {
  script: ["mise", "tasks", "ls", "--json"],
  postProcess: (out) =>
    parseJson<{ name: string; aliases?: string[]; description?: string }[]>(
      out,
      []
    ).map(({ name, aliases = [], description }) => ({
      name: [name, ...aliases],
      description: description || "Task",
    })),
};

type Installed = Record<string, { version: string }[]>;
const installedScript = ["mise", "ls", "--installed", "--json"];

const installedTools: Fig.Generator = {
  script: installedScript,
  postProcess: (out) =>
    Object.keys(parseJson<Installed>(out, {})).map((name) => ({
      name,
      description: "Installed tool",
    })),
};

const installedToolVersions: Fig.Generator = {
  script: installedScript,
  postProcess: (out) =>
    Object.entries(parseJson<Installed>(out, {})).flatMap(
      ([tool, versions]) => [
        { name: tool, description: "Installed tool" },
        ...versions.map(({ version }) => ({
          name: `${tool}@${version}`,
          description: "Installed version",
        })),
      ]
    ),
};

// Built-in registry, read from the binary (no network)
const registryTools: Fig.Generator = {
  script: ["mise", "registry", "--complete"],
  postProcess: colonLines,
};

const settings: Fig.Generator = {
  script: ["mise", "settings", "--complete"],
  postProcess: colonLines,
};

const plugins: Fig.Generator = {
  script: ["mise", "plugins", "ls", "--core", "--user"],
  postProcess: lines,
};

const envKeys: Fig.Generator = {
  script: ["mise", "set", "--complete"],
  postProcess: lines,
};

const backends: Fig.Generator = {
  script: ["mise", "backends", "ls"],
  postProcess: lines,
};

// Flags shared by several commands
const all = (description = "List all settings"): Fig.Option => ({
  name: ["-a", "--all"],
  description,
});

const allowEnv = (
  description = "Allow a specific env var through (implies `--deny-env` for everything else)"
): Fig.Option => ({
  name: "--allow-env",
  description,
  isRepeatable: true,
  args: { name: "var" },
});

const allowNet: Fig.Option = {
  name: "--allow-net",
  description:
    "Allow network access only to HOST (not supported on any platform)",
  isRepeatable: true,
  args: { name: "host" },
};

const complete = (
  description = "Print all tools with descriptions for shell completions"
): Fig.Option => ({ name: "--complete", description, hidden: true });

const continueOnError = (
  description = "Continue running tasks even if one fails"
): Fig.Option => ({ name: ["-c", "--continue-on-error"], description });

const denyAll: Fig.Option = {
  name: "--deny-all",
  description: "Block reads, writes, network, and env vars",
};

const denyEnv = (
  description = "Block env var inheritance except PATH, HOME, USER, SHELL, TERM, COLORTERM, and LANG"
): Fig.Option => ({ name: "--deny-env", description });

const denyNet: Fig.Option = {
  name: "--deny-net",
  description: "Block all network access",
};

const denyRead = (
  description = "Block filesystem reads (system libraries and tool directories stay readable)"
): Fig.Option => ({ name: "--deny-read", description });

const denyUnix = (
  description = "Block connections to Unix sockets outside the sandbox (Linux 7.1 or later only)"
): Fig.Option => ({ name: "--deny-unix", description });

const denyWrite: Fig.Option = {
  name: "--deny-write",
  description:
    "Block filesystem writes except temporary and device paths (/tmp, /dev)",
};

const dryRun = (
  description = "Show what would change without changing anything"
): Fig.Option => ({ name: ["-n", "--dry-run"], description });

const dryRunCode = (
  description = "Like --dry-run, but exit with status 1 when anything needs installing"
): Fig.Option => ({ name: "--dry-run-code", description });

const env = (
  description = "Use mise.<ENV>.toml in the current directory, or .mise.<ENV>.toml if that exists"
): Fig.Option => ({
  name: ["-e", "--env"],
  description,
  args: { name: "env" },
});

const file = (
  description = "Config file to read, or a directory whose config file to read"
): Fig.Option => ({
  name: ["-f", "--file", "--path"],
  description,
  args: { name: "file", template: "filepaths" },
});

const force = (
  description = "Replace an existing file with the starter template when not opening the editor"
): Fig.Option => ({ name: ["-f", "--force"], description });

const freshEnv: Fig.Option = {
  name: "--fresh-env",
  description: "Bypass the environment cache and recompute the environment",
};

const from = (description = "Base image for the build"): Fig.Option => ({
  name: "--from",
  description,
  args: { name: "from" },
});

const fuzzy = (
  description = "Save the version as written, such as `24`"
): Fig.Option => ({ name: "--fuzzy", description });

const global = (description = "Use the global config file"): Fig.Option => ({
  name: ["-g", "--global"],
  description,
});

const hidden: Fig.Option = {
  name: "--hidden",
  description: "Show hidden tasks",
};

const includeGlobal: Fig.Option = {
  name: "--include-global",
  description: "Also package tools from the global and system configs",
};

const json = (description = "Output in JSON format"): Fig.Option => ({
  name: ["-J", "--json"],
  description,
});

const jsonExtended = (
  description = "Output in JSON format with sources"
): Fig.Option => ({ name: "--json-extended", description });

const label = (
  description = "Only checkpoints with this label"
): Fig.Option => ({ name: "--label", description, args: { name: "label" } });

const local = (
  description = "Write to the nearest project config instead of the global config"
): Fig.Option => ({ name: ["-l", "--local"], description });

const minimumReleaseAge = (
  description = "Only install versions released before a date or at least a duration ago"
): Fig.Option => ({
  name: "--minimum-release-age",
  description,
  args: { name: "age" },
});

const missing = (
  description = "Exit with status 1 if any LaunchAgent differs from the config (all are still listed)"
): Fig.Option => ({ name: "--missing", description });

const monorepo = (
  description = "Also run providers from every config root in `[monorepo].config_roots`"
): Fig.Option => ({ name: "--monorepo", description });

const mountPoint: Fig.Option = {
  name: "--mount-point",
  description: "Where tools install inside the image",
  args: { name: "mount_point" },
};

const noCache = (
  description = "Do not use the cache for remote tasks"
): Fig.Option => ({ name: "--no-cache", description });

const noDeps = (
  description = "Do not run `[deps]` providers that have `auto = true` before the tasks"
): Fig.Option => ({ name: "--no-deps", description });

const noHeader = (
  description = "Do not print the table header"
): Fig.Option => ({ name: "--no-header", description });

const noMise = (
  description = "Do not embed the running mise binary at /usr/local/bin/mise"
): Fig.Option => ({ name: "--no-mise", description });

const noTruncate: Fig.Option = {
  name: "--no-truncate",
  description: "Turn off --truncate",
};

const override = (
  description = "Read the global override file, `config.override.toml`"
): Fig.Option => ({
  name: "--override",
  description,
  exclusiveOn: ["--file", "--global", "--system"],
});

const owner = (
  description = "UID[:GID] to assign to every tar entry when building"
): Fig.Option => ({
  name: "--owner",
  description,
  args: { name: "uid[:gid]" },
});

const path = (
  description = "Only checkpoints where this path (or something under it) changed"
): Fig.Option => ({ name: "--path", description, args: { name: "path" } });

const pin = (
  description = "Save the exact version, such as `24.11.0`"
): Fig.Option => ({ name: "--pin", description });

const promptSecrets = (
  description = "Prompt securely for missing bootstrap secret inputs"
): Fig.Option => ({ name: "--prompt-secrets", description });

const prune = (
  description = "Also remove files that dotfile groups deployed but no active entry deploys now"
): Fig.Option => ({ name: "--prune", description });

const raw = (
  description = "Connect the tasks directly to stdin, stdout, and stderr instead of reading their output by line"
): Fig.Option => ({ name: ["-r", "--raw"], description });

const remove = (
  description = "Remove these tools from the global config"
): Fig.Option => ({
  name: "--remove",
  description,
  isRepeatable: true,
  args: { name: "tool", generators: registryTools },
});

const shell = (
  description = "Shell used to run TOML tasks that do not set their own `shell`"
): Fig.Option => ({
  name: ["-s", "--shell"],
  description,
  args: { name: "shell" },
});

const skipDeps = (
  description = "Run only the named tasks, not the tasks they depend on"
): Fig.Option => ({ name: "--skip-deps", description });

const skipDirty = (
  description = "Skip repositories with local changes instead of failing"
): Fig.Option => ({ name: "--skip-dirty", description });

const system = (description = "Read the system config file"): Fig.Option => ({
  name: "--system",
  description,
  exclusiveOn: ["--file", "--global"],
});

const tag = (
  description = "Only show tasks that have this tag; repeat to accept any of several"
): Fig.Option => ({
  name: "--tag",
  description,
  isRepeatable: true,
  args: { name: "tag" },
});

const truncate: Fig.Option = {
  name: "--truncate",
  description: "Truncate long terminal output to fit the available width",
};

const unmask: Fig.Option = {
  name: "--unmask",
  description: "Show the full unmasked token",
};

const update = (
  description = "Refresh package metadata and update repositories before applying"
): Fig.Option => ({ name: "--update", description });

const urls = (
  description = "Show each plugin's Git URL, ref, and commit"
): Fig.Option => ({ name: ["-u", "--urls"], description });

const write = (
  description = "Write to .devcontainer/devcontainer.json instead of printing"
): Fig.Option => ({ name: ["-w", "--write"], description });

// `mise bootstrap --only/--skip` parts, in the order bootstrap runs them
const bootstrapParts = [
  "plugins",
  "packages",
  "accounts",
  "files",
  "ssh",
  "services",
  "firewall",
  "compose",
  "repos",
  "dotfiles",
  "mise-shell-activate",
  "macos-defaults",
  "settings",
  "macos-launchd-agents",
  "macos-launchd-daemons",
  "linux-systemd-units",
  "user",
  "tools",
  "task",
  "final-hook",
];

const forceRestart = (
  description = "Skip `restart_when` checks: restart services that need it without waiting"
): Fig.Option => ({ name: "--force-restart", description });

const pullDir = (
  description = "Directory pull mode uses (see `install --dir`)"
): Fig.Option => ({
  name: "--dir",
  description,
  args: { name: "dir", template: "folders" },
});

const rollingConflicts = [
  "--no-rolling",
  "--parallel",
  "--max-failures",
  "--fail-fast",
];

const remoteTargets: Fig.Arg = {
  name: "target",
  description: "Inventory host names from `[bootstrap.remote.hosts]`",
  isOptional: true,
  isVariadic: true,
};

const dotfiles: Fig.Subcommand = {
  name: ["dotfiles", "dot"],
  description: "Deploy, track, and sync dotfiles",
  requiresSubcommand: true,
  subcommands: [
    {
      name: "add",
      description:
        "Start deploying a file, or copy its edits back to the source",
      options: [
        {
          name: "--changed",
          description:
            "Update the sources of every changed file managed in copy mode",
        },
        force("Overwrite existing sources without prompting"),
        {
          name: ["-g", "--global"],
          description: "Write to the global config (the default)",
          exclusiveOn: ["--local", "--path"],
        },
        {
          name: ["-l", "--local"],
          description:
            "Write to the project config instead of the global config",
          exclusiveOn: ["--global", "--path"],
        },
        {
          name: ["-m", "--mode"],
          description:
            "Mode for a target that is not managed yet: symlink, symlink-each, copy, or template (default: the `dotfiles.default_mode` setting)",
          args: { name: "mode" },
        },
        dryRun("Print the config and source changes without writing anything"),
        {
          name: "--no-apply",
          description: "Add the entry without applying it",
        },
        {
          name: ["-p", "--path"],
          description: "Write to this config file or directory",
          exclusiveOn: ["--global", "--local"],
          args: { name: "path" },
        },
        {
          name: ["-s", "--source"],
          description: "Source path to use for a single target",
          args: { name: "path" },
        },
        promptSecrets(
          "Prompt for `[bootstrap.secrets]` values that templates need and the environment does not set"
        ),
        {
          name: "--group",
          description: "Capture into the tree of this dotfile group",
          exclusiveOn: ["--source"],
          args: { name: "name" },
        },
      ],
      args: {
        name: "target",
        description: "Targets to add or update",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "apply",
      description: "Link, copy, and render `[dotfiles]` entries into place",
      options: [
        force(
          "Overwrite existing files that conflict with whole-file dotfile entries"
        ),
        dryRun("Print the actions that would run without writing anything"),
        prune(),
        promptSecrets(
          "Prompt for `[bootstrap.secrets]` values that templates need and the environment does not set"
        ),
      ],
      args: {
        name: "target",
        description: "Only apply these targets",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "capture",
      description: "Run a command and save tracked files before and after it",
      options: [label("Describe this operation in history")],
      args: {
        name: "command",
        description: "Command and arguments to run, after --",
        isVariadic: true,
        isCommand: true,
      },
    },
    {
      name: "conflicts",
      description: "Compare both sides of a sync conflict",
      options: [
        {
          name: "--difftool",
          description:
            "Open the comparison in Git's configured diff or merge tool",
        },
        {
          name: "--tool",
          description:
            "Use this Git diff tool instead of the configured default",
          dependsOn: ["--difftool"],
          args: { name: "tool", generators: registryTools },
        },
      ],
      args: {
        name: "path",
        description: "Only inspect these conflicted paths",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "diff",
      description: "Show what `mise dot apply` would change",
      options: [
        promptSecrets(
          "Prompt for `[bootstrap.secrets]` values that templates need and the environment does not set"
        ),
      ],
      args: {
        name: "target",
        description: "Only show these targets",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "edit",
      description: "Open a dotfile's source in your editor",
      options: [
        {
          name: "--apply",
          description: "Apply this target after the editor exits",
        },
        {
          name: ["-m", "--mode"],
          description:
            "Mode to use if the target is not managed yet: symlink, symlink-each, copy, or template (default: the `dotfiles.default_mode` setting)",
          args: { name: "mode" },
        },
        {
          name: ["-s", "--source"],
          description: "Source path to use if the target is not yet managed",
          args: { name: "path" },
        },
        {
          name: "--group",
          description:
            "Dotfile group whose tree holds the target, when several groups deploy into its directory",
          exclusiveOn: ["--source"],
          args: { name: "name" },
        },
        promptSecrets(
          "Prompt for `[bootstrap.secrets]` values that templates need and the environment does not set"
        ),
      ],
      args: { name: "target", description: "Target to edit" },
    },
    {
      name: "exclude",
      description: "Never save paths matching a glob",
      args: {
        name: "glob",
        description: "A glob such as `~/.config/hypr/plugins/**`",
      },
    },
    {
      name: "files",
      description: "List a directory's files and whether each one is tracked",
      options: [
        {
          name: ["-r", "--recursive"],
          description:
            "List files in subdirectories too, instead of one row per subdirectory",
        },
        { name: "--tracked", description: "Only show what is tracked" },
        {
          name: "--untracked",
          description: "Only show what holds nothing tracked",
        },
        json(),
      ],
      args: {
        name: "path",
        description:
          "The directory or file to list; defaults to the current directory",
        isOptional: true,
      },
    },
    {
      name: "history",
      description: "Browse saved versions of your tracked files",
      subcommands: [
        {
          name: "describe",
          description: "Set the description of a checkpoint",
          args: [
            {
              name: "ref",
              description:
                "Numeric checkpoint ID, `latest`, `latest~N`, or `commit:<sha>`",
            },
            { name: "text", description: "The new description" },
          ],
        },
        {
          name: "diff",
          description: "Compare checkpoints, or your files against one",
          options: [
            {
              name: "--operation",
              description:
                "Compare an operation with the checkpoint it saved before it ran",
            },
            {
              name: ["-p", "--patch"],
              description: "Print the full patch instead of a per-file summary",
            },
            path("Restrict to one path (a file or a directory)"),
            {
              name: "--exit-code",
              description: "Exit 1 when the two sides differ",
            },
          ],
          args: [
            {
              name: "a",
              description:
                "Numeric checkpoint ID, `latest`, `latest~N`, or `commit:<sha>`",
              isOptional: true,
            },
            {
              name: "b",
              description:
                "Compare `A` with this checkpoint instead of its predecessor",
              isOptional: true,
            },
          ],
        },
        {
          name: ["ls", "list"],
          description: "List checkpoints, newest first",
          options: [
            json(),
            {
              name: ["-n", "--limit"],
              description: "Show at most this many checkpoints (0 for all)",
              args: { name: "limit", default: "20" },
            },
            path(),
            {
              name: "--trigger",
              description:
                "Only checkpoints with this trigger, such as edit, save, agent, bootstrap, apply, rollback, or undo",
              args: { name: "trigger" },
            },
            label(),
            {
              name: "--pending",
              description:
                "Only checkpoints recorded by operations that did not finish",
            },
          ],
        },
        {
          name: "purge",
          description: "Erase a path's saved versions from history",
          options: [
            dryRun(),
            {
              name: "--backup",
              description:
                "Keep the replaced history in the repository under `refs/mise/purge-backup/`",
            },
            {
              name: "--keep-objects",
              description:
                "Leave the replaced objects on disk instead of deleting them",
            },
          ],
          args: {
            name: "path",
            description: "Files or directories to erase from history",
            isVariadic: true,
          },
        },
        {
          name: "show",
          description:
            "Show a checkpoint: its trigger, changes, and operation journal",
          options: [
            json(),
            { name: "--files", description: "List every file in the snapshot" },
            path(
              "Resolve `latest~N` among the checkpoints where this path changed"
            ),
          ],
          args: {
            name: "ref",
            description:
              "Numeric checkpoint ID, `latest` (the default), `latest~N`, or `commit:<sha>`",
            isOptional: true,
          },
        },
      ],
      options: [
        json(),
        {
          name: ["-n", "--limit"],
          description: "Show at most this many checkpoints (0 for all)",
          args: { name: "limit", default: "20" },
        },
        path(),
        {
          name: "--trigger",
          description:
            "Only checkpoints with this trigger, such as edit, save, agent, bootstrap, apply, rollback, or undo",
          args: { name: "trigger" },
        },
        label(),
        {
          name: "--pending",
          description:
            "Only checkpoints recorded by operations that did not finish",
        },
      ],
    },
    {
      name: "include",
      description: "Stop excluding paths matching a glob",
      args: {
        name: "glob",
        description: "The glob as written by `mise dot exclude`",
      },
    },
    { name: "notify", description: "Send a test desktop notification" },
    {
      name: "origin",
      description: "Show, connect, or disconnect the origin repository",
      subcommands: [
        {
          name: "set",
          description: "Connect an origin repository",
          options: [
            {
              name: "--branch",
              description:
                "The branch to sync (default: the repository's default branch)",
              args: { name: "branch" },
            },
            {
              name: "--sync",
              description:
                "How to sync with the repository: sync, fetch-only, or manual",
              args: { name: "mode" },
            },
          ],
          args: {
            name: "url",
            description:
              "The repository URL (any Git URL; use a private repository)",
          },
        },
      ],
      options: [
        {
          name: "--remove",
          description:
            "Disconnect the origin by removing `[history.origin]`; local checkpoints and fetched history stay",
        },
      ],
    },
    {
      name: "paths",
      description: "List tracked paths and how they are saved",
      options: [
        json(),
        {
          name: "--preview",
          description:
            "List the files that tracking this path would save, without tracking it",
          args: { name: "path" },
        },
        {
          name: "--noisy",
          description:
            "List the paths the watcher found changing constantly and saves less often",
        },
      ],
    },
    {
      name: "pull",
      description: "Write fetched changes from other machines to tracked files",
      options: [
        dryRun("Show the plan without changing anything"),
        {
          name: "--take-remote",
          description: "Resolve a conflict with the origin's version",
          isRepeatable: true,
          args: { name: "path" },
        },
        {
          name: "--keep-local",
          description:
            "Resolve a conflict by keeping this machine's version; the next sync pushes it",
          isRepeatable: true,
          args: { name: "path" },
        },
        {
          name: "--take-remote-all",
          description:
            "Resolve every remaining conflict with the origin's version",
          exclusiveOn: ["--keep-local-all"],
        },
        {
          name: "--keep-local-all",
          description:
            "Resolve every remaining conflict by keeping this machine's version",
          exclusiveOn: ["--take-remote-all"],
        },
      ],
    },
    {
      name: "recover",
      description: "Recover an interrupted dotfile operation",
      options: [
        {
          name: "--keep-current",
          description:
            "Keep the files on disk instead of restoring the recovery copies",
        },
      ],
      args: {
        name: "operation",
        description:
          "The operation's checkpoint ID (see `mise dot history --pending`) or a unique prefix of its UUID",
        isOptional: true,
      },
    },
    {
      name: "rollback",
      description: "Return files to the version a checkpoint holds",
      options: [
        {
          name: "--to",
          description:
            "The checkpoint to roll back to: numeric ID, `latest`, `latest~N`, or `commit:<sha>`",
          args: { name: "ref" },
        },
        {
          name: "--all",
          description: "With `--to`, restore everything the checkpoint covers",
        },
        dryRun("Show the plan without changing anything"),
        {
          name: "--force",
          description:
            "Replace a path whose type changed (file, symlink, directory)",
        },
      ],
      args: {
        name: "path",
        description: "Paths to roll back (files or directories)",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "save",
      description: "Save a checkpoint of the tracked files now",
      options: [
        {
          name: ["-d", "--description"],
          description: "A description for the checkpoint",
          args: { name: "text" },
        },
        {
          name: "--trigger",
          description:
            "Record the checkpoint as a save, agent, or update checkpoint",
          args: { name: "trigger", default: "save" },
        },
        {
          name: "--task",
          description:
            "The ID of the task an agent is working on, recorded with the checkpoint",
          args: { name: "id" },
        },
        {
          name: "--label",
          description: "A label to find the checkpoint by later",
          isRepeatable: true,
          args: { name: "label" },
        },
        {
          name: "--best-effort",
          description:
            "Warn instead of failing when the checkpoint cannot be written",
        },
        {
          name: "--re-encrypt",
          description:
            "Re-encrypt every saved encrypted file to the current recipients",
        },
      ],
      args: {
        name: "path",
        description: "Paths to save; every one must be tracked",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: ["status", "ls"],
      description: "Show the state of your dotfiles and their history",
      options: [
        truncate,
        noTruncate,
        json(),
        missing(
          "Exit with code 1 if any dotfile is not in its desired state (missing, source missing, or differs)"
        ),
        promptSecrets(
          "Prompt for `[bootstrap.secrets]` values that templates need and the environment does not set"
        ),
      ],
      args: {
        name: "target",
        description: "Only show these targets",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "sync",
      description: "Push saved checkpoints and fetch incoming changes",
      options: [
        { name: "--fetch-only", description: "Fetch without pushing" },
        {
          name: "--allow-plaintext-history",
          description:
            "Allow pushing older unencrypted versions of files that are now encrypted, and versions that look like they contain secrets",
        },
        {
          name: "--best-effort",
          description: "Warn instead of failing when the origin is unreachable",
        },
      ],
    },
    {
      name: "track",
      description: "Track a file or directory in place",
      options: [
        {
          name: "--os",
          description:
            "Declare a variant for this platform (macos, linux, linux/arm64, …)",
          args: { name: "os" },
        },
        {
          name: "--profile",
          description:
            "Declare a variant for this config environment (`MISE_ENV` or `-E`)",
          args: { name: "profile" },
        },
        {
          name: "--local",
          description:
            "Keep this file's history on this machine only; it is never shared",
        },
        {
          name: "--machine",
          description:
            "Keep a separate stream on every machine, never applied on another",
        },
        {
          name: "--no-autosave",
          description:
            "Save only on `mise dot save <path>`, never automatically",
        },
        {
          name: "--encrypt",
          description:
            "Encrypt contents before saving them to history (requires `[history.encryption] recipients`)",
        },
        {
          name: "--allow-plaintext",
          description:
            "Save an explicitly tracked credential-named file in plaintext",
        },
        dryRun(
          "Show what each path expands to (files, size, what is left out) without tracking it"
        ),
      ],
      args: {
        name: "path",
        description:
          "Paths to track (a relative path starts from the current directory)",
        isVariadic: true,
      },
    },
    {
      name: "unapply",
      description: "Remove files that `mise dot apply` deployed",
      options: [
        force("Remove modified or otherwise ambiguous managed files and lines"),
        dryRun("Print the actions that would run without writing anything"),
        {
          name: "--group",
          description:
            "Only unapply the files of this dotfile group, even one that is no longer selected or declared",
          isRepeatable: true,
          args: { name: "name" },
        },
        promptSecrets(
          "Prompt for `[bootstrap.secrets]` values that templates need and the environment does not set"
        ),
      ],
      args: {
        name: "target",
        description: "Only unapply these targets",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "undo",
      description: "Reverse the tracked-file changes from an operation",
      options: [dryRun("Show the plan without changing anything")],
      args: {
        name: "ref",
        description:
          "The operation's checkpoint: numeric ID, `latest`, `latest~N`, or `commit:<sha>`",
        isOptional: true,
      },
    },
    {
      name: "untrack",
      description: "Stop tracking a file or directory",
      args: {
        name: "path",
        description: "Paths to stop tracking",
        isVariadic: true,
      },
    },
    {
      name: "watch",
      description: "Save tracked files as they change",
      options: [
        {
          name: "--once",
          description: "Rescan and sync once, then exit (for timers and cron)",
        },
        json("Print one JSON object per line instead of log lines"),
      ],
    },
  ],
  options: [
    {
      name: "--local",
      description:
        'Work on this machine\'s local-only history (`mode = "track-local"`), which is never shared',
    },
  ],
};

// `mise tasks` with no subcommand takes the same flags as `mise tasks ls`
const tasksLsOptions: Fig.Option[] = [
  global("Only show global tasks"),
  json(),
  {
    name: ["-l", "--local"],
    description: "Deprecated alias for --no-global",
    deprecated: true,
  },
  { name: "--no-global", description: "Only show non-global tasks" },
  {
    name: "--include-global",
    description:
      "Show global tasks alongside the project's tasks, even when `task.ls_global` is `false`",
  },
  { name: ["-x", "--extended"], description: "Show all columns" },
  all(
    "Include tasks from every project in the monorepo, not only the current directory's hierarchy"
  ),
  complete("Display tasks for usage completion"),
  {
    name: "--complete-word",
    description:
      "The word being completed, so `--complete` offers only the spellings that fit it",
    hidden: true,
    args: { name: "word" },
  },
  hidden,
  {
    name: "--name-only",
    description:
      "Print only task names, one per line (for fzf and similar tools)",
    exclusiveOn: ["--json", "--extended", "--usage"],
  },
  tag(),
  noHeader(),
  {
    name: "--sort",
    description: "Column to sort by (default: name)",
    args: {
      name: "column",
      suggestions: ["name", "alias", "description", "source"],
    },
  },
  {
    name: "--sort-order",
    description: "Sort direction (default: asc)",
    args: { name: "sort_order", suggestions: ["asc", "desc"] },
  },
  { name: "--usage", hidden: true },
];

const completionSpec: Fig.Spec = {
  name: "mise",
  description: "Dev tools, env vars, and tasks in one CLI",
  subcommands: [
    {
      name: "activate",
      description: "Print the script to activate mise in an interactive shell",
      options: [
        {
          name: ["-s", "--shell"],
          description: "Shell type to generate the script for",
          hidden: true,
          args: {
            name: "shell",
            suggestions: [
              "bash",
              "elvish",
              "fish",
              "nu",
              "xonsh",
              "zsh",
              { name: ["pwsh", "powershell"] },
            ],
          },
        },
        {
          name: "--no-hook-env",
          description: "Do not run hook-env automatically",
        },
        {
          name: "--shims",
          description:
            "Put the shims directory on PATH instead of updating PATH at each prompt",
        },
        {
          name: "--status",
          description:
            'Show "mise: <TOOL>@<VERSION>" message when changing directories',
          hidden: true,
        },
      ],
      args: {
        name: "shell_type",
        description: "Shell type to generate the script for",
        isOptional: true,
        suggestions: [
          "bash",
          "elvish",
          "fish",
          "nu",
          "xonsh",
          "zsh",
          { name: ["pwsh", "powershell"] },
        ],
      },
    },
    {
      name: ["tool-alias", "alias", "aliases"],
      description: "Manage tool backend and version aliases",
      subcommands: [
        {
          name: "get",
          description: "Show the version a tool's version alias stands for",
          args: [
            {
              name: "tool",
              description: "The tool to show the alias for",
              generators: registryTools,
            },
            { name: "alias", description: "The alias to show" },
          ],
        },
        {
          name: ["ls", "list"],
          description: "List tool version aliases",
          options: [noHeader()],
          args: {
            name: "tool",
            description: "Only show aliases for this tool",
            isOptional: true,
            generators: registryTools,
          },
        },
        {
          name: ["set", "add", "create"],
          description:
            "Set a backend alias or a version alias in the global config",
          args: [
            {
              name: "tool",
              description: "The tool to alias",
              generators: registryTools,
            },
            {
              name: "alias",
              description:
                "The version alias to set, or the backend when VALUE is omitted",
            },
            {
              name: "value",
              description: "The version request the alias stands for",
              isOptional: true,
            },
          ],
        },
        {
          name: ["unset", "rm", "remove", "delete", "del"],
          description:
            "Remove a backend alias or a version alias from the global config",
          args: [
            {
              name: "tool",
              description: "The tool to remove the alias from",
              generators: registryTools,
            },
            {
              name: "alias",
              description:
                "The version alias to remove; omit it to remove the backend alias",
              isOptional: true,
            },
          ],
        },
      ],
      options: [
        {
          name: ["-p", "--tool"],
          description: "Filter aliases by tool",
          args: { name: "tool", generators: registryTools },
        },
        noHeader(),
      ],
    },
    {
      name: "audit",
      description: "Check tool versions for known vulnerabilities",
      options: [
        json("Output in JSON format, the same as `--format json`"),
        {
          name: "--format",
          description: "Output format (default: table)",
          args: { name: "format", suggestions: ["table", "json", "sarif"] },
        },
        {
          name: "--monorepo",
          description:
            "Also check the tools of every config root in `[monorepo].config_roots`",
        },
        {
          name: "--no-global",
          description:
            "Skip tools from global and system configs and `MISE_<TOOL>_VERSION` environment variables",
        },
        noHeader(),
      ],
      args: {
        name: "tool@version",
        description: "Tools to check, such as `node` or `node@20`",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: ["backends", "b", "backend", "backend-list"],
      description: "Manage backends",
      subcommands: [
        { name: ["ls", "list"], description: "List built-in backends" },
        {
          name: "switch",
          description:
            "Switch tools to the backend the registry now installs them from",
          options: [
            dryRun(
              "Show what would switch without changing the lockfile or installs"
            ),
            global(
              "Switch tools in the global config's lockfile instead of the project's"
            ),
          ],
          args: {
            name: "tool@version",
            description: "Tools to switch",
            isOptional: true,
            isVariadic: true,
            generators: registryTools,
          },
        },
      ],
    },
    {
      name: "bin-paths",
      description: "List the bin directories of the active tools",
      options: [
        {
          name: "--bin-names",
          description: "Print executable names instead of bin directories",
        },
        json(
          "Print executables as JSON objects with `name`, `path`, and `symlink` (implies --bin-names)"
        ),
      ],
      args: {
        name: "tool@version",
        description: "Only list these tools, such as `ruby@3`",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: ["bootstrap", "bs"],
      description: "Set up this machine from your mise config",
      subcommands: [
        {
          name: "accounts",
          description: "Manage Linux and macOS users and groups",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Create, update, or remove the configured Linux and macOS users and groups",
              options: [dryRun()],
            },
            {
              name: "status",
              description:
                "Show the state of the configured Linux and macOS users and groups",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any account differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        {
          name: "config-roots",
          description:
            "Show non-composed bootstrap declarations in each selected configuration root (deprecated)",
          deprecated: true,
          hidden: true,
          options: [json()],
        },
        {
          name: "compose",
          description:
            "Manage Docker Compose projects from `[bootstrap.compose]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Apply Docker Compose projects from `[bootstrap.compose]`",
              options: [dryRun()],
            },
            {
              name: "status",
              description:
                "Show the state of Docker Compose projects from `[bootstrap.compose]`",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any Compose project differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        { ...dotfiles, name: "dotfiles", hidden: true },
        {
          name: "files",
          description:
            "Manage system files and directories declared in `[bootstrap]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Create, update, or remove the configured system files and directories",
              options: [dryRun(), promptSecrets()],
            },
            {
              name: "status",
              description:
                "Show the state of the configured system files and directories",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any file or directory differs from the config (all are still listed)"
                ),
                promptSecrets(),
              ],
            },
          ],
        },
        {
          name: "firewall",
          description:
            "Manage the host firewall from `[bootstrap.linux.firewall]` or `[bootstrap.macos.firewall]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Apply the firewall from `[bootstrap.linux.firewall]` or `[bootstrap.macos.firewall]`",
              options: [dryRun()],
            },
            {
              name: "status",
              description:
                "Show the state of the firewall from `[bootstrap.linux.firewall]` or `[bootstrap.macos.firewall]`",
              options: [
                json(),
                missing(
                  "Exit with status 1 if the firewall differs from the config"
                ),
              ],
            },
          ],
        },
        {
          name: "launchd",
          description:
            "Manage macOS LaunchAgents (use `mise bootstrap macos launchd-agents`)",
          hidden: true,
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Install and load LaunchAgents from `[bootstrap.macos.launchd.agents]`",
              hidden: true,
              options: [dryRun(), forceRestart()],
            },
            {
              name: "status",
              description: "Show the state of the configured LaunchAgents",
              hidden: true,
              options: [json(), missing()],
            },
          ],
        },
        {
          name: "linux",
          description:
            "Manage systemd user units from `[bootstrap.linux.systemd.units]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: ["systemd-units", "systemd"],
              description:
                "Manage systemd user units from `[bootstrap.linux.systemd.units]`",
              requiresSubcommand: true,
              subcommands: [
                {
                  name: "apply",
                  description:
                    "Install and start the configured systemd user units",
                  options: [dryRun(), forceRestart()],
                },
                {
                  name: "status",
                  description:
                    "Show the state of the configured systemd user units",
                  options: [
                    json(),
                    missing(
                      "Exit with status 1 if any unit differs from the config (all are still listed)"
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          name: "macos",
          description:
            "Manage macOS preferences, LaunchAgents, LaunchDaemons, and the Xcode Command Line Tools",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "command-line-tools",
              description:
                "Install the Xcode Command Line Tools without the GUI dialog",
              requiresSubcommand: true,
              subcommands: [
                {
                  name: "apply",
                  description:
                    "Install the Xcode Command Line Tools if they are missing",
                  options: [dryRun()],
                },
                {
                  name: "status",
                  description:
                    "Show whether the Xcode Command Line Tools are installed",
                  options: [
                    json(),
                    missing(
                      "Exit with status 1 if the tools are not installed"
                    ),
                  ],
                },
              ],
            },
            {
              name: "defaults",
              description:
                "Manage macOS preferences such as Dock, Finder, and keyboard settings",
              requiresSubcommand: true,
              subcommands: [
                {
                  name: "apply",
                  description: "Write the configured macOS preferences",
                  options: [dryRun()],
                },
                {
                  name: "status",
                  description:
                    "Show the state of the configured macOS preferences",
                  options: [
                    json(),
                    missing(
                      "Exit with status 1 if any preference differs from the config (all are still listed)"
                    ),
                  ],
                },
              ],
            },
            {
              name: ["launchd-agents", "launchd"],
              description:
                "Manage macOS LaunchAgents from `[bootstrap.macos.launchd.agents]`",
              requiresSubcommand: true,
              subcommands: [
                {
                  name: "apply",
                  description:
                    "Install and load LaunchAgents from `[bootstrap.macos.launchd.agents]`",
                  options: [dryRun(), forceRestart()],
                },
                {
                  name: "status",
                  description: "Show the state of the configured LaunchAgents",
                  options: [json(), missing()],
                },
              ],
            },
            {
              name: "launchd-daemons",
              description:
                "Manage macOS LaunchDaemons from `[bootstrap.macos.launchd.daemons]`",
              requiresSubcommand: true,
              subcommands: [
                {
                  name: "apply",
                  description:
                    "Install and load LaunchDaemons from `[bootstrap.macos.launchd.daemons]`",
                  options: [dryRun(), forceRestart()],
                },
                {
                  name: "status",
                  description: "Show the state of the configured LaunchDaemons",
                  options: [
                    json(),
                    missing(
                      "Exit with status 1 if any LaunchDaemon differs from the config (all are still listed)"
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          name: "macos-defaults",
          description:
            "Manage macOS preferences (use `mise bootstrap macos defaults`)",
          hidden: true,
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description: "Write the configured macOS preferences",
              hidden: true,
              options: [dryRun()],
            },
            {
              name: "status",
              description: "Show the state of the configured macOS preferences",
              hidden: true,
              options: [
                json(),
                missing(
                  "Exit with status 1 if any preference differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        {
          name: ["mise-shell-activate", "shell"],
          description:
            "Manage mise shell activation from `[bootstrap.mise_shell_activate]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Write mise activation into the configured shell startup files",
              options: [dryRun()],
            },
            {
              name: "status",
              description: "Show the state of the configured shell activation",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any shell activation differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        {
          name: "packages",
          description: "Manage packages from `[bootstrap.packages]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: ["apply", "i", "install"],
              description:
                "Install or remove packages to match `[bootstrap.packages]`",
              options: [
                {
                  name: ["-m", "--manager"],
                  description:
                    "Only apply packages for this built-in or plugin manager",
                  args: { name: "manager" },
                },
                dryRun(),
                update(
                  "Refresh package manager metadata first, where the manager supports it"
                ),
              ],
              args: {
                name: "package",
                description:
                  "Packages as `manager:package`; defaults to every package in `[bootstrap.packages]`",
                isOptional: true,
                isVariadic: true,
              },
            },
            {
              name: "brew",
              description:
                "Manage Homebrew tap URLs in `[bootstrap.brew.taps]`",
              requiresSubcommand: true,
              subcommands: [
                {
                  name: "tap",
                  description:
                    "Add a Homebrew tap URL to the global `[bootstrap.brew.taps]`",
                  options: [
                    local(
                      "Write to the local config instead of the global config"
                    ),
                    dryRun("Show the config change without writing it"),
                    {
                      name: ["-p", "--path", "--file"],
                      description: "Write to this config file or directory",
                      exclusiveOn: ["--local"],
                      args: { name: "path" },
                    },
                  ],
                  args: [
                    { name: "tap", description: "Tap name, e.g. `owner/repo`" },
                    {
                      name: "url",
                      description:
                        "GitHub URL of the tap; defaults to `https://github.com/<owner>/homebrew-<repo>.git`",
                      isOptional: true,
                    },
                  ],
                },
                {
                  name: ["untap", "remove", "rm"],
                  description:
                    "Remove Homebrew tap URLs from `[bootstrap.brew.taps]`",
                  options: [
                    local(
                      "Write to the local config instead of the global config"
                    ),
                    dryRun("Show the config change without writing it"),
                    {
                      name: ["-p", "--path", "--file"],
                      description: "Write to this config file or directory",
                      exclusiveOn: ["--local"],
                      args: { name: "path" },
                    },
                  ],
                  args: {
                    name: "taps",
                    description: "Tap names, e.g. `owner/repo`",
                    isVariadic: true,
                  },
                },
              ],
            },
            {
              name: "export",
              description:
                "Print the configured `nix:` packages as a NixOS module",
              options: [
                {
                  name: "--format",
                  description: "Output format",
                  isRequired: true,
                  args: { name: "format", suggestions: [] },
                },
              ],
            },
            {
              name: "import",
              description:
                "Record installed Homebrew formulae in `[bootstrap.packages]`",
              options: [
                {
                  name: ["-e", "--env"],
                  description:
                    "Write to the config file for this environment (mise.<ENV>.toml)",
                  exclusiveOn: ["--global", "--path"],
                  args: { name: "env" },
                },
                {
                  name: ["-g", "--global"],
                  description:
                    "Write to the global config (~/.config/mise/config.toml)",
                  exclusiveOn: ["--env", "--path"],
                },
                {
                  name: ["-m", "--manager"],
                  description: "Package manager to import from",
                  args: { name: "manager", default: "brew", suggestions: [] },
                },
                {
                  name: "--all",
                  description:
                    "Import every linked formula, including dependencies",
                },
                dryRun(
                  "Show the entries that would be written without writing them"
                ),
                {
                  name: ["-p", "--path", "--file"],
                  description: "Write to this config file or directory",
                  exclusiveOn: ["--global"],
                  args: { name: "path" },
                },
              ],
            },
            {
              name: "prune",
              description: "Uninstall packages that no config declares",
              options: [
                {
                  name: ["-m", "--manager"],
                  description:
                    "Package manager to prune: `brew`, `brew-cask`, or a package plugin",
                  args: { name: "manager", default: "brew" },
                },
                dryRun("Show what would be removed without removing anything"),
                {
                  name: "--force",
                  description:
                    "Remove `brew-cask` casks that mise installed even when it cannot prove they are unchanged, such as self-updating apps or casks with install scripts",
                },
              ],
            },
            {
              name: ["status", "ls", "list"],
              description:
                "Show the state of packages from `[bootstrap.packages]`",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any package differs from the config (all are still listed)"
                ),
              ],
            },
            {
              name: ["upgrade", "up"],
              description:
                "Upgrade installed packages from `[bootstrap.packages]`",
              options: [
                {
                  name: ["-m", "--manager"],
                  description:
                    "Only upgrade packages for this built-in or plugin manager",
                  args: { name: "manager" },
                },
                dryRun(),
              ],
              args: {
                name: "package",
                description:
                  "Packages as `manager:package`; defaults to every package in `[bootstrap.packages]`",
                isOptional: true,
                isVariadic: true,
              },
            },
            {
              name: ["use", "u"],
              description:
                "Add packages to `[bootstrap.packages]` and install them",
              options: [
                {
                  name: ["-e", "--env"],
                  description:
                    "Write to the config file for this environment (mise.<ENV>.toml)",
                  exclusiveOn: ["--global", "--path"],
                  args: { name: "env" },
                },
                global(
                  "Write to the global config (~/.config/mise/config.toml) instead of the local one"
                ),
                dryRun(
                  "Show what would change without writing config or installing"
                ),
                {
                  name: ["-p", "--path", "--file"],
                  description: "Write to this config file or directory",
                  exclusiveOn: ["--global"],
                  args: { name: "path" },
                },
                {
                  name: "--no-install",
                  description:
                    "Write the package declarations without checking or installing packages",
                },
              ],
              args: {
                name: "package",
                description: "Packages in `manager:package[@version]` form",
                isVariadic: true,
              },
            },
            {
              name: "where",
              description:
                "Print the `opt` path of an installed Homebrew formula",
              args: {
                name: "package",
                description:
                  "Formula to locate, as `brew:<formula>` or `brew:<owner>/<tap>/<formula>`",
              },
            },
          ],
        },
        {
          name: "plan",
          description: "Show what applying bootstrap resources would change",
          options: [
            json("Output a stable machine-readable plan in JSON format"),
            {
              name: "--detailed-exitcode",
              description:
                "Exit 0 if nothing would change, 2 if something would, 1 on errors or unknown state",
            },
            promptSecrets(),
            {
              name: "--unprivileged",
              description:
                "Never ask for a sudo password; report state only root can read as unknown",
            },
          ],
        },
        {
          name: "plugins",
          description:
            "Manage package manager plugins declared in `[bootstrap.plugins]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Install package manager plugins declared in `[bootstrap.plugins]`",
              options: [
                dryRun(
                  "Show which plugins would be installed without installing them"
                ),
              ],
            },
            {
              name: "status",
              description:
                "Show whether declared package manager plugins are installed",
              options: [
                missing(
                  "Exit with status 1 if a declared plugin is not installed"
                ),
              ],
            },
          ],
        },
        {
          name: "pull",
          description:
            "Keep this host converged with a configuration repository, as root",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "install",
              description:
                "Pin a repository and its signers, and install the service that applies it",
              options: [
                {
                  name: "--repo",
                  description:
                    "The repository to apply: an HTTPS or SSH URL, or a local path",
                  args: { name: "git_url" },
                },
                {
                  name: "--ref",
                  description:
                    "The branch to follow, or a full ref such as `refs/tags/live`",
                  args: { name: "ref" },
                },
                {
                  name: "--allowed-signers",
                  description:
                    "File of SSH keys allowed to sign applied commits",
                  args: { name: "file", template: "filepaths" },
                },
                {
                  name: ["-E", "--env"],
                  description:
                    "Config environments for the bootstrap, as `MISE_ENV`; repeat or separate with commas",
                  isRepeatable: true,
                  exclusiveOn: ["--no-env"],
                  args: { name: "env" },
                },
                {
                  name: "--no-env",
                  description:
                    "Clear the pinned environments, so the host's own miserc chooses",
                },
                {
                  name: "--interval",
                  description:
                    "How often to fetch, such as `30m` or `1h` (at least one minute)",
                  args: { name: "duration" },
                },
                {
                  name: "--mise-bin",
                  description: "The mise executable the service runs",
                  args: { name: "path", template: "filepaths" },
                },
                {
                  name: "--user",
                  description:
                    "The account the bootstrap acts for, such as the one that owns Homebrew",
                  exclusiveOn: ["--no-user"],
                  args: { name: "name" },
                },
                {
                  name: "--no-user",
                  description:
                    "Clear the pinned account, so root acts for itself",
                },
                {
                  name: "--self-update",
                  description: "Keep the mise executable at the newest release",
                },
                {
                  name: "--no-self-update",
                  description: "Stop updating the mise executable",
                },
                {
                  name: "--self-update-interval",
                  description:
                    "How often `--self-update` checks for a new release without a new commit",
                  args: { name: "duration" },
                },
                pullDir("Directory for the pin, state, log and checkout"),
                {
                  name: "--no-service",
                  description:
                    "Write the pin, but no service; run `mise bootstrap pull run` yourself",
                },
                dryRun("Show what would be written without writing it"),
              ],
            },
            {
              name: "run",
              description: "Fetch, verify and apply the pinned repository once",
              options: [
                pullDir(),
                {
                  name: "--force",
                  description:
                    "Apply even when the commit already applied or is backing off",
                },
              ],
            },
            {
              name: "status",
              description:
                "Show the pinned repository, the applied commit, the last run and the last error",
              options: [pullDir(), json()],
            },
            {
              name: "uninstall",
              description: "Stop and remove the pull service",
              options: [
                pullDir(),
                {
                  name: "--purge",
                  description:
                    "Also delete the pull directory: the pin, state, log and checkout",
                },
              ],
            },
          ],
        },
        {
          name: "remote",
          description: "Bootstrap one or more machines over SSH",
          subcommands: [
            {
              name: "status",
              description: "Check inventory hosts without changing them",
              options: [
                {
                  name: "--all",
                  description:
                    "Select every inventory host (the default when no host or tag is given)",
                },
                tag(
                  "Select configured hosts with this tag; repeat to match any tag"
                ),
                {
                  name: "--connect-timeout",
                  description: "SSH connection timeout in seconds",
                  args: { name: "seconds", default: "10" },
                },
                {
                  name: "--timeout",
                  description:
                    "Give up on a host after this many seconds, counted from connecting",
                  args: { name: "seconds", default: "600" },
                },
                json(),
                {
                  name: "--no-fail",
                  description:
                    "Exit 0 even when a host is unreachable or has drifted",
                },
              ],
              args: remoteTargets,
            },
            {
              name: "exec",
              description: "Run one command on inventory hosts over SSH",
              options: [
                { name: "--all", description: "Select every inventory host" },
                tag(
                  "Select configured hosts with this tag; repeat to match any tag"
                ),
                {
                  name: "--host",
                  description:
                    "SSH destination that is not in the inventory (`[user@]host`); repeat for more",
                  isRepeatable: true,
                  args: { name: "[user@]host" },
                },
                {
                  name: "--sudo",
                  description: "Run the command with `sudo` on each host",
                },
                {
                  name: ["-t", "--tty"],
                  description:
                    "Allocate a terminal on the host, for prompts such as sudo's password",
                  exclusiveOn: ["--parallel"],
                },
                {
                  name: "--parallel",
                  description:
                    "Run on every selected host at once instead of one after another",
                },
                {
                  name: "--connect-timeout",
                  description: "SSH connection timeout in seconds",
                  args: { name: "seconds", default: "10" },
                },
                {
                  name: ["-i", "--identity-file"],
                  description:
                    "SSH identity file, overriding the inventory and SSH config",
                  args: { name: "path", template: "filepaths" },
                },
                {
                  name: "--port",
                  description:
                    "SSH port, overriding the inventory and SSH config",
                  args: { name: "port" },
                },
                {
                  name: "--ssh-option",
                  description:
                    "OpenSSH `-o` option; repeat for multiple options",
                  isRepeatable: true,
                  args: { name: "option" },
                },
              ],
              args: [
                remoteTargets,
                {
                  name: "command",
                  description:
                    "Command and arguments to run on each host, after `--`",
                  isVariadic: true,
                  isCommand: true,
                },
              ],
            },
          ],
          options: [
            {
              name: "--adopt",
              description:
                "Adopt global configuration or shared dotfile history on each target",
              exclusiveOn: [
                "--source",
                "--copy-link",
                "--copy-links",
                "--exclude",
              ],
              args: { name: "git_url|owner/repo" },
            },
            { name: "--all", description: "Select every inventory host" },
            {
              name: "--ask-sudo-password",
              description:
                "Ask for each target's sudo password once, before anything changes there",
              exclusiveOn: ["--sudo-askpass"],
            },
            {
              name: "--bootstrap-command",
              description:
                "Shell command, run on each target, that installs mise and puts it on PATH",
              exclusiveOn: ["--mise-bin", "--remote-mise", "--install-mise"],
              args: { name: "command" },
            },
            {
              name: "--connect-timeout",
              description: "SSH connection timeout in seconds (default: 10)",
              args: { name: "seconds" },
            },
            {
              name: "--copy-link",
              description:
                "Copy the target of this source-relative symbolic link instead of the link; repeat for more",
              isRepeatable: true,
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--copy-links",
              description:
                "Copy the targets of every symbolic link in the source instead of the links",
            },
            {
              name: "--exclude",
              description:
                "Another pattern to leave out of the archive; repeat for more",
              isRepeatable: true,
              args: { name: "pattern" },
            },
            {
              name: "--fail-fast",
              description:
                "Stop after the first failed target (the same as `--max-failures 1`)",
              exclusiveOn: ["--max-failures"],
            },
            {
              name: "--force-dotfiles",
              description:
                "Overwrite files on each target that conflict with whole-file dotfile entries",
            },
            forceRestart(
              "Skip `restart_when` checks on each target: restart services that need it without waiting"
            ),
            {
              name: "--host",
              description:
                "SSH destination that is not in the inventory (`[user@]host`); repeat for more",
              isRepeatable: true,
              args: { name: "[user@]host" },
            },
            {
              name: ["-i", "--identity-file"],
              description:
                "SSH identity file, overriding the inventory and SSH config",
              args: { name: "path", template: "filepaths" },
            },
            dryRun("Show what would change on each target without changing it"),
            {
              name: "--install-mise",
              description:
                "Install the provisioned mise on each host instead of only staging it",
              exclusiveOn: [
                "--remote-mise",
                "--bootstrap-command",
                "--no-install-mise",
              ],
              args: { name: "path", isOptional: true, template: "filepaths" },
            },
            {
              name: "--keep-staging",
              description: "Keep the remote staging directory for debugging",
            },
            {
              name: "--max-failures",
              description: "Start no more targets once this many have failed",
              args: { name: "n" },
            },
            {
              name: "--mise-bin",
              description:
                "Upload this local mise executable, for platforms without an official release binary",
              exclusiveOn: ["--remote-mise", "--bootstrap-command"],
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--no-install-mise",
              description:
                "Do not install mise on the host, even when the selected hosts configure it",
            },
            {
              name: "--only",
              description: "Run only these parts on each target",
              isRepeatable: true,
              exclusiveOn: ["--skip"],
              args: {
                name: "part",
                suggestions: bootstrapParts,
              },
            },
            {
              name: "--parallel",
              description:
                "Run up to this many targets at the same time (default: 1)",
              args: { name: "n" },
            },
            {
              name: "--rolling",
              description:
                "Apply in batches and stop at the first batch with a failure or an unhealthy target",
              exclusiveOn: rollingConflicts,
            },
            {
              name: "--no-rolling",
              description:
                "Turn off the rolling apply that `[bootstrap.remote.rollout]` configures",
            },
            {
              name: "--batch-size",
              description:
                "Targets applied at the same time in each batch of a rolling apply (default: 1)",
              exclusiveOn: rollingConflicts,
              args: { name: "n" },
            },
            {
              name: "--health-check-local",
              description:
                "Health check command run here after each target's apply, in a rolling apply",
              exclusiveOn: [...rollingConflicts, "--health-check-host"],
              args: { name: "command" },
            },
            {
              name: "--health-check-host",
              description:
                "Health check command run on each target over SSH after its apply, in a rolling apply",
              exclusiveOn: rollingConflicts,
              args: { name: "command" },
            },
            {
              name: "--health-check-timeout",
              description:
                "How long to retry a failing health check, such as `10m` (default: `5m`)",
              exclusiveOn: rollingConflicts,
              args: { name: "duration" },
            },
            {
              name: "--health-check-interval",
              description:
                "Time between health check attempts, such as `15s` (default: `10s`)",
              exclusiveOn: rollingConflicts,
              args: { name: "duration" },
            },
            {
              name: "--port",
              description: "SSH port, overriding the inventory and SSH config",
              args: { name: "port" },
            },
            promptSecrets(
              "Prompt securely for missing secret inputs on the remote host"
            ),
            {
              name: "--remote-env",
              description:
                "Config environments to load on each target; repeat or separate with commas (for example, ci,dotfiles)",
              isRepeatable: true,
              args: { name: "env" },
            },
            {
              name: "--remote-mise",
              description:
                "Existing mise executable name or path; relative paths use the staged project",
              exclusiveOn: [
                "--mise-bin",
                "--bootstrap-command",
                "--install-mise",
              ],
              args: { name: "command" },
            },
            {
              name: "--skip",
              description: "Skip these parts on each target",
              isRepeatable: true,
              args: {
                name: "part",
                suggestions: bootstrapParts,
              },
            },
            {
              name: "--source",
              description: "Local directory to archive and send to each target",
              args: { name: "dir", template: "folders" },
            },
            {
              name: "--ssh-option",
              description: "OpenSSH `-o` option; repeat for multiple options",
              isRepeatable: true,
              args: { name: "option" },
            },
            {
              name: "--sudo-askpass",
              description:
                "Shell command, run here, that prints a target's sudo password",
              args: { name: "command" },
            },
            tag(
              "Select configured hosts with this tag; repeat to match any tag"
            ),
            update(
              "Refresh package metadata and update repositories on each target"
            ),
            {
              name: "--github-relay-read-only",
              description:
                "Borrow read-only GitHub access for this run (Linux and macOS only)",
            },
            {
              name: "--github-relay-repo",
              description:
                "Repository the targets may read through the relay; repeat for more (needs `--github-relay-read-only`)",
              isRepeatable: true,
              args: { name: "owner/repo" },
            },
            {
              name: "--github-relay-all-repos",
              description:
                "Let targets read every repository your local credentials can read (needs `--github-relay-read-only`)",
            },
            {
              name: "--github-relay-log-requests",
              description:
                "Log sanitized relay requests on local stderr (needs `--github-relay-read-only`)",
              exclusiveOn: ["--github-relay-no-log-requests"],
            },
            {
              name: "--github-relay-no-log-requests",
              description:
                "Turn off request logging, overriding the `github_relay` settings (needs `--github-relay-read-only`)",
            },
            {
              name: "--github-relay-log-format",
              description:
                "Relay log and summary format, `text` or `jsonl` (needs `--github-relay-read-only`)",
              args: { name: "format" },
            },
            {
              name: "--github-relay-max-duration",
              description:
                "End borrowed access after a duration such as `1h`; `0s` lasts the whole run (needs `--github-relay-read-only`)",
              args: { name: "duration" },
            },
          ],
          args: remoteTargets,
        },
        {
          name: "repos",
          description: "Manage Git repositories from `[bootstrap.repos]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Clone missing Git repositories and check out configured refs",
              options: [dryRun(), skipDirty()],
            },
            {
              name: "exec",
              description: "Run a command in each configured Git repository",
              options: [
                continueOnError(
                  "Continue running in other repositories after a command fails"
                ),
                dryRun(
                  "Print the commands that would run without running them"
                ),
              ],
              args: [
                {
                  name: "path",
                  description:
                    "Run only in repositories at these paths, as written in config or expanded",
                  isOptional: true,
                  isVariadic: true,
                },
                {
                  name: "command",
                  description:
                    "Command and arguments to run in each repository",
                  isVariadic: true,
                  isCommand: true,
                },
              ],
            },
            {
              name: "status",
              description:
                "Show the state of Git repositories from `[bootstrap.repos]`",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any repository differs from the config (all are still listed)"
                ),
              ],
            },
            {
              name: "update",
              description:
                "Clone missing Git repositories and fast-forward the rest",
              options: [dryRun(), skipDirty()],
              args: {
                name: "path",
                description:
                  "Only update repositories at these paths, as written in config or expanded (for example ~/src/mise)",
                isOptional: true,
                isVariadic: true,
              },
            },
          ],
        },
        {
          name: "secrets",
          description:
            "Inspect bootstrap secret inputs without revealing their values",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "status",
              description:
                "Show whether declared bootstrap secret inputs are available",
              options: [
                json(),
                missing(
                  "Exit with status 1 if a declared secret input is unset, empty, or not valid Unicode"
                ),
              ],
            },
          ],
        },
        {
          name: "services",
          description: "Manage services from `[bootstrap.services]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Apply the service state declared in `[bootstrap.services]`",
              options: [dryRun(), forceRestart()],
            },
            {
              name: "remove",
              description: "Uninstall a user-scope service",
              options: [
                dryRun("Show what would be removed without removing it"),
              ],
              args: {
                name: "name",
                description: "Name of the installed user service",
              },
            },
            {
              name: "status",
              description:
                "Show the state of services from `[bootstrap.services]`",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any service differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        {
          name: "settings",
          description:
            "[experimental] Apply `[bootstrap.settings]` through bootstrap settings plugins",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Write the settings that differ from `[bootstrap.settings]`",
              options: [
                dryRun(
                  "Show which settings would change without changing them"
                ),
              ],
              args: {
                name: "plugin",
                description:
                  "Plugins whose sections to apply; all of them by default",
                isOptional: true,
                isVariadic: true,
                generators: plugins,
              },
            },
            {
              name: "status",
              description:
                "Show each setting in `[bootstrap.settings]` and its current value",
              options: [
                missing(
                  "Exit with status 1 if a setting differs from the config or its plugin cannot run"
                ),
                json(),
              ],
              args: {
                name: "plugin",
                description:
                  "Plugins whose sections to show; all of them by default",
                isOptional: true,
                isVariadic: true,
                generators: plugins,
              },
            },
          ],
        },
        {
          name: "ssh",
          description: "Manage SSH trust from `[bootstrap.ssh]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Write the configured authorized keys and ~/.ssh/config Host entries",
              options: [
                dryRun(),
                {
                  name: "--force",
                  description:
                    "Apply an exact authorized_keys entry even when it could lock you out",
                },
              ],
            },
            {
              name: "status",
              description:
                "Show the state of the configured authorized keys and ~/.ssh/config Host entries",
              options: [
                json(),
                missing(
                  "Exit with status 1 if any entry differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        {
          name: ["status", "ls"],
          description: "Show the state of every configured bootstrap part",
          options: [
            json(),
            {
              name: "--last-applied",
              description:
                "Show only the record of the last successful `mise bootstrap` apply",
            },
            missing(
              "Exit with status 1 if anything differs from the config (all entries are still listed)"
            ),
            promptSecrets(),
          ],
        },
        {
          name: "systemd",
          description:
            "Manage systemd user units (use `mise bootstrap linux systemd-units`)",
          hidden: true,
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description:
                "Install and start the configured systemd user units",
              hidden: true,
              options: [dryRun(), forceRestart()],
            },
            {
              name: "status",
              description:
                "Show the state of the configured systemd user units",
              hidden: true,
              options: [
                json(),
                missing(
                  "Exit with status 1 if any unit differs from the config (all are still listed)"
                ),
              ],
            },
          ],
        },
        {
          name: "unapply",
          description:
            "Remove what a config environment's bootstrap sections created",
          options: [
            force("Remove targets that changed since they were applied"),
            dryRun("Show what would be removed without removing anything"),
            promptSecrets(),
          ],
          args: {
            name: "env",
            description:
              "Config environments whose resources should be removed",
            isVariadic: true,
          },
        },
        {
          name: "user",
          description: "Manage your login shell from `[bootstrap.user]`",
          requiresSubcommand: true,
          subcommands: [
            {
              name: "apply",
              description: "Set your login shell from `[bootstrap.user]`",
              options: [dryRun()],
            },
            {
              name: "status",
              description:
                "Show whether your login shell matches `[bootstrap.user]`",
              options: [
                json(),
                missing(
                  "Exit with status 1 if your login shell differs from the config"
                ),
              ],
            },
          ],
        },
      ],
      options: [
        {
          name: "--from",
          description:
            "Clone a bootstrap project (a Git repository with a mise.toml) and apply it",
          args: { name: "git_url" },
        },
        {
          name: "--adopt",
          description:
            "Clone a repository of global mise config or dotfile history, then apply it",
          exclusiveOn: ["--from"],
          args: { name: "git_url|owner/repo" },
        },
        {
          name: "--replace-history",
          description:
            "Discard this machine's dotfile history and adopt the repository's",
          dependsOn: ["--adopt"],
        },
        {
          name: "--take-remote-all",
          description:
            "Take the setup repository's version of every existing file that differs while adopting",
          dependsOn: ["--adopt"],
        },
        {
          name: "--from-dir",
          description:
            "Directory for the `--from` checkout (default: `$MISE_DATA_DIR/bootstrap-repo`)",
          dependsOn: ["--from"],
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--config-dir",
          description:
            "Link the global config directory to this directory of the `--from` checkout",
          dependsOn: ["--from"],
          args: { name: "dir", template: "folders" },
        },
        dryRun(),
        skipDirty(
          "Skip configured repositories with local changes instead of failing"
        ),
        {
          name: "--force-dotfiles",
          description:
            "Overwrite existing files that conflict with whole-file dotfile entries",
        },
        forceRestart(),
        {
          name: "--prune-dotfiles",
          description:
            "Remove files that dotfile groups deployed but no active entry deploys now",
        },
        {
          name: "--only",
          description: "Run only these parts",
          isRepeatable: true,
          exclusiveOn: ["--skip"],
          args: {
            name: "part",
            suggestions: bootstrapParts,
          },
        },
        promptSecrets(),
        {
          name: "--forwarded-env",
          description:
            "Environment variables `mise bootstrap remote` forwarded to this run",
          hidden: true,
          isRepeatable: true,
          args: { name: "name" },
        },
        {
          name: "--prompt-vars",
          description:
            "Ask for `[vars]` entries that declare a `prompt` and have no saved answer",
        },
        {
          name: "--save-env",
          description:
            "Save the environments of `-E` or `MISE_ENV` to `miserc.local.toml`",
        },
        {
          name: "--skip",
          description: "Skip these parts",
          isRepeatable: true,
          args: {
            name: "part",
            suggestions: bootstrapParts,
          },
        },
        update(),
        {
          name: "--upgrade",
          description:
            "Upgrade installed packages and tools as well as installing missing ones",
        },
        {
          name: "--self-update",
          description:
            "Update mise itself first, then run the bootstrap with the new version",
        },
      ],
    },
    {
      name: "cache",
      description: "Manage the mise cache",
      subcommands: [
        {
          name: ["clear", "c", "clean"],
          description: "Delete cached data",
          options: [
            {
              name: "--outdate",
              description: "Mark all cache files as old",
              hidden: true,
            },
            {
              name: "--task",
              description:
                "[experimental] Clear task artifact cache entries for a task name or pattern",
              exclusiveOn: ["--outdate"],
              args: { name: "task", generators: tasks },
            },
          ],
          args: {
            name: "tool",
            description: "Only clear the cache of these tools, such as `node`",
            isOptional: true,
            isVariadic: true,
            generators: registryTools,
          },
        },
        {
          name: ["path", "dir"],
          description: "Print the cache directory path",
        },
        {
          name: ["prune", "p"],
          description:
            "Remove cache files that have not been accessed recently",
          options: [
            {
              name: "--dry-run",
              description:
                "Show what would be pruned without deleting anything",
            },
          ],
          args: {
            name: "tool",
            description: "Only prune the cache of these tools, such as `node`",
            isOptional: true,
            isVariadic: true,
            generators: registryTools,
          },
        },
        {
          name: "task",
          description:
            "[experimental] Inspect artifact cache entries for a task",
          options: [json()],
          args: {
            name: "task",
            description: "Task name or pattern to inspect",
            generators: tasks,
          },
        },
      ],
    },
    {
      name: ["completion", "complete", "completions"],
      description: "Generate shell completions",
      options: [
        {
          name: ["-s", "--shell"],
          description: "Shell type to generate completions for",
          hidden: true,
          args: {
            name: "shell",
            suggestions: [
              "bash",
              "fish",
              { name: ["nu", "nushell"] },
              { name: ["powershell", "pwsh"] },
              "zsh",
            ],
          },
        },
        {
          name: "--include-bash-completion-lib",
          description:
            "No longer has any effect; kept so older setup scripts keep working",
          hidden: true,
        },
        {
          name: "--usage",
          description:
            "No longer has any effect; kept so older setup scripts keep working",
          hidden: true,
        },
        {
          name: "--install",
          description:
            "Install the script where this shell looks for it, instead of printing it",
        },
        {
          name: "--force",
          description:
            "Replace a file at the target path that mise did not write",
          dependsOn: ["--install"],
        },
        {
          name: "--tool",
          description:
            "Generate completions for a tool installed with the `packslip:` backend",
          args: { name: "tool", generators: registryTools },
        },
      ],
      args: {
        name: "shell",
        description: "Shell type to generate completions for (required)",
        isOptional: true,
        suggestions: [
          "bash",
          "fish",
          { name: ["nu", "nushell"] },
          { name: ["powershell", "pwsh"] },
          "zsh",
        ],
      },
    },
    {
      name: ["config", "cfg", "toml"],
      description: "Manage config files",
      subcommands: [
        {
          name: "explain",
          description: "Describe each key in a mise TOML file",
          options: [
            file(),
            {
              name: ["-g", "--global"],
              description: "Read the global config file",
              exclusiveOn: ["--file", "--system"],
            },
            system(),
            override(),
            json("Print the keys as JSON"),
          ],
          args: {
            name: "key",
            description:
              "Dotted key path to describe, with the keys under it; omit for the whole file",
            isOptional: true,
          },
        },
        {
          name: "get",
          description: "Print a value from one mise TOML file",
          options: [
            file(),
            {
              name: ["-g", "--global"],
              description: "Read the global config file",
              exclusiveOn: ["--file", "--system"],
            },
            system(),
            override(),
          ],
          args: {
            name: "key",
            description:
              "Dotted key path to print, such as `tools.python`; omit to print the whole file",
            isOptional: true,
          },
        },
        {
          name: ["ls", "list"],
          description:
            "List config files currently in use, from lowest to highest precedence",
          options: [
            truncate,
            noTruncate,
            json(),
            noHeader(),
            {
              name: "--tracked-configs",
              description:
                "List every config file mise has loaded, in any project",
            },
          ],
        },
        {
          name: "set",
          description: "Set a value in one mise TOML file",
          options: [
            file(
              "Config file to edit, or a directory whose config file to edit"
            ),
            {
              name: ["-g", "--global"],
              description: "Edit the global config file",
              exclusiveOn: ["--file", "--system"],
            },
            override("Edit the global override file, `config.override.toml`"),
            system("Edit the system config file"),
            {
              name: "--append",
              description:
                "Append the value to a list without duplicating an existing entry",
              exclusiveOn: ["--remove"],
            },
            {
              name: "--remove",
              description: "Remove the value from an existing list",
              exclusiveOn: ["--append"],
            },
            {
              name: ["-t", "--type"],
              description:
                "TOML type to store the value as; inferred from the value by default",
              args: {
                name: "type",
                default: "infer",
                suggestions: [
                  "infer",
                  "string",
                  "integer",
                  "float",
                  "bool",
                  "list",
                  "set",
                ],
              },
            },
          ],
          args: [
            {
              name: "key",
              description: "Dotted key path to set, such as `tools.python`",
            },
            {
              name: "value",
              description:
                "The value to set the key to (optional if provided as KEY=VALUE)",
              isOptional: true,
            },
          ],
        },
      ],
      options: [
        truncate,
        noTruncate,
        json(),
        noHeader(),
        {
          name: "--tracked-configs",
          description: "List every config file mise has loaded, in any project",
        },
      ],
    },
    {
      name: "current",
      description: "Show the active tool versions",
      hidden: true,
      args: {
        name: "plugin",
        description: "Only show this tool, such as `node` or `npm:prettier`",
        isOptional: true,
        generators: plugins,
      },
    },
    {
      name: "deactivate",
      description:
        "Print the script to disable mise in the current shell session",
    },
    {
      name: ["daemons", "daemon"],
      description: "[experimental] Manage project daemons with pitchfork",
      subcommands: [
        {
          name: "providers",
          description:
            "[experimental] Manage shared servers from global `[daemon_providers]`",
          subcommands: [
            {
              name: "ls",
              description: "[experimental] List shared servers",
              options: [
                { name: "--json", description: "Output in JSON format" },
              ],
            },
            {
              name: "start",
              description: "[experimental] Start shared servers",
              args: { name: "names", isOptional: true, isVariadic: true },
            },
            {
              name: "stop",
              description: "[experimental] Stop shared servers (data is kept)",
              args: { name: "names", isOptional: true, isVariadic: true },
            },
            {
              name: "restart",
              description:
                "[experimental] Restart shared servers with their current configuration",
              args: { name: "names", isOptional: true, isVariadic: true },
            },
          ],
        },
        {
          name: "start",
          description:
            "[experimental] Start project daemons and the daemons they depend on",
          args: {
            name: "args",
            description:
              "Daemon names (short, such as `api`, or qualified, such as `shop/api`), `--group NAME`, and flags passed to pitchfork",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "register",
          description:
            "[experimental] Register project daemons for on-demand startup",
        },
        {
          name: "stop",
          description: "[experimental] Stop project daemons",
          args: {
            name: "args",
            description:
              "Daemon names (short, such as `api`, or qualified, such as `shop/api`), `--group NAME`, and flags passed to pitchfork",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "restart",
          description: "[experimental] Restart project daemons",
          args: {
            name: "args",
            description:
              "Daemon names (short, such as `api`, or qualified, such as `shop/api`), `--group NAME`, and flags passed to pitchfork",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: ["ls", "list"],
          description: "[experimental] List project daemons",
          options: [
            {
              name: "--json",
              description:
                "Output in JSON format, including ports, URLs, and data directories",
            },
          ],
        },
        {
          name: "urls",
          description: "[experimental] Show each daemon's URL and port",
          options: [
            {
              name: "--json",
              description:
                "Output in JSON format, including ports, URLs, and data directories",
            },
          ],
        },
        {
          name: "logs",
          description: "[experimental] Show the output of project daemons",
          args: {
            name: "args",
            description:
              "Daemon names (short, such as `api`, or qualified, such as `shop/api`), `--group NAME`, and flags passed to pitchfork",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "status",
          description: "[experimental] Show the status of project daemons",
          args: {
            name: "args",
            description:
              "Daemon names (short, such as `api`, or qualified, such as `shop/api`), `--group NAME`, and flags passed to pitchfork",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "tui",
          description: "[experimental] Open the pitchfork dashboard",
          args: {
            name: "args",
            description: "Flags passed to `pitchfork tui`",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "prune",
          description:
            "[experimental] Remove daemon state left by deleted projects",
          options: [
            dryRun("Show what would be removed without deleting anything"),
          ],
        },
      ],
      options: [
        {
          name: "--json",
          description:
            "Output in JSON format, including ports, URLs, and data directories",
        },
      ],
    },
    {
      name: "direnv",
      description:
        "Print `use_mise`, a direnv function that loads mise inside direnv",
      hidden: true,
      subcommands: [
        {
          name: "activate",
          description:
            "Print `use_mise`, a direnv function that loads mise inside direnv",
          hidden: true,
        },
      ],
    },
    dotfiles,
    {
      name: ["doctor", "dr"],
      description: "Check your mise setup for problems",
      subcommands: [
        {
          name: ["path", "paths"],
          description: "Print the directories mise adds to PATH",
          options: [
            {
              name: ["-f", "--full"],
              description:
                "Print every PATH entry, including those mise does not provide",
            },
          ],
        },
        {
          name: "project",
          description: "Run the project's diagnostic checks",
          options: [json("Output the complete report as JSON")],
        },
      ],
      options: [json()],
    },
    {
      name: "en",
      description: "Start a subshell with mise's tools and environment",
      options: [shell("Shell to start; defaults to $SHELL")],
      args: {
        name: "dir",
        description: "Directory to start the shell in",
        isOptional: true,
        default: ".",
        template: "folders",
      },
    },
    {
      name: ["env", "e"],
      description: "Print the environment for the current configuration",
      options: [
        { name: ["-D", "--dotenv"], description: "Output in dotenv format" },
        json(),
        {
          name: ["-s", "--shell"],
          description: "Shell type to generate environment variables for",
          args: {
            name: "shell",
            suggestions: [
              "bash",
              "elvish",
              "fish",
              "nu",
              "xonsh",
              "zsh",
              { name: ["pwsh", "powershell"] },
            ],
          },
        },
        jsonExtended(
          "Output in JSON format with additional information (source, tool)"
        ),
        {
          name: "--redacted",
          description:
            "Only include variables marked for redaction; their values are printed unmasked",
        },
        {
          name: "--values",
          description: "Only show values of environment variables",
        },
        {
          name: "--paths",
          description:
            "Print the PATH entries mise manages, in PATH order, one per line",
        },
      ],
      args: {
        name: "tool@version",
        description:
          "Tools to include in addition to those in the config, such as `node@24`",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: ["exec", "x"],
      description: "Run a command with mise's tools and environment",
      options: [
        {
          name: ["-c", "--command"],
          description:
            "Command string to run through a shell (supports pipes and redirection)",
          args: { name: "command", isCommand: true },
        },
        allowEnv(
          "Pass only VAR through from the environment (implies --deny-env)"
        ),
        allowNet,
        {
          name: "--allow-connect-port",
          description:
            "Allow outbound TCP connections to PORT on any IP address (Linux 6.7 or later)",
          isRepeatable: true,
          args: { name: "port" },
        },
        {
          name: "--allow-read",
          description:
            "Allow reads from PATH (implies --deny-read for everything else)",
          isRepeatable: true,
          args: { name: "path" },
        },
        {
          name: "--allow-write",
          description:
            "Allow writes to PATH (implies --deny-write for everything else)",
          isRepeatable: true,
          args: { name: "path" },
        },
        {
          name: "--allow-unix",
          description:
            "Allow connections to the Unix socket at PATH, or to every socket under it if PATH is a directory (implies --deny-unix for every other socket)",
          isRepeatable: true,
          args: { name: "path" },
        },
        denyAll,
        denyEnv(
          "Block env var inheritance except PATH, HOME, USER, SHELL, TERM, COLORTERM, LANG"
        ),
        denyNet,
        denyRead(
          "Block filesystem reads (system libs and tool dirs still accessible)"
        ),
        denyWrite,
        denyUnix(
          "Block connections to Unix sockets outside the sandbox (Linux 7.1 or later)"
        ),
        freshEnv,
        noDeps("Skip automatic dependency preparation"),
        {
          name: "--secrets",
          description:
            "[experimental] Give the command these secrets (comma-separated); by default it gets none",
          isRepeatable: true,
          args: { name: "secret" },
        },
        {
          name: "--secrets-all",
          description:
            "[experimental] Give the command every secret the project can inject, except file secrets",
          exclusiveOn: ["--secrets"],
        },
      ],
      args: [
        {
          name: "tool@version",
          description:
            "Tools to add or override, such as `node@24 python@3.13`",
          isOptional: true,
          isVariadic: true,
          generators: registryTools,
        },
        {
          name: "command",
          description: "Executable and arguments to run directly, after `--`",
          isOptional: true,
          isVariadic: true,
          isCommand: true,
        },
      ],
    },
    {
      name: "fmt",
      description: "Format mise TOML configuration",
      options: [
        all(
          "Format every config file mise loads, not only those in the current directory"
        ),
        {
          name: ["-c", "--check"],
          description:
            "Check whether the configs are formatted without rewriting them; exits 1 if any are not",
        },
        {
          name: ["-s", "--stdin"],
          description:
            "Format TOML from stdin and print it to stdout, without touching any file",
        },
      ],
    },
    {
      name: ["generate", "gen", "g"],
      description:
        "Generate project files such as CI workflows, git hooks, and scripts",
      requiresSubcommand: true,
      subcommands: [
        {
          name: "bootstrap",
          description: "Deprecated; use `mise generate install-script`",
          deprecated: true,
          hidden: true,
          options: [
            {
              name: ["-l", "--localize"],
              description:
                "Keep mise data and cache in a project-local directory (`.mise` by default)",
            },
            {
              name: ["-V", "--version"],
              description:
                "Mise version to pin; defaults to the release `mise self-update` would install",
              args: { name: "version" },
            },
            {
              name: ["-w", "--write"],
              description:
                "Write the script to PATH (./bin/mise when no path is given) and make it executable, instead of printing it",
              args: { name: "path", isOptional: true },
            },
            {
              name: "--localized-dir",
              description:
                "Directory for mise data when using --localize, relative to the project",
              args: { name: "dir", default: ".mise", template: "folders" },
            },
            {
              name: "--windows",
              description: "Also write a Windows launcher, `<PATH>.cmd`",
              dependsOn: ["--write"],
            },
          ],
        },
        {
          name: "config",
          description: "Generate a mise.toml file",
          options: [
            global(
              "Generate the global config file (~/.config/mise/config.toml)"
            ),
            dryRun("Print the result instead of writing it to the file"),
            force(),
            {
              name: ["-t", "--tool-versions"],
              description:
                "Copy the tools from this .tool-versions file into the config, without opening the editor",
              args: { name: "file", template: "filepaths" },
            },
          ],
          args: {
            name: "path",
            description: "Config file to edit or create; defaults to mise.toml",
            isOptional: true,
            template: "filepaths",
          },
        },
        {
          name: "devcontainer",
          description:
            "Generate a devcontainer configuration that installs mise and the project's tools",
          options: [
            {
              name: ["-i", "--image"],
              description:
                "Base image; defaults to mcr.microsoft.com/devcontainers/base:ubuntu",
              args: { name: "image" },
            },
            {
              name: ["-m", "--mount-mise-data"],
              description:
                "Keep installed tools in a `mise-data-volume` Docker volume so they survive rebuilds",
            },
            {
              name: ["-n", "--name"],
              description: "Container name; defaults to mise",
              args: { name: "name" },
            },
            write(),
          ],
        },
        {
          name: ["git-pre-commit", "pre-commit"],
          description: "Generate a git hook that runs a mise task",
          options: [
            {
              name: ["-t", "--task"],
              description: "The task to run when the hook is triggered",
              args: { name: "task", default: "pre-commit", generators: tasks },
            },
            write(
              "Write the hook to the hooks directory and make it executable"
            ),
            {
              name: "--hook",
              description: "Which git hook to write, such as pre-push",
              args: { name: "hook", default: "pre-commit" },
            },
          ],
          args: {
            name: "mise_arg",
            description:
              "Mise flags to embed in the generated hook, given after `--`",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "github-action",
          description:
            "Generate a GitHub Actions workflow that runs a mise task",
          options: [
            {
              name: ["-t", "--task"],
              description: "The task to run when the workflow is triggered",
              args: { name: "task", default: "ci", generators: tasks },
            },
            write(
              "Write the workflow to `.github/workflows/<NAME>.yml` instead of printing it"
            ),
            {
              name: "--name",
              description: "Name of the workflow and its file",
              args: { name: "name", default: "ci" },
            },
          ],
        },
        {
          name: "install-script",
          description:
            "Generate a script that downloads and runs a pinned mise",
          options: [
            {
              name: ["-l", "--localize"],
              description:
                "Keep mise data and cache in a project-local directory (`.mise` by default)",
            },
            {
              name: ["-V", "--version"],
              description:
                "Mise version to pin; defaults to the release `mise self-update` would install",
              args: { name: "version" },
            },
            {
              name: ["-w", "--write"],
              description:
                "Write the script to PATH (./bin/mise when no path is given) and make it executable, instead of printing it",
              args: { name: "path", isOptional: true },
            },
            {
              name: "--localized-dir",
              description:
                "Directory for mise data when using --localize, relative to the project",
              args: { name: "dir", default: ".mise", template: "folders" },
            },
            {
              name: "--windows",
              description: "Also write a Windows launcher, `<PATH>.cmd`",
              dependsOn: ["--write"],
            },
          ],
        },
        {
          name: "task-docs",
          description: "Generate Markdown documentation for project tasks",
          options: [
            {
              name: ["-i", "--inject"],
              description: "Replace the marked section of the --output file",
            },
            {
              name: ["-I", "--index"],
              description:
                "Write only an index of tasks, intended for use with `--multi`",
            },
            {
              name: ["-m", "--multi"],
              description:
                "Render each task as a separate document; requires `--output` to be a directory",
            },
            {
              name: ["-o", "--output"],
              description: "Write the generated docs to a file or directory",
              args: { name: "path" },
            },
            {
              name: ["-r", "--root"],
              description:
                "Has no effect; tasks always come from the current directory",
              hidden: true,
              args: { name: "root", template: "folders" },
            },
            {
              name: ["-s", "--style"],
              description: "Has no effect; both styles produce the same output",
              hidden: true,
              args: {
                name: "style",
                default: "simple",
                suggestions: ["simple", "detailed"],
              },
            },
          ],
        },
        {
          name: "task-stubs",
          description: "Generate scripts that run mise tasks",
          options: [
            {
              name: ["-d", "--dir"],
              description: "Directory to create task stubs inside of",
              args: { name: "dir", default: "bin", template: "folders" },
            },
            {
              name: ["-m", "--mise-bin"],
              description:
                "Mise executable the stubs run; defaults to mise from PATH",
              args: { name: "path", default: "mise" },
            },
            {
              name: "--windows-launcher",
              description:
                "What to write beside each stub for Windows to launch",
              args: {
                name: "kind",
                default: "cmd",
                suggestions: ["cmd", "exe"],
              },
            },
          ],
        },
        {
          name: "tool-stub",
          description: "Generate or update a tool stub",
          options: [
            {
              name: ["-b", "--bin"],
              description: "Binary path within the extracted archive",
              args: { name: "bin" },
            },
            {
              name: "--bootstrap",
              description: "Make the stub install mise when it is missing",
            },
            {
              name: "--bootstrap-version",
              description:
                "Mise version the --bootstrap script installs; defaults to the latest release",
              dependsOn: ["--bootstrap"],
              args: { name: "bootstrap_version" },
            },
            {
              name: "--checksum-algorithm",
              description: "Checksum algorithm for downloaded artifacts",
              exclusiveOn: ["--lock", "--skip-download"],
              args: {
                name: "algorithm",
                default: "blake3",
                suggestions: ["blake3", "sha256"],
              },
            },
            {
              name: "--fetch",
              description:
                "Fetch checksums and sizes for an existing tool stub file",
              exclusiveOn: [
                "--url",
                "--platform-url",
                "--version",
                "--bin",
                "--platform-bin",
                "--skip-download",
                "--lock",
              ],
            },
            {
              name: "--http",
              description:
                "Has no effect; kept so existing scripts that pass it keep working",
              hidden: true,
              args: { name: "http", default: "http" },
            },
            {
              name: "--lock",
              description:
                "Resolve and record lock data (exact version, platform URLs and checksums) for an existing stub",
              exclusiveOn: [
                "--url",
                "--platform-url",
                "--bin",
                "--platform-bin",
                "--fetch",
                "--skip-download",
              ],
            },
            {
              name: "--platform-bin",
              description:
                "Binary path inside the archive for one platform, such as `linux-x64:bin/tool`; repeatable",
              isRepeatable: true,
              args: { name: "platform_bin" },
            },
            {
              name: "--platform-url",
              description:
                "Download URL for one platform, as `PLATFORM:URL` or a bare URL; repeatable",
              isRepeatable: true,
              args: { name: "platform_url" },
            },
            {
              name: "--skip-download",
              description:
                "Do not download artifacts, so checksums, sizes, and the detected binary path are left out",
            },
            {
              name: ["-u", "--url"],
              description: "URL to download the tool from",
              args: { name: "url" },
            },
            {
              name: "--version",
              description: "Version of the tool",
              args: { name: "version", default: "latest" },
            },
          ],
          args: {
            name: "output",
            description: "Output file path for the tool stub",
            template: "filepaths",
          },
        },
      ],
    },
    {
      name: "github",
      description: "GitHub commands (deprecated; use `mise token github`)",
      deprecated: true,
      hidden: true,
      requiresSubcommand: true,
      subcommands: [
        {
          name: "token",
          description: "Show the GitHub token for a host (deprecated)",
          deprecated: true,
          hidden: true,
          options: [
            {
              name: "--oauth",
              description:
                "Force native GitHub OAuth device flow instead of normal token resolution",
            },
            {
              name: "--refresh",
              description:
                "Mint a fresh OAuth token even if the cached one has not expired, via the refresh-token grant or a new device-code flow",
              dependsOn: ["--oauth"],
            },
            unmask,
          ],
          args: {
            name: "host",
            description: "GitHub hostname",
            isOptional: true,
            default: "github.com",
          },
        },
      ],
    },
    {
      name: "global",
      description:
        "Set or show the global tool versions (deprecated; use `mise use -g`)",
      deprecated: true,
      hidden: true,
      options: [
        fuzzy(),
        {
          name: "--path",
          description: "Print the path of the global config file",
        },
        pin(),
        remove(),
      ],
      args: {
        name: "tool@version",
        description: "Tools to add to the global config, such as `node@24`",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: "implode",
      description: "Remove the mise CLI and all related data",
      options: [
        dryRun("Print what would be removed, without removing anything"),
        { name: "--config", description: "Also remove the config directory" },
      ],
    },
    {
      name: "edit",
      description: "Edit mise.toml interactively",
      options: [
        global("Edit the global config file (~/.config/mise/config.toml)"),
        dryRun("Print the result instead of writing it to the file"),
        force(),
        {
          name: ["-t", "--tool-versions"],
          description:
            "Copy the tools from this .tool-versions file into the config, without opening the editor",
          args: { name: "file", template: "filepaths" },
        },
      ],
      args: {
        name: "path",
        description: "Config file to edit or create; defaults to mise.toml",
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: ["install", "i"],
      description:
        "Install the tools in your config, or specific tool versions",
      options: [
        force("Reinstall even if already installed"),
        dryRun("Show what would be installed, without installing anything"),
        dryRunCode(),
        {
          name: "--include-task-tools",
          description:
            "Also install tools required by tasks in the current scope",
        },
        {
          name: "--include-lazy",
          description: "Also install tools configured with `lazy = true`",
        },
        minimumReleaseAge(),
        monorepo(
          "Also install tools from every config root in `[monorepo].config_roots`"
        ),
        {
          name: "--shared",
          description: "Install into DIR instead of the mise data directory",
          exclusiveOn: ["--system"],
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--system",
          description: "Install into the system-wide shared directory",
          exclusiveOn: ["--shared"],
        },
      ],
      args: {
        name: "tool@version",
        description:
          "Tools to install, such as `node@24`; defaults to every tool in the config",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: "install-into",
      description: "Install a tool version into a directory outside mise",
      args: [
        {
          name: "tool@version",
          description: "Tool and version to install, such as `node@24`",
          generators: registryTools,
        },
        {
          name: "path",
          description:
            "Directory to install into; its existing contents are deleted",
          template: "folders",
        },
      ],
    },
    {
      name: "installs",
      description:
        "[experimental] Inspect and choose identity-layout installations",
      subcommands: [
        {
          name: ["ls", "list"],
          description: "List the installations of the identity install layout",
          options: [json(), noHeader()],
          args: {
            name: "tool",
            description: "Only show the installations of these tools",
            isOptional: true,
            isVariadic: true,
            generators: registryTools,
          },
        },
        {
          name: "migrate",
          description:
            "Reinstall legacy installations into the identity install layout",
          options: [dryRun("Show what would move without changing anything")],
          args: {
            name: "tool@version",
            description: "Only migrate these tools, or these versions of them",
            isOptional: true,
            isVariadic: true,
            generators: registryTools,
          },
        },
        {
          name: "select",
          description:
            "Choose which installation mise uses when no lockfile pins one",
          args: {
            name: "installation",
            description:
              "The installation to select: its directory name, or its path",
          },
        },
      ],
    },
    {
      name: "latest",
      description: "Print the latest version that matches a version request",
      options: [
        {
          name: ["-i", "--installed"],
          description:
            "Print the latest installed version instead of the latest available one",
        },
        {
          name: "--minimum-release-age",
          description:
            "Only consider versions released before a date or at least a duration ago",
          exclusiveOn: ["--installed"],
          args: { name: "age" },
        },
      ],
      args: {
        name: "tool@version",
        description:
          "Tool, optionally with a version prefix, such as `node` or `node@22`",
        generators: registryTools,
      },
    },
    {
      name: ["link", "ln"],
      description: "Symlink a tool version into mise",
      options: [force("Replace an existing installation of this version")],
      args: [
        {
          name: "tool@version",
          description: "Tool and version to create a symlink for",
          generators: registryTools,
        },
        {
          name: "path",
          description:
            "Directory of the existing installation, such as `~/.nvm/versions/node/v24.11.0`",
          template: "folders",
        },
      ],
    },
    {
      name: ["local", "l"],
      description:
        "Set or show local tool versions (deprecated; use `mise use`)",
      deprecated: true,
      hidden: true,
      options: [
        {
          name: ["-p", "--parent"],
          description:
            "Use the nearest `mise.toml` in this or a parent directory",
        },
        fuzzy(),
        { name: "--path", description: "Print the path of the config file" },
        pin(),
        remove("Remove these tools from the local config"),
      ],
      args: {
        name: "tool@version",
        description:
          "Tools to add to `mise.toml` or `.tool-versions`, such as `node@24`",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: "lock",
      description:
        "Create or refresh lockfile versions, checksums, and download URLs",
      options: [
        global("Lock only the global and system config lockfiles"),
        dryRun("Show what would change, without writing anything"),
        {
          name: ["-p", "--platform"],
          description:
            "Platforms to lock, comma-separated, such as `linux-x64,macos-arm64`",
          isRepeatable: true,
          args: { name: "platform" },
        },
        {
          name: "--bump",
          description:
            "Re-resolve version requests against the latest available versions",
        },
        { name: "--json", description: "Output version changes as JSON" },
        {
          name: "--local",
          description:
            "Update mise.local.lock, for tools in mise.local.toml, instead of mise.lock",
        },
        minimumReleaseAge(
          "Only lock versions released before a date or at least a duration ago"
        ),
        {
          name: "--upgrade",
          description: "Upgrade lockfiles to the latest format",
        },
        {
          name: "--sidecars",
          description:
            "List native dependency sidecars instead of updating lockfiles",
        },
        {
          name: "--check",
          description:
            "Check that the lockfile is up to date, without changing it",
        },
      ],
      args: {
        name: "tool",
        description:
          "Tools to lock, such as `node python`; defaults to every configured tool and every tool a task needs",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: ["ls", "list"],
      description: "List installed and active tool versions",
      options: [
        truncate,
        noTruncate,
        {
          name: ["-b", "--backend"],
          description:
            "Only show tools from this backend, such as aqua, cargo, core, or go",
          isRepeatable: true,
          args: { name: "backend", generators: backends },
        },
        {
          name: ["-c", "--current"],
          description: "Only show versions the loaded config files request",
        },
        {
          name: ["-g", "--global"],
          description: "Only show versions the global config requests",
          exclusiveOn: ["--local", "--no-global", "--project"],
        },
        {
          name: ["-i", "--installed"],
          description: "Only show installed versions",
        },
        {
          name: "--grouped",
          description: "List tools in a separate section for each backend",
          exclusiveOn: ["--json"],
        },
        json(),
        {
          name: ["-l", "--local"],
          description: "Deprecated alias for --no-global",
          deprecated: true,
          exclusiveOn: ["--global", "--no-global", "--project"],
        },
        {
          name: "--no-global",
          description:
            "Only show versions that non-global config files request",
          exclusiveOn: ["--global", "--local", "--project"],
        },
        {
          name: "--project",
          description: "Only show versions the nearest project config requests",
          exclusiveOn: [
            "--global",
            "--local",
            "--no-global",
            "--monorepo",
            "--prunable",
          ],
        },
        {
          name: ["-m", "--missing"],
          description: "Only show requested versions that are not installed",
          exclusiveOn: ["--installed"],
        },
        {
          name: ["-o", "--offline"],
          description: "Don't fetch information such as outdated versions",
          hidden: true,
        },
        {
          name: ["-p", "--plugin"],
          hidden: true,
          args: { name: "plugin", generators: plugins },
        },
        {
          name: "--all-sources",
          description:
            "Show requests from every config file mise has seen, not only loaded ones",
          exclusiveOn: [
            "--current",
            "--global",
            "--local",
            "--no-global",
            "--project",
            "--prunable",
          ],
        },
        {
          name: "--monorepo",
          description:
            "Also list tools from every config root in `[monorepo].config_roots`",
          exclusiveOn: ["--all-sources", "--prunable"],
        },
        {
          name: "--no-header",
          description: "Do not print the header row",
          exclusiveOn: ["--json"],
        },
        {
          name: "--outdated",
          description: "Show whether each version is outdated",
        },
        {
          name: "--prefix",
          description:
            "Only show versions starting with PREFIX (requires a tool argument)",
          args: { name: "prefix" },
        },
        {
          name: "--prunable",
          description: "List only tools that can be pruned with `mise prune`",
        },
      ],
      args: {
        name: "installed_tool",
        description: "Only show these tools",
        isOptional: true,
        isVariadic: true,
        generators: installedTools,
      },
    },
    {
      name: ["ls-remote", "list-all", "list-remote"],
      description: "List tool versions available to install",
      options: [
        {
          name: "--all",
          description:
            "List available versions for every tool mise currently knows about",
        },
        minimumReleaseAge(
          "Only show versions released before a date or at least a duration ago"
        ),
        json(
          "Output in JSON format, with metadata such as `created_at` when available"
        ),
        {
          name: "--no-versions-host",
          description:
            "Fetch versions from the tool's upstream instead of mise's version mirror",
        },
        { name: "--prerelease", description: "Include prerelease versions" },
        {
          name: "--strict-metadata",
          description:
            "Exit with an error when release metadata cannot be fetched",
          dependsOn: ["--json", "--no-versions-host"],
        },
      ],
      args: [
        {
          name: "tool@version",
          description: "Tool to get versions for",
          isOptional: true,
          generators: registryTools,
        },
        {
          name: "prefix",
          description: "Version prefix to filter by; same as `TOOL@PREFIX`",
          isOptional: true,
        },
      ],
    },
    {
      name: "lsp",
      description:
        "Run the language server for mise config files over stdin/stdout",
    },
    {
      name: "mcp",
      description: "Run the Model Context Protocol server over stdin/stdout",
    },
    {
      name: "oci",
      description:
        "[experimental] Build, push, and run OCI images of a project's tools",
      requiresSubcommand: true,
      subcommands: [
        {
          name: "build",
          description:
            "[experimental] Build an OCI image from the current mise.toml",
          options: [
            {
              name: "--copy",
              description:
                "Copy a host file, directory, or symlink into the image (repeatable, HOST:IMAGE)",
              isRepeatable: true,
              args: { name: "host_path:image_path" },
            },
            {
              name: ["-o", "--output"],
              description: "Output directory for the OCI image layout",
              args: {
                name: "output",
                default: "./mise-oci",
                template: "folders",
              },
            },
            from(
              "Base image reference (overrides [oci].from and the oci.default_from setting)"
            ),
            includeGlobal,
            {
              name: ["-t", "--tag"],
              description:
                "Tag to record in the image index (the org.opencontainers.image.ref.name annotation)",
              args: { name: "tag" },
            },
            mountPoint,
            noMise(
              "Do not embed the currently-running mise binary at /usr/local/bin/mise"
            ),
            noCache(
              "Rebuild tool layers without reading or writing the local layer cache"
            ),
            owner("UID[:GID] to assign to every tar entry in generated layers"),
          ],
        },
        {
          name: "push",
          description:
            "[experimental] Build an OCI image and push it to a registry",
          options: [
            {
              name: "--cache-from",
              description:
                "Reuse unchanged tool layers from this image instead of the destination's current tag",
              exclusiveOn: ["--no-cache", "--image-dir"],
              args: { name: "ref" },
            },
            from(),
            {
              name: "--image-dir",
              description:
                "Push an existing OCI image layout instead of building one",
              exclusiveOn: [
                "--from",
                "--mount-point",
                "--no-mise",
                "--owner",
                "--include-global",
              ],
              args: { name: "image_dir", template: "folders" },
            },
            includeGlobal,
            mountPoint,
            noCache(
              "Rebuild tool layers without using the remote or local layer cache"
            ),
            noMise(),
            owner(),
            {
              name: "--update-index",
              description: "Maintain the tag as a multi-arch image index",
            },
          ],
          args: {
            name: "ref",
            description:
              "Destination registry reference (e.g. `ghcr.io/me/devenv:latest`)",
          },
        },
        {
          name: "run",
          description:
            "[experimental] Build the project's image and run a command in it",
          options: [
            {
              name: "--engine",
              description:
                "Container engine to use; `auto` prefers podman and falls back to docker",
              args: {
                name: "engine",
                default: "auto",
                suggestions: ["auto", "podman", "docker"],
              },
            },
            from(),
            {
              name: "--image-dir",
              description:
                "Use an existing OCI image layout instead of building one",
              exclusiveOn: [
                "--from",
                "--mount-point",
                "--no-mise",
                "--owner",
                "--include-global",
              ],
              args: { name: "image_dir", template: "folders" },
            },
            includeGlobal,
            {
              name: "--keep",
              description:
                "Keep the loaded image in the engine's storage after the run",
            },
            mountPoint,
            noMise(),
            owner(),
            {
              name: "--volume",
              description:
                "Bind-mount a host path (repeatable, `HOST:CONTAINER[:MODE]`)",
              isRepeatable: true,
              args: { name: "host:container" },
            },
            {
              name: ["-e", "--env"],
              description:
                "Set environment variable in the container (repeatable, `KEY=VAL`)",
              isRepeatable: true,
              args: { name: "key=val" },
            },
            {
              name: ["-i", "--interactive"],
              description: "Run interactively (pass `-i` to the engine)",
            },
            {
              name: ["-t", "--tty"],
              description: "Allocate a TTY (pass `-t` to the engine)",
            },
            {
              name: ["-w", "--workdir"],
              description: "Working directory inside the container",
              args: { name: "workdir" },
            },
          ],
          args: {
            name: "cmd",
            description:
              "Command and arguments to run inside the container (after `--`)",
            isOptional: true,
            isVariadic: true,
          },
        },
      ],
    },
    {
      name: "packslip",
      description:
        "Inspect and reset the signers mise has pinned for packslip tools",
      subcommands: [
        {
          name: "forget",
          description:
            "Forget a project's pinned signer so the next accepted release sets it",
          args: {
            name: "project",
            description: "The project whose pin to drop",
          },
        },
        {
          name: ["pins", "list"],
          description:
            "List the signer mise has pinned for each packslip project",
          options: [json()],
        },
      ],
    },
    {
      name: "outdated",
      description: "Show outdated tool versions",
      options: [
        {
          name: ["-b", "--bump"],
          description:
            "Compare against the newest release overall, not only the configured range",
        },
        json(),
        {
          name: "-l",
          description: "Deprecated shorthand for --bump",
          deprecated: true,
          hidden: true,
        },
        {
          name: "--inactive",
          description:
            "Also check installed tools that the current config does not request",
          exclusiveOn: ["--local", "--no-global"],
        },
        {
          name: "--global",
          description: "Only check tools defined in the global config",
          exclusiveOn: ["--local", "--no-global", "--inactive"],
        },
        {
          name: "--local",
          description: "Deprecated alias for --no-global",
          deprecated: true,
          exclusiveOn: ["--global", "--no-global"],
        },
        {
          name: "--no-global",
          description: "Only check tools defined in project config files",
          exclusiveOn: ["--global", "--local"],
        },
        {
          name: "--monorepo",
          description:
            "Placeholder for future monorepo outdated checks; `mise outdated --monorepo` is not implemented yet",
          hidden: true,
        },
        noHeader(),
      ],
      args: {
        name: "tool@version",
        description: "Tools to check, such as `node@20 python@3.10`",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: "patrons",
      description:
        "Show the individuals supporting mise as Patron-tier members",
      options: [
        json(),
        {
          name: "--refresh",
          description: "Fetch the list now instead of using the cached copy",
        },
      ],
    },
    {
      name: ["plugins", "p", "plugin", "plugin-list"],
      description: "Manage plugins",
      subcommands: [
        {
          name: ["install", "i", "a", "add"],
          description:
            "Install plugins from a configured source, Git URL, or archive",
          options: [
            {
              name: ["-a", "--all"],
              description:
                "Install every plugin the current config needs that is not installed yet",
              exclusiveOn: ["--force"],
            },
            force("Reinstall even if the plugin is already installed"),
          ],
          args: [
            {
              name: "new_plugin",
              description:
                "The plugin to install, or a URL to infer its name from",
              isOptional: true,
            },
            {
              name: "git_url",
              description:
                "Where to install from: a Git URL (optionally ending in #ref) or an archive URL",
              isOptional: true,
            },
          ],
        },
        {
          name: ["link", "ln"],
          description:
            "Link a local plugin directory into mise for development",
          options: [force("Replace an existing plugin with the same name")],
          args: [
            {
              name: "name",
              description:
                "The plugin name, or the plugin directory when DIR is omitted",
            },
            {
              name: "dir",
              description:
                "The local path to the plugin, such as ./mise-my-tool",
              isOptional: true,
              template: "folders",
            },
          ],
        },
        {
          name: ["ls", "list"],
          description: "List installed plugins",
          options: [
            {
              name: ["-a", "--all"],
              description:
                "List all available remote plugins (same as `mise plugins ls-remote`)",
              hidden: true,
            },
            {
              name: ["-c", "--core"],
              description:
                "List the core tools built into mise instead of installed plugins",
              exclusiveOn: ["--all"],
            },
            {
              name: ["-o", "--outdated"],
              description:
                "Only show plugins whose Git remote has newer commits",
            },
            urls(),
            {
              name: "--refs",
              description:
                "Show each plugin's Git ref and commit, such as `main 1234abc`",
              hidden: true,
            },
            {
              name: "--user",
              description: "List installed plugins",
              exclusiveOn: ["--all"],
            },
          ],
        },
        {
          name: ["ls-remote", "list-remote", "list-all"],
          description:
            "List registry tools that have an asdf or vfox plugin backend",
          options: [
            urls(
              "Show the plugin source for each shorthand, e.g. vfox:jdx/vfox-poetry"
            ),
            {
              name: "--only-names",
              description:
                "Only show the name of each plugin, without the `*` marking installed plugins",
            },
          ],
        },
        {
          name: ["uninstall", "remove", "rm"],
          description: "Remove an installed plugin",
          options: [
            all("Remove all plugins"),
            {
              name: ["-p", "--purge"],
              description:
                "Also remove a tool plugin's installs, downloads, and cache",
            },
          ],
          args: {
            name: "plugin",
            description: "Plugins to remove",
            isOptional: true,
            isVariadic: true,
            generators: plugins,
          },
        },
        {
          name: ["update", "up", "upgrade"],
          description: "Update installed plugins",
          args: {
            name: "plugin",
            description:
              "Plugins to update; append #ref to switch to a branch, tag, or commit",
            isOptional: true,
            isVariadic: true,
            generators: plugins,
          },
        },
      ],
      options: [
        {
          name: ["-a", "--all"],
          description:
            "List all available remote plugins (same as `mise plugins ls-remote`)",
          hidden: true,
        },
        {
          name: ["-c", "--core"],
          description:
            "List the core tools built into mise instead of installed plugins",
          exclusiveOn: ["--all"],
        },
        urls(),
        {
          name: "--refs",
          description:
            "Show each plugin's Git ref and commit, such as `main 1234abc`",
          hidden: true,
        },
        {
          name: "--user",
          description: "List installed plugins",
          exclusiveOn: ["--all"],
        },
      ],
    },
    {
      name: ["deps", "dep", "prepare"],
      description: "[experimental] Manage project dependencies",
      subcommands: [
        {
          name: "add",
          description: "Add packages to the project's dependencies",
          options: [
            {
              name: ["-D", "--dev"],
              description: "Add as a development dependency",
            },
          ],
          args: {
            name: "packages",
            description:
              "Packages to add, such as `npm:react` or `npm:@types/react@19`",
            isVariadic: true,
          },
        },
        {
          name: "install",
          description: "Install project dependencies",
          options: [
            {
              name: "--explain",
              description:
                "Show why a provider is fresh or stale, and exit non-zero unless it is fresh (requires a PROVIDER argument)",
            },
            force("Run providers even when their outputs are up to date"),
            dryRun("Show which providers would run, without running them"),
            {
              name: "--list",
              description:
                "List configured providers with their status, sources, and outputs",
            },
            monorepo(),
            {
              name: "--only",
              description: "Run only these providers",
              isRepeatable: true,
              args: { name: "provider" },
            },
            {
              name: "--skip",
              description: "Skip these providers",
              isRepeatable: true,
              args: { name: "provider" },
            },
          ],
          args: {
            name: "provider",
            description: "Run only this provider, or explain it with --explain",
            isOptional: true,
          },
        },
        {
          name: "remove",
          description: "Remove packages from the project's dependencies",
          args: {
            name: "packages",
            description: "Packages to remove, such as `npm:lodash`",
            isVariadic: true,
          },
        },
      ],
      options: [
        {
          name: "--explain",
          description:
            "Show why a provider is fresh or stale, and exit non-zero unless it is fresh (requires a PROVIDER argument)",
        },
        force("Run providers even when their outputs are up to date"),
        dryRun("Show which providers would run, without running them"),
        {
          name: "--list",
          description:
            "List configured providers with their status, sources, and outputs",
        },
        monorepo(),
        {
          name: "--only",
          description: "Run only these providers",
          isRepeatable: true,
          args: { name: "provider" },
        },
        {
          name: "--skip",
          description: "Skip these providers",
          isRepeatable: true,
          args: { name: "provider" },
        },
      ],
      args: {
        name: "provider",
        description: "Run only this provider, or explain it with --explain",
        isOptional: true,
      },
    },
    {
      name: "prune",
      description: "Delete tool versions that nothing uses",
      options: [
        dryRun(),
        {
          name: "--configs",
          description:
            "Only forget tracked, trusted, and ignored config files that no longer exist",
          exclusiveOn: ["--system"],
        },
        dryRunCode(
          "Like --dry-run, but exit with code 1 if there are tools to prune"
        ),
        {
          name: "--monorepo",
          description:
            "Placeholder for future monorepo pruning; `mise prune --monorepo` is not implemented yet",
          hidden: true,
        },
        {
          name: "--system",
          description:
            "Delete unused versions from the system installs directory instead of your own",
        },
        { name: "--tools", description: "Only delete unused tool versions" },
      ],
      args: {
        name: "installed_tool",
        description: "Prune only these tools",
        isOptional: true,
        isVariadic: true,
        generators: installedTools,
      },
    },
    {
      name: "registry",
      description: "List registry shorthand names and their backends",
      options: [
        {
          name: ["-b", "--backend"],
          description: "Show only tools for this backend",
          args: { name: "backend", generators: backends },
        },
        complete(),
        {
          name: "--hide-aliased",
          description: "Hide names that are aliases of another registry tool",
        },
        json(),
        {
          name: "--security",
          description:
            "Include security features for each tool's backends in JSON output",
          dependsOn: ["--json"],
        },
      ],
      args: {
        name: "name",
        description:
          "Show only this tool's backends, in the order mise prefers them",
        isOptional: true,
      },
    },
    {
      name: "reshim",
      description: "Create shims for executables provided by installed tools",
      options: [
        force("Rebuild all mise-owned shims"),
        {
          name: "--system",
          description:
            "Rebuild the system shims, for tools installed with `mise install --system`",
        },
      ],
    },
    {
      name: ["run", "r"],
      description: "Run tasks and their dependencies",
      options: [
        {
          name: "--affected",
          description: "Run matching tasks only where Git changes affect them",
        },
        {
          name: "--affected-base",
          description: "Git base revision for `--affected`",
          dependsOn: ["--affected"],
          args: { name: "rev" },
        },
        {
          name: "--affected-committed",
          description:
            "Count committed changes between the base and head revisions",
          dependsOn: ["--affected"],
        },
        {
          name: "--affected-explain",
          description: "Explain why `--affected` selected each project or task",
          exclusiveOn: ["--affected-json"],
          dependsOn: ["--affected"],
        },
        {
          name: "--affected-head",
          description: "Git head revision for `--affected`",
          dependsOn: ["--affected"],
          args: { name: "rev" },
        },
        {
          name: "--affected-json",
          description:
            "Print the affected projects and tasks as JSON without running tasks",
          exclusiveOn: ["--affected-explain"],
          dependsOn: ["--affected"],
        },
        {
          name: "--affected-uncommitted",
          description: "Count staged and unstaged changes to tracked files",
          dependsOn: ["--affected"],
        },
        {
          name: "--affected-untracked",
          description: "Count untracked files that Git does not ignore",
          dependsOn: ["--affected"],
        },
        {
          name: "--at",
          description:
            "Run the tasks at another git revision, in a temporary worktree",
          args: { name: "rev" },
        },
        {
          name: "--at-setup",
          description:
            "Run this shell command in the `--at` worktree before the tasks",
          dependsOn: ["--at"],
          args: { name: "cmd" },
        },
        {
          name: "--all",
          description:
            "Open the task picker with tasks from every project in the monorepo",
          exclusiveOn: ["--affected"],
        },
        {
          name: "--global",
          description: "Open the task picker with only the global tasks",
          exclusiveOn: ["--affected", "--tag", "--no-global"],
        },
        {
          name: "--no-global",
          description: "Open the task picker without the global tasks",
          exclusiveOn: ["--affected", "--tag", "--global"],
        },
        {
          name: "--multi",
          description:
            "Open the task picker as a checklist and run every task you check",
          exclusiveOn: ["--affected", "--tag"],
        },
        continueOnError(),
        force("Run the tasks even if their outputs are up to date"),
        dryRun(
          "Print the tasks in the order they would run, without running them"
        ),
        {
          name: ["-o", "--output"],
          description: "How task output is displayed",
          args: { name: "output" },
        },
        raw(),
        {
          name: "--report-file",
          description:
            "Write a JSON report of every task the run scheduled to this file when the run ends",
          exclusiveOn: ["--dry-run"],
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--secrets",
          description:
            "[experimental] Give the named tasks these secrets (comma-separated); their dependencies and subtasks do not get them",
          isRepeatable: true,
          exclusiveOn: ["--affected"],
          args: { name: "secret" },
        },
        {
          name: "--secrets-all",
          description:
            "[experimental] Give the named tasks every secret the project can inject; their dependencies and subtasks do not get them",
          exclusiveOn: ["--secrets", "--affected"],
        },
        shell(),
        {
          name: ["-S", "--silent"],
          description: "Do not show any output except for errors",
        },
        {
          name: ["-t", "--tool"],
          description:
            "Extra tools to use with the tasks, e.g. node@24 python@3.13",
          isRepeatable: true,
          args: { name: "tool@version", generators: registryTools },
        },
        allowEnv(),
        allowNet,
        {
          name: "--allow-read",
          description:
            "Allow reads from a specific path (implies `--deny-read` for everything else)",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--allow-write",
          description:
            "Allow writes to a specific path (implies `--deny-write` for everything else)",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--allow-unix",
          description:
            "Allow connections to the Unix socket at a specific path, or to every socket under it if PATH is a directory (implies `--deny-unix` for every other socket). Abstract sockets created inside the sandbox stay reachable. Linux 7.1 or later only",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        denyAll,
        denyEnv(),
        denyNet,
        denyRead(),
        denyWrite,
        denyUnix(),
        freshEnv,
        noCache(),
        noDeps(),
        {
          name: "--no-timings",
          description:
            "Hide the elapsed time printed after each task completes",
        },
        skipDeps(),
        {
          name: "--skip-tools",
          description: "Do not install missing tools before running the tasks",
        },
        {
          name: "--task-cache",
          description: "[experimental] Set artifact cache access for this run",
          args: {
            name: "task_cache",
            default: "read-write",
            suggestions: [
              {
                name: "read-write",
                description: "Read cached results and write new results",
              },
              {
                name: "read-only",
                description: "Read cached results without writing new results",
              },
              {
                name: "write-only",
                description: "Write new results without reading cached results",
              },
              {
                name: "off",
                description: "Disable task output caching for this run",
              },
              {
                name: "local-only",
                description: "Read and write only the local cache",
              },
            ],
          },
        },
        {
          name: "--task-cache-explain",
          description:
            "[experimental] Explain the inputs that produced each task's artifact cache key",
        },
        {
          name: "--task-cache-explain-json",
          description:
            "[experimental] Print cache-key input details as JSON Lines without running tasks (requires `--dry-run`)",
          exclusiveOn: ["--task-cache-explain"],
          dependsOn: ["--dry-run"],
        },
        {
          name: "--task-cache-stats",
          description:
            "[experimental] Report artifact cache hits, restored bytes, and time saved",
          exclusiveOn: ["--dry-run"],
        },
        {
          name: "--tag",
          description:
            "Run only the matching tasks that have this tag; repeat to accept any of several",
          isRepeatable: true,
          exclusiveOn: ["--all"],
          args: { name: "tag" },
        },
        {
          name: "--timeout",
          description:
            "Stop the run if it takes longer than this, e.g. 30s or 5m",
          args: { name: "timeout" },
        },
        {
          name: "--lock-timeout",
          description:
            "Fail a task that waits longer than this for a lock, e.g. 30s or 5m",
          args: { name: "lock_timeout" },
        },
        {
          name: "--timings",
          description: "Show the elapsed time after each task completes",
          hidden: true,
        },
      ],
      args: [
        { name: "task", generators: tasks, isOptional: true },
        { name: "args", isOptional: true, isVariadic: true },
      ],
    },
    {
      name: "search",
      description: "Search for available tools",
      options: [
        all(
          "Search every source: the registry, aqua, installed backend plugins, and the npm, cargo, gem, and dotnet package registries"
        ),
        {
          name: ["-i", "--interactive"],
          description: "Show an interactive search menu",
          exclusiveOn: ["--match-type", "--no-header"],
        },
        {
          name: ["-m", "--match-type"],
          description: "Match type: equal, contains, or fuzzy",
          args: {
            name: "match_type",
            default: "fuzzy",
            suggestions: ["equal", "contains", "fuzzy"],
          },
        },
        noHeader(),
        complete(),
        {
          name: "--complete-ids",
          description: "Print only tool identifiers for shell completions",
          hidden: true,
        },
      ],
      args: {
        name: "name",
        description: "The tool to search for",
        isOptional: true,
      },
    },
    {
      name: "secrets",
      description: "[experimental] Inspect the project's secrets source",
      subcommands: [
        {
          name: ["ls", "list"],
          description:
            "[experimental] List secret names from the project's secrets source",
          options: [
            json(),
            noHeader(),
            complete(
              "Render completions: the injectable key names, one per line"
            ),
          ],
        },
      ],
      options: [json(), noHeader()],
    },
    {
      name: "self-update",
      description: "Update mise itself",
      options: [
        {
          name: "--minimum-release-age",
          description: "Minimum release age for this update, such as 7d",
          args: { name: "minimum_release_age" },
        },
        force("Update even if already up to date"),
        {
          name: "--no-plugins",
          description: "Do not update installed plugins",
        },
      ],
      args: {
        name: "version",
        description:
          "Update to a specific version, skipping the minimum release age",
        isOptional: true,
      },
    },
    {
      name: ["set", "ev", "env-vars"],
      description: "Set, show, or list environment variables in mise.toml",
      options: [
        global("Set the environment variable in the global config file"),
        {
          name: "--override",
          description:
            "Set the environment variable in the global override file, `config.override.toml`",
          exclusiveOn: ["--global", "--file"],
        },
        {
          name: "--age-encrypt",
          description:
            "[experimental] Encrypt the value with age before storing",
        },
        {
          name: "--age-key-file",
          description:
            "[experimental] Age identity file whose public keys to encrypt to",
          dependsOn: ["--age-encrypt"],
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--age-recipient",
          description:
            "[experimental] Age recipient (x25519 public key) for encryption",
          isRepeatable: true,
          dependsOn: ["--age-encrypt"],
          args: { name: "recipient" },
        },
        {
          name: "--age-ssh-recipient",
          description:
            "[experimental] SSH recipient (public key or path) for age encryption",
          isRepeatable: true,
          dependsOn: ["--age-encrypt"],
          args: { name: "path_or_pubkey" },
        },
        complete("Render completions"),
        {
          name: ["--file", "--path"],
          description: "The TOML file to update",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--no-redact",
          description: "Show raw values instead of redacting secrets",
        },
        {
          name: "--prompt",
          description:
            "Prompt for environment variable values (input is masked only with --age-encrypt)",
        },
        {
          name: ["--remove", "--rm", "--unset"],
          description: "Remove the environment variable from config file",
          hidden: true,
          isRepeatable: true,
          args: { name: "env_key", generators: envKeys },
        },
        {
          name: "--stdin",
          description: "Read the value from stdin, for multiline input",
          exclusiveOn: ["--prompt"],
        },
      ],
      args: {
        name: "env_var",
        description:
          "Environment variables to set, such as NODE_ENV=production",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "settings",
      description: "Manage settings",
      subcommands: [
        {
          name: "add",
          description: "Append a value to an array setting",
          options: [
            local(),
            {
              name: "--override",
              description:
                "Write to the global override file, `config.override.toml`",
              exclusiveOn: ["--local"],
            },
          ],
          args: [
            {
              name: "setting",
              description: "The array setting to append to",
              generators: settings,
            },
            {
              name: "value",
              description: "The value to append (or pass SETTING=VALUE)",
              isOptional: true,
            },
          ],
        },
        {
          name: "get",
          description: "Show the effective value of a setting",
          options: [
            local(
              "Read only the explicit settings in the nearest project config"
            ),
          ],
          args: {
            name: "setting",
            description: "The setting to show",
            generators: settings,
          },
        },
        {
          name: ["ls", "list"],
          description: "List configured settings and their sources",
          options: [
            all(),
            json(),
            local("Use only the nearest project config"),
            { name: ["-T", "--toml"], description: "Output in TOML format" },
            complete(
              "Print all settings with descriptions for shell completions"
            ),
            jsonExtended(),
          ],
          args: {
            name: "setting",
            description:
              "Only show this setting, or the settings under this prefix such as `python`",
            isOptional: true,
            generators: settings,
          },
        },
        {
          name: ["set", "create"],
          description: "Set a setting",
          options: [
            local(),
            {
              name: "--override",
              description:
                "Write to the global override file, `config.override.toml`",
              exclusiveOn: ["--local"],
            },
          ],
          args: [
            {
              name: "setting",
              description: "The setting to set",
              generators: settings,
            },
            {
              name: "value",
              description: "The value to set (or pass SETTING=VALUE)",
              isOptional: true,
            },
          ],
        },
        {
          name: ["unset", "rm", "remove", "delete", "del"],
          description: "Remove a setting from the global or project config",
          options: [
            local(),
            {
              name: "--override",
              description:
                "Write to the global override file, `config.override.toml`",
              exclusiveOn: ["--local"],
            },
          ],
          args: { name: "key", description: "The setting to remove" },
        },
      ],
      options: [
        all(),
        json(),
        local("Use only the nearest project config"),
        { name: ["-T", "--toml"], description: "Output in TOML format" },
        complete("Print all settings with descriptions for shell completions"),
        jsonExtended(),
      ],
      args: [
        {
          name: "setting",
          description:
            "Only show this setting, or the settings under this prefix such as `python`",
          isOptional: true,
          generators: settings,
        },
        { name: "value", description: "The value to set", isOptional: true },
      ],
    },
    {
      name: ["shell", "sh"],
      description: "Set a tool version for the current shell session",
      options: [
        {
          name: ["-u", "--unset"],
          description: "Remove a version set earlier with `mise shell`",
        },
        {
          name: "--all",
          description:
            "With `--unset`, remove every `MISE_<TOOL>_VERSION` in this shell",
        },
      ],
      args: {
        name: "tool@version",
        description: "Tools to set, such as node@20",
        isOptional: true,
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: "ssh",
      description:
        "Open an SSH session, optionally borrowing read-only GitHub access",
      options: [
        {
          name: ["-i", "--identity-file"],
          description: "SSH identity file",
          args: { name: "identity_file" },
        },
        {
          name: ["-p", "--port"],
          description: "SSH port",
          args: { name: "port" },
        },
        {
          name: ["-o", "--ssh-option"],
          description: "OpenSSH option; repeat for multiple options",
          isRepeatable: true,
          args: { name: "ssh_option" },
        },
        {
          name: "--github-relay-read-only",
          description: "Borrow read-only GitHub access for this session only",
        },
        {
          name: "--github-relay-repo",
          description:
            "GitHub repository the host may read; repeat for more repositories",
          isRepeatable: true,
          args: { name: "owner/repo" },
        },
        {
          name: "--github-relay-all-repos",
          description:
            "Allow reads of every repository your local GitHub credentials can access",
        },
        {
          name: "--github-relay-log-requests",
          description: "Log sanitized relay requests on local stderr",
          exclusiveOn: ["--github-relay-no-log-requests"],
        },
        {
          name: "--github-relay-no-log-requests",
          description:
            "Turn off request logging even if the github_relay.log_requests setting is on",
        },
        {
          name: "--github-relay-log-format",
          description:
            "Relay log and summary format: text or jsonl (default: the github_relay.log_format setting)",
          args: { name: "format" },
        },
        {
          name: "--github-relay-max-duration",
          description:
            "End borrowed access after a duration such as 1h; 0s lasts the whole session",
          args: { name: "duration" },
        },
        {
          name: "--relay-session",
          description: "Internal session adapter",
          hidden: true,
          args: { name: "relay_session" },
        },
        {
          name: "--repository-bundle",
          hidden: true,
          args: { name: "repository_bundle" },
        },
        {
          name: "--repository-origin",
          hidden: true,
          args: { name: "repository_origin" },
        },
        {
          name: "--repository-revision",
          hidden: true,
          args: { name: "repository_revision" },
        },
        { name: "--repository-update", hidden: true },
        {
          name: "--repository-require-branch",
          description: "The bundled branch was requested with `?ref=`",
          hidden: true,
        },
        { name: "--repository-yes", hidden: true },
        {
          name: "--repository-dry-run",
          description:
            "Preview the transferred repository's installation without writing it",
          hidden: true,
        },
        {
          name: "--repository-preview-directory",
          hidden: true,
          args: { name: "repository_preview_directory" },
        },
        { name: "--global-config-directory", hidden: true },
        {
          name: "--sudo-askpass",
          description:
            "Internal `SUDO_ASKPASS` helper of `mise bootstrap remote`: print the password the controlling mise serves on this socket",
          hidden: true,
          args: { name: "socket" },
        },
      ],
      args: [
        {
          name: "destination",
          description: "OpenSSH destination or SSH config alias (required)",
          isOptional: true,
        },
        {
          name: "command",
          description:
            "Command to execute after --; omit for an interactive shell",
          isOptional: true,
          isVariadic: true,
          isCommand: true,
        },
      ],
    },
    {
      name: "shell-alias",
      description: "Manage shell aliases",
      subcommands: [
        {
          name: "get",
          description: "Show the command for a shell alias",
          args: { name: "shell_alias", description: "The alias to show" },
        },
        {
          name: ["ls", "list"],
          description: "List shell aliases",
          options: [noHeader()],
        },
        {
          name: ["set", "add", "create"],
          description: "Set a shell alias in the global config",
          args: [
            { name: "shell_alias", description: "The alias name" },
            {
              name: "command",
              description: "The command to run (or pass ALIAS=COMMAND)",
              isOptional: true,
            },
          ],
        },
        {
          name: ["unset", "rm", "remove", "delete", "del"],
          description: "Remove a shell alias from the global config",
          args: { name: "shell_alias", description: "The alias to remove" },
        },
      ],
      options: [noHeader()],
    },
    {
      name: ["skills", "skill"],
      description: "List and link agent skills",
      subcommands: [
        {
          name: ["ls", "list"],
          description: "List the skills of the active tools and of `[skills]`",
          options: [json()],
        },
        {
          name: "sync",
          description: "Link skills where an agent looks for them",
          options: [
            {
              name: "--dir",
              description: "The directory to link skills into",
              args: { name: "dir", template: "folders" },
            },
            {
              name: ["-g", "--global"],
              description:
                "Link into the skills.dir directory under your home directory instead of the project's",
              exclusiveOn: ["--dir"],
            },
            prune(
              "Remove links mise made for skills that are no longer active"
            ),
          ],
        },
        {
          name: "upgrade",
          description:
            "Move declared skills to the newest commit their `ref` names",
          options: [
            global("Only upgrade the skills of the global config"),
            dryRun(),
            minimumReleaseAge(
              "Only move to commits made before this date or older than this duration"
            ),
          ],
          args: {
            name: "name",
            description:
              "Skills to upgrade, by their names in `[skills]`; all of them when omitted",
            isOptional: true,
            isVariadic: true,
          },
        },
      ],
    },
    {
      name: "sponsors",
      description:
        "Show the companies sponsoring mise and the jdx.dev open source tools",
    },
    {
      name: "sync",
      description: "Use tool versions installed by other version managers",
      requiresSubcommand: true,
      subcommands: [
        {
          name: "node",
          description:
            "Symlink node versions installed by nvm, nodenv, or Homebrew into mise",
          options: [
            { name: "--brew", description: "Get tool versions from Homebrew" },
            { name: "--nodenv", description: "Get tool versions from nodenv" },
            { name: "--nvm", description: "Get tool versions from nvm" },
          ],
        },
        {
          name: "python",
          description:
            "Symlink python versions installed by pyenv or uv into mise",
          options: [
            { name: "--pyenv", description: "Get tool versions from pyenv" },
            {
              name: "--uv",
              description:
                "Link uv's python versions into mise and mise's python versions into uv",
            },
          ],
        },
        {
          name: "ruby",
          description: "Symlink ruby versions installed by Homebrew into mise",
          options: [
            {
              name: "--brew",
              description: "Get tool versions from Homebrew",
              isRequired: true,
            },
          ],
        },
      ],
    },
    {
      name: ["tasks", "t", "task"],
      description: "Manage tasks",
      subcommands: [
        {
          name: "add",
          description: "Add a task",
          options: [
            {
              name: ["-f", "--file"],
              description: "Create a file task instead of a TOML task",
            },
            {
              name: ["-F", "--force"],
              description:
                "Replace a task that already has this name in the file",
            },
            dryRun("Show what would be written without writing it"),
            json("Print what was written as JSON"),
            env(),
            global(),
            {
              name: ["-p", "--path"],
              description:
                "Use this config file, or the config file in this directory",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: ["-a", "--alias"],
              description: "Other names for the task",
              isRepeatable: true,
              args: { name: "alias" },
            },
            {
              name: ["-d", "--depends"],
              description: "Tasks to run before this one",
              isRepeatable: true,
              args: { name: "task", generators: tasks },
            },
            {
              name: ["-D", "--dir"],
              description: "Run the task in a specific directory",
              args: { name: "dir", template: "folders" },
            },
            {
              name: ["-H", "--hide"],
              description: "Hide the task from `mise tasks` and completions",
            },
            raw(
              "Connect the task directly to the terminal's stdin, stdout, and stderr"
            ),
            {
              name: ["-s", "--sources"],
              description: "Glob patterns of files this task uses as input",
              isRepeatable: true,
              args: { name: "glob" },
            },
            {
              name: ["-w", "--wait-for"],
              description:
                "Wait for these tasks to finish if they are also being run",
              isRepeatable: true,
              args: { name: "task", generators: tasks },
            },
            {
              name: "--confirm",
              description:
                "Ask this question before the task runs, and run it only if the answer is yes",
              args: { name: "message" },
            },
            {
              name: "--depends-post",
              description: "Tasks to run after this one",
              isRepeatable: true,
              args: { name: "task", generators: tasks },
            },
            {
              name: "--description",
              description: "Description of the task",
              args: { name: "description" },
            },
            {
              name: "--env-var",
              description:
                "Set an environment variable for the task; repeat for several",
              isRepeatable: true,
              args: { name: "key=value" },
            },
            {
              name: "--outputs",
              description:
                "Glob patterns of files this task creates, used to skip it when they are up to date",
              isRepeatable: true,
              args: { name: "glob" },
            },
            {
              name: "--run-windows",
              description:
                "Command to run on Windows (TOML tasks only; ignored with `--file`)",
              args: { name: "command" },
            },
            {
              name: "--shell",
              description: "Run the task in a specific shell",
              args: { name: "shell" },
            },
            {
              name: "--tools",
              description:
                "Tool the task needs, such as node@24 or npm:prettier@3; repeat for several",
              isRepeatable: true,
              args: { name: "tool@version", generators: registryTools },
            },
            {
              name: "--usage",
              description:
                "Usage spec for the task's arguments and flags: https://usage.jdx.dev/spec/",
              args: { name: "spec" },
            },
          ],
          args: [
            {
              name: "task",
              description: "Name of the task to add",
              generators: tasks,
            },
            {
              name: "run",
              description: "Command to run, given after `--`",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
        {
          name: "deps",
          description: "Show the dependency tree of tasks",
          options: [
            {
              name: "--compact",
              description:
                "Collapse repeated dependencies after their first occurrence",
              exclusiveOn: ["--dot"],
            },
            {
              name: "--dot",
              description: "Display dependencies in DOT format",
            },
            hidden,
          ],
          args: {
            name: "tasks",
            description: "Tasks to show (default: all tasks)",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "edit",
          description: "Open a task in your editor",
          options: [
            {
              name: ["-p", "--path"],
              description: "Print the task's file path instead of opening it",
            },
          ],
          args: {
            name: "task",
            description: "Task to edit",
            generators: tasks,
          },
        },
        {
          name: "graph",
          description: "Show the monorepo project graph",
          options: [
            json("Output the project graph as JSON"),
            {
              name: "--explain",
              description:
                "Show which provider and workspace file each project, dependency, and task field came from",
              exclusiveOn: ["--json"],
            },
            noHeader("Do not print table headers"),
          ],
        },
        {
          name: "history",
          description: "Show recent task runs and how long they took",
          options: [
            {
              name: ["-s", "--summary"],
              description:
                "Show one line per task: runs, failures, median and last duration, last status",
            },
            json(),
          ],
          args: {
            name: "task",
            description: "Only show runs of this task",
            isOptional: true,
            generators: tasks,
          },
        },
        {
          name: "info",
          description: "Show a task's definition",
          options: [json()],
          args: {
            name: "task",
            description: "Name of the task to get information about",
            generators: tasks,
          },
        },
        {
          name: "log",
          description: "Print the output of a task's last run",
          options: [
            {
              name: "--path",
              description:
                "Print the path of the log file instead of its contents",
            },
          ],
          args: {
            name: "task",
            description: "Name of the task",
            generators: tasks,
          },
        },
        {
          name: "ls",
          description: "List available tasks",
          options: tasksLsOptions,
        },
        {
          name: ["run", "r"],
          description: "Run tasks; an alias for `mise run`",
          hidden: true,
          options: [
            {
              name: "--affected",
              description:
                "Run matching tasks only where Git changes affect them",
            },
            {
              name: "--affected-base",
              description: "Git base revision for `--affected`",
              dependsOn: ["--affected"],
              args: { name: "rev" },
            },
            {
              name: "--affected-committed",
              description:
                "Count committed changes between the base and head revisions",
              dependsOn: ["--affected"],
            },
            {
              name: "--affected-explain",
              description:
                "Explain why `--affected` selected each project or task",
              exclusiveOn: ["--affected-json"],
              dependsOn: ["--affected"],
            },
            {
              name: "--affected-head",
              description: "Git head revision for `--affected`",
              dependsOn: ["--affected"],
              args: { name: "rev" },
            },
            {
              name: "--affected-json",
              description:
                "Print the affected projects and tasks as JSON without running tasks",
              exclusiveOn: ["--affected-explain"],
              dependsOn: ["--affected"],
            },
            {
              name: "--affected-uncommitted",
              description: "Count staged and unstaged changes to tracked files",
              dependsOn: ["--affected"],
            },
            {
              name: "--affected-untracked",
              description: "Count untracked files that Git does not ignore",
              dependsOn: ["--affected"],
            },
            {
              name: "--at",
              description:
                "Run the tasks at another git revision, in a temporary worktree",
              args: { name: "rev" },
            },
            {
              name: "--at-setup",
              description:
                "Run this shell command in the `--at` worktree before the tasks",
              dependsOn: ["--at"],
              args: { name: "cmd" },
            },
            {
              name: "--all",
              description:
                "Open the task picker with tasks from every project in the monorepo",
              exclusiveOn: ["--affected"],
            },
            {
              name: "--global",
              description: "Open the task picker with only the global tasks",
              exclusiveOn: ["--affected", "--tag", "--no-global"],
            },
            {
              name: "--no-global",
              description: "Open the task picker without the global tasks",
              exclusiveOn: ["--affected", "--tag", "--global"],
            },
            {
              name: "--multi",
              description:
                "Open the task picker as a checklist and run every task you check",
              exclusiveOn: ["--affected", "--tag"],
            },
            continueOnError(),
            force("Run the tasks even if their outputs are up to date"),
            dryRun(
              "Print the tasks in the order they would run, without running them"
            ),
            {
              name: ["-o", "--output"],
              description: "How task output is displayed",
              args: { name: "output" },
            },
            raw(),
            {
              name: "--report-file",
              description:
                "Write a JSON report of every task the run scheduled to this file when the run ends",
              exclusiveOn: ["--dry-run"],
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--secrets",
              description:
                "[experimental] Give the named tasks these secrets (comma-separated); their dependencies and subtasks do not get them",
              isRepeatable: true,
              exclusiveOn: ["--affected"],
              args: { name: "secret" },
            },
            {
              name: "--secrets-all",
              description:
                "[experimental] Give the named tasks every secret the project can inject; their dependencies and subtasks do not get them",
              exclusiveOn: ["--secrets", "--affected"],
            },
            shell(),
            {
              name: ["-S", "--silent"],
              description: "Do not show any output except for errors",
            },
            {
              name: ["-t", "--tool"],
              description:
                "Extra tools to use with the tasks, e.g. node@24 python@3.13",
              isRepeatable: true,
              args: { name: "tool@version", generators: registryTools },
            },
            allowEnv(),
            allowNet,
            {
              name: "--allow-read",
              description:
                "Allow reads from a specific path (implies `--deny-read` for everything else)",
              isRepeatable: true,
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--allow-write",
              description:
                "Allow writes to a specific path (implies `--deny-write` for everything else)",
              isRepeatable: true,
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--allow-unix",
              description:
                "Allow connections to the Unix socket at a specific path, or to every socket under it if PATH is a directory (implies `--deny-unix` for every other socket). Abstract sockets created inside the sandbox stay reachable. Linux 7.1 or later only",
              isRepeatable: true,
              args: { name: "path", template: "filepaths" },
            },
            denyAll,
            denyEnv(),
            denyNet,
            denyRead(),
            denyWrite,
            denyUnix(),
            freshEnv,
            noCache(),
            noDeps(),
            {
              name: "--no-timings",
              description:
                "Hide the elapsed time printed after each task completes",
            },
            skipDeps(),
            {
              name: "--skip-tools",
              description:
                "Do not install missing tools before running the tasks",
            },
            {
              name: "--task-cache",
              description:
                "[experimental] Set artifact cache access for this run",
              args: {
                name: "task_cache",
                default: "read-write",
                suggestions: [
                  {
                    name: "read-write",
                    description: "Read cached results and write new results",
                  },
                  {
                    name: "read-only",
                    description:
                      "Read cached results without writing new results",
                  },
                  {
                    name: "write-only",
                    description:
                      "Write new results without reading cached results",
                  },
                  {
                    name: "off",
                    description: "Disable task output caching for this run",
                  },
                  {
                    name: "local-only",
                    description: "Read and write only the local cache",
                  },
                ],
              },
            },
            {
              name: "--task-cache-explain",
              description:
                "[experimental] Explain the inputs that produced each task's artifact cache key",
            },
            {
              name: "--task-cache-explain-json",
              description:
                "[experimental] Print cache-key input details as JSON Lines without running tasks (requires `--dry-run`)",
              exclusiveOn: ["--task-cache-explain"],
              dependsOn: ["--dry-run"],
            },
            {
              name: "--task-cache-stats",
              description:
                "[experimental] Report artifact cache hits, restored bytes, and time saved",
              exclusiveOn: ["--dry-run"],
            },
            {
              name: "--tag",
              description:
                "Run only the matching tasks that have this tag; repeat to accept any of several",
              isRepeatable: true,
              exclusiveOn: ["--all"],
              args: { name: "tag" },
            },
            {
              name: "--timeout",
              description:
                "Stop the run if it takes longer than this, e.g. 30s or 5m",
              args: { name: "timeout" },
            },
            {
              name: "--lock-timeout",
              description:
                "Fail a task that waits longer than this for a lock, e.g. 30s or 5m",
              args: { name: "lock_timeout" },
            },
            {
              name: "--timings",
              description: "Show the elapsed time after each task completes",
              hidden: true,
            },
          ],
          args: [
            { name: "task", generators: tasks, isOptional: true },
            { name: "args", isOptional: true, isVariadic: true },
          ],
        },
        {
          name: ["rm", "remove"],
          description: "Remove tasks",
          options: [
            dryRun("Show what would be removed without removing it"),
            json("Print what was removed as JSON"),
            env(),
            global(),
            {
              name: ["-p", "--path"],
              description:
                "Use this config file, or the config file in this directory",
              args: { name: "path", template: "filepaths" },
            },
          ],
          args: {
            name: "tasks",
            description: "Tasks to remove",
            isVariadic: true,
          },
        },
        {
          name: "set",
          description: "Change fields of an existing TOML task",
          options: [
            dryRun("Show what would be written without writing it"),
            json("Print what was written as JSON"),
            {
              name: ["-u", "--unset"],
              description:
                "Remove this field from the task; repeat for several",
              isRepeatable: true,
              args: { name: "field" },
            },
            env(),
            global(),
            {
              name: ["-p", "--path"],
              description:
                "Use this config file, or the config file in this directory",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: ["-a", "--alias"],
              description: "Other names for the task",
              isRepeatable: true,
              args: { name: "alias" },
            },
            {
              name: ["-d", "--depends"],
              description: "Tasks to run before this one",
              isRepeatable: true,
              args: { name: "task", generators: tasks },
            },
            {
              name: ["-D", "--dir"],
              description: "Run the task in a specific directory",
              args: { name: "dir", template: "folders" },
            },
            {
              name: ["-H", "--hide"],
              description: "Hide the task from `mise tasks` and completions",
            },
            raw(
              "Connect the task directly to the terminal's stdin, stdout, and stderr"
            ),
            {
              name: ["-s", "--sources"],
              description: "Glob patterns of files this task uses as input",
              isRepeatable: true,
              args: { name: "glob" },
            },
            {
              name: ["-w", "--wait-for"],
              description:
                "Wait for these tasks to finish if they are also being run",
              isRepeatable: true,
              args: { name: "task", generators: tasks },
            },
            {
              name: "--confirm",
              description:
                "Ask this question before the task runs, and run it only if the answer is yes",
              args: { name: "message" },
            },
            {
              name: "--depends-post",
              description: "Tasks to run after this one",
              isRepeatable: true,
              args: { name: "task", generators: tasks },
            },
            {
              name: "--description",
              description: "Description of the task",
              args: { name: "description" },
            },
            {
              name: "--env-var",
              description:
                "Set an environment variable for the task; repeat for several",
              isRepeatable: true,
              args: { name: "key=value" },
            },
            {
              name: "--outputs",
              description:
                "Glob patterns of files this task creates, used to skip it when they are up to date",
              isRepeatable: true,
              args: { name: "glob" },
            },
            {
              name: "--run-windows",
              description:
                "Command to run on Windows (TOML tasks only; ignored with `--file`)",
              args: { name: "command" },
            },
            {
              name: "--shell",
              description: "Run the task in a specific shell",
              args: { name: "shell" },
            },
            {
              name: "--tools",
              description:
                "Tool the task needs, such as node@24 or npm:prettier@3; repeat for several",
              isRepeatable: true,
              args: { name: "tool@version", generators: registryTools },
            },
            {
              name: "--usage",
              description:
                "Usage spec for the task's arguments and flags: https://usage.jdx.dev/spec/",
              args: { name: "spec" },
            },
          ],
          args: [
            {
              name: "task",
              description: "Name of the task to change",
              generators: tasks,
            },
            {
              name: "run",
              description:
                "Command to run instead of the current one, given after `--`",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
        {
          name: "validate",
          description: "Check task definitions for errors",
          options: [
            {
              name: "--errors-only",
              description: "Only show errors (skip warnings)",
            },
            {
              name: "--json",
              description: "Output validation results in JSON format",
            },
          ],
          args: {
            name: "tasks",
            description: "Tasks to validate (default: all tasks)",
            isOptional: true,
            isVariadic: true,
          },
        },
      ],
      options: tasksLsOptions,
      args: {
        name: "task",
        description: "Task to show, as `mise tasks info` does",
        isOptional: true,
        generators: tasks,
      },
    },
    {
      name: "test-tool",
      description: "Test that a tool installs and runs",
      options: [
        {
          name: ["-a", "--all"],
          description:
            "Test every registry tool that defines a `test` and supports this OS",
          exclusiveOn: ["--all-config"],
        },
        {
          name: "--all-config",
          description: "Test all tools specified in config files",
          exclusiveOn: ["--all"],
        },
        {
          name: "--include-non-defined",
          description:
            "Also test registry tools that have no `test` entry by running `<tool> --version`",
        },
      ],
      args: {
        name: "tools",
        description: "Tools to test",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: "token",
      description: "Show which Git provider token mise uses",
      requiresSubcommand: true,
      subcommands: [
        {
          name: "forgejo",
          description: "Show the Forgejo token mise uses for a host",
          options: [unmask],
          args: {
            name: "host",
            description: "Forgejo hostname",
            isOptional: true,
            default: "codeberg.org",
          },
        },
        {
          name: "github",
          description: "Show the GitHub token mise uses for a host",
          options: [
            {
              name: "--git-credential",
              description: "Speak Git's credential helper protocol",
              hidden: true,
              args: { name: "git_credential" },
            },
            {
              name: "--oauth",
              description:
                "Use only native GitHub OAuth (a cached token, a refresh, or the device-code flow), ignoring other token sources",
            },
            {
              name: "--refresh",
              description:
                "With --oauth, get a new OAuth token even if the cached one has not expired, through the refresh-token grant or a new device-code flow. Use it after changing the GitHub App's installations or permissions: cached tokens keep their original access until they expire",
              dependsOn: ["--oauth"],
            },
            unmask,
          ],
          args: {
            name: "host",
            description: "GitHub hostname",
            isOptional: true,
            default: "github.com",
          },
        },
        {
          name: "gitlab",
          description: "Show the GitLab token mise uses for a host",
          options: [unmask],
          args: {
            name: "host",
            description: "GitLab hostname",
            isOptional: true,
            default: "gitlab.com",
          },
        },
      ],
    },
    {
      name: "tool",
      description: "Show information about a tool",
      options: [
        json(),
        { name: "--active", description: "Only show active versions" },
        { name: "--backend", description: "Only show backend field" },
        { name: "--config-source", description: "Only show config source" },
        { name: "--description", description: "Only show description field" },
        { name: "--installed", description: "Only show installed versions" },
        { name: "--requested", description: "Only show requested versions" },
        { name: "--tool-options", description: "Only show tool options" },
        {
          name: "--url",
          description: "Only show the project URL from the registry",
        },
      ],
      args: {
        name: "tool",
        description: "The tool, such as `node` or `aqua:jqlang/jq`",
        generators: registryTools,
      },
    },
    {
      name: "tool-stub",
      description: "Run a tool stub file",
      args: [
        {
          name: "file",
          description: "Path to the TOML tool stub file to execute",
        },
        {
          name: "args",
          description: "Arguments to pass to the tool",
          isOptional: true,
          isVariadic: true,
        },
      ],
    },
    {
      name: "trust",
      description: "Mark a config file as trusted",
      options: [
        {
          name: ["-a", "--all"],
          description:
            "Trust all config files in the current directory, its parents, and its subdirectories",
          exclusiveOn: ["--ignore", "--untrust"],
        },
        {
          name: "--ignore",
          description: "Do not trust this config and ignore it in the future",
          exclusiveOn: ["--untrust"],
        },
        {
          name: "--show",
          description:
            "Show the trust status of config files in the current directory and its parents",
        },
        {
          name: "--untrust",
          description: "Remove explicit trust for this config",
        },
        {
          name: "--worktrees",
          description:
            "Trust this config in every checkout of its git repository",
          exclusiveOn: ["--all", "--ignore", "--show"],
        },
      ],
      args: {
        name: "config_file",
        description: "The config file whose trust status to change",
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: "uninstall",
      description: "Remove installed tool versions",
      options: [
        all(
          "Remove every installed version of the named tools, or of every tool when none is named"
        ),
        {
          name: "--project",
          description:
            "Remove the installed versions the nearest project config requests",
          exclusiveOn: ["--all"],
        },
        dryRun(),
        dryRunCode(
          "Like --dry-run, but exit with code 1 if there are tools to uninstall"
        ),
      ],
      args: {
        name: "installed_tool@version",
        description: "Tools to remove, such as node@22.0.0",
        isOptional: true,
        isVariadic: true,
        generators: installedToolVersions,
      },
    },
    {
      name: "unset",
      description: "Remove environment variables from mise.toml",
      options: [
        file("The TOML file to edit instead of the default target"),
        global(),
        {
          name: "--override",
          description: "Use the global override file, `config.override.toml`",
          exclusiveOn: ["--global", "--file"],
        },
      ],
      args: {
        name: "env_key",
        description: "Environment variables to remove, such as NODE_ENV",
        isOptional: true,
        isVariadic: true,
        generators: envKeys,
      },
    },
    {
      name: "untrust",
      description: "Remove explicit trust for a config",
      args: {
        name: "config_file",
        description: "The config file to untrust",
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: ["unuse", "rm", "remove"],
      description:
        "Remove tool requests from config files and prune unused installations",
      options: [
        env(
          "Edit mise.<ENV>.toml in the current directory, or .mise.<ENV>.toml if that exists"
        ),
        global(
          "Use the global config file (`~/.config/mise/config.toml`) instead of the local one"
        ),
        {
          name: ["-p", "--path", "--file"],
          description:
            "Edit this config file, or the config file in this directory",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--override",
          description:
            "Write to the global override file, `config.override.toml`",
          exclusiveOn: ["--global", "--path"],
        },
        {
          name: "--no-prune",
          description: "Do not also prune the installed version",
        },
      ],
      args: {
        name: "installed_tool@version",
        description:
          "Tools to remove from the config, with the version written as in the config",
        isVariadic: true,
        generators: installedToolVersions,
      },
    },
    {
      name: ["upgrade", "up"],
      description: "Upgrade outdated tools",
      options: [
        {
          name: ["-b", "--bump"],
          description:
            "Upgrade past the configured range to the newest release, and update the config to match",
        },
        {
          name: "--pin",
          description:
            "With --bump, write the resolved version instead of keeping the request's precision",
          dependsOn: ["--bump"],
        },
        {
          name: ["-i", "--interactive"],
          description: "Choose which tools to upgrade from a multiselect menu",
        },
        {
          name: "-l",
          description: "Deprecated shorthand for --bump",
          deprecated: true,
          hidden: true,
        },
        dryRun(),
        {
          name: ["-x", "--exclude"],
          description: "Tools to exclude from upgrading, such as go python",
          isRepeatable: true,
          args: { name: "installed_tool", generators: installedTools },
        },
        {
          name: "--vulnerable",
          description: "Only upgrade tools with a known vulnerability",
        },
        dryRunCode(
          "Like --dry-run, but exit with code 1 if there are outdated tools"
        ),
        {
          name: "--inactive",
          description:
            "Also upgrade installed tools that the current config does not request",
          exclusiveOn: ["--local", "--no-global"],
        },
        {
          name: "--global",
          description: "Only upgrade tools defined in the global config",
          exclusiveOn: ["--local", "--no-global", "--inactive"],
        },
        {
          name: "--local",
          description: "Deprecated alias for --no-global",
          deprecated: true,
          exclusiveOn: ["--global", "--no-global"],
        },
        {
          name: "--no-global",
          description: "Only upgrade tools defined in project config files",
          exclusiveOn: ["--global", "--local"],
        },
        {
          name: "--minimum-release-age",
          description:
            "Only upgrade to versions released before this date or older than this duration",
          args: { name: "minimum_release_age" },
        },
        {
          name: "--monorepo",
          description:
            "Placeholder for future monorepo upgrades; `mise upgrade --monorepo` is not implemented yet",
          hidden: true,
        },
        {
          name: "--no-prune",
          description:
            "Do not uninstall the versions that were upgraded away from",
        },
        prune(
          "Immediately uninstall the versions that were upgraded away from"
        ),
      ],
      args: {
        name: "installed_tool@version",
        description: "Tools to upgrade, such as node@20 python@3.10",
        isOptional: true,
        isVariadic: true,
        generators: installedToolVersions,
      },
    },
    { name: "usage", description: "Generate a usage CLI spec", hidden: true },
    {
      name: ["use", "u"],
      description: "Install a tool and add it to configuration",
      options: [
        env(
          "Write mise.<ENV>.toml in the current directory, or .mise.<ENV>.toml if that exists"
        ),
        force("Reinstall even if already installed"),
        global("Write to the global config instead of the project config"),
        dryRun(),
        {
          name: ["-p", "--path"],
          description:
            "Write to this config file, or to the config file in this directory",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--override",
          description:
            "Write to the global override file, `config.override.toml`",
          exclusiveOn: ["--global", "--path"],
        },
        dryRunCode(
          "Like --dry-run, but exit with code 1 if there are changes to make"
        ),
        fuzzy("Write the version as requested, such as `20` for node@20"),
        {
          name: "--minimum-release-age",
          description:
            "Only install versions released before this date or older than this duration",
          args: { name: "minimum_release_age" },
        },
        pin("Write the resolved version, such as `20.19.5` for node@20"),
        remove("Remove these tools from the config file"),
        {
          name: "--postinstall",
          description: "Command to run after installing this tool",
          isRepeatable: true,
          args: { name: "command" },
        },
        {
          name: "--tool-option",
          description:
            "Set an option for the tool that follows; repeat for several options",
          isRepeatable: true,
          args: { name: "key=value" },
        },
      ],
      args: {
        name: "tool@version",
        description:
          "Tool to add to the config file, such as node@24, cargo:ripgrep@latest, or npm:prettier@3",
        isVariadic: true,
        generators: registryTools,
      },
    },
    {
      name: "vars",
      description: "List, set, and ask for config vars",
      subcommands: [
        {
          name: ["ls", "list"],
          description: "List every var, with the file it comes from",
          options: [
            json(),
            jsonExtended(),
            {
              name: "--no-header",
              description: "Do not print the table header",
              exclusiveOn: ["--json", "--json-extended"],
            },
          ],
        },
        {
          name: "prompt",
          description:
            "Ask for the prompt vars that have no saved answer, or set answers directly",
          args: {
            name: "name[=value]",
            description:
              "Vars to ask for (`NAME`) or answers to save (`NAME=VALUE`)",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: ["unset", "rm", "remove"],
          description: "Forget saved answers so they are asked for again",
          args: {
            name: "name",
            description: "The vars whose answers to forget",
            isOptional: true,
            isVariadic: true,
          },
        },
      ],
      options: [
        json(),
        jsonExtended(),
        {
          name: "--no-header",
          description: "Do not print the table header",
          exclusiveOn: ["--json", "--json-extended"],
        },
      ],
      args: {
        name: "name[=value]",
        description: "Values to save (`NAME=VALUE`) or to print (`NAME`)",
        isOptional: true,
        isVariadic: true,
      },
    },
    {
      name: ["version", "v"],
      description: "Show the version of mise",
      options: [json("Print the version information in JSON format")],
    },
    {
      name: ["watch", "w"],
      description: "Run tasks and rerun them when files change",
      options: [
        {
          name: ["-t", "--task-flag"],
          description: "Tasks to run",
          hidden: true,
          isRepeatable: true,
          args: { name: "task_flag" },
        },
        {
          name: ["-g", "--glob"],
          description: "Globs to watch instead of the tasks' sources",
          isRepeatable: true,
          args: { name: "glob" },
        },
        skipDeps(
          "Run and watch only the named tasks, not the tasks they depend on"
        ),
        {
          name: "--once",
          description:
            "Wait for a change, run the tasks once, and exit with their status",
        },
        {
          name: ["-w", "--watch"],
          description: "Watch a file or directory",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-W", "--watch-non-recursive"],
          description: "Watch a directory without recursing into it",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-F", "--watch-file"],
          description: "Read paths to watch from a file, one per line",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-c", "--clear"],
          description: "Clear the screen before each run",
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["clear", "reset"],
          },
        },
        {
          name: ["-o", "--on-busy-update"],
          description:
            "What to do when files change while the tasks are running",
          args: {
            name: "mode",
            default: "do-nothing",
            suggestions: ["queue", "do-nothing", "restart", "signal"],
          },
        },
        {
          name: ["-r", "--restart"],
          description:
            "Restart the tasks if they are still running when files change",
          exclusiveOn: ["--on-busy-update"],
        },
        {
          name: ["-s", "--signal"],
          description: "Signal to send to the running tasks when files change",
          exclusiveOn: ["--restart"],
          args: { name: "signal" },
        },
        {
          name: "--stop-signal",
          description:
            "Signal that stops the tasks before a restart (default on Unix: SIGTERM)",
          args: { name: "signal" },
        },
        {
          name: "--stop-timeout",
          description:
            "How long to wait for the tasks to stop before killing them (default: 10s)",
          args: { name: "timeout", default: "10s" },
        },
        {
          name: "--map-signal",
          description:
            "Translate a signal that watchexec receives into one it sends to the tasks",
          isRepeatable: true,
          args: { name: "signal:signal" },
        },
        {
          name: ["-d", "--debounce"],
          description:
            "How long to wait for more changes before running (default: 50ms)",
          args: { name: "timeout", default: "50ms" },
        },
        { name: "--stdin-quit", description: "Exit when stdin closes" },
        {
          name: "--exit-on-error",
          description:
            "Stop watching when a run fails, and exit with its status",
        },
        {
          name: "--no-vcs-ignore",
          description:
            "Do not apply Git and other version control ignore files",
        },
        {
          name: "--no-project-ignore",
          description:
            "Do not apply ignore files in the project, such as `.gitignore` and `.ignore`",
        },
        {
          name: "--no-global-ignore",
          description:
            "Do not apply global ignore files, such as `~/.gitignore` and `~/.config/watchexec/ignore`",
        },
        {
          name: "--no-default-ignore",
          description: "Do not apply watchexec's built-in ignores",
        },
        {
          name: "--no-discover-ignore",
          description: "Do not look for ignore files at all",
        },
        { name: "--ignore-nothing", description: "Ignore nothing" },
        {
          name: ["-p", "--postpone"],
          description: "Wait for the first change before running the tasks",
        },
        {
          name: "--delay-run",
          description:
            "Wait this long after a change before running the tasks, e.g. 5s",
          args: { name: "duration" },
        },
        {
          name: "--poll",
          description: "Poll for changes instead of using native file watching",
          args: { name: "interval", isOptional: true },
        },
        {
          name: "--shell",
          description: "Use a different shell",
          args: { name: "shell" },
        },
        { name: "-n", description: "Shorthand for '--shell=none'" },
        {
          name: "--emit-events-to",
          description: "Configure event emission",
          args: {
            name: "mode",
            default: "none",
            suggestions: [
              "environment",
              "stdio",
              "file",
              "json-stdio",
              "json-file",
              "none",
            ],
          },
        },
        {
          name: "--only-emit-events",
          description: "Only emit events to stdout, run no commands",
          exclusiveOn: ["--manual"],
        },
        {
          name: "--watchexec-env",
          description: "Add env vars to the command",
          isRepeatable: true,
          args: { name: "key=value" },
        },
        {
          name: "--wrap-process",
          description: "How to wrap the task process: group, session, or none",
          args: { name: "mode", suggestions: ["group", "session", "none"] },
        },
        {
          name: ["-N", "--notify"],
          description: "Alert when commands start and end",
        },
        {
          name: "--color",
          description: "When to use terminal colours",
          args: {
            name: "mode",
            default: "auto",
            suggestions: ["auto", "always", "never"],
          },
        },
        {
          name: "--timings",
          description: "Print how long the command took to run",
        },
        {
          name: "--watchexec-quiet",
          description: "Don't print starting and stopping messages",
        },
        {
          name: "--bell",
          description: "Ring the terminal bell on command completion",
        },
        {
          name: "--project-origin",
          description: "Set the project origin",
          args: { name: "directory", template: "folders" },
        },
        {
          name: "--workdir",
          description: "Has no effect: mise runs each task from its own `dir`",
          hidden: true,
          args: { name: "directory", template: "folders" },
        },
        {
          name: ["-e", "--exts"],
          description: "Only react to files with these extensions, e.g. js,ts",
          isRepeatable: true,
          args: { name: "extensions" },
        },
        {
          name: ["-f", "--filter"],
          description: "Only react to files that match this glob",
          isRepeatable: true,
          args: { name: "pattern" },
        },
        {
          name: "--filter-file",
          description: "Files to load filters from",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-J", "--filter-prog"],
          description: "[experimental] Filter programs",
          isRepeatable: true,
          args: { name: "expression" },
        },
        {
          name: ["-i", "--ignore"],
          description: "Ignore files that match this glob",
          isRepeatable: true,
          args: { name: "pattern" },
        },
        {
          name: "--ignore-file",
          description: "Read ignore patterns from a file, one per line",
          isRepeatable: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--fs-events",
          description: "Filesystem events to filter to",
          isRepeatable: true,
          args: {
            name: "events",
            default: "create,remove,rename,modify,metadata",
            suggestions: [
              "access",
              "create",
              "remove",
              "rename",
              "modify",
              "metadata",
            ],
          },
        },
        {
          name: "--no-meta",
          description: "Don't emit fs events for metadata changes",
          exclusiveOn: ["--fs-events"],
        },
        {
          name: "--print-events",
          description: "Print the events that trigger each run",
        },
        { name: "--manual", description: "Show the manual page" },
      ],
      args: [
        {
          name: "task",
          description:
            "Task to watch (default: `default`); separate several tasks with `:::`",
          isOptional: true,
          generators: tasks,
        },
        {
          name: "args",
          description: "Arguments for the task; `:::` starts the next task",
          isOptional: true,
          isVariadic: true,
        },
      ],
    },
    {
      name: "where",
      description: "Show the install directory of a tool version",
      args: {
        name: "tool@version",
        description: "Tool to look up, such as ruby@3",
        generators: registryTools,
      },
    },
    {
      name: "which",
      description: "Show the path a tool's executable resolves to",
      options: [
        {
          name: ["-t", "--tool"],
          description:
            "Look in a specific tool version, such as `mise which npm --tool=node@20`",
          args: { name: "tool@version", generators: registryTools },
        },
        { name: "--complete", hidden: true },
        {
          name: "--plugin",
          description: "Show the name of the tool that provides the executable",
          exclusiveOn: ["--version"],
        },
        {
          name: "--version",
          description: "Show the version instead of the path",
          exclusiveOn: ["--plugin"],
        },
      ],
      args: {
        name: "bin_name",
        description: "The executable to look up",
        isOptional: true,
      },
    },
  ],
  options: [
    {
      name: ["-c", "--continue-on-error"],
      description: "Continue running tasks even if one fails",
      hidden: true,
    },
    {
      name: ["-C", "--cd"],
      description: "Run as if mise were started in DIR",
      isPersistent: true,
      args: { name: "dir", template: "folders" },
    },
    {
      name: ["-E", "--env"],
      description: "Load the `mise.<ENV>.toml` config files (same as MISE_ENV)",
      isPersistent: true,
      isRepeatable: true,
      args: { name: "env" },
    },
    {
      name: ["-f", "--force"],
      description: "Force the operation",
      hidden: true,
    },
    {
      name: ["-j", "--jobs"],
      description:
        "How many jobs to run in parallel; defaults to the `jobs` setting",
      isPersistent: true,
      args: { name: "jobs" },
    },
    {
      name: ["-n", "--dry-run"],
      description: "Dry run, don't actually do anything",
      hidden: true,
    },
    {
      name: ["-P", "--profile"],
      description: "Set the profile (environment)",
      hidden: true,
      isPersistent: true,
      isRepeatable: true,
      exclusiveOn: ["--env"],
      args: { name: "profile" },
    },
    {
      name: ["-q", "--quiet"],
      description: "Suppress non-error messages",
      isPersistent: true,
    },
    { name: ["-s", "--shell"], hidden: true, args: { name: "shell" } },
    {
      name: ["-t", "--tool"],
      description:
        "Tools to load in addition to those in mise.toml, such as `node@24 python@3.13`",
      hidden: true,
      isRepeatable: true,
      args: { name: "tool@version", generators: registryTools },
    },
    {
      name: ["-v", "--verbose"],
      description: "Show extra output (use -vv for even more)",
      isPersistent: true,
      isRepeatable: true,
    },
    { name: ["-V", "--version"], hidden: true },
    {
      name: ["-y", "--yes"],
      description: "Answer yes to all confirmation prompts",
      isPersistent: true,
    },
    {
      name: "--debug",
      description: "Set the log level to debug",
      hidden: true,
      isPersistent: true,
    },
    {
      name: "--log-level",
      hidden: true,
      isPersistent: true,
      args: {
        name: "level",
        suggestions: ["trace", "debug", "info", "warn", "error"],
      },
    },
    { name: "--no-config", description: "Do not load any config files" },
    {
      name: "--no-env",
      description: "Do not load environment variables from config files",
    },
    { name: "--no-hooks", description: "Do not run hooks from config files" },
    {
      name: "--no-timings",
      description: "Hide the elapsed time printed after each task completes",
      hidden: true,
    },
    {
      name: "--output",
      description:
        "How task output is displayed when running a task (same as `mise run --output`)",
      hidden: true,
      args: { name: "output" },
    },
    {
      name: "--raw",
      description:
        "Connect tasks and install commands directly to the terminal",
      isPersistent: true,
    },
    {
      name: "--locked",
      description: "Require download URLs from the lockfile when installing",
      isPersistent: true,
    },
    {
      name: "--silent",
      description: "Suppress all task output and mise non-error messages",
      isPersistent: true,
    },
    {
      name: "--timings",
      description: "Show the elapsed time after each task completes",
      hidden: true,
    },
    {
      name: "--trace",
      description: "Set the log level to trace",
      hidden: true,
      isPersistent: true,
    },
    { name: ["-h", "--help"], description: "Print help", isPersistent: true },
  ],
  args: {
    name: "task",
    description: "Task to run",
    isOptional: true,
    generators: tasks,
  },
};

export default completionSpec;
