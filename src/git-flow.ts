// git-flow-next v2.1.0 (GitHub release "Latest" of gittower/git-flow-next and Homebrew "git-flow-next",
// which installs the git-flow binary, 2026-11-29). Source: the cobra command and flag definitions under
// cmd/ of the v2.1.0 source tarball, read statically (not run), cross-checked with docs/*.1.md.
// Topic branch commands are registered at runtime from the repo's gitflow.branch.<type> config. This spec
// covers the five types `git flow init` configures (feature, bugfix, release, hotfix, support); custom
// types added with `git flow config add topic` get the same subcommands but are not completed here.
const branchTypes = ["feature", "bugfix", "release", "hotfix", "support"];

const postProcessBranches: Fig.Generator["postProcess"] = (out, tokens) => {
  return out
    .split("\n")
    .map((elm) => {
      let name = elm.trim();
      if (name.startsWith("*") || name.startsWith("+")) {
        name = name.slice(2);
      }

      const prefixTypeBranch = tokens[0];
      if (!name.startsWith(prefixTypeBranch)) {
        return {};
      }

      return {
        name: name.replace(prefixTypeBranch, ""),
        description: `${prefixTypeBranch.replace("/", "")} branch`,
        icon: "fig://icon?type=git",
      };
    })
    .filter((x) => x.name);
};

async function getGitFlowPrefix(
  type: string,
  executeShellCommand: Fig.ExecuteCommandFunction
): Promise<string> {
  // git-flow-next's own key, then the AVH key it still reads in repos set up
  // with git-flow AVH, then the default prefix it uses in unconfigured repos
  for (const key of [
    `gitflow.branch.${type}.prefix`,
    `gitflow.prefix.${type}`,
  ]) {
    const { stdout } = await executeShellCommand({
      command: "git",
      args: ["config", "--get", key],
    });
    if (stdout.trim()) {
      return stdout.trim();
    }
  }
  return `${type}/`;
}

export const gitFlowGenerators: Record<string, Fig.Generator> = {
  typeBranches: {
    custom: async (tokens, executeShellCommand) => {
      // The branch type is the first "feature", "bugfix", ... word typed, which
      // is not always tokens[1] (e.g. when loaded from `git flow`)
      const type = tokens.find((token) => branchTypes.includes(token));
      if (!type) {
        return [];
      }
      const prefix = await getGitFlowPrefix(type, executeShellCommand);
      const { stdout } = await executeShellCommand({
        command: "git",
        args: [
          "--no-optional-locks",
          "branch",
          "-a",
          "--no-color",
          "--sort=-committerdate",
        ],
      });
      return postProcessBranches(stdout, [prefix]);
    },
  },
  branches: {
    script: [
      "git",
      "--no-optional-locks",
      "branch",
      "--no-color",
      "--format=%(refname:short)",
    ],
    postProcess: (out) =>
      out
        .split("\n")
        .filter(Boolean)
        .map((name) => ({
          name,
          description: "Branch",
          icon: "fig://icon?type=git",
        })),
  },
};

const flag = (
  name: string | string[],
  description: string,
  args?: Fig.Arg
): Fig.Option => ({ name, description, ...(args && { args }) });

const messageArg: Fig.Arg = { name: "message" };

// cobra bool flags only take a value as --flag=value; `config edit` uses
// --flag=false to turn a setting off
const boolFlag = (name: string, description: string): Fig.Option => ({
  name,
  description,
  requiresSeparator: true,
  args: { name: "value", isOptional: true, suggestions: ["true", "false"] },
});

const continueAbortOptions = (op: string): Fig.Option[] => [
  flag(
    ["-c", "--continue"],
    `Continue the ${op} operation after resolving conflicts`
  ),
  flag(
    ["-a", "--abort"],
    `Abort the ${op} operation and return to the original state; a no-op success when none is in progress`
  ),
];

const fetchOptions = (before: string): Fig.Option[] => [
  flag("--fetch", `Fetch from remote before ${before}`),
  flag("--no-fetch", `Don't fetch from remote before ${before}`),
];

const noCdOption = flag(
  "--no-cd",
  "Do not write a navigation destination for the calling shell"
);
const quietOption = flag(["-q", "--quiet"], "Do not print the shell-init tip");

const worktreeCleanupOptions: Fig.Option[] = [
  flag(
    "--keep-worktree",
    "Keep the branch's worktree; detach it from the branch instead of removing it"
  ),
  flag(
    ["-W", "--force-worktree"],
    "Remove a git-flow-created worktree even with uncommitted or untracked changes"
  ),
];

const deleteOptions: Fig.Option[] = [
  flag(
    ["-f", "--force"],
    "Force delete the branch even if it has unmerged changes"
  ),
  flag("--no-force", "Don't force delete the branch (overrides config)"),
  flag(["-r", "--remote"], "Delete the remote tracking branch"),
  flag("--no-remote", "Don't delete the remote tracking branch"),
  ...fetchOptions("deleting"),
  ...worktreeCleanupOptions,
];

const publishOptions: Fig.Option[] = [
  {
    name: ["-o", "--push-option"],
    description: "Push option to transmit to the server",
    isRepeatable: true,
    args: { name: "option" },
  },
  flag(
    "--no-push-option",
    "Don't send any push options (overrides config defaults)"
  ),
];

const updateOptions: Fig.Option[] = [
  ...continueAbortOptions("update"),
  flag("--rebase", "Force rebase strategy instead of the configured strategy"),
];

const signOptions: Fig.Option[] = [
  flag(["-s", "--sign"], "Sign the tag cryptographically"),
  flag("--no-sign", "Don't sign the tag cryptographically"),
  flag(
    ["-u", "--signingkey"],
    "Use the given GPG key for the digital signature",
    { name: "keyid" }
  ),
  flag(["-m", "--message"], "Use the given message for the tag", messageArg),
  flag("--messagefile", "Use contents of the given file as tag message", {
    name: "file",
    template: "filepaths",
  }),
];

// Shared by finish and integrate; finish adds --ff-only
const mergeStrategyOptions: Fig.Option[] = [
  flag(["-r", "--rebase"], "Rebase the branch before merging"),
  flag("--no-rebase", "Don't rebase (use the configured strategy)"),
  flag(["-p", "--preserve-merges"], "Preserve merges during rebase"),
  flag("--no-preserve-merges", "Flatten merges during rebase"),
  {
    name: "--no-ff",
    description: "Create a merge commit even for a fast-forward",
    exclusiveOn: ["--ff-only"],
  },
  {
    name: "--ff",
    description: "Allow a fast-forward merge when possible",
    exclusiveOn: ["--ff-only"],
  },
  flag(["-S", "--squash"], "Squash all commits into a single commit"),
  flag("--no-squash", "Keep individual commits (don't squash)"),
  flag("--squash-message", "Custom commit message for a squash merge", {
    name: "message",
  }),
  flag(
    ["-M", "--merge-message"],
    "Custom commit message for the upstream merge",
    messageArg
  ),
  flag(
    "--update-message",
    "Custom commit message for child branch updates",
    messageArg
  ),
];

const finishOptions: Fig.Option[] = [
  ...continueAbortOptions("finish"),
  flag(
    ["-f", "--force"],
    "Force finish: skip remote branch sync check and allow finishing non-standard branches"
  ),
  flag("--tag", "Create a tag for the finished branch"),
  flag(["-n", "--notag"], "Don't create a tag for the finished branch"),
  ...signOptions,
  flag(["-T", "--tagname"], "Use the given tag name instead of the default", {
    name: "name",
  }),
  flag(["-k", "--keep"], "Keep the branch after finishing"),
  flag("--no-keep", "Delete the branch after finishing"),
  flag("--keepremote", "Keep the remote branch after finishing"),
  flag("--no-keepremote", "Delete the remote branch after finishing"),
  flag("--keeplocal", "Keep the local branch after finishing"),
  flag("--no-keeplocal", "Delete the local branch after finishing"),
  flag(["-D", "--force-delete"], "Force delete the branch"),
  flag("--no-force-delete", "Don't force delete the branch"),
  ...mergeStrategyOptions,
  {
    name: "--ff-only",
    description: "Require a fast-forward merge; fail if the parent has moved",
    exclusiveOn: ["--ff", "--no-ff"],
  },
  ...fetchOptions("finishing"),
  flag(
    "--push",
    "Push the target and updated child branches (and the created tag) after finishing"
  ),
  flag("--no-push", "Don't push after finishing (overrides config)"),
  flag(
    "--pushtag",
    "Push the created tag after finishing (defaults to the push setting)"
  ),
  flag("--no-pushtag", "Don't push the created tag after finishing"),
  flag(
    "--no-verify",
    "Bypass pre-commit and commit-msg hooks during merge and commit operations"
  ),
  ...worktreeCleanupOptions,
];

const integrateOptions: Fig.Option[] = [
  ...continueAbortOptions("integrate"),
  flag("--tag", "Create a tag with the given name on the parent branch", {
    name: "name",
  }),
  flag(
    ["-n", "--notag"],
    "Do not create a tag (overrides a configured tag default)"
  ),
  ...signOptions,
  ...mergeStrategyOptions,
  ...fetchOptions("integrating"),
];

const typeBranchArg = (description: string, isOptional = true): Fig.Arg => ({
  name: "name",
  description,
  ...(isOptional && { isOptional }),
  generators: gitFlowGenerators.typeBranches,
});

const branchArg = (name: string, description: string): Fig.Arg => ({
  name,
  description,
  isOptional: true,
  generators: gitFlowGenerators.branches,
});

const topicBranchSubcommand = (type: string): Fig.Subcommand => ({
  name: type,
  description: `Manage ${type} branches`,
  subcommands: [
    {
      name: "start",
      description: `Start a new ${type} branch`,
      options: [
        ...fetchOptions("creating branch"),
        flag(["-w", "--worktree"], "Create a worktree for the new branch"),
        flag(
          "--no-worktree",
          "Do not create a worktree, even if the branch type defaults to one"
        ),
        flag(
          "--worktree-path",
          "Create the worktree at this path instead of the computed one (implies --worktree)",
          { name: "path", template: "folders" }
        ),
        noCdOption,
        quietOption,
      ],
      args: [
        {
          name: "name",
          description: `Name of the new ${type} branch, without the prefix`,
          isOptional: true,
        },
        branchArg(
          "base",
          "Commit, tag or branch to start from instead of the configured starting point"
        ),
      ],
    },
    {
      name: "finish",
      description: `Finish a ${type} branch (default: the current one)`,
      options: finishOptions,
      args: typeBranchArg(`The ${type} branch to finish`),
    },
    {
      name: "list",
      description: `List all ${type} branches`,
      options: [
        flag(
          "--worktrees",
          "Show each branch's worktree path, changed entries and provenance"
        ),
      ],
    },
    {
      name: "update",
      description: `Update a ${type} branch with changes from its parent branch`,
      options: updateOptions,
      args: typeBranchArg(`The ${type} branch to update`),
    },
    {
      name: "delete",
      description: `Delete a ${type} branch`,
      options: deleteOptions,
      args: typeBranchArg(`The ${type} branch to delete`, false),
    },
    {
      name: "rename",
      description: `Rename a ${type} branch`,
      args: [
        typeBranchArg(`The ${type} branch to rename`, false),
        { name: "new-name", description: `The new name of the ${type} branch` },
      ],
    },
    {
      name: "checkout",
      description: `Switch to a ${type} branch`,
      options: [
        flag("--showcommands", "Show git commands while executing them"),
        flag(
          ["-w", "--worktree"],
          "Create the branch's worktree if it does not exist, then navigate to it"
        ),
        noCdOption,
        flag(
          "--force",
          "Remove a plain directory in the way of a new worktree (with --worktree)"
        ),
        quietOption,
      ],
      args: typeBranchArg(`The ${type} branch name or unambiguous prefix`),
    },
    {
      name: "publish",
      description: `Publish a ${type} branch to the remote`,
      options: publishOptions,
      args: typeBranchArg(`The ${type} branch to publish (default: current)`),
    },
    {
      name: "track",
      description: `Track a remote ${type} branch`,
      args: {
        name: "name",
        description: `The name of the remote ${type} branch`,
      },
    },
  ],
});

// --help lists only merge|rebase|squash and merge|rebase, but validation also
// accepts "none" (documented in gitflow-config(5), used by the main and support
// defaults)
const strategyOptions: Fig.Option[] = [
  flag("--upstream-strategy", "Merge strategy when merging to parent", {
    name: "strategy",
    suggestions: ["merge", "rebase", "squash", "none"],
  }),
  flag("--downstream-strategy", "Merge strategy when updating from parent", {
    name: "strategy",
    suggestions: ["merge", "rebase", "none"],
  }),
];

const baseOptions: Fig.Option[] = [
  ...strategyOptions,
  boolFlag("--auto-update", "Auto-update from parent on finish"),
];

const topicOptions = (startingPoint: string): Fig.Option[] => [
  flag("--prefix", "Branch name prefix", { name: "prefix" }),
  flag("--starting-point", startingPoint, {
    name: "branch",
    generators: gitFlowGenerators.branches,
  }),
  ...strategyOptions,
  boolFlag("--tag", "Create tags on finish"),
];

const sharedOption = flag(
  "--shared",
  "Edit the shared .gitflow file and re-sync local config (requires an existing .gitflow)"
);

const baseNameArg = (name: string, description: string): Fig.Arg => ({
  name,
  description,
  generators: gitFlowGenerators.branches,
});

const topicTypeArg = (name: string): Fig.Arg => ({
  name,
  description: "Topic branch type",
  suggestions: branchTypes,
});

const scopeFlags = ["--local", "--global", "--system", "--file", "--shared"];
const scopeOption = (
  name: string,
  description: string,
  args?: Fig.Arg
): Fig.Option => ({
  ...flag(name, description, args),
  exclusiveOn: scopeFlags.filter((other) => other !== name),
});

const completionSpec: Fig.Spec = {
  name: "git-flow",
  description: "Modern implementation of the git-flow branching model",
  subcommands: [
    {
      name: "init",
      description: "Initialize git-flow in a repository",
      options: [
        flag(
          ["-f", "--force"],
          "Force reconfiguration even if already initialized"
        ),
        flag(["-d", "--defaults"], "Use default branch naming conventions"),
        flag(
          "--no-create-branches",
          "Don't create branches even if they don't exist"
        ),
        flag(["-p", "--preset"], "Use preset configuration", {
          name: "preset",
          suggestions: ["classic", "github", "gitlab"],
        }),
        flag("--custom", "Use custom configuration with interactive setup"),
        flag(["-m", "--main"], "Main branch name", { name: "branch" }),
        flag(["-e", "--develop"], "Develop branch name", { name: "branch" }),
        flag("--feature", "Feature branch prefix", { name: "prefix" }),
        flag(["-b", "--bugfix"], "Bugfix branch prefix", { name: "prefix" }),
        flag(["-r", "--release"], "Release branch prefix", { name: "prefix" }),
        flag(["-x", "--hotfix"], "Hotfix branch prefix", { name: "prefix" }),
        flag(["-s", "--support"], "Support branch prefix", { name: "prefix" }),
        flag(["-t", "--tag"], "Version tag prefix", { name: "prefix" }),
        flag(
          "--init",
          "Create a git repository in the current directory if there is none"
        ),
        scopeOption(
          "--local",
          "Store configuration in repository's .git/config"
        ),
        scopeOption(
          "--global",
          "Store configuration in user's global ~/.gitconfig"
        ),
        scopeOption(
          "--system",
          "Store configuration in system-wide /etc/gitconfig"
        ),
        scopeOption("--file", "Store configuration in specified file", {
          name: "file",
          template: "filepaths",
        }),
        scopeOption(
          "--shared",
          "Write a committable .gitflow file at the repo root and copy it into local config"
        ),
      ],
    },
    ...branchTypes.map(topicBranchSubcommand),
    {
      name: "finish",
      description: "Finish the current topic branch",
      options: finishOptions,
    },
    {
      name: "delete",
      description: "Delete the current topic branch (or specified if provided)",
      options: deleteOptions,
      args: branchArg("name", "Full name of the topic branch to delete"),
    },
    {
      name: "update",
      description: "Update the current branch from its parent",
      options: updateOptions,
      args: branchArg(
        "base-branch",
        "Base branch to update when not on a topic branch"
      ),
    },
    {
      name: "rebase",
      description: "Rebase the current branch onto its parent",
      options: continueAbortOptions("update"),
      args: branchArg(
        "base-branch",
        "Base branch to rebase when not on a topic branch"
      ),
    },
    {
      name: "rename",
      description: "Rename the current topic branch",
      args: { name: "new-name", description: "The new name of the branch" },
    },
    {
      name: "publish",
      description: "Publish the current topic branch to remote",
      options: publishOptions,
    },
    {
      name: "integrate",
      description: "Integrate a base branch into its parent",
      options: integrateOptions,
      args: branchArg(
        "branch",
        "The base branch to integrate (default: current)"
      ),
    },
    {
      name: "config",
      description: "Manage git-flow configuration",
      subcommands: [
        {
          name: "add",
          description: "Add base branch or topic branch type configuration",
          subcommands: [
            {
              name: "base",
              description: "Add a base branch configuration",
              options: [...baseOptions, sharedOption],
              args: [
                { name: "name", description: "The base branch to add" },
                {
                  ...baseNameArg("parent", "Branch to create it from"),
                  isOptional: true,
                },
              ],
            },
            {
              name: "topic",
              description: "Add a topic branch type configuration",
              options: [
                ...topicOptions("Branch to create from (defaults to parent)"),
                sharedOption,
              ],
              args: [
                { name: "name", description: "The topic branch type to add" },
                baseNameArg("parent", "Configured base branch it merges into"),
              ],
            },
          ],
        },
        {
          name: "edit",
          description: "Edit base branch or topic branch type configuration",
          subcommands: [
            {
              name: "base",
              description: "Edit a base branch configuration",
              options: [...baseOptions, sharedOption],
              args: baseNameArg("name", "The base branch to edit"),
            },
            {
              name: "topic",
              description: "Edit a topic branch type configuration",
              options: [...topicOptions("Branch to create from"), sharedOption],
              args: topicTypeArg("name"),
            },
          ],
        },
        {
          name: "rename",
          description: "Rename base branch or topic branch type",
          subcommands: [
            {
              name: "base",
              description: "Rename a base branch in configuration and Git",
              options: [sharedOption],
              args: [
                baseNameArg("old-name", "The base branch to rename"),
                { name: "new-name", description: "The new branch name" },
              ],
            },
            {
              name: "topic",
              description: "Rename a topic branch type (configuration only)",
              options: [sharedOption],
              args: [
                topicTypeArg("old-name"),
                { name: "new-name", description: "The new type name" },
              ],
            },
          ],
        },
        {
          name: "delete",
          description: "Delete base branch or topic branch type configuration",
          subcommands: [
            {
              name: "base",
              description:
                "Delete a base branch configuration, keeping the Git branch",
              options: [sharedOption],
              args: baseNameArg("name", "The base branch to delete"),
            },
            {
              name: "topic",
              description:
                "Delete a topic branch type configuration, keeping its branches",
              options: [sharedOption],
              args: topicTypeArg("name"),
            },
          ],
        },
        {
          name: "list",
          description: "List current git-flow configuration",
        },
        {
          name: "sync",
          description: "Copy the shared .gitflow config into local git config",
        },
        {
          name: "status",
          description:
            "Show whether local git config matches the shared .gitflow",
        },
      ],
    },
    {
      name: "overview",
      description:
        "Show an overview of the git-flow configuration and branches",
    },
    {
      name: "worktree",
      description: "Manage worktrees for branches",
      subcommands: [
        {
          name: "add",
          description: "Create a worktree for an existing branch",
          options: [
            flag(
              "--path",
              "Create the worktree at this path instead of the computed one",
              { name: "path", template: "folders" }
            ),
            noCdOption,
            quietOption,
          ],
          args: baseNameArg("branch", "Full branch name"),
        },
        {
          name: "remove",
          description: "Remove the worktree of a branch, keeping the branch",
          options: [
            flag(
              "--force",
              "Remove even with uncommitted or untracked changes"
            ),
            noCdOption,
          ],
          args: baseNameArg("branch", "Full branch name"),
        },
        {
          name: "list",
          description: "List linked worktrees",
        },
        {
          name: "prune",
          description: "Drop admin entries whose worktree directories are gone",
        },
        {
          name: "path",
          description: "Print the computed worktree path for a branch",
          args: baseNameArg("branch", "Full branch name"),
        },
      ],
    },
    {
      name: "shell-init",
      description: "Print the shell integration script",
      args: { name: "shell", suggestions: ["bash", "zsh", "fish"] },
    },
    {
      name: "completion",
      description: "Generate shell completion scripts",
      args: {
        name: "shell",
        suggestions: ["bash", "zsh", "fish", "powershell"],
      },
    },
    {
      name: "version",
      description: "Show version information",
    },
    {
      name: "help",
      description: "Help about any command",
      args: { name: "command", isOptional: true, isVariadic: true },
    },
  ],
  options: [
    {
      name: ["-v", "--verbose"],
      description: "Enable verbose output",
      isPersistent: true,
    },
    {
      name: ["-h", "--help"],
      description: "Show help for git-flow",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
