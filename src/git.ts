// Git v2.56.1 (latest stable tag of git/git per maint GIT-VERSION-GEN and the
// Homebrew formula, 2026-12-04). Source: the v2.56.1 tree: Documentation/*.adoc
// (command list, synopses, options, config keys) and the parse-options tables
// in builtin/*.c and diff.c. v2.98.0-rc0 is a pre-release and not synced. Every
// command in command-list.txt is covered except the sourced shell libraries
// sh-i18n and sh-setup; options of the script commands (svn, p4, send-email,
// filter-branch, instaweb, cvs*, ...) come from their docs only.
import { ai } from "@tabsmith/autocomplete-generators";

const filterMessages = (out: string): string => {
  return out.startsWith("warning:") || out.startsWith("error:")
    ? out.split("\n").slice(1).join("\n")
    : out;
};

const postProcessTrackedFiles: Fig.Generator["postProcess"] = (
  out,
  context
) => {
  const output = filterMessages(out);

  if (output.startsWith("fatal:")) {
    return [];
  }

  const files = output.split("\n").map((file) => {
    const arr = file.trim().split(" ");

    return { working: arr[0], file: arr.slice(1).join(" ").trim() };
  });

  return [
    ...files.map((item) => {
      const file = item.file.replace(/^"|"$/g, "");
      let ext = "";

      try {
        ext = file.split(".").slice(-1)[0];
      } catch (e) {}

      if (file.endsWith("/")) {
        ext = "folder";
      }

      return {
        name: file,
        icon: `fig://icon?type=${ext}&color=ff0000&badge=${item.working}`,
        description: "Changed tracked files",
        // If the current file already is already added
        // we want to lower the priority
        priority: context.some((ctx) => ctx.includes(file)) ? 50 : 100,
      };
    }),
  ];
};

interface PostProcessBranchesOptions {
  insertWithoutRemotes?: true;
}

const postProcessBranches =
  (options: PostProcessBranchesOptions = {}): Fig.Generator["postProcess"] =>
  (out) => {
    const { insertWithoutRemotes = false } = options;

    const output = filterMessages(out);

    if (output.startsWith("fatal:")) {
      return [];
    }

    const seen = new Set<string>();
    return output
      .split("\n")
      .filter((line) => !line.trim().startsWith("HEAD"))
      .map((branch) => {
        let name = branch.trim();
        const parts = branch.match(/\S+/g);
        if (parts && parts.length > 1) {
          if (parts[0] === "*") {
            // We are in a detached HEAD state
            if (branch.includes("HEAD detached")) {
              return null;
            }
            // Current branch
            return {
              name: branch.replace("*", "").trim(),
              description: "Current branch",
              priority: 100,
              icon: "⭐️",
            };
          } else if (parts[0] === "+") {
            // Branch checked out in another worktree.
            name = branch.replace("+", "").trim();
          }
        }

        let description = "Branch";

        if (insertWithoutRemotes && name.startsWith("remotes/")) {
          name = name.slice(name.indexOf("/", 8) + 1);
          description = "Remote branch";
        }

        const space = name.indexOf(" ");
        if (space !== -1) {
          name = name.slice(0, space);
        }

        return {
          name,
          description,
          icon: "fig://icon?type=git",
          priority: 75,
        };
      })
      .filter((suggestion) => {
        if (!suggestion) return false;
        if (seen.has(suggestion.name)) return false;
        seen.add(suggestion.name);
        return true;
      });
  };

export const gitGenerators: Record<string, Fig.Generator> = {
  // Commit history
  commits: {
    script: ["git", "--no-optional-locks", "log", "--oneline"],
    postProcess: function (out) {
      const output = filterMessages(out);

      if (output.startsWith("fatal:")) {
        return [];
      }

      return output.split("\n").map((line) => {
        return {
          name: line.substring(0, 7),
          icon: "fig://icon?type=node",
          description: line.substring(7),
        };
      });
    },
  },

  // user aliases
  aliases: {
    script: ["git", "--no-optional-locks", "config", "--get-regexp", "^alias."],
    cache: {
      strategy: "stale-while-revalidate",
    },
    postProcess: (out) => {
      const suggestions = out.split("\n").map((aliasLine) => {
        const [name, ...parts] = aliasLine.slice("alias.".length).split(" ");
        const value = parts.join(" ");
        return {
          name,
          description: `Alias for '${value}'`,
          icon: "fig://icon?type=commandkey",
        };
      });
      const seen = new Set();
      return suggestions.filter((suggestion) => {
        if (seen.has(suggestion.name)) {
          return false;
        }
        seen.add(suggestion.name);
        return true;
      });
    },
  },

  revs: {
    script: ["git", "rev-list", "--all", "--oneline"],
    postProcess: function (out) {
      const output = filterMessages(out);

      if (output.startsWith("fatal:")) {
        return [];
      }

      return output.split("\n").map((line) => {
        return {
          name: line.substring(0, 7),
          icon: "fig://icon?type=node",
          description: line.substring(7),
        };
      });
    },
  },

  // Saved stashes
  // TODO: maybe only print names of stashes
  stashes: {
    script: ["git", "--no-optional-locks", "stash", "list"],
    postProcess: function (out) {
      const output = filterMessages(out);

      if (output.startsWith("fatal:")) {
        return [];
      }

      return output.split("\n").map((file) => {
        return {
          // account for conventional commit messages
          name: file.split(":").slice(2).join(":"),
          insertValue: file.split(":")[0],
          icon: `fig://icon?type=node`,
        };
      });
    },
  },

  // Tree-ish
  // This needs to be fleshed out properly....
  // e.g. what is difference to commit-ish?
  // Refer to this:https://stackoverflow.com/questions/23303549/what-are-commit-ish-and-tree-ish-in-git/40910185
  // https://mirrors.edge.kernel.org/pub/software/scm/git/docs/#_identifier_terminology

  treeish: {
    script: ["git", "--no-optional-locks", "diff", "--cached", "--name-only"],
    postProcess: function (out, tokens) {
      const output = filterMessages(out);

      if (output.startsWith("fatal:")) {
        return [];
      }

      return output.split("\n").map((file) => {
        return {
          name: file,
          insertValue: (!tokens.includes("--") ? "-- " : "") + file,
          icon: `fig://icon?type=file`,
          description: "Staged file",
        };
      });
    },
  },

  // All branches
  remoteLocalBranches: {
    script: [
      "git",
      "--no-optional-locks",
      "branch",
      "-a",
      "--no-color",
      "--sort=-committerdate",
    ],
    postProcess: postProcessBranches({ insertWithoutRemotes: true }),
  },

  localBranches: {
    script: [
      "git",
      "--no-optional-locks",
      "branch",
      "--no-color",
      "--sort=-committerdate",
    ],
    postProcess: postProcessBranches({ insertWithoutRemotes: true }),
  },

  // custom generator to display local branches by default or
  // remote branches if '-r' flag is used. See branch -d for use
  localOrRemoteBranches: {
    custom: async (tokens, executeShellCommand) => {
      const pp = postProcessBranches({ insertWithoutRemotes: true });
      if (tokens.includes("-r")) {
        return pp?.(
          (
            await executeShellCommand({
              command: "git",
              args: [
                "--no-optional-locks",
                "-r",
                "--no-color",
                "--sort=-committerdate",
              ],
            })
          ).stdout,
          tokens
        );
      } else {
        return pp?.(
          (
            await executeShellCommand({
              command: "git",
              args: [
                "--no-optional-locks",
                "branch",
                "--no-color",
                "--sort=-committerdate",
              ],
            })
          ).stdout,
          tokens
        );
      }
    },
  },

  remotes: {
    script: ["git", "--no-optional-locks", "remote", "-v"],
    postProcess: function (out) {
      const remoteURLs = out
        .split("\n")
        .reduce<Record<string, string>>((dict, line) => {
          const pair = line.split("\t");
          const remote = pair[0];
          const url = pair[1].split(" ")[0];

          dict[remote] = url;
          return dict;
        }, {});

      return Object.keys(remoteURLs).map((remote) => {
        const url = remoteURLs[remote];
        let icon = "box";
        if (url.includes("github.com")) {
          icon = "github";
        }

        if (url.includes("gitlab.com")) {
          icon = "gitlab";
        }

        if (url.includes("heroku.com")) {
          icon = "heroku";
        }
        return {
          name: remote,
          icon: `fig://icon?type=${icon}`,
          description: "Remote",
        };
      });
    },
  },

  tags: {
    script: [
      "git",
      "--no-optional-locks",
      "tag",
      "--list",
      "--sort=-committerdate",
    ],
    postProcess: function (output) {
      return output.split("\n").map((tag) => ({
        name: tag,
        icon: "🏷️",
      }));
    },
  },

  // Files for staging
  files_for_staging: {
    script: ["git", "--no-optional-locks", "status", "--short"],
    postProcess: (out, context) => {
      // This whole function is a mess

      const output = filterMessages(out);

      if (output.startsWith("fatal:")) {
        return [];
      }
      let files = output.split("\n").map((file) => {
        // From "git --no-optional-locks status --short"
        // M  dev/github.ts // test file that was added
        //  M dev/kubectl.ts // test file that was not added
        // A  test2.txt // new added and tracked file
        // ?? test.txt // new untracked file
        const alreadyAdded = ["M", "A"].includes(file.charAt(0));

        file = file.trim();
        const arr = file.split(" ");

        return {
          working: arr[0],
          file: arr.slice(1).join(" ").trim(),
          alreadyAdded,
        };
      });

      const paths = output.split("\n").map((file) => {
        const arr = file
          .slice(0, file.lastIndexOf("/") + 1)
          .trim()
          .split(" ");
        return arr.slice(1).join(" ").trim();
      });

      const dirArr = [];
      if (paths.length >= 2) {
        let currentDir = paths[0];
        let count = 1;
        for (let i = 1; i < paths.length; i++) {
          if (paths[i].includes(currentDir) && i + 1 !== paths.length) {
            count++;
          } else {
            if (count >= 2) {
              dirArr.push(currentDir);
            }
            count = 1;
          }
          currentDir = paths[i];
        }
      }

      // Filter out the files that the user has already input in the current edit buffer
      files = files.filter((item) => {
        const file = item.file.replace(/^"|"$/g, "");
        return !context.some((ctx) => {
          return (
            ctx === file ||
            // Need to add support for proper globbing one day
            (ctx.endsWith("*") && file.startsWith(ctx.slice(0, -1))) ||
            (ctx.startsWith("*") && file.endsWith(ctx.slice(1)))
          );
        });
      });

      return [
        ...dirArr.map((name) => {
          return {
            name: name + "*",
            description: "Wildcard",
            icon: "fig://icon?type=asterisk",
          };
        }),
        ...files.map((item) => {
          const file = item.file.replace(/^"|"$/g, "");
          let ext = "";
          try {
            ext = file.split(".").slice(-1)[0];
          } catch (e) {}

          if (file.endsWith("/")) {
            ext = "folder";
          }

          // If the current file is already added
          // we want to lower the priority
          const priority = item.alreadyAdded ? 50 : 100;
          return {
            name: file,
            icon: `fig://icon?type=${ext}&color=ff0000&badge=${item.working}`,
            description: "Changed file",
            priority,
          };
        }),
      ];
    },
  },

  getStagedFiles: {
    script: [
      "bash",
      "-c",
      "git --no-optional-locks status --short | sed -ne '/^M /p' -e '/A /p'",
    ],
    postProcess: postProcessTrackedFiles,
  },

  getUnstagedFiles: {
    script: ["git", "--no-optional-locks", "diff", "--name-only"],
    splitOn: "\n",
  },

  getChangedTrackedFiles: {
    script: function (context) {
      if (context.includes("--staged") || context.includes("--cached")) {
        return [
          "bash",
          "-c",
          `git --no-optional-locks status --short | sed -ne '/^M /p' -e '/A /p'`,
        ];
      } else {
        return [
          "bash",
          "-c",
          `git --no-optional-locks status --short | sed -ne '/M /p' -e '/A /p'`,
        ];
      }
    },
    postProcess: postProcessTrackedFiles,
  },
};

const configSuggestions: Fig.Suggestion[] = [
  {
    name: "add.ignore-errors",
    description:
      "Tells 'git add' to continue adding files when some files cannot be added due to indexing errors. Equivalent to the `--ignore-errors` option of git-add[1]. `add.ignore-errors` is deprecated, as it does not follow the usual naming convention for configuration variables",
    deprecated: true,
    hidden: true,
  },
  {
    name: "add.ignoreErrors",
    description:
      "Tells git add to continue adding files when some files cannot be added due to indexing errors",
  },
  {
    name: "advice.addEmbeddedRepo",
    description:
      "Advice on what to do when you've accidentally added one git repo inside of another",
  },
  {
    name: "advice.addEmptyPathspec",
    description:
      "Advice shown if a user runs the add command without providing the pathspec parameter",
  },
  {
    name: "advice.addIgnoredFile",
    description:
      "Advice shown if a user attempts to add an ignored file to the index",
  },
  {
    name: "advice.ambiguousFetchRefspec",
    description:
      "Advice shown when fetch refspec for multiple remotes map to the same remote-tracking branch namespace and causes branch tracking set-up to fail",
  },
  {
    name: "advice.amWorkDir",
    description:
      "Advice that shows the location of the patch file when git-am[1] fails to apply it",
  },
  {
    name: "advice.checkoutAmbiguousRemoteBranchName",
    description:
      "Advice shown when the argument to git-checkout[1] and git-switch[1] ambiguously resolves to a remote tracking branch on more than one remote in situations where an unambiguous argument would have otherwise caused a remote-tracking branch to be checked out. See the `checkout.defaultRemote` configuration variable for how to set a given remote to used by default in some situations where this advice would be printed",
  },
  {
    name: "advice.commitBeforeMerge",
    description:
      "Advice shown when git-merge[1] refuses to merge to avoid overwriting local changes",
  },
  {
    name: "advice.detachedHead",
    description:
      "Advice shown when you used git-switch[1] or git-checkout[1] to move to the detach HEAD state, to instruct how to create a local branch after the fact",
  },
  {
    name: "advice.diverging",
    description: "Shown when a fast-forward is not possible",
  },
  {
    name: "advice.fetchRemoteHEADWarn",
    description:
      "Shown when git-fetch(1) reveals that a remote HEAD differs from what is set locally and the user has opted into receiving a warning in this situation",
  },
  {
    name: "advice.fetchShowForcedUpdates",
    description:
      "Advice shown when git-fetch[1] takes a long time to calculate forced updates after ref updates, or to warn that the check is disabled",
  },
  {
    name: "advice.forceDeleteBranch",
    description:
      "Shown when the user tries to delete a not fully merged branch without the force option set",
  },
  {
    name: "advice.ignoredHook",
    description:
      "Advice shown if a hook is ignored because the hook is not set as executable",
  },
  {
    name: "advice.implicitIdentity",
    description:
      "Advice on how to set your identity configuration when your information is guessed from the system username and domain name",
  },
  {
    name: "advice.mergeConflict",
    description: "Shown when various commands stop because of conflicts",
  },
  {
    name: "advice.nestedTag",
    description:
      "Advice shown if a user attempts to recursively tag a tag object",
  },
  {
    name: "advice.pushAlreadyExists",
    description:
      "Shown when git-push[1] rejects an update that does not qualify for fast-forwarding (e.g., a tag.)",
  },
  {
    name: "advice.pushFetchFirst",
    description:
      "Shown when git-push[1] rejects an update that tries to overwrite a remote ref that points at an object we do not have",
  },
  {
    name: "advice.pushNeedsForce",
    description:
      "Shown when git-push[1] rejects an update that tries to overwrite a remote ref that points at an object that is not a commit-ish, or make the remote ref point at an object that is not a commit-ish",
  },
  {
    name: "advice.pushNonFFCurrent",
    description:
      "Advice shown when git-push[1] fails due to a non-fast-forward update to the current branch",
  },
  {
    name: "advice.pushNonFFMatching",
    description:
      "Advice shown when you ran git-push[1] and pushed 'matching refs' explicitly (i.e. you used ':', or specified a refspec that isn't your current branch) and it resulted in a non-fast-forward error",
  },
  {
    name: "advice.pushRefNeedsUpdate",
    description:
      "Shown when git-push[1] rejects a forced update of a branch when its remote-tracking ref has updates that we do not have locally",
  },
  {
    name: "advice.pushRepoLooksLikeRef",
    description:
      "Shown when the repository given to git-push(1) is not a configured remote but looks like a <remote>/<branch> ref, suggesting that the remote and branch be given as separate arguments",
  },
  {
    name: "advice.pushUnqualifiedRefname",
    description:
      "Shown when git-push[1] gives up trying to guess based on the source and destination refs what remote ref namespace the source belongs in, but where we can still suggest that the user push to either refs/heads/* or refs/tags/* based on the type of the source object",
  },
  {
    name: "advice.pushUpdateRejected",
    description:
      "Set this variable to 'false' if you want to disable 'pushNonFFCurrent', 'pushNonFFMatching', 'pushAlreadyExists', 'pushFetchFirst', 'pushNeedsForce', and 'pushRefNeedsUpdate' simultaneously",
  },
  {
    name: "advice.rebaseTodoError",
    description:
      "Shown when there is an error after editing the rebase todo list",
  },
  {
    name: "advice.refSyntax",
    description:
      "Shown when the user provides an illegal ref name, to tell the user about the ref syntax documentation",
  },
  {
    name: "advice.resetNoRefresh",
    description:
      "Advice to consider using the `--no-refresh` option to git-reset[1] when the command takes more than 2 seconds to refresh the index after reset",
  },
  {
    name: "advice.resolveConflict",
    description:
      "Advice shown by various commands when conflicts prevent the operation from being performed",
  },
  {
    name: "advice.rmHints",
    description:
      "In case of failure in the output of git-rm[1], show directions on how to proceed from the current state",
  },
  {
    name: "advice.sequencerInUse",
    description: "Advice shown when a sequencer command is already in progress",
  },
  {
    name: "advice.skippedCherryPicks",
    description:
      "Shown when git-rebase[1] skips a commit that has already been cherry-picked onto the upstream branch",
  },
  {
    name: "advice.sparseIndexExpanded",
    description:
      "Shown when a sparse index is expanded to a full index, which is likely due to an unexpected set of files existing outside of the sparse-checkout",
  },
  {
    name: "advice.statusAheadBehind",
    description:
      "Shown when git-status[1] computes the ahead/behind counts for a local ref compared to its remote tracking ref, and that calculation takes longer than expected. Will not appear if `status.aheadBehind` is false or the option `--no-ahead-behind` is given",
  },
  {
    name: "advice.statusHints",
    description:
      "Show directions on how to proceed from the current state in the output of git-status[1], in the template shown when writing commit messages in git-commit[1], and in the help message shown by git-switch[1] or git-checkout[1] when switching branch",
  },
  {
    name: "advice.statusUoption",
    description:
      "Advise to consider using the `-u` option to git-status[1] when the command takes more than 2 seconds to enumerate untracked files",
  },
  {
    name: "advice.submoduleAlternateErrorStrategyDie",
    description:
      'Advice shown when a submodule.alternateErrorStrategy option configured to "die" causes a fatal error',
  },
  {
    name: "advice.submoduleMergeConflict",
    description:
      "Advice shown when a non-trivial submodule merge conflict is encountered",
  },
  {
    name: "advice.submodulesNotUpdated",
    description:
      "Advice shown when a user runs a submodule command that fails because `git submodule update --init` was not run",
  },
  {
    name: "advice.suggestDetachingHead",
    description:
      "Advice shown when git-switch[1] refuses to detach HEAD without the explicit `--detach` option",
  },
  {
    name: "advice.updateSparsePath",
    description:
      "Advice shown when either git-add[1] or git-rm[1] is asked to update index entries outside the current sparse checkout",
  },
  {
    name: "advice.waitingForEditor",
    description:
      "Print a message to the terminal whenever Git is waiting for editor input from the user",
  },
  {
    name: "advice.worktreeAddOrphan",
    description:
      "Shown when the user tries to create a worktree from an invalid reference, to tell the user how to create a new unborn branch instead",
  },
  {
    name: "alias.*",
    insertValue: "alias.{cursor}",
    description:
      "Command aliases for the git[1] command wrapper - e.g. after defining `alias.last = cat-file commit HEAD`, the invocation `git last` is equivalent to `git cat-file commit HEAD`. To avoid confusion and troubles with script usage, aliases that hide existing Git commands are ignored. Arguments are split by spaces, the usual shell quoting and escaping is supported. A quote pair or a backslash can be used to quote them",
  },
  {
    name: "am.keepcr",
    description:
      "If true, git-am will call git-mailsplit for patches in mbox format with parameter `--keep-cr`. In this case git-mailsplit will not remove `\\r` from lines ending with `\\r\\n`. Can be overridden by giving `--no-keep-cr` from the command line. See git-am[1], git-mailsplit[1]",
  },
  {
    name: "am.messageId",
    description:
      "Add a Message-ID trailer based on the email header to the commit when using git-am(1) (see git-interpret-trailers(1))",
  },
  {
    name: "am.threeWay",
    description:
      "By default, `git am` will fail if the patch does not apply cleanly. When set to true, this setting tells `git am` to fall back on 3-way merge if the patch records the identity of blobs it is supposed to apply to and we have those blobs available locally (equivalent to giving the `--3way` option from the command line). Defaults to `false`. See git-am[1]",
  },
  {
    name: "apply.ignoreWhitespace",
    description:
      "When set to 'change', tells 'git apply' to ignore changes in whitespace, in the same way as the `--ignore-space-change` option. When set to one of: no, none, never, false tells 'git apply' to respect all whitespace differences. See git-apply[1]",
  },
  {
    name: "apply.whitespace",
    description:
      "Tells 'git apply' how to handle whitespaces, in the same way as the `--whitespace` option. See git-apply[1]",
  },
  {
    name: "attr.tree",
    description:
      "A reference to a tree in the repository from which to read attributes, instead of the .gitattributes file in the working tree",
  },
  {
    name: "author.email",
    description:
      "The user.name and user.email variables determine what ends up in the author and committer fields of commit objects",
  },
  {
    name: "author.name",
    description:
      "The user.name and user.email variables determine what ends up in the author and committer fields of commit objects",
  },
  {
    name: "bitmapPseudoMerge.<name>.decay",
    insertValue: "bitmapPseudoMerge.{cursor}.decay",
    description:
      "Determines the rate at which consecutive pseudo-merge bitmap groups decrease in size",
  },
  {
    name: "bitmapPseudoMerge.<name>.maxMerges",
    insertValue: "bitmapPseudoMerge.{cursor}.maxMerges",
    description:
      "Determines the maximum number of pseudo-merge commits among which commits may be distributed",
  },
  {
    name: "bitmapPseudoMerge.<name>.pattern",
    insertValue: "bitmapPseudoMerge.{cursor}.pattern",
    description: "Regular expression used to match reference names",
  },
  {
    name: "bitmapPseudoMerge.<name>.sampleRate",
    insertValue: "bitmapPseudoMerge.{cursor}.sampleRate",
    description:
      "Determines the proportion of non-bitmapped commits (among reference tips) which are selected for inclusion in an unstable pseudo-merge bitmap",
  },
  {
    name: "bitmapPseudoMerge.<name>.stableSize",
    insertValue: "bitmapPseudoMerge.{cursor}.stableSize",
    description:
      "Determines the size (in number of commits) of a stable psuedo-merge bitmap",
  },
  {
    name: "bitmapPseudoMerge.<name>.stableThreshold",
    insertValue: "bitmapPseudoMerge.{cursor}.stableThreshold",
    description:
      "Determines the minimum age of commits (among reference tips, as above, however stable commits are still considered candidates even when they have been covered by a bitmap) which are candidates for a stable a pseudo-merge bitmap",
  },
  {
    name: "bitmapPseudoMerge.<name>.threshold",
    insertValue: "bitmapPseudoMerge.{cursor}.threshold",
    description:
      "Determines the minimum age of non-bitmapped commits (among reference tips, as above) which are candidates for inclusion in an unstable pseudo-merge bitmap",
  },
  {
    name: "blame.blankBoundary",
    description:
      "Show blank commit object name for boundary commits in git-blame[1]. This option defaults to false",
  },
  {
    name: "blame.coloring",
    description:
      "This determines the coloring scheme to be applied to blame output. It can be 'repeatedLines', 'highlightRecent', or 'none' which is the default",
  },
  {
    name: "blame.date",
    description:
      "Specifies the format used to output dates in git-blame[1]. If unset the iso format is used. For supported values, see the discussion of the `--date` option at git-log[1]",
  },
  {
    name: "blame.ignoreRevsFile",
    description:
      "Ignore revisions listed in the file, one unabbreviated object name per line, in git-blame[1]. Whitespace and comments beginning with `#` are ignored. This option may be repeated multiple times. Empty file names will reset the list of ignored revisions. This option will be handled before the command line option `--ignore-revs-file`",
  },
  {
    name: "blame.markIgnoredLines",
    description:
      "Mark lines that were changed by an ignored revision that we attributed to another commit with a '?' in the output of git-blame[1]",
  },
  {
    name: "blame.markUnblamableLines",
    description:
      "Mark lines that were changed by an ignored revision that we could not attribute to another commit with a '*' in the output of git-blame[1]",
  },
  {
    name: "blame.showEmail",
    description:
      "Show the author email instead of author name in git-blame[1]. This option defaults to false",
  },
  {
    name: "blame.showRoot",
    description:
      "Do not treat root commits as boundaries in git-blame[1]. This option defaults to false",
  },
  {
    name: "branch.<name>.deleteMerged",
    insertValue: "branch.{cursor}.deleteMerged",
    description:
      "If set to false, branch <name> is exempt from git branch --delete-merged",
  },
  {
    name: "branch.<name>.description",
    insertValue: "branch.{cursor}.description",
    description:
      "Branch description, can be edited with `git branch --edit-description`. Branch description is automatically added in the format-patch cover letter or request-pull summary",
  },
  {
    name: "branch.<name>.merge",
    insertValue: "branch.{cursor}.merge",
    description:
      "Defines, together with branch.<name>.remote, the upstream branch for the given branch. It tells 'git fetch'/'git pull'/'git rebase' which branch to merge and can also affect 'git push' (see push.default). When in branch <name>, it tells 'git fetch' the default refspec to be marked for merging in FETCH_HEAD. The value is handled like the remote part of a refspec, and must match a ref which is fetched from the remote given by \"branch.<name>.remote\". The merge information is used by 'git pull' (which at first calls 'git fetch') to lookup the default branch for merging. Without this option, 'git pull' defaults to merge the first refspec fetched. Specify multiple values to get an octopus merge. If you wish to setup 'git pull' so that it merges into <name> from another branch in the local repository, you can point branch.<name>.merge to the desired branch, and use the relative path setting `.` (a period) for branch.<name>.remote",
  },
  {
    name: "branch.<name>.mergeOptions",
    insertValue: "branch.{cursor}.mergeOptions",
    description:
      "Sets default options for merging into branch <name>. The syntax and supported options are the same as those of git-merge[1], but option values containing whitespace characters are currently not supported",
  },
  {
    name: "branch.<name>.pushRemote",
    insertValue: "branch.{cursor}.pushRemote",
    description:
      "When on branch <name>, it overrides `branch.<name>.remote` for pushing. It also overrides `remote.pushDefault` for pushing from branch <name>. When you pull from one place (e.g. your upstream) and push to another place (e.g. your own publishing repository), you would want to set `remote.pushDefault` to specify the remote to push to for all branches, and use this option to override it for a specific branch",
  },
  {
    name: "branch.<name>.rebase",
    insertValue: "branch.{cursor}.rebase",
    description:
      'When true, rebase the branch <name> on top of the fetched branch, instead of merging the default branch from the default remote when "git pull" is run. See "pull.rebase" for doing this in a non branch-specific manner',
  },
  {
    name: "branch.<name>.remote",
    insertValue: "branch.{cursor}.remote",
    description:
      "When on branch <name>, it tells 'git fetch' and 'git push' which remote to fetch from/push to. The remote to push to may be overridden with `remote.pushDefault` (for all branches). The remote to push to, for the current branch, may be further overridden by `branch.<name>.pushRemote`. If no remote is configured, or if you are not on any branch and there is more than one remote defined in the repository, it defaults to `origin` for fetching and `remote.pushDefault` for pushing. Additionally, `.` (a period) is the current local repository (a dot-repository), see `branch.<name>.merge`'s final note below",
  },
  {
    name: "branch.autoSetupMerge",
    description:
      "Tells 'git branch', 'git switch' and 'git checkout' to set up new branches so that git-pull[1] will appropriately merge from the starting point branch. Note that even if this option is not set, this behavior can be chosen per-branch using the `--track` and `--no-track` options. The valid settings are: `false` -- no automatic setup is done; `true` -- automatic setup is done when the starting point is a remote-tracking branch; `always` -- automatic setup is done when the starting point is either a local branch or remote-tracking branch; `inherit` -- if the starting point has a tracking configuration, it is copied to the new branch; `simple` -- automatic setup is done only when the starting point is a remote-tracking branch and the new branch has the same name as the remote branch. This option defaults to true",
  },
  {
    name: "branch.autoSetupRebase",
    description:
      "When a new branch is created with 'git branch', 'git switch' or 'git checkout' that tracks another branch, this variable tells Git to set up pull to rebase instead of merge (see \"branch.<name>.rebase\"). When `never`, rebase is never automatically set to true. When `local`, rebase is set to true for tracked branches of other local branches. When `remote`, rebase is set to true for tracked branches of remote-tracking branches. When `always`, rebase will be set to true for all tracking branches. See \"branch.autoSetupMerge\" for details on how to set up a branch to track another branch. This option defaults to never",
  },
  {
    name: "branch.sort",
    description:
      'This variable controls the sort ordering of branches when displayed by git-branch[1]. Without the "--sort=<value>" option provided, the value of this variable will be used as the default. See git-for-each-ref[1] field names for valid values',
  },
  {
    name: "browser.<tool>.cmd",
    insertValue: "browser.{cursor}.cmd",
    description:
      "Specify the command to invoke the specified browser. The specified command is evaluated in shell with the URLs passed as arguments. (See git-web--browse(1).)",
  },
  {
    name: "browser.<tool>.path",
    insertValue: "browser.{cursor}.path",
    description:
      "Override the path for the given tool that may be used to browse HTML help (see `-w` option in git-help[1]) or a working repository in gitweb (see git-instaweb[1])",
  },
  {
    name: "bundle.<id>.uri",
    insertValue: "bundle.{cursor}.uri",
    description:
      "This string value defines the URI by which Git can reach the contents of this <id>",
  },
  {
    name: "bundle.heuristic",
    description:
      "If this string-valued key exists, then the bundle list is designed to work well with incremental git fetch commands",
  },
  {
    name: "bundle.mode",
    description: "This string value should be either all or any",
  },
  {
    name: "bundle.version",
    description:
      "This integer value advertises the version of the bundle list format used by the bundle list",
  },
  {
    name: "checkout.defaultRemote",
    description:
      "When you run `git checkout <something>` or `git switch <something>` and only have one remote, it may implicitly fall back on checking out and tracking e.g. `origin/<something>`. This stops working as soon as you have more than one remote with a `<something>` reference. This setting allows for setting the name of a preferred remote that should always win when it comes to disambiguation. The typical use-case is to set this to `origin`",
  },
  {
    name: "checkout.guess",
    description:
      "Provides the default value for the `--guess` or `--no-guess` option in `git checkout` and `git switch`. See git-switch[1] and git-checkout[1]",
  },
  {
    name: "checkout.thresholdForParallelism",
    description:
      "When running parallel checkout with a small number of files, the cost of subprocess spawning and inter-process communication might outweigh the parallelization gains. This setting allows to define the minimum number of files for which parallel checkout should be attempted. The default is 100",
  },
  {
    name: "checkout.workers",
    description:
      "The number of parallel workers to use when updating the working tree. The default is one, i.e. sequential execution. If set to a value less than one, Git will use as many workers as the number of logical cores available. This setting and `checkout.thresholdForParallelism` affect all commands that perform checkout. E.g. checkout, clone, reset, sparse-checkout, etc",
  },
  {
    name: "clean.requireForce",
    description:
      "A boolean to make git-clean do nothing unless given -f, -i or -n. Defaults to true",
  },
  {
    name: "clone.defaultRemoteName",
    description:
      "The name of the remote to create when cloning a repository. Defaults to `origin`, and can be overridden by passing the `--origin` command-line option to git-clone[1]",
  },
  {
    name: "clone.filterSubmodules",
    description:
      "If a partial clone filter is provided (see `--filter` in git-rev-list[1]) and `--recurse-submodules` is used, also apply the filter to submodules",
  },
  {
    name: "clone.rejectShallow",
    description:
      "Reject to clone a repository if it is a shallow one, can be overridden by passing option `--reject-shallow` in command line. See git-clone[1]",
  },
  {
    name: "color.advice",
    description:
      "A boolean to enable/disable color in hints (e.g. when a push failed, see `advice.*` for a list). May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the error output goes to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.advice.hint",
    description: "Use customized color for hints",
  },
  {
    name: "color.blame.highlightRecent",
    description:
      "Specify the line annotation color for `git blame --color-by-age` depending upon the age of the line",
  },
  {
    name: "color.blame.repeatedLines",
    description:
      "Use the specified color to colorize line annotations for `git blame --color-lines`, if they come from the same commit as the preceding line. Defaults to cyan",
  },
  {
    name: "color.branch",
    description:
      "A boolean to enable/disable color in the output of git-branch[1]. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the output is to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.branch.<slot>",
    insertValue: "color.branch.{cursor}",
    description:
      "Use customized color for branch coloration. `<slot>` is one of `current` (the current branch), `local` (a local branch), `remote` (a remote-tracking branch in refs/remotes/), `upstream` (upstream tracking branch), `plain` (other refs)",
  },
  {
    name: "color.decorate.<slot>",
    insertValue: "color.decorate.{cursor}",
    description:
      "Use customized color for 'git log --decorate' output. `<slot>` is one of `branch`, `remoteBranch`, `tag`, `stash` or `HEAD` for local branches, remote-tracking branches, tags, stash and HEAD, respectively and `grafted` for grafted commits",
  },
  {
    name: "color.diff",
    description:
      "Whether to use ANSI escape sequences to add color to patches. If this is set to `always`, git-diff[1], git-log[1], and git-show[1] will use color for all patches. If it is set to `true` or `auto`, those commands will only use color when output is to the terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.diff.<slot>",
    insertValue: "color.diff.{cursor}",
    description:
      "Use customized color for diff colorization. `<slot>` specifies which part of the patch to use the specified color, and is one of `context` (context text - `plain` is a historical synonym), `meta` (metainformation), `frag` (hunk header), 'func' (function in hunk header), `old` (removed lines), `new` (added lines), `commit` (commit headers), `whitespace` (highlighting whitespace errors), `oldMoved` (deleted lines), `newMoved` (added lines), `oldMovedDimmed`, `oldMovedAlternative`, `oldMovedAlternativeDimmed`, `newMovedDimmed`, `newMovedAlternative` `newMovedAlternativeDimmed` (See the '<mode>' setting of '--color-moved' in git-diff[1] for details), `contextDimmed`, `oldDimmed`, `newDimmed`, `contextBold`, `oldBold`, and `newBold` (see git-range-diff[1] for details)",
  },
  {
    name: "color.grep",
    description:
      "When set to `always`, always highlight matches. When `false` (or `never`), never. When set to `true` or `auto`, use color only when the output is written to the terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.grep.<slot>",
    insertValue: "color.grep.{cursor}",
    description:
      "Use customized color for grep colorization. `<slot>` specifies which part of the line to use the specified color, and is one of",
  },
  {
    name: "color.interactive",
    description:
      'When set to `always`, always use colors for interactive prompts and displays (such as those used by "git-add --interactive" and "git-clean --interactive"). When false (or `never`), never. When set to `true` or `auto`, use colors only when the output is to the terminal. If unset, then the value of `color.ui` is used (`auto` by default)',
  },
  {
    name: "color.interactive.<slot>",
    insertValue: "color.interactive.{cursor}",
    description:
      "Use customized color for 'git add --interactive' and 'git clean --interactive' output. `<slot>` may be `prompt`, `header`, `help` or `error`, for four distinct types of normal output from interactive commands",
  },
  {
    name: "color.pager",
    description:
      "A boolean to specify whether `auto` color modes should colorize output going to the pager. Defaults to true; set this to false if your pager does not understand ANSI color codes",
  },
  {
    name: "color.push",
    description:
      "A boolean to enable/disable color in push errors. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the error output goes to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.push.error",
    description: "Use customized color for push errors",
  },
  {
    name: "color.remote",
    description:
      'If set, keywords at the start of the line are highlighted. The keywords are "error", "warning", "hint" and "success", and are matched case-insensitively. May be set to `always`, `false` (or `never`) or `auto` (or `true`). If unset, then the value of `color.ui` is used (`auto` by default)',
  },
  {
    name: "color.remote.<slot>",
    insertValue: "color.remote.{cursor}",
    description:
      "Use customized color for each remote keyword. `<slot>` may be `hint`, `warning`, `success` or `error` which match the corresponding keyword",
  },
  {
    name: "color.showBranch",
    description:
      "A boolean to enable/disable color in the output of git-show-branch[1]. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the output is to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.status",
    description:
      "A boolean to enable/disable color in the output of git-status[1]. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the output is to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.status.<slot>",
    insertValue: "color.status.{cursor}",
    description:
      "Use customized color for status colorization. `<slot>` is one of `header` (the header text of the status message), `added` or `updated` (files which are added but not committed), `changed` (files which are changed but not added in the index), `untracked` (files which are not tracked by Git), `branch` (the current branch), `nobranch` (the color the 'no branch' warning is shown in, defaulting to red), `localBranch` or `remoteBranch` (the local and remote branch names, respectively, when branch and tracking information is displayed in the status short-format), or `unmerged` (files which have unmerged changes)",
  },
  {
    name: "color.transport",
    description:
      "A boolean to enable/disable color when pushes are rejected. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the error output goes to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)",
  },
  {
    name: "color.transport.rejected",
    description: "Use customized color when a push was rejected",
  },
  {
    name: "color.ui",
    description:
      "This variable determines the default value for variables such as `color.diff` and `color.grep` that control the use of color per command family. Its scope will expand as more commands learn configuration to set a default for the `--color` option. Set it to `false` or `never` if you prefer Git commands not to use color unless enabled explicitly with some other configuration or the `--color` option. Set it to `always` if you want all output not intended for machine consumption to use color, to `true` or `auto` (this is the default since Git 1.8.4) if you want such output to use color when written to the terminal",
  },
  {
    name: "column.branch",
    description:
      "Specify whether to output branch listing in `git branch` in columns. See `column.ui` for details",
  },
  {
    name: "column.clean",
    description:
      "Specify the layout when list items in `git clean -i`, which always shows files and directories in columns. See `column.ui` for details",
  },
  {
    name: "column.status",
    description:
      "Specify whether to output untracked files in `git status` in columns. See `column.ui` for details",
  },
  {
    name: "column.tag",
    description:
      "Specify whether to output tag listing in `git tag` in columns. See `column.ui` for details",
  },
  {
    name: "column.ui",
    description:
      "Specify whether supported commands should output in columns. This variable consists of a list of tokens separated by spaces or commas:",
  },
  {
    name: "commit.cleanup",
    description:
      "This setting overrides the default of the `--cleanup` option in `git commit`. See git-commit[1] for details. Changing the default can be useful when you always want to keep lines that begin with comment character `#` in your log message, in which case you would do `git config commit.cleanup whitespace` (note that you will have to remove the help lines that begin with `#` in the commit log template yourself, if you do this)",
  },
  {
    name: "commit.gpgSign",
    description:
      "A boolean to specify whether all commits should be GPG signed",
  },
  {
    name: "commit.status",
    description:
      "A boolean to enable/disable inclusion of status information in the commit message template when using an editor to prepare the commit message. Defaults to true",
  },
  {
    name: "commit.template",
    description:
      "Specify the pathname of a file to use as the template for new commit messages",
  },
  {
    name: "commit.verbose",
    description:
      "A boolean or int to specify the level of verbose with `git commit`. See git-commit[1]",
  },
  {
    name: "commitGraph.changedPaths",
    description:
      "If true, then git commit-graph write will compute and write changed-path Bloom filters by default, equivalent to passing --changed-paths",
  },
  {
    name: "commitGraph.changedPathsVersion",
    description:
      "Specifies the version of the changed-path Bloom filters that Git will read and write",
  },
  {
    name: "commitGraph.generationVersion",
    description:
      "Specifies the type of generation number version to use when writing or reading the commit-graph file. If version 1 is specified, then the corrected commit dates will not be written or read. Defaults to 2",
  },
  {
    name: "commitGraph.maxNewFilters",
    description:
      "Specifies the default value for the `--max-new-filters` option of `git commit-graph write` (c.f., git-commit-graph[1])",
  },
  {
    name: "commitGraph.readChangedPaths",
    description:
      "If true, then git will use the changed-path Bloom filters in the commit-graph file (if it exists, and they are present). Defaults to true. See git-commit-graph[1] for more information",
  },
  {
    name: "committer.email",
    description:
      "The `user.name` and `user.email` variables determine what ends up in the `author` and `committer` field of commit objects. If you need the `author` or `committer` to be different, the `author.name`, `author.email`, `committer.name` or `committer.email` variables can be set. Also, all of these can be overridden by the `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME`, `GIT_COMMITTER_EMAIL` and `EMAIL` environment variables",
  },
  {
    name: "committer.name",
    description:
      "The user.name and user.email variables determine what ends up in the author and committer fields of commit objects",
  },
  {
    name: "completion.commands",
    description:
      "This is only used by git-completion.bash to add or remove commands from the list of completed commands. Normally only porcelain commands and a few select others are completed. You can add more commands, separated by space, in this variable. Prefixing the command with '-' will remove it from the existing list",
  },
  {
    name: "core.abbrev",
    description:
      'Set the length object names are abbreviated to. If unspecified or set to "auto", an appropriate value is computed based on the approximate number of packed objects in your repository, which hopefully is enough for abbreviated object names to stay unique for some time. If set to "no", no abbreviation is made and the object names are shown in their full length. The minimum length is 4',
  },
  {
    name: "core.alternateRefsCommand",
    description:
      "When advertising tips of available history from an alternate, use the shell to execute the specified command instead of git-for-each-ref[1]. The first argument is the absolute path of the alternate. Output must contain one hex object id per line (i.e., the same as produced by `git for-each-ref --format='%(objectname)'`)",
  },
  {
    name: "core.alternateRefsPrefixes",
    description:
      "When listing references from an alternate, list only references that begin with the given prefix. Prefixes match as if they were given as arguments to git-for-each-ref[1]. To list multiple prefixes, separate them with whitespace. If `core.alternateRefsCommand` is set, setting `core.alternateRefsPrefixes` has no effect",
  },
  {
    name: "core.askPass",
    description:
      "Some commands (e.g. svn and http interfaces) that interactively ask for a password can be told to use an external program given via the value of this variable. Can be overridden by the `GIT_ASKPASS` environment variable. If not set, fall back to the value of the `SSH_ASKPASS` environment variable or, failing that, a simple password prompt. The external program shall be given a suitable prompt as command-line argument and write the password on its STDOUT",
  },
  {
    name: "core.attributesFile",
    description:
      "In addition to `.gitattributes` (per-directory) and `.git/info/attributes`, Git looks into this file for attributes (see gitattributes[5]). Path expansions are made the same way as for `core.excludesFile`. Its default value is `$XDG_CONFIG_HOME/git/attributes`. If `$XDG_CONFIG_HOME` is either not set or empty, `$HOME/.config/git/attributes` is used instead",
  },
  {
    name: "core.autocrlf",
    description:
      'Setting this variable to "true" is the same as setting the `text` attribute to "auto" on all files and core.eol to "crlf". Set to true if you want to have `CRLF` line endings in your working directory and the repository has LF line endings. This variable can be set to \'input\', in which case no output conversion is performed',
  },
  {
    name: "core.bare",
    description:
      "If true this repository is assumed to be 'bare' and has no working directory associated with it. If this is the case a number of commands that require a working directory will be disabled, such as git-add[1] or git-merge[1]",
  },
  {
    name: "core.bigFileThreshold",
    description:
      "The size of files considered \"big\", which as discussed below changes the behavior of numerous git commands, as well as how such files are stored within the repository. The default is 512 MiB. Common unit suffixes of 'k', 'm', or 'g' are supported",
  },
  {
    name: "core.checkRoundtripEncoding",
    description:
      "A comma and/or whitespace separated list of encodings that Git performs UTF-8 round trip checks on if they are used in an `working-tree-encoding` attribute (see gitattributes[5]). The default value is `SHIFT-JIS`",
  },
  {
    name: "core.checkStat",
    description:
      "When missing or is set to `default`, many fields in the stat structure are checked to detect if a file has been modified since Git looked at it. When this configuration variable is set to `minimal`, sub-second part of mtime and ctime, the uid and gid of the owner of the file, the inode number (and the device number, if Git was compiled to use it), are excluded from the check among these fields, leaving only the whole-second part of mtime (and ctime, if `core.trustCtime` is set) and the filesize to be checked",
  },
  {
    name: "core.commentChar",
    description:
      "Commands such as `commit` and `tag` that let you edit messages consider a line that begins with this character commented, and removes them after the editor returns (default '#')",
  },
  {
    name: "core.commentString",
    description:
      "Commands such as commit and tag that let you edit messages consider a line that begins with this character commented, and removes them after the editor returns (default '#')",
  },
  {
    name: "core.commitGraph",
    description:
      "If true, then git will read the commit-graph file (if it exists) to parse the graph structure of commits. Defaults to true. See git-commit-graph[1] for more information",
  },
  {
    name: "core.compression",
    description:
      "An integer -1..9, indicating a default compression level. -1 is the zlib default. 0 means no compression, and 1..9 are various speed/size tradeoffs, 9 being slowest. If set, this provides a default to other compression variables, such as `core.looseCompression` and `pack.compression`",
  },
  {
    name: "core.configLockTimeout",
    description:
      "The length of time, in milliseconds, to retry when trying to lock a configuration file for writing",
  },
  {
    name: "core.createObject",
    description:
      "You can set this to 'link', in which case a hardlink followed by a delete of the source are used to make sure that object creation will not overwrite existing objects",
  },
  {
    name: "core.deltaBaseCacheLimit",
    description:
      "Maximum number of bytes per thread to reserve for caching base objects that may be referenced by multiple deltified objects. By storing the entire decompressed base objects in a cache Git is able to avoid unpacking and decompressing frequently used base objects multiple times",
  },
  {
    name: "core.editor",
    description:
      "Commands such as `commit` and `tag` that let you edit messages by launching an editor use the value of this variable when it is set, and the environment variable `GIT_EDITOR` is not set. See git-var[1]",
  },
  {
    name: "core.eol",
    description:
      "Sets the line ending type to use in the working directory for files that are marked as text (either by having the `text` attribute set, or by having `text=auto` and Git auto-detecting the contents as text). Alternatives are 'lf', 'crlf' and 'native', which uses the platform's native line ending. The default value is `native`. See gitattributes[5] for more information on end-of-line conversion. Note that this value is ignored if `core.autocrlf` is set to `true` or `input`",
  },
  {
    name: "core.excludesFile",
    description:
      "Specifies the pathname to the file that contains patterns to describe paths that are not meant to be tracked, in addition to `.gitignore` (per-directory) and `.git/info/exclude`. Defaults to `$XDG_CONFIG_HOME/git/ignore`. If `$XDG_CONFIG_HOME` is either not set or empty, `$HOME/.config/git/ignore` is used instead. See gitignore[5]",
  },
  {
    name: "core.fileMode",
    description:
      "Tells Git if the executable bit of files in the working tree is to be honored",
  },
  {
    name: "core.filesRefLockTimeout",
    description:
      "The length of time, in milliseconds, to retry when trying to lock an individual reference. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 100 (i.e., retry for 100ms)",
  },
  {
    name: "core.fsmonitor",
    description:
      "If set to true, enable the built-in file system monitor daemon for this working directory (git-fsmonitor--daemon(1))",
  },
  {
    name: "core.fsmonitorHookVersion",
    description:
      'Sets the protocol version to be used when invoking the "fsmonitor" hook',
  },
  {
    name: "core.fsync",
    description:
      "A comma-separated list of components of the repository that should be hardened via the core.fsyncMethod when created or modified. You can disable hardening of any component by prefixing it with a '-'. Items that are not hardened may be lost in the event of an unclean system shutdown. Unless you have special requirements, it is recommended that you leave this option empty or pick one of `committed`, `added`, or `all`",
  },
  {
    name: "core.fsyncMethod",
    description:
      "A value indicating the strategy Git will use to harden repository data using fsync and related primitives",
  },
  {
    name: "core.fsyncObjectFiles",
    description:
      "This boolean will enable 'fsync()' when writing object files. This setting is deprecated. Use core.fsync instead",
  },
  {
    name: "core.gitProxy",
    description:
      'A "proxy command" to execute (as \'command host port\') instead of establishing direct connection to the remote server when using the Git protocol for fetching. If the variable value is in the "COMMAND for DOMAIN" format, the command is applied only on hostnames ending with the specified domain string. This variable may be set multiple times and is matched in the given order; the first match wins',
  },
  {
    name: "core.hideDotFiles",
    description:
      "(Windows-only) If true, mark newly-created directories and files whose name starts with a dot as hidden. If 'dotGitOnly', only the `.git/` directory is hidden, but no other files starting with a dot. The default mode is 'dotGitOnly'",
  },
  {
    name: "core.hooksPath",
    description:
      "By default Git will look for your hooks in the `$GIT_DIR/hooks` directory. Set this to different path, e.g. `/etc/git/hooks`, and Git will try to find your hooks in that directory, e.g. `/etc/git/hooks/pre-receive` instead of in `$GIT_DIR/hooks/pre-receive`",
  },
  {
    name: "core.ignoreCase",
    description:
      'Internal variable which enables various workarounds to enable Git to work better on filesystems that are not case sensitive, like APFS, HFS+, FAT, NTFS, etc. For example, if a directory listing finds "makefile" when Git expects "Makefile", Git will assume it is really the same file, and continue to remember it as "Makefile"',
  },
  {
    name: "core.ignoreStat",
    description:
      'If true, Git will avoid using lstat() calls to detect if files have changed by setting the "assume-unchanged" bit for those tracked files which it has updated identically in both the index and working tree',
  },
  {
    name: "core.lockfilePid",
    description: "If true, Git will create a PID file alongside lock files",
  },
  {
    name: "core.logAllRefUpdates",
    description:
      'Enable the reflog. Updates to a ref <ref> is logged to the file "`$GIT_DIR/logs/<ref>`", by appending the new and old SHA-1, the date/time and the reason of the update, but only when the file exists. If this configuration variable is set to `true`, missing "`$GIT_DIR/logs/<ref>`" file is automatically created for branch heads (i.e. under `refs/heads/`), remote refs (i.e. under `refs/remotes/`), note refs (i.e. under `refs/notes/`), and the symbolic ref `HEAD`. If it is set to `always`, then a missing reflog is automatically created for any ref under `refs/`',
  },
  {
    name: "core.looseCompression",
    description:
      "An integer -1..9, indicating the compression level for objects that are not in a pack file. -1 is the zlib default. 0 means no compression, and 1..9 are various speed/size tradeoffs, 9 being slowest. If not set, defaults to core.compression. If that is not set, defaults to 1 (best speed)",
  },
  {
    name: "core.maxTreeDepth",
    description:
      'The maximum depth Git is willing to recurse while traversing a tree (e.g., "a/b/cde/f" has a depth of 4)',
  },
  {
    name: "core.multiPackIndex",
    description:
      "Use the multi-pack-index file to track multiple packfiles using a single index. See git-multi-pack-index[1] for more information. Defaults to true",
  },
  {
    name: "core.notesRef",
    description:
      "When showing commit messages, also show notes which are stored in the given ref. The ref must be fully qualified. If the given ref does not exist, it is not an error but means that no notes should be printed",
  },
  {
    name: "core.packedGitLimit",
    description:
      "Maximum number of bytes to map simultaneously into memory from pack files. If Git needs to access more than this many bytes at once to complete an operation it will unmap existing regions to reclaim virtual address space within the process",
  },
  {
    name: "core.packedGitWindowSize",
    description:
      "Number of bytes of a pack file to map into memory in a single mapping operation. Larger window sizes may allow your system to process a smaller number of large pack files more quickly. Smaller window sizes will negatively affect performance due to increased calls to the operating system's memory manager, but may improve performance when accessing a large number of large pack files",
  },
  {
    name: "core.packedRefsTimeout",
    description:
      "The length of time, in milliseconds, to retry when trying to lock the `packed-refs` file. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 1000 (i.e., retry for 1 second)",
  },
  {
    name: "core.pager",
    description:
      "Text viewer for use by Git commands (e.g., 'less'). The value is meant to be interpreted by the shell. The order of preference is the `$GIT_PAGER` environment variable, then `core.pager` configuration, then `$PAGER`, and then the default chosen at compile time (usually 'less')",
  },
  {
    name: "core.precomposeUnicode",
    description:
      "This option is only used by Mac OS implementation of Git. When core.precomposeUnicode=true, Git reverts the unicode decomposition of filenames done by Mac OS. This is useful when sharing a repository between Mac OS and Linux or Windows. (Git for Windows 1.7.10 or higher is needed, or Git under cygwin 1.7). When false, file names are handled fully transparent by Git, which is backward compatible with older versions of Git",
  },
  {
    name: "core.preferSymlinkRefs",
    description:
      'Instead of the default "symref" format for HEAD and other symbolic reference files, use symbolic links. This is sometimes needed to work with old scripts that expect HEAD to be a symbolic link',
  },
  {
    name: "core.preloadIndex",
    description: "Enable parallel index preload for operations like 'git diff'",
  },
  {
    name: "core.protectHFS",
    description:
      "If set to true, do not allow checkout of paths that would be considered equivalent to `.git` on an HFS+ filesystem. Defaults to `true` on Mac OS, and `false` elsewhere",
  },
  {
    name: "core.protectNTFS",
    description:
      'If set to true, do not allow checkout of paths that would cause problems with the NTFS filesystem, e.g. conflict with 8.3 "short" names. Defaults to `true` on Windows, and `false` elsewhere',
  },
  {
    name: "core.quotePath",
    description:
      'Commands that output paths (e.g. \'ls-files\', \'diff\'), will quote "unusual" characters in the pathname by enclosing the pathname in double-quotes and escaping those characters with backslashes in the same way C escapes control characters (e.g. `\\t` for TAB, `\\n` for LF, `\\\\` for backslash) or bytes with values larger than 0x80 (e.g. octal `\\302\\265` for "micro" in UTF-8). If this variable is set to false, bytes higher than 0x80 are not considered "unusual" any more. Double-quotes, backslash and control characters are always escaped regardless of the setting of this variable. A simple space character is not considered "unusual". Many commands can output pathnames completely verbatim using the `-z` option. The default value is true',
  },
  {
    name: "core.repositoryFormatVersion",
    description:
      "Internal variable identifying the repository format and layout version",
  },
  {
    name: "core.safecrlf",
    description:
      'If true, makes Git check if converting `CRLF` is reversible when end-of-line conversion is active. Git will verify if a command modifies a file in the work tree either directly or indirectly. For example, committing a file followed by checking out the same file should yield the original file in the work tree. If this is not the case for the current setting of `core.autocrlf`, Git will reject the file. The variable can be set to "warn", in which case Git will only warn about an irreversible conversion but continue the operation',
  },
  {
    name: "core.sharedRepository",
    description:
      "When 'group' (or 'true'), the repository is made shareable between several users in a group (making sure all the files and objects are group-writable). When 'all' (or 'world' or 'everybody'), the repository will be readable by all users, additionally to being group-shareable. When 'umask' (or 'false'), Git will use permissions reported by umask(2). When '0xxx', where '0xxx' is an octal number, files in the repository will have this mode value. '0xxx' will override user's umask value (whereas the other options will only override requested parts of the user's umask value). Examples: '0660' will make the repo read/write-able for the owner and group, but inaccessible to others (equivalent to 'group' unless umask is e.g. '0022'). '0640' is a repository that is group-readable but not group-writable. See git-init[1]. False by default",
  },
  {
    name: "core.sparseCheckout",
    description:
      'Enable "sparse checkout" feature. See git-sparse-checkout[1] for more information',
  },
  {
    name: "core.sparseCheckoutCone",
    description:
      'Enables the "cone mode" of the sparse checkout feature. When the sparse-checkout file contains a limited set of patterns, this mode provides significant performance advantages. The "non-cone mode" can be requested to allow specifying more flexible patterns by setting this variable to \'false\'. See git-sparse-checkout[1] for more information',
  },
  {
    name: "core.splitIndex",
    description:
      "If true, the split-index feature of the index will be used. See git-update-index[1]. False by default",
  },
  {
    name: "core.sshCommand",
    description:
      "If this variable is set, `git fetch` and `git push` will use the specified command instead of `ssh` when they need to connect to a remote system. The command is in the same form as the `GIT_SSH_COMMAND` environment variable and is overridden when the environment variable is set",
  },
  {
    name: "core.symlinks",
    description:
      "If false, symbolic links are checked out as small plain files that contain the link text. git-update-index[1] and git-add[1] will not change the recorded type to regular file. Useful on filesystems like FAT that do not support symbolic links",
  },
  {
    name: "core.trustctime",
    description:
      "If false, the ctime differences between the index and the working tree are ignored; useful when the inode change time is regularly modified by something outside Git (file system crawlers and some backup systems). See git-update-index[1]. True by default",
  },
  {
    name: "core.unsetenvvars",
    description:
      "Windows-only: comma-separated list of environment variables' names that need to be unset before spawning any other process. Defaults to `PERL5LIB` to account for the fact that Git for Windows insists on using its own Perl interpreter",
  },
  {
    name: "core.untrackedCache",
    description:
      "Determines what to do about the untracked cache feature of the index. It will be kept, if this variable is unset or set to `keep`. It will automatically be added if set to `true`. And it will automatically be removed, if set to `false`. Before setting it to `true`, you should check that mtime is working properly on your system. See git-update-index[1]. `keep` by default, unless `feature.manyFiles` is enabled which sets this setting to `true` by default",
  },
  {
    name: "core.useReplaceRefs",
    description:
      "If set to `false`, behave as if the `--no-replace-objects` option was given on the command line. See git[1] and git-replace[1] for more information",
  },
  {
    name: "core.warnAmbiguousRefs",
    description:
      "If true, Git will warn you if the ref name you passed it is ambiguous and might match multiple refs in the repository. True by default",
  },
  {
    name: "core.whitespace",
    description:
      "A comma separated list of common whitespace problems to notice. 'git diff' will use `color.diff.whitespace` to highlight them, and 'git apply --whitespace=error' will consider them as errors. You can prefix `-` to disable any of them (e.g. `-trailing-space`):",
  },
  {
    name: "core.worktree",
    description:
      "Set the path to the root of the working tree. If `GIT_COMMON_DIR` environment variable is set, core.worktree is ignored and not used for determining the root of working tree. This can be overridden by the `GIT_WORK_TREE` environment variable and the `--work-tree` command-line option. The value can be an absolute path or relative to the path to the .git directory, which is either specified by --git-dir or GIT_DIR, or automatically discovered. If --git-dir or GIT_DIR is specified but none of --work-tree, GIT_WORK_TREE and core.worktree is specified, the current working directory is regarded as the top level of your working tree",
  },
  {
    name: "credential.helper",
    description:
      "Specify an external helper to be called when a username or password credential is needed; the helper may consult external storage to avoid prompting the user for the credentials. This is normally the name of a credential helper with possible arguments, but may also be an absolute path with arguments or, if preceded by `!`, shell commands",
  },
  {
    name: "credential.useHttpPath",
    description:
      'When acquiring credentials, consider the "path" component of an http or https URL to be important. Defaults to false. See gitcredentials[7] for more information',
  },
  {
    name: "credential.username",
    description:
      "If no username is set for a network authentication, use this username by default. See credential.<context>.* below, and gitcredentials[7]",
  },
  {
    name: "credentialCache.ignoreSIGHUP",
    description:
      "Tell git-credential-cache--daemon to ignore SIGHUP, instead of quitting",
  },
  {
    name: "credentialStore.lockTimeoutMS",
    description:
      "The length of time, in milliseconds, for git-credential-store to retry when trying to lock the credentials file. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 1000 (i.e., retry for 1s)",
  },
  {
    name: "credential.<url>.helper",
    insertValue: "credential.{cursor}.helper",
    description:
      "Specify an external helper to be called when a username or password credential is needed; the helper may consult external storage to avoid prompting the user for the credentials. This is normally the name of a credential helper with possible arguments, but may also be an absolute path with arguments or, if preceded by `!`, shell commands",
  },
  {
    name: "credential.<url>.useHttpPath",
    insertValue: "credential.{cursor}.useHttpPath",
    description:
      'When acquiring credentials, consider the "path" component of an http or https URL to be important. Defaults to false. See gitcredentials[7] for more information',
  },
  {
    name: "credential.<url>.username",
    insertValue: "credential.{cursor}.username",
    description:
      "If no username is set for a network authentication, use this username by default. See credential.<context>.* below, and gitcredentials[7]",
  },
  {
    name: "credential.interactive",
    description:
      "By default, Git and any configured credential helpers will ask for user input when new credentials are required",
  },
  {
    name: "credential.protectProtocol",
    description:
      "By default, Carriage Return characters are not allowed in the protocol that is used when Git talks to a credential helper",
  },
  {
    name: "credential.sanitizePrompt",
    description:
      "By default, user names and hosts that are shown as part of the password prompt are not allowed to contain control characters (they will be URL-encoded by default)",
  },
  {
    name: "credentialCache.<url>.ignoreSIGHUP",
    insertValue: "credentialCache.{cursor}.ignoreSIGHUP",
    description:
      "Tell git-credential-cache--daemon to ignore SIGHUP, instead of quitting",
  },
  {
    name: "credentialStore.<url>.lockTimeoutMS",
    insertValue: "credentialStore.{cursor}.lockTimeoutMS",
    description:
      "The length of time, in milliseconds, for git-credential-store to retry when trying to lock the credentials file. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 1000 (i.e., retry for 1s)",
  },
  {
    name: "diff.<driver>.binary",
    insertValue: "diff.{cursor}.binary",
    description:
      "Set this option to true to make the diff driver treat files as binary. See gitattributes[5] for details",
  },
  {
    name: "diff.<driver>.cachetextconv",
    insertValue: "diff.{cursor}.cachetextconv",
    description:
      "Set this option to true to make the diff driver cache the text conversion outputs. See gitattributes[5] for details",
  },
  {
    name: "diff.<driver>.command",
    insertValue: "diff.{cursor}.command",
    description:
      "The custom diff driver command. See gitattributes[5] for details",
  },
  {
    name: "diff.<driver>.textconv",
    insertValue: "diff.{cursor}.textconv",
    description:
      "The command that the diff driver should call to generate the text-converted version of a file. The result of the conversion is used to generate a human-readable diff. See gitattributes[5] for details",
  },
  {
    name: "diff.<driver>.trustExitCode",
    insertValue: "diff.{cursor}.trustExitCode",
    description:
      "If this boolean value is set to true then the diff.<driver>.command command is expected to return exit code 0 if it considers the input files to be equal or 1 if it considers them to be different, like diff(1)",
  },
  {
    name: "diff.<driver>.wordRegex",
    insertValue: "diff.{cursor}.wordRegex",
    description:
      "The regular expression that the diff driver should use to split words in a line. See gitattributes[5] for details",
  },
  {
    name: "diff.<driver>.xfuncname",
    insertValue: "diff.{cursor}.xfuncname",
    description:
      "The regular expression that the diff driver should use to recognize the hunk header. A built-in pattern may also be used. See gitattributes[5] for details",
  },
  {
    name: "diff.algorithm",
    description: "Choose a diff algorithm",
  },
  {
    name: "diff.autoRefreshIndex",
    description:
      "When using 'git diff' to compare with work tree files, do not consider stat-only change as changed. Instead, silently run `git update-index --refresh` to update the cached stat information for paths whose contents in the work tree match the contents in the index. This option defaults to true. Note that this affects only 'git diff' Porcelain, and not lower level 'diff' commands such as 'git diff-files'",
  },
  {
    name: "diff.colorMoved",
    description:
      "If set to either a valid `<mode>` or a true value, moved lines in a diff are colored differently, for details of valid modes see '--color-moved' in git-diff[1]. If simply set to true the default color mode will be used. When set to false, moved lines are not colored",
  },
  {
    name: "diff.colorMovedWS",
    description:
      "When moved lines are colored using e.g. the `diff.colorMoved` setting, this option controls the `<mode>` how spaces are treated for details of valid modes see '--color-moved-ws' in git-diff[1]",
  },
  {
    name: "diff.context",
    description:
      "Generate diffs with <n> lines of context instead of the default of 3. This value is overridden by the -U option",
  },
  {
    name: "diff.dirstat",
    description:
      "A comma separated list of `--dirstat` parameters specifying the default behavior of the `--dirstat` option to git-diff[1] and friends. The defaults can be overridden on the command line (using `--dirstat=<param1,param2,...>`). The fallback defaults (when not changed by `diff.dirstat`) are `changes,noncumulative,3`. The following parameters are available:",
  },
  {
    name: "diff.dstPrefix",
    description: "If set, git diff uses this destination prefix",
  },
  {
    name: "diff.external",
    description:
      'If this config variable is set, diff generation is not performed using the internal diff machinery, but using the given command. Can be overridden with the `GIT_EXTERNAL_DIFF\' environment variable. The command is called with parameters as described under "git Diffs" in git[1]. Note: if you want to use an external diff program only on a subset of your files, you might want to use gitattributes[5] instead',
  },
  {
    name: "diff.guitool",
    description:
      "Controls which diff tool is used by git-difftool[1] when the -g/--gui flag is specified. This variable overrides the value configured in `merge.guitool`. The list below shows the valid built-in values. Any other value is treated as a custom diff tool and requires that a corresponding difftool.<guitool>.cmd variable is defined",
  },
  {
    name: "diff.ignoreSubmodules",
    description:
      "Sets the default value of --ignore-submodules. Note that this affects only 'git diff' Porcelain, and not lower level 'diff' commands such as 'git diff-files'. 'git checkout' and 'git switch' also honor this setting when reporting uncommitted changes. Setting it to 'all' disables the submodule summary normally shown by 'git commit' and 'git status' when `status.submoduleSummary` is set unless it is overridden by using the --ignore-submodules command-line option. The 'git submodule' commands are not affected by this setting. By default this is set to untracked so that any untracked submodules are ignored",
  },
  {
    name: "diff.indentHeuristic",
    description:
      "Set this option to `false` to disable the default heuristics that shift diff hunk boundaries to make patches easier to read",
  },
  {
    name: "diff.interHunkContext",
    description:
      "Show the context between diff hunks, up to the specified number of lines, thereby fusing the hunks that are close to each other. This value serves as the default for the `--inter-hunk-context` command line option",
  },
  {
    name: "diff.mnemonicPrefix",
    description:
      'If set, \'git diff\' uses a prefix pair that is different from the standard "a/" and "b/" depending on what is being compared. When this configuration is in effect, reverse diff output also swaps the order of the prefixes:',
  },
  {
    name: "diff.noprefix",
    description:
      "If set, 'git diff' does not show any source or destination prefix",
  },
  {
    name: "diff.orderFile",
    description:
      "File indicating how to order files within a diff. See the '-O' option to git-diff[1] for details. If `diff.orderFile` is a relative pathname, it is treated as relative to the top of the working tree",
  },
  {
    name: "diff.relative",
    description:
      "If set to 'true', 'git diff' does not show changes outside of the directory and show pathnames relative to the current directory",
  },
  {
    name: "diff.renameLimit",
    description:
      "The number of files to consider in the exhaustive portion of copy/rename detection; equivalent to the 'git diff' option `-l`. If not set, the default value is currently 1000. This setting has no effect if rename detection is turned off",
  },
  {
    name: "diff.renames",
    description:
      'Whether and how Git detects renames. If set to "false", rename detection is disabled. If set to "true", basic rename detection is enabled. If set to "copies" or "copy", Git will detect copies, as well. Defaults to true. Note that this affects only \'git diff\' Porcelain like git-diff[1] and git-log[1], and not lower level commands such as git-diff-files[1]',
  },
  {
    name: "diff.srcPrefix",
    description: "If set, git diff uses this source prefix",
  },
  {
    name: "diff.statGraphWidth",
    description:
      "Limit the width of the graph part in --stat output. If set, applies to all commands generating --stat output except format-patch",
  },
  {
    name: "diff.statNameWidth",
    description: "Limit the width of the filename part in --stat output",
  },
  {
    name: "diff.submodule",
    description:
      'Specify the format in which differences in submodules are shown. The "short" format just shows the names of the commits at the beginning and end of the range. The "log" format lists the commits in the range like git-submodule[1] `summary` does. The "diff" format shows an inline diff of the changed contents of the submodule. Defaults to "short"',
  },
  {
    name: "diff.suppressBlankEmpty",
    description:
      "A boolean to inhibit the standard behavior of printing a space before each empty output line. Defaults to false",
  },
  {
    name: "diff.tool",
    description:
      "Controls which diff tool is used by git-difftool[1]. This variable overrides the value configured in `merge.tool`. The list below shows the valid built-in values. Any other value is treated as a custom diff tool and requires that a corresponding difftool.<tool>.cmd variable is defined",
  },
  {
    name: "diff.trustExitCode",
    description:
      "If this boolean value is set to true then the diff.external command is expected to return exit code 0 if it considers the input files to be equal or 1 if it considers them to be different, like diff(1)",
  },
  {
    name: "diff.wordRegex",
    description:
      'A POSIX Extended Regular Expression used to determine what is a "word" when performing word-by-word difference calculations. Character sequences that match the regular expression are "words", all other characters are *ignorable* whitespace',
  },
  {
    name: "diff.wsErrorHighlight",
    description:
      "Highlight whitespace errors in the `context`, `old` or `new` lines of the diff. Multiple values are separated by comma, `none` resets previous values, `default` reset the list to `new` and `all` is a shorthand for `old,new,context`. The whitespace errors are colored with `color.diff.whitespace`. The command line option `--ws-error-highlight=<kind>` overrides this setting",
  },
  {
    name: "difftool.<tool>.cmd",
    insertValue: "difftool.{cursor}.cmd",
    description:
      "Specify the command to invoke the specified diff tool. The specified command is evaluated in shell with the following variables available: 'LOCAL' is set to the name of the temporary file containing the contents of the diff pre-image and 'REMOTE' is set to the name of the temporary file containing the contents of the diff post-image",
  },
  {
    name: "difftool.<tool>.path",
    insertValue: "difftool.{cursor}.path",
    description:
      "Override the path for the given tool. This is useful in case your tool is not in the PATH",
  },
  {
    name: "difftool.guiDefault",
    description:
      "Set true to use the diff.guitool by default (equivalent to specifying the --gui argument), or auto to select diff.guitool or diff.tool depending on the presence of a DISPLAY environment variable value",
  },
  {
    name: "difftool.prompt",
    description: "Prompt before each invocation of the diff tool",
  },
  {
    name: "difftool.trustExitCode",
    description:
      "Exit difftool if the invoked diff tool returns a non-zero exit status",
  },
  {
    name: "extensions.objectFormat",
    description:
      "Specify the hash algorithm to use. The acceptable values are `sha1` and `sha256`. If not specified, `sha1` is assumed. It is an error to specify this key unless `core.repositoryFormatVersion` is 1",
  },
  {
    name: "extensions.worktreeConfig",
    description:
      "If enabled, then worktrees will load config settings from the `$GIT_DIR/config.worktree` file in addition to the `$GIT_COMMON_DIR/config` file. Note that `$GIT_COMMON_DIR` and `$GIT_DIR` are the same for the main working tree, while other working trees have `$GIT_DIR` equal to `$GIT_COMMON_DIR/worktrees/<id>/`. The settings in the `config.worktree` file will override settings from any other config files",
  },
  {
    name: "fastimport.unpackLimit",
    description:
      "If the number of objects imported by git-fast-import[1] is below this limit, then the objects will be unpacked into loose object files. However if the number of imported objects equals or exceeds this limit then the pack will be stored as a pack. Storing the pack from a fast-import can make the import operation complete faster, especially on slow filesystems. If not set, the value of `transfer.unpackLimit` is used instead",
  },
  {
    name: "feature.*",
    insertValue: "feature.{cursor}",
    description:
      "The config settings that start with `feature.` modify the defaults of a group of other config settings. These groups are created by the Git developer community as recommended defaults and are subject to change. In particular, new config options may be added with different defaults",
  },
  {
    name: "feature.experimental",
    description:
      "Enable config options that are new to Git, and are being considered for future defaults. Config settings included here may be added or removed with each release, including minor version updates. These settings may have unintended interactions since they are so new. Please enable this setting if you are interested in providing feedback on experimental features. The new default values are:",
  },
  {
    name: "feature.manyFiles",
    description:
      "Enable config options that optimize for repos with many files in the working directory. With many files, commands such as `git status` and `git checkout` may be slow and these new defaults improve performance:",
  },
  {
    name: "fetch.all",
    description: "If true, fetch will attempt to update all available remotes",
  },
  {
    name: "fetch.bundleCreationToken",
    description:
      'When using fetch.bundleURI to fetch incrementally from a bundle list that uses the "creationToken" heuristic, this config value stores the maximum creationToken value of the downloaded bundles',
  },
  {
    name: "fetch.bundleURI",
    description:
      "This value stores a URI for downloading Git object data from a bundle URI before performing an incremental fetch from the origin Git server",
  },
  {
    name: "fetch.followRemoteHEAD",
    description:
      "When fetching using a default refspec, this setting determines how to handle differences between a fetched remote's HEAD and the local remotes/<name>/HEAD symbolic-ref",
  },
  {
    name: "fetch.fsck.<msg-id>",
    insertValue: "fetch.fsck.{cursor}",
    description:
      "Acts like `fsck.<msg-id>`, but is used by git-fetch-pack[1] instead of git-fsck[1]. See the `fsck.<msg-id>` documentation for details",
  },
  {
    name: "fetch.fsck.skipList",
    description:
      "Acts like `fsck.skipList`, but is used by git-fetch-pack[1] instead of git-fsck[1]. See the `fsck.skipList` documentation for details",
  },
  {
    name: "fetch.fsckObjects",
    description:
      "If it is set to true, git-fetch-pack will check all fetched objects. See `transfer.fsckObjects` for what's checked. Defaults to false. If not set, the value of `transfer.fsckObjects` is used instead",
  },
  {
    name: "fetch.negotiationAlgorithm",
    description:
      'Control how information about the commits in the local repository is sent when negotiating the contents of the packfile to be sent by the server. Set to "consecutive" to use an algorithm that walks over consecutive commits checking each one. Set to "skipping" to use an algorithm that skips commits in an effort to converge faster, but may result in a larger-than-necessary packfile; or set to "noop" to not send any information at all, which will almost certainly result in a larger-than-necessary packfile, but will skip the negotiation step. Set to "default" to override settings made previously and use the default behaviour. The default is normally "consecutive", but if `feature.experimental` is true, then the default is "skipping". Unknown values will cause \'git fetch\' to error out',
  },
  {
    name: "fetch.output",
    description:
      "Control how ref update status is printed. Valid values are `full` and `compact`. Default value is `full`. See section OUTPUT in git-fetch[1] for detail",
  },
  {
    name: "fetch.parallel",
    description:
      "Specifies the maximal number of fetch operations to be run in parallel at a time (submodules, or remotes when the `--multiple` option of git-fetch[1] is in effect)",
  },
  {
    name: "fetch.prune",
    description:
      "If true, fetch will automatically behave as if the `--prune` option was given on the command line. See also `remote.<name>.prune` and the PRUNING section of git-fetch[1]",
  },
  {
    name: "fetch.pruneTags",
    description:
      "If true, fetch will automatically behave as if the `refs/tags/*:refs/tags/*` refspec was provided when pruning, if not set already. This allows for setting both this option and `fetch.prune` to maintain a 1=1 mapping to upstream refs. See also `remote.<name>.pruneTags` and the PRUNING section of git-fetch[1]",
  },
  {
    name: "fetch.recurseSubmodules",
    description:
      "This option controls whether `git fetch` (and the underlying fetch in `git pull`) will recursively fetch into populated submodules. This option can be set either to a boolean value or to 'on-demand'. Setting it to a boolean changes the behavior of fetch and pull to recurse unconditionally into submodules when set to true or to not recurse at all when set to false. When set to 'on-demand', fetch and pull will only recurse into a populated submodule when its superproject retrieves a commit that updates the submodule's reference. Defaults to 'on-demand', or to the value of 'submodule.recurse' if set",
  },
  {
    name: "fetch.showForcedUpdates",
    description:
      "Set to false to enable `--no-show-forced-updates` in git-fetch[1] and git-pull[1] commands. Defaults to true",
  },
  {
    name: "fetch.unpackLimit",
    description:
      "If the number of objects fetched over the Git native transfer is below this limit, then the objects will be unpacked into loose object files. However if the number of received objects equals or exceeds this limit then the received pack will be stored as a pack, after adding any missing delta bases. Storing the pack from a push can make the push operation complete faster, especially on slow filesystems. If not set, the value of `transfer.unpackLimit` is used instead",
  },
  {
    name: "fetch.writeCommitGraph",
    description:
      "Set to true to write a commit-graph after every `git fetch` command that downloads a pack-file from a remote. Using the `--split` option, most executions will create a very small commit-graph file on top of the existing commit-graph file(s). Occasionally, these files will merge and the write may take longer. Having an updated commit-graph file helps performance of many Git commands, including `git merge-base`, `git push -f`, and `git log --graph`. Defaults to false",
  },
  {
    name: "filter.<driver>.clean",
    insertValue: "filter.{cursor}.clean",
    description:
      "The command which is used to convert the content of a worktree file to a blob upon checkin. See gitattributes[5] for details",
  },
  {
    name: "filter.<driver>.smudge",
    insertValue: "filter.{cursor}.smudge",
    description:
      "The command which is used to convert the content of a blob object to a worktree file upon checkout. See gitattributes[5] for details",
  },
  {
    name: "format.attach",
    description:
      "Enable multipart/mixed attachments as the default for 'format-patch'. The value can also be a double quoted string which will enable attachments as the default and set the value as the boundary. See the --attach option in git-format-patch[1]",
  },
  {
    name: "format.cc",
    description:
      "Additional recipients to include in a patch to be submitted by mail. See the --to and --cc options in git-format-patch[1]",
  },
  {
    name: "format.commitListFormat",
    description:
      "When the --commit-list-format option is not given, format-patch uses the value of this variable to decide how to format the entry of each commit",
  },
  {
    name: "format.coverFromDescription",
    description:
      "The default mode for format-patch to determine which parts of the cover letter will be populated using the branch's description. See the `--cover-from-description` option in git-format-patch[1]",
  },
  {
    name: "format.coverLetter",
    description:
      'A boolean that controls whether to generate a cover-letter when format-patch is invoked, but in addition can be set to "auto", to generate a cover-letter only when there\'s more than one patch. Default is false',
  },
  {
    name: "format.encodeEmailHeaders",
    description:
      'Encode email headers that have non-ASCII characters with "Q-encoding" (described in RFC 2047) for email transmission. Defaults to true',
  },
  {
    name: "format.filenameMaxLength",
    description:
      "The maximum length of the output filenames generated by the `format-patch` command; defaults to 64. Can be overridden by the `--filename-max-length=<n>` command line option",
  },
  {
    name: "format.forceInBodyFrom",
    description:
      "Provides the default value for the --[no-]force-in-body-from option to format-patch",
  },
  {
    name: "format.from",
    description:
      'Provides the default value for the `--from` option to format-patch. Accepts a boolean value, or a name and email address. If false, format-patch defaults to `--no-from`, using commit authors directly in the "From:" field of patch mails. If true, format-patch defaults to `--from`, using your committer identity in the "From:" field of patch mails and including a "From:" field in the body of the patch mail if different. If set to a non-boolean value, format-patch uses that value instead of your committer identity. Defaults to false',
  },
  {
    name: "format.headers",
    description:
      "Additional email headers to include in a patch to be submitted by mail. See git-format-patch[1]",
  },
  {
    name: "format.mboxrd",
    description:
      'A boolean value which enables the robust "mboxrd" format when --stdout is in use to escape "^>+From " lines',
  },
  {
    name: "format.noprefix",
    description:
      "If set, do not show any source or destination prefix in patches",
  },
  {
    name: "format.notes",
    description:
      "Provides the default value for the `--notes` option to format-patch. Accepts a boolean value, or a ref which specifies where to get notes. If false, format-patch defaults to `--no-notes`. If true, format-patch defaults to `--notes`. If set to a non-boolean value, format-patch defaults to `--notes=<ref>`, where `ref` is the non-boolean value. Defaults to false",
  },
  {
    name: "format.numbered",
    description:
      'A boolean which can enable or disable sequence numbers in patch subjects. It defaults to "auto" which enables it only if there is more than one patch. It can be enabled or disabled for all messages by setting it to "true" or "false". See --numbered option in git-format-patch[1]',
  },
  {
    name: "format.outputDirectory",
    description:
      "Set a custom directory to store the resulting files instead of the current working directory. All directory components will be created",
  },
  {
    name: "format.pretty",
    description:
      "The default pretty format for log/show/whatchanged command, See git-log[1], git-show[1], git-whatchanged[1]",
  },
  {
    name: "format.signature",
    description:
      'The default for format-patch is to output a signature containing the Git version number. Use this variable to change that default. Set this variable to the empty string ("") to suppress signature generation',
  },
  {
    name: "format.signatureFile",
    description:
      "Works just like format.signature except the contents of the file specified by this variable will be used as the signature",
  },
  {
    name: "format.signOff",
    description:
      "A boolean value which lets you enable the `-s/--signoff` option of format-patch by default. *Note:* Adding the `Signed-off-by` trailer to a patch should be a conscious act and means that you certify you have the rights to submit this work under the same open source license. Please see the 'SubmittingPatches' document for further discussion",
  },
  {
    name: "format.subjectPrefix",
    description:
      "The default for format-patch is to output files with the '[PATCH]' subject prefix. Use this variable to change that prefix",
  },
  {
    name: "format.suffix",
    description:
      "The default for format-patch is to output files with the suffix `.patch`. Use this variable to change that suffix (make sure to include the dot if you want it)",
  },
  {
    name: "format.thread",
    description:
      "The default threading style for 'git format-patch'. Can be a boolean value, or `shallow` or `deep`. `shallow` threading makes every mail a reply to the head of the series, where the head is chosen from the cover letter, the `--in-reply-to`, and the first patch mail, in this order. `deep` threading makes every mail a reply to the previous one. A true boolean value is the same as `shallow`, and a false value disables threading",
  },
  {
    name: "format.to",
    description:
      "Additional recipients to include in a patch to be submitted by mail",
  },
  {
    name: "format.useAutoBase",
    description:
      'A boolean value which lets you enable the `--base=auto` option of format-patch by default. Can also be set to "whenAble" to allow enabling `--base=auto` if a suitable base is available, but to skip adding base info otherwise without the format dying',
  },
  {
    name: "fsck.<msg-id>",
    insertValue: "fsck.{cursor}",
    description:
      "During fsck git may find issues with legacy data which wouldn't be generated by current versions of git, and which wouldn't be sent over the wire if `transfer.fsckObjects` was set. This feature is intended to support working with legacy repositories containing such data",
  },
  {
    name: "fsck.skipList",
    description:
      "The path to a list of object names (i.e. one unabbreviated SHA-1 per line) that are known to be broken in a non-fatal way and should be ignored. On versions of Git 2.20 and later comments ('#'), empty lines, and any leading and trailing whitespace is ignored. Everything but a SHA-1 per line will error out on older versions",
  },
  {
    name: "fsmonitor.allowRemote",
    description:
      "By default, the fsmonitor daemon refuses to work with network-mounted repositories",
  },
  {
    name: "fsmonitor.socketDir",
    description:
      "This Mac OS and Linux-specific option, if set, specifies the directory in which to create the Unix domain socket used for communication between the fsmonitor daemon and various Git commands",
  },
  {
    name: "gc.<pattern>.reflogExpire",
    insertValue: "gc.{cursor}.reflogExpire",
    description:
      '\'git reflog expire\' removes reflog entries older than this time; defaults to 90 days. The value "now" expires all entries immediately, and "never" suppresses expiration altogether. With "<pattern>" (e.g. "refs/stash") in the middle the setting applies only to the refs that match the <pattern>',
  },
  {
    name: "gc.<pattern>.reflogExpireUnreachable",
    insertValue: "gc.{cursor}.reflogExpireUnreachable",
    description:
      '\'git reflog expire\' removes reflog entries older than this time and are not reachable from the current tip; defaults to 30 days. The value "now" expires all entries immediately, and "never" suppresses expiration altogether. With "<pattern>" (e.g. "refs/stash") in the middle, the setting applies only to the refs that match the <pattern>',
  },
  {
    name: "gc.aggressiveDepth",
    description:
      "The depth parameter used in the delta compression algorithm used by 'git gc --aggressive'. This defaults to 50, which is the default for the `--depth` option when `--aggressive` isn't in use",
  },
  {
    name: "gc.aggressiveWindow",
    description:
      "The window size parameter used in the delta compression algorithm used by 'git gc --aggressive'. This defaults to 250, which is a much more aggressive window size than the default `--window` of 10",
  },
  {
    name: "gc.auto",
    description:
      "When there are approximately more than this many loose objects in the repository, `git gc --auto` will pack them. Some Porcelain commands use this command to perform a light-weight garbage collection from time to time. The default value is 6700",
  },
  {
    name: "gc.autoDetach",
    description:
      "Make `git gc --auto` return immediately and run in background if the system supports it. Default is true",
  },
  {
    name: "gc.autoPackLimit",
    description:
      "When there are more than this many packs that are not marked with `*.keep` file in the repository, `git gc --auto` consolidates them into one larger pack. The default value is 50. Setting this to 0 disables it. Setting `gc.auto` to 0 will also disable this",
  },
  {
    name: "gc.bigPackThreshold",
    description:
      "If non-zero, all packs larger than this limit are kept when `git gc` is run. This is very similar to `--keep-largest-pack` except that all packs that meet the threshold are kept, not just the largest pack. Defaults to zero. Common unit suffixes of 'k', 'm', or 'g' are supported",
  },
  {
    name: "gc.cruftPacks",
    description:
      "Store unreachable objects in a cruft pack (see git-repack[1]) instead of as loose objects. The default is `false`",
  },
  {
    name: "gc.logExpiry",
    description:
      "If the file gc.log exists, then `git gc --auto` will print its content and exit with status zero instead of running unless that file is more than 'gc.logExpiry' old. Default is \"1.day\". See `gc.pruneExpire` for more ways to specify its value",
  },
  {
    name: "gc.maxCruftSize",
    description: "Limit the size of new cruft packs when repacking",
  },
  {
    name: "gc.packRefs",
    description:
      "Running `git pack-refs` in a repository renders it unclonable by Git versions prior to 1.5.1.2 over dumb transports such as HTTP. This variable determines whether 'git gc' runs `git pack-refs`. This can be set to `notbare` to enable it within all non-bare repos or it can be set to a boolean value. The default is `true`",
  },
  {
    name: "gc.pruneExpire",
    description:
      "When 'git gc' is run, it will call 'prune --expire 2.weeks.ago' (and 'repack --cruft --cruft-expiration 2.weeks.ago' if using cruft packs via `gc.cruftPacks` or `--cruft`). Override the grace period with this config variable. The value \"now\" may be used to disable this grace period and always prune unreachable objects immediately, or \"never\" may be used to suppress pruning. This feature helps prevent corruption when 'git gc' runs concurrently with another process writing to the repository; see the \"NOTES\" section of git-gc[1]",
  },
  {
    name: "gc.recentObjectsHook",
    description:
      "When considering whether or not to remove an object (either when generating a cruft pack or storing unreachable objects as loose), use the shell to execute the specified command(s)",
  },
  {
    name: "gc.reflogExpire",
    description:
      "'git reflog expire' removes reflog entries older than this time; defaults to 90 days",
  },
  {
    name: "gc.reflogExpireUnreachable",
    description:
      "'git reflog expire' removes reflog entries older than this time and are not reachable from the current tip; defaults to 30 days",
  },
  {
    name: "gc.repackFilter",
    description:
      "When repacking, use the specified filter to move certain objects into a separate packfile",
  },
  {
    name: "gc.repackFilterTo",
    description:
      "When repacking and using a filter, see gc.repackFilter, the specified location will be used to create the packfile containing the filtered out objects",
  },
  {
    name: "gc.rerereResolved",
    description:
      "Records of conflicted merge you resolved earlier are kept for this many days when 'git rerere gc' is run. You can also use more human-readable \"1.month.ago\", etc. The default is 60 days. See git-rerere[1]",
  },
  {
    name: "gc.rerereUnresolved",
    description:
      "Records of conflicted merge you have not resolved are kept for this many days when 'git rerere gc' is run. You can also use more human-readable \"1.month.ago\", etc. The default is 15 days. See git-rerere[1]",
  },
  {
    name: "gc.worktreePruneExpire",
    description:
      "When 'git gc' is run, it calls 'git worktree prune --expire 3.months.ago'. This config variable can be used to set a different grace period. The value \"now\" may be used to disable the grace period and prune `$GIT_DIR/worktrees` immediately, or \"never\" may be used to suppress pruning",
  },
  {
    name: "gc.writeCommitGraph",
    description:
      "If true, then gc will rewrite the commit-graph file when git-gc[1] is run. When using `git gc --auto` the commit-graph will be updated if housekeeping is required. Default is true. See git-commit-graph[1] for details",
  },
  {
    name: "gitcvs.allBinary",
    description:
      "This is used if `gitcvs.usecrlfattr` does not resolve the correct '-kb' mode to use. If true, all unresolved files are sent to the client in mode '-kb'. This causes the client to treat them as binary files, which suppresses any newline munging it otherwise might do. Alternatively, if it is set to \"guess\", then the contents of the file are examined to decide if it is binary, similar to `core.autocrlf`",
  },
  {
    name: "gitcvs.commitMsgAnnotation",
    description:
      'Append this string to each commit message. Set to empty string to disable this feature. Defaults to "via git-CVS emulator"',
  },
  {
    name: "gitcvs.dbDriver",
    description:
      "Used Perl DBI driver. You can specify any available driver for this here, but it might not work. git-cvsserver is tested with 'DBD::SQLite', reported to work with 'DBD::Pg', and reported *not* to work with 'DBD::mysql'. Experimental feature. May not contain double colons (`:`). Default: 'SQLite'. See git-cvsserver[1]",
  },
  {
    name: "gitcvs.dbName",
    description:
      "Database used by git-cvsserver to cache revision information derived from the Git repository. The exact meaning depends on the used database driver, for SQLite (which is the default driver) this is a filename. Supports variable substitution (see git-cvsserver[1] for details). May not contain semicolons (`;`). Default: '%Ggitcvs.%m.sqlite'",
  },
  { name: "gitcvs.dbPass", description: "Database user and password" },
  {
    name: "gitcvs.dbTableNamePrefix",
    description:
      "Database table name prefix. Prepended to the names of any database tables used, allowing a single database to be used for several repositories. Supports variable substitution (see git-cvsserver[1] for details). Any non-alphabetic characters will be replaced with underscores",
  },
  {
    name: "gitcvs.dbUser",
    description:
      "Database user and password. Only useful if setting `gitcvs.dbDriver`, since SQLite has no concept of database users and/or passwords. 'gitcvs.dbUser' supports variable substitution (see git-cvsserver[1] for details)",
  },
  {
    name: "gitcvs.enabled",
    description:
      "Whether the CVS server interface is enabled for this repository. See git-cvsserver[1]",
  },
  {
    name: "gitcvs.logFile",
    description:
      "Path to a log file where the CVS server interface well... logs various stuff. See git-cvsserver[1]",
  },
  {
    name: "gitcvs.usecrlfattr",
    description:
      "If true, the server will look up the end-of-line conversion attributes for files to determine the `-k` modes to use. If the attributes force Git to treat a file as text, the `-k` mode will be left blank so CVS clients will treat it as text. If they suppress text conversion, the file will be set with '-kb' mode, which suppresses any newline munging the client might otherwise do. If the attributes do not allow the file type to be determined, then `gitcvs.allBinary` is used. See gitattributes[5]",
  },
  { name: "gitweb.avatar", description: "See gitweb.conf(5) for description" },
  { name: "gitweb.blame", description: "See gitweb.conf(5) for description" },
  { name: "gitweb.category", description: "See gitweb(1) for description" },
  { name: "gitweb.description", description: "See gitweb(1) for description" },
  { name: "gitweb.grep", description: "See gitweb.conf(5) for description" },
  {
    name: "gitweb.highlight",
    description: "See gitweb.conf(5) for description",
  },
  { name: "gitweb.owner", description: "See gitweb(1) for description" },
  { name: "gitweb.patches", description: "See gitweb.conf(5) for description" },
  { name: "gitweb.pickaxe", description: "See gitweb.conf(5) for description" },
  {
    name: "gitweb.remote_heads",
    description: "See gitweb.conf(5) for description",
  },
  {
    name: "gitweb.showSizes",
    description: "See gitweb.conf(5) for description",
  },
  {
    name: "gitweb.snapshot",
    description: "See gitweb.conf[5] for description",
  },
  {
    name: "gitweb.url",
    description: "See gitweb[1] for description",
  },
  {
    name: "gpg.<format>.program",
    insertValue: "gpg.{cursor}.program",
    description:
      'Use this to customize the program used for the signing format you chose. (see `gpg.program` and `gpg.format`) `gpg.program` can still be used as a legacy synonym for `gpg.openpgp.program`. The default value for `gpg.x509.program` is "gpgsm" and `gpg.ssh.program` is "ssh-keygen"',
  },
  {
    name: "gpg.format",
    description:
      'Specifies which key format to use when signing with `--gpg-sign`. Default is "openpgp". Other possible values are "x509", "ssh"',
  },
  {
    name: "gpg.minTrustLevel",
    description:
      "Specifies a minimum trust level for signature verification. If this option is unset, then signature verification for merge operations require a key with at least `marginal` trust. Other operations that perform signature verification require a key with at least `undefined` trust. Setting this option overrides the required trust-level for all operations. Supported values, in increasing order of significance:",
  },
  {
    name: "gpg.program",
    description:
      'Use this custom program instead of "`gpg`" found on `$PATH` when making or verifying a PGP signature. The program must support the same command-line interface as GPG, namely, to verify a detached signature, "`gpg --verify $signature - <$file`" is run, and the program is expected to signal a good signature by exiting with code 0, and to generate an ASCII-armored detached signature, the standard input of "`gpg -bsau $key`" is fed with the contents to be signed, and the program is expected to send the result to its standard output',
  },
  {
    name: "gpg.ssh.allowedSignersFile",
    description:
      'A file containing ssh public keys which you are willing to trust. The file consists of one or more lines of principals followed by an ssh public key. e.g.: `user1@example.com,user2@example.com ssh-rsa AAAAX1...` See ssh-keygen(1) "ALLOWED SIGNERS" for details. The principal is only used to identify the key and is available when verifying a signature',
  },
  {
    name: "gpg.ssh.defaultKeyCommand",
    description:
      "This command that will be run when user.signingkey is not set and a ssh signature is requested. On successful exit a valid ssh public key prefixed with `key::` is expected in the first line of its output. This allows for a script doing a dynamic lookup of the correct public key when it is impractical to statically configure `user.signingKey`. For example when keys or SSH Certificates are rotated frequently or selection of the right key depends on external factors unknown to git",
  },
  {
    name: "gpg.ssh.revocationFile",
    description:
      'Either a SSH KRL or a list of revoked public keys (without the principal prefix). See ssh-keygen(1) for details. If a public key is found in this file then it will always be treated as having trust level "never" and signatures will show as invalid',
  },
  {
    name: "grep.column",
    description: "If set to true, enable the `--column` option by default",
  },
  {
    name: "grep.extendedRegexp",
    description:
      "If set to true, enable `--extended-regexp` option by default. This option is ignored when the `grep.patternType` option is set to a value other than 'default'",
  },
  {
    name: "grep.fallbackToNoIndex",
    description:
      "If set to true, fall back to git grep --no-index if git grep is executed outside of a git repository. Defaults to false",
  },
  {
    name: "grep.fullName",
    description: "If set to true, enable --full-name option by default",
  },
  {
    name: "grep.lineNumber",
    description: "If set to true, enable `-n` option by default",
  },
  {
    name: "grep.patternType",
    description:
      "Set the default matching behavior. Using a value of 'basic', 'extended', 'fixed', or 'perl' will enable the `--basic-regexp`, `--extended-regexp`, `--fixed-strings`, or `--perl-regexp` option accordingly, while the value 'default' will use the `grep.extendedRegexp` option to choose between 'basic' and 'extended'",
  },
  {
    name: "grep.threads",
    description:
      "Number of grep worker threads to use. See `grep.threads` in git-grep[1] for more information",
  },
  {
    name: "gui.blamehistoryctx",
    description:
      "Specifies the radius of history context in days to show in gitk[1] for the selected commit, when the `Show History Context` menu item is invoked from 'git gui blame'. If this variable is set to zero, the whole history is shown",
  },
  {
    name: "gui.commitMsgWidth",
    description:
      'Defines how wide the commit message window is in the git-gui[1]. "75" is the default',
  },
  {
    name: "gui.copyBlameThreshold",
    description:
      "Specifies the threshold to use in 'git gui blame' original location detection, measured in alphanumeric characters. See the git-blame[1] manual for more information on copy detection",
  },
  {
    name: "gui.diffContext",
    description:
      'Specifies how many context lines should be used in calls to diff made by the git-gui[1]. The default is "5"',
  },
  {
    name: "gui.displayUntracked",
    description:
      'Determines if git-gui[1] shows untracked files in the file list. The default is "true"',
  },
  {
    name: "gui.encoding",
    description:
      "Specifies the default character encoding to use for displaying of file contents in git-gui[1] and gitk[1]. It can be overridden by setting the 'encoding' attribute for relevant files (see gitattributes[5]). If this option is not set, the tools default to the locale encoding",
  },
  {
    name: "gui.fastCopyBlame",
    description:
      "If true, 'git gui blame' uses `-C` instead of `-C -C` for original location detection. It makes blame significantly faster on huge repositories at the expense of less thorough copy detection",
  },
  {
    name: "gui.GCWarning",
    description:
      "Determines whether git-gui(1) should prompt for garbage collection when git detects a large number of loose objects in the repository",
  },
  {
    name: "gui.matchTrackingBranch",
    description:
      'Determines if new branches created with git-gui[1] should default to tracking remote branches with matching names or not. Default: "false"',
  },
  {
    name: "gui.newBranchTemplate",
    description:
      "Is used as suggested name when creating new branches using the git-gui[1]",
  },
  {
    name: "gui.pruneDuringFetch",
    description:
      '"true" if git-gui[1] should prune remote-tracking branches when performing a fetch. The default value is "false"',
  },
  {
    name: "gui.spellingDictionary",
    description:
      'Specifies the dictionary used for spell checking commit messages in the git-gui[1]. When set to "none" spell checking is turned off',
  },
  {
    name: "gui.trustmtime",
    description:
      "Determines if git-gui[1] should trust the file modification timestamp or not. By default the timestamps are not trusted",
  },
  {
    name: "guitool.<name>.argPrompt",
    insertValue: "guitool.{cursor}.argPrompt",
    description:
      "Request a string argument from the user, and pass it to the tool through the `ARGS` environment variable. Since requesting an argument implies confirmation, the 'confirm' option has no effect if this is enabled. If the option is set to 'true', 'yes', or '1', the dialog uses a built-in generic prompt; otherwise the exact value of the variable is used",
  },
  {
    name: "guitool.<name>.cmd",
    insertValue: "guitool.{cursor}.cmd",
    description:
      "Specifies the shell command line to execute when the corresponding item of the git-gui[1] `Tools` menu is invoked. This option is mandatory for every tool. The command is executed from the root of the working directory, and in the environment it receives the name of the tool as `GIT_GUITOOL`, the name of the currently selected file as 'FILENAME', and the name of the current branch as 'CUR_BRANCH' (if the head is detached, 'CUR_BRANCH' is empty)",
  },
  {
    name: "guitool.<name>.confirm",
    insertValue: "guitool.{cursor}.confirm",
    description: "Show a confirmation dialog before actually running the tool",
  },
  {
    name: "guitool.<name>.needsFile",
    insertValue: "guitool.{cursor}.needsFile",
    description:
      "Run the tool only if a diff is selected in the GUI. It guarantees that 'FILENAME' is not empty",
  },
  {
    name: "guitool.<name>.noConsole",
    insertValue: "guitool.{cursor}.noConsole",
    description:
      "Run the command silently, without creating a window to display its output",
  },
  {
    name: "guitool.<name>.noRescan",
    insertValue: "guitool.{cursor}.noRescan",
    description:
      "Don't rescan the working directory for changes after the tool finishes execution",
  },
  {
    name: "guitool.<name>.prompt",
    insertValue: "guitool.{cursor}.prompt",
    description:
      "Specifies the general prompt string to display at the top of the dialog, before subsections for 'argPrompt' and 'revPrompt'. The default value includes the actual command",
  },
  {
    name: "guitool.<name>.revPrompt",
    insertValue: "guitool.{cursor}.revPrompt",
    description:
      "Request a single valid revision from the user, and set the `REVISION` environment variable. In other aspects this option is similar to 'argPrompt', and can be used together with it",
  },
  {
    name: "guitool.<name>.revUnmerged",
    insertValue: "guitool.{cursor}.revUnmerged",
    description:
      "Show only unmerged branches in the 'revPrompt' subdialog. This is useful for tools similar to merge or rebase, but not for things like checkout or reset",
  },
  {
    name: "guitool.<name>.title",
    insertValue: "guitool.{cursor}.title",
    description:
      "Specifies the title to use for the prompt dialog. The default is the tool name",
  },
  {
    name: "help.autoCorrect",
    description:
      "If git detects typos and can identify exactly one valid command similar to the error, git will try to suggest the correct command or even run the suggestion automatically. Possible config values are: - 0 (default): show the suggested command. - positive number: run the suggested command after specified",
  },
  {
    name: "help.browser",
    description:
      "Specify the browser that will be used to display help in the 'web' format. See git-help[1]",
  },
  {
    name: "help.format",
    description:
      "Override the default help format used by git-help[1]. Values 'man', 'info', 'web' and 'html' are supported. 'man' is the default. 'web' and 'html' are the same",
  },
  {
    name: "help.htmlPath",
    description:
      "Specify the path where the HTML documentation resides. File system paths and URLs are supported. HTML pages will be prefixed with this path when help is displayed in the 'web' format. This defaults to the documentation path of your Git installation",
  },
  {
    name: "hook.<event>.enabled",
    insertValue: "hook.{cursor}.enabled",
    description:
      "Switch to enable or disable all hooks for the <event> hook event",
  },
  {
    name: "hook.<event>.jobs",
    insertValue: "hook.{cursor}.jobs",
    description:
      "Specifies how many hooks can be run simultaneously for the <event> hook event (e.g. hook.post-receive.jobs = 4)",
  },
  {
    name: "hook.<friendly-name>.command",
    insertValue: "hook.{cursor}.command",
    description: "The command to execute for hook.<friendly-name>",
  },
  {
    name: "hook.<friendly-name>.enabled",
    insertValue: "hook.{cursor}.enabled",
    description: "Whether the hook hook.<friendly-name> is enabled",
  },
  {
    name: "hook.<friendly-name>.event",
    insertValue: "hook.{cursor}.event",
    description: "The hook events that trigger hook.<friendly-name>",
  },
  {
    name: "hook.<friendly-name>.parallel",
    insertValue: "hook.{cursor}.parallel",
    description:
      "Whether the hook hook.<friendly-name> may run in parallel with other hooks for the same event",
  },
  {
    name: "hook.jobs",
    description:
      "Specifies how many hooks can be run simultaneously during parallelized hook execution",
  },
  {
    name: "http.cookieFile",
    description:
      "The pathname of a file containing previously stored cookie lines, which should be used in the Git http session, if they match the server. The file format of the file to read cookies from should be plain HTTP headers or the Netscape/Mozilla cookie file format (see `curl(1)`). NOTE that the file specified with http.cookieFile is used only as input unless http.saveCookies is set",
  },
  {
    name: "http.curloptResolve",
    description:
      "Hostname resolution information that will be used first by libcurl when sending HTTP requests. This information should be in one of the following formats:",
  },
  {
    name: "http.delegation",
    description:
      "Control GSSAPI credential delegation. The delegation is disabled by default in libcurl since version 7.21.7. Set parameter to tell the server what it is allowed to delegate when it comes to user credentials. Used with GSS/kerberos. Possible values are:",
  },
  {
    name: "http.emptyAuth",
    description:
      "Attempt authentication without seeking a username or password. This can be used to attempt GSS-Negotiate authentication without specifying a username in the URL, as libcurl normally requires a username for authentication",
  },
  {
    name: "http.extraHeader",
    description:
      "Pass an additional HTTP header when communicating with a server. If more than one such entry exists, all of them are added as extra headers. To allow overriding the settings inherited from the system config, an empty value will reset the extra headers to the empty list",
  },
  {
    name: "http.followRedirects",
    description:
      "Whether git should follow HTTP redirects. If set to `true`, git will transparently follow any redirect issued by a server it encounters. If set to `false`, git will treat all redirects as errors. If set to `initial`, git will follow redirects only for the initial request to a remote, but not for subsequent follow-up HTTP requests. Since git uses the redirected URL as the base for the follow-up requests, this is generally sufficient. The default is `initial`",
  },
  {
    name: "http.lowSpeedLimit",
    description:
      "If the HTTP transfer speed is less than 'http.lowSpeedLimit' for longer than 'http.lowSpeedTime' seconds, the transfer is aborted. Can be overridden by the `GIT_HTTP_LOW_SPEED_LIMIT` and `GIT_HTTP_LOW_SPEED_TIME` environment variables",
  },
  {
    name: "http.maxRequests",
    description:
      "How many HTTP requests to launch in parallel. Can be overridden by the `GIT_HTTP_MAX_REQUESTS` environment variable. Default is 5",
  },
  {
    name: "http.minSessions",
    description:
      "The number of curl sessions (counted across slots) to be kept across requests. They will not be ended with curl_easy_cleanup() until http_cleanup() is invoked. If USE_CURL_MULTI is not defined, this value will be capped at 1. Defaults to 1",
  },
  {
    name: "http.noEPSV",
    description:
      'A boolean which disables using of EPSV ftp command by curl. This can helpful with some "poor" ftp servers which don\'t support EPSV mode. Can be overridden by the `GIT_CURL_FTP_NO_EPSV` environment variable. Default is false (curl will use EPSV)',
  },
  {
    name: "http.pinnedPubkey",
    description:
      "Public key of the https service. It may either be the filename of a PEM or DER encoded public key file or a string starting with 'sha256//' followed by the base64 encoded sha256 hash of the public key. See also libcurl 'CURLOPT_PINNEDPUBLICKEY'. git will exit with an error if this option is set but not supported by cURL",
  },
  {
    name: "http.postBuffer",
    description:
      "Maximum size in bytes of the buffer used by smart HTTP transports when POSTing data to the remote system. For requests larger than this buffer size, HTTP/1.1 and Transfer-Encoding: chunked is used to avoid creating a massive pack file locally. Default is 1 MiB, which is sufficient for most requests",
  },
  {
    name: "http.proxy",
    description:
      "Override the HTTP proxy, normally configured using the 'http_proxy', 'https_proxy', and 'all_proxy' environment variables (see `curl(1)`). In addition to the syntax understood by curl, it is possible to specify a proxy string with a user name but no password, in which case git will attempt to acquire one in the same way it does for other credentials. See gitcredentials[7] for more information. The syntax thus is '[protocol://][user[:password]@]proxyhost[:port]'. This can be overridden on a per-remote basis; see remote.<name>.proxy",
  },
  {
    name: "http.proxyAuthMethod",
    description:
      "Set the method with which to authenticate against the HTTP proxy. This only takes effect if the configured proxy string contains a user name part (i.e. is of the form 'user@host' or 'user@host:port'). This can be overridden on a per-remote basis; see `remote.<name>.proxyAuthMethod`. Both can be overridden by the `GIT_HTTP_PROXY_AUTHMETHOD` environment variable. Possible values are:",
  },
  {
    name: "http.proxySSLCAInfo",
    description:
      "Pathname to the file containing the certificate bundle that should be used to verify the proxy with when using an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_CAINFO` environment variable",
  },
  {
    name: "http.proxySSLCert",
    description:
      "The pathname of a file that stores a client certificate to use to authenticate with an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_CERT` environment variable",
  },
  {
    name: "http.proxySSLCertPasswordProtected",
    description:
      "Enable Git's password prompt for the proxy SSL certificate. Otherwise OpenSSL will prompt the user, possibly many times, if the certificate or private key is encrypted. Can be overridden by the `GIT_PROXY_SSL_CERT_PASSWORD_PROTECTED` environment variable",
  },
  {
    name: "http.proxySSLKey",
    description:
      "The pathname of a file that stores a private key to use to authenticate with an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_KEY` environment variable",
  },
  {
    name: "http.saveCookies",
    description:
      "If set, store cookies received during requests to the file specified by http.cookieFile. Has no effect if http.cookieFile is unset",
  },
  {
    name: "http.schannelCheckRevoke",
    description:
      'Used to enforce or disable certificate revocation checks in cURL when http.sslBackend is set to "schannel". Defaults to `true` if unset. Only necessary to disable this if Git consistently errors and the message is about checking the revocation status of a certificate. This option is ignored if cURL lacks support for setting the relevant SSL option at runtime',
  },
  {
    name: "http.schannelUseSSLCAInfo",
    description:
      "As of cURL v7.60.0, the Secure Channel backend can use the certificate bundle provided via `http.sslCAInfo`, but that would override the Windows Certificate Store. Since this is not desirable by default, Git will tell cURL not to use that bundle by default when the `schannel` backend was configured via `http.sslBackend`, unless `http.schannelUseSSLCAInfo` overrides this behavior",
  },
  {
    name: "http.sslBackend",
    description:
      'Name of the SSL backend to use (e.g. "openssl" or "schannel"). This option is ignored if cURL lacks support for choosing the SSL backend at runtime',
  },
  {
    name: "http.sslCAInfo",
    description:
      "File containing the certificates to verify the peer with when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CAINFO` environment variable",
  },
  {
    name: "http.sslCAPath",
    description:
      "Path containing files with the CA certificates to verify the peer with when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CAPATH` environment variable",
  },
  {
    name: "http.sslCert",
    description:
      "File containing the SSL certificate when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CERT` environment variable",
  },
  {
    name: "http.sslCertPasswordProtected",
    description:
      "Enable Git's password prompt for the SSL certificate. Otherwise OpenSSL will prompt the user, possibly many times, if the certificate or private key is encrypted. Can be overridden by the `GIT_SSL_CERT_PASSWORD_PROTECTED` environment variable",
  },
  {
    name: "http.sslKey",
    description:
      "File containing the SSL private key when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_KEY` environment variable",
  },
  {
    name: "http.sslTry",
    description:
      "Attempt to use AUTH SSL/TLS and encrypted data transfers when connecting via regular FTP protocol. This might be needed if the FTP server requires it for security reasons or you wish to connect securely whenever remote FTP server supports it. Default is false since it might trigger certificate verification errors on misconfigured servers",
  },
  {
    name: "http.sslVerify",
    description:
      "Whether to verify the SSL certificate when fetching or pushing over HTTPS. Defaults to true. Can be overridden by the `GIT_SSL_NO_VERIFY` environment variable",
  },
  {
    name: "http.sslVersion",
    description:
      "The SSL version to use when negotiating an SSL connection, if you want to force the default. The available and default version depend on whether libcurl was built against NSS or OpenSSL and the particular configuration of the crypto library in use. Internally this sets the 'CURLOPT_SSL_VERSION' option; see the libcurl documentation for more details on the format of this option and for the ssl version supported. Currently the possible values of this option are:",
  },
  {
    name: "http.userAgent",
    description:
      "The HTTP USER_AGENT string presented to an HTTP server. The default value represents the version of the client Git such as git/1.7.1. This option allows you to override this value to a more common value such as Mozilla/4.0. This may be necessary, for instance, if connecting through a firewall that restricts HTTP connections to a set of common USER_AGENT strings (but not including those like git/1.7.1). Can be overridden by the `GIT_HTTP_USER_AGENT` environment variable",
  },
  {
    name: "http.version",
    description:
      "Use the specified HTTP protocol version when communicating with a server. If you want to force the default. The available and default version depend on libcurl. Currently the possible values of this option are:",
  },
  {
    name: "http.<url>.cookieFile",
    insertValue: "http.{cursor}.cookieFile",
    description:
      "The pathname of a file containing previously stored cookie lines, which should be used in the Git http session, if they match the server. The file format of the file to read cookies from should be plain HTTP headers or the Netscape/Mozilla cookie file format (see `curl(1)`). NOTE that the file specified with http.cookieFile is used only as input unless http.saveCookies is set",
  },
  {
    name: "http.<url>.curloptResolve",
    insertValue: "http.{cursor}.curloptResolve",
    description:
      "Hostname resolution information that will be used first by libcurl when sending HTTP requests. This information should be in one of the following formats:",
  },
  {
    name: "http.<url>.delegation",
    insertValue: "http.{cursor}.delegation",
    description:
      "Control GSSAPI credential delegation. The delegation is disabled by default in libcurl since version 7.21.7. Set parameter to tell the server what it is allowed to delegate when it comes to user credentials. Used with GSS/kerberos. Possible values are:",
  },
  {
    name: "http.<url>.emptyAuth",
    insertValue: "http.{cursor}.emptyAuth",
    description:
      "Attempt authentication without seeking a username or password. This can be used to attempt GSS-Negotiate authentication without specifying a username in the URL, as libcurl normally requires a username for authentication",
  },
  {
    name: "http.<url>.extraHeader",
    insertValue: "http.{cursor}.extraHeader",
    description:
      "Pass an additional HTTP header when communicating with a server. If more than one such entry exists, all of them are added as extra headers. To allow overriding the settings inherited from the system config, an empty value will reset the extra headers to the empty list",
  },
  {
    name: "http.<url>.followRedirects",
    insertValue: "http.{cursor}.followRedirects",
    description:
      "Whether git should follow HTTP redirects. If set to `true`, git will transparently follow any redirect issued by a server it encounters. If set to `false`, git will treat all redirects as errors. If set to `initial`, git will follow redirects only for the initial request to a remote, but not for subsequent follow-up HTTP requests. Since git uses the redirected URL as the base for the follow-up requests, this is generally sufficient. The default is `initial`",
  },
  {
    name: "http.<url>.lowSpeedLimit",
    insertValue: "http.{cursor}.lowSpeedLimit",
    description:
      "If the HTTP transfer speed is less than 'http.lowSpeedLimit' for longer than 'http.lowSpeedTime' seconds, the transfer is aborted. Can be overridden by the `GIT_HTTP_LOW_SPEED_LIMIT` and `GIT_HTTP_LOW_SPEED_TIME` environment variables",
  },
  {
    name: "http.<url>.maxRequests",
    insertValue: "http.{cursor}.maxRequests",
    description:
      "How many HTTP requests to launch in parallel. Can be overridden by the `GIT_HTTP_MAX_REQUESTS` environment variable. Default is 5",
  },
  {
    name: "http.<url>.minSessions",
    insertValue: "http.{cursor}.minSessions",
    description:
      "The number of curl sessions (counted across slots) to be kept across requests. They will not be ended with curl_easy_cleanup() until http_cleanup() is invoked. If USE_CURL_MULTI is not defined, this value will be capped at 1. Defaults to 1",
  },
  {
    name: "http.<url>.noEPSV",
    insertValue: "http.{cursor}.noEPSV",
    description:
      'A boolean which disables using of EPSV ftp command by curl. This can helpful with some "poor" ftp servers which don\'t support EPSV mode. Can be overridden by the `GIT_CURL_FTP_NO_EPSV` environment variable. Default is false (curl will use EPSV)',
  },
  {
    name: "http.<url>.pinnedPubkey",
    insertValue: "http.{cursor}.pinnedPubkey",
    description:
      "Public key of the https service. It may either be the filename of a PEM or DER encoded public key file or a string starting with 'sha256//' followed by the base64 encoded sha256 hash of the public key. See also libcurl 'CURLOPT_PINNEDPUBLICKEY'. git will exit with an error if this option is set but not supported by cURL",
  },
  {
    name: "http.<url>.postBuffer",
    insertValue: "http.{cursor}.postBuffer",
    description:
      "Maximum size in bytes of the buffer used by smart HTTP transports when POSTing data to the remote system. For requests larger than this buffer size, HTTP/1.1 and Transfer-Encoding: chunked is used to avoid creating a massive pack file locally. Default is 1 MiB, which is sufficient for most requests",
  },
  {
    name: "http.<url>.proxy",
    insertValue: "http.{cursor}.proxy",
    description:
      "Override the HTTP proxy, normally configured using the 'http_proxy', 'https_proxy', and 'all_proxy' environment variables (see `curl(1)`). In addition to the syntax understood by curl, it is possible to specify a proxy string with a user name but no password, in which case git will attempt to acquire one in the same way it does for other credentials. See gitcredentials[7] for more information. The syntax thus is '[protocol://][user[:password]@]proxyhost[:port]'. This can be overridden on a per-remote basis; see remote.<name>.proxy",
  },
  {
    name: "http.<url>.proxyAuthMethod",
    insertValue: "http.{cursor}.proxyAuthMethod",
    description:
      "Set the method with which to authenticate against the HTTP proxy. This only takes effect if the configured proxy string contains a user name part (i.e. is of the form 'user@host' or 'user@host:port'). This can be overridden on a per-remote basis; see `remote.<name>.proxyAuthMethod`. Both can be overridden by the `GIT_HTTP_PROXY_AUTHMETHOD` environment variable. Possible values are:",
  },
  {
    name: "http.<url>.proxySSLCAInfo",
    insertValue: "http.{cursor}.proxySSLCAInfo",
    description:
      "Pathname to the file containing the certificate bundle that should be used to verify the proxy with when using an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_CAINFO` environment variable",
  },
  {
    name: "http.<url>.proxySSLCert",
    insertValue: "http.{cursor}.proxySSLCert",
    description:
      "The pathname of a file that stores a client certificate to use to authenticate with an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_CERT` environment variable",
  },
  {
    name: "http.<url>.proxySSLCertPasswordProtected",
    insertValue: "http.{cursor}.proxySSLCertPasswordProtected",
    description:
      "Enable Git's password prompt for the proxy SSL certificate. Otherwise OpenSSL will prompt the user, possibly many times, if the certificate or private key is encrypted. Can be overridden by the `GIT_PROXY_SSL_CERT_PASSWORD_PROTECTED` environment variable",
  },
  {
    name: "http.<url>.proxySSLKey",
    insertValue: "http.{cursor}.proxySSLKey",
    description:
      "The pathname of a file that stores a private key to use to authenticate with an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_KEY` environment variable",
  },
  {
    name: "http.<url>.saveCookies",
    insertValue: "http.{cursor}.saveCookies",
    description:
      "If set, store cookies received during requests to the file specified by http.cookieFile. Has no effect if http.cookieFile is unset",
  },
  {
    name: "http.<url>.schannelCheckRevoke",
    insertValue: "http.{cursor}.schannelCheckRevoke",
    description:
      'Used to enforce or disable certificate revocation checks in cURL when http.sslBackend is set to "schannel". Defaults to `true` if unset. Only necessary to disable this if Git consistently errors and the message is about checking the revocation status of a certificate. This option is ignored if cURL lacks support for setting the relevant SSL option at runtime',
  },
  {
    name: "http.<url>.schannelUseSSLCAInfo",
    insertValue: "http.{cursor}.schannelUseSSLCAInfo",
    description:
      "As of cURL v7.60.0, the Secure Channel backend can use the certificate bundle provided via `http.sslCAInfo`, but that would override the Windows Certificate Store. Since this is not desirable by default, Git will tell cURL not to use that bundle by default when the `schannel` backend was configured via `http.sslBackend`, unless `http.schannelUseSSLCAInfo` overrides this behavior",
  },
  {
    name: "http.<url>.sslBackend",
    insertValue: "http.{cursor}.sslBackend",
    description:
      'Name of the SSL backend to use (e.g. "openssl" or "schannel"). This option is ignored if cURL lacks support for choosing the SSL backend at runtime',
  },
  {
    name: "http.<url>.sslCAInfo",
    insertValue: "http.{cursor}.sslCAInfo",
    description:
      "File containing the certificates to verify the peer with when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CAINFO` environment variable",
  },
  {
    name: "http.<url>.sslCAPath",
    insertValue: "http.{cursor}.sslCAPath",
    description:
      "Path containing files with the CA certificates to verify the peer with when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CAPATH` environment variable",
  },
  {
    name: "http.<url>.sslCert",
    insertValue: "http.{cursor}.sslCert",
    description:
      "File containing the SSL certificate when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CERT` environment variable",
  },
  {
    name: "http.<url>.sslCertPasswordProtected",
    insertValue: "http.{cursor}.sslCertPasswordProtected",
    description:
      "Enable Git's password prompt for the SSL certificate. Otherwise OpenSSL will prompt the user, possibly many times, if the certificate or private key is encrypted. Can be overridden by the `GIT_SSL_CERT_PASSWORD_PROTECTED` environment variable",
  },
  {
    name: "http.<url>.sslKey",
    insertValue: "http.{cursor}.sslKey",
    description:
      "File containing the SSL private key when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_KEY` environment variable",
  },
  {
    name: "http.<url>.sslTry",
    insertValue: "http.{cursor}.sslTry",
    description:
      "Attempt to use AUTH SSL/TLS and encrypted data transfers when connecting via regular FTP protocol. This might be needed if the FTP server requires it for security reasons or you wish to connect securely whenever remote FTP server supports it. Default is false since it might trigger certificate verification errors on misconfigured servers",
  },
  {
    name: "http.<url>.sslVerify",
    insertValue: "http.{cursor}.sslVerify",
    description:
      "Whether to verify the SSL certificate when fetching or pushing over HTTPS. Defaults to true. Can be overridden by the `GIT_SSL_NO_VERIFY` environment variable",
  },
  {
    name: "http.<url>.sslVersion",
    insertValue: "http.{cursor}.sslVersion",
    description:
      "The SSL version to use when negotiating an SSL connection, if you want to force the default. The available and default version depend on whether libcurl was built against NSS or OpenSSL and the particular configuration of the crypto library in use. Internally this sets the 'CURLOPT_SSL_VERSION' option; see the libcurl documentation for more details on the format of this option and for the ssl version supported. Currently the possible values of this option are:",
  },
  {
    name: "http.<url>.userAgent",
    insertValue: "http.{cursor}.userAgent",
    description:
      "The HTTP USER_AGENT string presented to an HTTP server. The default value represents the version of the client Git such as git/1.7.1. This option allows you to override this value to a more common value such as Mozilla/4.0. This may be necessary, for instance, if connecting through a firewall that restricts HTTP connections to a set of common USER_AGENT strings (but not including those like git/1.7.1). Can be overridden by the `GIT_HTTP_USER_AGENT` environment variable",
  },
  {
    name: "http.<url>.version",
    insertValue: "http.{cursor}.version",
    description:
      "Use the specified HTTP protocol version when communicating with a server. If you want to force the default. The available and default version depend on libcurl. Currently the possible values of this option are:",
  },
  {
    name: "http.keepAliveCount",
    description:
      "Specifies how many TCP keepalive probes to send before giving up and terminating the connection (if supported by the OS)",
  },
  {
    name: "http.keepAliveIdle",
    description:
      "Specifies how long in seconds to wait on an idle connection before sending TCP keepalive probes (if supported by the OS)",
  },
  {
    name: "http.keepAliveInterval",
    description:
      "Specifies how long in seconds to wait between TCP keepalive probes (if supported by the OS)",
  },
  {
    name: "http.lowSpeedTime",
    description:
      "If the HTTP transfer speed, in bytes per second, is less than 'http.lowSpeedLimit' for longer than 'http.lowSpeedTime' seconds, the transfer is aborted",
  },
  {
    name: "http.maxRetries",
    description:
      "Maximum number of times to retry after receiving HTTP 429 (Too Many Requests) responses",
  },
  {
    name: "http.maxRetryTime",
    description:
      "Maximum time in seconds to wait for a single retry attempt when handling HTTP 429 (Too Many Requests) responses",
  },
  {
    name: "http.proactiveAuth",
    description:
      "Attempt authentication without first making an unauthenticated attempt and receiving a 401 response",
  },
  {
    name: "http.retryAfter",
    description:
      "Default wait time in seconds before retrying when a server returns HTTP 429 (Too Many Requests) without a Retry-After header",
  },
  {
    name: "http.sslCertType",
    description:
      "Type of client certificate used when fetching or pushing over HTTPS",
  },
  {
    name: "http.sslCipherList",
    description:
      "A list of SSL ciphers to use when negotiating an SSL connection",
  },
  {
    name: "http.sslKeyType",
    description:
      "Type of client private key used when fetching or pushing over HTTPS",
  },
  {
    name: "i18n.commitEncoding",
    description:
      "Character encoding the commit messages are stored in; Git itself does not care per se, but this information is necessary e.g. when importing commits from emails or in the gitk graphical history browser (and possibly at other places in the future or in other porcelains). See e.g. git-mailinfo[1]. Defaults to 'utf-8'",
  },
  {
    name: "i18n.logOutputEncoding",
    description:
      "Character encoding the commit messages are converted to when running 'git log' and friends",
  },
  {
    name: "imap.authMethod",
    description:
      "Specify authenticate method for authentication with IMAP server. If Git was built with the NO_CURL option, or if your curl version is older than 7.34.0, or if you're running git-imap-send with the `--no-curl` option, the only supported method is 'CRAM-MD5'. If this is not set then 'git imap-send' uses the basic IMAP plaintext LOGIN command",
  },
  {
    name: "imap.folder",
    description:
      'The folder to drop the mails into, which is typically the Drafts folder. For example: "INBOX.Drafts", "INBOX/Drafts" or "[Gmail]/Drafts". Required',
  },
  {
    name: "imap.host",
    description:
      "A URL identifying the server. Use an `imap://` prefix for non-secure connections and an `imaps://` prefix for secure connections. Ignored when imap.tunnel is set, but required otherwise",
  },
  {
    name: "imap.pass",
    description: "The password to use when logging in to the server",
  },
  {
    name: "imap.port",
    description:
      "An integer port number to connect to on the server. Defaults to 143 for imap:// hosts and 993 for imaps:// hosts. Ignored when imap.tunnel is set",
  },
  {
    name: "imap.preformattedHTML",
    description:
      "A boolean to enable/disable the use of html encoding when sending a patch. An html encoded patch will be bracketed with <pre> and have a content type of text/html. Ironically, enabling this option causes Thunderbird to send the patch as a plain/text, format=fixed email. Default is `false`",
  },
  {
    name: "imap.sslverify",
    description:
      "A boolean to enable/disable verification of the server certificate used by the SSL/TLS connection. Default is `true`. Ignored when imap.tunnel is set",
  },
  {
    name: "imap.tunnel",
    description:
      "Command used to setup a tunnel to the IMAP server through which commands will be piped instead of using a direct network connection to the server. Required when imap.host is not set",
  },
  {
    name: "imap.user",
    description: "The username to use when logging in to the server",
  },
  {
    name: "include.path",
    description: "Special variables to include other configuration files",
  },
  {
    name: "includeIf.<condition>.path",
    insertValue: "includeIf.{cursor}.path",
    description:
      'Special variables to include other configuration files. See the "CONFIGURATION FILE" section in the main git-config[1] documentation, specifically the "Includes" and "Conditional Includes" subsections',
  },
  {
    name: "index.maxPathLen",
    description:
      "Specify the maximum length of a pathname that Git will add to the index or check out",
  },
  {
    name: "index.recordEndOfIndexEntries",
    description:
      "Specifies whether the index file should include an \"End Of Index Entry\" section. This reduces index load time on multiprocessor machines but produces a message \"ignoring EOIE extension\" when reading the index using Git versions before 2.20. Defaults to 'true' if index.threads has been explicitly enabled, 'false' otherwise",
  },
  {
    name: "index.recordOffsetTable",
    description:
      "Specifies whether the index file should include an \"Index Entry Offset Table\" section. This reduces index load time on multiprocessor machines but produces a message \"ignoring IEOT extension\" when reading the index using Git versions before 2.20. Defaults to 'true' if index.threads has been explicitly enabled, 'false' otherwise",
  },
  {
    name: "index.skipHash",
    description:
      "When enabled, do not compute the trailing hash for the index file",
  },
  {
    name: "index.sparse",
    description:
      "When enabled, write the index using sparse-directory entries. This has no effect unless `core.sparseCheckout` and `core.sparseCheckoutCone` are both enabled. Defaults to 'false'",
  },
  {
    name: "index.threads",
    description:
      "Specifies the number of threads to spawn when loading the index. This is meant to reduce index load time on multiprocessor machines. Specifying 0 or 'true' will cause Git to auto-detect the number of CPU's and set the number of threads accordingly. Specifying 1 or 'false' will disable multithreading. Defaults to 'true'",
  },
  {
    name: "index.version",
    description:
      "Specify the version with which new index files should be initialized. This does not affect existing repositories. If `feature.manyFiles` is enabled, then the default is 4",
  },
  {
    name: "init.defaultBranch",
    description:
      "Allows overriding the default branch name e.g. when initializing a new repository",
  },
  {
    name: "init.defaultObjectFormat",
    description:
      "Allows overriding the default object format for new repositories",
  },
  {
    name: "init.defaultRefFormat",
    description:
      "Allows overriding the default ref storage format for new repositories",
  },
  {
    name: "init.defaultSubmodulePathConfig",
    description:
      "A boolean that specifies if git init and git clone should automatically set extensions.submodulePathConfig to true",
  },
  {
    name: "init.templateDir",
    description:
      'Specify the directory from which templates will be copied. (See the "TEMPLATE DIRECTORY" section of git-init[1].)',
  },
  {
    name: "instaweb.browser",
    description:
      "Specify the program that will be used to browse your working repository in gitweb. See git-instaweb[1]",
  },
  {
    name: "instaweb.httpd",
    description:
      "The HTTP daemon command-line to start gitweb on your working repository. See git-instaweb[1]",
  },
  {
    name: "instaweb.local",
    description:
      "If true the web server started by git-instaweb[1] will be bound to the local IP (127.0.0.1)",
  },
  {
    name: "instaweb.modulePath",
    description:
      "The default module path for git-instaweb[1] to use instead of /usr/lib/apache2/modules. Only used if httpd is Apache",
  },
  {
    name: "instaweb.port",
    description:
      "The port number to bind the gitweb httpd to. See git-instaweb[1]",
  },
  {
    name: "interactive.diffFilter",
    description:
      "When an interactive command (such as `git add --patch`) shows a colorized diff, git will pipe the diff through the shell command defined by this configuration variable. The command may mark up the diff further for human consumption, provided that it retains a one-to-one correspondence with the lines in the original diff. Defaults to disabled (no filtering)",
  },
  {
    name: "interactive.singleKey",
    description:
      "In interactive commands, allow the user to provide one-letter input with a single key (i.e., without hitting enter). Currently this is used by the `--patch` mode of git-add[1], git-checkout[1], git-restore[1], git-commit[1], git-reset[1], and git-stash[1]. Note that this setting is silently ignored if portable keystroke input is not available; requires the Perl module Term::ReadKey",
  },
  {
    name: "log.abbrevCommit",
    description:
      "If true, makes git-log[1], git-show[1], and git-whatchanged[1] assume `--abbrev-commit`. You may override this option with `--no-abbrev-commit`",
  },
  {
    name: "log.date",
    description:
      "Set the default date-time mode for the 'log' command. Setting a value for log.date is similar to using 'git log''s `--date` option. See git-log[1] for details",
  },
  {
    name: "log.decorate",
    description:
      "Print out the ref names of any commits that are shown by the log command. If 'short' is specified, the ref name prefixes 'refs/heads/', 'refs/tags/' and 'refs/remotes/' will not be printed. If 'full' is specified, the full ref name (including prefix) will be printed. If 'auto' is specified, then if the output is going to a terminal, the ref names are shown as if 'short' were given, otherwise no ref names are shown. This is the same as the `--decorate` option of the `git log`",
  },
  {
    name: "log.diffMerges",
    description:
      "Set default diff format to be used for merge commits. See `--diff-merges` in git-log[1] for details. Defaults to `separate`",
  },
  {
    name: "log.excludeDecoration",
    description:
      "Exclude the specified patterns from the log decorations. This is similar to the `--decorate-refs-exclude` command-line option, but the config option can be overridden by the `--decorate-refs` option",
  },
  {
    name: "log.follow",
    description:
      "If `true`, `git log` will act as if the `--follow` option was used when a single <path> is given. This has the same limitations as `--follow`, i.e. it cannot be used to follow multiple files and does not work well on non-linear history",
  },
  {
    name: "log.graphColors",
    description:
      "A list of colors, separated by commas, that can be used to draw history lines in `git log --graph`",
  },
  {
    name: "log.graphIndent",
    description:
      "If true, indent visual roots when rendering the graphs with --graph",
  },
  {
    name: "log.initialDecorationSet",
    description:
      "By default, `git log` only shows decorations for certain known ref namespaces. If 'all' is specified, then show all refs as decorations",
  },
  {
    name: "log.mailmap",
    description:
      "If true, makes git-log[1], git-show[1], and git-whatchanged[1] assume `--use-mailmap`, otherwise assume `--no-use-mailmap`. True by default",
  },
  {
    name: "log.showRoot",
    description:
      "If true, the initial commit will be shown as a big creation event. This is equivalent to a diff against an empty tree. Tools like git-log[1] or git-whatchanged[1], which normally hide the root commit will now show it. True by default",
  },
  {
    name: "log.showSignature",
    description:
      "If true, makes git-log[1], git-show[1], and git-whatchanged[1] assume `--show-signature`",
  },
  {
    name: "lsrefs.unborn",
    description:
      'May be "advertise" (the default), "allow", or "ignore". If "advertise", the server will respond to the client sending "unborn" (as described in gitprotocol-v2[5]) and will advertise support for this feature during the protocol v2 capability advertisement. "allow" is the same as "advertise" except that the server will not advertise support for this feature; this is useful for load-balanced servers that cannot be updated atomically (for example), since the administrator could configure "allow", then after a delay, configure "advertise"',
  },
  {
    name: "mailinfo.scissors",
    description:
      'If true, makes git-mailinfo[1] (and therefore git-am[1]) act by default as if the --scissors option was provided on the command-line. When active, this features removes everything from the message body before a scissors line (i.e. consisting mainly of ">8", "8<" and "-")',
  },
  {
    name: "mailmap.blob",
    description:
      "Like `mailmap.file`, but consider the value as a reference to a blob in the repository. If both `mailmap.file` and `mailmap.blob` are given, both are parsed, with entries from `mailmap.file` taking precedence. In a bare repository, this defaults to `HEAD:.mailmap`. In a non-bare repository, it defaults to empty",
  },
  {
    name: "mailmap.file",
    description:
      "The location of an augmenting mailmap file. The default mailmap, located in the root of the repository, is loaded first, then the mailmap file pointed to by this variable. The location of the mailmap file may be in a repository subdirectory, or somewhere outside of the repository itself. See git-shortlog[1] and git-blame[1]",
  },
  {
    name: "maintenance.<task>.enabled",
    insertValue: "maintenance.{cursor}.enabled",
    description:
      "This boolean config option controls whether the maintenance task with name `<task>` is run when no `--task` option is specified to `git maintenance run`. These config values are ignored if a `--task` option exists. By default, only `maintenance.gc.enabled` is true",
  },
  {
    name: "maintenance.<task>.schedule",
    insertValue: "maintenance.{cursor}.schedule",
    description:
      'This config option controls whether or not the given `<task>` runs during a `git maintenance run --schedule=<frequency>` command. The value must be one of "hourly", "daily", or "weekly"',
  },
  {
    name: "maintenance.auto",
    description:
      "This boolean config option controls whether some commands run `git maintenance run --auto` after doing their normal work. Defaults to true",
  },
  {
    name: "maintenance.autoDetach",
    description:
      "Many Git commands trigger automatic maintenance after they have written data into the repository",
  },
  {
    name: "maintenance.commit-graph.auto",
    description:
      "This integer config option controls how often the `commit-graph` task should be run as part of `git maintenance run --auto`. If zero, then the `commit-graph` task will not run with the `--auto` option. A negative value will force the task to run every time. Otherwise, a positive value implies the command should run when the number of reachable commits that are not in the commit-graph file is at least the value of `maintenance.commit-graph.auto`. The default value is 100",
  },
  {
    name: "maintenance.geometric-repack.auto",
    description:
      "This integer config option controls how often the geometric-repack task should be run as part of git maintenance run --auto",
  },
  {
    name: "maintenance.geometric-repack.splitFactor",
    description:
      "This integer config option controls the factor used for the geometric sequence",
  },
  {
    name: "maintenance.incremental-repack.auto",
    description:
      "This integer config option controls how often the `incremental-repack` task should be run as part of `git maintenance run --auto`. If zero, then the `incremental-repack` task will not run with the `--auto` option. A negative value will force the task to run every time. Otherwise, a positive value implies the command should run when the number of pack-files not in the multi-pack-index is at least the value of `maintenance.incremental-repack.auto`. The default value is 10",
  },
  {
    name: "maintenance.loose-objects.auto",
    description:
      "This integer config option controls how often the `loose-objects` task should be run as part of `git maintenance run --auto`. If zero, then the `loose-objects` task will not run with the `--auto` option. A negative value will force the task to run every time. Otherwise, a positive value implies the command should run when the number of loose objects is at least the value of `maintenance.loose-objects.auto`. The default value is 100",
  },
  {
    name: "maintenance.loose-objects.batchSize",
    description:
      "This integer config option controls the maximum number of loose objects written into a packfile during the loose-objects task",
  },
  {
    name: "maintenance.reflog-expire.auto",
    description:
      "This integer config option controls how often the reflog-expire task should be run as part of git maintenance run --auto",
  },
  {
    name: "maintenance.rerere-gc.auto",
    description:
      "This integer config option controls how often the rerere-gc task should be run as part of git maintenance run --auto",
  },
  {
    name: "maintenance.strategy",
    description:
      "This string config option provides a way to specify one of a few recommended schedules for background maintenance. This only affects which tasks are run during `git maintenance run --schedule=X` commands, provided no `--task=<task>` arguments are provided. Further, if a `maintenance.<task>.schedule` config value is set, then that value is used instead of the one provided by `maintenance.strategy`. The possible strategy strings are:",
  },
  {
    name: "maintenance.worktree-prune.auto",
    description:
      "This integer config option controls how often the worktree-prune task should be run as part of git maintenance run --auto",
  },
  {
    name: "man.<tool>.cmd",
    insertValue: "man.{cursor}.cmd",
    description:
      "Specify the command to invoke the specified man viewer. The specified command is evaluated in shell with the man page passed as argument. (See git-help[1].)",
  },
  {
    name: "man.<tool>.path",
    insertValue: "man.{cursor}.path",
    description:
      "Override the path for the given tool that may be used to display help in the 'man' format. See git-help[1]",
  },
  {
    name: "man.viewer",
    description:
      "Specify the programs that may be used to display help in the 'man' format. See git-help[1]",
  },
  {
    name: "merge.<driver>.driver",
    insertValue: "merge.{cursor}.driver",
    description:
      "Defines the command that implements a custom low-level merge driver. See gitattributes[5] for details",
  },
  {
    name: "merge.<driver>.name",
    insertValue: "merge.{cursor}.name",
    description:
      "Defines a human-readable name for a custom low-level merge driver. See gitattributes[5] for details",
  },
  {
    name: "merge.<driver>.recursive",
    insertValue: "merge.{cursor}.recursive",
    description:
      "Names a low-level merge driver to be used when performing an internal merge between common ancestors. See gitattributes[5] for details",
  },
  {
    name: "merge.autoStash",
    description:
      "When set to true, automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run merge on a dirty worktree. However, use with care: the final stash application after a successful merge might result in non-trivial conflicts. This option can be overridden by the `--no-autostash` and `--autostash` options of git-merge[1]. Defaults to false",
  },
  {
    name: "merge.branchdesc",
    description:
      "In addition to branch names, populate the log message with the branch description text associated with them. Defaults to false",
  },
  {
    name: "merge.conflictStyle",
    description:
      'Specify the style in which conflicted hunks are written out to working tree files upon merge. The default is "merge", which shows a `<<<<<<<` conflict marker, changes made by one side, a `=======` marker, changes made by the other side, and then a `>>>>>>>` marker. An alternate style, "diff3", adds a `|||||||` marker and the original text before the `=======` marker. The "merge" style tends to produce smaller conflict regions than diff3, both because of the exclusion of the original text, and because when a subset of lines match on the two sides they are just pulled out of the conflict region. Another alternate style, "zdiff3", is similar to diff3 but removes matching lines on the two sides from the conflict region when those matching lines appear near either the beginning or end of a conflict region',
  },
  {
    name: "merge.defaultToUpstream",
    description:
      "If merge is called without any commit argument, merge the upstream branches configured for the current branch by using their last observed values stored in their remote-tracking branches. The values of the `branch.<current branch>.merge` that name the branches at the remote named by `branch.<current branch>.remote` are consulted, and then they are mapped via `remote.<remote>.fetch` to their corresponding remote-tracking branches, and the tips of these tracking branches are merged. Defaults to true",
  },
  {
    name: "merge.directoryRenames",
    description:
      'Whether Git detects directory renames, affecting what happens at merge time to new files added to a directory on one side of history when that directory was renamed on the other side of history. If merge.directoryRenames is set to "false", directory rename detection is disabled, meaning that such new files will be left behind in the old directory. If set to "true", directory rename detection is enabled, meaning that such new files will be moved into the new directory. If set to "conflict", a conflict will be reported for such paths. If merge.renames is false, merge.directoryRenames is ignored and treated as false. Defaults to "conflict"',
  },
  {
    name: "merge.ff",
    description:
      "By default, Git does not create an extra merge commit when merging a commit that is a descendant of the current commit. Instead, the tip of the current branch is fast-forwarded. When set to `false`, this variable tells Git to create an extra merge commit in such a case (equivalent to giving the `--no-ff` option from the command line). When set to `only`, only such fast-forward merges are allowed (equivalent to giving the `--ff-only` option from the command line)",
  },
  {
    name: "merge.guitool",
    description:
      "Controls which merge tool is used by git-mergetool[1] when the -g/--gui flag is specified. The list below shows the valid built-in values. Any other value is treated as a custom merge tool and requires that a corresponding mergetool.<guitool>.cmd variable is defined",
  },
  {
    name: "merge.log",
    description:
      "In addition to branch names, populate the log message with at most the specified number of one-line descriptions from the actual commits that are being merged. Defaults to false, and true is a synonym for 20",
  },
  {
    name: "merge.renameLimit",
    description:
      "The number of files to consider in the exhaustive portion of rename detection during a merge. If not specified, defaults to the value of diff.renameLimit. If neither merge.renameLimit nor diff.renameLimit are specified, currently defaults to 7000. This setting has no effect if rename detection is turned off",
  },
  {
    name: "merge.renames",
    description:
      'Whether Git detects renames. If set to "false", rename detection is disabled. If set to "true", basic rename detection is enabled. Defaults to the value of diff.renames',
  },
  {
    name: "merge.renormalize",
    description:
      'Tell Git that canonical representation of files in the repository has changed over time (e.g. earlier commits record text files with CRLF line endings, but recent ones use LF line endings). In such a repository, Git can convert the data recorded in commits to a canonical form before performing a merge to reduce unnecessary conflicts. For more information, see section "Merging branches with differing checkin/checkout attributes" in gitattributes[5]',
  },
  {
    name: "merge.stat",
    description:
      "Whether to print the diffstat between ORIG_HEAD and the merge result at the end of the merge. True by default",
  },
  {
    name: "merge.suppressDest",
    description:
      'By adding a glob that matches the names of integration branches to this multi-valued configuration variable, the default merge message computed for merges into these integration branches will omit "into <branch name>" from its title',
  },
  {
    name: "merge.tool",
    description:
      "Controls which merge tool is used by git-mergetool[1]. The list below shows the valid built-in values. Any other value is treated as a custom merge tool and requires that a corresponding mergetool.<tool>.cmd variable is defined",
  },
  {
    name: "merge.verbosity",
    description:
      "Controls the amount of output shown by the recursive merge strategy. Level 0 outputs nothing except a final error message if conflicts were detected. Level 1 outputs only conflicts, 2 outputs conflicts and file changes. Level 5 and above outputs debugging information. The default is level 2. Can be overridden by the `GIT_MERGE_VERBOSITY` environment variable",
  },
  {
    name: "merge.verifySignatures",
    description:
      "If true, this is equivalent to the --verify-signatures command line option. See git-merge[1] for details",
  },
  {
    name: "mergetool.<tool>.cmd",
    insertValue: "mergetool.{cursor}.cmd",
    description:
      "Specify the command to invoke the specified merge tool. The specified command is evaluated in shell with the following variables available: 'BASE' is the name of a temporary file containing the common base of the files to be merged, if available; 'LOCAL' is the name of a temporary file containing the contents of the file on the current branch; 'REMOTE' is the name of a temporary file containing the contents of the file from the branch being merged; 'MERGED' contains the name of the file to which the merge tool should write the results of a successful merge",
  },
  {
    name: "mergetool.<tool>.hideResolved",
    insertValue: "mergetool.{cursor}.hideResolved",
    description:
      "Allows the user to override the global `mergetool.hideResolved` value for a specific tool. See `mergetool.hideResolved` for the full description",
  },
  {
    name: "mergetool.<tool>.path",
    insertValue: "mergetool.{cursor}.path",
    description:
      "Override the path for the given tool. This is useful in case your tool is not in the PATH",
  },
  {
    name: "mergetool.<tool>.trustExitCode",
    insertValue: "mergetool.{cursor}.trustExitCode",
    description:
      "For a custom merge command, specify whether the exit code of the merge command can be used to determine whether the merge was successful. If this is not set to true then the merge target file timestamp is checked and the merge assumed to have been successful if the file has been updated, otherwise the user is prompted to indicate the success of the merge",
  },
  {
    name: "mergetool.<variant>.layout",
    insertValue: "mergetool.{cursor}.layout",
    description:
      "Configure the split window layout for vimdiff's <variant>, which is any of vimdiff, nvimdiff, gvimdiff",
  },
  {
    name: "mergetool.guiDefault",
    description:
      "Set true to use the merge.guitool by default (equivalent to specifying the --gui argument), or auto to select merge.guitool or merge.tool depending on the presence of a DISPLAY environment variable value",
  },
  {
    name: "mergetool.hideResolved",
    description:
      "During a merge Git will automatically resolve as many conflicts as possible and write the 'MERGED' file containing conflict markers around any conflicts that it cannot resolve; 'LOCAL' and 'REMOTE' normally represent the versions of the file from before Git's conflict resolution. This flag causes 'LOCAL' and 'REMOTE' to be overwriten so that only the unresolved conflicts are presented to the merge tool. Can be configured per-tool via the `mergetool.<tool>.hideResolved` configuration variable. Defaults to `false`",
  },
  {
    name: "mergetool.keepBackup",
    description:
      "After performing a merge, the original file with conflict markers can be saved as a file with a `.orig` extension. If this variable is set to `false` then this file is not preserved. Defaults to `true` (i.e. keep the backup files)",
  },
  {
    name: "mergetool.keepTemporaries",
    description:
      "When invoking a custom merge tool, Git uses a set of temporary files to pass to the tool. If the tool returns an error and this variable is set to `true`, then these temporary files will be preserved, otherwise they will be removed after the tool has exited. Defaults to `false`",
  },
  {
    name: "mergetool.meld.hasOutput",
    description:
      "Older versions of `meld` do not support the `--output` option. Git will attempt to detect whether `meld` supports `--output` by inspecting the output of `meld --help`. Configuring `mergetool.meld.hasOutput` will make Git skip these checks and use the configured value instead. Setting `mergetool.meld.hasOutput` to `true` tells Git to unconditionally use the `--output` option, and `false` avoids using `--output`",
  },
  {
    name: "mergetool.meld.useAutoMerge",
    description:
      "When the `--auto-merge` is given, meld will merge all non-conflicting parts automatically, highlight the conflicting parts and wait for user decision. Setting `mergetool.meld.useAutoMerge` to `true` tells Git to unconditionally use the `--auto-merge` option with `meld`. Setting this value to `auto` makes git detect whether `--auto-merge` is supported and will only use `--auto-merge` when available. A value of `false` avoids using `--auto-merge` altogether, and is the default value",
  },
  {
    name: "mergetool.prompt",
    description:
      "Prompt before each invocation of the merge resolution program",
  },
  {
    name: "mergetool.vimdiff.layout",
    description:
      "The vimdiff backend uses this variable to control how its split windows look like. Applies even if you are using Neovim (`nvim`) or gVim (`gvim`) as the merge tool. See BACKEND SPECIFIC HINTS section",
  },
  {
    name: "mergetool.writeToTemp",
    description:
      "Git writes temporary 'BASE', 'LOCAL', and 'REMOTE' versions of conflicting files in the worktree by default. Git will attempt to use a temporary directory for these files when set `true`. Defaults to `false`",
  },
  {
    name: "notes.<name>.mergeStrategy",
    insertValue: "notes.{cursor}.mergeStrategy",
    description:
      'Which merge strategy to choose when doing a notes merge into refs/notes/<name>. This overrides the more general "notes.mergeStrategy". See the "NOTES MERGE STRATEGIES" section in git-notes[1] for more information on the available strategies',
  },
  {
    name: "notes.displayRef",
    description:
      "The (fully qualified) refname from which to show notes when showing commit messages. The value of this variable can be set to a glob, in which case notes from all matching refs will be shown. You may also specify this configuration variable several times. A warning will be issued for refs that do not exist, but a glob that does not match any refs is silently ignored",
  },
  {
    name: "notes.mergeStrategy",
    description:
      'Which merge strategy to choose by default when resolving notes conflicts. Must be one of `manual`, `ours`, `theirs`, `union`, or `cat_sort_uniq`. Defaults to `manual`. See "NOTES MERGE STRATEGIES" section of git-notes[1] for more information on each strategy',
  },
  {
    name: "notes.rewrite.<command>",
    insertValue: "notes.rewrite.{cursor}",
    description:
      'When rewriting commits with <command> (currently `amend` or `rebase`) and this variable is set to `true`, Git automatically copies your notes from the original to the rewritten commit. Defaults to `true`, but see "notes.rewriteRef" below',
  },
  {
    name: "notes.rewriteMode",
    description:
      'When copying notes during a rewrite (see the "notes.rewrite.<command>" option), determines what to do if the target commit already has a note. Must be one of `overwrite`, `concatenate`, `cat_sort_uniq`, or `ignore`. Defaults to `concatenate`',
  },
  {
    name: "notes.rewriteRef",
    description:
      "When copying notes during a rewrite, specifies the (fully qualified) ref whose notes should be copied. The ref may be a glob, in which case notes in all matching refs will be copied. You may also specify this configuration several times",
  },
  {
    name: "pack.allowPackReuse",
    description:
      "When true, and when reachability bitmaps are enabled, pack-objects will try to send parts of the bitmapped packfile verbatim. This can reduce memory and CPU usage to serve fetches, but might result in sending a slightly larger pack. Defaults to true",
  },
  {
    name: "pack.compression",
    description:
      'An integer -1..9, indicating the compression level for objects in a pack file. -1 is the zlib default. 0 means no compression, and 1..9 are various speed/size tradeoffs, 9 being slowest. If not set, defaults to core.compression. If that is not set, defaults to -1, the zlib default, which is "a default compromise between speed and compression (currently equivalent to level 6)"',
  },
  {
    name: "pack.deltaCacheLimit",
    description:
      "The maximum size of a delta, that is cached in git-pack-objects[1]. This cache is used to speed up the writing object phase by not having to recompute the final delta result once the best match for all objects is found. Defaults to 1000. Maximum value is 65535",
  },
  {
    name: "pack.deltaCacheSize",
    description:
      "The maximum memory in bytes used for caching deltas in git-pack-objects[1] before writing them out to a pack. This cache is used to speed up the writing object phase by not having to recompute the final delta result once the best match for all objects is found. Repacking large repositories on machines which are tight with memory might be badly impacted by this though, especially if this cache pushes the system into swapping. A value of 0 means no limit. The smallest size of 1 byte may be used to virtually disable this cache. Defaults to 256 MiB",
  },
  {
    name: "pack.depth",
    description:
      "The maximum delta depth used by git-pack-objects[1] when no maximum depth is given on the command line. Defaults to 50. Maximum value is 4095",
  },
  {
    name: "pack.indexVersion",
    description:
      "Specify the default pack index version. Valid values are 1 for legacy pack index used by Git versions prior to 1.5.2, and 2 for the new pack index with capabilities for packs larger than 4 GB as well as proper protection against the repacking of corrupted packs. Version 2 is the default. Note that version 2 is enforced and this config option ignored whenever the corresponding pack is larger than 2 GB",
  },
  {
    name: "pack.island",
    description:
      'An extended regular expression configuring a set of delta islands. See "DELTA ISLANDS" in git-pack-objects[1] for details',
  },
  {
    name: "pack.islandCore",
    description:
      'Specify an island name which gets to have its objects be packed first. This creates a kind of pseudo-pack at the front of one pack, so that the objects from the specified island are hopefully faster to copy into any pack that should be served to a user requesting these objects. In practice this means that the island specified should likely correspond to what is the most commonly cloned in the repo. See also "DELTA ISLANDS" in git-pack-objects[1]',
  },
  {
    name: "pack.packSizeLimit",
    description:
      "The maximum size of a pack. This setting only affects packing to a file when repacking, i.e. the git:// protocol is unaffected. It can be overridden by the `--max-pack-size` option of git-repack[1]. Reaching this limit results in the creation of multiple packfiles",
  },
  {
    name: "pack.preferBitmapTips",
    description:
      'When selecting which commits will receive bitmaps, prefer a commit at the tip of any reference that is a suffix of any value of this configuration over any other commits in the "selection window"',
  },
  {
    name: "pack.readReverseIndex",
    description:
      "When true, git will read any .rev file(s) that may be available (see: gitformat-pack(5))",
  },
  {
    name: "pack.threads",
    description:
      "Specifies the number of threads to spawn when searching for best delta matches. This requires that git-pack-objects[1] be compiled with pthreads otherwise this option is ignored with a warning. This is meant to reduce packing time on multiprocessor machines. The required amount of memory for the delta search window is however multiplied by the number of threads. Specifying 0 will cause Git to auto-detect the number of CPU's and set the number of threads accordingly",
  },
  {
    name: "pack.useBitmapBoundaryTraversal",
    description:
      "When true, Git will use an experimental algorithm for computing reachability queries with bitmaps",
  },
  {
    name: "pack.useBitmaps",
    description:
      "When true, git will use pack bitmaps (if available) when packing to stdout (e.g., during the server side of a fetch). Defaults to true. You should not generally need to turn this off unless you are debugging pack bitmaps",
  },
  {
    name: "pack.usePathWalk",
    description:
      "Enable the --path-walk option by default for git pack-objects processes",
  },
  {
    name: "pack.useSparse",
    description:
      "When true, git will default to using the '--sparse' option in 'git pack-objects' when the '--revs' option is present. This algorithm only walks trees that appear in paths that introduce new objects. This can have significant performance benefits when computing a pack to send a small change. However, it is possible that extra objects are added to the pack-file if the included commits contain certain types of direct renames. Default is `true`",
  },
  {
    name: "pack.window",
    description:
      "The size of the window used by git-pack-objects[1] when no window size is given on the command line. Defaults to 10",
  },
  {
    name: "pack.windowMemory",
    description:
      'The maximum size of memory that is consumed by each thread in git-pack-objects[1] for pack window memory when no limit is given on the command line. The value can be suffixed with "k", "m", or "g". When left unconfigured (or set explicitly to 0), there will be no limit',
  },
  {
    name: "pack.writeBitmapHashCache",
    description:
      'When true, git will include a "hash cache" section in the bitmap index (if one is written). This cache can be used to feed git\'s delta heuristics, potentially leading to better deltas between bitmapped and non-bitmapped objects (e.g., when serving a fetch between an older, bitmapped pack and objects that have been pushed since the last gc). The downside is that it consumes 4 bytes per object of disk space. Defaults to true',
  },
  {
    name: "pack.writeBitmapLookupTable",
    description:
      'When true, Git will include a "lookup table" section in the bitmap index (if one is written). This table is used to defer loading individual bitmaps as late as possible. This can be beneficial in repositories that have relatively large bitmap indexes. Defaults to false',
  },
  {
    name: "pack.writeBitmaps",
    description: "This is a deprecated synonym for `repack.writeBitmaps`",
    deprecated: true,
    hidden: true,
  },
  {
    name: "pack.writeReverseIndex",
    description:
      "When true, git will write a corresponding .rev file (see: gitformat-pack[5]) for each new packfile that it writes in all places except for git-fast-import[1] and in the bulk checkin mechanism. Defaults to false",
  },
  {
    name: "pager.<cmd>",
    insertValue: "pager.{cursor}",
    description:
      "If the value is boolean, turns on or off pagination of the output of a particular Git subcommand when writing to a tty. Otherwise, turns on pagination for the subcommand using the pager specified by the value of `pager.<cmd>`. If `--paginate` or `--no-pager` is specified on the command line, it takes precedence over this option. To disable pagination for all commands, set `core.pager` or `GIT_PAGER` to `cat`",
  },
  {
    name: "pretty.<name>",
    insertValue: "pretty.{cursor}",
    description:
      'Alias for a --pretty= format string, as specified in git-log[1]. Any aliases defined here can be used just as the built-in pretty formats could. For example, running `git config pretty.changelog "format:* %H %s"` would cause the invocation `git log --pretty=changelog` to be equivalent to running `git log "--pretty=format:* %H %s"`. Note that an alias with the same name as a built-in format will be silently ignored',
  },
  {
    name: "promisor.acceptFromServer",
    description:
      'Controls which promisor remotes advertised by a server (using the "promisor-remote" protocol capability) a client will accept',
  },
  {
    name: "promisor.acceptFromServerUrl",
    description:
      "A glob pattern to specify which server-advertised URLs a client is allowed to act on",
  },
  {
    name: "promisor.advertise",
    description:
      'If set to "true", a server will use the "promisor-remote" capability, see gitprotocol-v2(5), to advertise the promisor remotes it is using, if it uses some',
  },
  {
    name: "promisor.checkFields",
    description:
      "A comma or space separated list of additional remote related field names",
  },
  {
    name: "promisor.quiet",
    description:
      'If set to "true" assume --quiet when fetching additional objects for a partial clone',
  },
  {
    name: "promisor.sendFields",
    description:
      "A comma or space separated list of additional remote related field names",
  },
  {
    name: "promisor.storeFields",
    description:
      "A comma or space separated list of additional remote related field names",
  },
  {
    name: "protocol.<name>.allow",
    insertValue: "protocol.{cursor}.allow",
    description:
      "Set a policy to be used by protocol `<name>` with clone/fetch/push commands. See `protocol.allow` above for the available policies",
  },
  {
    name: "protocol.allow",
    description:
      "If set, provide a user defined default policy for all protocols which don't explicitly have a policy (`protocol.<name>.allow`). By default, if unset, known-safe protocols (http, https, git, ssh, file) have a default policy of `always`, known-dangerous protocols (ext) have a default policy of `never`, and all other protocols have a default policy of `user`. Supported policies:",
  },
  {
    name: "protocol.version",
    description:
      "If set, clients will attempt to communicate with a server using the specified protocol version. If the server does not support it, communication falls back to version 0. If unset, the default is `2`. Supported versions:",
  },
  {
    name: "pull.autoStash",
    description:
      "When set to true, automatically create a temporary stash entry to record the local changes before the operation begins, and restore them after the operation completes",
  },
  {
    name: "pull.ff",
    description:
      "By default, Git does not create an extra merge commit when merging a commit that is a descendant of the current commit. Instead, the tip of the current branch is fast-forwarded. When set to `false`, this variable tells Git to create an extra merge commit in such a case (equivalent to giving the `--no-ff` option from the command line). When set to `only`, only such fast-forward merges are allowed (equivalent to giving the `--ff-only` option from the command line). This setting overrides `merge.ff` when pulling",
  },
  {
    name: "pull.octopus",
    description:
      "The default merge strategy to use when pulling multiple branches at once",
  },
  {
    name: "pull.rebase",
    description:
      'When true, rebase branches on top of the fetched branch, instead of merging the default branch from the default remote when "git pull" is run. See "branch.<name>.rebase" for setting this on a per-branch basis',
  },
  {
    name: "pull.twohead",
    description:
      "The default merge strategy to use when pulling a single branch",
  },
  {
    name: "push.autoSetupRemote",
    description:
      "If set to \"true\" assume `--set-upstream` on default push when no upstream tracking exists for the current branch; this option takes effect with push.default options 'simple', 'upstream', and 'current'. It is useful if by default you want new branches to be pushed to the default remote (like the behavior of 'push.default=current') and you also want the upstream tracking to be set. Workflows most likely to benefit from this option are 'simple' central workflows where all branches are expected to have the same name on the remote",
  },
  {
    name: "push.default",
    description:
      "Defines the action `git push` should take if no refspec is given (whether from the command-line, config, or elsewhere). Different values are well-suited for specific workflows; for instance, in a purely central workflow (i.e. the fetch source is equal to the push destination), `upstream` is probably what you want. Possible values are:",
  },
  {
    name: "push.followTags",
    description:
      "If set to true enable `--follow-tags` option by default. You may override this configuration at time of push by specifying `--no-follow-tags`",
  },
  {
    name: "push.gpgSign",
    description:
      "May be set to a boolean value, or the string 'if-asked'. A true value causes all pushes to be GPG signed, as if `--signed` is passed to git-push[1]. The string 'if-asked' causes pushes to be signed if the server supports it, as if `--signed=if-asked` is passed to 'git push'. A false value may override a value from a lower-priority config file. An explicit command-line flag always overrides this config option",
  },
  {
    name: "push.negotiate",
    description:
      'If set to "true", attempt to reduce the size of the packfile sent by rounds of negotiation in which the client and the server attempt to find commits in common. If "false", Git will rely solely on the server\'s ref advertisement to find commits in common',
  },
  {
    name: "push.pushOption",
    description:
      "When no `--push-option=<option>` argument is given from the command line, `git push` behaves as if each <value> of this variable is given as `--push-option=<value>`",
  },
  {
    name: "push.recurseSubmodules",
    description:
      "Make sure all submodule commits used by the revisions to be pushed are available on a remote-tracking branch. If the value is 'check' then Git will verify that all submodule commits that changed in the revisions to be pushed are available on at least one remote of the submodule. If any commits are missing, the push will be aborted and exit with non-zero status. If the value is 'on-demand' then all submodules that changed in the revisions to be pushed will be pushed. If on-demand was not able to push all necessary revisions it will also be aborted and exit with non-zero status. If the value is 'no' then default behavior of ignoring submodules when pushing is retained. You may override this configuration at time of push by specifying '--recurse-submodules=check|on-demand|no'. If not set, 'no' is used by default, unless 'submodule.recurse' is set (in which case a 'true' value means 'on-demand')",
  },
  {
    name: "push.useBitmaps",
    description:
      'If set to "false", disable use of bitmaps for "git push" even if `pack.useBitmaps` is "true", without preventing other git operations from using bitmaps. Default is true',
  },
  {
    name: "push.useForceIfIncludes",
    description:
      'If set to "true", it is equivalent to specifying `--force-if-includes` as an option to git-push[1] in the command line. Adding `--no-force-if-includes` at the time of push overrides this configuration setting',
  },
  {
    name: "rebase.abbreviateCommands",
    description:
      "If set to true, `git rebase` will use abbreviated command names in the todo list resulting in something like this:",
  },
  {
    name: "rebase.autoSquash",
    description: "If set to true enable `--autosquash` option by default",
  },
  {
    name: "rebase.autoStash",
    description:
      "When set to true, automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run rebase on a dirty worktree. However, use with care: the final stash application after a successful rebase might result in non-trivial conflicts. This option can be overridden by the `--no-autostash` and `--autostash` options of git-rebase[1]. Defaults to false",
  },
  {
    name: "rebase.backend",
    description:
      "Default backend to use for rebasing. Possible choices are 'apply' or 'merge'. In the future, if the merge backend gains all remaining capabilities of the apply backend, this setting may become unused",
  },
  {
    name: "rebase.forkPoint",
    description: "If set to false set `--no-fork-point` option by default",
  },
  {
    name: "rebase.instructionFormat",
    description:
      "A format string, as specified in git-log[1], to be used for the todo list during an interactive rebase. The format will automatically have the long commit hash prepended to the format",
  },
  {
    name: "rebase.maxLabelLength",
    description:
      "When generating label names from commit subjects, truncate the names to this length",
  },
  {
    name: "rebase.missingCommitsCheck",
    description:
      'If set to "warn", git rebase -i will print a warning if some commits are removed (e.g. a line was deleted), however the rebase will still proceed. If set to "error", it will print the previous warning and stop the rebase, \'git rebase --edit-todo\' can then be used to correct the error. If set to "ignore", no checking is done. To drop a commit without warning or error, use the `drop` command in the todo list. Defaults to "ignore"',
  },
  {
    name: "rebase.rebaseMerges",
    description: "Whether and how to set the --rebase-merges option by default",
  },
  {
    name: "rebase.rescheduleFailedExec",
    description:
      "Automatically reschedule `exec` commands that failed. This only makes sense in interactive mode (or when an `--exec` option was provided). This is the same as specifying the `--reschedule-failed-exec` option",
  },
  {
    name: "rebase.stat",
    description:
      "Whether to show a diffstat of what changed upstream since the last rebase. False by default",
  },
  {
    name: "rebase.updateRefs",
    description: "If set to true enable `--update-refs` option by default",
  },
  {
    name: "receive.advertiseAtomic",
    description:
      "By default, git-receive-pack will advertise the atomic push capability to its clients. If you don't want to advertise this capability, set this variable to false",
  },
  {
    name: "receive.advertisePushOptions",
    description:
      "When set to true, git-receive-pack will advertise the push options capability to its clients. False by default",
  },
  {
    name: "receive.autogc",
    description:
      'By default, git-receive-pack will run "git-gc --auto" after receiving data from git-push and updating refs. You can stop it by setting this variable to false',
  },
  {
    name: "receive.certNonceSeed",
    description:
      'By setting this variable to a string, `git receive-pack` will accept a `git push --signed` and verifies it by using a "nonce" protected by HMAC using this string as a secret key',
  },
  {
    name: "receive.certNonceSlop",
    description:
      'When a `git push --signed` sent a push certificate with a "nonce" that was issued by a receive-pack serving the same repository within this many seconds, export the "nonce" found in the certificate to `GIT_PUSH_CERT_NONCE` to the hooks (instead of what the receive-pack asked the sending side to include). This may allow writing checks in `pre-receive` and `post-receive` a bit easier. Instead of checking `GIT_PUSH_CERT_NONCE_SLOP` environment variable that records by how many seconds the nonce is stale to decide if they want to accept the certificate, they only can check `GIT_PUSH_CERT_NONCE_STATUS` is `OK`',
  },
  {
    name: "receive.denyCurrentBranch",
    description:
      'If set to true or "refuse", git-receive-pack will deny a ref update to the currently checked out branch of a non-bare repository. Such a push is potentially dangerous because it brings the HEAD out of sync with the index and working tree. If set to "warn", print a warning of such a push to stderr, but allow the push to proceed. If set to false or "ignore", allow such pushes with no message. Defaults to "refuse"',
  },
  {
    name: "receive.denyDeleteCurrent",
    description:
      "If set to true, git-receive-pack will deny a ref update that deletes the currently checked out branch of a non-bare repository",
  },
  {
    name: "receive.denyDeletes",
    description:
      "If set to true, git-receive-pack will deny a ref update that deletes the ref. Use this to prevent such a ref deletion via a push",
  },
  {
    name: "receive.denyNonFastForwards",
    description:
      "If set to true, git-receive-pack will deny a ref update which is not a fast-forward. Use this to prevent such an update via a push, even if that push is forced. This configuration variable is set when initializing a shared repository",
  },
  {
    name: "receive.fsck.<msg-id>",
    insertValue: "receive.fsck.{cursor}",
    description:
      "Acts like `fsck.<msg-id>`, but is used by git-receive-pack[1] instead of git-fsck[1]. See the `fsck.<msg-id>` documentation for details",
  },
  {
    name: "receive.fsck.skipList",
    description:
      "Acts like `fsck.skipList`, but is used by git-receive-pack[1] instead of git-fsck[1]. See the `fsck.skipList` documentation for details",
  },
  {
    name: "receive.fsckObjects",
    description:
      "If it is set to true, git-receive-pack will check all received objects. See `transfer.fsckObjects` for what's checked. Defaults to false. If not set, the value of `transfer.fsckObjects` is used instead",
  },
  {
    name: "receive.hideRefs",
    description:
      "This variable is the same as `transfer.hideRefs`, but applies only to `receive-pack` (and so affects pushes, but not fetches). An attempt to update or delete a hidden ref by `git push` is rejected",
  },
  {
    name: "receive.keepAlive",
    description:
      "After receiving the pack from the client, `receive-pack` may produce no output (if `--quiet` was specified) while processing the pack, causing some networks to drop the TCP connection. With this option set, if `receive-pack` does not transmit any data in this phase for `receive.keepAlive` seconds, it will send a short keepalive packet. The default is 5 seconds; set to 0 to disable keepalives entirely",
  },
  {
    name: "receive.maxInputSize",
    description:
      "If the size of the incoming pack stream is larger than this limit, then git-receive-pack will error out, instead of accepting the pack file. If not set or set to 0, then the size is unlimited",
  },
  {
    name: "receive.procReceiveRefs",
    description:
      'This is a multi-valued variable that defines reference prefixes to match the commands in `receive-pack`. Commands matching the prefixes will be executed by an external hook "proc-receive", instead of the internal `execute_commands` function. If this variable is not defined, the "proc-receive" hook will never be used, and all commands will be executed by the internal `execute_commands` function',
  },
  {
    name: "receive.shallowUpdate",
    description:
      "If set to true, .git/shallow can be updated when new refs require new shallow roots. Otherwise those refs are rejected",
  },
  {
    name: "receive.unpackLimit",
    description:
      "If the number of objects received in a push is below this limit then the objects will be unpacked into loose object files. However if the number of received objects equals or exceeds this limit then the received pack will be stored as a pack, after adding any missing delta bases. Storing the pack from a push can make the push operation complete faster, especially on slow filesystems. If not set, the value of `transfer.unpackLimit` is used instead",
  },
  {
    name: "receive.updateServerInfo",
    description:
      "If set to true, git-receive-pack will run git-update-server-info after receiving data from git-push and updating refs",
  },
  {
    name: "reftable.blockSize",
    description:
      "The size in bytes used by the reftable backend when writing blocks",
  },
  {
    name: "reftable.geometricFactor",
    description:
      "Whenever the reftable backend appends a new table to the stack, it performs auto compaction to ensure that there is only a handful of tables",
  },
  {
    name: "reftable.indexObjects",
    description: "Whether the reftable backend shall write object blocks",
  },
  {
    name: "reftable.lockTimeout",
    description:
      'Whenever the reftable backend appends a new table to the stack, it has to lock the central "tables.list" file before updating it',
  },
  {
    name: "reftable.restartInterval",
    description: "The interval at which to create restart points",
  },
  {
    name: "remote.<name>.advertisedAs",
    insertValue: "remote.{cursor}.advertisedAs",
    description:
      "When a promisor remote is automatically configured using information advertised by a server through the promisor-remote protocol capability (see promisor.acceptFromServerUrl), the server's originally advertised name is saved in this variable",
  },
  {
    name: "remote.<name>.fetch",
    insertValue: "remote.{cursor}.fetch",
    description:
      'The default set of "refspec" for git-fetch[1]. See git-fetch[1]',
  },
  {
    name: "remote.<name>.followRemoteHEAD",
    insertValue: "remote.{cursor}.followRemoteHEAD",
    description:
      "When fetching this remote using its default refspec, this setting determines how to handle differences between the remote's HEAD and the local remotes/<name>/HEAD symbolic-ref",
  },
  {
    name: "remote.<name>.mirror",
    insertValue: "remote.{cursor}.mirror",
    description:
      "If true, pushing to this remote will automatically behave as if the `--mirror` option was given on the command line",
  },
  {
    name: "remote.<name>.negotiationInclude",
    insertValue: "remote.{cursor}.negotiationInclude",
    description:
      "When negotiating with this remote during git fetch, the client advertises a list of commits that exist locally",
  },
  {
    name: "remote.<name>.negotiationRestrict",
    insertValue: "remote.{cursor}.negotiationRestrict",
    description:
      'When negotiating with this remote during git fetch, restrict the commits advertised as "have" lines to only those reachable from refs matching the given patterns',
  },
  {
    name: "remote.<name>.partialclonefilter",
    insertValue: "remote.{cursor}.partialclonefilter",
    description:
      "The filter that will be applied when fetching from this promisor remote. Changing or clearing this value will only affect fetches for new commits. To fetch associated objects for commits already present in the local object database, use the `--refetch` option of git-fetch[1]",
  },
  {
    name: "remote.<name>.promisor",
    insertValue: "remote.{cursor}.promisor",
    description:
      "When set to true, this remote will be used to fetch promisor objects",
  },
  {
    name: "remote.<name>.proxy",
    insertValue: "remote.{cursor}.proxy",
    description:
      "For remotes that require curl (http, https and ftp), the URL to the proxy to use for that remote. Set to the empty string to disable proxying for that remote",
  },
  {
    name: "remote.<name>.proxyAuthMethod",
    insertValue: "remote.{cursor}.proxyAuthMethod",
    description:
      "For remotes that require curl (http, https and ftp), the method to use for authenticating against the proxy in use (probably set in `remote.<name>.proxy`). See `http.proxyAuthMethod`",
  },
  {
    name: "remote.<name>.prune",
    insertValue: "remote.{cursor}.prune",
    description:
      "When set to true, fetching from this remote by default will also remove any remote-tracking references that no longer exist on the remote (as if the `--prune` option was given on the command line). Overrides `fetch.prune` settings, if any",
  },
  {
    name: "remote.<name>.pruneTags",
    insertValue: "remote.{cursor}.pruneTags",
    description:
      "When set to true, fetching from this remote by default will also remove any local tags that no longer exist on the remote if pruning is activated in general via `remote.<name>.prune`, `fetch.prune` or `--prune`. Overrides `fetch.pruneTags` settings, if any",
  },
  {
    name: "remote.<name>.push",
    insertValue: "remote.{cursor}.push",
    description:
      'The default set of "refspec" for git-push[1]. See git-push[1]',
  },
  {
    name: "remote.<name>.pushurl",
    insertValue: "remote.{cursor}.pushurl",
    description: "The push URL of a remote repository. See git-push[1]",
  },
  {
    name: "remote.<name>.receivepack",
    insertValue: "remote.{cursor}.receivepack",
    description:
      "The default program to execute on the remote side when pushing. See option --receive-pack of git-push[1]",
  },
  {
    name: "remote.<name>.serverOption",
    insertValue: "remote.{cursor}.serverOption",
    description:
      "The default set of server options used when fetching from this remote",
  },
  {
    name: "remote.<name>.skipDefaultUpdate",
    insertValue: "remote.{cursor}.skipDefaultUpdate",
    description:
      "If true, this remote will be skipped by default when updating using git-fetch[1] or the `update` subcommand of git-remote[1]",
  },
  {
    name: "remote.<name>.skipFetchAll",
    insertValue: "remote.{cursor}.skipFetchAll",
    description:
      "If true, this remote will be skipped by default when updating using git-fetch[1] or the `update` subcommand of git-remote[1]",
  },
  {
    name: "remote.<name>.tagOpt",
    insertValue: "remote.{cursor}.tagOpt",
    description:
      "Setting this value to --no-tags disables automatic tag following when fetching from remote <name>. Setting it to --tags will fetch every tag from remote <name>, even if they are not reachable from remote branch heads. Passing these flags directly to git-fetch[1] can override this setting. See options --tags and --no-tags of git-fetch[1]",
  },
  {
    name: "remote.<name>.uploadpack",
    insertValue: "remote.{cursor}.uploadpack",
    description:
      "The default program to execute on the remote side when fetching. See option --upload-pack of git-fetch-pack[1]",
  },
  {
    name: "remote.<name>.url",
    insertValue: "remote.{cursor}.url",
    description:
      "The URL of a remote repository. See git-fetch[1] or git-push[1]",
  },
  {
    name: "remote.<name>.vcs",
    insertValue: "remote.{cursor}.vcs",
    description:
      "Setting this to a value <vcs> will cause Git to interact with the remote with the git-remote-<vcs> helper",
  },
  {
    name: "remote.pushDefault",
    description:
      "The remote to push to by default. Overrides `branch.<name>.remote` for all branches, and is overridden by `branch.<name>.pushRemote` for specific branches",
  },
  {
    name: "remotes.<group>",
    insertValue: "remotes.{cursor}",
    description:
      'The list of remotes which are fetched by "git remote update <group>". See git-remote[1]',
  },
  {
    name: "repack.cruftDepth",
    description:
      "Parameters used by git-pack-objects(1) when generating a cruft pack and the respective parameters are not given over the command line",
  },
  {
    name: "repack.cruftThreads",
    description:
      "Parameters used by git-pack-objects[1] when generating a cruft pack and the respective parameters are not given over the command line. See similarly named `pack.*` configuration variables for defaults and meaning",
  },
  {
    name: "repack.cruftWindow",
    description:
      "Parameters used by git-pack-objects(1) when generating a cruft pack and the respective parameters are not given over the command line",
  },
  {
    name: "repack.cruftWindowMemory",
    description:
      "Parameters used by git-pack-objects(1) when generating a cruft pack and the respective parameters are not given over the command line",
  },
  {
    name: "repack.midxMustContainCruft",
    description:
      "When set to true, git-repack(1) will unconditionally include cruft pack(s), if any, in the multi-pack index when invoked with --write-midx",
  },
  {
    name: "repack.midxNewLayerThreshold",
    description:
      "The minimum number of packs in the tip MIDX layer before those packs are considered as candidates for geometric repacking during git repack --write-midx=incremental",
  },
  {
    name: "repack.midxSplitFactor",
    description:
      "The factor used in the geometric merging condition when compacting incremental MIDX layers during git repack when invoked with the --write-midx=incremental option",
  },
  {
    name: "repack.packKeptObjects",
    description:
      "If set to true, makes `git repack` act as if `--pack-kept-objects` was passed. See git-repack[1] for details. Defaults to `false` normally, but `true` if a bitmap index is being written (either via `--write-bitmap-index` or `repack.writeBitmaps`)",
  },
  {
    name: "repack.updateServerInfo",
    description:
      "If set to false, git-repack[1] will not run git-update-server-info[1]. Defaults to true. Can be overridden when true by the `-n` option of git-repack[1]",
  },
  {
    name: "repack.useDeltaBaseOffset",
    description:
      'By default, git-repack[1] creates packs that use delta-base offset. If you need to share your repository with Git older than version 1.4.4, either directly or via a dumb protocol such as http, then you need to set this option to "false" and repack. Access from old Git versions over the native protocol are unaffected by this option',
  },
  {
    name: "repack.useDeltaIslands",
    description:
      "If set to true, makes `git repack` act as if `--delta-islands` was passed. Defaults to `false`",
  },
  {
    name: "repack.writeBitmaps",
    description:
      'When true, git will write a bitmap index when packing all objects to disk (e.g., when `git repack -a` is run). This index can speed up the "counting objects" phase of subsequent packs created for clones and fetches, at the cost of some disk space and extra time spent on the initial repack. This has no effect if multiple packfiles are created. Defaults to true on bare repos, false otherwise',
  },
  {
    name: "replay.refAction",
    description: "Specifies the default mode for handling reference updates",
  },
  {
    name: "rerere.autoUpdate",
    description:
      "When set to true, `git-rerere` updates the index with the resulting contents after it cleanly resolves conflicts using previously recorded resolution. Defaults to false",
  },
  {
    name: "rerere.enabled",
    description:
      'Activate recording of resolved conflicts, so that identical conflict hunks can be resolved automatically, should they be encountered again. By default, git-rerere[1] is enabled if there is an `rr-cache` directory under the `$GIT_DIR`, e.g. if "rerere" was previously used in the repository',
  },
  {
    name: "revert.reference",
    description:
      "Setting this variable to true makes `git revert` behave as if the `--reference` option is given",
  },
  {
    name: "safe.bareRepository",
    description:
      "Specifies which bare repositories Git will work with. The currently supported values are:",
  },
  {
    name: "safe.directory",
    description:
      "These config entries specify Git-tracked directories that are considered safe even if they are owned by someone other than the current user. By default, Git will refuse to even parse a Git config of a repository owned by someone else, let alone run its hooks, and this config setting allows users to specify exceptions, e.g. for intentionally shared repositories (see the `--shared` option in git-init[1])",
  },
  {
    name: "sendemail.<identity>.<config>",
    insertValue: "sendemail.{cursor}.<config>",
    description:
      "Identity-specific versions of the sendemail.<config> parameters found below, taking precedence over those when this identity is selected, through either the command-line or sendemail.identity",
  },
  {
    name: "sendemail.forbidSendmailVariables",
    description:
      'To avoid common misconfiguration mistakes, git-send-email[1] will abort with a warning if any configuration options for "sendmail" exist. Set this variable to bypass the check',
  },
  {
    name: "sendemail.identity",
    description:
      "A configuration identity. When given, causes values in the 'sendemail.<identity>' subsection to take precedence over values in the 'sendemail' section. The default identity is the value of `sendemail.identity`",
  },
  {
    name: "sendemail.signedoffcc",
    description: "Deprecated alias for `sendemail.signedoffbycc`",
    deprecated: true,
    hidden: true,
  },
  {
    name: "sendemail.smtpBatchSize",
    description:
      "Number of messages to be sent per connection, after that a relogin will happen. If the value is 0 or undefined, send all messages in one connection. See also the `--batch-size` option of git-send-email[1]",
  },
  {
    name: "sendemail.smtpEncryption",
    description:
      "See git-send-email[1] for description. Note that this setting is not subject to the 'identity' mechanism",
  },
  {
    name: "sendemail.smtpReloginDelay",
    description:
      "Seconds wait before reconnecting to smtp server. See also the `--relogin-delay` option of git-send-email[1]",
  },
  {
    name: "sendemail.smtpsslcertpath",
    description:
      "Path to ca-certificates (either a directory or a single file). Set it to an empty string to disable certificate verification",
  },
  {
    name: "sendemail.xmailer",
    description: "See git-send-email[1] for description",
  },
  {
    name: "sequence.editor",
    description:
      "Text editor used by `git rebase -i` for editing the rebase instruction file. The value is meant to be interpreted by the shell when it is used. It can be overridden by the `GIT_SEQUENCE_EDITOR` environment variable. When not configured the default commit message editor is used instead",
  },
  {
    name: "sendemail.<identity>.forbidSendmailVariables",
    insertValue: "sendemail.{cursor}.forbidSendmailVariables",
    description:
      'To avoid common misconfiguration mistakes, git-send-email[1] will abort with a warning if any configuration options for "sendmail" exist. Set this variable to bypass the check',
  },
  {
    name: "sendemail.<identity>.signedoffcc",
    insertValue: "sendemail.{cursor}.signedoffcc",
    description: "Deprecated alias for `sendemail.signedoffbycc`",
    deprecated: true,
    hidden: true,
  },
  {
    name: "sendemail.<identity>.smtpBatchSize",
    insertValue: "sendemail.{cursor}.smtpBatchSize",
    description:
      "Number of messages to be sent per connection, after that a relogin will happen. If the value is 0 or undefined, send all messages in one connection. See also the `--batch-size` option of git-send-email[1]",
  },
  {
    name: "sendemail.<identity>.smtpEncryption",
    insertValue: "sendemail.{cursor}.smtpEncryption",
    description:
      "See git-send-email[1] for description. Note that this setting is not subject to the 'identity' mechanism",
  },
  {
    name: "sendemail.<identity>.smtpReloginDelay",
    insertValue: "sendemail.{cursor}.smtpReloginDelay",
    description:
      "Seconds wait before reconnecting to smtp server. See also the `--relogin-delay` option of git-send-email[1]",
  },
  {
    name: "sendemail.<identity>.smtpsslcertpath",
    insertValue: "sendemail.{cursor}.smtpsslcertpath",
    description:
      "Path to ca-certificates (either a directory or a single file). Set it to an empty string to disable certificate verification",
  },
  {
    name: "sendemail.<identity>.xmailer",
    insertValue: "sendemail.{cursor}.xmailer",
    description: "See git-send-email[1] for description",
  },
  {
    name: "sendemail.aliasesFile",
    description:
      "To avoid typing long email addresses, point this to one or more email aliases files",
  },
  {
    name: "sendemail.aliasFileType",
    description: "Format of the file(s) specified in sendemail.aliasesFile",
  },
  {
    name: "sendemail.annotate",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.bcc",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.cc",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.ccCmd",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.chainReplyTo",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.confirm",
    description: "Sets the default for whether to confirm before sending",
  },
  {
    name: "sendemail.envelopeSender",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.from",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.headerCmd",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.imapSentFolder",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.mailmap",
    description:
      "If true, makes git-send-email(1) assume --mailmap, otherwise assume --no-mailmap",
  },
  {
    name: "sendemail.mailmap.blob",
    description:
      "Like sendemail.mailmap.file, but consider the value as a reference to a blob in the repository",
  },
  {
    name: "sendemail.mailmap.file",
    description:
      "The location of a git-send-email(1) specific augmenting mailmap file",
  },
  {
    name: "sendemail.multiEdit",
    description:
      "If true (default), a single editor instance will be spawned to edit files you have to edit (patches when --annotate is used, and the summary when --compose is used)",
  },
  {
    name: "sendemail.outlookidfix",
    description:
      "If true, makes git-send-email(1) assume --outlook-id-fix, and if false assume --no-outlook-id-fix",
  },
  {
    name: "sendemail.signedOffByCc",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.smtpDomain",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.smtpPass",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.smtpServer",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.smtpServerOption",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.smtpServerPort",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.smtpSSLClientCert",
    description:
      "Path to the client certificate file to present if requested by the server",
  },
  {
    name: "sendemail.smtpSSLClientKey",
    description:
      "Path to the client private key file that corresponds to the client certificate",
  },
  {
    name: "sendemail.smtpUser",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.suppressCc",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.suppressFrom",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.thread",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.to",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.toCmd",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.transferEncoding",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.useImapOnly",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sendemail.validate",
    description:
      "These configuration variables all provide a default for git-send-email(1) command-line options",
  },
  {
    name: "sequence.<identity>.editor",
    insertValue: "sequence.{cursor}.editor",
    description:
      "Text editor used by `git rebase -i` for editing the rebase instruction file. The value is meant to be interpreted by the shell when it is used. It can be overridden by the `GIT_SEQUENCE_EDITOR` environment variable. When not configured the default commit message editor is used instead",
  },
  {
    name: "showBranch.default",
    description:
      "The default set of branches for git-show-branch[1]. See git-show-branch[1]",
  },
  {
    name: "sideband.allowControlCharacters",
    description:
      "By default, control characters that are delivered via the sideband are masked, except ANSI color sequences",
  },
  {
    name: "sparse.expectFilesOutsideOfPatterns",
    description:
      "Typically with sparse checkouts, files not matching any sparsity patterns are marked with a SKIP_WORKTREE bit in the index and are missing from the working tree. Accordingly, Git will ordinarily check whether files with the SKIP_WORKTREE bit are in fact present in the working tree contrary to expectations. If Git finds any, it marks those paths as present by clearing the relevant SKIP_WORKTREE bits. This option can be used to tell Git that such present-despite-skipped files are expected and to stop checking for them",
  },
  {
    name: "splitIndex.maxPercentChange",
    description:
      "When the split index feature is used, this specifies the percent of entries the split index can contain compared to the total number of entries in both the split index and the shared index before a new shared index is written. The value should be between 0 and 100. If the value is 0 then a new shared index is always written, if it is 100 a new shared index is never written. By default the value is 20, so a new shared index is written if the number of entries in the split index would be greater than 20 percent of the total number of entries. See git-update-index[1]",
  },
  {
    name: "splitIndex.sharedIndexExpire",
    description:
      'When the split index feature is used, shared index files that were not modified since the time this variable specifies will be removed when a new shared index file is created. The value "now" expires all entries immediately, and "never" suppresses expiration altogether. The default value is "2.weeks.ago". Note that a shared index file is considered modified (for the purpose of expiration) each time a new split-index file is either created based on it or read from it. See git-update-index[1]',
  },
  {
    name: "ssh.variant",
    description:
      "By default, Git determines the command line arguments to use based on the basename of the configured SSH command (configured using the environment variable `GIT_SSH` or `GIT_SSH_COMMAND` or the config setting `core.sshCommand`). If the basename is unrecognized, Git will attempt to detect support of OpenSSH options by first invoking the configured SSH command with the `-G` (print configuration) option and will subsequently use OpenSSH options (if that is successful) or no options besides the host and remote command (if it fails)",
  },
  {
    name: "stash.index",
    description:
      "If this is set to true, git stash apply and git stash pop will behave as if --index was supplied",
  },
  {
    name: "stash.showIncludeUntracked",
    description:
      "If this is set to true, the `git stash show` command will show the untracked files of a stash entry. Defaults to false. See description of 'show' command in git-stash[1]",
  },
  {
    name: "stash.showPatch",
    description:
      "If this is set to true, the `git stash show` command without an option will show the stash entry in patch form. Defaults to false. See description of 'show' command in git-stash[1]",
  },
  {
    name: "stash.showStat",
    description:
      "If this is set to true, the `git stash show` command without an option will show diffstat of the stash entry. Defaults to true. See description of 'show' command in git-stash[1]",
  },
  {
    name: "status.aheadBehind",
    description:
      "Set to true to enable `--ahead-behind` and false to enable `--no-ahead-behind` by default in git-status[1] for non-porcelain status formats. Defaults to true",
  },
  {
    name: "status.branch",
    description:
      "Set to true to enable --branch by default in git-status[1]. The option --no-branch takes precedence over this variable",
  },
  {
    name: "status.compareBranches",
    description:
      "A space-separated list of branch comparison specifiers to use in git-status(1)",
  },
  {
    name: "status.displayCommentPrefix",
    description:
      "If set to true, git-status[1] will insert a comment prefix before each output line (starting with `core.commentChar`, i.e. `#` by default). This was the behavior of git-status[1] in Git 1.8.4 and previous. Defaults to false",
  },
  {
    name: "status.relativePaths",
    description:
      "By default, git-status[1] shows paths relative to the current directory. Setting this variable to `false` shows paths relative to the repository root (this was the default for Git prior to v1.5.4)",
  },
  {
    name: "status.renameLimit",
    description:
      "The number of files to consider when performing rename detection in git-status[1] and git-commit[1]. Defaults to the value of diff.renameLimit",
  },
  {
    name: "status.renames",
    description:
      'Whether and how Git detects renames in git-status[1] and git-commit[1] . If set to "false", rename detection is disabled. If set to "true", basic rename detection is enabled. If set to "copies" or "copy", Git will detect copies, as well. Defaults to the value of diff.renames',
  },
  {
    name: "status.short",
    description:
      "Set to true to enable --short by default in git-status[1]. The option --no-short takes precedence over this variable",
  },
  {
    name: "status.showStash",
    description:
      "If set to true, git-status[1] will display the number of entries currently stashed away. Defaults to false",
  },
  {
    name: "status.showUntrackedFiles",
    description:
      "By default, git-status[1] and git-commit[1] show files which are not currently tracked by Git. Directories which contain only untracked files, are shown with the directory name only. Showing untracked files means that Git needs to lstat() all the files in the whole repository, which might be slow on some systems. So, this variable controls how the commands displays the untracked files. Possible values are:",
  },
  {
    name: "status.submoduleSummary",
    description:
      "Defaults to false. If this is set to a non zero number or true (identical to -1 or an unlimited number), the submodule summary will be enabled and a summary of commits for modified submodules will be shown (see --summary-limit option of git-submodule[1]). Please note that the summary output command will be suppressed for all submodules when `diff.ignoreSubmodules` is set to 'all' or only for those submodules where `submodule.<name>.ignore=all`. The only exception to that rule is that status and commit will show staged submodule changes. To also view the summary for ignored submodules you can either use the --ignore-submodules=dirty command-line option or the 'git submodule summary' command, which shows a similar output but does not honor these settings",
  },
  {
    name: "submodule.<name>.active",
    insertValue: "submodule.{cursor}.active",
    description:
      "Boolean value indicating if the submodule is of interest to git commands. This config option takes precedence over the submodule.active config option. See gitsubmodules[7] for details",
  },
  {
    name: "submodule.<name>.branch",
    insertValue: "submodule.{cursor}.branch",
    description:
      "The remote branch name for a submodule, used by `git submodule update --remote`. Set this option to override the value found in the `.gitmodules` file. See git-submodule[1] and gitmodules[5] for details",
  },
  {
    name: "submodule.<name>.fetchRecurseSubmodules",
    insertValue: "submodule.{cursor}.fetchRecurseSubmodules",
    description:
      'This option can be used to control recursive fetching of this submodule. It can be overridden by using the --[no-]recurse-submodules command-line option to "git fetch" and "git pull". This setting will override that from in the gitmodules[5] file',
  },
  {
    name: "submodule.<name>.gitdir",
    insertValue: "submodule.{cursor}.gitdir",
    description: "This sets the gitdir path for submodule <name>",
  },
  {
    name: "submodule.<name>.ignore",
    insertValue: "submodule.{cursor}.ignore",
    description:
      'Defines under what circumstances "git status" and the diff family show a submodule as modified. When set to "all", it will never be considered modified (but it will nonetheless show up in the output of status and commit when it has been staged), "dirty" will ignore all changes to the submodules work tree and takes only differences between the HEAD of the submodule and the commit recorded in the superproject into account. "untracked" will additionally let submodules with modified tracked files in their work tree show up. Using "none" (the default when this option is not set) also shows submodules that have untracked files in their work tree as changed. This setting overrides any setting made in .gitmodules for this submodule, both settings can be overridden on the command line by using the "--ignore-submodules" option. The \'git submodule\' commands are not affected by this setting',
  },
  {
    name: "submodule.<name>.update",
    insertValue: "submodule.{cursor}.update",
    description:
      "The method by which a submodule is updated by 'git submodule update', which is the only affected command, others such as 'git checkout --recurse-submodules' are unaffected. It exists for historical reasons, when 'git submodule' was the only command to interact with submodules; settings like `submodule.active` and `pull.rebase` are more specific. It is populated by `git submodule init` from the gitmodules[5] file. See description of 'update' command in git-submodule[1]",
  },
  {
    name: "submodule.<name>.url",
    insertValue: "submodule.{cursor}.url",
    description:
      "The URL for a submodule. This variable is copied from the .gitmodules file to the git config via 'git submodule init'. The user can change the configured URL before obtaining the submodule via 'git submodule update'. If neither submodule.<name>.active or submodule.active are set, the presence of this variable is used as a fallback to indicate whether the submodule is of interest to git commands. See git-submodule[1] and gitmodules[5] for details",
  },
  {
    name: "submodule.active",
    description:
      "A repeated field which contains a pathspec used to match against a submodule's path to determine if the submodule is of interest to git commands. See gitsubmodules[7] for details",
  },
  {
    name: "submodule.alternateErrorStrategy",
    description:
      "Specifies how to treat errors with the alternates for a submodule as computed via `submodule.alternateLocation`. Possible values are `ignore`, `info`, `die`. Default is `die`. Note that if set to `ignore` or `info`, and if there is an error with the computed alternate, the clone proceeds as if no alternate was specified",
  },
  {
    name: "submodule.alternateLocation",
    description:
      "Specifies how the submodules obtain alternates when submodules are cloned. Possible values are `no`, `superproject`. By default `no` is assumed, which doesn't add references. When the value is set to `superproject` the submodule to be cloned computes its alternates location relative to the superprojects alternate",
  },
  {
    name: "submodule.fetchJobs",
    description:
      "Specifies how many submodules are fetched/cloned at the same time. A positive integer allows up to that number of submodules fetched in parallel. A value of 0 will give some reasonable default. If unset, it defaults to 1",
  },
  {
    name: "submodule.propagateBranches",
    description:
      "[EXPERIMENTAL] A boolean that enables branching support when using `--recurse-submodules` or `submodule.recurse=true`. Enabling this will allow certain commands to accept `--recurse-submodules` and certain commands that already accept `--recurse-submodules` will now consider branches. Defaults to false",
  },
  {
    name: "submodule.recurse",
    description:
      "A boolean indicating if commands should enable the `--recurse-submodules` option by default. Defaults to false",
  },
  {
    name: "tag.forceSignAnnotated",
    description:
      "A boolean to specify whether annotated tags created should be GPG signed. If `--annotate` is specified on the command line, it takes precedence over this option",
  },
  {
    name: "tag.gpgSign",
    description:
      'A boolean to specify whether all tags should be GPG signed. Use of this option when running in an automated script can result in a large number of tags being signed. It is therefore convenient to use an agent to avoid typing your gpg passphrase several times. Note that this option doesn\'t affect tag signing behavior enabled by "-u <keyid>" or "--local-user=<keyid>" options',
  },
  {
    name: "tag.sort",
    description:
      'This variable controls the sort ordering of tags when displayed by git-tag[1]. Without the "--sort=<value>" option provided, the value of this variable will be used as the default',
  },
  {
    name: "tar.umask",
    description:
      'This variable can be used to restrict the permission bits of tar archive entries. The default is 0002, which turns off the world write bit. The special value "user" indicates that the archiving user\'s umask will be used instead. See umask(2) and git-archive[1]',
  },
  {
    name: "trace2.configParams",
    description:
      'A comma-separated list of patterns of "important" config settings that should be recorded in the trace2 output. For example, `core.*,remote.*.url` would cause the trace2 output to contain events listing each configured remote. May be overridden by the `GIT_TRACE2_CONFIG_PARAMS` environment variable. Unset by default',
  },
  {
    name: "trace2.destinationDebug",
    description:
      "Boolean. When true Git will print error messages when a trace target destination cannot be opened for writing. By default, these errors are suppressed and tracing is silently disabled. May be overridden by the `GIT_TRACE2_DST_DEBUG` environment variable",
  },
  {
    name: "trace2.envVars",
    description:
      'A comma-separated list of "important" environment variables that should be recorded in the trace2 output. For example, `GIT_HTTP_USER_AGENT,GIT_CONFIG` would cause the trace2 output to contain events listing the overrides for HTTP user agent and the location of the Git configuration file (assuming any are set). May be overridden by the `GIT_TRACE2_ENV_VARS` environment variable. Unset by default',
  },
  {
    name: "trace2.eventBrief",
    description:
      "Boolean. When true `time`, `filename`, and `line` fields are omitted from event output. May be overridden by the `GIT_TRACE2_EVENT_BRIEF` environment variable. Defaults to false",
  },
  {
    name: "trace2.eventNesting",
    description:
      "Integer. Specifies desired depth of nested regions in the event output. Regions deeper than this value will be omitted. May be overridden by the `GIT_TRACE2_EVENT_NESTING` environment variable. Defaults to 2",
  },
  {
    name: "trace2.eventTarget",
    description:
      "This variable controls the event target destination. It may be overridden by the `GIT_TRACE2_EVENT` environment variable. The following table shows possible values",
  },
  {
    name: "trace2.maxFiles",
    description:
      "Integer. When writing trace files to a target directory, do not write additional traces if we would exceed this many files. Instead, write a sentinel file that will block further tracing to this directory. Defaults to 0, which disables this check",
  },
  {
    name: "trace2.normalBrief",
    description:
      "Boolean. When true `time`, `filename`, and `line` fields are omitted from normal output. May be overridden by the `GIT_TRACE2_BRIEF` environment variable. Defaults to false",
  },
  {
    name: "trace2.normalTarget",
    description:
      "This variable controls the normal target destination. It may be overridden by the `GIT_TRACE2` environment variable. The following table shows possible values",
  },
  {
    name: "trace2.perfBrief",
    description:
      "Boolean. When true `time`, `filename`, and `line` fields are omitted from PERF output. May be overridden by the `GIT_TRACE2_PERF_BRIEF` environment variable. Defaults to false",
  },
  {
    name: "trace2.perfTarget",
    description:
      "This variable controls the performance target destination. It may be overridden by the `GIT_TRACE2_PERF` environment variable. The following table shows possible values",
  },
  {
    name: "trailer.<key-alias>.cmd",
    insertValue: "trailer.{cursor}.cmd",
    description:
      "This option can be used to specify a shell command that will be called once to automatically add a trailer with the specified <key-alias>, and then called each time a --trailer <key-alias>=<value> argument is specified to modify the <value> of the trailer that this option would produce",
  },
  {
    name: "trailer.<key-alias>.command",
    insertValue: "trailer.{cursor}.command",
    description: "Deprecated in favor of trailer.<key-alias>.cmd",
  },
  {
    name: "trailer.<key-alias>.ifexists",
    insertValue: "trailer.{cursor}.ifexists",
    description:
      "This option takes the same values as the trailer.ifexists configuration variable and it overrides what is specified by that option for trailers with the specified <key-alias>",
  },
  {
    name: "trailer.<key-alias>.ifmissing",
    insertValue: "trailer.{cursor}.ifmissing",
    description:
      "This option takes the same values as the trailer.ifmissing configuration variable and it overrides what is specified by that option for trailers with the specified <key-alias>",
  },
  {
    name: "trailer.<key-alias>.key",
    insertValue: "trailer.{cursor}.key",
    description: "Defines a <key-alias> for the <key>",
  },
  {
    name: "trailer.<key-alias>.where",
    insertValue: "trailer.{cursor}.where",
    description:
      "This option takes the same values as the trailer.where configuration variable and it overrides what is specified by that option for trailers with the specified <key-alias>",
  },
  {
    name: "trailer.ifexists",
    description:
      "This option makes it possible to choose what action will be performed when there is already at least one trailer with the same <key> in the input",
  },
  {
    name: "trailer.ifmissing",
    description:
      "This option makes it possible to choose what action will be performed when there is not yet any trailer with the same <key> in the input",
  },
  {
    name: "trailer.separators",
    description:
      "This option tells which characters are recognized as trailer separators",
  },
  {
    name: "trailer.where",
    description: "This option tells where a new trailer will be added",
  },
  {
    name: "transfer.advertiseObjectInfo",
    description:
      "When true, the object-info capability is advertised by servers",
  },
  {
    name: "transfer.advertiseSID",
    description:
      "Boolean. When true, client and server processes will advertise their unique session IDs to their remote counterpart. Defaults to false",
  },
  {
    name: "transfer.bundleURI",
    description:
      "When true, local git clone commands will request bundle information from the remote server (if advertised) and download bundles before continuing the clone through the Git protocol",
  },
  {
    name: "transfer.credentialsInUrl",
    description:
      "A configured URL can contain plaintext credentials in the form `<protocol>://<user>:<password>@<domain>/<path>`. You may want to warn or forbid the use of such configuration (in favor of using git-credential[1]). This will be used on git-clone[1], git-fetch[1], git-push[1], and any other direct use of the configured URL",
  },
  {
    name: "transfer.fsckObjects",
    description:
      "When `fetch.fsckObjects` or `receive.fsckObjects` are not set, the value of this variable is used instead. Defaults to false",
  },
  {
    name: "transfer.hideRefs",
    description:
      "String(s) `receive-pack` and `upload-pack` use to decide which refs to omit from their initial advertisements. Use more than one definition to specify multiple prefix strings. A ref that is under the hierarchies listed in the value of this variable is excluded, and is hidden when responding to `git push` or `git fetch`. See `receive.hideRefs` and `uploadpack.hideRefs` for program-specific versions of this config",
  },
  {
    name: "transfer.unpackLimit",
    description:
      "When `fetch.unpackLimit` or `receive.unpackLimit` are not set, the value of this variable is used instead. The default value is 100",
  },
  {
    name: "uploadarchive.allowUnreachable",
    description:
      'If true, allow clients to use `git archive --remote` to request any tree, whether reachable from the ref tips or not. See the discussion in the "SECURITY" section of git-upload-archive[1] for more details. Defaults to `false`',
  },
  {
    name: "uploadpack.allowAnySHA1InWant",
    description:
      "Allow `upload-pack` to accept a fetch request that asks for any object at all. Defaults to `false`",
  },
  {
    name: "uploadpack.allowFilter",
    description:
      "If this option is set, `upload-pack` will support partial clone and partial fetch object filtering",
  },
  {
    name: "uploadpack.allowReachableSHA1InWant",
    description:
      'Allow `upload-pack` to accept a fetch request that asks for an object that is reachable from any ref tip. However, note that calculating object reachability is computationally expensive. Defaults to `false`. Even if this is false, a client may be able to steal objects via the techniques described in the "SECURITY" section of the gitnamespaces[7] man page; it\'s best to keep private data in a separate repository',
  },
  {
    name: "uploadpack.allowRefInWant",
    description:
      "If this option is set, `upload-pack` will support the `ref-in-want` feature of the protocol version 2 `fetch` command. This feature is intended for the benefit of load-balanced servers which may not have the same view of what OIDs their refs point to due to replication delay",
  },
  {
    name: "uploadpack.allowTipSHA1InWant",
    description:
      'When `uploadpack.hideRefs` is in effect, allow `upload-pack` to accept a fetch request that asks for an object at the tip of a hidden ref (by default, such a request is rejected). See also `uploadpack.hideRefs`. Even if this is false, a client may be able to steal objects via the techniques described in the "SECURITY" section of the gitnamespaces[7] man page; it\'s best to keep private data in a separate repository',
  },
  {
    name: "uploadpack.hideRefs",
    description:
      "This variable is the same as `transfer.hideRefs`, but applies only to `upload-pack` (and so affects only fetches, not pushes). An attempt to fetch a hidden ref by `git fetch` will fail. See also `uploadpack.allowTipSHA1InWant`",
  },
  {
    name: "uploadpack.keepAlive",
    description:
      "When `upload-pack` has started `pack-objects`, there may be a quiet period while `pack-objects` prepares the pack. Normally it would output progress information, but if `--quiet` was used for the fetch, `pack-objects` will output nothing at all until the pack data begins. Some clients and networks may consider the server to be hung and give up. Setting this option instructs `upload-pack` to send an empty keepalive packet every `uploadpack.keepAlive` seconds. Setting this option to 0 disables keepalive packets entirely. The default is 5 seconds",
  },
  {
    name: "uploadpack.packObjectsHook",
    description:
      "If this option is set, when `upload-pack` would run `git pack-objects` to create a packfile for a client, it will run this shell command instead. The `pack-objects` command and arguments it _would_ have run (including the `git pack-objects` at the beginning) are appended to the shell command. The stdin and stdout of the hook are treated as if `pack-objects` itself was run. I.e., `upload-pack` will feed input intended for `pack-objects` to the hook, and expects a completed packfile on stdout",
  },
  {
    name: "uploadpackfilter.<filter>.allow",
    insertValue: "uploadpackfilter.{cursor}.allow",
    description:
      "Explicitly allow or ban the object filter corresponding to `<filter>`, where `<filter>` may be one of: `blob:none`, `blob:limit`, `object:type`, `tree`, `sparse:oid`, or `combine`. If using combined filters, both `combine` and all of the nested filter kinds must be allowed. Defaults to `uploadpackfilter.allow`",
  },
  {
    name: "uploadpackfilter.allow",
    description:
      "Provides a default value for unspecified object filters (see: the below configuration variable). If set to `true`, this will also enable all filters which get added in the future. Defaults to `true`",
  },
  {
    name: "uploadpackfilter.tree.maxDepth",
    description:
      "Only allow `--filter=tree:<n>` when `<n>` is no more than the value of `uploadpackfilter.tree.maxDepth`. If set, this also implies `uploadpackfilter.tree.allow=true`, unless this configuration variable had already been set. Has no effect if unset",
  },
  {
    name: "url.<base>.insteadOf",
    insertValue: "url.{cursor}.insteadOf",
    description:
      "Any URL that starts with this value will be rewritten to start, instead, with <base>. In cases where some site serves a large number of repositories, and serves them with multiple access methods, and some users need to use different access methods, this feature allows people to specify any of the equivalent URLs and have Git automatically rewrite the URL to the best alternative for the particular user, even for a never-before-seen repository on the site. When more than one insteadOf strings match a given URL, the longest match is used",
  },
  {
    name: "url.<base>.pushInsteadOf",
    insertValue: "url.{cursor}.pushInsteadOf",
    description:
      "Any URL that starts with this value will not be pushed to; instead, it will be rewritten to start with <base>, and the resulting URL will be pushed to. In cases where some site serves a large number of repositories, and serves them with multiple access methods, some of which do not allow push, this feature allows people to specify a pull-only URL and have Git automatically use an appropriate URL to push, even for a never-before-seen repository on the site. When more than one pushInsteadOf strings match a given URL, the longest match is used. If a remote has an explicit pushurl, Git will ignore this setting for that remote",
  },
  {
    name: "user.email",
    description:
      "The user.name and user.email variables determine what ends up in the author and committer fields of commit objects",
  },
  {
    name: "user.name",
    description:
      "The user.name and user.email variables determine what ends up in the author and committer fields of commit objects",
  },
  {
    name: "user.signingKey",
    description:
      'If git-tag[1] or git-commit[1] is not selecting the key you want it to automatically when creating a signed tag or commit, you can override the default selection with this variable. This option is passed unchanged to gpg\'s --local-user parameter, so you may specify a key using any method that gpg supports. If gpg.format is set to `ssh` this can contain the path to either your private ssh key or the public key when ssh-agent is used. Alternatively it can contain a public key prefixed with `key::` directly (e.g.: "key::ssh-rsa XXXXXX identifier"). The private key needs to be available via ssh-agent. If not set git will call gpg.ssh.defaultKeyCommand (e.g.: "ssh-add -L") and try to use the first key available. For backward compatibility, a raw key which begins with "ssh-", such as "ssh-rsa XXXXXX identifier", is treated as "key::ssh-rsa XXXXXX identifier", but this form is deprecated; use the `key::` form instead',
  },
  {
    name: "user.useConfigOnly",
    description:
      "Instruct Git to avoid trying to guess defaults for `user.email` and `user.name`, and instead retrieve the values only from the configuration. For example, if you have multiple email addresses and would like to use a different one for each repository, then with this configuration option set to `true` in the global config along with a name, Git will prompt you to set up an email before making new commits in a newly cloned repository. Defaults to `false`",
  },
  {
    name: "versionsort.prereleaseSuffix",
    description:
      "Deprecated alias for `versionsort.suffix`. Ignored if `versionsort.suffix` is set",
    deprecated: true,
    hidden: true,
  },
  {
    name: "versionsort.suffix",
    description:
      'Even when version sort is used in git-tag[1], tagnames with the same base version but different suffixes are still sorted lexicographically, resulting e.g. in prerelease tags appearing after the main release (e.g. "1.0-rc1" after "1.0"). This variable can be specified to determine the sorting order of tags with different suffixes',
  },
  {
    name: "web.browser",
    description:
      "Specify a web browser that may be used by some commands. Currently only git-instaweb[1] and git-help[1] may use it",
  },
  {
    name: "worktree.guessRemote",
    description:
      'If no branch is specified and neither `-b` nor `-B` nor `--detach` is used, then `git worktree add` defaults to creating a new branch from HEAD. If `worktree.guessRemote` is set to true, `worktree add` tries to find a remote-tracking branch whose name uniquely matches the new branch name. If such a branch exists, it is checked out and set as "upstream" for the new branch. If no such match can be found, it falls back to creating a new branch from the current HEAD',
  },
  {
    name: "worktree.useRelativePaths",
    description:
      'Link worktrees using relative paths (when "true") or absolute paths (when "false")',
  },
];

const addOptions: Fig.Option[] = [
  {
    name: ["-n", "--dry-run"],
    description:
      "Don’t actually add the file(s), just show if they exist and/or will be ignored",
  },
  { name: ["-v", "--verbose"], description: "Be verbose" },
  {
    name: ["-f", "--force"],
    description: "Allow adding otherwise ignored files",
  },
  {
    name: ["-i", "--interactive"],
    description:
      "Add modified contents in the working tree interactively to the index. Optional path arguments may be supplied to limit operation to a subset of the working tree. See “Interactive mode” for details",
  },
  {
    name: ["-p", "--patch"],
    description:
      "Interactively choose hunks of patch between the index and the work tree and add them to the index. This gives the user a chance to review the difference before adding modified contents to the index",
  },
  {
    name: ["-U", "--unified"],
    description:
      "Generate diffs with <n> lines of context in interactive patch mode",
    args: {
      name: "n",
    },
  },
  {
    name: "--inter-hunk-context",
    description:
      "Show the context between diff hunks, up to <n> lines, in interactive patch mode",
    args: {
      name: "n",
    },
  },
  {
    name: ["-e", "--edit"],
    description:
      "Open the diff vs. the index in an editor and let the user edit it. After the editor was closed, adjust the hunk headers and apply the patch to the index",
  },
  {
    name: ["-u", "--update"],
    description:
      "Update the index just where it already has an entry matching <pathspec>. This removes as well as modifies index entries to match the working tree, but adds no new files",
  },
  {
    name: ["-A", "--all", "--no-ignore-removal"],
    description:
      "Update the index not only where the working tree has a file matching <pathspec> but also where the index already has an entry. This adds, modifies, and removes index entries to match the working tree",
  },
  {
    name: ["--no-all", "--ignore-removal"],
    description:
      "Update the index by adding new files that are unknown to the index and files modified in the working tree, but ignore files that have been removed from the working tree. This option is a no-op when no <pathspec> is used",
  },
  {
    name: ["-N", "--intent-to-add"],
    description:
      "Record only the fact that the path will be added later. An entry for the path is placed in the index with no content. This is useful for, among other things, showing the unstaged content of such files with git diff and committing them with git commit -a",
  },
  {
    name: "--refresh",
    description:
      "Don’t add the file(s), but only refresh their stat() information in the index",
  },
  {
    name: "--ignore-errors",
    description:
      "If some files could not be added because of errors indexing them, do not abort the operation, but continue adding the others. The command shall still exit with non-zero status. The configuration variable add.ignoreErrors can be set to true to make this the default behaviour",
  },
  {
    name: "--ignore-missing",
    description:
      "This option can only be used together with --dry-run. By using this option the user can check if any of the given files would be ignored, no matter if they are already present in the work tree or not",
  },
  {
    name: "--no-warn-embedded-repo",
    description:
      "By default, git add will warn when adding an embedded repository to the index without using git submodule add to create an entry in .gitmodules. This option will suppress the warning (e.g., if you are manually performing operations on submodules)",
  },
  {
    name: "--sparse",
    description:
      "Allow updating index entries outside of the sparse-checkout cone",
  },
  {
    name: "--renormalize",
    description:
      "Apply the 'clean' process freshly to all tracked files to forcibly add them again to the index. This is useful after changing core.autocrlf configuration or the text attribute in order to correct files added with wrong CRLF/LF line endings. This option implies -u",
  },
  {
    name: "--chmod",
    description:
      "Override the executable bit of the added files. The executable bit is only changed in the index, the files on disk are left unchanged",
    requiresSeparator: true,
    args: {
      suggestions: ["+x", "-x"],
    },
  },
  {
    name: "--pathspec-from-file",
    description:
      "Pathspec is passed in <file> instead of commandline args. If <file> is exactly - then standard input is used. Pathspec elements are separated by LF or CR/LF. Pathspec elements can be quoted as explained for the configuration variable core.quotePath (see git-config[1]). See also --pathspec-file-nul and global --literal-pathspecs",
    args: {
      name: "File",
      description: "File with pathspec",
      template: "filepaths",
    },
  },
  {
    name: "--pathspec-file-nul",
    description:
      "Only meaningful with --pathspec-from-file. Pathspec elements are separated with NUL character and all other characters are taken literally (including newlines and quotes)",
  },
  {
    name: "--auto-advance",
    description:
      "Auto advance to the next file when selecting hunks interactively",
  },
  {
    name: "--no-auto-advance",
    description: "Negate --auto-advance",
  },
  {
    name: "--",
    description:
      "This option can be used to separate command-line options from the list of files",
  },
  {
    name: "--resolved",
    description:
      "Update the index for unmerged paths matching <pathspec> where no conflict markers remain in the working tree",
  },
];

const configNameSuggestions: Fig.Suggestion[] = configSuggestions.map(
  (suggestion) => ({ ...suggestion, icon: "⚙️" })
);

const headSuggestions = [
  {
    name: "HEAD",
    icon: "🔻",
    description: "The most recent commit",
  },
  {
    name: "HEAD~<N>",
    description: "A specific number of commits",
    insertValue: "HEAD~",
  },
];

/** Git finds these commands as "git-<name>" on your PATH */
const optionalCommands: Record<string, Omit<Fig.Subcommand, "name">> = {
  open: {
    description: "Open in your browser",
    options: [
      {
        name: ["-c", "--commit"],
        description: "Open current commit",
      },
      {
        name: ["-i", "--issue"],
        description: "Open issues page",
      },
      {
        name: ["-s", "--suffix"],
        description: "Append this suffix",
        args: {
          name: "string",
        },
      },
      {
        name: ["-p", "--print"],
        description: "Just print the URL",
      },
    ],
  },
  recent: {
    description: "Show recent local branches",
    options: [
      {
        name: "-n",
        description: "Specify a number of branches to show",
        args: {
          name: "int",
        },
      },
    ],
  },
  flow: {
    description: "Extensions to follow Vincent Driessen's branching model",
    loadSpec: "git-flow",
  },
};

const daemonServices: Fig.Suggestion[] = [
  {
    name: "upload-pack",
    description:
      "This serves git fetch-pack and git ls-remote clients. It is enabled by default, but a repository can disable it by setting daemon.uploadpack configuration item to false",
  },
  {
    name: "upload-archive",
    description:
      "This serves git archive --remote. It is disabled by default, but a repository can enable it by setting daemon.uploadarch configuration item to true",
  },
  {
    name: "receive-pack",
    description:
      "This serves git send-pack clients, allowing anonymous push. It is disabled by default, as there is no authentication in the protocol (in other words, anybody can push anything into the repository, including removal of refs). This is solely meant for a closed LAN setting where everybody is friendly. This service can be enabled by setting daemon.receivepack configuration item to true",
  },
];

// Generated from git v2.56.1 Documentation/{diff,rev-list,pretty}-options.adoc
const diffOptions: Fig.Option[] = [
  { name: ["-p", "-u", "--patch"], description: "Generate patch" },
  {
    name: ["-s", "--no-patch"],
    description: "Suppress all output from the diff machinery",
  },
  {
    name: ["-U", "--unified"],
    description: "Generate diffs with <n> lines of context",
    args: { name: "n" },
  },
  {
    name: "--output",
    description: "Output to a specific file instead of stdout",
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "--output-indicator-new",
    description:
      "Specify the character used to indicate new, old or context lines in the generated patch",
    args: { name: "char" },
  },
  {
    name: "--output-indicator-old",
    description:
      "Specify the character used to indicate new, old or context lines in the generated patch",
    args: { name: "char" },
  },
  {
    name: "--output-indicator-context",
    description:
      "Specify the character used to indicate new, old or context lines in the generated patch",
    args: { name: "char" },
  },
  { name: "--raw", description: "Generate the diff in raw format" },
  { name: "--patch-with-raw", description: "Synonym for -p --raw" },
  {
    name: "--indent-heuristic",
    description:
      "Enable the heuristic that shifts diff hunk boundaries to make patches easier to read",
  },
  {
    name: "--no-indent-heuristic",
    description: "Disable the indent heuristic",
  },
  {
    name: "--minimal",
    description:
      "Spend extra time to make sure the smallest possible diff is produced",
  },
  {
    name: "--patience",
    description: 'Generate a diff using the "patience diff" algorithm',
  },
  {
    name: "--histogram",
    description: 'Generate a diff using the "histogram diff" algorithm',
  },
  {
    name: "--anchored",
    description: 'Generate a diff using the "anchored diff" algorithm',
    args: { name: "text" },
  },
  {
    name: "--diff-algorithm",
    description: "Choose a diff algorithm",
    args: { suggestions: ["patience", "minimal", "histogram", "myers"] },
  },
  {
    name: "--stat",
    description: "Generate a diffstat",
    requiresSeparator: true,
    args: { name: "width", isOptional: true },
  },
  {
    name: "--stat-width",
    description: "Generate diffstat with a given width",
    requiresSeparator: true,
    args: { name: "width" },
  },
  {
    name: "--stat-name-width",
    description: "Generate diffstat with a given name width",
    requiresSeparator: true,
    args: { name: "width" },
  },
  {
    name: "--stat-graph-width",
    description: "Generate diffstat with a given graph width",
    requiresSeparator: true,
    args: { name: "width" },
  },
  {
    name: "--stat-count",
    description: "Generate diffstat with limited lines",
    requiresSeparator: true,
    args: { name: "count" },
  },
  {
    name: "--compact-summary",
    description:
      'Output a condensed summary of extended header information such as file creations or deletions ("new" or "gone", optionally +l if it\'s a symlink) and mode changes (+x or -x for adding or removing executable bit respectively) in diffstat',
  },
  {
    name: "--numstat",
    description:
      "Similar to --stat, but shows number of added and deleted lines in decimal notation and pathname without abbreviation, to make it more machine friendly",
  },
  {
    name: "--shortstat",
    description:
      "Output only the last line of the --stat format containing total number of modified files, as well as number of added and deleted lines",
  },
  {
    name: ["-X", "--dirstat"],
    description:
      "Output the distribution of relative amount of changes for each sub-directory",
    requiresSeparator: true,
    args: { name: "param", isOptional: true },
  },
  { name: "--cumulative", description: "Synonym for --dirstat=cumulative" },
  {
    name: "--dirstat-by-file",
    description: "Synonym for --dirstat=files,<param>",
    requiresSeparator: true,
    args: { name: "param", isOptional: true },
  },
  {
    name: "--summary",
    description:
      "Output a condensed summary of extended header information such as creations, renames and mode changes",
  },
  { name: "--patch-with-stat", description: "Synonym for -p --stat" },
  {
    name: "-z",
    description:
      "When --raw, --numstat, --name-only or --name-status has been given, do not munge pathnames and use NULs as output field terminators",
  },
  {
    name: "--name-only",
    description:
      "Show only the name of each changed file in the post-image tree",
  },
  {
    name: "--name-status",
    description: "Show only the name(s) and status of each changed file",
  },
  {
    name: "--submodule",
    description: "Specify how differences in submodules are shown",
    requiresSeparator: true,
    args: { name: "format", isOptional: true },
  },
  {
    name: "--color",
    description: "Show colored diff",
    requiresSeparator: true,
    args: {
      name: "when",
      isOptional: true,
      suggestions: ["always", "never", "auto"],
    },
  },
  { name: "--no-color", description: "Turn off colored diff" },
  {
    name: "--color-moved",
    description: "Moved lines of code are colored differently",
    requiresSeparator: true,
    args: { name: "mode", isOptional: true },
  },
  { name: "--no-color-moved", description: "Turn off move detection" },
  {
    name: "--color-moved-ws",
    description:
      "This configures how whitespace is ignored when performing the move detection for --color-moved",
    args: { name: "mode" },
  },
  {
    name: "--no-color-moved-ws",
    description: "Do not ignore whitespace when performing move detection",
  },
  {
    name: "--word-diff",
    description: "Show word diff, using <mode> to delimit changed words",
    requiresSeparator: true,
    args: { name: "mode", isOptional: true },
  },
  {
    name: "--word-diff-regex",
    description:
      "Use <regex> to decide what a word is, instead of considering runs of non-whitespace to be a word",
    args: { name: "regex" },
  },
  {
    name: "--color-words",
    description:
      "Equivalent to --word-diff=color plus (if a regex was specified) --word-diff-regex=<regex>",
    requiresSeparator: true,
    args: { name: "regex", isOptional: true },
  },
  {
    name: "--no-renames",
    description:
      "Turn off rename detection, even when the configuration file gives the default to do so",
  },
  {
    name: "--rename-empty",
    description: "Whether to use empty blobs as rename source",
  },
  { name: "--no-rename-empty", description: "Negate --rename-empty" },
  {
    name: "--check",
    description:
      "Warn if changes introduce conflict markers or whitespace errors",
  },
  {
    name: "--ws-error-highlight",
    description:
      "Highlight whitespace errors in the context, old or new lines of the diff",
    args: { name: "kind" },
  },
  {
    name: "--full-index",
    description:
      'Instead of the first handful of characters, show the full pre- and post-image blob object names on the "index" line when generating patch format output',
  },
  {
    name: "--binary",
    description:
      "In addition to --full-index, output a binary diff that can be applied with git-apply",
  },
  {
    name: "--abbrev",
    description:
      "Instead of showing the full 40-byte hexadecimal object name in diff-raw format output and diff-tree header lines, show the shortest prefix that is at least <n> hexdigits long that uniquely refers the object",
    requiresSeparator: true,
    args: { name: "n", isOptional: true },
  },
  {
    name: ["-B", "--break-rewrites"],
    description:
      "Break complete rewrite changes into pairs of delete and create",
    requiresSeparator: true,
    args: { name: "n", isOptional: true },
  },
  {
    name: ["-M", "--find-renames"],
    description: "Detect renames",
    requiresSeparator: true,
    args: { name: "n", isOptional: true },
  },
  {
    name: ["-C", "--find-copies"],
    description: "Detect copies as well as renames",
    requiresSeparator: true,
    args: { name: "n", isOptional: true },
  },
  {
    name: "--find-copies-harder",
    description: "Use unmodified files as source to find copies",
  },
  {
    name: ["-D", "--irreversible-delete"],
    description:
      "Omit the preimage for deletes, i.e. print only the header but not the diff between the preimage and /dev/null",
  },
  {
    name: "-l",
    description:
      "Limit to cheap rename/copy detection if the number of rename/copy targets exceeds this value",
    args: { name: "num" },
  },
  {
    name: "--diff-filter",
    description:
      "Select only files that are Added (A), Copied (C), Deleted (D), Modified (M), Renamed (R), have their type (i.e. regular file, symlink, submodule, ...) changed (T), are Unmerged (U), are Unknown (X), or have had their pairing Broken (B). Lowercase letters exclude",
    requiresSeparator: true,
    args: { name: "ACDMRTUXB" },
  },
  {
    name: "-S",
    description:
      "Look for differences that change the number of occurrences of the specified <string> (i.e. addition/deletion) in a file",
    args: { name: "string" },
  },
  {
    name: "-G",
    description:
      "Look for differences whose patch text contains added/removed lines that match <regex>",
    args: { name: "regex" },
  },
  {
    name: "--find-object",
    description:
      "Look for differences that change the number of occurrences of the specified object",
    args: { name: "object-id" },
  },
  {
    name: "--pickaxe-all",
    description:
      "When -S or -G finds a change, show all the changes in that changeset, not just the files that contain the change in <string>",
  },
  {
    name: "--pickaxe-regex",
    description:
      "Treat the <string> given to -S as an extended POSIX regular expression to match",
  },
  {
    name: "-O",
    description: "Control the order in which files appear in the output",
    args: { name: "orderfile", template: "filepaths" },
  },
  {
    name: "--skip-to",
    description:
      "Discard the files before the named <file> from the output (i.e. 'skip to'), or move them to the end of the output (i.e. 'rotate to')",
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "--rotate-to",
    description:
      "Discard the files before the named <file> from the output (i.e. 'skip to'), or move them to the end of the output (i.e. 'rotate to')",
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "-R",
    description:
      "Swap two inputs; that is, show differences from index or on-disk file to tree contents",
  },
  {
    name: "--relative",
    description:
      "When run from a subdirectory of the project, it can be told to exclude changes outside the directory and show pathnames relative to it with this option",
    requiresSeparator: true,
    args: { name: "path", isOptional: true, template: "filepaths" },
  },
  { name: "--no-relative", description: "Negate --relative" },
  { name: ["-a", "--text"], description: "Treat all files as text" },
  {
    name: "--ignore-cr-at-eol",
    description:
      "Ignore carriage-return at the end of line when doing a comparison",
  },
  {
    name: "--ignore-space-at-eol",
    description: "Ignore changes in whitespace at EOL",
  },
  {
    name: ["-b", "--ignore-space-change"],
    description: "Ignore changes in amount of whitespace",
  },
  {
    name: ["-w", "--ignore-all-space"],
    description: "Ignore whitespace when comparing lines",
  },
  {
    name: "--ignore-blank-lines",
    description: "Ignore changes whose lines are all blank",
  },
  {
    name: ["-I", "--ignore-matching-lines"],
    description: "Ignore changes whose all lines match <regex>",
    args: { name: "regex" },
  },
  {
    name: "--inter-hunk-context",
    description:
      "Show the context between diff hunks, up to the specified <number> of lines, thereby fusing hunks that are close to each other",
    args: { name: "number" },
  },
  {
    name: ["-W", "--function-context"],
    description: "Show whole function as context lines for each change",
  },
  {
    name: "--exit-code",
    description: "Make the program exit with codes similar to diff(1)",
  },
  { name: "--quiet", description: "Disable all output of the program" },
  {
    name: "--ext-diff",
    description: "Allow an external diff helper to be executed",
  },
  { name: "--no-ext-diff", description: "Disallow external diff drivers" },
  {
    name: "--textconv",
    description:
      "Allow (or disallow) external text conversion filters to be run when comparing binary files",
  },
  { name: "--no-textconv", description: "Negate --textconv" },
  {
    name: "--ignore-submodules",
    description: "Ignore changes to submodules in the diff generation",
    requiresSeparator: true,
    args: {
      isOptional: true,
      suggestions: ["none", "untracked", "dirty", "all"],
    },
  },
  {
    name: "--src-prefix",
    description: 'Show the given source <prefix> instead of "a/"',
    args: { name: "prefix" },
  },
  {
    name: "--dst-prefix",
    description: 'Show the given destination <prefix> instead of "b/"',
    args: { name: "prefix" },
  },
  {
    name: "--no-prefix",
    description: "Do not show any source or destination prefix",
  },
  {
    name: "--default-prefix",
    description:
      'Use the default source and destination prefixes ("a/" and "b/")',
  },
  {
    name: "--line-prefix",
    description: "Prepend an additional <prefix> to every line of output",
    args: { name: "prefix" },
  },
  {
    name: "--ita-invisible-in-index",
    description: "Hide 'git add -N' entries from the index",
  },
  {
    name: "--ita-visible-in-index",
    description: "Treat 'git add -N' entries as real in the index",
  },
  {
    name: "--max-depth",
    description:
      "For each pathspec given on command line, descend at most <depth> levels of directories",
    args: { name: "depth" },
  },
];

const diffMergeOptions: Fig.Option[] = [
  {
    name: "-m",
    description: "Show diffs for merge commits in the default format",
  },
  { name: "-c", description: "Produce combined diff output for merge commits" },
  {
    name: "--cc",
    description: "Produce dense combined diff output for merge commits",
  },
  {
    name: "--dd",
    description:
      "Produce diff with respect to first parent for both merge and regular commits",
  },
  {
    name: "--remerge-diff",
    description: "Produce remerge-diff output for merge commits",
  },
  { name: "--no-diff-merges", description: "Synonym for --diff-merges=off" },
  {
    name: "--diff-merges",
    description: "Specify diff format to be used for merge commits",
    args: { name: "format" },
  },
  {
    name: "--combined-all-paths",
    description:
      "Cause combined diffs (used for merge commits) to list the name of the file from all parents",
  },
  { name: "-t", description: "Show the tree objects in the diff output" },
];

const revListOptions: Fig.Option[] = [
  {
    name: ["-n", "--max-count"],
    description:
      "Limit the output to the first <number> commits that would be shown",
    args: { name: "number" },
  },
  {
    name: "--max-count-oldest",
    description:
      "Limit the output to the last <number> commits that would be shown",
    args: { name: "number" },
  },
  {
    name: "--skip",
    description:
      "Skip <number> commits before starting to show the commit output",
    args: { name: "number" },
  },
  {
    name: "--since",
    description: "Show commits more recent than <date>",
    args: { name: "date" },
  },
  {
    name: "--after",
    description: "Show commits more recent than <date>",
    args: { name: "date" },
  },
  {
    name: "--since-as-filter",
    description: "Show all commits more recent than <date>",
    args: { name: "date" },
  },
  {
    name: "--until",
    description: "Show commits older than <date>",
    args: { name: "date" },
  },
  {
    name: "--before",
    description: "Show commits older than <date>",
    args: { name: "date" },
  },
  {
    name: "--author",
    description:
      "Limit the commits output to ones with author/committer header lines that match the <pattern> regular expression",
    args: { name: "pattern" },
  },
  {
    name: "--committer",
    description:
      "Limit the commits output to ones with author/committer header lines that match the <pattern> regular expression",
    args: { name: "pattern" },
  },
  {
    name: "--grep-reflog",
    description:
      "Limit the commits output to ones with reflog entries that match the <pattern> regular expression",
    args: { name: "pattern" },
  },
  {
    name: "--grep",
    description:
      "Limit the commits output to ones with a log message that matches the <pattern> regular expression",
    args: { name: "pattern" },
  },
  {
    name: "--all-match",
    description:
      "Limit the commits output to ones that match all given --grep, instead of ones that match at least one",
  },
  {
    name: "--invert-grep",
    description:
      "Limit the commits output to ones with a log message that do not match the <pattern> specified with --grep=<pattern>",
  },
  {
    name: ["-i", "--regexp-ignore-case"],
    description:
      "Match the regular expression limiting patterns without regard to letter case",
  },
  {
    name: "--basic-regexp",
    description:
      "Consider the limiting patterns to be basic regular expressions; this is the default",
  },
  {
    name: ["-E", "--extended-regexp"],
    description:
      "Consider the limiting patterns to be extended regular expressions instead of the default basic regular expressions",
  },
  {
    name: ["-F", "--fixed-strings"],
    description:
      "Consider the limiting patterns to be fixed strings (don't interpret pattern as a regular expression)",
  },
  {
    name: ["-P", "--perl-regexp"],
    description:
      "Consider the limiting patterns to be Perl-compatible regular expressions",
  },
  {
    name: "--remove-empty",
    description: "Stop when a given path disappears from the tree",
  },
  { name: "--merges", description: "Print only merge commits" },
  {
    name: "--no-merges",
    description: "Do not print commits with more than one parent",
  },
  {
    name: "--min-parents",
    description:
      "Show only commits which have at least (or at most) that many parent commits",
    args: { name: "number" },
  },
  {
    name: "--max-parents",
    description:
      "Show only commits which have at least (or at most) that many parent commits",
    args: { name: "number" },
  },
  {
    name: "--no-min-parents",
    description:
      "Show only commits which have at least (or at most) that many parent commits",
  },
  {
    name: "--no-max-parents",
    description:
      "Show only commits which have at least (or at most) that many parent commits",
  },
  {
    name: "--first-parent",
    description:
      "When finding commits to include, follow only the first parent commit upon seeing a merge commit",
  },
  {
    name: "--exclude-first-parent-only",
    description:
      "When finding commits to exclude (with a '^'), follow only the first parent commit upon seeing a merge commit",
  },
  {
    name: "--maximal-only",
    description:
      "Restrict the output commits to be those that are not reachable from any other commits in the revision range",
  },
  {
    name: "--not",
    description:
      "Reverses the meaning of the '^' prefix (or lack thereof) for all following revision specifiers, up to the next --not",
  },
  {
    name: "--all",
    description:
      "Pretend as if all the refs in refs/, along with HEAD, are listed on the command line as <commit>",
  },
  {
    name: "--branches",
    description:
      "Pretend as if all the refs in refs/heads are listed on the command line as <commit>",
    requiresSeparator: true,
    args: { name: "pattern", isOptional: true },
  },
  {
    name: "--tags",
    description:
      "Pretend as if all the refs in refs/tags are listed on the command line as <commit>",
    requiresSeparator: true,
    args: { name: "pattern", isOptional: true },
  },
  {
    name: "--remotes",
    description:
      "Pretend as if all the refs in refs/remotes are listed on the command line as <commit>",
    requiresSeparator: true,
    args: { name: "pattern", isOptional: true },
  },
  {
    name: "--glob",
    description:
      "Pretend as if all the refs matching shell glob <glob-pattern> are listed on the command line as <commit>",
    args: { name: "glob-pattern" },
  },
  {
    name: "--exclude",
    description:
      "Do not include refs matching <glob-pattern> that the next --all, --branches, --tags, --remotes, or --glob would otherwise consider",
    args: { name: "glob-pattern" },
  },
  {
    name: "--exclude-hidden",
    description:
      "Do not include refs that would be hidden by git-fetch, git-receive-pack or git-upload-pack by consulting the appropriate fetch.hideRefs, receive.hideRefs or uploadpack.hideRefs configuration along with transfer.hideRefs (see git-config(1))",
    args: { suggestions: ["fetch", "receive", "uploadpack"] },
  },
  {
    name: "--reflog",
    description:
      "Pretend as if all objects mentioned by reflogs are listed on the command line as <commit>",
  },
  {
    name: "--alternate-refs",
    description:
      "Pretend as if all objects mentioned as ref tips of alternate repositories were listed on the command line",
  },
  {
    name: "--single-worktree",
    description:
      "Examine only the current working tree with --all, --reflog and --indexed-objects",
  },
  {
    name: "--ignore-missing",
    description:
      "Upon seeing an invalid object name in the input, pretend as if the bad input was not given",
  },
  {
    name: "--bisect",
    description:
      "Pretend as if the bad bisection ref refs/bisect/bad was listed and as if it was followed by --not and the good bisection refs refs/bisect/good-* on the command line",
  },
  {
    name: "--stdin",
    description:
      "In addition to getting arguments from the command line, read them from standard input as well",
  },
  {
    name: "--cherry-mark",
    description:
      "Like --cherry-pick (see below) but mark equivalent commits with = rather than omitting them, and inequivalent ones with +",
  },
  {
    name: "--cherry-pick",
    description:
      "Omit any commit that introduces the same change as another commit on the other side'' when the set of commits are limited with symmetric difference",
  },
  {
    name: ["--left-only", "--right-only"],
    description:
      "List only commits on the respective side of a symmetric difference, i.e. only those which would be marked < resp. > by --left-right",
  },
  {
    name: "--cherry",
    description:
      "A synonym for --right-only --cherry-mark --no-merges; useful to limit the output to the commits on our side and mark those that have been applied to the other side of a forked history with git log --cherry upstream...mybranch, similar to git cherry upstream mybranch",
  },
  {
    name: ["-g", "--walk-reflogs"],
    description:
      "Instead of walking the commit ancestry chain, walk reflog entries from the most recent one to older ones",
  },
  {
    name: "--merge",
    description:
      "Show commits touching conflicted paths in the range HEAD...<other>, where <other> is the first existing pseudoref in MERGE_HEAD, CHERRY_PICK_HEAD, REVERT_HEAD or REBASE_HEAD",
  },
  { name: "--boundary", description: "Output excluded boundary commits" },
  {
    name: "--simplify-by-decoration",
    description: "Commits that are referred by some branch or tag are selected",
  },
  {
    name: "--show-pulls",
    description:
      "Include all commits from the default mode, but also any merge commits that are not TREESAME to the first parent but are TREESAME to a later parent",
  },
  {
    name: "--full-history",
    description: "Same as the default mode, but does not prune some history",
  },
  {
    name: "--dense",
    description:
      "Only the selected commits are shown, plus some to have a meaningful history",
  },
  {
    name: "--sparse",
    description: "All commits in the simplified history are shown",
  },
  {
    name: "--simplify-merges",
    description:
      "Additional option to --full-history to remove some needless merges from the resulting history, as there are no selected commits contributing to this merge",
  },
  {
    name: "--ancestry-path",
    description:
      "When given a range of commits to display (e.g. <commit1>..<commit2> or <commit2> ^<commit1>), and a commit <commit> in that range, only display commits in that range that are ancestors of <commit>, descendants of <commit>, or <commit> itself",
    requiresSeparator: true,
    args: {
      name: "commit",
      isOptional: true,
      generators: gitGenerators.commits,
    },
  },
  {
    name: "--date-order",
    description:
      "Show no parents before all of its children are shown, but otherwise show commits in the commit timestamp order",
  },
  {
    name: "--author-date-order",
    description:
      "Show no parents before all of its children are shown, but otherwise show commits in the author timestamp order",
  },
  {
    name: "--topo-order",
    description:
      "Show no parents before all of its children are shown, and avoid showing commits on multiple lines of history intermixed",
  },
  {
    name: "--reverse",
    description:
      "Output the commits chosen to be shown (see 'Commit Limiting' section above) in reverse order",
  },
  {
    name: "--no-walk",
    description:
      "Only show the given commits, but do not traverse their ancestors",
    requiresSeparator: true,
    args: { isOptional: true, suggestions: ["sorted", "unsorted"] },
  },
  { name: "--do-walk", description: "Overrides a previous --no-walk" },
  { name: "--relative-date", description: "Synonym for --date=relative" },
  {
    name: "--date",
    description:
      "Only takes effect for dates shown in human-readable format, such as when using --pretty",
    args: { name: "format" },
  },
  {
    name: "--parents",
    description:
      'Print also the parents of the commit (in the form "commit parent...")',
  },
  {
    name: "--children",
    description:
      'Print also the children of the commit (in the form "commit child...")',
  },
  {
    name: "--left-right",
    description:
      "Mark which side of a symmetric difference a commit is reachable from",
  },
  {
    name: "--graph",
    description:
      "Draw a text-based graphical representation of the commit history on the left hand side of the output",
  },
  {
    name: "--show-linear-break",
    description:
      "When --graph is not used, all history branches are flattened which can make it hard to see that the two consecutive commits do not belong to a linear branch",
    requiresSeparator: true,
    args: { name: "barrier", isOptional: true },
  },
  {
    name: "--graph-lane-limit",
    description:
      "When --graph is used, limit the number of graph lanes to be shown",
    args: { name: "n" },
  },
  {
    name: "--graph-indent",
    description:
      "When used with --graph, indent visual roots (commits with no parents or whose parents are not shown) to differentiate them from commits that are vertically adjacent but unrelated",
  },
  { name: "--no-graph-indent", description: "Negate --graph-indent" },
];

const revListObjectOptions: Fig.Option[] = [
  {
    name: "--max-age",
    description: "Limit the commits output to specified time range",
    args: { name: "timestamp" },
  },
  {
    name: "--min-age",
    description: "Limit the commits output to specified time range",
    args: { name: "timestamp" },
  },
  { name: "--quiet", description: "Don't print anything to standard output" },
  {
    name: "--disk-usage",
    description:
      "Suppress normal output; instead, print the sum of the bytes used for on-disk storage by the selected commits or objects",
    requiresSeparator: true,
    args: { name: "human", isOptional: true },
  },
  {
    name: "--use-bitmap-index",
    description:
      "Try to speed up the traversal using the pack bitmap index (if one is available)",
  },
  {
    name: "--progress",
    description: "Show progress reports on stderr as objects are considered",
    args: { name: "header" },
  },
  {
    name: "-z",
    description:
      "Instead of being newline-delimited, each outputted object and its accompanying metadata is delimited using NUL bytes",
  },
  {
    name: "--bisect",
    description:
      "Limit output to the one commit object which is roughly halfway between included and excluded commits",
  },
  {
    name: "--bisect-vars",
    description:
      "This calculates the same as --bisect, except that refs in refs/bisect/ are not used, and except that this outputs text ready to be eval'ed by the shell",
  },
  {
    name: "--bisect-all",
    description:
      "This outputs all the commit objects between the included and excluded commits, ordered by their distance to the included and excluded commits",
  },
  {
    name: "--objects",
    description:
      "Print the object IDs of any object referenced by the listed commits",
  },
  {
    name: "--in-commit-order",
    description: "Print tree and blob ids in order of the commits",
  },
  {
    name: "--objects-edge",
    description:
      'Similar to --objects, but also print the IDs of excluded commits prefixed with a "-" character',
  },
  {
    name: "--objects-edge-aggressive",
    description:
      "Similar to --objects-edge, but it tries harder to find excluded commits at the cost of increased time",
  },
  {
    name: "--indexed-objects",
    description:
      "Pretend as if all trees and blobs used by the index are listed on the command line",
  },
  {
    name: "--unpacked",
    description:
      "Only useful with --objects; print the object IDs that are not in packs",
  },
  {
    name: "--object-names",
    description:
      "Only useful with --objects; print the names of the object IDs that are found",
  },
  {
    name: "--no-object-names",
    description:
      "Only useful with --objects; does not print the names of the object IDs that are found",
  },
  {
    name: "--filter",
    description:
      "Only useful with one of the --objects*; omits objects (usually blobs) from the list of printed objects",
    args: { name: "filter-spec" },
  },
  {
    name: "--no-filter",
    description: "Turn off any previous --filter= argument",
  },
  {
    name: "--filter-provided-objects",
    description:
      "Filter the list of explicitly provided objects, which would otherwise always be printed even if they did not match any of the filters",
  },
  {
    name: "--filter-print-omitted",
    description:
      "Only useful with --filter=; prints a list of the objects omitted by the filter",
  },
  {
    name: "--missing",
    description:
      'A debug option to help with future "partial clone" development',
    args: { name: "missing-action" },
  },
  {
    name: "--missing-only",
    description:
      "When used together with --missing=print or --missing=print-info, suppress all output for present objects and print only the missing ones",
  },
  {
    name: "--exclude-promisor-objects",
    description:
      "(For internal use only.) Prefilter object traversal at promisor boundary",
  },
  {
    name: "--header",
    description:
      "Print the contents of the commit in raw-format; each record is separated with a NUL character",
  },
  {
    name: "--no-commit-header",
    description:
      'Suppress the header line containing "commit" and the object ID printed before the specified format',
  },
  {
    name: "--commit-header",
    description: "Overrides a previous --no-commit-header",
  },
  { name: "--timestamp", description: "Print the raw commit timestamp" },
  {
    name: "--count",
    description:
      "Print a number stating how many commits would have been listed, and suppress all other output",
  },
];

const prettyOptions: Fig.Option[] = [
  {
    name: "--pretty",
    description:
      "Pretty-print the contents of the commit logs in a given format, where '<format>' can be one of oneline, short, medium, full, fuller, reference, email, raw, format:<string> and tformat:<string>",
    requiresSeparator: true,
    args: { name: "format", isOptional: true },
  },
  {
    name: "--format",
    description:
      "Pretty-print the contents of the commit logs in a given format, where '<format>' can be one of oneline, short, medium, full, fuller, reference, email, raw, format:<string> and tformat:<string>",
    args: { name: "format" },
  },
  {
    name: "--abbrev-commit",
    description:
      "Instead of showing the full 40-byte hexadecimal commit object name, show a prefix that names the object uniquely",
  },
  {
    name: "--no-abbrev-commit",
    description: "Show the full 40-byte hexadecimal commit object name",
  },
  {
    name: "--oneline",
    description: "Shorthand for --pretty=oneline --abbrev-commit",
  },
  {
    name: "--encoding",
    description:
      "Commit objects record the character encoding used for the log message in their encoding header; this option can be used to tell the command to re-code the commit log message in the encoding preferred by the user",
    args: { name: "encoding" },
  },
  {
    name: "--expand-tabs",
    description:
      "Perform a tab expansion (replace each tab with enough spaces to fill to the next display column that is a multiple of <n>) in the log message before showing it in the output",
    requiresSeparator: true,
    args: { name: "n", isOptional: true },
  },
  { name: "--no-expand-tabs", description: "Negate --expand-tabs" },
  {
    name: "--notes",
    description:
      "Show the notes (see git-notes(1)) that annotate the commit, when showing the commit log message",
    requiresSeparator: true,
    args: { name: "ref", isOptional: true },
  },
  { name: "--no-notes", description: "Do not show notes" },
  {
    name: "--show-notes-by-default",
    description:
      "Show the default notes unless options for displaying specific notes are given",
  },
  {
    name: ["--show-notes", "--standard-notes"],
    description: "Deprecated: use --notes instead",
    requiresSeparator: true,
    args: { name: "ref", isOptional: true },
    deprecated: true,
  },
  {
    name: "--no-standard-notes",
    description: "Deprecated: use --no-notes instead",
    deprecated: true,
  },
  {
    name: "--show-signature",
    description:
      "Check the validity of a signed commit object by passing the signature to gpg --verify and show the output",
  },
];

const optionNames = (option: Fig.Option): string[] => [option.name].flat();

/** Append the shared options, minus the names "own" already uses and the "skip" names the command does not accept */
const withShared = (
  own: Fig.Option[],
  shared: Fig.Option[],
  skip: string[] = []
): Fig.Option[] => {
  const taken = new Set([...own.flatMap(optionNames), ...skip]);
  const extra = shared.flatMap((option) => {
    const names = optionNames(option).filter((name) => !taken.has(name));
    names.forEach((name) => taken.add(name));
    if (names.length === 0) return [];
    return [{ ...option, name: names.length === 1 ? names[0] : names }];
  });
  return [...own, ...extra];
};

const completionSpec: Fig.Spec = {
  name: "git",
  description: "Distributed version control system",
  generateSpec: async (_, executeShellCommand) => {
    const { stdout } = await executeShellCommand({
      command: "git",
      args: ["help", "-a"],
    });
    const lines = stdout.trim().split("\n");
    const start = lines.findIndex((val) => val.match(/external commands/i));
    const commands: string[] = [];
    for (let i = start + 1; i < lines.length; i += 1) {
      const line = lines[i].trim();
      if (!line) {
        break;
      }
      const command = line.split(/\s+/)[0];
      commands.push(command);
    }
    return {
      name: "git",
      subcommands: commands.map((name) => ({
        name,
        ...(optionalCommands[name] ?? { description: `Run git-${name}` }),
      })),
    };
  },
  args: {
    name: "alias",
    description: "Custom user defined git alias",
    parserDirectives: {
      alias: async (token, exec) => {
        const { stdout, status } = await exec({
          command: "git",
          args: ["config", "--get", `alias.${token}`],
        });
        if (status !== 0) {
          throw new Error("Failed parsing alias");
        }
        return stdout;
      },
    },
    isOptional: true,
    generators: gitGenerators.aliases,
  },
  options: [
    {
      name: ["-v", "--version"],
      description: "Output version",
    },
    {
      name: ["-h", "--help"],
      description: "Output help",
    },
    {
      name: "-C",
      args: {
        name: "path",
        template: "folders",
      },
      description: "Run as if git was started in <path>",
    },
    {
      name: "-c",
      insertValue: "-c {cursor}",
      description: "Pass a config parameter to the command",
      args: {
        name: "name=value",
      },
    },
    {
      name: "--exec-path",
      args: {
        name: "path",
        isOptional: true,
        template: "folders",
      },
      description: "Get or set GIT_EXEC_PATH for core Git programs",
    },
    {
      name: "--html-path",
      description: "Print Git’s HTML documentation path",
    },
    {
      name: "--man-path",
      description: "Print the manpath for this version of Git",
    },
    {
      name: "--info-path",
      description: "Print the info path documenting this version of Git",
    },
    {
      name: ["-p", "--paginate"],
      description: "Pipe output into `less` or custom $PAGER",
    },
    {
      name: ["-P", "--no-pager"],
      description: "Do not pipe Git output into a pager",
    },
    {
      name: "--config-env",
      description:
        "Like -c <name>=<value>, give configuration variable <name> a value taken from the environment variable <envvar>",
      args: {
        name: "name=envvar",
      },
    },
    {
      name: "--no-lazy-fetch",
      description:
        "Do not fetch missing objects from the promisor remote on demand",
    },
    {
      name: "--no-advice",
      description: "Disable all advice hints from being printed",
    },
    {
      name: "--literal-pathspecs",
      description:
        "Treat pathspecs literally (i.e. no globbing, no pathspec magic)",
    },
    {
      name: "--glob-pathspecs",
      description: 'Add "glob" magic to all pathspec',
    },
    {
      name: "--noglob-pathspecs",
      description: 'Add "literal" magic to all pathspec',
    },
    {
      name: "--icase-pathspecs",
      description: 'Add "icase" magic to all pathspec',
    },
    {
      name: "--attr-source",
      description: "Read gitattributes from <tree-ish> instead of the worktree",
      args: {
        name: "tree-ish",
        generators: gitGenerators.treeish,
      },
    },
    {
      name: "--list-cmds",
      description: "List commands by group (internal/experimental)",
      hidden: true,
      args: {
        name: "group",
        suggestions: [
          "builtins",
          "parseopt",
          "deprecated",
          "main",
          "others",
          "nohelpers",
          "alias",
          "config",
        ],
      },
    },
    {
      name: "--no-replace-objects",
      description: "Do not use replacement refs",
    },
    {
      name: "--no-optional-locks",
      description: "Do not perform optional operations that require lock files",
    },
    {
      name: "--bare",
      description: "Treat the repository as a bare repository",
    },
    {
      name: "--git-dir",
      args: {
        name: "path",
        template: "folders",
      },
      description: "Set the path to the repository dir (`.git`)",
    },
    {
      name: "--work-tree",
      args: {
        name: "path",
        template: "folders",
      },
      description: "Set working tree path",
    },
    {
      name: "--namespace",
      args: {
        name: "name",
      },
      description: "Set the Git namespace",
    },
  ],
  subcommands: [
    {
      name: "archive",
      description: "Create an archive of files from a named tree",
      args: [
        {
          name: "tree-ish",
          generators: gitGenerators.treeish,
        },
        {
          name: "path",
          template: "filepaths",
          isVariadic: true,
          isOptional: true,
        },
      ],
      options: [
        {
          name: "--format",
          description: "Archive format",
          args: {
            name: "fmt",
            suggestions: ["tar", "zip"],
          },
        },
        {
          name: "--prefix",
          description: "Prepend prefix to each pathname in the archive",
          args: {
            name: "prefix",
          },
        },
        {
          name: "--add-file",
          description: "Add untracked file to archive",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: ["-o", "--output"],
          description: "Write the archive to this file",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--add-virtual-file",
          description:
            "Add the specified contents to the archive as a file at <path>",
          args: {
            name: "path:content",
          },
        },
        {
          name: "--mtime",
          description: "Set modification time of archive entries",
          args: {
            name: "time",
          },
        },
        {
          name: "--worktree-attributes",
          description: "Read .gitattributes in working directory",
        },
        {
          name: ["-v", "--verbose"],
          description: "Report archived files on stderr",
        },
        {
          name: "-NUM",
          insertValue: "-",
          description: "Set compression level",
        },
        {
          name: ["-l", "--list"],
          description: "List supported archive formats",
        },
        {
          name: "--remote",
          description: "Retrieve the archive from remote repository <repo>",
          args: {
            name: "repo",
          },
        },
        {
          name: "--exec",
          description: "Path to the remote git-upload-archive command",
          args: {
            name: "command",
          },
        },
      ],
    },
    {
      name: "blame",
      args: {
        name: "file",
        template: "filepaths",
      },
      options: [
        {
          name: "--incremental",
          description: "Show blame entries as we find them, incrementally",
        },
        {
          name: "-b",
          description:
            "Do not show object names of boundary commits (Default: off)",
        },
        {
          name: "--root",
          description: "Do not treat root commits as boundaries (Default: off)",
        },
        {
          name: "--show-stats",
          description: "Show work cost statistics",
        },
        {
          name: "--progress",
          description: "Force progress reporting",
        },
        {
          name: "--score-debug",
          description: "Show output score for blame entries",
        },
        {
          name: ["-f", "--show-name"],
          description: "Show original filename (Default: auto)",
        },
        {
          name: ["-n", "--show-number"],
          description: "Show original linenumber (Default: off)",
        },
        {
          name: ["-p", "--porcelain"],
          description: "Show in a format designed for machine consumption",
        },
        {
          name: "--line-porcelain",
          description: "Show porcelain format with per-line commit information",
        },
        {
          name: "-c",
          description:
            "Use the same output mode as git-annotate (Default: off)",
        },
        {
          name: "-t",
          description: "Show raw timestamp (Default: off)",
        },
        {
          name: "-l",
          description: "Show long commit SHA1 (Default: off)",
        },
        {
          name: "-s",
          description: "Suppress author name and timestamp (Default: off)",
        },
        {
          name: ["-e", "--show-email"],
          description: "Show author email instead of name (Default: off)",
        },
        {
          name: "-w",
          description: "Ignore whitespace differences",
        },
        {
          name: "--ignore-rev",
          description: "Ignore <rev> when blaming",
          args: {
            name: "rev",
            generators: gitGenerators.revs,
          },
        },
        {
          name: "--ignore-revs-file",
          description: "Ignore revisions from <file>",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--color-lines",
          description:
            "Color redundant metadata from previous line differently",
        },
        { name: "--color-by-age", description: "Color lines by age" },
        {
          name: "--minimal",
          description: "Spend extra cycles to find better match",
        },
        {
          name: "-S",
          description:
            "Use revisions from <file> instead of calling git-rev-list",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--contents",
          description: "Use <file>'s contents as the final image",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "-C",
          insertValue: "-C{cursor}",
          description: "Find line copies within and across files",
        },
        {
          name: "-M",
          insertValue: "-M{cursor}",
          description: "Find line movements within and across files",
        },
        {
          name: "-L",
          description:
            "Process only line range <start>,<end> or function :<funcname>",
          args: {
            name: "start,end",
          },
        },
        {
          name: "--abbrev",
          requiresSeparator: true,
          description: "Use <n> digits to display object names",
          args: {
            name: "n",
            isOptional: true,
          },
        },
        {
          name: "--diff-algorithm",
          description: "Choose a diff algorithm",
          args: {
            name: "algorithm",
            suggestions: ["patience", "minimal", "histogram", "myers"],
          },
        },
        {
          name: "--reverse",
          description: "Walk history forward instead of backward",
          args: { name: "start" },
        },
        {
          name: "--first-parent",
          description:
            "Follow only the first parent commit upon seeing a merge commit",
        },
        {
          name: "--encoding",
          description:
            "Specify the encoding used to output author names and commit summaries",
          args: { name: "encoding" },
        },
        {
          name: "--date",
          description: "Specify the format used to output dates",
          args: { name: "format" },
        },
        { name: "--no-progress", description: "Negate --progress" },
      ],
    },
    {
      name: "commit",
      description: "Record changes to the repository",
      args: {
        name: "pathspec",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: ["-m", "--message"],
          // insertValue: "-m '{cursor}'",
          description: "Use the given message as the commit message",
          args: {
            name: "message",
            generators: ai({
              name: "git commit -m",
              prompt: async ({ executeCommand }) => {
                const { stdout } = await executeCommand({
                  command: "git",
                  args: [
                    "log",
                    "--pretty=format:%s",
                    "--abbrev-commit",
                    "--max-count=20",
                  ],
                });

                return (
                  'Generate a git commit message summary based on this git diff, the "summary" must be no more ' +
                  "than 70-75 characters, and it must describe both what the patch changes, as well as why the " +
                  `patch might be necessary.\n\nHere are some examples from the repo:\n${stdout}`
                );
              },
              message: async ({ executeCommand }) =>
                (
                  await executeCommand({
                    command: "git",
                    args: ["diff", "--staged"],
                  })
                ).stdout,
              splitOn: "\n",
            }),
          },
        },
        {
          name: ["-a", "--all"],
          description: "Stage all modified and deleted paths",
        },
        {
          name: "-am",
          insertValue: "-am '{cursor}'",
          description: "Stage all and use given text as commit message",
          args: {
            name: "message",
          },
        },
        {
          name: ["-v", "--verbose"],
          description: "Show unified diff of all file changes",
        },
        {
          name: ["-p", "--patch"],
          description:
            "Use the interactive patch selection interface to chose which changes to commi",
        },
        {
          name: "--interactive",
          description: "Interactively add files to the index before committing",
        },
        {
          name: ["-U", "--unified"],
          description:
            "Generate diffs with <n> lines of context in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: "--inter-hunk-context",
          description:
            "Show the context between diff hunks, up to <n> lines, in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: ["-C", "--reuse-message"],
          description:
            "Take an existing commit object, and reuse the log message and the authorship",
          args: {
            name: "commit",
            generators: gitGenerators.commits,
          },
        },
        {
          name: ["-c", "--reedit-message"],
          description:
            "Like -C, but with -c the editor is invoked, so that the user can further edit",
          args: {
            name: "commit",
            generators: gitGenerators.commits,
          },
        },
        {
          name: "--fixup",
          description:
            "Construct a commit message for use with rebase --autosquash. The commit messa",
          args: {
            name: "commit",
            generators: gitGenerators.commits,
          },
        },
        {
          name: "--squash",
          description:
            "Construct a commit message for use with rebase --autosquash. The commit messa",
          args: {
            name: "commit",
            generators: gitGenerators.commits,
          },
        },
        {
          name: "--reset-author",
          description:
            "When used with -C/-c/--amend options, or when committing after a conflicting",
        },
        {
          name: "--short",
          description:
            "When doing a dry-run, give the output in the short-format. See git-status[1]",
        },
        {
          name: "--branch",
          description: "Show the branch and tracking info even in short-format",
        },
        {
          name: "--porcelain",
          description:
            "When doing a dry-run, give the output in a porcelain-ready format. See git-st",
        },
        {
          name: "--long",
          description:
            "When doing a dry-run, give the output in the long-format. Implies --dry-run",
        },
        {
          name: ["-z", "--null"],
          description:
            "When showing short or porcelain status output, print the filename verbatim an",
        },
        {
          name: ["-F", "--file"],
          description:
            "Take the commit message from the given file. Use - to read the message from t",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--author",
          description:
            "Override the commit author. Specify an explicit author using the standard A U",
          args: {
            name: "author",
          },
        },
        {
          name: "--date",
          description: "Override the author date used in the commit",
          args: {
            name: "date",
          },
        },
        {
          name: ["-t", "--template"],
          description:
            "When editing the commit message, start the editor with the contents in the gi",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: ["-s", "--signoff"],
          description:
            "Add a Signed-off-by trailer by the committer at the end of the commit log mes",
        },
        {
          name: "--no-signoff",
          description:
            "Don't add a Signed-off-by trailer by the committer at the end of the commit l",
        },
        {
          name: "--trailer",
          description: "Add a custom trailer to the commit message",
          isRepeatable: true,
          args: {
            name: "token[(=|:)value]",
          },
        },
        {
          name: ["-n", "--no-verify"],
          description:
            "This option bypasses the pre-commit and commit-msg hooks. See also githooks[5]",
        },
        {
          name: "--allow-empty",
          description:
            "Usually recording a commit that has the exact same tree as its sole parent co",
        },
        {
          name: "--allow-empty-message",
          description:
            "Like --allow-empty this command is primarily for use by foreign SCM interface",
        },
        {
          name: "--cleanup",
          description:
            "This option determines how the supplied commit message should be cleaned up b",
          args: {
            name: "mode",
            description:
              "Determines how the supplied commit messaged should be cleaned up before committing",
            suggestions: [
              {
                name: "strip",
                description:
                  "Strip leading and trailing empty lines, trailing whitepace, commentary and collapse consecutive empty lines",
              },
              {
                name: "whitespace",
                description: "Same as strip except #commentary is not removed",
              },
              {
                name: "verbatim",
                description: "Do not change the message at all",
              },
              {
                name: "scissors",
                description:
                  "Same as whitespace except that everything from (and including) the line found below is truncated",
              },
              {
                name: "default",
                description:
                  "Same as strip if the message is to be edited. Otherwise whitespace",
              },
            ],
          },
        },
        {
          name: ["-e", "--edit"],
          description:
            "The message taken from file with -F, command line with -m, and from commit ob",
        },
        {
          name: "--no-edit",
          description:
            "Use the selected commit message without launching an editor. For example, git",
        },
        {
          name: "--amend",
          description:
            "Replace the tip of the current branch by creating a new commit. The recorded",
        },
        {
          name: "--no-post-rewrite",
          description: "Bypass the post-rewrite hook",
        },
        {
          name: ["-i", "--include"],
          description:
            "Before making a commit out of staged contents so far, stage the contents of p",
        },
        {
          name: ["-o", "--only"],
          description:
            "Make a commit by taking the updated working tree contents of the paths specif",
        },
        {
          name: "--pathspec-from-file",
          description:
            "Pathspec is passed in instead of commandline args. If is exactly - then stand",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--pathspec-file-nul",
          description:
            "Only meaningful with --pathspec-from-file. Pathspec elements are separated wi",
        },
        {
          name: ["-u", "--untracked-files"],
          description:
            "Show untracked files. The mode parameter is optional (defaults to all), and i",
          args: {
            name: "mode",
            suggestions: ["no", "normal", "all"],
            isOptional: true,
          },
        },
        {
          name: ["-q", "--quiet"],
          description: "Suppress commit summary message",
        },
        {
          name: "--dry-run",
          description:
            "Do not create a commit, but show a list of paths that are to be committed, pa",
        },
        {
          name: "--status",
          description:
            "Include the output of git-status[1] in the commit message template when using",
        },
        {
          name: "--no-status",
          description:
            "Do not include the output of git-status[1] in the commit message template whe",
        },
        {
          name: ["-S", "--gpg-sign"],
          description:
            "GPG-sign commits. The keyid argument is optional and defaults to the committe",
          args: {
            name: "keyid",
            isOptional: true,
          },
        },
        {
          name: "--no-gpg-sign",
          description: "Dont GPG-sign commits",
        },
        {
          name: "--",
          description: "Do not interpret any more arguments as options",
        },
        {
          name: "--verify",
          description:
            "Negate --no-verify (run the pre-commit and commit-msg hooks)",
        },
      ],
    },
    {
      name: "config",
      description: "Get and set repository or global options",
      subcommands: [
        {
          name: "list",
          description:
            "List all variables set in config file, along with their values",
          options: [
            {
              name: "--includes",
              description:
                "Respect include.* directives in config files when looking up values",
            },
            { name: "--no-includes", description: "Negate --includes" },
          ],
        },
        {
          name: "get",
          description: "Emits the value of the specified key",
          args: { name: "name", suggestions: configNameSuggestions },
          options: [
            {
              name: "--all",
              description: "Return all values for a multi-valued key",
            },
            {
              name: "--regexp",
              description: "Interpret the name as a regular expression",
            },
            {
              name: "--value",
              description: "Match only against <pattern>",
              args: { name: "pattern" },
            },
            {
              name: "--fixed-value",
              description:
                "When used with --value=<pattern>, treat <pattern> as an exact string instead of a regular expression",
            },
            {
              name: "--url",
              description:
                "Return the value for <section>.<URL>.<key> whose <URL> part matches the given URL best",
              args: { name: "URL" },
            },
            {
              name: "--includes",
              description:
                "Respect include.* directives in config files when looking up values",
            },
            { name: "--no-includes", description: "Negate --includes" },
            {
              name: "--default",
              description:
                "When the requested variable is not found, behave as if <value> were the value assigned to it",
              args: { name: "value" },
            },
          ],
        },
        {
          name: "set",
          description: "Set value for one or more config options",
          args: [
            { name: "name", suggestions: configNameSuggestions },
            { name: "value" },
          ],
          options: [
            {
              name: "--all",
              description: "Replace all values matching the name (and --value)",
            },
            {
              name: "--value",
              description: "Match only against <pattern>",
              args: { name: "pattern" },
            },
            {
              name: "--fixed-value",
              description:
                "When used with --value=<pattern>, treat <pattern> as an exact string instead of a regular expression",
            },
            {
              name: "--comment",
              description:
                "Append a comment at the end of new or modified lines",
              args: { name: "message" },
            },
            {
              name: "--append",
              description:
                "Adds a new line to the option without altering any existing values",
            },
          ],
        },
        {
          name: "unset",
          description: "Unset value for one or more config options",
          args: { name: "name", suggestions: configNameSuggestions },
          options: [
            {
              name: "--all",
              description: "Unset all values matching the name (and --value)",
            },
            {
              name: "--value",
              description: "Match only against <pattern>",
              args: { name: "pattern" },
            },
            {
              name: "--fixed-value",
              description:
                "When used with --value=<pattern>, treat <pattern> as an exact string instead of a regular expression",
            },
          ],
        },
        {
          name: "rename-section",
          description: "Rename the given section to a new name",
          args: [{ name: "old-name" }, { name: "new-name" }],
        },
        {
          name: "remove-section",
          description: "Remove the given section from the configuration file",
          args: { name: "name" },
        },
        {
          name: "edit",
          description:
            "Opens an editor to modify the specified config file (--local by default)",
        },
      ],
      options: [
        {
          name: "--local",
          description:
            "For writing options: write to the repository .git/config file",
          isPersistent: true,
          args: {
            isVariadic: true,
            suggestions: [
              {
                name: "user.name",
                description: "Set config for username",
                insertValue: "user.name '{cursor}'",
              },
              {
                name: "user.email",
                description: "Set config for email",
                insertValue: "user.email '{cursor}'",
              },
            ],
          },
        },
        {
          name: "--global",
          description:
            "For writing options: write to global ~/.gitconfig file rather than the repository .git/config",
          isPersistent: true,
        },
        {
          name: "--system",
          description:
            "For writing options: write to system-wide $(prefix)/etc/gitconfig rather than the repository .git/config",
          isPersistent: true,
        },
        {
          name: "--worktree",
          description:
            "Similar to --local except that $GIT_DIR/config.worktree is read from or written to if extensions.worktreeConfig is enabled",
          isPersistent: true,
        },
        {
          name: ["-f", "--file"],
          description:
            "For writing options: write to the specified file rather than the repository .git/config",
          isPersistent: true,
          args: {
            name: "config-file",
            template: "filepaths",
          },
        },
        {
          name: "--blob",
          description:
            "Similar to --file but use the given blob instead of a file",
          isPersistent: true,
          args: {
            name: "blob",
          },
        },
        {
          name: ["-t", "--type"],
          description:
            "Ensure that any input or output is valid under the given type constraint(s)",
          isPersistent: true,
          args: {
            name: "type",
            suggestions: [
              "bool",
              "int",
              "bool-or-int",
              "path",
              "expiry-date",
              "color",
            ],
          },
        },
        {
          name: "--no-type",
          description:
            "Un-sets the previously set type specifier (if one was previously set)",
          isPersistent: true,
        },
        ...["--bool", "--int", "--bool-or-int", "--path", "--expiry-date"].map(
          (name): Fig.Option => ({
            name,
            description: `Historical form of --type=${name.slice(2)}`,
            isPersistent: true,
          })
        ),
        {
          name: ["-z", "--null"],
          description:
            "For all options that output values and/or keys, always end values with the null character (instead of a newline)",
          isPersistent: true,
        },
        {
          name: "--name-only",
          description:
            "Output only the names of config variables for list or get",
          isPersistent: true,
        },
        {
          name: "--show-names",
          description: "With get, show config keys in addition to their values",
          isPersistent: true,
        },
        {
          name: "--no-show-names",
          description: "Negate --show-names",
          isPersistent: true,
        },
        {
          name: "--show-origin",
          description:
            "Augment the output of all queried config options with the origin type and the actual origin",
          isPersistent: true,
        },
        {
          name: "--show-scope",
          description:
            "Augment the output of all queried config options with the scope of that value (worktree, local, global, system, command)",
          isPersistent: true,
        },
        {
          name: "--replace-all",
          description:
            "Deprecated: replace all lines matching the key (use 'git config set --all')",
          deprecated: true,
        },
        {
          name: "--add",
          description:
            "Deprecated: add a new line without altering existing values (use 'git config set --append')",
          deprecated: true,
        },
        {
          name: "--get",
          description:
            "Deprecated: get the value for a given key (use 'git config get')",
          deprecated: true,
        },
        {
          name: "--get-all",
          description:
            "Deprecated: get all values for a multi-valued key (use 'git config get --all')",
          deprecated: true,
        },
        {
          name: "--get-regexp",
          description:
            "Deprecated: interpret the name as a regular expression (use 'git config get --all --show-names --regexp')",
          deprecated: true,
          args: {
            name: "regexp",
          },
        },
        {
          name: "--get-urlmatch",
          description:
            "Deprecated: get the value for the best-matching URL (use 'git config get --all --show-names --url')",
          deprecated: true,
          args: [
            {
              name: "name",
            },
            {
              name: "url",
            },
          ],
        },
        {
          name: "--remove-section",
          description:
            "Deprecated: remove the given section (use 'git config remove-section')",
          deprecated: true,
        },
        {
          name: "--rename-section",
          description:
            "Deprecated: rename the given section (use 'git config rename-section')",
          deprecated: true,
        },
        {
          name: "--unset",
          description:
            "Deprecated: remove the line matching the key (use 'git config unset')",
          deprecated: true,
        },
        {
          name: "--unset-all",
          description:
            "Deprecated: remove all lines matching the key (use 'git config unset --all')",
          deprecated: true,
        },
        {
          name: ["-l", "--list"],
          description: "Deprecated: list all variables (use 'git config list')",
          deprecated: true,
        },
        {
          name: ["-e", "--edit"],
          description: "Deprecated: open an editor (use 'git config edit')",
          deprecated: true,
        },
        {
          name: "--fixed-value",
          description:
            "When used with the value-pattern argument, treat value-pattern as an exact string instead of a regular expression",
        },
        {
          name: "--get-colorbool",
          description:
            'Find the color setting for <name> (e.g. color.diff) and output "true" or "false"',
          args: {
            name: "name",
          },
        },
        {
          name: "--get-color",
          description:
            "Find the color configured for <name> (e.g. color.diff.new) and output it as the ANSI color escape sequence",
          args: [
            {
              name: "name",
            },
            {
              name: "default",
              isOptional: true,
            },
          ],
        },
        {
          name: "--includes",
          description:
            "Respect include.* directives in config files when looking up values",
        },
        {
          name: "--no-includes",
          description: "Negate --includes",
        },
        {
          name: "--default",
          description:
            "When the requested variable is not found, behave as if <value> were the value assigned to it",
          args: {
            name: "value",
          },
        },
        {
          name: "--comment",
          description: "Append a comment at the end of new or modified lines",
          args: { name: "message" },
        },
      ],
      args: [
        {
          name: "setting",
          // All git config keys are valid
          suggestCurrentToken: true,
          suggestions: configSuggestions.map((suggestion) => ({
            ...suggestion,
            icon: "⚙️",
          })),
          generators: {
            script: ["git", "config", "--get-regexp", ".*"],
            // This is inefficient but it doesn't need to be faster - most
            // of the time, you don't need to run `git config` commands,
            // and when you do it's typically one or two at most.
            postProcess: (out) =>
              out
                .trim()
                .split("\n")
                .map((line) => line.slice(0, line.indexOf(" ")))
                .filter(
                  (line) =>
                    line.startsWith("alias.") ||
                    line.startsWith("branch.") ||
                    line.startsWith("remote.") ||
                    !configSuggestions.find(({ name }) => line === name)
                )
                .map((name) => ({ name, icon: "⚙️" })),
          },
        },
        {
          name: "value",
        },
      ],
    },
    {
      name: "rebase",
      description: "Reapply commits on top of another base tip",
      options: [
        {
          name: "--onto",
          description:
            "Starting point at which to create the new commits. If the --onto option is not specified, the starting point is <upstream>. May be any valid commit, and not just an existing branch name. As a special case, you may use 'A...B' as a shortcut for the merge base of A and B if there is exactly one merge base. You can leave out at most one of A and B, in which case it defaults to HEAD",
          args: {
            name: "newbase",
            generators: gitGenerators.commits,
          },
        },
        {
          name: "--keep-base",
          description:
            "Set the starting point at which to create the new commits to the merge base of <upstream> <branch>. Running git rebase --keep-base <upstream> <branch> is equivalent to running git rebase --onto <upstream>…​ <upstream>. This option is useful in the case where one is developing a feature on top of an upstream branch. While the feature is being worked on, the upstream branch may advance and it may not be the best idea to keep rebasing on top of the upstream but to keep the base commit as-is. Although both this option and --fork-point find the merge base between <upstream> and <branch>, this option uses the merge base as the starting point on which new commits will be created, whereas --fork-point uses the merge base to determine the set of commits which will be rebased",
        },
        {
          name: "--continue",
          description:
            "Restart the rebasing process after having resolved a merge conflict",
        },
        {
          name: "--abort",
          description:
            "Abort the rebase operation and reset HEAD to the original branch. If <branch> was provided when the rebase operation was started, then HEAD will be reset to <branch>. Otherwise HEAD will be reset to where it was when the rebase operation was started",
        },
        {
          name: "--quit",
          description:
            "Abort the rebase operation but HEAD is not reset back to the original branch. The index and working tree are also left unchanged as a result. If a temporary stash entry was created using --autostash, it will be saved to the stash list",
        },
        {
          name: "--apply",
          description:
            "Use applying strategies to rebase (calling git-am internally). This option may become a no-op in the future once the merge backend handles everything the apply one does",
        },
        {
          name: "--empty",
          description:
            "How to handle commits that are not empty to start and are not clean cherry-picks of any upstream commit, but which become empty after rebasing (because they contain a subset of already upstream changes). With drop (the default), commits that become empty are dropped. With keep, such commits are kept (implied by --exec unless -i/--interactive is also given). With stop (implied by --interactive), the rebase will halt when an empty commit is applied allowing you to choose whether to drop it, edit files more, or just commit the empty changes; ask is a deprecated synonym of stop. Note that commits which start empty are kept (unless --no-keep-empty is specified), and commits which are clean cherry-picks (as determined by git log --cherry-mark ...) are detected and dropped as a preliminary step (unless --reapply-cherry-picks or --keep-base is passed)",
          args: {
            name: "mode",
            suggestions: [
              "drop",
              "keep",
              "stop",
              {
                name: "ask",
                description: "Deprecated synonym of stop",
                deprecated: true,
              },
            ],
          },
          requiresSeparator: true,
        },
        {
          name: "--no-keep-empty",
          description:
            "Do not keep commits that start empty before the rebase (i.e. that do not change anything from its parent) in the result. The default is to keep commits which start empty, since creating such commits requires passing the --allow-empty override flag to git commit, signifying that a user is very intentionally creating such a commit and thus wants to keep it. Usage of this flag will probably be rare, since you can get rid of commits that start empty by just firing up an interactive rebase and removing the lines corresponding to the commits you don’t want. This flag exists as a convenient shortcut, such as for cases where external tools generate many empty commits and you want them all removed. For commits which do not start empty but become empty after rebasing, see the --empty flag",
        },
        {
          name: "--keep-empty",
          description:
            "Keep commits that start empty before the rebase (i.e. that do not change anything from its parent) in the result. The default is to keep commits which start empty, since creating such commits requires passing the --allow-empty override flag to git commit, signifying that a user is very intentionally creating such a commit and thus wants to keep it. Usage of this flag will probably be rare, since you can get rid of commits that start empty by just firing up an interactive rebase and removing the lines corresponding to the commits you don’t want. This flag exists as a convenient shortcut, such as for cases where external tools generate many empty commits and you want them all removed. For commits which do not start empty but become empty after rebasing, see the --empty flag",
        },
        {
          name: "--reapply-cherry-picks",
          description:
            "Reapply all clean cherry-picks of any upstream commit instead of preemptively dropping them. (If these commits then become empty after rebasing, because they contain a subset of already upstream changes, the behavior towards them is controlled by the --empty flag). By default (or if --no-reapply-cherry-picks is given), these commits will be automatically dropped. Because this necessitates reading all upstream commits, this can be expensive in repos with a large number of upstream commits that need to be read. --reapply-cherry-picks allows rebase to forgo reading all upstream commits, potentially improving performance",
        },
        {
          name: "--no-reapply-cherry-picks",
          description:
            "Do not reapply all clean cherry-picks of any upstream commit instead of preemptively dropping them",
        },
        {
          name: "--allow-empty-message",
          description:
            "No-op. Rebasing commits with an empty message used to fail and this option would override that behavior, allowing commits with empty messages to be rebased. Now commits with an empty message do not cause rebasing to halt",
        },
        {
          name: "--skip",
          description:
            "Restart the rebasing process by skipping the current patch",
        },
        {
          name: "--edit-todo",
          description: "Edit the todo list during an interactive rebase",
        },
        {
          name: "--show-current-patch",
          description:
            "Show the current patch in an interactive rebase or when rebase is stopped because of conflicts. This is the equivalent of git show REBASE_HEAD",
        },
        {
          name: ["-m", "--merge"],
          description:
            "Use merging strategies to rebase. When the ort (default) merge strategy is used, this allows rebase to be aware of renames on the upstream side. This is the default. Note that a rebase merge works by replaying each commit from the working branch on top of the <upstream> branch. Because of this, when a merge conflict happens, the side reported as ours is the so-far rebased series, starting with <upstream>, and theirs is the working branch. In other words, the sides are swapped",
        },
        {
          name: ["-s", "--strategy"],
          isRepeatable: true,
          description:
            "Use the given merge strategy. If there is no -s option the ort strategy is used instead. This implies --merge. Because git rebase replays each commit from the working branch on top of the <upstream> branch using the given strategy, using the ours strategy simply empties all patches from the <branch>, which makes little sense",
          args: {
            name: "strategy",
            isVariadic: true,
            suggestions: [
              "ort",
              "resolve",
              "recursive",
              "octopus",
              "ours",
              "subtree",
            ],
          },
        },
        {
          name: ["-X", "--strategy-option"],
          description:
            "Pass the <strategy-option> through to the merge strategy. This implies --merge and, if no strategy has been specified, -s recursive. Note the reversal of ours and theirs as noted above for the -m option",
          args: {
            name: "option",
            suggestions: [
              "ours",
              "theirs",
              "patience",
              "diff-algorithm",
              "diff-algorithm=patience",
              "diff-algorithm=minimal",
              "diff-algorithm=histogram",
              "diff-algorithm=myers",
              "ignore-space-change",
              "ignore-all-space",
              "ignore-space-at-eol",
              "ignore-cr-at-eol",
              "renormalize",
              "no-renormalize",
              "no-renames",
              "find-renames",
              "subtree",
            ],
          },
        },
        {
          name: "--rerere-autoupdate",
          description:
            "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "--no-rerere-autoupdate",
          description:
            "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: ["-S", "--gpg-sign"],
          description:
            "GPG-sign commits. The keyid argument is optional and defaults to the committer identity; if specified, it must be stuck to the option without a space. --no-gpg-sign is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
          args: {
            name: "keyid",
            isOptional: true,
          },
        },
        {
          name: "--no-gpg-sign",
          description:
            "Do not GPG-sign commits.--no-gpg-sign is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
        },
        {
          name: ["-q", "--quiet"],
          description: "Be quiet. Implies --no-stat",
        },
        {
          name: ["-v", "--verbose"],
          description: "Be verbose. Implies --stat",
        },
        {
          name: "--stat",
          description:
            "Show a diffstat of what changed upstream since the last rebase. The diffstat is also controlled by the configuration option rebase.stat",
        },
        {
          name: ["-n", "--no-stat"],
          description: "Do not show a diffstat as part of the rebase process",
        },
        {
          name: "--no-verify",
          description:
            "This option bypasses the pre-rebase hook. See also githooks[5]",
        },
        {
          name: "--verify",
          description:
            "Allows the pre-rebase hook to run, which is the default. This option can be used to override --no-verify. See also githooks[5]",
        },
        {
          name: "-C",
          description:
            "Ensure at least <n> lines of surrounding context match before and after each change. When fewer lines of surrounding context exist they all must match. By default no context is ever ignored. Implies --apply",
          args: {
            name: "n",
          },
        },
        {
          name: ["--no-ff", "--force-rebase", "-f"],
          description:
            "Individually replay all rebased commits instead of fast-forwarding over the unchanged ones. This ensures that the entire history of the rebased branch is composed of new commits. You may find this helpful after reverting a topic branch merge, as this option recreates the topic branch with fresh commits so it can be remerged successfully without needing to 'revert the reversion' (see the revert-a-faulty-merge How-To for details)",
        },
        {
          name: "--fork-point",
          description:
            "Use reflog to find a better common ancestor between <upstream> and <branch> when calculating which commits have been introduced by <branch>. When --fork-point is active, fork_point will be used instead of <upstream> to calculate the set of commits to rebase, where fork_point is the result of git merge-base --fork-point <upstream> <branch> command (see git-merge-base[1]). If fork_point ends up being empty, the <upstream> will be used as a fallback. If <upstream> is given on the command line, then the default is --no-fork-point, otherwise the default is --fork-point. If your branch was based on <upstream> but <upstream> was rewound and your branch contains commits which were dropped, this option can be used with --keep-base in order to drop those commits from your branch",
        },
        {
          name: "--no-fork-point",
          description:
            "Do not use reflog to find a better common ancestor between <upstream> and <branch> when calculating which commits have been introduced by <branch>. When --fork-point is active, fork_point will be used instead of <upstream> to calculate the set of commits to rebase, where fork_point is the result of git merge-base --fork-point <upstream> <branch> command (see git-merge-base[1]). If fork_point ends up being empty, the <upstream> will be used as a fallback. If <upstream> is given on the command line, then the default is --no-fork-point, otherwise the default is --fork-point. If your branch was based on <upstream> but <upstream> was rewound and your branch contains commits which were dropped, this option can be used with --keep-base in order to drop those commits from your branch",
        },
        {
          name: "--ignore-whitespace",
          description:
            "Ignore whitespace differences when trying to reconcile differences. Currently, each backend implements an approximation of this behavior: apply backend: When applying a patch, ignore changes in whitespace in context lines. Unfortunately, this means that if the 'old' lines being replaced by the patch differ only in whitespace from the existing file, you will get a merge conflict instead of a successful patch application. merge backend: Treat lines with only whitespace changes as unchanged when merging. Unfortunately, this means that any patch hunks that were intended to modify whitespace and nothing else will be dropped, even if the other side had no changes that conflicted",
        },
        {
          name: "--whitespace",
          description:
            "This flag is passed to the git apply program (see git-apply[1]) that applies the patch. Implies --apply",
          args: {
            name: "option",
          },
        },
        {
          name: "--committer-date-is-author-date",
          description:
            "Instead of using the current time as the committer date, use the author date of the commit being rebased as the committer date. This option implies --force-rebase",
        },
        {
          name: ["--ignore-date", "--reset-author-date"],
          description:
            "Instead of using the author date of the original commit, use the current time as the author date of the rebased commit. This option implies --force-rebase",
        },
        {
          name: "--signoff",
          description:
            "Add a Signed-off-by trailer to all the rebased commits. Note that if --interactive is given then only commits marked to be picked, edited or reworded will have the trailer added",
        },
        {
          name: "--trailer",
          description:
            "Append the given trailer to every rebased commit message",
          isRepeatable: true,
          args: {
            name: "token[(=|:)value]",
          },
        },
        {
          name: "--update-refs",
          description:
            "Automatically force-update any branches that point to commits that are being rebased",
        },
        {
          name: "--no-update-refs",
          description: "Do not update branches that point to rebased commits",
        },
        {
          name: ["-i", "--interactive"],
          description:
            "Make a list of the commits which are about to be rebased. Let the user edit that list before rebasing. This mode can also be used to split commits (see SPLITTING COMMITS below). The commit list format can be changed by setting the configuration option rebase.instructionFormat. A customized instruction format will automatically have the long commit hash prepended to the format",
        },
        {
          name: ["-r", "--rebase-merges"],
          description:
            "By default, a rebase will simply drop merge commits from the todo list, and put the rebased commits into a single, linear branch. With --rebase-merges, the rebase will instead try to preserve the branching structure within the commits that are to be rebased, by recreating the merge commits. Any resolved merge conflicts or manual amendments in these merge commits will have to be resolved/re-applied manually. By default, or when no-rebase-cousins was specified, commits which do not have <upstream> as direct ancestor will keep their original branch point, i.e. commits that would be excluded by git-log[1]'s --ancestry-path option will keep their original ancestry by default. If the rebase-cousins mode is turned on, such commits are instead rebased onto <upstream> (or <onto>, if specified). The --rebase-merges mode is similar in spirit to the deprecated --preserve-merges but works with interactive rebases, where commits can be reordered, inserted and dropped at will. It is currently only possible to recreate the merge commits using the recursive merge strategy; Different merge strategies can be used only via explicit exec git merge -s <strategy> [...] commands",
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["rebase-cousins", "no-rebase-cousins"],
          },
          requiresSeparator: true,
        },
        {
          name: ["-x", "--exec"],
          insertValue: "-x '{cursor}'",
          description:
            "Append 'exec <cmd>' after each line creating a commit in the final history. <cmd> will be interpreted as one or more shell commands. Any command that fails will interrupt the rebase, with exit code 1. You may execute several commands by either using one instance of --exec with several commands: git rebase -i --exec 'cmd1 && cmd2 && ...' or by giving more than one --exec: git rebase -i --exec 'cmd1' --exec 'cmd2' --exec ... If --autosquash is used, 'exec' lines will not be appended for the intermediate commits, and will only appear at the end of each squash/fixup series. This uses the --interactive machinery internally, but it can be run without an explicit --interactive",
          args: {
            name: "cmd",
          },
        },
        {
          name: "--root",
          description:
            "Rebase all commits reachable from <branch>, instead of limiting them with an <upstream>. This allows you to rebase the root commit(s) on a branch. When used with --onto, it will skip changes already contained in <newbase> (instead of <upstream>) whereas without --onto it will operate on every change. When used together with both --onto and --preserve-merges, all root commits will be rewritten to have <newbase> as parent instead",
        },
        {
          name: "--autosquash",
          description:
            "When the commit log message begins with 'squash! …​' (or 'fixup! …​'), and there is already a commit in the todo list that matches the same ..., automatically modify the todo list of rebase -i so that the commit marked for squashing comes right after the commit to be modified, and change the action of the moved commit from pick to squash (or fixup). A commit matches the ... if the commit subject matches, or if the ... refers to the commit’s hash. As a fall-back, partial matches of the commit subject work, too. The recommended way to create fixup/squash commits is by using the --fixup/--squash options of git-commit[1]",
        },
        {
          name: "--no-autosquash",
          description:
            "When the commit log message begins with 'squash! …' (or 'fixup! …'), and there is already a commit in the todo list that matches the same ..., automatically modify the todo list of rebase -i so that the commit marked for squashing comes right after the commit to be modified, and change the action of the moved commit from pick to squash (or fixup). A commit matches the ... if the commit subject matches, or if the ... refers to the commit’s hash. As a fall-back, partial matches of the commit subject work, too. The recommended way to create fixup/squash commits is by using the --fixup/--squash options of git-commit[1]",
        },
        {
          name: "--autostash",
          description:
            "Automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run rebase on a dirty worktree. However, use with care: the final stash application after a successful rebase might result in non-trivial conflicts",
        },
        {
          name: "--no-autostash",
          description:
            "Do not automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run rebase on a dirty worktree. However, use with care: the final stash application after a successful rebase might result in non-trivial conflicts",
        },
        {
          name: "--reschedule-failed-exec",
          description:
            "Automatically reschedule exec commands that failed. This only makes sense in interactive mode (or when an --exec option was provided)",
        },
        {
          name: "--no-reschedule-failed-exec",
          description:
            "Do not automatically reschedule exec commands that failed. This only makes sense in interactive mode (or when an --exec option was provided)",
        },
        { name: "--no-rebase-merges", description: "Negate --rebase-merges" },
      ],
      args: [
        {
          name: "base",
          generators: gitGenerators.localBranches,
          suggestions: [
            {
              name: "-",
              description: "Use the last ref as the base",
            },
          ],
          filterStrategy: "fuzzy",
          isOptional: true,
        },
        {
          name: "new base",
          generators: gitGenerators.localBranches,
          filterStrategy: "fuzzy",
          isOptional: true,
        },
      ],
    },
    {
      name: "add",
      description: "Add file contents to the index",
      options: addOptions,
      args: {
        name: "pathspec",
        isVariadic: true,
        isOptional: true,

        // We have a special setting for dot in the vuejs app

        // suggestions: [
        //     {
        //         name: ".",
        //         description: "current directory",
        //         insertValue: ".",
        //         icon: "fig://icon?type=folder"
        //     }
        // ],
        generators: [gitGenerators.files_for_staging, { template: "folders" }],
      },
    },
    {
      name: "stage",
      description: "Add file contents to the staging area",
      options: addOptions,
      args: {
        name: "pathspec",
        isVariadic: true,
        isOptional: true,

        // We have a special setting for dot in the vuejs app

        // suggestions: [
        //     {
        //         name: ".",
        //         description: "current directory",
        //         insertValue: ".",
        //         icon: "fig://icon?type=folder"
        //     }
        // ],
        generators: gitGenerators.files_for_staging,
      },
    },
    {
      name: "status",
      description: "Show the working tree status",
      options: [
        {
          name: ["-s", "--short"],
          description: "Give the output in the short-format",
        },
        {
          name: ["-v", "--verbose"],
          description: "Be verbose",
        },
        {
          name: ["-b", "--branch"],
          description: "Show branch information",
        },
        {
          name: "--show-stash",
          description: "Show stash information",
        },
        {
          name: "--porcelain",
          description: "Give the output in the short-format",
          args: {
            name: "version",
            isOptional: true,
          },
        },
        {
          name: "--ahead-behind",
          description: "Display full ahead/behind values",
        },
        {
          name: "--no-ahead-behind",
          description: "Do not display full ahead/behind values",
        },
        {
          name: "--column",
          description: "Display full ahead/behind values",
          args: {
            name: "options",
            description: "Defaults to always",
            isOptional: true,
          },
        },
        {
          name: "--no-column",
          description: "Do not display untracked files in columns",
          args: {
            name: "options",
            description: "Defaults to never",
            isOptional: true,
          },
        },
        {
          name: "--long",
          description: "Show status in long format (default)",
        },
        {
          name: ["-z", "--null"],
          description: "Terminate entries with NUL",
        },
        {
          name: ["-u", "--untracked-files"],
          description: "Show untracked files",
          args: {
            isOptional: true,
            suggestions: [
              {
                name: "all",
                description: "(Default)",
              },
              {
                name: "normal",
              },
              {
                name: "no",
              },
            ],
          },
        },
        {
          name: "--ignore-submodules",
          description: "Ignore changes to submodules when looking for changes",
          args: {
            name: "when",
            isOptional: true,
            suggestions: [
              {
                name: "all",
                description: "(Default)",
              },
              {
                name: "dirty",
              },
              {
                name: "untracked",
              },
              {
                name: "none",
              },
            ],
          },
        },
        {
          name: "--ignored",
          description: "Show ignored files",
          args: {
            isOptional: true,
            suggestions: [
              {
                name: "traditional",
                description: "(Default)",
              },
              {
                name: "matching",
              },
              {
                name: "no",
              },
            ],
          },
        },
        {
          name: "--no-renames",
          description: "Do not detect renames",
        },
        {
          name: "--renames",
          description:
            "Turn on rename detection regardless of user configuration",
        },
        {
          name: ["-M", "--find-renames"],
          description:
            "Turn on rename detection, optionally setting the similarity threshold",
          args: {
            name: "n",
            isOptional: true,
          },
        },
      ],
      args: {
        name: "pathspec",
        isVariadic: true,
        isOptional: true,

        // We have a special setting for dot in the vuejs app

        // suggestions: [
        //     {
        //         name: ".",
        //         description: "current directory",
        //         insertValue: ".",
        //         icon: "fig://icon?type=folder"
        //     }
        // ],
        generators: gitGenerators.files_for_staging,
      },
    },
    {
      name: "clean",
      description: "Shows which files would be removed from working directory",
      options: [
        {
          name: "-d",
          description:
            "Normally, when no <path> is specified, git clean will not recurse into untracked directories to avoid removing too much. Specify -d to have it recurse into such directories as well. If any paths are specified, -d is irrelevant; all untracked files matching the specified paths (with exceptions for nested git directories mentioned under --force) will be removed",
        },
        {
          name: ["-f", "--force"],
          description:
            "If the Git configuration variable clean.requireForce is not set to false, git clean will refuse to delete files or directories unless given -f or -i",
        },
        {
          name: ["-i", "--interactive"],
          description: "Show what would be done and clean files interactively",
        },
        {
          name: ["-n", "--dry-run"],
          description:
            "Don’t actually remove anything, just show what would be done",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Be quiet, only report errors, but not the files that are successfully removed",
        },
        {
          name: ["-e", "--exclude"],
          description:
            "Use the given exclude pattern in addition to the standard ignore rules",
          args: {
            name: "pattern",
          },
        },
        {
          name: "-x",
          description:
            "Don’t use the standard ignore rules (see gitignore(5)), but still use the ignore rules given with -e options from the command line. This allows removing all untracked files, including build products. This can be used (possibly in conjunction with git restore or git reset) to create a pristine working directory to test a clean build",
        },
        {
          name: "-X",
          description:
            "Remove only files ignored by Git. This may be useful to rebuild everything from scratch, but keep manually created files",
        },
      ],
      args: {
        name: "path",
        template: "filepaths",
      },
    },
    {
      name: "revert",
      description:
        "Create new commit that undoes all of the changes made in <commit>, then apply it to the current branch",
      args: {
        name: "commit",
        isOptional: true,
        isVariadic: true,
        generators: gitGenerators.commits,
      },
      options: [
        {
          name: "--continue",
          description:
            "Continue the operation in progress using the information in .git/sequencer",
        },
        {
          name: "--skip",
          description:
            "Skip the current commit and continue with the rest of the sequence",
        },
        {
          name: "--quit",
          description: "Forget about the current operation in progress",
        },
        {
          name: "--abort",
          description:
            "Cancel the operation and return to the pre-sequence state",
        },
        {
          name: ["-e", "--edit"],
          description: "Edit the commit message prior to committing the revert",
        },
        {
          name: "--no-edit",
          description: "Do not start the commit message editor",
        },
        {
          name: "--cleanup",
          description:
            "Determines how the commit message will be cleaned up before committing",
          args: {
            name: "mode",
            suggestions: [
              "strip",
              "whitespace",
              "verbatim",
              "scissors",
              "default",
            ],
          },
        },
        {
          name: ["-m", "--mainline"],
          description:
            "Specifies the parent number (starting from 1) of the mainline when reverting a merge commit",
          args: {
            name: "parent-number",
          },
        },
        {
          name: ["-n", "--no-commit"],
          description:
            "Apply the reverts to the working tree and the index without making any commit",
        },
        {
          name: ["-s", "--signoff"],
          description:
            "Add a Signed-off-by trailer at the end of the commit message",
        },
        {
          name: ["-S", "--gpg-sign"],
          exclusiveOn: ["--no-gpg-sign"],
          description: "GPG-sign commits",
          args: {
            name: "keyid",
            description: "Must be stuck to the option without a space",
            isOptional: true,
          },
        },
        {
          name: "--no-gpg-sign",
          exclusiveOn: ["-S", "--gpg-sign"],
          description:
            "Useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
        },
        {
          name: "--strategy",
          description: "Use the given merge strategy. Should only be used once",
          args: {
            name: "strategy",
            suggestions: [
              "ort",
              "resolve",
              "recursive",
              "octopus",
              "ours",
              "subtree",
            ],
          },
        },
        {
          name: ["-X", "--strategy-option"],
          description:
            "Pass the merge strategy-specific option through to the merge strategy",
          args: {
            name: "option",
          },
        },
        {
          name: "--rerere-autoupdate",
          exclusiveOn: ["--no-rerere-autoupdate"],
          description:
            "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "--no-rerere-autoupdate",
          exclusiveOn: ["--rerere-autoupdate"],
          description:
            "Do not allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "--reference",
          description:
            "Refer to the reverted commit in the 'reference' format (abbreviated hash, subject and date) in the message body",
        },
      ],
    },
    {
      name: "ls-remote",
      description: "List references in a remote repository",
      args: [
        {
          name: "repository",
          isOptional: true,
          generators: gitGenerators.remotes,
          filterStrategy: "fuzzy",
        },
        {
          name: "patterns",
          isOptional: true,
          isVariadic: true,
        },
      ],
      options: [
        {
          name: ["-b", "--branches"],
          description: "Limit to only refs/heads",
        },
        {
          name: "--heads",
          description: "Deprecated synonym for --branches",
          deprecated: true,
        },
        {
          name: ["-t", "--tags"],
          description: "Limit to only refs/tags",
        },
        {
          name: "--refs",
          description: "Do not show peeled tags or pseudorefs like HEAD",
        },
        {
          name: ["-q", "--quiet"],
          description: "Do not print remote URL to stderr",
        },
        {
          name: "--upload-pack",
          requiresSeparator: true,
          description: "Path of git-upload-pack on the remote host",
          args: {
            name: "exec",
          },
        },
        {
          name: "--exit-code",
          description:
            "Exit with status 2 when no matching refs are found in the remote repository",
        },
        {
          name: "--get-url",
          description:
            "Expand the URL of the given remote repository taking into account any url.<base>.insteadOf config setting and exit",
        },
        {
          name: "--symref",
          description:
            "In addition to the object pointed by it, show the underlying ref pointed by it when showing a symbolic ref",
        },
        {
          name: "--sort",
          requiresSeparator: true,
          description:
            "Sort based on the key given. Prefix - to sort in descending order of the value",
          args: {
            name: "key",
          },
        },
        {
          name: ["-o", "--server-option"],
          description:
            "Transmit the given string to the server when communicating using protocol version 2",
          isRepeatable: true,
          args: {
            name: "option",
          },
        },
      ],
    },
    {
      name: "push",
      description: "Update remote refs",
      options: [
        {
          name: ["--all", "--branches"],
          description:
            "Push all branches (i.e. refs under refs/heads/); cannot be used with other <refspec>",
        },
        {
          name: "--prune",
          description:
            "Remove remote branches that don't have a local counterpart",
        },
        {
          name: "--mirror",
          description:
            "Instead of naming each ref to push, specifies that all refs under refs/ be mirrored to the remote repository",
        },
        {
          name: ["-n", "--dry-run"],
          description: "Do everything except actually send the updates",
        },
        {
          name: "--porcelain",
          description:
            "Produce machine-readable output. The output status line for each ref will be tab-separated and sent to stdout instead of stderr",
        },
        {
          name: ["-d", "--delete"],
          description:
            "All listed refs are deleted from the remote repository. This is the same as prefixing all refs with a colon",
        },
        {
          name: "--tags",
          description:
            "All refs under refs/tags are pushed, in addition to refspecs explicitly listed on the command line",
        },
        {
          name: "--follow-tags",
          description:
            "Push all the refs that would be pushed without this option, and also push annotated tags in refs/tags that are missing from the remote but are pointing at commit-ish that are reachable from the refs being pushed. This can also be specified with configuration variable push.followTags",
        },
        {
          name: "--signed",
          description:
            "GPG-sign the push request to update refs on the receiving side, to allow it to be checked by the hooks and/or be logged. If false or --no-signed, no signing will be attempted. If true or --signed, the push will fail if the server does not support signed pushes. If set to if-asked, sign if and only if the server supports signed pushes. The push will also fail if the actual call to gpg --sign fails. See git-receive-pack(1) for the details on the receiving end",
          args: {
            isOptional: true,
            suggestions: ["true", "false", "if-asked"],
          },
          requiresSeparator: true,
        },
        {
          name: "--no-signed",
          description:
            "GPG-sign the push request to update refs on the receiving side, to allow it to be checked by the hooks and/or be logged. If false or --no-signed, no signing will be attempted. If true or --signed, the push will fail if the server does not support signed pushes. If set to if-asked, sign if and only if the server supports signed pushes. The push will also fail if the actual call to gpg --sign fails. See git-receive-pack(1) for the details on the receiving end",
        },
        {
          name: "--atomic",
          description:
            "Use an atomic transaction on the remote side if available. Either all refs are updated, or on error, no refs are updated. If the server does not support atomic pushes the push will fail",
        },
        {
          name: "--no-atomic",
          description:
            "Use an atomic transaction on the remote side if available. Either all refs are updated, or on error, no refs are updated. If the server does not support atomic pushes the push will fail",
        },
        {
          name: ["-f", "--force"],
          description:
            "Usually, the command refuses to update a remote ref that is not an ancestor of the local ref used to overwrite it. Also, when --force-with-lease option is used, the command refuses to update a remote ref whose current value does not match what is expected. This flag disables these checks, and can cause the remote repository to lose commits; use it with care",
        },
        {
          name: "--repo",
          requiresSeparator: true,
          description:
            "This option is equivalent to the <repository> argument. If both are specified, the command-line argument takes precedence",
          args: {
            name: "repository",
          },
        },
        {
          name: ["-u", "--set-upstream"],
          description:
            "For every branch that is up to date or successfully pushed, add upstream (tracking) reference, used by argument-less git-pull(1) and other commands",
        },
        {
          name: "--thin",
          description:
            "These options are passed to git-send-pack(1). A thin transfer significantly reduces the amount of sent data when the sender and receiver share many of the same objects in common. The default is --thin",
        },
        {
          name: "--no-thin",
          description:
            "These options are passed to git-send-pack(1). A thin transfer significantly reduces the amount of sent data when the sender and receiver share many of the same objects in common. The default is --thin",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Suppress all output, including the listing of updated refs, unless an error occurs. Progress is not reported to the standard error stream",
        },
        { name: ["-v", "--verbose"], description: "Run verbosely" },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified. This flag forces progress status even if the standard error stream is not directed to a terminal",
        },
        {
          name: "--no-recurse-submodules",
          description:
            "May be used to make sure all submodule commits used by the revisions to be pushed are available on a remote-tracking branch. If check is used Git will verify that all submodule commits that changed in the revisions to be pushed are available on at least one remote of the submodule. If any commits are missing the push will be aborted and exit with non-zero status. If on-demand is used all submodules that changed in the revisions to be pushed will be pushed. If on-demand was not able to push all necessary revisions it will also be aborted and exit with non-zero status. If only is used all submodules will be recursively pushed while the superproject is left unpushed. A value of no or using --no-recurse-submodules can be used to override the push.recurseSubmodules configuration variable when no submodule recursion is required",
        },
        {
          name: "--recurse-submodules",
          requiresSeparator: true,
          description:
            "May be used to make sure all submodule commits used by the revisions to be pushed are available on a remote-tracking branch. If check is used Git will verify that all submodule commits that changed in the revisions to be pushed are available on at least one remote of the submodule. If any commits are missing the push will be aborted and exit with non-zero status. If on-demand is used all submodules that changed in the revisions to be pushed will be pushed. If on-demand was not able to push all necessary revisions it will also be aborted and exit with non-zero status. If only is used all submodules will be recursively pushed while the superproject is left unpushed. A value of no or using --no-recurse-submodules can be used to override the push.recurseSubmodules configuration variable when no submodule recursion is required",
          args: {
            suggestions: ["check", "on-demand", "only", "no"],
          },
        },
        {
          name: "--verify",
          description:
            "Turn on the pre-push hook. The default is --verify, giving the hook a chance to prevent the push. With",
        },
        {
          name: "--no-verify",
          description:
            "Turn off the pre-push hook. The default is --verify, giving the hook a chance to prevent the push. With",
        },
        {
          name: ["-4", "--ipv4"],
          description: "Use IPv4 addresses only, ignoring IPv6 addresses",
        },
        {
          name: ["-6", "--ipv6"],
          description: "Use IPv6 addresses only, ignoring IPv4 addresses",
        },
        {
          name: ["-o", "--push-option"],

          description:
            "Transmit the given string to the server, which passes them to the pre-receive as well as the post-receive hook. The given string must not contain a NUL or LF character. When multiple --push-option=<option> are given, they are all sent to the other side in the order listed on the command line. When no --push-option=<option> is given from the command line, the values of configuration variable push.pushOption are used instead",
          args: {
            name: "option",
          },
        },
        {
          name: ["--receive-pack", "--exec"],
          description:
            "Path to the git-receive-pack program on the remote end. Sometimes useful when pushing to a remote repository over ssh, and you do not have the program in a directory on the default $PATH",
          args: {
            name: "git-receive-pack",
          },
        },
        {
          name: "--no-force-with-lease",
          description:
            "Cancel all the previous --force-with-lease on the command line",
        },
        {
          name: "--force-with-lease",
          description:
            "Protect the named ref (alone), if it is going to be updated, by requiring its current value to be the same as the specified value <expect> (which is allowed to be different from the remote-tracking branch we have for the refname, or we do not even have to have such a remote-tracking branch when this form is used). If <expect> is the empty string, then the named ref must not already exist",
          args: {
            name: "refname[:expect]",
            isOptional: true,
          },
          requiresSeparator: true,
        },
        {
          name: "--force-if-includes",
          description:
            "Force an update only if the tip of the remote-tracking ref has been integrated locally. Used with --force-with-lease",
          exclusiveOn: ["--no-force-if-includes"],
        },
        {
          name: "--no-force-if-includes",
          description: "Disable --force-if-includes",
          exclusiveOn: ["--force-if-includes"],
        },
      ],
      args: [
        {
          name: "remote",
          isOptional: true,
          generators: gitGenerators.remotes,
          filterStrategy: "fuzzy",
        },
        {
          name: "branch",
          isOptional: true,
          generators: gitGenerators.localBranches,
          filterStrategy: "fuzzy",
        },
      ],
    },
    {
      name: "pull",
      description: "Integrate with another repository",
      options: [
        {
          name: ["--rebase", "-r"],
          isDangerous: true,
          description:
            "Fetch the remote’s copy of current branch and rebases it into the local copy",
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["false", "true", "merges", "interactive"],
          },
          requiresSeparator: true,
        },
        { name: "--no-rebase", description: "Override earlier --rebase" },
        {
          name: "--commit",
          description:
            "Perform the merge and commit the result. This option can be used to override --no-commit",
        },
        {
          name: "--no-commit",
          description:
            "Perform the merge and stop just before creating a merge commit, to give the user a chance to inspect and further tweak the merge result before committing",
        },
        {
          name: ["--edit", "-e"],
          description:
            "Invoke an editor before committing successful mechanical merge to further edit the auto-generated merge message, so that the user can explain and justify the merge",
        },
        {
          name: "--no-edit",
          description:
            "The --no-edit option can be used to accept the auto-generated message (this is generally discouraged). The --edit (or -e) option is still useful if you are giving a draft message with the -m option from the command line and want to edit it in the editor",
        },
        {
          name: "--cleanup",
          description:
            "This option determines how the merge message will be cleaned up before committing. See git-commit[1] for more details. In addition, if the <mode> is given a value of scissors, scissors will be appended to MERGE_MSG before being passed on to the commit machinery in the case of a merge conflict",
          requiresSeparator: true,
          args: {
            name: "mode",
            suggestions: [
              "strip",
              "whitespace",
              "verbatim",
              "scissors",
              "default",
            ],
          },
        },
        {
          name: "--ff",
          description:
            "When possible resolve the merge as a fast-forward (only update the branch pointer to match the merged branch; do not create a merge commit). When not possible (when the merged-in history is not a descendant of the current history), create a merge commit",
        },
        {
          name: "--no-ff",
          description:
            "Create a merge commit in all cases, even when the merge could instead be resolved as a fast-forward",
        },
        {
          name: "--ff-only",
          description:
            "Resolve the merge as a fast-forward when possible. When not possible, refuse to merge and exit with a non-zero status",
        },
        {
          name: ["-S", "--gpg-sign"],
          description:
            "GPG-sign the resulting merge commit. The keyid argument is optional and defaults to the committer identity; if specified, it must be stuck to the option without a space",
          args: {
            name: "keyid",
            isOptional: true,
          },
          requiresSeparator: true,
        },
        {
          name: "--no-gpg-sign",
          description:
            "Is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
        },
        {
          name: "--log",
          description:
            "In addition to branch names, populate the log message with one-line descriptions from at most <n> actual commits that are being merged. See also git-fmt-merge-msg[1]",
          args: {
            name: "n",
            isOptional: true,
          },
          requiresSeparator: true,
        },
        {
          name: "--no-log",
          description:
            "Do not list one-line descriptions from the actual commits being merged",
        },
        {
          name: "--signoff",
          description:
            "Add a Signed-off-by trailer by the committer at the end of the commit log message. The meaning of a signoff depends on the project to which you’re committing. For example, it may certify that the committer has the rights to submit the work under the project’s license or agrees to some contributor representation, such as a Developer Certificate of Origin. (See http://developercertificate.org for the one used by the Linux kernel and Git projects.) Consult the documentation or leadership of the project to which you’re contributing to understand how the signoffs are used in that project",
        },
        {
          name: "--no-signoff",
          description:
            "Can be used to countermand an earlier --signoff option on the command line",
        },
        {
          name: "--stat",
          description:
            "Show a diffstat at the end of the merge. The diffstat is also controlled by the configuration option merge.stat",
        },
        {
          name: ["-n", "--no-stat"],
          description: "Do not show a diffstat at the end of the merge",
        },
        {
          name: "--squash",
          description:
            "With --squash, --commit is not allowed, and will fail. Produce the working tree and index state as if a real merge happened (except for the merge information), but do not actually make a commit, move the HEAD, or record $GIT_DIR/MERGE_HEAD (to cause the next git commit command to create a merge commit). This allows you to create a single commit on top of the current branch whose effect is the same as merging another branch (or more in case of an octopus)",
        },
        {
          name: "--no-squash",
          description:
            "Perform the merge and commit the result. This option can be used to override --squash",
        },
        {
          name: "--no-verify",
          description:
            "This option bypasses the pre-merge and commit-msg hooks. See also githooks[5]",
        },
        {
          name: ["-s", "--strategy"],
          description:
            "Use the given merge strategy; can be supplied more than once to specify them in the order they should be tried. If there is no -s option, a built-in list of strategies is used instead (git merge-recursive when merging a single head, git merge-octopus otherwise)",
          args: {
            name: "strategy",
            isVariadic: true,
            suggestions: [
              "ort",
              "resolve",
              "recursive",
              "octopus",
              "ours",
              "subtree",
            ],
          },
        },
        {
          name: ["-X", "--strategy-option"],
          description:
            "Pass merge strategy specific option through to the merge strategy",
          args: {
            name: "option",
            suggestions: [
              "ours",
              "theirs",
              "patience",
              "diff-algorithm",
              "diff-algorithm=patience",
              "diff-algorithm=minimal",
              "diff-algorithm=histogram",
              "diff-algorithm=myers",
              "ignore-space-change",
              "ignore-all-space",
              "ignore-space-at-eol",
              "ignore-cr-at-eol",
              "renormalize",
              "no-renormalize",
              "no-renames",
              "find-renames",
              "subtree",
            ],
          },
        },
        {
          name: "--verify-signatures",
          description:
            "Verify that the tip commit of the side branch being merged is signed with a valid key, i.e. a key that has a valid uid: in the default trust model, this means the signing key has been signed by a trusted key. If the tip commit of the side branch is not signed with a valid key, the merge is aborted",
        },
        {
          name: "--no-verify-signatures",
          description:
            "Do not verify that the tip commit of the side branch being merged is signed with a valid key",
        },
        {
          name: "--summary",
          description:
            "Synonym to --stat ; this is deprecated and will be removed in the future",
          deprecated: true,
        },
        {
          name: "--no-summary",
          description:
            "Synonym to --no-stat ; this is deprecated and will be removed in the future",
          deprecated: true,
        },
        {
          name: "--compact-summary",
          description: "Show a compact-summary at the end of the merge",
        },
        {
          name: ["-q", "--quiet"],
          description: "Operate quietly. Implies --no-progress",
        },
        { name: ["-v", "--verbose"], description: "Be verbose" },
        {
          name: "--autostash",
          description:
            "Automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run the operation on a dirty worktree. However, use with care: the final stash application after a successful merge might result in non-trivial conflicts",
        },
        {
          name: "--no-autostash",
          description:
            "Do not automatically create a temporary stash entry before the operation begins, and apply it after the operation ends",
        },
        {
          name: "--allow-unrelated-histories",
          description:
            "By default, git merge command refuses to merge histories that do not share a common ancestor. This option can be used to override this safety when merging histories of two projects that started their lives independently. As that is a very rare occasion, no configuration variable to enable this by default exists and will not be added",
        },
        {
          name: "--all",
          description: "Fetch all remotes",
        },
        {
          name: ["-a", "--append"],
          description:
            "Append ref names and object names of fetched refs to the existing contents of .git/FETCH_HEAD",
        },
        {
          name: "--atomic",
          description:
            "Use an atomic transaction to update local refs. Either all refs are updated, or on error, no refs are updated",
        },
        {
          name: "--depth",
          requiresSeparator: true,
          args: {
            name: "depth",
          },
          description:
            "Limit fetching to the specified number of commits from the tip of each remote branch history",
        },
        {
          name: "--deepen",
          requiresSeparator: true,
          args: {
            name: "depth",
          },
          description:
            "Similar to --depth, except it specifies the number of commits from the current shallow boundary instead of from the tip of each remote branch history",
        },
        {
          name: "--shallow-since",
          requiresSeparator: true,
          args: {
            name: "date",
          },
          description:
            "Deepen or shorten the history of a shallow repository to include all reachable commits after <date>",
        },
        {
          name: "--shallow-exclude",
          requiresSeparator: true,
          args: {
            name: "revision",
          },
          description:
            "Deepen or shorten the history of a shallow repository to exclude commits reachable from a specified remote branch or tag. This option can be specified multiple times",
        },
        {
          name: "--unshallow",
          description:
            "If the source repository is shallow, fetch as much as possible so that the current repository has the same history as the source repository",
        },
        {
          name: "--update-shallow",
          description:
            "By default when fetching from a shallow repository, git fetch refuses refs that require updating .git/shallow",
        },
        {
          name: ["--negotiation-restrict", "--negotiation-tip"],
          requiresSeparator: true,
          args: {
            name: "commit|glob",
            generators: gitGenerators.commits,
          },
          description:
            'Only report commits reachable from the given tips to the server as "have" lines during negotiation',
        },
        {
          name: "--dry-run",
          description: "Show what would be done, without making any changes",
        },
        {
          name: ["-f", "--force"],
          description: "This option overrides that check",
        },
        {
          name: ["-k", "--keep"],
          description: "Keep downloaded pack",
        },
        {
          name: ["-p", "--prune"],
          description:
            "Before fetching, remove any remote-tracking references that no longer exist on the remote",
        },
        {
          name: "--no-tags",
          description:
            "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following",
        },
        {
          name: "--refmap",
          requiresSeparator: true,
          args: {
            name: "refspec",
          },
          description:
            "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository",
        },
        {
          name: ["-t", "--tags"],
          description:
            "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following",
        },
        {
          name: "--recurse-submodules",
          requiresSeparator: true,
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["yes", "on-demand", "no"],
          },
          description:
            "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository",
        },
        {
          name: "--no-recurse-submodules",
          description:
            "Disable recursive fetching of submodules (this has the same effect as using the --recurse-submodules=no option)",
        },
        {
          name: ["-j", "--jobs"],
          args: { name: "n", isOptional: true },
          description:
            "Number of parallel children to be used for all forms of fetching",
        },
        {
          name: "--set-upstream",
          description:
            "If the remote is fetched successfully, add upstream (tracking) reference, used by argument-less git-pull[1] and other commands",
        },
        {
          name: "--upload-pack",
          args: {
            name: "upload-pack",
          },
          description:
            "When given, and the repository to fetch from is handled by git fetch-pack, --exec=<upload-pack> is passed to the command to specify non-default path for the command run on the other end",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified",
        },
        {
          name: ["-o", "--server-option"],
          args: {
            name: "option",
          },
          description:
            "Transmit the given string to the server when communicating using protocol version 2. The given string must not contain a NUL or LF character",
        },
        {
          name: "--show-forced-updates",
          description:
            "By default, git checks if a branch is force-updated during fetch. This can be disabled through fetch.showForcedUpdates, but the --show-forced-updates option guarantees this check occurs",
        },
        {
          name: "--no-show-forced-updates",
          description:
            "By default, git checks if a branch is force-updated during fetch. Pass --no-show-forced-updates or set fetch.showForcedUpdates to false to skip this check for performance reasons",
        },
        {
          name: ["-4", "--ipv4"],
          description: "Use IPv4 addresses only, ignoring IPv6 addresses",
        },
        {
          name: ["-6", "--ipv6"],
          description: "Use IPv6 addresses only, ignoring IPv4 addresses",
        },
        {
          name: "--verify",
          description: "Control use of pre-merge-commit and commit-msg hooks",
        },
        { name: "--no-all", description: "Negate --all" },
        {
          name: "--negotiation-include",
          description:
            'Ensure that the commits at the given tips are always sent as "have" lines during fetch negotiation, regardless of what the negotiation algorithm selects',
          args: { name: "commit", generators: gitGenerators.commits },
        },
      ],
      args: [
        {
          name: "remote",
          isOptional: true,
          generators: gitGenerators.remotes,
          filterStrategy: "fuzzy",
        },
        {
          name: "branch",
          isOptional: true,
          generators: gitGenerators.localBranches,
          filterStrategy: "fuzzy",
        },
      ],
    },
    {
      name: "diff",
      description: "Show changes between commits, commit and working tree, etc",
      options: withShared(
        [
          {
            name: "--staged",
            description:
              "Show difference between the files in the staging area and the latest version",
          },
          {
            name: "--cached",
            description:
              "Show difference between staged changes and last commit",
          },
          {
            name: "--help",
            description: "Shows different options",
          },
          {
            name: "--numstat",
            description:
              "Shows number of added and deleted lines in decimal notation",
          },
          {
            name: "--name-only",
            description: "Show only names of changed files",
          },
          {
            name: "--shortstat",
            description:
              "Output only the last line of the --stat format containing total number of modified files",
          },
          {
            name: "--stat",
            description: "Generate a diffstat",
            requiresSeparator: true,
            args: {
              isOptional: true,
              name: "[=< width >[,< name-width >[,< count >]]]",
            },
          },
          {
            name: "--name-status",
            description: "Show only names and status of changed files",
          },
          {
            name: "--compact-summary",
            description:
              "Output a condensed summary of extended header information in diffstat",
          },
          {
            name: "--summary",
            description:
              "Output a condensed summary of extended header information such as creations, renames and mode changes",
          },
          {
            name: "--raw",
            description: "Generate the diff in raw format",
          },
          {
            name: ["-U", "--unified"],
            description: "Generate diffs with <n> lines of context",
            args: {
              name: "n",
            },
          },
          {
            name: "--word-diff",
            description:
              "Show a word diff, using <mode> to delimit changed words",
            requiresSeparator: true,
            args: {
              name: "mode",
              isOptional: true,
              suggestions: ["color", "plain", "porcelain", "none"],
            },
          },
          {
            name: "--color-words",
            description:
              "Equivalent to --word-diff=color plus (if a regex was specified) --word-diff-regex=<regex>",
            requiresSeparator: true,
            args: {
              name: "regex",
              isOptional: true,
            },
          },
          {
            name: "--color-moved",
            description: "Moved lines of code are colored differently",
            requiresSeparator: true,
            args: {
              name: "mode",
              isOptional: true,
              suggestions: [
                "no",
                "default",
                "plain",
                "blocks",
                "zebra",
                "dimmed-zebra",
              ],
            },
          },
          {
            name: "--color",
            description: "Show colored diff",
            requiresSeparator: true,
            args: {
              name: "when",
              isOptional: true,
              suggestions: ["always", "never", "auto"],
            },
          },
          {
            name: "--no-color",
            description: "Turn off colored diff",
          },
          {
            name: ["-w", "--ignore-all-space"],
            description: "Ignore whitespace when comparing lines",
          },
          {
            name: ["-b", "--ignore-space-change"],
            description: "Ignore changes in amount of whitespace",
          },
          {
            name: "--ignore-blank-lines",
            description: "Ignore changes whose lines are all blank",
          },
          {
            name: "--diff-algorithm",
            description: "Choose a diff algorithm",
            requiresSeparator: true,
            args: {
              name: "algorithm",
              suggestions: ["patience", "minimal", "histogram", "myers"],
            },
          },
          {
            name: "--histogram",
            description: 'Generate a diff using the "histogram diff" algorithm',
          },
          {
            name: "--patience",
            description: 'Generate a diff using the "patience diff" algorithm',
          },
          {
            name: ["-M", "--find-renames"],
            description: "Detect renames",
            requiresSeparator: true,
            args: {
              name: "n",
              isOptional: true,
            },
          },
          {
            name: "--diff-filter",
            description:
              "Select only files that are Added (A), Copied (C), Deleted (D), Modified (M), Renamed (R), have their type changed (T), are Unmerged (U), are Unknown (X), or have had their pairing Broken (B). Lowercase letters exclude",
            requiresSeparator: true,
            args: {
              name: "ACDMRTUXB",
            },
          },
          {
            name: "-S",
            description:
              "Look for differences that change the number of occurrences of the specified string",
            args: {
              name: "string",
            },
          },
          {
            name: "-G",
            description:
              "Look for differences whose patch text contains added/removed lines that match <regex>",
            args: {
              name: "regex",
            },
          },
          {
            name: ["-W", "--function-context"],
            description: "Show whole function as context lines for each change",
          },
          {
            name: "-R",
            description:
              "Swap two inputs; that is, show differences from index or on-disk file to tree contents",
          },
          {
            name: "--relative",
            description:
              "When run from a subdirectory, exclude changes outside the directory and show pathnames relative to it",
            requiresSeparator: true,
            args: {
              name: "path",
              isOptional: true,
              template: "folders",
            },
          },
          {
            name: "--merge-base",
            description:
              "Use the merge base of the given commit and HEAD (or the two given commits) instead of the commit itself",
          },
          {
            name: "--no-index",
            description:
              "Compare the two given paths on the filesystem, outside of a Git repository",
          },
          {
            name: "--check",
            description:
              "Warn if changes introduce conflict markers or whitespace errors",
          },
          {
            name: "--exit-code",
            description:
              "Exit with 1 if there were differences and 0 if there were no differences",
          },
          {
            name: "--quiet",
            description:
              "Disable all output of the program. Implies --exit-code",
          },
          {
            name: "--no-ext-diff",
            description: "Disallow external diff drivers",
          },
          {
            name: "--submodule",
            description: "Specify how differences in submodules are shown",
            requiresSeparator: true,
            args: {
              name: "format",
              isOptional: true,
              suggestions: ["short", "log", "diff"],
            },
          },
          {
            name: "--max-depth",
            description:
              "For each pathspec, descend at most <depth> levels of directories. Only supported for diffs between tree objects",
            requiresSeparator: true,
            args: {
              name: "depth",
            },
          },
          {
            name: "--output",
            description: "Output to a specific file instead of stdout",
            requiresSeparator: true,
            args: {
              name: "file",
              template: "filepaths",
            },
          },
          {
            name: "-z",
            description:
              "Use NULs as output field terminators with --raw, --numstat, --name-only or --name-status",
          },
          {
            name: "--",
            description:
              "Separates paths from options for disambiguation purposes",
            args: {
              isVariadic: true,
              optionsCanBreakVariadicArg: false,
              template: "filepaths",
              name: "[< path >...]",
            },
          },
          {
            name: ["-1", "--base"],
            description: "Compare the working tree with",
          },
          {
            name: ["-2", "--ours"],
            description: "Compare the working tree with",
          },
          {
            name: ["-3", "--theirs"],
            description: "Compare the working tree with",
          },
          {
            name: "-0",
            description:
              'Omit diff output for unmerged entries and just show "Unmerged"',
          },
        ],
        diffOptions
      ),
      args: {
        name: "commit or file",
        isOptional: true,
        isVariadic: true,
        suggestions: headSuggestions,
        generators: [
          gitGenerators.commits,
          gitGenerators.remoteLocalBranches,
          gitGenerators.getChangedTrackedFiles,
        ],
      },
    },
    {
      name: "reset",
      description: "Reset current HEAD to the specified state",
      options: [
        {
          name: "--keep",
          description:
            "Safe: files which are different between the current HEAD and the given commit. Will abort if there are uncommitted changes",
        },
        {
          name: "--soft",
          description:
            "Remove the last commit from the current branch, but the file changes will stay in your working tree",
        },
        {
          name: "--hard",
          description:
            "⚠️WARNING: you will lose all uncommitted changes in addition to the changes introduced in the last commit",
        },
        {
          name: "--mixed",
          description:
            "Keep the changes in your working tree but not on the index",
        },
        {
          name: ["-N", "--intent-to-add"],
          description: "Mark removed paths as intent-to-add",
          dependsOn: ["--mixed"],
        },
        {
          name: "--no-refresh",
          description: "Skip refreshing the index after a mixed reset",
        },
        {
          name: "--recurse-submodules",
          description:
            "Also reset the working tree of all active submodules according to the commit recorded in the superproject",
        },
        {
          name: "--no-recurse-submodules",
          description: "Do not reset the working tree of submodules",
        },
        {
          name: "--merge",
          description:
            "Resets the index and updates the files in the working tree that are different" +
            " between 'commit' and HEAD",
        },
        {
          name: ["-q", "--quiet"],
          description: "Be quiet, only report errors",
          exclusiveOn: ["--no-quiet"],
        },
        {
          name: "--no-quiet",
          description: "Inverse of --quiet",
          exclusiveOn: ["-q", "--quiet"],
        },
        {
          name: "--pathspec-from-file",
          requiresSeparator: true,
          description:
            "Pathspec is passed in file <file> instead of commandline args",
          args: {
            name: "file",
            template: ["folders", "filepaths"],
            suggestions: ["-"],
          },
        },
        {
          name: "--pathspec-file-nul",
          description: "Pathspec elements are separated with NUL character",
          dependsOn: ["--pathspec-from-file"],
        },
        {
          name: ["-p", "--patch"],
          description:
            "Interactively select hunks in the difference between the index and <tree-ish>",
        },
        {
          name: ["-U", "--unified"],
          description:
            "Generate diffs with <n> lines of context in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: "--inter-hunk-context",
          description:
            "Show the context between diff hunks, up to <n> lines, in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: "--refresh",
          description: "Refresh the index after a mixed reset",
        },
        {
          name: "--auto-advance",
          description:
            "Auto advance to the next file when selecting hunks interactively",
        },
        { name: "--no-auto-advance", description: "Negate --auto-advance" },
      ],
      args: {
        isOptional: true,
        isVariadic: true,
        suggestions: headSuggestions,
        generators: [
          gitGenerators.treeish,
          gitGenerators.commits,
          gitGenerators.remoteLocalBranches,
        ],
      },
    },
    {
      name: "log",
      description: "Show commit logs",
      options: withShared(
        [
          {
            name: "--follow",
            description: "Show history of given file",
            args: {
              name: "file",
              template: "filepaths",
            },
          },
          {
            name: ["-q", "--quiet"],
            description: "Suppress diff output",
          },
          {
            name: "--show-signature",
            description: "Check the validity of a signed commit",
          },
          {
            name: "--source",
            description: "Show source",
          },
          {
            name: "--oneline",
            description: "Show each commit as a single line",
          },
          {
            name: ["-p", "-u", "--patch"],
            description: "Display the full diff of each commit",
          },
          {
            name: "--stat",
            description:
              "Include which files were altered and the relative number of lines that were added or deleted from each of them",
          },
          {
            name: "--grep",
            description:
              "Search for commits with a commit message that matches <pattern>",
            requiresSeparator: true,
            args: {
              name: "pattern",
            },
          },
          {
            name: "--author",
            description: "Search for commits by a particular author",
            requiresSeparator: true,
            args: {
              name: "pattern",
            },
          },
          {
            name: "--committer",
            description: "Search for commits by a particular committer",
            requiresSeparator: true,
            args: {
              name: "pattern",
            },
          },
          {
            name: ["-i", "--regexp-ignore-case"],
            description:
              "Match the regular expression limiting patterns without regard to letter case",
          },
          {
            name: "--invert-grep",
            description:
              "Limit the commits output to ones with a log message that does not match the pattern specified with --grep",
          },
          {
            name: "--all-match",
            description:
              "Limit the commits output to ones that match all given --grep, instead of ones that match at least one",
          },
          {
            name: ["-n", "--max-count"],
            description: "Limit the number of commits to output",
            args: {
              name: "number",
            },
          },
          {
            name: "--skip",
            description:
              "Skip <number> commits before starting to show the commit output",
            requiresSeparator: true,
            args: {
              name: "number",
            },
          },
          {
            name: ["--since", "--after"],
            description: "Show commits more recent than a specific date",
            requiresSeparator: true,
            args: {
              name: "date",
            },
          },
          {
            name: "--since-as-filter",
            description:
              "Show all commits more recent than a specific date, visiting all commits in the range rather than stopping at the first older one",
            requiresSeparator: true,
            args: {
              name: "date",
            },
          },
          {
            name: ["--until", "--before"],
            description: "Show commits older than a specific date",
            requiresSeparator: true,
            args: {
              name: "date",
            },
          },
          {
            name: "--merges",
            description: "Print only merge commits",
          },
          {
            name: "--no-merges",
            description: "Do not print commits with more than one parent",
          },
          {
            name: "--first-parent",
            description:
              "When finding commits to include, follow only the first parent commit upon seeing a merge commit",
          },
          {
            name: "--exclude-first-parent-only",
            description:
              "When finding commits to exclude (with a ^), follow only the first parent commit upon seeing a merge commit",
          },
          {
            name: "--all",
            description:
              "Pretend as if all the refs in refs/, along with HEAD, are listed on the command line",
          },
          {
            name: "--branches",
            description:
              "Pretend as if all the refs in refs/heads are listed on the command line",
            requiresSeparator: true,
            args: {
              name: "pattern",
              isOptional: true,
            },
          },
          {
            name: "--tags",
            description:
              "Pretend as if all the refs in refs/tags are listed on the command line",
            requiresSeparator: true,
            args: {
              name: "pattern",
              isOptional: true,
            },
          },
          {
            name: "--remotes",
            description:
              "Pretend as if all the refs in refs/remotes are listed on the command line",
            requiresSeparator: true,
            args: {
              name: "pattern",
              isOptional: true,
            },
          },
          {
            name: "--graph",
            description:
              "Draw a text-based graphical representation of the commit history on the left hand side of the output",
          },
          {
            name: "--decorate",
            description:
              "Print out the ref names of any commits that are shown",
            requiresSeparator: true,
            args: {
              name: "style",
              isOptional: true,
              suggestions: ["short", "full", "auto", "no"],
            },
          },
          {
            name: "--no-decorate",
            description: "Do not print out ref names",
          },
          {
            name: "--abbrev-commit",
            description:
              "Show a prefix that names the commit object uniquely instead of the full hexadecimal commit object name",
          },
          {
            name: ["--pretty", "--format"],
            description:
              "Pretty-print the contents of the commit logs in a given format",
            requiresSeparator: true,
            args: {
              name: "format",
              isOptional: true,
              suggestions: [
                "oneline",
                "short",
                "medium",
                "full",
                "fuller",
                "reference",
                "email",
                "raw",
                "format:",
              ],
            },
          },
          {
            name: "--date",
            description: "Format dates shown in human-readable format",
            requiresSeparator: true,
            args: {
              name: "format",
              suggestions: [
                "relative",
                "local",
                "iso",
                "iso-strict",
                "rfc",
                "short",
                "raw",
                "human",
                "unix",
                "default",
                "format:",
              ],
            },
          },
          {
            name: "--reverse",
            description:
              "Output the commits chosen to be shown in reverse order",
          },
          {
            name: ["-g", "--walk-reflogs"],
            description:
              "Walk reflog entries instead of the commit ancestry chain",
          },
          {
            name: "--name-only",
            description: "Show only names of changed files",
          },
          {
            name: "--name-status",
            description: "Show only names and status of changed files",
          },
          {
            name: "--shortstat",
            description:
              "Output only the last line of the --stat format containing total number of modified files",
          },
          {
            name: ["-s", "--no-patch"],
            description: "Suppress all output from the diff machinery",
          },
          {
            name: "-S",
            description:
              "Look for differences that change the number of occurrences of the specified string",
            args: {
              name: "string",
            },
          },
          {
            name: "-G",
            description:
              "Look for differences whose patch text contains added/removed lines that match <regex>",
            args: {
              name: "regex",
            },
          },
          {
            name: "-L",
            description:
              "Trace the evolution of the line range given by <start>,<end>, or by the function name regex <funcname>, within the <file>",
            isRepeatable: true,
            args: {
              name: "start,end:file",
            },
          },
          {
            name: "--diff-merges",
            description: "Specify diff format to be used for merge commits",
            requiresSeparator: true,
            args: {
              name: "format",
              suggestions: [
                "off",
                "on",
                "first-parent",
                "separate",
                "combined",
                "dense-combined",
                "remerge",
              ],
            },
          },
          {
            name: "--remerge-diff",
            description:
              "Produce remerge-diff output for merge commits. Shortcut for --diff-merges=remerge -p",
          },
          {
            name: "--decorate-refs",
            description:
              "For each candidate reference, do not use it for decoration if it matches any of the <pattern> parameters given to --decorate-refs-exclude or if it doesn't match any of the <pattern> parameters given to --decorate-refs",
            args: { name: "pattern" },
          },
          {
            name: "--decorate-refs-exclude",
            description:
              "For each candidate reference, do not use it for decoration if it matches any of the <pattern> parameters given to --decorate-refs-exclude or if it doesn't match any of the <pattern> parameters given to --decorate-refs",
            args: { name: "pattern" },
          },
          {
            name: "--clear-decorations",
            description:
              "When specified, this option clears all previous --decorate-refs or --decorate-refs-exclude options and relaxes the default decoration filter to include all references",
          },
          {
            name: ["--mailmap", "--use-mailmap"],
            description:
              "Use mailmap file to map author and committer names and email addresses to canonical real names and email addresses",
          },
          { name: "--no-mailmap", description: "Negate --mailmap" },
          { name: "--no-use-mailmap", description: "Negate --use-mailmap" },
          {
            name: "--full-diff",
            description:
              "Show the full diff for commits that touch the specified paths, not only the diff of those paths",
          },
          {
            name: "--log-size",
            description:
              "Include a line log size <number> in the output for each commit, where <number> is the length of that commit's message in bytes",
          },
        ],
        [
          ...prettyOptions,
          ...revListOptions,
          ...diffOptions,
          ...diffMergeOptions,
        ],
        ["--exit-code", "--quiet"]
      ),
      args: [
        {
          name: "since",
          isOptional: true,
          description: "Commit ID, branch name, HEAD, or revision reference",
          generators: gitGenerators.commits,
          suggestions: headSuggestions,
        },
        {
          name: "until",
          isOptional: true,
          description: "Commit ID, branch name, HEAD, or revision reference",
          generators: gitGenerators.commits,
          suggestions: headSuggestions,
        },
      ],
    },
    {
      name: "remote",
      description: "Manage remote repository",
      subcommands: [
        {
          name: "add",
          description: "Add a remote named <name> for the repository at <url>",
          args: [{ name: "name" }, { name: "repository url" }],
          options: [
            {
              name: ["-t", "--track"],
              description: "A refspec to track only <branch> is created",
              args: {
                name: "branch",
              },
            },
            {
              name: ["-m", "--master"],
              description:
                "A symbolic-ref refs/remotes/<name>/HEAD is set up to point at remote’s <master> branch",
              args: {
                name: "master",
              },
            },
            {
              name: ["-f", "--fetch"],
              description:
                "Git fetch <name> is run immediately after the remote information is set up",
            },
            {
              name: "--tags",
              description:
                "Git fetch <name> imports every tag from the remote repository",
            },
            {
              name: "--no-tags",
              description:
                "Git fetch <name> does not import tags from the remote repository",
            },
            {
              name: "--mirror",
              requiresSeparator: true,
              description: "Create fetch or push mirror",
              args: {
                name: "mode",
                isOptional: true,
                suggestions: ["fetch", "push"],
              },
            },
          ],
        },
        {
          name: "set-head",
          description: "Sets or deletes the default branch",
          args: [
            {
              name: "name",
              generators: gitGenerators.remotes,
              filterStrategy: "fuzzy",
            },
            {
              name: "branch",
              isOptional: true,
            },
          ],
          options: [
            {
              name: ["--auto", "-a"],
              description:
                "The remote is queried to determine its HEAD, then the symbolic-ref refs/remotes/<name>/HEAD is set to the same branch",
            },
            {
              name: ["--delete", "-d"],
              description:
                "The symbolic ref refs/remotes/<name>/HEAD is deleted",
            },
          ],
        },
        {
          name: "set-branches",
          description:
            "Changes the list of branches tracked by the named remote. This can be used to track a subset of the available remote branches after the initial setup for a remote",
          options: [
            {
              name: "--add",
              description:
                "Instead of replacing the list of currently tracked branches, adds to that list",
            },
          ],
          args: [
            {
              name: "name",
              generators: gitGenerators.remotes,
              filterStrategy: "fuzzy",
            },
            {
              name: "branch",
              isVariadic: true,
            },
          ],
        },
        {
          name: ["rm", "remove"],
          description: "Removes given remote [name]",
          args: {
            name: "remote",
            generators: gitGenerators.remotes,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "rename",
          description: "Rename the remote named <old> to <new>",
          args: [
            {
              name: "old remote",
              generators: gitGenerators.remotes,
              filterStrategy: "fuzzy",
            },
            {
              name: "new remote name",
            },
          ],
          options: [
            {
              name: "--progress",
              description: "Report progress while renaming",
            },
            {
              name: "--no-progress",
              description: "Do not report progress while renaming",
            },
          ],
        },
        {
          name: "get-url",
          description: "Retrieves the URLs for a remote",
          options: [
            {
              name: "--push",
              description: "Push URLs are queried rather than fetch URLs",
            },
            {
              name: "--all",
              description: "All URLs for the remote will be listed",
            },
          ],
          args: {
            name: "name",
            generators: gitGenerators.remotes,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "set-url",
          description: "Changes the URLs for the remote",
          args: [
            {
              name: "name",
              generators: gitGenerators.remotes,
              filterStrategy: "fuzzy",
            },
            {
              name: "newurl",
            },
            {
              name: "oldurl",
              isOptional: true,
            },
          ],
          options: [
            {
              name: "--push",
              description: "Push URLs are manipulated instead of fetch URLs",
            },
            {
              name: "--add",
              description:
                "Instead of changing existing URLs, new URL is added",
            },
            {
              name: "--delete",
              description:
                "Instead of changing existing URLs, all URLs matching regex <url> are deleted for remote <name>",
            },
          ],
        },
        {
          name: "show",
          description: "Gives some information about the remote [name]",
          args: {
            name: "name",
            isVariadic: true,
            generators: gitGenerators.remotes,
            filterStrategy: "fuzzy",
          },
          options: [
            {
              name: "-n",
              description:
                "The remote heads are not queried first with git ls-remote <name>; cached information is used instead",
            },
          ],
        },
        {
          name: "prune",
          description:
            "Equivalent to git fetch --prune [name], except that no new references will be fetched",
          args: {
            name: "name",
            isVariadic: true,
            generators: gitGenerators.remotes,
            filterStrategy: "fuzzy",
          },
          options: [
            {
              name: ["-n", "--dry-run"],
              description:
                "Report what branches would be pruned, but do not actually prune them",
            },
          ],
        },
        {
          name: "update",
          description:
            "Fetch updates for remotes or remote groups in the repository as defined by remotes.<group>",
          options: [
            {
              name: ["-p", "--prune"],
              description:
                "Prune remote-tracking branches that no longer exist on the remote, as git fetch --prune",
            },
          ],
          args: [
            {
              name: "group",
              isOptional: true,
              isVariadic: true,
            },
            {
              name: "remote",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
      ],
      options: [
        {
          name: ["-v", "--verbose"],
          description:
            "Be a little more verbose and show remote url after name. NOTE: This must be placed between remote and subcommand",
        },
      ],
    },
    {
      name: "fetch",
      description: "Download objects and refs from another repository",
      args: [
        {
          name: "remote",
          isOptional: true,
          generators: gitGenerators.remotes,
          filterStrategy: "fuzzy",
        },
        {
          name: "branch",
          isOptional: true,
          generators: gitGenerators.localBranches,
          filterStrategy: "fuzzy",
        },
        {
          name: "refspec",
          isOptional: true,
        },
      ],
      options: [
        {
          name: "--all",
          description: "Fetch all remotes",
        },
        {
          name: ["-a", "--append"],
          description:
            "Append ref names and object names of fetched refs to the existing contents of .git/FETCH_HEAD",
        },
        {
          name: "--atomic",
          description:
            "Use an atomic transaction to update local refs. Either all refs are updated, or on error, no refs are updated",
        },
        {
          name: "--depth",
          requiresSeparator: true,
          args: {
            name: "depth",
          },
          description:
            "Limit fetching to the specified number of commits from the tip of each remote branch history",
        },
        {
          name: "--deepen",
          requiresSeparator: true,
          args: {
            name: "depth",
          },
          description:
            "Similar to --depth, except it specifies the number of commits from the current shallow boundary instead of from the tip of each remote branch history",
        },
        {
          name: "--shallow-since",
          requiresSeparator: true,
          args: {
            name: "date",
          },
          description:
            "Deepen or shorten the history of a shallow repository to include all reachable commits after <date>",
        },
        {
          name: "--shallow-exclude",
          requiresSeparator: true,
          args: {
            name: "revision",
          },
          description:
            "Deepen or shorten the history of a shallow repository to exclude commits reachable from a specified remote branch or tag. This option can be specified multiple times",
        },
        {
          name: "--unshallow",
          description:
            "If the source repository is shallow, fetch as much as possible so that the current repository has the same history as the source repository",
        },
        {
          name: "--update-shallow",
          description:
            "By default when fetching from a shallow repository, git fetch refuses refs that require updating .git/shallow",
        },
        {
          name: ["--negotiation-restrict", "--negotiation-tip"],
          requiresSeparator: true,
          args: {
            name: "commit|glob",
            generators: gitGenerators.commits,
          },
          description:
            'Only report commits reachable from the given tips to the server as "have" lines during negotiation',
        },
        {
          name: "--dry-run",
          description: "Show what would be done, without making any changes",
        },
        {
          name: "--write-fetch-head",
          description:
            "Write the list of remote refs fetched in the FETCH_HEAD file directly under $GIT_DIR. This is the default",
        },
        {
          name: "--no-write-fetch-head",
          description: "Tells Git not to write the file",
        },
        {
          name: ["-f", "--force"],
          description: "This option overrides that check",
        },
        {
          name: ["-k", "--keep"],
          description: "Keep downloaded pack",
        },
        {
          name: ["-m", "--multiple"],
          description:
            "Allow several <repository> and <group> arguments to be specified. No <refspec>s may be specified",
        },
        {
          name: "--prefetch",
          description:
            "Modify the configured refspec to place all refs into the refs/prefetch/ namespace",
        },
        {
          name: "--porcelain",
          description:
            "Print the output to standard output in an easy-to-parse format for scripts",
        },
        {
          name: "--refetch",
          description:
            "Fetch all objects as a fresh clone would, instead of negotiating with the server to avoid transferring commits and objects already present locally",
        },
        {
          name: "--negotiate-only",
          description:
            "Do not fetch anything from the server, and instead print the ancestors of the provided --negotiation-tip arguments, which we have in common with the server",
        },
        {
          name: "--filter",
          description:
            "Request a subset of objects from the server (partial clone), e.g. blob:none or tree:0",
          requiresSeparator: true,
          args: {
            name: "filter-spec",
            suggestions: ["blob:none", "blob:limit=", "tree:0"],
          },
        },
        {
          name: ["--auto-maintenance", "--auto-gc"],
          description:
            "Run git maintenance run --auto at the end to perform automatic repository maintenance if",
        },
        {
          name: ["--no-auto-maintenance", "--no-auto-gc"],
          description:
            "Don't run git maintenance run --auto at the end to perform automatic repository maintenance",
        },
        {
          name: "--write-commit-graph",
          description:
            "Write a commit-graph after fetching. This overrides the config setting fetch.writeCommitGraph",
        },
        {
          name: "--no-write-commit-graph",
          description:
            "Don't write a commit-graph after fetching. This overrides the config setting fetch.writeCommitGraph",
        },
        {
          name: ["-p", "--prune"],
          description:
            "Before fetching, remove any remote-tracking references that no longer exist on the remote",
        },
        {
          name: ["-P", "--prune-tags"],
          description:
            "Before fetching, remove any local tags that no longer exist on the remote if --prune is enabled",
        },
        {
          name: ["-n", "--no-tags"],
          description:
            "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following",
        },
        {
          name: "--refmap",
          requiresSeparator: true,
          args: {
            name: "refspec",
          },
          description:
            "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository",
        },
        {
          name: ["-t", "--tags"],
          description:
            "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following",
        },
        {
          name: "--recurse-submodules",
          requiresSeparator: true,
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["yes", "on-demand", "no"],
          },
          description:
            "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository",
        },
        {
          name: ["-j", "--jobs"],
          args: {
            name: "n",
          },
          description:
            "Number of parallel children to be used for all forms of fetching",
        },
        {
          name: "--no-recurse-submodules",
          description:
            "Disable recursive fetching of submodules (this has the same effect as using the --recurse-submodules=no option)",
        },
        {
          name: "--set-upstream",
          description:
            "If the remote is fetched successfully, add upstream (tracking) reference, used by argument-less git-pull[1] and other commands",
        },
        {
          name: "--submodule-prefix",
          requiresSeparator: true,
          args: {
            name: "path",
          },
          description:
            'Prepend <path> to paths printed in informative messages such as ”Fetching submodule foo". This option is used internally when recursing over submodules',
        },
        {
          name: "--recurse-submodules-default",
          requiresSeparator: true,
          args: { name: "mode", suggestions: ["yes", "on-demand"] },
          description:
            "This option is used internally to temporarily provide a non-negative default value for the --recurse-submodules option",
        },
        {
          name: ["-u", "--update-head-ok"],
          description:
            "By default git fetch refuses to update the head which corresponds to the current branch. This flag disables the check. This is purely for the internal use for git pull to communicate with git fetch, and unless you are implementing your own Porcelain you are not supposed to use it",
        },
        {
          name: "--upload-pack",
          args: {
            name: "upload-pack",
          },
          description:
            "When given, and the repository to fetch from is handled by git fetch-pack, --exec=<upload-pack> is passed to the command to specify non-default path for the command run on the other end",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Pass --quiet to git-fetch-pack and silence any other internally used git commands. Progress is not reported to the standard error stream",
        },
        {
          name: ["-v", "--verbose"],
          description: "Be verbose",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified",
        },
        {
          name: ["-o", "--server-option"],
          args: {
            name: "option",
          },
          description:
            "Transmit the given string to the server when communicating using protocol version 2. The given string must not contain a NUL or LF character",
        },
        {
          name: "--show-forced-updates",
          description:
            "By default, git checks if a branch is force-updated during fetch. This can be disabled through fetch.showForcedUpdates, but the --show-forced-updates option guarantees this check occurs",
        },
        {
          name: "--no-show-forced-updates",
          description:
            "By default, git checks if a branch is force-updated during fetch. Pass --no-show-forced-updates or set fetch.showForcedUpdates to false to skip this check for performance reasons",
        },
        {
          name: ["-4", "--ipv4"],
          description: "Use IPv4 addresses only, ignoring IPv6 addresses",
        },
        {
          name: ["-6", "--ipv6"],
          description: "Use IPv6 addresses only, ignoring IPv4 addresses",
        },
        {
          name: "--stdin",
          description:
            'Read refspecs, one per line, from stdin in addition to those provided as arguments. The "tag <name>" format is not supported',
        },
        { name: "--no-all", description: "Negate --all" },
        {
          name: "--negotiation-include",
          description:
            'Ensure that the commits at the given tips are always sent as "have" lines during fetch negotiation, regardless of what the negotiation algorithm selects',
          args: { name: "commit", generators: gitGenerators.commits },
        },
      ],
    },
    {
      name: "stash",
      description: "Temporarily stores all the modified tracked files",
      requiresSubcommand: false,
      subcommands: [
        {
          name: "push", // TODO: support for no subcommand is missing
          description:
            "Save your local modifications to a new stash entry and roll them back to HEAD",
          options: [
            {
              name: ["-p", "--patch"],
              description:
                "Interactively select hunks from the diff between HEAD and the working tree to be stashed",
            },
            {
              name: ["-U", "--unified"],
              description:
                "Generate diffs with <n> lines of context in interactive patch mode",
              args: {
                name: "n",
              },
            },
            {
              name: "--inter-hunk-context",
              description:
                "Show the context between diff hunks, up to <n> lines, in interactive patch mode",
              args: {
                name: "n",
              },
            },
            {
              name: ["-S", "--staged"],
              description:
                "Stash only the changes that are currently staged, then remove them from the index and working tree",
            },
            {
              name: ["-k", "--keep-index"],
              description:
                "All changed already added to the index are left intact",
            },
            {
              name: ["-u", "--include-untracked"],
              description:
                "All untracked files are also stashed and then cleaned up",
            },
            {
              name: ["-a", "--all"],
              description: "All ignored and untracked files are also stashed",
            },
            {
              name: ["-q", "--quiet"],
              description: "Quiet, suppress feedback messages",
            },
            {
              name: ["-m", "--message"],
              insertValue: "-m {cursor}",
              description: "Use the given <msg> as the stash message",
              args: {
                name: "message",
              },
            },
            {
              name: "--pathspec-from-file",
              requiresSeparator: true,
              description:
                "Pathspec is passed in <file> instead of commandline args",
              args: {
                name: "file",
                template: "filepaths",
                suggestions: ["-"],
              },
            },
            {
              name: "--pathspec-file-nul",
              description: "Pathspec elements are separated with NUL character",
              dependsOn: ["--pathspec-from-file"],
            },
            {
              name: "--",
              description:
                "Separates pathsec from options for disambiguation purposes",
            },
            { name: "--no-keep-index", description: "Negate --keep-index" },
            {
              name: "--no-include-untracked",
              description: "Negate --include-untracked",
            },
            {
              name: "--auto-advance",
              description:
                "Auto advance to the next file when selecting hunks interactively",
            },
            { name: "--no-auto-advance", description: "Negate --auto-advance" },
            // TODO: pathspec
          ],
        },
        {
          name: "show",
          description: "Show the changes recorded in the stash entry as a diff",
          args: {
            name: "stash",
            isOptional: true,
            generators: gitGenerators.stashes,
            filterStrategy: "fuzzy",
          },
          options: [
            {
              name: ["-u", "--include-untracked"],
              description:
                "Show the untracked files in the stash entry as part of the diff",
            },
            {
              name: "--only-untracked",
              description:
                "Show only the untracked files in the stash entry as part of the diff",
            },
          ],
        },
        {
          name: "save",
          description:
            "Temporarily stores all the modified tracked files (deprecated in favour of git stash push)",
          deprecated: true,
          options: [
            {
              name: ["-p", "--patch"],
              description:
                "Interactively select hunks from the diff between HEAD and the working tree to be stashed",
            },
            {
              name: ["-S", "--staged"],
              description: "Stash only the changes that are currently staged",
            },
            {
              name: ["-k", "--keep-index"],
              description:
                "All changed already added to the index are left intact",
            },
            {
              name: ["-u", "--include-untracked"],
              description:
                "All untracked files are also stashed and then cleaned up",
            },
            {
              name: ["-a", "--all"],
              description: "All ignored and untracked files are also stashed",
            },
            {
              name: ["-q", "--quiet"],
              description: "Quiet, suppress feedback messages",
            },
            {
              name: ["-U", "--unified"],
              description: "Generate diffs with <n> lines of context",
              args: { name: "n" },
            },
            {
              name: "--inter-hunk-context",
              description:
                "Show the context between diff hunks, up to the specified number of lines",
              args: { name: "n" },
            },
            {
              name: ["-m", "--message"],
              description: "Stash message",
              args: { name: "message" },
            },
            { name: "--no-keep-index", description: "Negate --keep-index" },
            {
              name: "--auto-advance",
              description:
                "Auto advance to the next file when selecting hunks interactively",
            },
            { name: "--no-auto-advance", description: "Negate --auto-advance" },
          ],
          args: {
            name: "message",
            isOptional: true,
          },
        },
        {
          name: "pop",
          description: "Restores the most recently stashed files",
          options: [
            {
              name: "--index",
              description:
                "Tries to reinstate not only the working tree's changes, but also the index's ones",
            },
            {
              name: ["-q", "--quiet"],
              description: "Quiet, suppress feedback messages",
            },
          ],
          args: {
            name: "stash",
            isOptional: true,
            generators: gitGenerators.stashes,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "list",
          description: "Lists all stashed changesets",
        },
        {
          name: "drop",
          description: "Discards the most recently stashed changeset",
          options: [
            {
              name: ["-q", "--quiet"],
              description: "Quiet, suppress feedback messages",
            },
          ],
          args: {
            name: "stash",
            isOptional: true,
            generators: gitGenerators.stashes,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "clear",
          description: "Remove all the stash entries",
        },
        {
          name: "apply",
          description:
            "Like pop, but do not remove the state from the stash list",
          options: [
            {
              name: "--index",
              description:
                "Tries to reinstate not only the working tree's changes, but also the index's ones",
            },
            {
              name: ["-q", "--quiet"],
              description: "Quiet, suppress feedback messages",
            },
            {
              name: "--label-ours",
              description: "Label for the upstream side in conflict markers",
              args: { name: "label" },
            },
            {
              name: "--label-theirs",
              description: "Label for the stashed side in conflict markers",
              args: { name: "label" },
            },
            {
              name: "--label-base",
              description: "Label for the base in diff3 conflict markers",
              args: { name: "label" },
            },
          ],
          args: {
            name: "stash",
            isOptional: true,
            generators: gitGenerators.stashes,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "branch",
          description: "Creates and checks out a new branch named",
          insertValue: "branch {cursor}",
          args: [
            {
              name: "branch",
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              name: "stash",
              isOptional: true,
              generators: gitGenerators.stashes,
              filterStrategy: "fuzzy",
            },
          ],
        },
        {
          name: "create",
          description: "Creates a stash entry",
          args: {
            name: "message",
            isOptional: true,
          },
        },
        {
          name: "store",
          description:
            "Store a given stash in the stash ref, updating the stash reflog",
          options: [
            {
              name: ["-m", "--message"],
              insertValue: "-m {cursor}",
              description: "Use the given <msg> as the stash message",
              args: {
                name: "message",
              },
            },
            {
              name: ["-q", "--quiet"],
              description: "Quiet, suppress feedback messages",
            },
          ],
          args: [
            {
              name: "message",
            },
            {
              name: "commit",
              generators: gitGenerators.commits,
            },
          ],
        },
        {
          name: "export",
          description:
            "Export the specified stashes, or all of them, to a chain of commits that can be transferred with fetch and push",
          options: [
            {
              name: "--print",
              description:
                "Create the chain of commits without storing it in a ref and print its object ID",
              exclusiveOn: ["--to-ref"],
            },
            {
              name: "--to-ref",
              description:
                "Create the chain of commits and store it to the specified ref",
              exclusiveOn: ["--print"],
              args: {
                name: "ref",
              },
            },
          ],
          args: {
            name: "stash",
            isOptional: true,
            isVariadic: true,
            generators: gitGenerators.stashes,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "import",
          description:
            "Import stashes from a commit created by export and add them to the list of stashes",
          args: {
            name: "commit",
            generators: gitGenerators.commits,
          },
        },
      ],
    },
    {
      name: "reflog",
      description: "Manage reflog information",
      args: { name: "ref", isOptional: true, generators: gitGenerators.revs },
      options: [
        {
          name: "--relative-date",
          description: "Show date info",
        },
        {
          name: "--all",
          description: "Show all refs",
        },
      ],
      subcommands: [
        {
          name: "show",
          description:
            "Show the log of the reference provided (HEAD by default); takes git log options",
          args: {
            name: "ref",
            isOptional: true,
            generators: gitGenerators.revs,
          },
          options: [
            {
              name: "--relative-date",
              description: "Show dates relative to the current time",
            },
            { name: "--all", description: "Show reflogs of all refs" },
          ],
        },
        {
          name: "list",
          description: "List all refs which have a corresponding reflog",
        },
        {
          name: "exists",
          description: "Check whether a ref has a reflog",
          args: { name: "ref", generators: gitGenerators.revs },
        },
        {
          name: "write",
          description:
            "Write a single entry to the reflog of a given reference",
          args: [
            { name: "ref" },
            { name: "old-oid" },
            { name: "new-oid" },
            { name: "message" },
          ],
        },
        {
          name: "delete",
          description: "Delete single entries from the reflog",
          args: { name: "ref@{specifier}", isVariadic: true },
          options: [
            {
              name: ["-n", "--dry-run"],
              description:
                "Do not actually prune any entries; just show what would have been pruned",
            },
            {
              name: "--verbose",
              description: "Print extra information on screen",
            },
            {
              name: "--rewrite",
              description:
                "If a reflog entry's predecessor is pruned, adjust its old SHA-1 to the new SHA-1 of the entry that now precedes it",
            },
            {
              name: "--updateref",
              description:
                "Update the reference to the value of the top reflog entry if the previous top entry was pruned",
            },
          ],
        },
        {
          name: "drop",
          description:
            "Completely remove the reflog for the specified references",
          args: {
            name: "refs",
            isOptional: true,
            isVariadic: true,
            generators: gitGenerators.revs,
          },
          options: [
            {
              name: "--all",
              description:
                "Drop the reflogs of all references from all worktrees",
            },
            {
              name: "--single-worktree",
              description:
                "With --all, only drop reflogs from the current worktree",
            },
          ],
        },
        {
          name: "expire",
          description: "Prune older reflog entries",
          args: {
            name: "refs",
            isOptional: true,
            isVariadic: true,
            generators: gitGenerators.revs,
          },
          options: [
            {
              name: "--expire",
              description: "Prune entries older than the specified time",
              args: { name: "time" },
            },
            {
              name: "--expire-unreachable",
              description:
                "Prune entries older than <time> that are not reachable from the current tip of the branch",
              args: { name: "time" },
            },
            {
              name: "--stale-fix",
              description:
                "Prune any reflog entries that point to broken commits",
            },
            {
              name: ["-n", "--dry-run"],
              description:
                "Do not actually prune any entries; just show what would have been pruned",
            },
            {
              name: "--verbose",
              description: "Print extra information on screen",
            },
            {
              name: "--rewrite",
              description:
                "If a reflog entry's predecessor is pruned, adjust its old SHA-1 to the new SHA-1 of the entry that now precedes it",
            },
            {
              name: "--updateref",
              description:
                "Update the reference to the value of the top reflog entry if the previous top entry was pruned",
            },
            {
              name: "--all",
              description: "Process the reflogs of all references",
            },
            {
              name: "--single-worktree",
              description:
                "With --all, only process reflogs from the current worktree",
            },
          ],
        },
      ],
    },
    {
      name: "clone",
      description: "Clone a repository into a new directory",
      args: [
        {
          name: "repository",
          description: "Git library to be cloned",
        },
        {
          name: "directory",
          description: "Specify the new directory name or target folder",
          template: "folders",
          isOptional: true,
        },
      ],
      options: [
        {
          name: ["-l", "--local"],
          description: "Bypasses the normal git aware transport mechanism",
        },
        {
          name: "--no-hardlinks",
          description:
            "Force the cloning process from a repository on a local filesystem to copy the files under the .git/objects directory instead of using hardlinks",
        },
        {
          name: ["-s", "--shared"],
          isDangerous: true,
          description:
            "Automatically setup .git/objects/info/alternates to share the objects with the source repository",
        },
        {
          name: "--reference",
          description:
            "If the reference repository is on the local machine, automatically setup",
          args: {
            name: "repository",
          },
        },
        {
          name: "--reference-if-able",
          description:
            "If the reference repository is on the local machine, automatically setup. Non existing directory is skipped with a warning",
          args: {
            name: "repository",
          },
        },
        {
          name: "--dissociate",
          description:
            "Borrow the objects from reference repositories specified with the --reference options only to reduce network transfer, and stop borrowing from them after a clone is made by making necessary local copies of borrowed objects",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Operate quietly. Progress is not reported to the standard error stream",
        },
        {
          name: ["-v", "--verbose"],
          description:
            "Run verbosely. Does not affect the reporting of progress status to the standard error stream",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless --quiet is specified. This flag forces progress status even if the standard error stream is not directed to a terminal",
        },
        {
          name: "--server-option",
          description:
            "Transmit the given string to the server when communicating using protocol version 2. The given string must not contain a NUL or LF character. The server’s handling of server options, including unknown ones, is server-specific. When multiple --server-option=<option> are given, they are all sent to the other side in the order listed on the command line",
          requiresSeparator: true,
          args: {
            name: "option",
          },
        },
        {
          name: ["-n", "--no-checkout"],
          description:
            "No checkout of HEAD is performed after the clone is complete",
        },
        {
          name: "--bare",
          description:
            "Make a bare Git repository. That is, instead of creating <directory> and placing the administrative files in <directory>/.git, make the <directory> itself the $GIT_DIR. This obviously implies the --no-checkout because there is nowhere to check out the working tree. Also the branch heads at the remote are copied directly to corresponding local branch heads, without mapping them to refs/remotes/origin/. When this option is used, neither remote-tracking branches nor the related configuration variables are created",
        },
        {
          name: "--sparse",
          description:
            "Initialize the sparse-checkout file so the working directory starts with only the files in the root of the repository. The sparse-checkout file can be modified to grow the working directory as needed",
        },
        {
          name: "--filter",
          description:
            "Use the partial clone feature and request that the server sends a subset of reachable objects according to a given object filter. When using --filter, the supplied <filter-spec> is used for the partial clone filter. For example, --filter=blob:none will filter out all blobs (file contents) until needed by Git. Also, --filter=blob:limit=<size> will filter out all blobs of size at least <size>. For more details on filter specifications, see the --filter option in git-rev-list[1]",
          requiresSeparator: true,
          args: { name: "filter spec" },
        },
        {
          name: "--mirror",
          description:
            "Set up a mirror of the source repository. This implies --bare. Compared to --bare, --mirror not only maps local branches of the source to local branches of the target, it maps all refs (including remote-tracking branches, notes etc.) and sets up a refspec configuration such that all these refs are overwritten by a git remote update in the target repository",
        },
        {
          name: ["-o", "--origin"],
          description:
            "Instead of using the remote name origin to keep track of the upstream repository, use <name>. Overrides clone.defaultRemoteName from the config",
          args: { name: "name" },
        },
        {
          name: ["-b", "--branch"],
          description:
            "Instead of pointing the newly created HEAD to the branch pointed to by the cloned repository’s HEAD, point to <name> branch instead. In a non-bare repository, this is the branch that will be checked out. --branch can also take tags and detaches the HEAD at that commit in the resulting repository",
          args: { name: "branch name" },
        },
        {
          name: ["-u", "--upload-pack"],
          description:
            "When given, and the repository to clone from is accessed via ssh, this specifies a non-default path for the command run on the other end",
          args: {
            name: "upload pack",
          },
        },
        {
          name: "--template",
          description:
            "Specify the directory from which templates will be used",
          requiresSeparator: true,
          args: {
            name: "template directory",
          },
        },
        {
          name: ["-c", "--config"],
          description:
            "Set a configuration variable in the newly-created repository; this takes effect immediately after the repository is initialized, but before the remote history is fetched or any files checked out. The key is in the same format as expected by git-config[1] (e.g., core.eol=true). If multiple values are given for the same key, each value will be written to the config file. This makes it safe, for example, to add additional fetch refspecs to the origin remote. Due to limitations of the current implementation, some configuration variables do not take effect until after the initial fetch and checkout. Configuration variables known to not take effect are: remote.<name>.mirror and remote.<name>.tagOpt. Use the corresponding --mirror and --no-tags options instead",
          args: { name: "key=value" },
        },
        {
          name: "--depth",
          description:
            "Create a shallow clone with a history truncated to the specified number of commits. Implies --single-branch unless --no-single-branch is given to fetch the histories near the tips of all branches. If you want to clone submodules shallowly, also pass --shallow-submodules",
          args: {
            name: "depth",
          },
        },
        {
          name: "--shallow-since",
          description:
            "Create a shallow clone with a history after the specified time",
          requiresSeparator: true,
          args: {
            name: "date",
          },
        },
        {
          name: "--shallow-exclude",
          description:
            "Create a shallow clone with a history, excluding commits reachable from a specified remote branch or tag. This option can be specified multiple times",
          requiresSeparator: true,
          args: {
            name: "revision",
          },
        },
        {
          name: "--single-branch",
          description:
            "Clone only the history leading to the tip of a single branch, either specified by the --branch option or the primary branch remote’s HEAD points at. Further fetches into the resulting repository will only update the remote-tracking branch for the branch this option was used for the initial cloning. If the HEAD at the remote did not point at any branch when --single-branch clone was made, no remote-tracking branch is created",
        },
        {
          name: "--no-single-branch",
          description:
            "Do not clone only the history leading to the tip of a single branch, either specified by the --branch option or the primary branch remote’s HEAD points at. Further fetches into the resulting repository will only update the remote-tracking branch for the branch this option was used for the initial cloning. If the HEAD at the remote did not point at any branch when --single-branch clone was made, no remote-tracking branch is created",
        },
        {
          name: "--no-tags",
          description:
            "Don’t clone any tags, and set remote.<remote>.tagOpt=--no-tags in the config, ensuring that future git pull and git fetch operations won’t follow any tags. Subsequent explicit tag fetches will still work, (see git-fetch[1])",
        },
        {
          name: ["--recurse-submodules", "--recursive"],
          description:
            "After the clone is created, initialize and clone submodules within based on the provided pathspec. If no pathspec is provided, all submodules are initialized and cloned. This option can be given multiple times for pathspecs consisting of multiple entries",
          args: {
            isOptional: true,
            name: "pathspec",
          },
        },
        {
          name: "--also-filter-submodules",
          description:
            "Also apply the partial clone filter to any submodules in the repository. Requires --filter and --recurse-submodules",
        },
        {
          name: "--reject-shallow",
          description: "Fail if the source repository is a shallow repository",
        },
        {
          name: "--revision",
          description:
            "Create a new repository, and fetch the history leading to the given revision <rev> (and nothing else), without creating any remote-tracking branch, and without creating any local branch, and detach HEAD to <rev>",
          requiresSeparator: true,
          args: {
            name: "rev",
          },
        },
        {
          name: "--ref-format",
          description:
            "Specify the given ref storage format for the repository",
          requiresSeparator: true,
          args: {
            name: "format",
            suggestions: ["files", "reftable"],
          },
        },
        {
          name: "--bundle-uri",
          description:
            "Before fetching from the remote, fetch a bundle from the given <uri> and unbundle the data into the local repository",
          requiresSeparator: true,
          args: {
            name: "uri",
          },
        },
        {
          name: ["-4", "--ipv4"],
          description: "Use IPv4 addresses only, ignoring IPv6 addresses",
        },
        {
          name: ["-6", "--ipv6"],
          description: "Use IPv6 addresses only, ignoring IPv4 addresses",
        },
        {
          name: "--shallow-submodules",
          description:
            "All submodules which are cloned will be shallow with a depth of 1",
        },
        {
          name: "--no-shallow-submodules",
          description: "Disable --shallow-submodules",
        },
        {
          name: "--remote-submodules",
          description:
            "All submodules which are cloned will use the status of the submodule’s remote-tracking branch to update the submodule, rather than the superproject’s recorded SHA-1. Equivalent to passing --remote to git submodule update",
        },
        {
          name: "--no-remote-submodules",
          description: "Disable --remote-submodules",
        },
        {
          name: ["-j", "--jobs"],
          description:
            "The number of submodules fetched at the same time. Defaults to the submodule.fetchJobs option",
          args: { name: "n" },
        },
        {
          name: "--separate-git-dir",
          description:
            "Instead of placing the cloned repository where it is supposed to be, place the cloned repository at the specified directory, then make a filesystem-agnostic Git symbolic link to there. The result is Git repository can be separated from working tree",
          requiresSeparator: true,
          args: {
            name: "git dir",
          },
        },
        { name: "--no-reject-shallow", description: "Negate --reject-shallow" },
        {
          name: "--tags",
          description: "Control whether or not tags will be cloned",
        },
      ],
    },
    {
      name: "init",
      description:
        "Create an empty Git repository or reinitialize an existing one",
      args: {
        name: "directory",
        isOptional: true,
      },
      options: [
        {
          name: ["-q", "--quiet"],
          description: "Only print error and warning messages",
        },
        {
          name: "--bare",
          description: "Create a bare repository",
        },
        {
          name: "--object-format",
          description: "Specify the given object format",
          args: {
            name: "format",
            suggestions: ["sha1", "sha256"],
          },
        },
        {
          name: "--template",
          description:
            "Specify the directory from which templates will be used",
          args: {
            name: "template_directory",
            template: "folders",
          },
        },
        {
          name: "--separate-git-dir",
          description:
            "Instead of initializing the repository as a directory to either $GIT_DIR or ./.git/, create a text file there containing the path to the actual repository. This file acts as filesystem-agnostic Git symbolic link to the repository",
          args: {
            name: "git dir",
          },
        },
        {
          name: ["-b", "--initial-branch"],
          description: "Initial branch for new repo",
          args: {
            isOptional: true,
            name: "branch-name",
          },
        },
        {
          name: "--shared",
          description:
            "Specify that the Git repository is to be shared amongst several users. This allows users belonging to the same group to push into that repository",
          args: {
            isOptional: true,
            suggestions: [
              {
                name: "false",
                description: "Use permissions reported by umask(2)",
              },
              {
                name: "true",
                description: "Make the repository group-writable",
              },
              {
                name: "umask",
                description: "Use permissions reported by umask(2)",
              },
              {
                name: "group",
                description: "Make the repository group-writable",
              },
              {
                name: "all",
                description:
                  "Same as group, but make the repository readable by all users",
              },
              {
                name: "world",
                description:
                  "Same as group, but make the repository readable by all users",
              },
              {
                name: "everybody",
                description:
                  "Same as group, but make the repository readable by all users",
              },
              {
                name: "0xxx",
                description:
                  "0xxx is an octal number and each file will have mode 0xxx. 0xxx will override users' umask(2) value (and not only loosen permissions as group and all does)",
              },
            ],
          },
        },
        {
          name: "--ref-format",
          description:
            "Specify the given ref storage format for the repository",
          requiresSeparator: true,
          args: {
            name: "format",
            suggestions: ["files", "reftable"],
          },
        },
      ],
    },
    {
      name: "mv",
      description: "Move or rename a file, a directory, or a symlink",
      args: [
        {
          name: "source",
          description: "File to move",
          template: "filepaths",
        },
        {
          name: "destination",
          description: "Location to move to",
          template: "folders",
        },
      ],
      options: [
        {
          name: ["-f", "--force"],
          description:
            "Force renaming or moving of a file even if the target exists",
        },
        {
          name: "-k",
          description:
            "Skip move or rename actions which would lead to an error condition",
        },
        {
          name: ["-n", "--dry-run"],
          description: "Do nothing; only show what would happen",
        },
        {
          name: ["-v", "--verbose"],
          description: "Report the names of files as they are moved",
        },
        {
          name: "--sparse",
          description:
            "Allow updating index entries outside of the sparse-checkout cone",
        },
      ],
    },
    {
      name: "rm",
      description: "Remove files from the working tree and from the index",
      args: {
        isVariadic: true,
        suggestions: [
          {
            name: ".",
            description: "Current directory",
            icon: "fig://icon?type=folder",
          },
        ],
        generators: gitGenerators.files_for_staging,
      },
      options: [
        {
          name: "--",
          description:
            "Used to separate command-line options from the list of files",
        },
        { name: "--cached", description: "Only remove from the index" },
        {
          name: ["-f", "--force"],
          description: "Override the up-to-date check",
        },
        {
          name: ["-n", "--dry-run"],
          description:
            "Don’t actually remove any file(s). Instead, just show if they exist in the index and would otherwise be removed by the command",
        },
        { name: "-r", description: "Allow recursive removal" },
        {
          name: ["-q", "--quiet"],
          description: "Do not list removed files",
        },
        {
          name: "--ignore-unmatch",
          description: "Exit with a zero status even if no files matched",
        },
        {
          name: "--sparse",
          description:
            "Allow updating index entries outside of the sparse-checkout cone",
        },
        {
          name: "--pathspec-from-file",
          requiresSeparator: true,
          description:
            "Pathspec is passed in <file> instead of commandline args",
          args: {
            name: "file",
            template: "filepaths",
            suggestions: ["-"],
          },
        },
        {
          name: "--pathspec-file-nul",
          description: "Pathspec elements are separated with NUL character",
          dependsOn: ["--pathspec-from-file"],
        },
      ],
    },
    {
      name: "bisect",
      description: "Use binary search to find the commit that introduced a bug",
      subcommands: [
        {
          name: "start",
          description: "Reset bisect state and start bisection",
          args: [
            {
              name: "bad",
              isOptional: true,
              generators: gitGenerators.revs,
              suggestions: headSuggestions,
            },
            {
              name: "good",
              isOptional: true,
              generators: [gitGenerators.revs, gitGenerators.revs],
              suggestions: headSuggestions,
              isVariadic: true,
            },
          ],
          options: [
            {
              name: "--term-new",
              description:
                "Specify the alias to mark commits as new during the bisect process",
              args: {
                name: "term",
                description:
                  "Specifying: fixed, would require using git bisect fixed instead of git bisect new",
              },
            },
            {
              name: "--term-bad",
              description:
                "Specify the alias to mark commits as bad during the bisect process",
              args: {
                name: "term",
                description:
                  "Specifying: broken, would require using git bisect broken instead of git bisect bad",
              },
            },
            {
              name: "--term-good",
              description:
                "Specify the alias to mark commits as good during the bisect process",
              args: {
                name: "term",
                description:
                  "Specifying: fixed, would require using git bisect fixed instead of git bisect good",
              },
            },
            {
              name: "--term-old",
              description:
                "Specify the alias to mark commits as old during the bisect process",
              args: {
                name: "term",
                description:
                  "Specifying: broken, would require using git bisect broken instead of git bisect old",
              },
            },
            {
              name: "--no-checkout",
              description:
                "Do not checkout the new working tree at each iteration of the bisection process. Instead just update a special reference named BISECT_HEAD to make it point to the commit that should be tested",
            },
            {
              name: "--first-parent",
              description:
                "Follow only the first parent commit upon seeing a merge commit. In detecting regressions introduced through the merging of a branch, the merge commit will be identified as introduction of the bug and its ancestors will be ignored",
            },
            {
              name: "--",
              description:
                "Stop taking subcommand arguments and options. Starts taking paths to bisect",
            },
            {
              name: "--reset-when-found",
              description:
                "Once the first bad commit is found, report it and clean up the bisection state",
              requiresSeparator: true,
              args: {
                name: "where",
                isOptional: true,
                suggestions: ["original", "found"],
              },
            },
          ],
        },
        {
          name: "bad",
          description: "Mark commits as bad",
          args: {
            name: "rev",
            isOptional: true,
            generators: gitGenerators.revs,
            suggestions: headSuggestions,
          },
        },
        {
          name: "new",
          description: "Mark commits as new",
          args: {
            name: "rev",
            isOptional: true,
            generators: gitGenerators.revs,
            suggestions: headSuggestions,
          },
        },
        {
          name: "old",
          description: "Mark commits as old",
          args: {
            name: "rev",
            isOptional: true,
            generators: gitGenerators.revs,
            suggestions: headSuggestions,
            isVariadic: true,
          },
        },
        {
          name: "good",
          description: "Mark commits as good",
          args: {
            name: "rev",
            isOptional: true,
            generators: gitGenerators.revs,
            suggestions: headSuggestions,
            isVariadic: true,
          },
        },
        {
          name: "next",
          description: "Find next bisection to test and check it out",
        },
        {
          name: "terms",
          description:
            "Show the terms used for old and new commits (default: bad, good)",
          options: [
            {
              name: "--term-old",
              description: "You can get just the old (respectively new) term",
            },
            {
              name: "--term-good",
              description: "You can get just the old (respectively new) term",
            },
            {
              name: ["--term-new", "--term-bad"],
              description: "You can get just the new term",
            },
          ],
        },
        {
          name: "skip",
          description: "Mark <rev>... untestable revisions",
          args: {
            name: "rev | range",
            isVariadic: true,
            isOptional: true,
            generators: gitGenerators.revs,
            suggestions: headSuggestions,
          },
        },
        {
          name: "reset",
          description: "Finish bisection search and go back to commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
            suggestions: headSuggestions,
          },
        },
        {
          name: ["visualize", "view"],
          description: "See the currently remaining suspects in gitk",
        },
        {
          name: "replay",
          description: "Replay bisection log",
          args: {
            name: "logfile",
            template: "filepaths",
          },
        },
        {
          name: "log",
          description: "Show bisect log",
        },
        {
          name: "run",
          description: "Use <cmd>... to automatically bisect",
          args: {
            name: "cmd",
            isVariadic: true,
            isCommand: true,
          },
          options: [
            {
              name: "--reset-when-found",
              description:
                "Once the first bad commit is found, report it and clean up the bisection state",
              requiresSeparator: true,
              args: {
                name: "where",
                isOptional: true,
                suggestions: ["original", "found"],
              },
            },
          ],
        },
        {
          name: "help",
          args: {
            name: "Get help text",
          },
        },
      ],
      args: {
        name: "paths",
        template: ["filepaths", "folders"],
      },
    },
    {
      name: "grep",
      description: "Print lines matching a pattern",
      args: [
        {
          name: "pattern",
        },
        {
          name: "rev or path",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: [
        {
          name: "--cached",
          description:
            "Instead of searching tracked files in the working tree, search blobs registered in the index file",
        },
        {
          name: "--no-index",
          description:
            "Search files in the current directory that is not managed by Git",
        },
        {
          name: "--untracked",
          description:
            "In addition to searching in the tracked files in the working tree, search also in untracked files",
        },
        {
          name: "--exclude-standard",
          description:
            "Do not pay attention to ignored files specified via the .gitignore mechanism",
        },
        {
          name: "--recurse-submodules",
          description:
            "Recursively search in each submodule that is active and checked out in the repository",
        },
        {
          name: ["-v", "--invert-match"],
          description: "Select non-matching lines",
        },
        {
          name: ["-i", "--ignore-case"],
          description:
            "Ignore case differences between the patterns and the files",
        },
        {
          name: ["-w", "--word-regexp"],
          description: "Match the pattern only at word boundary",
        },
        {
          name: ["-a", "--text"],
          description: "Process binary files as if they were text",
        },
        {
          name: "-I",
          description: "Don't match the pattern in binary files",
        },
        {
          name: "--max-depth",
          description:
            "For each <pathspec> given on command line, descend at most <depth> levels of directories. A value of -1 means no limit",
          args: {
            name: "depth",
          },
        },
        {
          name: ["-E", "--extended-regexp"],
          description: "Use POSIX extended regexp for patterns",
        },
        {
          name: ["-G", "--basic-regexp"],
          description: "Use POSIX basic regexp for patterns (default)",
        },
        {
          name: ["-F", "--fixed-strings"],
          description:
            "Use fixed strings for patterns (don't interpret pattern as a regex)",
        },
        {
          name: ["-P", "--perl-regexp"],
          description: "Use Perl-compatible regular expressions for patterns",
        },
        {
          name: ["-n", "--line-number"],
          description: "Prefix the line number to matching lines",
        },
        {
          name: "--column",
          description:
            "Prefix the 1-indexed byte-offset of the first match from the start of the matching line",
        },
        {
          name: "-h",
          description: "Don't show filenames",
        },
        {
          name: "-H",
          description: "Show filenames",
        },
        {
          name: "--full-name",
          description:
            "Show pathnames relative to the project top directory instead of the current directory",
        },
        {
          name: ["-l", "--files-with-matches", "--name-only"],
          description: "Show only the names of files that contain matches",
        },
        {
          name: ["-L", "--files-without-match"],
          description:
            "Show only the names of files that do not contain matches",
        },
        {
          name: ["-z", "--null"],
          description: "Use \\0 as the delimiter for pathnames in the output",
        },
        {
          name: ["-o", "--only-matching"],
          description:
            "Print only the matched (non-empty) parts of a matching line, with each such part on a separate output line",
        },
        {
          name: ["-c", "--count"],
          description:
            "Instead of showing every matched line, show the number of lines that match",
        },
        {
          name: "--color",
          description: "Show colored matches",
          requiresSeparator: true,
          args: {
            name: "when",
            isOptional: true,
            suggestions: ["always", "never", "auto"],
          },
        },
        {
          name: "--break",
          description:
            "Print an empty line between matches from different files",
        },
        {
          name: "--heading",
          description:
            "Show the filename above the matches in that file instead of at the start of each shown line",
        },
        {
          name: ["-C", "--context"],
          description:
            "Show <num> leading and trailing lines, and place a line containing -- between contiguous groups of matches",
          args: {
            name: "num",
          },
        },
        {
          name: ["-B", "--before-context"],
          description: "Show <num> leading lines",
          args: {
            name: "num",
          },
        },
        {
          name: ["-A", "--after-context"],
          description: "Show <num> trailing lines",
          args: {
            name: "num",
          },
        },
        {
          name: ["-m", "--max-count"],
          description: "Limit the amount of matches per file",
          args: {
            name: "num",
          },
        },
        {
          name: "--threads",
          description: "Number of grep worker threads to use",
          args: {
            name: "num",
          },
        },
        {
          name: ["-p", "--show-function"],
          description:
            "Show the preceding line that contains the function name of the match",
        },
        {
          name: ["-W", "--function-context"],
          description:
            "Show the surrounding text from the previous line containing a function name up to the one before the next function name",
        },
        {
          name: "-f",
          description: "Read patterns from <file>, one per line",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "-e",
          description:
            "The next parameter is the pattern. Useful for patterns beginning with -",
          isRepeatable: true,
          args: {
            name: "pattern",
          },
        },
        {
          name: "--and",
          description: "Both patterns combined with --and must match",
          isRepeatable: true,
        },
        {
          name: "--or",
          description: "Either pattern may match (the default)",
          isRepeatable: true,
        },
        {
          name: "--not",
          description: "Negate the following pattern",
          isRepeatable: true,
        },
        {
          name: "--all-match",
          description:
            "When giving multiple pattern expressions combined with --or, limit the match to files that have lines to match all of them",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Do not output matched lines; instead, exit with status 0 when there is a match and with non-zero status when there isn't",
        },
        {
          name: ["-O", "--open-files-in-pager"],
          description: "Open the matching files in the pager",
          requiresSeparator: true,
          args: {
            name: "pager",
            isOptional: true,
          },
        },
        {
          name: "--",
          description:
            "Signals the end of options; the rest of the parameters are <pathspec> limiters",
        },
        {
          name: "--no-exclude-standard",
          description:
            "Also search in ignored files by not honoring the .gitignore mechanism",
        },
        { name: "--textconv", description: "Honor textconv filter settings" },
        {
          name: "--no-textconv",
          description: "Do not honor textconv filter settings",
        },
        {
          name: ["-r", "--recursive"],
          description: "Same as --max-depth=-1; this is the default",
        },
        { name: "--no-recursive", description: "Same as --max-depth=0" },
        {
          name: "--no-color",
          description:
            "Turn off match highlighting, even when the configuration file gives the default to color output",
        },
      ],
    },
    {
      name: "show",
      description: "Show various types of objects",
      args: {
        name: "object",
        isOptional: true,
        isVariadic: true,
        suggestions: headSuggestions,
        generators: [gitGenerators.commits, gitGenerators.tags],
      },
      options: withShared(
        [
          {
            name: "--stat",
            description: "Generate a diffstat",
          },
          {
            name: "--name-only",
            description: "Show only names of changed files",
          },
          {
            name: "--name-status",
            description: "Show only names and status of changed files",
          },
          {
            name: ["-s", "--no-patch"],
            description: "Suppress diff output",
          },
          {
            name: "--oneline",
            description: "Show each commit as a single line",
          },
          {
            name: ["--pretty", "--format"],
            description:
              "Pretty-print the contents of the commit logs in a given format",
            requiresSeparator: true,
            args: {
              name: "format",
              isOptional: true,
              suggestions: [
                "oneline",
                "short",
                "medium",
                "full",
                "fuller",
                "reference",
                "email",
                "raw",
                "format:",
              ],
            },
          },
          {
            name: "--word-diff",
            description:
              "Show a word diff, using <mode> to delimit changed words",
            requiresSeparator: true,
            args: {
              name: "mode",
              isOptional: true,
              suggestions: ["color", "plain", "porcelain", "none"],
            },
          },
          {
            name: "--diff-merges",
            description: "Specify diff format to be used for merge commits",
            requiresSeparator: true,
            args: {
              name: "format",
              suggestions: [
                "off",
                "on",
                "first-parent",
                "separate",
                "combined",
                "dense-combined",
                "remerge",
              ],
            },
          },
          {
            name: "--remerge-diff",
            description:
              "Produce remerge-diff output for merge commits. Shortcut for --diff-merges=remerge -p",
          },
          {
            name: "--show-signature",
            description: "Check the validity of a signed commit",
          },
        ],
        [...prettyOptions, ...diffOptions, ...diffMergeOptions],
        ["--exit-code", "--quiet"]
      ),
    },
    {
      name: "branch",
      description: "List, create, or delete branches",
      options: [
        {
          name: ["-a", "--all"],
          exclusiveOn: ["-r", "--remotes"],
          description: "List both remote-tracking and local branches",
        },
        {
          name: ["-d", "--delete"],
          description: "Delete fully merged branch",
          args: {
            generators: gitGenerators.localOrRemoteBranches,
            isVariadic: true,
            suggestions: [
              {
                name: ["-r", "--remotes"],
                description: "Deletes the remote-tracking branches",
              },
            ],
          },
        },
        {
          name: "-D",
          description: "Delete branch (even if not merged)",
          args: {
            generators: gitGenerators.localOrRemoteBranches,
            isVariadic: true,
            suggestions: [
              {
                name: ["-r", "--remotes"],
                description: "Deletes the remote-tracking branches",
              },
            ],
          },
        },
        {
          name: ["-m", "--move"],
          description: "Move/rename a branch and its reflog",
          args: [
            {
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
          ],
        },
        {
          name: "-M",
          description: "Move/rename a branch, even if target exists",
          args: [
            {
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
          ],
        },
        { name: ["-c", "--copy"], description: "Copy a branch and its reflog" },
        { name: "-C", description: "Copy a branch, even if target exists" },
        { name: ["-l", "--list"], description: "List branch names" },
        {
          name: "--create-reflog",
          description: "Create the branch's reflog",
        },
        {
          name: "--edit-description",
          description: "Edit the description for the branch",
          args: {
            generators: gitGenerators.localBranches,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: ["-f", "--force"],
          description: "Force creation, move/rename, deletion",
        },
        {
          name: "--merged",
          description: "Print only branches that are merged",
          args: { name: "commit" },
        },
        {
          name: "--no-merged",
          description: "Print only branches that are not merged",
          args: { name: "commit" },
        },
        {
          name: "--column",
          exclusiveOn: ["--no-column"],
          description: "List branches in columns [=<style>]",
        },
        {
          name: "--no-column",
          exclusiveOn: ["--column"],
          description: "Doesn't display branch listing in columns",
        },
        {
          name: "--sort",
          description: "Field name to sort on",
          args: { name: "key" },
        },
        {
          name: "--points-at",
          description: "Print only branches of the object",
          args: { name: "object" },
        },
        {
          name: ["-i", "--ignore-case"],
          description: "Sorting and filtering are case insensitive",
        },
        {
          name: "--format",
          description: "Format to use for the output",
          args: { name: "format" },
        },
        {
          name: "--omit-empty",
          description:
            "Do not print a newline after formatted refs where the format expands to the empty string",
        },
        {
          name: "--recurse-submodules",
          description:
            "Create the branch in the superproject and all submodules (experimental)",
        },
        {
          name: ["-r", "--remotes"],
          exclusiveOn: ["-a", "--all"],
          description:
            "Lists or deletes (if used with -d) the remote-tracking branches",
        },
        {
          name: "--show-current",
          description: "Prints the name of the current branch",
        },
        {
          name: ["-v", "--verbose"],
          isRepeatable: 2,
          description:
            "Shows sha1 and commit subject line for each head, along with relationship to upstream branch when in list mode. If given twice, prints the path of the linked worktree and the name of the upstream branch",
        },
        {
          name: ["-q", "--quiet"],
          description: "Suppress non-error messages",
        },
        {
          name: "--abbrev",
          description:
            "Shows the shortest prefix that is at least <n> hexdigits long that uniquely refers the object",
          exclusiveOn: ["--no-abbrev"],
          args: { name: "n", isOptional: true },
          requiresSeparator: true,
        },
        {
          name: "--no-abbrev",
          exclusiveOn: ["--abbrev"],
          description: "Displays the full sha1s in the output listing",
        },
        {
          name: ["-t", "--track"],
          exclusiveOn: ["--no-track"],
          description:
            "When creating a new branch, set up 'upstream' configuration",
          args: [
            {
              name: "branch",
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              name: "start point",
              isOptional: true,
              generators: gitGenerators.commits,
            },
          ],
        },
        {
          name: "--no-track",
          exclusiveOn: ["--track", "-t"],
          description:
            "Do not set up 'upstream' configuration, even if the branch.autoSetupMerge configuration variable is true",
          args: [
            {
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              isOptional: true,
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
          ],
        },
        {
          name: ["-u", "--set-upstream-to"],
          description: "Sets branch to upstream provided",
          args: {
            name: "upstream",
            generators: gitGenerators.localBranches,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "--unset-upstream",
          description: "Removes the upstream information",
          args: {
            name: "upstream",
            isOptional: true,
            generators: gitGenerators.localBranches,
            filterStrategy: "fuzzy",
          },
        },
        {
          name: "--contains",
          description: "Only lists branches which contain the specified commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
          },
        },
        {
          name: "--no-contains",
          description:
            "Only lists branches which don't contain the specified commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
          },
        },
        {
          name: "--color",
          description:
            "Color branches to highlight current, local, and remote-tracking branches",
          exclusiveOn: ["--no-color"],
          args: {
            name: "when",
            isOptional: true,
            suggestions: ["always", "never", "auto"],
          },
          requiresSeparator: true,
        },
        {
          name: "--no-color",
          description: "Turns off branch colors",
          exclusiveOn: ["--color"],
        },
        {
          name: "--delete-merged",
          description:
            "Delete local branches whose configured upstream matches <pattern>, but only when their tip is reachable from that upstream",
          args: { name: "pattern" },
        },
        {
          name: "--dry-run",
          description:
            "With --delete-merged, print which branches would be deleted and exit without touching any ref",
        },
        {
          name: "--forked",
          description:
            "Only list branches whose configured upstream matches <branch>",
          args: { name: "branch", generators: gitGenerators.localBranches },
        },
      ],
    },
    {
      name: "checkout",
      description: "Switch branches or restore working tree files",
      options: [
        {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless --quiet is specified. This flag enables progress reporting even if not attached to a terminal, regardless of --quiet",
        },
        {
          name: "--no-progress",
          description: "Disable progress status reporting",
        },
        {
          name: ["-f", "--force"],
          description:
            "When switching branches, proceed even if the index or the working tree differs from HEAD. This is used to throw away local changes",
        },
        {
          name: ["-2", "--ours"],
          description:
            "When checking out paths from the index, check out stage #2 (ours) for unmerged paths",
        },
        {
          name: ["-3", "--theirs"],
          description:
            "When checking out paths from the index, check out stage #3 (theirs) for unmerged paths",
        },
        {
          name: "-b",
          description:
            "Create a new branch named <new_branch> and start it at <start_point>; see git-branch[1] for details",
          args: {
            name: "New Branch",
          },
        },
        {
          name: "-B",
          description:
            "Creates the branch <new_branch> and start it at <start_point>; if it already exists, then reset it to <start_point>. This is equivalent to running 'git branch' with '-f'; see git-branch[1] for details",
          args: {
            name: "New Branch",
          },
        },
        {
          name: ["-t", "--track"],
          description:
            "When creating a new branch, set up 'upstream' configuration",
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["direct", "inherit"],
          },
          requiresSeparator: true,
        },
        {
          name: "--no-track",
          description:
            "Do not set up 'upstream' configuration, even if the branch.autoSetupMerge configuration variable is true",
        },
        {
          name: "--guess",
          description:
            "If <branch> is not found but there does exist a tracking branch in exactly one remote (call it <remote>) with a matching name, treat as equivalent to $ git checkout -b <branch> --track <remote>/<branch>",
        },
        { name: "--no-guess", description: "Disable --guess" },
        {
          name: "-l",
          description:
            "Create the new branch’s reflog; see git-branch[1] for details",
        },
        {
          name: ["-d", "--detach"],
          description:
            "Rather than checking out a branch to work on it, check out a commit for inspection and discardable experiments. This is the default behavior of git checkout <commit> when <commit> is not a branch name",
        },
        {
          name: "--orphan",
          description:
            "Create a new orphan branch, named <new_branch>, started from <start_point> and switch to it",
          args: {
            name: "New Branch",
          },
        },
        {
          name: "--ignore-skip-worktree-bits",
          description:
            "In sparse checkout mode, git checkout -- <paths> would update only entries matched by <paths> and sparse patterns in $GIT_DIR/info/sparse-checkout. This option ignores the sparse patterns and adds back any files in <paths>",
        },
        {
          name: ["-m", "--merge"],
          description:
            "When switching branches, if you have local modifications to one or more files that are different between the current branch and the branch to which you are switching, the command refuses to switch branches in order to preserve your modifications in context",
        },
        {
          name: "--conflict",
          description:
            "The same as --merge option above, but changes the way the conflicting hunks are presented, overriding the merge.conflictStyle configuration variable. Possible values are 'merge' (default) and 'diff3' (in addition to what is shown by 'merge' style, shows the original contents)",
          requiresSeparator: true,
          args: { name: "style", suggestions: ["merge", "diff3", "zdiff3"] },
        },
        {
          name: ["-p", "--patch"],
          description:
            "Interactively select hunks in the difference between the <tree-ish> (or the index, if unspecified) and the working tree",
        },
        {
          name: ["-U", "--unified"],
          description:
            "Generate diffs with <n> lines of context in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: "--inter-hunk-context",
          description:
            "Show the context between diff hunks, up to <n> lines, in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: "--ignore-other-worktrees",
          description:
            "Git checkout refuses when the wanted ref is already checked out by another worktree. This option makes it check the ref out anyway. In other words, the ref can be held by more than one worktree",
        },
        {
          name: "--overwrite-ignore",
          description:
            "Silently overwrite ignored files when switching branches. This is the default behavior",
        },
        {
          name: "--no-overwrite-ignore",
          description:
            "Use --no-overwrite-ignore to abort the operation when the new branch contains ignored files",
        },
        {
          name: "--recurse-submodules",
          description:
            "Using --recurse-submodules will update the content of all active submodules according to the commit recorded in the superproject. If local modifications in a submodule would be overwritten the checkout will fail unless -f is used. If nothing (or --no-recurse-submodules) is used, submodules working trees will not be updated. Just like git-submodule[1], this will detach HEAD of the submodule",
        },
        {
          name: "--no-recurse-submodules",
          description: "Submodules working trees will not be updated",
        },
        {
          name: "--overlay",
          description:
            "In the default overlay mode, git checkout never removes files from the index or the working tree",
        },
        {
          name: "--no-overlay",
          description:
            "When specifying --no-overlay, files that appear in the index and working tree, but not in <tree-ish> are removed, to make them match <tree-ish> exactly",
        },
        {
          name: "--pathspec-from-file",
          description:
            "Pathspec is passed in <file> instead of commandline args",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--pathspec-file-nul",
          description: "Only meaningful with --pathspec-from-file",
        },
        {
          name: "--auto-advance",
          description:
            "Auto advance to the next file when selecting hunks interactively",
        },
        { name: "--no-auto-advance", description: "Negate --auto-advance" },
      ],
      args: [
        {
          name: "branch, file, tag or commit",
          description: "Branch, file, tag or commit to switch to",
          isOptional: true,
          filterStrategy: "fuzzy",
          generators: [
            gitGenerators.remoteLocalBranches,
            gitGenerators.tags,
            { template: ["filepaths", "folders"] },
          ],
          suggestions: [
            {
              name: "-",
              description: "Switch to the last used branch",
              icon: "fig://icon?type=git",
            },
            {
              name: "--",
              description: "Do not interpret more arguments as options",
              hidden: true,
            },
          ],
        },
        {
          name: "pathspec",
          description: "Limits the paths affected by the operation",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
    },
    {
      name: "cherry-pick",
      description: "Apply the changes introduced by some existing commits",
      args: {
        name: "commit",
        description: "Commits to cherry-pick",
        isVariadic: true,
        generators: gitGenerators.commits,
      },
      options: [
        {
          name: "--continue",
          description:
            "Continue the operation in progress using the information in .git/sequencer",
        },
        {
          name: "--skip",
          description:
            "Skip the current commit and continue with the rest of the sequence",
        },
        {
          name: "--quit",
          description: "Forget about the current operation in progress",
        },
        {
          name: "--abort",
          description:
            "Cancel the operation and return to the pre-sequence state",
        },
        {
          name: ["-e", "--edit"],
          description:
            "With this option, git cherry-pick will let you edit the commit message prior to committing",
        },
        {
          name: "--cleanup",
          description:
            "This option determines how the commit message will be cleaned up before being passed on to the commit machinery",
          args: {
            name: "mode",
            description:
              "Determines how the supplied commit messaged should be cleaned up before committing",
            suggestions: [
              {
                name: "strip",
                description:
                  "Strip leading and trailing empty lines, trailing whitepace, commentary and collapse consecutive empty lines",
              },
              {
                name: "whitespace",
                description: "Same as strip except #commentary is not removed",
              },
              {
                name: "verbatim",
                description: "Do not change the message at all",
              },
              {
                name: "scissors",
                description:
                  "Same as whitespace except that everything from (and including) the line found below is truncated",
              },
              {
                name: "default",
                description:
                  "Same as strip if the message is to be edited. Otherwise whitespace",
              },
            ],
          },
        },
        {
          name: "-x",
          description:
            'When recording the commit, append a line that says "(cherry picked from commit ...)" to the original commit message in order to indicate which commit this change was cherry-picked from',
        },
        {
          name: ["-m", "--mainline"],
          description:
            "Specifies the parent number (starting from 1) of the mainline and allows cherry-pick to replay the change relative to the specified parent",
          args: {
            name: "parent-number",
          },
        },
        {
          name: ["-n", "--no-commit"],
          description:
            "Applies changes necessary to cherry-pick each named commit to your working tree and the index without making any commit",
        },
        {
          name: ["-s", "--signoff"],
          description:
            "Add a Signed-off-by trailer at the end of the commit message",
        },
        {
          name: ["-S", "--gpg-sign"],
          exclusiveOn: ["--no-gpg-sign"],
          description: "GPG-sign commits",
          args: {
            name: "keyid",
            description: "Must be stuck to the option without a space",
            isOptional: true,
          },
        },
        {
          name: "--no-gpg-sign",
          exclusiveOn: ["-S", "--gpg-sign"],
          description:
            "Useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
        },
        {
          name: "--ff",
          description:
            "If the current HEAD is the same as the parent of the cherry-pick'ed commit, the a fast forward to this commit will be performed",
        },
        {
          name: "--allow-empty",
          description:
            "Allow empty commits to be preserved automatically in a cherry-pick",
        },
        {
          name: "--allow-empty-message",
          description: "Allow commits with empty messages to be cherry picked",
        },
        {
          name: "--keep-redundant-commits",
          description:
            "Creates an empty commit object. Implies --allow-empty. Deprecated: use --empty=keep instead",
          deprecated: true,
        },
        {
          name: "--empty",
          description:
            "How to handle commits being cherry-picked that are redundant with changes already in the current history",
          requiresSeparator: true,
          args: {
            name: "action",
            suggestions: [
              {
                name: "stop",
                description:
                  "Stop when the commit is applied, allowing you to examine the commit",
              },
              {
                name: "drop",
                description: "The commit will be dropped",
              },
              {
                name: "keep",
                description: "The commit will be kept",
              },
            ],
          },
        },
        {
          name: "--strategy",
          description: "Use the given merge strategy. Should only be used once",
          args: {
            name: "strategy",
            suggestions: [
              "ort",
              "resolve",
              "recursive",
              "octopus",
              "ours",
              "subtree",
            ],
          },
        },
        {
          name: ["-X", "--strategy-option"],
          description:
            "Pass the merge strategy-specific option through to the merge strategy",
          args: {
            name: "option",
            suggestions: [
              "ours",
              "theirs",
              "patience",
              "diff-algorithm",
              "diff-algorithm=patience",
              "diff-algorithm=minimal",
              "diff-algorithm=histogram",
              "diff-algorithm=myers",
              "ignore-space-change",
              "ignore-all-space",
              "ignore-space-at-eol",
              "ignore-cr-at-eol",
              "renormalize",
              "no-renormalize",
              "no-renames",
              "find-renames",
              "subtree",
            ],
          },
        },
        {
          name: "--rerere-autoupdate",
          exclusiveOn: ["--no-rerere-autoupdate"],
          description:
            "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "--no-rerere-autoupdate",
          exclusiveOn: ["--rerere-autoupdate"],
          description:
            "Do not allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "-r",
          description:
            "It used to be that the command defaulted to do -x described above, and -r was to disable it",
        },
      ],
    },
    {
      name: "submodule",
      description: "Initialize, update or inspect submodules",
      subcommands: [
        {
          name: "add",
          description:
            "Add the given repository as a submodule at the given path to the changeset to be committed next to the current project",
          options: [
            {
              name: ["-b", "--branch"],
              description: "Branch of repository to add as submodule",
              args: {
                name: "branch",
              },
            },
            {
              name: ["-f", "--force"],
              description: "Allow adding an otherwise ignored submodule path",
            },
            {
              name: "--name",
              description:
                "It sets the submodule’s name to the given string instead of defaulting to its path",
              insertValue: "--name '{cursor}'",
              args: {
                name: "name",
                description: "Directory name",
              },
            },
            {
              name: "--reference",
              description: "Remote repository to be cloned",
              args: {
                name: "repository",
                description: "Remote repository to be cloned",
              },
            },
            {
              name: "--depth",
              description:
                "Create a shallow clone with a history truncated to the specified number of revisions",
              args: {
                name: "depth",
                description: "Specified number of revisions",
              },
            },
            {
              name: "--",
              description: "End of subcommand options",
            },
            {
              name: ["-q", "--quiet"],
              description: "Only print error messages",
            },
            {
              name: "--progress",
              description:
                "Report progress status on the standard error stream",
            },
            {
              name: "--ref-format",
              description: "Ref storage format of the newly cloned submodule",
              args: { name: "format", suggestions: ["files", "reftable"] },
            },
            {
              name: "--dissociate",
              description:
                "After using a reference repository to clone from, do not rely on it anymore",
            },
          ],
          args: [
            {
              name: "repository",
            },
            {
              name: "path",
              isOptional: true,
              template: "filepaths",
            },
          ],
        },
        {
          name: "status",
          description: "Show the status of the submodules",
          options: [
            {
              name: "--cached",
              description:
                "Will instead print the SHA-1 recorded in the superproject for each submodule",
            },
            {
              name: "--recursive",
              description:
                "Will recurse into nested submodules, and show their status as well",
            },
            {
              name: "--",
              description: "End of subcommand options",
            },
          ],
          args: {
            name: "path",
            isOptional: true,
            isVariadic: true,
            template: "filepaths",
          },
        },
        {
          name: "init",
          description: "Initialize the submodules recorded in the index",
          options: [
            {
              name: "--",
              description: "End of subcommand options",
            },
          ],
          args: {
            name: "path",
            isOptional: true,
            isVariadic: true,
            template: "filepaths",
          },
        },
        {
          name: "deinit",
          description: "Unregister the given submodules",
          options: [
            {
              name: ["-f", "--force"],
              description:
                "The submodule’s working tree will be removed even if it contains local modifications",
            },
            {
              name: "--all",
              description: "Unregister all submodules in the working tree",
            },
            {
              name: "--",
              description: "End of subcommand options",
            },
          ],
          args: {
            name: "path",
            isOptional: true,
            isVariadic: true,
            template: "filepaths",
          },
        },
        {
          name: "update",
          description:
            "Update the registered submodules to match what the superproject expects by cloning missing submodules, fetching missing commits in submodules and updating the working tree of the submodules",
          options: [
            {
              name: ["-i", "--init"],
              description:
                "Initialize all submodules for which 'git submodule init' has not been called so far before updating",
            },
            {
              name: "--remote",
              description:
                "Instead of using the superproject’s recorded SHA-1 to update the submodule, use the status of the submodule’s remote-tracking branch",
            },
            {
              name: ["-N", "--no-fetch"],
              description: "Don’t fetch new objects from the remote site",
            },
            {
              name: "--no-recommend-shallow",
              description: "Ignore the suggestions",
            },
            {
              name: "--recommend-shallow",
              description:
                "The initial clone of a submodule will use the recommended submodule.<name>.shallow as provided by the .gitmodules file",
            },
            {
              name: ["-f", "--force"],
              description:
                "Throw away local changes in submodules when switching to a different commit; and always run a checkout operation in the submodule, even if the commit listed in the index of the containing repository matches the commit checked out in the submodule",
            },
            {
              name: "--checkout",
              description:
                "The commit recorded in the superproject will be checked out in the submodule on a detached HEAD",
            },
            {
              name: ["-r", "--rebase"],
              description:
                "The current branch of the submodule will be rebased onto the commit recorded in the superproject",
            },
            {
              name: ["-m", "--merge"],
              description:
                "The commit recorded in the superproject will be merged into the current branch in the submodule",
            },
            {
              name: "--reference",
              description: "Remote repository",
              args: {
                name: "repository",
              },
            },
            {
              name: "--depth",
              description:
                "Create a shallow clone with a history truncated to the specified number of revisions",
              args: {
                name: "depth",
              },
            },
            {
              name: "--recursive",
              description: "Traverse submodules recursively",
            },
            {
              name: ["-j", "--jobs"],
              description: "Clone new submodules in parallel with as many jobs",
              args: {
                name: "n",
              },
            },
            {
              name: "--single-branch",
              description:
                "Clone only one branch during update: HEAD or one specified by --branch",
            },
            {
              name: "--no-single-branch",
              description:
                "Don't clone only one branch during update: HEAD or one specified by --branch",
            },
            { name: "--", description: "End of subcommand options" },
            {
              name: ["-q", "--quiet"],
              description: "Only print error messages",
            },
            {
              name: "--progress",
              description:
                "Report progress status on the standard error stream",
            },
            {
              name: "--ref-format",
              description: "Ref storage format of newly cloned submodules",
              args: { name: "format", suggestions: ["files", "reftable"] },
            },
            {
              name: "--dissociate",
              description:
                "After using a reference repository to clone from, do not rely on it anymore",
            },
            {
              name: "--filter",
              description:
                "Apply the given partial clone filter to the submodule",
              args: { name: "filter-spec" },
            },
            {
              name: "--require-init",
              description:
                "Disallow cloning into a nonempty directory and require submodules to be initialized",
            },
          ],
          args: {
            name: "path",
            isOptional: true,
            isVariadic: true,
            template: "filepaths",
          },
        },
        {
          name: "set-branch",
          description:
            "Sets the default remote tracking branch for the submodule",
          options: [
            {
              name: ["-b", "--branch"],
              description: "Branch of repository to add as submodule",
              args: {
                name: "branch",
                description: "Remote branch to be specified",
              },
            },
            {
              name: ["-d", "--default"],
              description:
                "Removes the submodule.<name>.branch configuration key, which causes the tracking branch to default to the remote HEAD",
            },
            {
              name: "--",
              description: "End of subcommand options",
            },
          ],
          args: {
            name: "path",
            description: "Path to submodule",
            template: "filepaths",
          },
        },
        {
          name: "set-url",
          description: "Sets the URL of the specified submodule to <newurl>",
          options: [
            {
              name: "--",
              description: "End of command options",
            },
          ],
          args: [
            {
              name: "path",
              description: "Path to specified submodule",
              template: "filepaths",
            },
            {
              name: "newurl",
              description: "New url of submodule",
            },
          ],
        },
        {
          name: "summary",
          description:
            "Show commit summary between the given commit (defaults to HEAD) and working tree/index",
          options: [
            {
              name: "--cached",
              description:
                "This command will recurse into the registered submodules, and sync any nested submodules within",
            },
            {
              name: "--files",
              description:
                "Show the series of commits in the submodule between the index of the super project and the working tree of the submodule",
            },
            {
              name: "-n",
              description:
                "Limit the summary size (number of commits shown in total). Giving 0 will disable the summary; a negative number means unlimited (the default). This limit only applies to modified submodules. The size is always limited to 1 for added/deleted/typechanged submodules",
              args: {
                name: "n",
              },
            },
            {
              name: "--summary-limit",
              description:
                "Limit the summary size (number of commits shown in total). Giving 0 will disable the summary; a negative number means unlimited (the default). This limit only applies to modified submodules. The size is always limited to 1 for added/deleted/typechanged submodules",
              args: {
                name: "n",
              },
            },
            {
              name: "--",
              description: "Everything after this is an argument",
            },
            {
              name: "--for-status",
              description:
                "Skip submodules with ignore_config = all and use status format",
              hidden: true,
            },
          ],
          args: [
            {
              name: "commit",
              isOptional: true,
            },
            {
              name: "path",
              isOptional: true,
              isVariadic: true,
              template: "filepaths",
            },
          ],
        },
        {
          name: "foreach",
          description:
            "Evaluates an arbitrary shell command in each checked out submodule",
          options: [
            {
              name: "--recursive",
              description:
                "This command will recurse into the registered submodules, and sync any nested submodules within",
            },
          ],
          args: {
            name: "command",
          },
        },
        {
          name: "sync",
          description:
            "Synchronizes submodules' remote URL configuration setting to the value specified in .gitmodules",
          options: [
            {
              name: "--recursive",
              description:
                "This command will recurse into the registered submodules, and sync any nested submodules within",
            },
            {
              name: "--",
              description: "Everything after this is an argument",
            },
          ],
          args: {
            name: "path",
            isOptional: true,
            isVariadic: true,
            template: "filepaths",
          },
        },
        {
          name: "absorbgitdirs",
          description:
            "If a git directory of a submodule is inside the submodule, move the git directory of the submodule into its superproject’s $GIT_DIR/modules path and then connect the git directory and its working directory by setting the core.worktree and adding a .git file pointing to the git directory embedded in the superprojects git directory",
        },
      ],
      options: [
        {
          name: ["-q", "--quiet"],
          description: "Only print error messages",
          isPersistent: true,
        },
        {
          name: "--cached",
          description: "The commit stored in the index is used instead",
        },
      ],
    },
    {
      name: "merge",
      description: "Join two or more development histories together",
      args: {
        name: "branch",
        filterStrategy: "fuzzy",
        generators: gitGenerators.remoteLocalBranches,
        isVariadic: true,
        isOptional: true,
        // A single dash can be used as arg to merge as short hand for the previous branch
        // https://github.com/git/git/blob/master/Documentation/RelNotes/1.7.6.txt#L84
        suggestions: [
          { name: "-", description: "Shorthand for the previous branch" },
        ],
      },
      options: [
        {
          name: "--commit",
          description:
            "Perform the merge and commit the result. This option can be used to override --no-commit",
        },
        {
          name: "--no-commit",
          description:
            "Perform the merge and stop just before creating a merge commit, to give the user a chance to inspect and further tweak the merge result before committing",
        },
        {
          name: ["--edit", "-e"],
          description:
            "Invoke an editor before committing successful mechanical merge to further edit the auto-generated merge message, so that the user can explain and justify the merge",
        },
        {
          name: "--no-edit",
          description:
            "The --no-edit option can be used to accept the auto-generated message (this is generally discouraged). The --edit (or -e) option is still useful if you are giving a draft message with the -m option from the command line and want to edit it in the editor",
        },
        {
          name: "--cleanup",
          description:
            "This option determines how the merge message will be cleaned up before committing. See git-commit[1] for more details. In addition, if the <mode> is given a value of scissors, scissors will be appended to MERGE_MSG before being passed on to the commit machinery in the case of a merge conflict",
          requiresSeparator: true,
          args: {
            name: "mode",
            suggestions: [
              "strip",
              "whitespace",
              "verbatim",
              "scissors",
              "default",
            ],
          },
        },
        {
          name: "--ff",
          description:
            "When possible resolve the merge as a fast-forward (only update the branch pointer to match the merged branch; do not create a merge commit). When not possible (when the merged-in history is not a descendant of the current history), create a merge commit",
        },
        {
          name: "--no-ff",
          description:
            "Create a merge commit in all cases, even when the merge could instead be resolved as a fast-forward",
        },
        {
          name: "--ff-only",
          description:
            "Resolve the merge as a fast-forward when possible. When not possible, refuse to merge and exit with a non-zero status",
        },
        {
          name: ["-S", "--gpg-sign"],
          description:
            "GPG-sign the resulting merge commit. The keyid argument is optional and defaults to the committer identity; if specified, it must be stuck to the option without a space",
          args: {
            name: "keyid",
            isOptional: true,
          },
        },
        {
          name: "--no-gpg-sign",
          description:
            "Is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
        },
        {
          name: "--log",
          description:
            "In addition to branch names, populate the log message with one-line descriptions from at most <n> actual commits that are being merged. See also git-fmt-merge-msg[1]",
          args: {
            name: "n",
            isOptional: true,
          },
          requiresSeparator: true,
        },
        {
          name: "--no-log",
          description:
            "Do not list one-line descriptions from the actual commits being merged",
        },
        {
          name: "--signoff",
          description:
            "Add a Signed-off-by trailer by the committer at the end of the commit log message. The meaning of a signoff depends on the project to which you’re committing. For example, it may certify that the committer has the rights to submit the work under the project’s license or agrees to some contributor representation, such as a Developer Certificate of Origin. (See http://developercertificate.org for the one used by the Linux kernel and Git projects.) Consult the documentation or leadership of the project to which you’re contributing to understand how the signoffs are used in that project",
        },
        {
          name: "--no-signoff",
          description:
            "Can be used to countermand an earlier --signoff option on the command line",
        },
        {
          name: "--stat",
          description:
            "Show a diffstat at the end of the merge. The diffstat is also controlled by the configuration option merge.stat",
        },
        {
          name: ["-n", "--no-stat"],
          description: "Do not show a diffstat at the end of the merge",
        },
        {
          name: "--squash",
          description:
            "With --squash, --commit is not allowed, and will fail. Produce the working tree and index state as if a real merge happened (except for the merge information), but do not actually make a commit, move the HEAD, or record $GIT_DIR/MERGE_HEAD (to cause the next git commit command to create a merge commit). This allows you to create a single commit on top of the current branch whose effect is the same as merging another branch (or more in case of an octopus)",
        },
        {
          name: "--no-squash",
          description:
            "Perform the merge and commit the result. This option can be used to override --squash",
        },
        {
          name: "--no-verify",
          description:
            "This option bypasses the pre-merge and commit-msg hooks. See also githooks[5]",
        },
        {
          name: ["-s", "--strategy"],
          description:
            "Use the given merge strategy; can be supplied more than once to specify them in the order they should be tried. If there is no -s option, a built-in list of strategies is used instead (git merge-recursive when merging a single head, git merge-octopus otherwise)",
          args: {
            name: "strategy",
            isVariadic: true,
            suggestions: [
              "ort",
              "resolve",
              "recursive",
              "octopus",
              "ours",
              "subtree",
            ],
          },
        },
        {
          name: ["-X", "--strategy-option"],
          description:
            "Pass merge strategy specific option through to the merge strategy",
          args: {
            name: "option",
            suggestions: [
              "ours",
              "theirs",
              "patience",
              "diff-algorithm",
              "diff-algorithm=patience",
              "diff-algorithm=minimal",
              "diff-algorithm=histogram",
              "diff-algorithm=myers",
              "ignore-space-change",
              "ignore-all-space",
              "ignore-space-at-eol",
              "ignore-cr-at-eol",
              "renormalize",
              "no-renormalize",
              "no-renames",
              "find-renames",
              "subtree",
            ],
          },
        },
        {
          name: "--verify-signatures",
          description:
            "Verify that the tip commit of the side branch being merged is signed with a valid key, i.e. a key that has a valid uid: in the default trust model, this means the signing key has been signed by a trusted key. If the tip commit of the side branch is not signed with a valid key, the merge is aborted",
        },
        {
          name: "--no-verify-signatures",
          description:
            "Do not verify that the tip commit of the side branch being merged is signed with a valid key",
        },
        {
          name: "--summary",
          description:
            "Synonym to --stat ; this is deprecated and will be removed in the future",
          deprecated: true,
        },
        {
          name: "--no-summary",
          description:
            "Synonym to --no-stat ; this is deprecated and will be removed in the future",
          deprecated: true,
        },
        {
          name: "--compact-summary",
          description: "Show a compact-summary at the end of the merge",
        },
        {
          name: ["-q", "--quiet"],
          description: "Operate quietly. Implies --no-progress",
        },
        { name: ["-v", "--verbose"], description: "Be verbose" },
        {
          name: "--progress",
          description:
            "Turn progress on/off explicitly. If neither is specified, progress is shown if standard error is connected to a terminal. Note that not all merge strategies may support progress reporting",
        },
        {
          name: "--no-progress",
          description:
            "Turn progress on/off explicitly. If neither is specified, progress is shown if standard error is connected to a terminal. Note that not all merge strategies may support progress reporting",
        },
        {
          name: "--autostash",
          description:
            "Automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run the operation on a dirty worktree. However, use with care: the final stash application after a successful merge might result in non-trivial conflicts",
        },
        {
          name: "--no-autostash",
          description:
            "Do not automatically create a temporary stash entry before the operation begins, and apply it after the operation ends",
        },
        {
          name: "--allow-unrelated-histories",
          description:
            "By default, git merge command refuses to merge histories that do not share a common ancestor. This option can be used to override this safety when merging histories of two projects that started their lives independently. As that is a very rare occasion, no configuration variable to enable this by default exists and will not be added",
        },
        {
          name: ["-m", "--message"],
          description:
            "Set the commit message to be used for the merge commit (in case one is created). If --log is specified, a shortlog of the commits being merged will be appended to the specified message. The git fmt-merge-msg command can be used to give a good default for automated git merge invocations. The automated message can include the branch description",
          args: {
            name: "message",
          },
        },
        {
          name: "--into-name",
          description:
            "Prepare the default merge message as if merging to the branch <branch>, instead of the name of the real branch to which the merge is made",
          args: {
            name: "branch",
          },
        },
        {
          name: ["-F", "--file"],
          description:
            "Read the commit message to be used for the merge commit (in case one is created). If --log is specified, a shortlog of the commits being merged will be appended to the specified message",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--rerere-autoupdate",
          description:
            "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "--no-rerere-autoupdate",
          description:
            "Do not allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible",
        },
        {
          name: "--overwrite-ignore",
          description:
            "Silently overwrite ignored files from the merge result. This is the default behavior. Use --no-overwrite-ignore to abort",
        },
        {
          name: "--no-overwrite-ignore",
          description:
            "Do not silently overwrite ignored files from the merge result",
        },
        {
          name: "--abort",
          description:
            "Abort the current conflict resolution process, and try to reconstruct the pre-merge state. If an autostash entry is present, apply it to the worktree. If there were uncommitted worktree changes present when the merge started, git merge --abort will in some cases be unable to reconstruct these changes. It is therefore recommended to always commit or stash your changes before running git merge. git merge --abort is equivalent to git reset --merge when MERGE_HEAD is present unless MERGE_AUTOSTASH is also present in which case git merge --abort applies the stash entry to the worktree whereas git reset --merge will save the stashed changes in the stash list",
        },
        {
          name: "--quit",
          description:
            "Forget about the current merge in progress. Leave the index and the working tree as-is. If MERGE_AUTOSTASH is present, the stash entry will be saved to the stash list",
        },
        {
          name: "--continue",
          description:
            "After a git merge stops due to conflicts you can conclude the merge by running git merge --continue (see 'HOW TO RESOLVE CONFLICTS' section below)",
        },
        {
          name: "--verify",
          description: "By default, the pre-merge and commit-msg hooks are run",
        },
      ],
    },
    {
      name: "mergetool",
      description: "Open the git tool to fix conflicts",
      options: [
        {
          name: ["-t", "--tool"],
          description: "Use the merge resolution program specified by <tool>",
          args: { name: "tool" },
        },
        {
          name: "--tool-help",
          description:
            "Print a list of merge tools that may be used with --tool",
        },
        {
          name: ["-y", "--no-prompt"],
          description:
            "Don't prompt before each invocation of the merge resolution program",
        },
        {
          name: "--prompt",
          description:
            "Prompt before each invocation of the merge resolution program to give the user a chance to skip the path",
        },
        {
          name: ["-g", "--gui"],
          description:
            "When git-mergetool is invoked with the -g or --gui option, the default merge tool will be read from the configured merge.guitool variable instead of merge.tool",
        },
        {
          name: "--no-gui",
          description:
            "This overrides a previous -g or --gui setting or mergetool.guiDefault configuration and reads the default merge tool from the configured merge.tool variable",
        },
        {
          name: "-O",
          description:
            "Process files in the order specified in the <orderfile>, which has one shell glob pattern per line",
          args: { name: "orderfile", template: "filepaths" },
        },
      ],
    },
    {
      name: "tag",
      description:
        "Create, list, delete or verify a tag object signed with GPG",
      options: [
        { name: ["-l", "--list"], description: "List tag names" },
        {
          name: "-n",
          description: "Print <n> lines of each tag message",
          args: {
            name: "n",
            suggestions: [{ name: "1" }, { name: "2" }, { name: "3" }],
          },
        },
        { name: ["-d", "--delete"], description: "Delete tags" },
        { name: ["-v", "--verify"], description: "Verify tags" },
        {
          name: ["-a", "--annotate"],
          description: "Annotated tag, needs a message",
        },
        {
          name: ["-m", "--message"],
          insertValue: "-m '{cursor}'",
          description: "Tag message",
          args: { name: "message" },
        },
        {
          name: ["-F", "--file"],
          description: "Read the tag message from the given file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--trailer",
          description: "Add a custom trailer to the tag message",
          isRepeatable: true,
          args: { name: "token[(=|:)value]" },
        },
        {
          name: ["-e", "--edit"],
          description: "Further edit the message taken from -m or -F",
        },
        {
          name: ["-s", "--sign"],
          description:
            "Make a cryptographically signed tag, using the default signing key",
        },
        {
          name: ["-u", "--local-user"],
          description:
            "Make a cryptographically signed tag, using the given key",
          args: { name: "key-id" },
        },
        {
          name: "--cleanup",
          description:
            "Set how the tag message is cleaned up before being stored",
          requiresSeparator: true,
          args: {
            name: "mode",
            suggestions: ["verbatim", "whitespace", "strip"],
          },
        },
        {
          name: ["-f", "--force"],
          description:
            "Replace an existing tag with the given name (instead of failing)",
        },
        {
          name: "--create-reflog",
          description: "Create a reflog for the tag",
        },
        {
          name: "--points-at",
          description: "List tags of the given object",
          args: {
            name: "object",
            generators: gitGenerators.commits,
            suggestions: headSuggestions,
          },
        },
        {
          name: "--contains",
          description: "Only list tags which contain the specified commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
            suggestions: headSuggestions,
          },
        },
        {
          name: "--no-contains",
          description:
            "Only list tags which don't contain the specified commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
            suggestions: headSuggestions,
          },
        },
        {
          name: "--merged",
          description:
            "Only list tags whose commits are reachable from the specified commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
            suggestions: headSuggestions,
          },
        },
        {
          name: "--no-merged",
          description:
            "Only list tags whose commits are not reachable from the specified commit",
          args: {
            name: "commit",
            isOptional: true,
            generators: gitGenerators.commits,
            suggestions: headSuggestions,
          },
        },
        {
          name: "--sort",
          description:
            "Sort based on the key given. Prefix - to sort in descending order of the value",
          requiresSeparator: true,
          args: {
            name: "key",
            suggestions: [
              "refname",
              "-refname",
              "version:refname",
              "-version:refname",
              "creatordate",
              "-creatordate",
            ],
          },
        },
        {
          name: "--format",
          description:
            "A string that interpolates %(fieldname) from a tag ref being shown and the object it points at",
          requiresSeparator: true,
          args: { name: "format" },
        },
        {
          name: "--omit-empty",
          description:
            "Do not print a newline after formatted refs where the format expands to the empty string",
        },
        {
          name: "--column",
          description: "Display tag listing in columns",
          requiresSeparator: true,
          args: { name: "options", isOptional: true },
        },
        {
          name: "--no-column",
          description: "Do not display tag listing in columns",
        },
        {
          name: "--color",
          description: "Respect any colors specified in the --format option",
          requiresSeparator: true,
          args: {
            name: "when",
            isOptional: true,
            suggestions: ["always", "never", "auto"],
          },
        },
        {
          name: ["-i", "--ignore-case"],
          description: "Sorting and filtering tags are case insensitive",
        },
        {
          name: "--no-sign",
          description:
            "Override tag.gpgSign configuration variable that is set to force each and every tag to be signed",
        },
      ],
      args: {
        name: "tagname",
        description: "Select a tag",
        generators: gitGenerators.tags,
        isOptional: true,
      },
    },
    {
      name: "restore",
      description: "Restore working tree files",
      options: [
        {
          name: ["-s", "--source"],
          description:
            "Restore the working tree files with the content from the given tree",
          args: {
            name: "tree",
          },
        },
        {
          name: ["-p", "--patch"],
          description:
            "Interactively select hunks in the difference between the restore source and the restore location",
        },
        {
          name: ["-U", "--unified"],
          description:
            "Generate diffs with <n> lines of context in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: "--inter-hunk-context",
          description:
            "Show the context between diff hunks, up to <n> lines, in interactive patch mode",
          args: {
            name: "n",
          },
        },
        {
          name: ["-W", "--worktree"],
          description: "Use the worktree as the restore location",
        },
        {
          name: ["-S", "--staged"],
          description: "Use staging as the restore location",
        },
        {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal",
        },
        {
          name: "--no-progress",
          description: "Disable progress status reporting",
        },
        {
          name: ["-2", "--ours"],
          description:
            "When restoring paths from the index, check out stage #2 (ours) for unmerged paths",
          exclusiveOn: ["--theirs"],
        },
        {
          name: ["-3", "--theirs"],
          description:
            "When re out paths from the index, check out stage #3 (theirs) for unmerged paths",
          exclusiveOn: ["--ours"],
        },
        {
          name: ["-m", "--merge"],
          description:
            "When restoring files on the working tree from the index, recreate the conflicted merge in the unmerged paths",
        },
        {
          name: "--conflict",
          description:
            "The same as --merge option, but changes the way the conflicting hunks are presented",
          args: { name: "style", suggestions: ["merge", "diff3", "zdiff3"] },
          requiresSeparator: true,
        },
        {
          name: "--ignore-unmerged",
          description:
            "When restoring files on the working tree from the index, do not abort the operation if there are unmerged entries",
          exclusiveOn: ["--ours", "--theirs", "--merge", "--conflict"],
        },
        {
          name: "--ignore-skip-worktree-bits",
          description:
            "In sparse checkout mode, by default is to only update entries matched by <pathspec> and sparse patterns in $GIT_DIR/info/sparse-checkout",
        },
        {
          name: "--recurse-submodules",
          description:
            "If <pathspec> names an active submodule and the restore location includes the working tree, the submodule will only be updated if this option is given, in which case its working tree will be restored to the commit recorded in the superproject, and any local modifications overwritten",
          exclusiveOn: ["--no-recurse-submodules"],
        },
        {
          name: "--no-recurse-submodules",
          description: "Submodules working trees will not be updated",
          exclusiveOn: ["--recurse-submodules"],
        },
        {
          name: "--overlay",
          description:
            "In overlay mode, the command never removes files when restoring",
          exclusiveOn: ["--no-overlay"],
        },
        {
          name: "--no-overlay",
          description:
            "In no-overlay mode, tracked files that do not appear in the --source tree are removed, to make them match <tree> exactly",
          exclusiveOn: ["--overlay"],
        },
        {
          name: "--pathspec-from-file",
          description:
            "Pathspec is passed in <file> instead of commandline args. If <file> is exactly - then standard input is used",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--pathspec-file-nul",
          description:
            "Only meaningful with --pathspec-from-file. Pathspec elements are separated with NUL character and all other characters are taken literally (including newlines and quotes)",
        },
        {
          name: "--",
          description: "Do not interpret any more arguments as options",
        },
      ],
      args: {
        name: "pathspec",
        isOptional: true,
        isVariadic: true,
        generators: gitGenerators.files_for_staging,
      },
    },
    {
      name: "switch",
      description: "Switch branches",
      options: [
        {
          name: ["-c", "--create"],
          description:
            "Create a new branch named <new-branch> starting at <start-point> before switching to the branch",
          args: [
            {
              name: "new branch",
            },
            {
              name: "start point",
              isOptional: true,
              generators: gitGenerators.commits,
            },
          ],
        },
        {
          name: ["-C", "--force-create"],
          description:
            "Similar to --create except that if <new-branch> already exists it will be reset to <start-point>",
          args: [
            {
              name: "new branch",
            },
            {
              name: "start point",
              isOptional: true,
              generators: gitGenerators.commits,
            },
          ],
        },
        {
          name: ["-d", "--detach"],
          description:
            "Switch to a commit for inspection and discardable experiments",
        },
        {
          name: "--guess",
          description:
            "If <branch> is not found but there does exist a tracking branch in exactly one remote (call it <remote>) with a matching name",
        },
        {
          name: "--no-guess",
          description: "Disable --guess",
        },
        {
          name: ["-f", "--force"],
          description: "An alias for --discard-changes",
          isDangerous: true,
        },
        {
          name: "--discard-changes",
          description:
            "Proceed even if the index or the working tree differs from HEAD. Both the index and working tree are restored to match the switching target",
          isDangerous: true,
        },
        {
          name: ["-m", "--merge"],
          description:
            "If you have local modifications to one or more files that are different between the current branch and the branch to which you are switching, the command refuses to switch branches in order to preserve your modifications in context",
        },
        {
          name: "--conflict",
          description:
            "The same as --merge option above, but changes the way the conflicting hunks are presented, overriding the merge.conflictStyle configuration variable",
          args: { name: "style", suggestions: ["merge", "diff3", "zdiff3"] },
          requiresSeparator: true,
        },
        {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal",
        },
        {
          name: "--no-progress",
          description: "Disable progress status reporting",
        },
        {
          name: ["-t", "--track"],
          exclusiveOn: ["--no-track"],
          description:
            "When creating a new branch, set up 'upstream' configuration",
          args: [
            {
              name: "branch",
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              name: "start point",
              isOptional: true,
              generators: gitGenerators.commits,
            },
          ],
        },
        {
          name: "--no-track",
          exclusiveOn: ["--track", "-t"],
          description:
            "Do not set up 'upstream' configuration, even if the branch.autoSetupMerge configuration variable is true",
          args: [
            {
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
            {
              isOptional: true,
              generators: gitGenerators.localBranches,
              filterStrategy: "fuzzy",
            },
          ],
        },
        {
          name: "--orphan",
          description: "Create a new orphan branch, named <new-branch>",
          args: {
            name: "new branch",
          },
        },
        {
          name: "--ignore-other-worktrees",
          description:
            "Git switch refuses when the wanted ref is already checked out by another worktree",
        },
        {
          name: "--overwrite-ignore",
          description:
            "Silently overwrite ignored files when switching branches. This is the default behavior",
        },
        {
          name: "--no-overwrite-ignore",
          description:
            "Abort the operation when the new branch contains ignored files",
        },
        {
          name: "--recurse-submodules",
          exclusiveOn: ["--no-recurse-submodules"],
          description:
            "Updates the content of all active submodules according to the commit recorded in the superproject",
        },
        {
          name: "--no-recurse-submodules",
          exclusiveOn: ["--recurse-submodules"],
          description: "Submodules working trees will not be updated",
        },
      ],
      args: [
        {
          name: "branch name",
          description: "Branch or commit to switch to",
          generators: gitGenerators.localBranches,
          filterStrategy: "fuzzy",
          suggestions: [
            {
              name: "-",
              description: "Switch to the last used branch",
              icon: "fig://icon?type=git",
            },
          ],
        },
        {
          name: "start point",
          isOptional: true,
          generators: gitGenerators.commits,
        },
      ],
    },
    {
      name: "worktree",
      description: "Manage multiple working trees",
      subcommands: [
        {
          name: "add",
          description: "Create <path> and checkout <commit-ish> into it",
          options: [
            {
              name: ["-f", "--force"],
              description:
                "By default, add refuses to create a new working tree when <commit-ish> is a branch name and is already checked out by another working tree, or if <path> is already assigned to some working tree but is missing (for instance, if <path> was deleted manually). This option overrides these safeguards. To add a missing but locked working tree path, specify --force twice",
            },
            {
              name: ["-d", "--detach"],
              description:
                'With add, detach HEAD in the new working tree. See "DETACHED HEAD" in git-checkout[1]',
            },
            {
              name: "--checkout",
              description:
                'By default, add checks out <commit-ish>, however, --no-checkout can be used to suppress checkout in order to make customizations, such as configuring sparse-checkout. See "Sparse checkout" in git-read-tree[1]',
            },
            {
              name: "--lock",
              description:
                "Keep the working tree locked after creation. This is the equivalent of git worktree lock after git worktree add, but without a race condition",
            },
            {
              name: ["-b", "-B"],
              description:
                "With add, create a new branch named <new-branch> starting at <commit-ish>, and check out <new-branch> into the new working tree. If <commit-ish> is omitted, it defaults to HEAD. By default, -b refuses to create a new branch if it already exists. -B overrides this safeguard, resetting <new-branch> to <commit-ish>",
              args: {
                name: "new-branch",
              },
            },
            {
              name: "--orphan",
              description:
                "With add, make the new working tree and index empty, associating the working tree with a new unborn branch named <new-branch>",
            },
            {
              name: "--reason",
              description:
                "With add --lock, an explanation why the working tree is locked",
              dependsOn: ["--lock"],
              args: {
                name: "reason",
              },
            },
            {
              name: ["-q", "--quiet"],
              description: "With add, suppress feedback messages",
            },
            {
              name: "--track",
              description:
                "When creating a new branch, if <commit-ish> is a branch, mark it as upstream from the new branch",
            },
            {
              name: "--no-track",
              description: "Do not set up upstream tracking for the new branch",
            },
            {
              name: "--guess-remote",
              description:
                "With worktree add <path>, without <commit-ish>, base the new branch on a remote-tracking branch matching the name of <path>, if one exists",
            },
            {
              name: "--relative-paths",
              description:
                "Link worktrees using relative paths instead of absolute paths",
            },
            {
              name: "--no-checkout",
              description:
                "Suppress checkout in order to make customizations, such as configuring sparse-checkout",
            },
            { name: "--no-guess-remote", description: "Negate --guess-remote" },
            {
              name: "--no-relative-paths",
              description: "Negate --relative-paths",
            },
          ],
          args: [
            {
              name: "path",
              template: "folders",
            },
            {
              name: "commit-ish",
              isOptional: true,
              generators: [gitGenerators.localBranches, gitGenerators.commits],
            },
          ],
        },
        {
          name: "list",
          description: "List details of each working tree",
          options: [
            {
              name: "--porcelain",
              description:
                "With list, output in an easy-to-parse format for scripts. This format will remain stable across Git versions and regardless of user configuration. See below for details",
            },
            {
              name: "-z",
              description:
                "Terminate each line with a NUL rather than a newline when --porcelain is specified",
              dependsOn: ["--porcelain"],
            },
            {
              name: ["-v", "--verbose"],
              description:
                "With list, output additional information about worktrees (see below)",
            },
            {
              name: "--expire",
              description:
                "With list, annotate missing working trees as prunable if they are older than <time>",
              args: {
                name: "time",
              },
            },
          ],
        },
        {
          name: "lock",
          description:
            "If a working tree is on a portable device or network share which is not always mounted, lock it to prevent its administrative files from being pruned automatically",
          args: {
            name: "worktree",
            description:
              "Working trees can be identified by path, either relative or absolute",
          },
          options: [
            {
              name: "--reason",
              description:
                "With lock or with add --lock, an explanation <reason> why the working tree is locked",
              args: {
                name: "reason",
              },
            },
          ],
        },
        {
          name: "move",
          description: "Move a working tree to a new location",
          args: [
            {
              name: "worktree",
              description:
                "Working trees can be identified by path, either relative or absolute",
            },
            {
              name: "new-path",
              template: "filepaths",
            },
          ],
          options: [
            {
              name: ["-f", "--force"],
              description:
                "Move refuses to move a locked working tree unless --force is specified twice. If the destination is already assigned to some other working tree but is missing (for instance, if <new-path> was deleted manually), then --force allows the move to proceed; use --force twice if the destination is locked",
            },
            {
              name: "--relative-paths",
              description:
                "Link worktrees using relative paths instead of absolute paths",
            },
          ],
        },
        {
          name: "prune",
          description: "Prune working tree information in $GIT_DIR/worktrees",
          options: [
            {
              name: ["-n", "--dry-run"],
              description:
                "With prune, do not remove anything; just report what it would remove",
            },
            {
              name: ["-v", "--verbose"],
              description: "With prune, report all removals",
            },
            {
              name: "--expire",
              description:
                "With prune, only expire unused working trees older than <time>",
              args: {
                name: "time",
              },
            },
          ],
        },
        {
          name: "remove",
          description: "Remove a working tree",
          args: {
            name: "worktree",
            description:
              "Working trees can be identified by path, either relative or absolute",
          },
          options: [
            {
              name: ["-f", "--force"],
              description:
                "Remove refuses to remove an unclean working tree unless --force is used. To remove a locked working tree, specify --force twice",
            },
          ],
        },
        {
          name: "repair",
          description:
            "Repair working tree administrative files, if possible, if they have become corrupted or outdated due to external factors",
          args: {
            name: "path",
            template: "filepaths",
            isOptional: true,
            isVariadic: true,
          },
          options: [
            {
              name: "--relative-paths",
              description:
                "Link worktrees using relative paths instead of absolute paths",
            },
          ],
        },
        {
          name: "unlock",
          description:
            "Unlock a working tree, allowing it to be pruned, moved or deleted",
          args: {
            name: "worktree",
            description:
              "Working trees can be identified by path, either relative or absolute",
          },
        },
      ],
    },
    {
      name: "apply",
      description: "Apply a patch to files and/or to the index",
      options: [
        {
          name: "--exclude",
          description: "Don't apply changes matching the given path",
          args: {
            name: "path",
          },
        },
        {
          name: "--include",
          description: "Apply changes matching the given path",
          args: {
            name: "path",
          },
        },
        {
          name: "-p",
          description:
            "Remove <num> leading slashes from traditional diff paths",
          args: {
            name: "num",
          },
        },
        {
          name: "--no-add",
          description: "Ignore additions made by the patch",
        },
        {
          name: "--stat",
          description:
            "Instead of applying the patch, output diffstat for the input",
        },
        {
          name: "--numstat",
          description:
            "Show number of added and deleted lines in decimal notation",
        },
        {
          name: "--summary",
          description:
            "Instead of applying the patch, output a summary for the input",
        },
        {
          name: "--check",
          description:
            "Instead of applying the patch, see if the patch is applicable",
        },
        {
          name: "--index",
          description: "Make sure the patch is applicable to the current index",
        },
        {
          name: ["-N", "--intent-to-add"],
          description: "Mark new files with `git add --intent-to-add`",
        },
        {
          name: "--cached",
          description: "Apply a patch without touching the working tree",
        },
        {
          name: "--unsafe-paths",
          description: "Accept a patch that touches outside the working area",
        },
        {
          name: "--apply",
          description:
            "Also apply the patch (use with --stat/--summary/--check)",
        },
        {
          name: ["-3", "--3way"],
          description: "Attempt three-way merge if a patch does not apply",
        },
        {
          name: "--ours",
          description:
            "With --3way, resolve conflicts using our version instead of leaving conflict markers",
          dependsOn: ["--3way"],
        },
        {
          name: "--theirs",
          description:
            "With --3way, resolve conflicts using their version instead of leaving conflict markers",
          dependsOn: ["--3way"],
        },
        {
          name: "--union",
          description:
            "With --3way, resolve conflicts using a union of both versions instead of leaving conflict markers",
          dependsOn: ["--3way"],
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Suppress stderr output. Messages about patch status and progress will not be printed",
        },
        {
          name: "--allow-empty",
          description:
            "Don't return an error for patches containing no diff. This includes empty patches and patches with commit text only",
        },
        {
          name: "--build-fake-ancestor",
          description:
            "Build a temporary index based on embedded index information",
          args: {
            name: "file",
          },
        },
        {
          name: "-z",
          description: "Paths are separated with NUL character",
        },
        {
          name: "-C",
          description: "Ensure at least <n> lines of context match",
          args: {
            name: "n",
          },
        },
        {
          name: "--whitespace",
          description:
            "Detect new or modified lines that have whitespace errors",
          args: {
            name: "action",
            suggestions: [
              {
                name: "nowarn",
                description: "Turns off the trailing whitespace warning",
              },
              {
                name: "warn",
                description:
                  "Outputs warnings for a few such errors, but applies the patch as-is (default)",
              },
              {
                name: "fix",
                description:
                  "Outputs warnings for a few such errors, and applies the patch after fixing them",
              },
              {
                name: "error",
                description:
                  "Outputs warnings for a few such errors, and refuses to apply the patch",
              },
              {
                name: "error-all",
                description: "Similar to `error` but shows all errors",
              },
            ],
          },
        },
        {
          name: ["--ignore-space-change", "--ignore-whitespace"],
          description: "Ignore changes in whitespace when finding context",
        },
        {
          name: ["-R", "--reverse"],
          description: "Apply the patch in reverse",
        },
        {
          name: "--unidiff-zero",
          description: "Don't expect at least one line of context",
        },
        {
          name: "--reject",
          description: "Leave the rejected hunks in corresponding *.rej files",
        },
        {
          name: "--allow-overlap",
          description: "Allow overlapping hunks",
        },
        {
          name: ["-v", "--verbose"],
          description: "Be verbose",
        },
        {
          name: "--inaccurate-eof",
          description:
            "Tolerate incorrectly detected missing new-line at the end of file",
        },
        {
          name: "--recount",
          description: "Do not trust the line counts in the hunk headers",
        },
        {
          name: "--directory",
          description: "Prepend <root> to all filenames",
          args: {
            name: "root",
          },
        },
        {
          name: ["--allow-binary-replacement", "--binary"],
          description:
            "Historically we did not allow binary patch application without an explicit permission from the user, and this flag was the way to do so",
        },
      ],
      args: {
        name: "patch",
        isVariadic: true,
      },
    },
    {
      name: "daemon",
      description: "A really simple server for Git repositories",
      args: {
        name: "directory",
        description:
          "A directory to add to the whitelist of allowed directories. Unless --strict-paths is specified this will also include subdirectories of each named directory",
        isVariadic: true,
      },
      options: [
        {
          name: "--strict-paths",
          description:
            'Match paths exactly (i.e. don’t allow "/foo/repo" when the real path is "/foo/repo.git" or "/foo/repo/.git") and don’t do user-relative paths.  git daemon will refuse to start when this option is enabled and no whitelist is specified',
        },
        {
          name: "--base-path",
          description:
            "Remap all the path requests as relative to the given path",
          requiresSeparator: true,
          args: { name: "path", template: "folders" },
        },
        {
          name: "--base-path-relaxed",
          description:
            "If --base-path is enabled and repo lookup fails, with this option git daemon will attempt to lookup without prefixing the base path. This is useful for switching to --base-path usage, while still allowing the old paths",
        },
        {
          name: "--interpolated-path",
          requiresSeparator: true,
          description:
            "To support virtual hosting, an interpolated path template can be used to dynamically construct alternate paths. The template supports %H for the target hostname as supplied by the client but converted to all lowercase, %CH for the canonical hostname, %IP for the server’s IP address, %P for the port number, and %D for the absolute path of the named repository. After interpolation, the path is validated against the directory whitelist",
          args: { name: "path-template" },
        },
        {
          name: "--export-all",
          description:
            "Allow pulling from all directories that look like Git repositories (have the objects and refs subdirectories), even if they do not have the git-daemon-export-ok file",
        },
        {
          name: "--inetd",
          description: "Have the server run as an inetd service",
          exclusiveOn: ["--pid-file", "--user", "--group"],
        },
        {
          name: "--listen",
          description:
            "Listen on a specific IP address or hostname. IP addresses can be either an IPv4 address or an IPv6 address if supported. If IPv6 is not supported, then --listen=hostname is also not supported and --listen must be given an IPv4 address. Can be given more than once. Incompatible with --inetd option",
          requiresSeparator: true,
          args: { name: "host_or_ipaddr" },
        },
        {
          name: "--port",
          description:
            "Listen on an alternative port. Incompatible with --inetd option",
          requiresSeparator: true,
          args: { name: "port" },
        },
        {
          name: "--init-timeout",
          description:
            "Timeout (in seconds) between the moment the connection is established and the client request is received (typically a rather low value, since that should be basically immediate)",
          requiresSeparator: true,
          args: { name: "timeout" },
        },
        {
          name: "--max-connections",
          description:
            "Maximum number of concurrent clients, defaults to 32. Set it to zero for no limit",
          requiresSeparator: true,
          args: { name: "maximum" },
        },
        {
          name: "--syslog",
          description: "Short for --log-destination=syslog",
        },
        {
          name: "--log-destination",
          description:
            "Send log messages to the specified destination. Note that this option does not imply --verbose, thus by default only error conditions will be logged. The default destination is syslog if --inetd or --detach is specified, otherwise stderr",
          requiresSeparator: true,
          args: {
            name: "destination",
            suggestions: [
              {
                name: "stderr",
                description:
                  "Write to standard error. Note that if --detach is specified, the process disconnects from the real standard error, making this destination effectively equivalent to none",
              },
              {
                name: "syslog",
                description: "Write to syslog, using the git-daemon identifier",
              },
              { name: "none", description: "Disable all logging" },
            ],
          },
        },
        {
          name: "--user-path",
          description:
            "Allow ~user notation to be used in requests. When specified with no parameter, requests to git://host/~alice/foo is taken as a request to access foo repository in the home directory of user alice. If --user-path=some-path is specified, the same request is taken as a request to access the some-path/foo repository in the home directory of user alice",
          requiresSeparator: true,
          args: {
            name: "path",
            template: "folders",
          },
        },
        {
          name: "--verbose",
          description:
            "Log details about the incoming connections and requested files",
        },
        {
          name: "--detach",
          description: "Detach from the shell. Implies --syslog",
        },
        {
          name: "--pid-file",
          description: "Save the process id in the provided file",
          requiresSeparator: true,
          args: { name: "file", template: "filepaths" },
          exclusiveOn: ["--inetd"],
        },
        {
          name: "--user",
          description:
            "Change daemon’s uid and gid before entering the service loop. When only --user is given without --group, the primary group ID for the user is used. The values of the option are given to getpwnam(3) and getgrnam(3) and numeric IDs are not supported",
          requiresSeparator: true,
          exclusiveOn: ["--inetd"],
          args: { name: "user" },
        },
        {
          name: "--group",
          description:
            "Change daemon’s gid before entering the service loop. The value of this option is given to getgrnam(3) and numeric IDs are not supported",
          exclusiveOn: ["--inetd"],
        },
        {
          name: "--enable",
          description: "Enable the service site-wide per default",
          requiresSeparator: true,
          args: { name: "service", suggestions: daemonServices },
        },
        {
          name: "--disable",
          description:
            "Disable the service site-wide per default. Note that a service disabled site-wide can still be enabled per repository if it is marked overridable and the repository enables the service with a configuration item",
          requiresSeparator: true,
          args: { name: "service", suggestions: daemonServices },
        },
        {
          name: "--allow-override",
          description:
            "Allow overriding the site-wide default with per repository configuration. By default, all the services may be overridden",
          requiresSeparator: true,
          args: { name: "service", suggestions: daemonServices },
        },
        {
          name: "--forbid-override",
          description:
            "Forbid overriding the site-wide default with per repository configuration. By default, all the services may be overridden",
          requiresSeparator: true,
          args: { name: "service", suggestions: daemonServices },
        },
        {
          name: "--informative-errors",
          description:
            'When informative errors are turned on, git-daemon will report more verbose errors to the client, differentiating conditions like "no such repository" from "repository not exported". This is more convenient for clients, but may leak information about the existence of unexported repositories. When informative errors are not enabled, all errors report "access denied" to the client',
          exclusiveOn: ["--no-informative-errors"],
        },
        {
          name: "--no-informative-errors",
          description:
            "Turn off informative errors. This option is the default. See --informative-errors for more information",
          exclusiveOn: ["--informative-errors"],
        },
        {
          name: "--access-hook",
          description:
            'Every time a client connects, first run an external command specified by the <path> with service name (e.g. "upload-pack"), path to the repository, hostname (%H), canonical hostname (%CH), IP address (%IP), and TCP port (%P) as its command-line arguments. The external command can decide to decline the service by exiting with a non-zero status (or to allow it by exiting with a zero status). It can also look at the $REMOTE_ADDR and $REMOTE_PORT environment variables to learn about the requestor when making this decision.\n\nThe external command can optionally write a single line to its standard output to be sent to the requestor as an error message when it declines the service',
          requiresSeparator: true,
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--timeout",
          description: "Timeout (in seconds) for specific client sub-requests",
          args: { name: "n" },
        },
        {
          name: "--reuseaddr",
          description: "Use SO_REUSEADDR when binding the listening socket",
        },
      ],
    },
    {
      name: "am",
      description: "Apply a series of patches from a mailbox",
      args: {
        name: "mbox | Maildir",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: "--continue",
          description: "Continue applying patches after resolving a conflict",
        },
        {
          name: ["-r", "--resolved"],
          description: "Synonym for --continue",
        },
        {
          name: "--skip",
          description: "Skip the current patch",
        },
        {
          name: "--abort",
          description:
            "Restore the original branch and abort the patching operation",
        },
        {
          name: "--quit",
          description: "Abort the patching operation but keep HEAD where it is",
        },
        {
          name: "--retry",
          description: "Try to apply the current patch again",
        },
        {
          name: "--show-current-patch",
          description: "Show the message at which git am stopped",
          requiresSeparator: true,
          args: {
            name: "format",
            isOptional: true,
            suggestions: ["diff", "raw"],
          },
        },
        {
          name: ["-i", "--interactive"],
          description: "Run interactively",
        },
        {
          name: ["-3", "--3way"],
          description:
            "When the patch does not apply cleanly, fall back on 3-way merge",
        },
        {
          name: ["-s", "--signoff"],
          description: "Add a Signed-off-by trailer to the commit message",
        },
        {
          name: ["-k", "--keep"],
          description: "Pass -k flag to git mailinfo",
        },
        {
          name: "--keep-non-patch",
          description: "Pass -b flag to git mailinfo",
        },
        {
          name: ["-m", "--message-id"],
          description:
            "Pass the -m flag to git mailinfo, so that the Message-ID header is added to the commit message",
        },
        {
          name: ["-c", "--scissors"],
          description: "Remove everything in body before a scissors line",
        },
        {
          name: ["-q", "--quiet"],
          description: "Be quiet. Only print error messages",
        },
        {
          name: ["-n", "--no-verify"],
          description: "Bypass the pre-applypatch and applypatch-msg hooks",
        },
        {
          name: "--empty",
          description: "How to handle an e-mail message lacking a patch",
          requiresSeparator: true,
          args: {
            name: "action",
            suggestions: ["stop", "drop", "keep"],
          },
        },
        {
          name: "--allow-empty",
          description:
            "After a patch failure on an input e-mail message lacking a patch, create an empty commit with the contents of the e-mail message as its log message",
        },
        {
          name: "--committer-date-is-author-date",
          description: "Use the author date as the committer date",
        },
        {
          name: "--ignore-date",
          description: "Use the committer date as the author date",
        },
        {
          name: ["-S", "--gpg-sign"],
          description: "GPG-sign commits",
          args: {
            name: "keyid",
            isOptional: true,
          },
        },
        {
          name: "--whitespace",
          description: "Passed to git apply",
          requiresSeparator: true,
          args: {
            name: "action",
            suggestions: ["nowarn", "warn", "fix", "error", "error-all"],
          },
        },
        {
          name: "--directory",
          description: "Passed to git apply",
          requiresSeparator: true,
          args: {
            name: "root",
            template: "folders",
          },
        },
        {
          name: "-p",
          description: "Passed to git apply",
          args: {
            name: "num",
          },
        },
        {
          name: "--reject",
          description: "Passed to git apply",
        },
        {
          name: "--patch-format",
          description: "Specify the patch format the patch(es) are in",
          requiresSeparator: true,
          args: {
            name: "format",
            suggestions: ["mbox", "mboxrd", "stgit", "stgit-series", "hg"],
          },
        },
        {
          name: "--keep-cr",
          description:
            "With --keep-cr, call git-mailsplit(1) with the same option, to prevent it from stripping CR at the end of lines",
        },
        { name: "--no-keep-cr", description: "Negate --keep-cr" },
        {
          name: "--no-scissors",
          description: "Ignore scissors lines (see git-mailinfo(1))",
        },
        {
          name: "--quoted-cr",
          description: "This flag will be passed down to git-mailinfo(1)",
          args: { name: "action" },
        },
        {
          name: "--no-message-id",
          description: "Do not add the Message-ID header to the commit message",
        },
        {
          name: ["-u", "--utf8"],
          description: "Pass -u flag to git-mailinfo(1)",
        },
        { name: "--no-utf8", description: "Pass -n flag to git-mailinfo(1)" },
        { name: "--no-3way", description: "Negate --3way" },
        {
          name: "--rerere-autoupdate",
          description:
            "After the rerere mechanism reuses a recorded resolution on the current conflict to update the files in the working tree, allow it to also update the index with the result of resolution",
        },
        {
          name: "--no-rerere-autoupdate",
          description: "Negate --rerere-autoupdate",
        },
        {
          name: "--ignore-space-change",
          description: "Pass it through git-apply",
        },
        {
          name: "--ignore-whitespace",
          description: "Pass it through git-apply",
        },
        {
          name: "-C",
          description: "Pass it through git-apply",
          args: { name: "n" },
        },
        {
          name: "--exclude",
          description: "Pass it through git-apply",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--include",
          description: "Pass it through git-apply",
          args: { name: "path", template: "filepaths" },
        },
        { name: "--no-gpg-sign", description: "Negate --gpg-sign" },
        {
          name: "--resolvemsg",
          description:
            "When a patch failure occurs, <msg> will be printed to the screen before exiting",
          args: { name: "msg" },
        },
        {
          name: "--verify",
          description:
            "Negate --no-verify (run the pre-applypatch and applypatch-msg hooks)",
        },
      ],
    },
    {
      name: "backfill",
      description: "Download missing objects in a partial clone",
      options: [
        {
          name: "--min-batch-size",
          description: "Minimum number of objects to request at a time",
          requiresSeparator: true,
          args: {
            name: "n",
          },
        },
        {
          name: "--sparse",
          description:
            "Only download objects if they appear at a path that matches the current sparse-checkout",
        },
        {
          name: "--no-sparse",
          description:
            "Download objects regardless of the current sparse-checkout",
        },
        {
          name: "--include-edges",
          description: "Include blobs from boundary commits in the backfill",
        },
        { name: "--no-include-edges", description: "Negate --include-edges" },
      ],
    },
    {
      name: "bundle",
      description: "Move objects and refs by archive",
      subcommands: [
        {
          name: "create",
          description:
            "Create a bundle file containing objects and refs selected by rev-list arguments",
          args: [
            {
              name: "file",
              template: "filepaths",
            },
            {
              name: "git-rev-list-args",
              isVariadic: true,
              suggestions: ["--all", "HEAD"],
              generators: gitGenerators.localBranches,
            },
          ],
          options: [
            {
              name: ["-q", "--quiet"],
              description: "Do not show progress meter",
            },
            {
              name: "--progress",
              description: "Show progress meter",
            },
            {
              name: "--version",
              description: "Specify the bundle format version",
              requiresSeparator: true,
              args: {
                name: "version",
                suggestions: ["2", "3"],
              },
            },
          ],
        },
        {
          name: "verify",
          description:
            "Check that a bundle file is valid and will apply cleanly to the current repository",
          args: {
            name: "file",
            template: "filepaths",
          },
          options: [
            {
              name: ["-q", "--quiet"],
              description: "Do not show bundle details",
            },
          ],
        },
        {
          name: "list-heads",
          description: "List the references defined in the bundle",
          args: [
            {
              name: "file",
              template: "filepaths",
            },
            {
              name: "refname",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
        {
          name: "unbundle",
          description:
            "Pass the objects in the bundle to git index-pack for storage in the repository",
          args: [
            {
              name: "file",
              template: "filepaths",
            },
            {
              name: "refname",
              isOptional: true,
              isVariadic: true,
            },
          ],
          options: [
            {
              name: "--progress",
              description: "Show progress meter",
            },
          ],
        },
      ],
    },
    {
      name: "describe",
      description:
        "Give an object a human readable name based on an available ref",
      args: {
        name: "commit-ish",
        isOptional: true,
        isVariadic: true,
        suggestions: headSuggestions,
        generators: gitGenerators.commits,
      },
      options: [
        {
          name: "--all",
          description:
            "Use any ref found in refs/ namespace instead of only annotated tags",
        },
        {
          name: "--tags",
          description:
            "Use any tag found in refs/tags namespace, including lightweight tags",
        },
        {
          name: "--contains",
          description: "Find the tag that comes after the commit",
        },
        {
          name: "--abbrev",
          description: "Use <n> digits to display object names",
          requiresSeparator: true,
          args: {
            name: "n",
            isOptional: true,
          },
        },
        {
          name: "--candidates",
          description: "Consider <n> most recent tags (default: 10)",
          requiresSeparator: true,
          args: {
            name: "n",
          },
        },
        {
          name: "--exact-match",
          description:
            "Only output exact matches (a tag directly references the supplied commit)",
        },
        {
          name: "--debug",
          description:
            "Verbosely display information about the searching strategy",
        },
        {
          name: "--long",
          description:
            "Always output the long format (the tag, the number of commits and the abbreviated commit name)",
        },
        {
          name: "--match",
          description: "Only consider tags matching the given glob pattern",
          isRepeatable: true,
          args: {
            name: "pattern",
          },
        },
        {
          name: "--exclude",
          description: "Do not consider tags matching the given glob pattern",
          isRepeatable: true,
          args: {
            name: "pattern",
          },
        },
        {
          name: "--always",
          description: "Show uniquely abbreviated commit object as fallback",
        },
        {
          name: "--first-parent",
          description:
            "Follow only the first parent commit upon seeing a merge commit",
        },
        {
          name: "--dirty",
          description:
            "Describe the state of the working tree; append <mark> (default: -dirty) if it is dirty",
          requiresSeparator: true,
          args: {
            name: "mark",
            isOptional: true,
          },
        },
        {
          name: "--broken",
          description:
            "Describe the state of the working tree; append <mark> (default: -broken) if the repository is corrupt",
          requiresSeparator: true,
          args: {
            name: "mark",
            isOptional: true,
          },
        },
      ],
    },
    {
      name: "format-patch",
      description: "Prepare patches for e-mail submission",
      args: {
        name: "since | revision-range",
        isOptional: true,
        suggestions: headSuggestions,
        generators: [gitGenerators.commits, gitGenerators.localBranches],
      },
      options: withShared(
        [
          {
            name: ["-o", "--output-directory"],
            description: "Use <dir> to store the resulting files",
            args: {
              name: "dir",
              template: "folders",
            },
          },
          {
            name: "--stdout",
            description:
              "Print all commits to the standard output in mbox format, instead of creating a file for each one",
          },
          {
            name: "--cover-letter",
            description:
              "In addition to the patches, generate a cover letter file containing the branch description, shortlog and the overall diffstat",
          },
          {
            name: "--no-cover-letter",
            description: "Do not generate a cover letter",
          },
          {
            name: "--cover-from-description",
            description:
              "Controls which parts of the cover letter will be automatically populated using the branch's description",
            requiresSeparator: true,
            args: {
              name: "mode",
              suggestions: ["message", "default", "subject", "auto", "none"],
            },
          },
          {
            name: ["-n", "--numbered"],
            description:
              "Name output in [PATCH n/m] format, even with a single patch",
          },
          {
            name: ["-N", "--no-numbered"],
            description: "Name output in [PATCH] format",
          },
          {
            name: "--start-number",
            description: "Start numbering the patches at <n> instead of 1",
            args: {
              name: "n",
            },
          },
          {
            name: ["-v", "--reroll-count"],
            description:
              "Mark the series as the <n>-th iteration of the topic, e.g. [PATCH v2]",
            args: {
              name: "n",
            },
          },
          {
            name: "--rfc",
            description:
              "Prepend the string <rfc> (defaults to RFC) to the subject prefix",
            requiresSeparator: true,
            args: {
              name: "rfc",
              isOptional: true,
            },
          },
          {
            name: "--subject-prefix",
            description:
              "Instead of the standard [PATCH] prefix in the subject line, use [<subject-prefix>]",
            requiresSeparator: true,
            args: {
              name: "subject-prefix",
            },
          },
          {
            name: ["-s", "--signoff"],
            description: "Add a Signed-off-by trailer to the commit message",
          },
          {
            name: ["-k", "--keep-subject"],
            description:
              "Do not strip/add [PATCH] from the first line of the commit log message",
          },
          {
            name: "--numbered-files",
            description:
              "Output file names will be a simple number sequence without the default first line of the commit appended",
          },
          {
            name: "--suffix",
            description:
              "Use <sfx> as suffix for generated filenames instead of .patch",
            requiresSeparator: true,
            args: {
              name: "sfx",
            },
          },
          {
            name: "--to",
            description: "Add a To: header to the email headers",
            isRepeatable: true,
            requiresSeparator: true,
            args: {
              name: "email",
            },
          },
          {
            name: "--cc",
            description: "Add a Cc: header to the email headers",
            isRepeatable: true,
            requiresSeparator: true,
            args: {
              name: "email",
            },
          },
          {
            name: "--from",
            description:
              "Use <ident> in the From: header of each commit email (or committer ident if absent)",
            requiresSeparator: true,
            args: {
              name: "ident",
              isOptional: true,
            },
          },
          {
            name: "--in-reply-to",
            description:
              "Make the first mail (or all the mails with --no-thread) appear as a reply to the given Message-ID",
            requiresSeparator: true,
            args: {
              name: "message-id",
            },
          },
          {
            name: "--thread",
            description:
              "Controls addition of In-Reply-To and References headers to make the second and subsequent mails appear as replies to the first",
            requiresSeparator: true,
            args: {
              name: "style",
              isOptional: true,
              suggestions: ["shallow", "deep"],
            },
          },
          {
            name: "--base",
            description:
              "Record the base tree information to identify the state the patch series applies to",
            requiresSeparator: true,
            args: {
              name: "base-commit",
              suggestions: ["auto"],
              generators: gitGenerators.commits,
            },
          },
          {
            name: "--interdiff",
            description:
              "Insert an interdiff into the cover letter, or as commentary of a lone patch, showing the differences against a previous version",
            requiresSeparator: true,
            args: {
              name: "previous",
              generators: gitGenerators.commits,
            },
          },
          {
            name: "--range-diff",
            description:
              "Insert a range-diff into the cover letter, or as commentary of a lone patch, showing the differences against a previous version",
            requiresSeparator: true,
            args: {
              name: "previous",
              generators: gitGenerators.commits,
            },
          },
          {
            name: "--ignore-if-in-upstream",
            description:
              "Do not include a patch that matches a commit in <until>..<since>",
          },
          {
            name: "--zero-commit",
            description:
              "Output an all-zero hash in each patch's From header instead of the hash of the commit",
          },
          {
            name: ["-p", "--no-stat"],
            description: "Generate plain patches without any diffstats",
          },
          {
            name: ["-q", "--quiet"],
            description:
              "Do not print the names of the generated files to standard output",
          },
          {
            name: "--attach",
            description:
              "Create multipart/mixed attachment, the first part of which is the commit message and the patch itself in the second part, with Content-Disposition: attachment",
            requiresSeparator: true,
            args: { name: "boundary", isOptional: true },
          },
          {
            name: "--no-attach",
            description:
              "Disable the creation of an attachment, overriding the configuration setting",
          },
          {
            name: "--inline",
            description:
              "Create multipart/mixed attachment, the first part of which is the commit message and the patch itself in the second part, with Content-Disposition: inline",
            requiresSeparator: true,
            args: { name: "boundary", isOptional: true },
          },
          { name: "--no-thread", description: "Negate --thread" },
          {
            name: "--always",
            description:
              "Include patches for commits that do not introduce any change, which are omitted by default",
          },
          {
            name: "--description-file",
            description:
              "Use the contents of <file> instead of the branch's description for generating the cover letter",
            args: { name: "file", template: "filepaths" },
          },
          {
            name: "--filename-max-length",
            description:
              "Instead of the standard 64 bytes, chomp the generated output filenames at around <n> bytes (too short a value will be silently raised to a reasonable length)",
            args: { name: "n" },
          },
          {
            name: "--force-in-body-from",
            description:
              'With the e-mail sender specified via the --from option, by default, an in-body "From:" to identify the real author of the commit is added at the top of the commit log message if the sender is different from the author',
          },
          {
            name: "--no-force-in-body-from",
            description: "Negate --force-in-body-from",
          },
          {
            name: "--add-header",
            description: "Add an arbitrary header to the email headers",
            args: { name: "header" },
          },
          {
            name: "--commit-list-format",
            description:
              "Specify the format in which to generate the commit list of the patch series",
            args: { name: "format-spec" },
          },
          {
            name: "--encode-email-headers",
            description:
              'Encode email headers that have non-ASCII characters with "Q-encoding" (described in RFC 2047), instead of outputting the headers verbatim',
          },
          {
            name: "--no-encode-email-headers",
            description: "Negate --encode-email-headers",
          },
          {
            name: "--creation-factor",
            description:
              "Used with --range-diff, tweak the heuristic which matches up commits between the previous and current series of patches by adjusting the creation/deletion cost fudge factor",
            args: { name: "percent" },
          },
          {
            name: "--notes",
            description:
              "Append the notes (see git-notes(1)) for the commit after the three-dash line",
            requiresSeparator: true,
            args: { name: "ref", isOptional: true },
          },
          { name: "--no-notes", description: "Negate --notes" },
          {
            name: "--signature",
            description: "Add a signature to each message produced",
            args: { name: "signature" },
          },
          { name: "--no-signature", description: "Negate --signature" },
          {
            name: "--signature-file",
            description:
              "Works just like --signature except the signature is read from a file",
            args: { name: "file", template: "filepaths" },
          },
          {
            name: "--no-binary",
            description:
              "Do not output contents of changes in binary files, instead display a notice that those files changed",
          },
          { name: "--no-base", description: "Negate --base" },
          {
            name: "--root",
            description:
              "Treat the revision argument as a <revision-range>, even if it is just a single commit (that would normally be treated as a <since>)",
          },
          {
            name: "--progress",
            description:
              "Show progress reports on stderr as patches are generated",
          },
        ],
        diffOptions,
        [
          "--check",
          "--color",
          "--color-moved",
          "--color-moved-ws",
          "--color-words",
          "--diff-filter",
          "--exit-code",
          "--find-object",
          "--name-only",
          "--name-status",
          "--no-color",
          "--no-color-moved",
          "--no-color-moved-ws",
          "--no-patch",
          "--patch",
          "--patch-with-raw",
          "--patch-with-stat",
          "--pickaxe-all",
          "--pickaxe-regex",
          "--quiet",
          "--raw",
          "--submodule",
          "--word-diff",
          "--word-diff-regex",
          "--ws-error-highlight",
          "-G",
          "-R",
          "-S",
          "-s",
          "-u",
          "-z",
        ]
      ),
    },
    {
      name: "gc",
      description:
        "Cleanup unnecessary files and optimize the local repository",
      options: [
        {
          name: "--aggressive",
          description:
            "More aggressively optimize the repository at the expense of taking much more time",
        },
        {
          name: "--auto",
          description:
            "Check whether any housekeeping is required; if not, exit without performing any work",
        },
        {
          name: "--detach",
          description: "Run in the background if the system supports it",
        },
        {
          name: "--no-detach",
          description: "Do not run in the background",
        },
        {
          name: "--cruft",
          description:
            "When expiring unreachable objects, pack them separately into a cruft pack instead of storing them as loose objects",
        },
        {
          name: "--no-cruft",
          description: "Store unreachable objects as loose objects",
        },
        {
          name: "--max-cruft-size",
          description:
            "When packing unreachable objects into a cruft pack, limit the size of new cruft packs",
          requiresSeparator: true,
          args: {
            name: "n",
          },
        },
        {
          name: "--expire-to",
          description:
            "When packing unreachable objects into a cruft pack, write a cruft pack containing pruned objects (if any) to the directory <dir>",
          requiresSeparator: true,
          args: {
            name: "dir",
            template: "folders",
          },
        },
        {
          name: "--prune",
          description:
            "Prune loose objects older than date (default is 2 weeks ago)",
          requiresSeparator: true,
          args: {
            name: "date",
            isOptional: true,
            suggestions: ["now", "never"],
          },
        },
        {
          name: "--no-prune",
          description: "Do not prune any loose objects",
        },
        {
          name: ["-q", "--quiet"],
          description: "Suppress all progress reports",
        },
        {
          name: "--force",
          description:
            "Force git gc to run even if there may be another git gc instance running on this repository",
        },
        {
          name: "--keep-largest-pack",
          description:
            "All packs except the largest non-cruft pack, any packs marked with a .keep file, and any cruft pack(s) are consolidated into a single pack",
        },
      ],
    },
    {
      name: "history",
      description: "EXPERIMENTAL: Rewrite history",
      subcommands: [
        {
          name: "reword",
          description:
            "Rewrite the commit message of the specified commit. All the other details of this commit remain unchanged",
          args: {
            name: "commit",
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: ["-n", "--dry-run"],
              description: "Perform a dry-run without updating any refs",
            },
            {
              name: "--update-refs",
              description: "Control which refs should be updated",
              requiresSeparator: true,
              args: {
                name: "mode",
                suggestions: ["branches", "head"],
              },
            },
          ],
        },
        {
          name: "split",
          description:
            "Interactively split up a commit into two commits by choosing hunks introduced by it",
          args: [
            {
              name: "commit",
              generators: gitGenerators.commits,
            },
            {
              name: "pathspec",
              isOptional: true,
              isVariadic: true,
              template: "filepaths",
            },
          ],
          options: [
            {
              name: ["-n", "--dry-run"],
              description: "Perform a dry-run without updating any refs",
            },
            {
              name: "--update-refs",
              description: "Control which refs should be updated",
              requiresSeparator: true,
              args: {
                name: "mode",
                suggestions: ["branches", "head"],
              },
            },
          ],
        },
        {
          name: "drop",
          description:
            "Remove the specified commit from the history; all descendants are replayed directly onto its parent",
          args: { name: "commit", generators: gitGenerators.commits },
          options: [
            {
              name: ["-n", "--dry-run"],
              description: "Perform a dry-run without updating any refs",
            },
            {
              name: "--update-refs",
              description: "Control which refs should be updated",
              requiresSeparator: true,
              args: { name: "mode", suggestions: ["branches", "head"] },
            },
            {
              name: "--empty",
              description:
                "Control what happens when a descendant commit becomes empty",
              requiresSeparator: true,
              args: { name: "mode", suggestions: ["drop", "keep", "abort"] },
            },
          ],
        },
        {
          name: "fixup",
          description:
            "Apply the currently staged changes to the specified commit",
          args: { name: "commit", generators: gitGenerators.commits },
          options: [
            {
              name: ["-n", "--dry-run"],
              description: "Perform a dry-run without updating any refs",
            },
            {
              name: "--update-refs",
              description: "Control which refs should be updated",
              requiresSeparator: true,
              args: { name: "mode", suggestions: ["branches", "head"] },
            },
            {
              name: "--reedit-message",
              description:
                "Open an editor to modify the target commit's message",
            },
            {
              name: "--empty",
              description:
                "Control what happens when a commit becomes empty as a result of the fixup",
              requiresSeparator: true,
              args: { name: "mode", suggestions: ["drop", "keep", "abort"] },
            },
          ],
        },
      ],
    },
    {
      name: "last-modified",
      description: "EXPERIMENTAL: Show when files were last modified",
      args: [
        {
          name: "revision-range",
          isOptional: true,
          generators: gitGenerators.commits,
        },
        {
          name: "pathspec",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: [
        {
          name: ["-r", "--recursive"],
          description: "Recursively traverse into all subtrees",
        },
        {
          name: ["-t", "--show-trees"],
          description: "Show tree entries even when recursing into them",
        },
        {
          name: "--max-depth",
          description:
            "For each pathspec given on the command line, traverse at most <depth> levels into subtrees. A negative value means no limit",
          requiresSeparator: true,
          args: {
            name: "depth",
          },
        },
        {
          name: "-z",
          description: "Terminate each line with a NUL rather than a newline",
        },
      ],
    },
    {
      name: "maintenance",
      description: "Run tasks to optimize Git repository data",
      subcommands: [
        {
          name: "run",
          description: "Run one or more maintenance tasks",
          options: [
            {
              name: "--auto",
              description:
                "Only run tasks if certain thresholds are met, based on the state of the repository",
            },
            {
              name: "--schedule",
              description:
                "Only run tasks whose schedule matches the given frequency",
              requiresSeparator: true,
              args: {
                name: "frequency",
                suggestions: ["hourly", "daily", "weekly"],
              },
            },
            {
              name: "--task",
              description: "Only run the specified task",
              isRepeatable: true,
              requiresSeparator: true,
              args: {
                name: "task",
                suggestions: [
                  "commit-graph",
                  "prefetch",
                  "gc",
                  "geometric-repack",
                  "loose-objects",
                  "incremental-repack",
                  "pack-refs",
                  "reflog-expire",
                  "rerere-gc",
                  "worktree-prune",
                ],
              },
            },
            {
              name: "--detach",
              description: "Perform maintenance in the background",
            },
            {
              name: "--quiet",
              description:
                "Do not report progress or other information over stderr",
            },
          ],
        },
        {
          name: "start",
          description:
            "Register the current repository and start running scheduled maintenance on it",
          options: [
            {
              name: "--scheduler",
              description:
                "Specify the scheduler for running the hourly, daily and weekly executions of git maintenance run",
              requiresSeparator: true,
              args: {
                name: "scheduler",
                suggestions: [
                  "auto",
                  "crontab",
                  "systemd-timer",
                  "launchctl",
                  "schtasks",
                ],
              },
            },
          ],
        },
        {
          name: "stop",
          description: "Halt the background maintenance schedule",
        },
        {
          name: "register",
          description:
            "Initialize Git config values so any scheduled maintenance will start running on this repository",
          options: [
            {
              name: "--config-file",
              description:
                "Use the given config file instead of the global one",
              args: {
                name: "path",
                template: "filepaths",
              },
            },
          ],
        },
        {
          name: "unregister",
          description:
            "Remove the current repository from background maintenance",
          options: [
            {
              name: "--config-file",
              description:
                "Use the given config file instead of the global one",
              args: {
                name: "path",
                template: "filepaths",
              },
            },
            {
              name: ["-f", "--force"],
              description:
                "Return success even if the repository was not registered",
            },
          ],
        },
        {
          name: "is-needed",
          description:
            "Check whether maintenance needs to be run without actually running it",
          options: [
            {
              name: "--auto",
              description: "Check tasks based on the state of the repository",
            },
            {
              name: "--task",
              description: "Check the specified task",
              isRepeatable: true,
              requiresSeparator: true,
              args: {
                name: "task",
                suggestions: [
                  "commit-graph",
                  "prefetch",
                  "gc",
                  "geometric-repack",
                  "loose-objects",
                  "incremental-repack",
                  "pack-refs",
                  "reflog-expire",
                  "rerere-gc",
                  "worktree-prune",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: "notes",
      description: "Add or inspect object notes",
      options: [
        {
          name: "--ref",
          description: "Manipulate the notes tree in <ref>",
          args: {
            name: "notes-ref",
          },
        },
      ],
      subcommands: [
        {
          name: "list",
          description:
            "List the notes object for a given object, or all notes object/annotated object pairs",
          args: {
            name: "object",
            isOptional: true,
            generators: gitGenerators.commits,
          },
        },
        {
          name: "add",
          description: "Add notes for a given object (defaults to HEAD)",
          args: {
            name: "object",
            isOptional: true,
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: ["-m", "--message"],
              description: "Use the given note message",
              isRepeatable: true,
              args: {
                name: "msg",
              },
            },
            {
              name: ["-F", "--file"],
              description: "Take the note message from the given file",
              args: {
                name: "file",
                template: "filepaths",
              },
            },
            {
              name: ["-C", "--reuse-message"],
              description: "Take the given blob object as the note message",
              args: {
                name: "object",
              },
            },
            {
              name: ["-c", "--reedit-message"],
              description: "Like -C, but with -c the editor is invoked",
              args: {
                name: "object",
              },
            },
            {
              name: ["-e", "--edit"],
              description: "Edit the note message in an editor",
            },
            {
              name: "--allow-empty",
              description: "Allow an empty note object to be stored",
            },
            {
              name: ["-f", "--force"],
              description: "Overwrite existing notes",
            },
            {
              name: "--separator",
              description:
                "Insert <paragraph-break> between paragraphs (default: a blank line)",
              requiresSeparator: true,
              args: {
                name: "paragraph-break",
                isOptional: true,
              },
            },
            {
              name: "--no-separator",
              description: "Do not insert a separator between paragraphs",
            },
            {
              name: "--no-stripspace",
              description:
                "Do not strip leading and trailing whitespace from the note message",
            },
            {
              name: "--stripspace",
              description:
                "Clean up whitespace (default for -m, -F and the editor)",
            },
          ],
        },
        {
          name: "copy",
          description:
            "Copy the notes for the first object onto the second object",
          args: [
            {
              name: "from-object",
              generators: gitGenerators.commits,
            },
            {
              name: "to-object",
              isOptional: true,
              generators: gitGenerators.commits,
            },
          ],
          options: [
            {
              name: ["-f", "--force"],
              description: "Overwrite existing notes",
            },
            {
              name: "--stdin",
              description: "Read object pairs from standard input",
            },
            {
              name: "--for-rewrite",
              description:
                "Copy notes as configured for the given rewriting command (used by hooks)",
              args: { name: "command", suggestions: ["amend", "rebase"] },
            },
          ],
        },
        {
          name: "append",
          description: "Append new message(s) to an existing note",
          args: {
            name: "object",
            isOptional: true,
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: ["-m", "--message"],
              description: "Use the given note message",
              isRepeatable: true,
              args: {
                name: "msg",
              },
            },
            {
              name: ["-F", "--file"],
              description: "Take the note message from the given file",
              args: {
                name: "file",
                template: "filepaths",
              },
            },
            {
              name: ["-e", "--edit"],
              description: "Edit the note message in an editor",
            },
            {
              name: "--allow-empty",
              description: "Allow an empty note object to be stored",
            },
            {
              name: "--separator",
              description:
                "Insert <paragraph-break> between paragraphs (default: a blank line)",
              requiresSeparator: true,
              args: {
                name: "paragraph-break",
                isOptional: true,
              },
            },
            {
              name: "--no-separator",
              description: "Do not insert a separator between paragraphs",
            },
            {
              name: ["-C", "--reuse-message"],
              description:
                "Take the given blob object (for example, another note) as the note message",
              args: { name: "object" },
            },
            {
              name: ["-c", "--reedit-message"],
              description:
                "Like -C, but with -c the editor is invoked, so that the user can further edit the note message",
              args: { name: "object" },
            },
            {
              name: "--stripspace",
              description:
                "Clean up whitespace (default for -m, -F and the editor)",
            },
            { name: "--no-stripspace", description: "Negate --stripspace" },
          ],
        },
        {
          name: "edit",
          description: "Edit the notes for a given object (defaults to HEAD)",
          args: {
            name: "object",
            isOptional: true,
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: "--allow-empty",
              description: "Allow an empty note object to be stored",
            },
            {
              name: "--stripspace",
              description:
                "Clean up whitespace (default for -m, -F and the editor)",
            },
            { name: "--no-stripspace", description: "Negate --stripspace" },
          ],
        },
        {
          name: "show",
          description: "Show the notes for a given object (defaults to HEAD)",
          args: {
            name: "object",
            isOptional: true,
            generators: gitGenerators.commits,
          },
        },
        {
          name: "merge",
          description: "Merge the given notes ref into the current notes ref",
          args: {
            name: "notes-ref",
            isOptional: true,
          },
          options: [
            {
              name: ["-s", "--strategy"],
              description: "Resolve notes conflicts using the given strategy",
              args: {
                name: "strategy",
                suggestions: [
                  "manual",
                  "ours",
                  "theirs",
                  "union",
                  "cat_sort_uniq",
                ],
              },
            },
            {
              name: "--commit",
              description: "Finalize an in-progress git notes merge",
            },
            {
              name: "--abort",
              description: "Abort/reset an in-progress git notes merge",
            },
            {
              name: ["-v", "--verbose"],
              description: "Be more verbose",
            },
            {
              name: ["-q", "--quiet"],
              description: "Be more quiet",
            },
          ],
        },
        {
          name: "remove",
          description: "Remove the notes for given objects (defaults to HEAD)",
          args: {
            name: "object",
            isOptional: true,
            isVariadic: true,
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: "--ignore-missing",
              description:
                "Do not consider it an error to request removing notes from an object that does not have notes attached to it",
            },
            {
              name: "--stdin",
              description:
                "Also read the object names to remove notes from standard input",
            },
          ],
        },
        {
          name: "prune",
          description: "Remove all notes for non-existing/unreachable objects",
          options: [
            {
              name: ["-n", "--dry-run"],
              description:
                "Do not remove anything; just report the object names whose notes would be removed",
            },
            {
              name: ["-v", "--verbose"],
              description: "Report pruned notes",
            },
          ],
        },
        {
          name: "get-ref",
          description: "Print the current notes ref",
        },
      ],
    },
    {
      name: "range-diff",
      description: "Compare two commit ranges (e.g. two versions of a branch)",
      args: [
        {
          name: "range1 | base",
          generators: [gitGenerators.commits, gitGenerators.localBranches],
        },
        {
          name: "range2 | old-tip",
          isOptional: true,
          generators: [gitGenerators.commits, gitGenerators.localBranches],
        },
        {
          name: "new-tip",
          isOptional: true,
          generators: [gitGenerators.commits, gitGenerators.localBranches],
        },
      ],
      options: [
        {
          name: "--creation-factor",
          description:
            "Set the creation/deletion cost fudge factor to <percent> (default: 60)",
          requiresSeparator: true,
          args: {
            name: "percent",
          },
        },
        {
          name: "--no-dual-color",
          description: "Use simple diff colors",
        },
        {
          name: "--notes",
          description: "Passed to git log",
          requiresSeparator: true,
          args: {
            name: "ref",
            isOptional: true,
          },
        },
        {
          name: "--diff-merges",
          description:
            "Generate diffs for merge commits using the corresponding --diff-merges=<format> option of git log",
          requiresSeparator: true,
          args: {
            name: "format",
            suggestions: [
              "off",
              "on",
              "first-parent",
              "separate",
              "combined",
              "dense-combined",
              "remerge",
            ],
          },
        },
        {
          name: "--remerge-diff",
          description:
            "Convenience option, equivalent to --diff-merges=remerge",
        },
        {
          name: "--max-memory",
          description: "Maximum memory for the cost matrix (default 4G)",
          requiresSeparator: true,
          args: {
            name: "size",
          },
        },
        {
          name: "--left-only",
          description:
            "Suppress commits that are missing from the first specified range",
        },
        {
          name: "--right-only",
          description:
            "Suppress commits that are missing from the second specified range",
        },
        {
          name: ["-s", "--no-patch"],
          description: "Suppress diff output",
        },
        {
          name: "--stat",
          description: "Generate a diffstat",
        },
        { name: "--no-notes", description: "Negate --notes" },
      ],
    },
    {
      name: "refs",
      description: "Low-level access to refs",
      subcommands: [
        {
          name: "migrate",
          description: "Migrate the ref store to a different format",
          options: [
            {
              name: "--ref-format",
              description: "The ref format to migrate the ref store to",
              requiresSeparator: true,
              args: {
                name: "format",
                suggestions: ["files", "reftable"],
              },
            },
            {
              name: "--dry-run",
              description:
                "Perform the migration, but do not modify the repository. The migrated refs will be written into a separate directory",
            },
            {
              name: "--reflog",
              description:
                "Migrate the reflog data to the new backend (default)",
            },
            {
              name: "--no-reflog",
              description: "Do not migrate reflogs; drop them entirely",
            },
          ],
        },
        {
          name: "verify",
          description: "Verify reference database consistency",
          options: [
            {
              name: "--strict",
              description: "Enable stricter error checking",
            },
            {
              name: "--verbose",
              description:
                "When verifying the reference database consistency, be chatty",
            },
          ],
        },
        {
          name: "list",
          description:
            "List references in the repository (like git for-each-ref)",
          args: {
            name: "pattern",
            isOptional: true,
            isVariadic: true,
          },
          options: [
            {
              name: "--count",
              description: "Stop after showing <count> refs",
              requiresSeparator: true,
              args: {
                name: "count",
              },
            },
            {
              name: "--sort",
              description:
                "A field name to sort on. Prefix - to sort in descending order of the value",
              isRepeatable: true,
              requiresSeparator: true,
              args: {
                name: "key",
              },
            },
            {
              name: "--format",
              description:
                "A string that interpolates %(fieldname) from a ref being shown",
              requiresSeparator: true,
              args: {
                name: "format",
              },
            },
            {
              name: "--include-root-refs",
              description:
                "List root refs (HEAD and pseudorefs) apart from regular refs",
            },
            {
              name: "--points-at",
              description: "Only list refs which point at the given object",
              requiresSeparator: true,
              args: {
                name: "object",
                generators: gitGenerators.commits,
              },
            },
            {
              name: "--merged",
              description:
                "Only list refs whose tips are reachable from the specified commit",
              requiresSeparator: true,
              args: {
                name: "object",
                isOptional: true,
                generators: gitGenerators.commits,
              },
            },
            {
              name: "--no-merged",
              description:
                "Only list refs whose tips are not reachable from the specified commit",
              requiresSeparator: true,
              args: {
                name: "object",
                isOptional: true,
                generators: gitGenerators.commits,
              },
            },
            {
              name: "--contains",
              description: "Only list refs which contain the specified commit",
              requiresSeparator: true,
              args: {
                name: "object",
                isOptional: true,
                generators: gitGenerators.commits,
              },
            },
            {
              name: "--no-contains",
              description:
                "Only list refs which don't contain the specified commit",
              requiresSeparator: true,
              args: {
                name: "object",
                isOptional: true,
                generators: gitGenerators.commits,
              },
            },
            {
              name: "--exclude",
              description: "Do not list refs which match the given pattern",
              isRepeatable: true,
              requiresSeparator: true,
              args: {
                name: "pattern",
              },
            },
            {
              name: "--start-after",
              description: "Start listing refs after the given marker",
              requiresSeparator: true,
              args: {
                name: "marker",
              },
            },
            {
              name: "--stdin",
              description: "Read the list of patterns from standard input",
            },
            {
              name: "--ignore-case",
              description: "Sorting and filtering refs are case insensitive",
            },
            {
              name: "--omit-empty",
              description:
                "Do not print a newline after formatted refs where the format expands to the empty string",
            },
            {
              name: ["-s", "--shell"],
              description: "Quote placeholders suitably for shells",
            },
            {
              name: ["-p", "--perl"],
              description: "Quote placeholders suitably for Perl",
            },
            {
              name: "--python",
              description: "Quote placeholders suitably for Python",
            },
            {
              name: "--tcl",
              description: "Quote placeholders suitably for Tcl",
            },
            {
              name: "--color",
              description:
                "Respect any colors specified in the --format option",
              requiresSeparator: true,
              args: {
                name: "when",
                isOptional: true,
                suggestions: ["always", "never", "auto"],
              },
            },
          ],
        },
        {
          name: "exists",
          description:
            "Check whether the given reference exists. Returns exit code 0 if it does, 2 if it is missing",
          args: {
            name: "ref",
            generators: gitGenerators.localBranches,
          },
        },
        {
          name: "optimize",
          description:
            "Optimize references to improve repository performance and reduce disk usage (like git pack-refs)",
          options: [
            {
              name: "--all",
              description:
                "Pack all refs, not just tags and already packed refs",
            },
            {
              name: "--no-prune",
              description: "Do not remove loose refs after packing them",
            },
            {
              name: "--auto",
              description:
                "Pack refs as needed depending on the current state of the ref database",
            },
            {
              name: "--include",
              description: "Pack refs based on a glob pattern",
              isRepeatable: true,
              args: {
                name: "pattern",
              },
            },
            {
              name: "--exclude",
              description: "Do not pack refs matching the given glob pattern",
              isRepeatable: true,
              args: {
                name: "pattern",
              },
            },
          ],
        },
        {
          name: "create",
          description:
            "Create the given reference, which must not already exist, pointing at <new-value>",
          args: [
            { name: "ref" },
            { name: "new-value", generators: gitGenerators.revs },
          ],
          options: [
            {
              name: "--message",
              description:
                "Use the given <reason> string for the reflog entry associated with the update",
              args: { name: "reason" },
            },
            {
              name: "--no-deref",
              description:
                "Operate on <ref> itself rather than the reference it points to via a symbolic ref",
            },
            {
              name: "--create-reflog",
              description:
                "Create a reflog for the reference even if one would not ordinarily be created",
            },
          ],
        },
        {
          name: "delete",
          description:
            "Delete the given reference, optionally verifying that it currently contains <old-value>",
          args: [
            { name: "ref", generators: gitGenerators.localBranches },
            { name: "old-value", isOptional: true },
          ],
          options: [
            {
              name: "--message",
              description:
                "Use the given <reason> string for the reflog entry associated with the update",
              args: { name: "reason" },
            },
            {
              name: "--no-deref",
              description:
                "Operate on <ref> itself rather than the reference it points to via a symbolic ref",
            },
          ],
        },
        {
          name: "update",
          description:
            "Update the given reference to point at <new-value>, optionally verifying <old-value>",
          args: [
            { name: "ref", generators: gitGenerators.localBranches },
            { name: "new-value", generators: gitGenerators.revs },
            { name: "old-value", isOptional: true },
          ],
          options: [
            {
              name: "--message",
              description:
                "Use the given <reason> string for the reflog entry associated with the update",
              args: { name: "reason" },
            },
            {
              name: "--no-deref",
              description:
                "Operate on <ref> itself rather than the reference it points to via a symbolic ref",
            },
            {
              name: "--create-reflog",
              description:
                "Create a reflog for the reference even if one would not ordinarily be created",
            },
          ],
        },
        {
          name: "rename",
          description: "Rename the reference <old-ref> to <new-ref>",
          args: [
            { name: "old-ref", generators: gitGenerators.localBranches },
            { name: "new-ref" },
          ],
          options: [
            {
              name: "--message",
              description:
                "Use the given <reason> string for the reflog entry associated with the update",
              args: { name: "reason" },
            },
          ],
        },
      ],
    },
    {
      name: "replay",
      description:
        "EXPERIMENTAL: Replay commits on a new base, works with bare repos too",
      args: {
        name: "revision-range",
        generators: [gitGenerators.commits, gitGenerators.localBranches],
      },
      options: withShared(
        [
          {
            name: "--onto",
            description: "Starting point at which to create the new commits",
            requiresSeparator: true,
            args: {
              name: "newbase",
              generators: [gitGenerators.commits, gitGenerators.localBranches],
            },
          },
          {
            name: "--advance",
            description:
              "Starting point at which to create the new commits; the branch will be advanced to the last replayed commit",
            requiresSeparator: true,
            args: {
              name: "branch",
              generators: gitGenerators.localBranches,
            },
          },
          {
            name: "--revert",
            description:
              "Revert the commits in <revision-range> onto the given branch",
            requiresSeparator: true,
            args: {
              name: "branch",
              generators: gitGenerators.localBranches,
            },
          },
          {
            name: "--contained",
            description:
              "Update all branches that point at commits in <revision-range>. Requires --onto",
            dependsOn: ["--onto"],
          },
          {
            name: "--ref",
            description:
              "Override which reference is updated with the result of the replay. The ref must be fully qualified",
            requiresSeparator: true,
            args: {
              name: "ref",
              generators: gitGenerators.localBranches,
            },
          },
          {
            name: "--ref-action",
            description: "Control how references are updated",
            requiresSeparator: true,
            args: { name: "mode", suggestions: ["update", "print"] },
          },
          {
            name: "--linearize",
            description:
              "In this mode, each replayed commit is stacked on top of the previously replayed one, so all replayed commits are flattened into a single linear history",
          },
        ],
        revListOptions,
        [
          "--children",
          "--date",
          "--graph",
          "--graph-indent",
          "--graph-lane-limit",
          "--left-right",
          "--no-graph-indent",
          "--parents",
          "--relative-date",
          "--show-linear-break",
        ]
      ),
    },
    {
      name: "repo",
      description: "Retrieve information about the repository",
      subcommands: [
        {
          name: "info",
          description:
            "Retrieve metadata-related information about the current repository",
          args: {
            name: "key",
            isOptional: true,
            isVariadic: true,
            suggestions: [
              "layout.bare",
              "layout.shallow",
              "object.format",
              "references.format",
            ],
          },
          options: [
            {
              name: "--format",
              description: "Output format",
              requiresSeparator: true,
              args: {
                name: "format",
                suggestions: ["lines", "nul"],
              },
            },
            {
              name: "-z",
              description: "Synonym for --format=nul",
            },
            {
              name: "--all",
              description: "Print all available keys and their values",
            },
            {
              name: "--keys",
              description: "List all the available keys",
            },
          ],
        },
        {
          name: "structure",
          description:
            "Retrieve statistics about the current repository structure",
          options: [
            {
              name: "--format",
              description: "Output format",
              requiresSeparator: true,
              args: {
                name: "format",
                suggestions: ["table", "lines", "nul"],
              },
            },
            {
              name: "-z",
              description: "Synonym for --format=nul",
            },
            {
              name: "--no-progress",
              description: "Do not show progress",
            },
            { name: "--progress", description: "Show progress" },
          ],
        },
      ],
    },
    {
      name: "shortlog",
      description: "Summarize 'git log' output",
      args: [
        {
          name: "revision-range",
          isOptional: true,
          suggestions: headSuggestions,
          generators: [gitGenerators.commits, gitGenerators.localBranches],
        },
        {
          name: "path",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: withShared(
        [
          {
            name: ["-n", "--numbered"],
            description:
              "Sort output according to the number of commits per author instead of author alphabetic order",
          },
          {
            name: ["-s", "--summary"],
            description:
              "Suppress commit description and provide a commit count summary only",
          },
          {
            name: ["-e", "--email"],
            description: "Show the email address of each author",
          },
          {
            name: ["-c", "--committer"],
            description:
              "Collect and show committer identities instead of authors",
          },
          {
            name: "--group",
            description: "Group commits based on <type>",
            isRepeatable: true,
            requiresSeparator: true,
            args: {
              name: "type",
              suggestions: ["author", "committer", "trailer:"],
            },
          },
          {
            name: "--format",
            description:
              "Instead of the commit subject, use some other information to describe each commit",
            requiresSeparator: true,
            args: {
              name: "format",
            },
          },
          {
            name: "-w",
            description: "Linewrap the output",
            requiresSeparator: true,
            args: {
              name: "width[,indent1[,indent2]]",
              isOptional: true,
            },
          },
          {
            name: "--date",
            description:
              "Show dates formatted according to the given date string",
            args: { name: "format" },
          },
        ],
        revListOptions,
        [
          "--author-date-order",
          "--children",
          "--date",
          "--date-order",
          "--do-walk",
          "--graph",
          "--graph-indent",
          "--graph-lane-limit",
          "--left-right",
          "--no-graph-indent",
          "--no-walk",
          "--parents",
          "--relative-date",
          "--reverse",
          "--show-linear-break",
          "--topo-order",
        ]
      ),
    },
    {
      name: "sparse-checkout",
      description: "Reduce your working tree to a subset of tracked files",
      subcommands: [
        {
          name: "set",
          description:
            "Enable the necessary sparse-checkout config settings and write a set of patterns to the sparse-checkout file",
          args: {
            name: "patterns",
            isOptional: true,
            isVariadic: true,
            template: "folders",
          },
          options: [
            {
              name: "--cone",
              description: "Use cone mode patterns (the default)",
            },
            {
              name: "--no-cone",
              description: "Use non-cone mode patterns",
            },
            {
              name: "--sparse-index",
              description: "Enable the sparse index",
            },
            {
              name: "--no-sparse-index",
              description: "Disable the sparse index",
            },
            {
              name: "--skip-checks",
              description:
                "Skip some sanity checks on the given paths that might give false positives",
            },
            {
              name: "--stdin",
              description: "Read patterns from standard input",
            },
          ],
        },
        {
          name: "add",
          description:
            "Update the sparse-checkout file to include additional directories (in cone mode) or patterns (in non-cone mode)",
          args: {
            name: "patterns",
            isVariadic: true,
            template: "folders",
          },
          options: [
            {
              name: "--skip-checks",
              description:
                "Skip some sanity checks on the given paths that might give false positives",
            },
            {
              name: "--stdin",
              description: "Read patterns from standard input",
            },
          ],
        },
        {
          name: "list",
          description:
            "Describe the directories or patterns in the sparse-checkout file",
        },
        {
          name: "reapply",
          description:
            "Reapply the sparsity pattern rules to paths in the working tree",
          options: [
            {
              name: "--cone",
              description: "Use cone mode patterns",
            },
            {
              name: "--no-cone",
              description: "Use non-cone mode patterns",
            },
            {
              name: "--sparse-index",
              description: "Enable the sparse index",
            },
            {
              name: "--no-sparse-index",
              description: "Disable the sparse index",
            },
          ],
        },
        {
          name: "disable",
          description:
            "Disable the core.sparseCheckout config setting, and restore the working directory to include all files",
        },
        {
          name: "clean",
          description:
            "Opportunistically remove files outside of the sparse-checkout definition (requires cone mode)",
          options: [
            {
              name: ["-f", "--force"],
              description: "Actually delete files",
            },
            {
              name: ["-n", "--dry-run"],
              description:
                "List the directories that would be removed without deleting them",
            },
            {
              name: ["-v", "--verbose"],
              description:
                "List every file within the directories that are considered for removal",
            },
          ],
        },
        {
          name: "check-rules",
          description:
            "Check whether sparsity rules match one or more paths read from standard input",
          options: [
            {
              name: "-z",
              description:
                "Terminate input and output files by a NUL character",
            },
            {
              name: "--cone",
              description:
                "When used with --rules-file, interpret patterns as cone mode patterns",
            },
            {
              name: "--no-cone",
              description:
                "When used with --rules-file, interpret patterns as non-cone mode patterns",
            },
            {
              name: "--rules-file",
              description: "Use patterns in <file> instead of the current ones",
              args: {
                name: "file",
                template: "filepaths",
              },
            },
          ],
        },
        {
          name: "init",
          description:
            "Initialize sparse-checkout (deprecated: use git sparse-checkout set instead)",
          deprecated: true,
          options: [
            {
              name: "--cone",
              description: "Use cone mode patterns",
            },
            {
              name: "--no-sparse-index",
              description: "Disable the sparse index",
            },
            {
              name: "--sparse-index",
              description:
                "Use a sparse index to be more closely aligned with the sparse-checkout definition",
            },
          ],
        },
      ],
    },
    {
      name: "annotate",
      description: "Annotate file lines with commit information",
      args: [
        { name: "rev", isOptional: true, generators: gitGenerators.revs },
        { name: "file", isOptional: true, template: "filepaths" },
      ],
      options: [
        { name: "-b", description: "Show blank SHA-1 for boundary commits" },
        {
          name: "--root",
          description: "Do not treat root commits as boundaries",
        },
        {
          name: "--show-stats",
          description:
            "Include additional statistics at the end of blame output",
        },
        {
          name: "-L",
          description:
            "Annotate only the line range given by <start>,<end>, or by the function name regex <funcname>",
          args: { name: "start" },
        },
        { name: "-l", description: "Show long rev (Default: off)" },
        { name: "-t", description: "Show raw timestamp (Default: off)" },
        {
          name: "-S",
          description:
            "Use revisions from <revs-file> instead of calling git-rev-list(1)",
          args: { name: "revs-file" },
        },
        {
          name: "--reverse",
          description: "Walk history forward instead of backward",
          args: { name: "start" },
        },
        {
          name: "--first-parent",
          description:
            "Follow only the first parent commit upon seeing a merge commit",
        },
        {
          name: ["-p", "--porcelain"],
          description: "Show in a format designed for machine consumption",
        },
        {
          name: "--line-porcelain",
          description:
            "Show the porcelain format, but output commit information for each line, not just the first time a commit is referenced",
        },
        {
          name: "--incremental",
          description:
            "Show the result incrementally in a format designed for machine consumption",
        },
        {
          name: "--encoding",
          description:
            "Specify the encoding used to output author names and commit summaries",
          args: { name: "encoding" },
        },
        {
          name: "--contents",
          description:
            "Annotate using the contents from <file>, starting from <rev> if it is specified, and HEAD otherwise",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--date",
          description: "Specify the format used to output dates",
          args: { name: "format" },
        },
        {
          name: "--progress",
          description:
            "Enable progress reporting on the standard error stream even if not attached to a terminal",
        },
        { name: "--no-progress", description: "Negate --progress" },
        {
          name: "-M",
          description: "Detect moved or copied lines within a file",
          args: { name: "num", isOptional: true },
        },
        {
          name: "-C",
          description:
            "In addition to -M, detect lines moved or copied from other files that were modified in the same commit",
          args: { name: "num", isOptional: true },
        },
        {
          name: "--ignore-rev",
          description:
            "Ignore changes made by the revision when assigning blame, as if the change never happened",
          args: { name: "rev", generators: gitGenerators.revs },
        },
        {
          name: "--ignore-revs-file",
          description:
            "Ignore revisions listed in <file>, which must be in the same format as an fsck.skipList",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--color-lines",
          description:
            "Color line annotations in the default format differently if they come from the same commit as the preceding line",
        },
        {
          name: "--color-by-age",
          description:
            "Color line annotations depending on the age of the line in the default format",
        },
      ],
    },
    {
      name: "archimport",
      description: "Import a GNU Arch repository into Git",
      options: [
        { name: "-v", description: "Verbose output" },
        { name: "-T", description: "Many tags" },
        { name: "-f", description: "Use the fast patchset import strategy" },
        {
          name: "-o",
          description:
            "Use this for compatibility with old-style branch names used by earlier versions of 'git archimport'",
        },
        {
          name: "-D",
          description:
            "Follow merge ancestry and attempt to import trees that have been merged from",
          args: { name: "depth" },
        },
        {
          name: "-a",
          description:
            "Attempt to auto-register archives at http://mirrors.sourcecontrol.net This is particularly useful with the -D option",
        },
        {
          name: "-t",
          description: "Override the default tempdir",
          args: { name: "tmpdir" },
        },
      ],
    },
    {
      name: "bugreport",
      description: "Collect information for user to file a bug report",
      options: [
        {
          name: ["-o", "--output-directory"],
          description:
            "Place the resulting bug report file in <path> instead of the current directory",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-s", "--suffix"],
          description:
            "Specify an alternate suffix for the bugreport name, to create a file named 'git-bugreport-<formatted-suffix>'",
          args: { name: "format" },
        },
        { name: "--no-suffix", description: "Negate --suffix" },
        {
          name: "--diagnose",
          description:
            "Create a zip archive of supplemental information about the user's machine, Git client, and repository state",
          requiresSeparator: true,
          args: { name: "mode", isOptional: true },
        },
        { name: "--no-diagnose", description: "Negate --diagnose" },
      ],
    },
    {
      name: "cat-file",
      description: "Provide contents or details of repository objects",
      args: [
        {
          name: "type|object",
          isOptional: true,
          suggestions: ["blob", "tree", "commit", "tag"],
          generators: gitGenerators.revs,
        },
        { name: "object", isOptional: true, generators: gitGenerators.revs },
      ],
      options: [
        {
          name: "-t",
          description:
            "Instead of the content, show the object type identified by <object>",
        },
        {
          name: "-s",
          description:
            "Instead of the content, show the object size identified by <object>",
        },
        {
          name: "-e",
          description:
            "Exit with zero status if <object> exists and is a valid object",
        },
        {
          name: "-p",
          description:
            "Pretty-print the contents of <object> based on its type",
        },
        {
          name: ["--mailmap", "--use-mailmap"],
          description:
            "Use mailmap file to map author, committer and tagger names and email addresses to canonical real names and email addresses",
        },
        { name: "--no-mailmap", description: "Negate --mailmap" },
        { name: "--no-use-mailmap", description: "Negate --use-mailmap" },
        {
          name: "--textconv",
          description: "Show the content as transformed by a textconv filter",
        },
        {
          name: "--filters",
          description:
            "Show the content as converted by the filters configured in the current working tree for the given <path> (i.e. smudge filters, end-of-line conversion, etc)",
        },
        {
          name: "--filter",
          description: "Omit objects from the list of printed objects",
          args: { name: "filter-spec" },
        },
        { name: "--no-filter", description: "Negate --filter" },
        {
          name: "--path",
          description:
            "For use with --textconv or --filters, to allow specifying an object name and a path separately, e.g. when it is difficult to figure out the revision from which the blob came",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--batch",
          description:
            "Print object information and contents for each object provided on stdin",
          requiresSeparator: true,
          args: { name: "format", isOptional: true },
        },
        {
          name: "--batch-check",
          description:
            "Print object information for each object provided on stdin",
          requiresSeparator: true,
          args: { name: "format", isOptional: true },
        },
        {
          name: "--batch-command",
          description:
            "Enter a command mode that reads commands and arguments from stdin",
          requiresSeparator: true,
          args: { name: "format", isOptional: true },
        },
        {
          name: "--batch-all-objects",
          description:
            "Instead of reading a list of objects on stdin, perform the requested batch operation on all objects in the repository and any alternate object stores (not just reachable objects)",
        },
        { name: "--buffer", description: "Buffer --batch output" },
        {
          name: "--unordered",
          description:
            "When --batch-all-objects is in use, visit objects in an order which may be more efficient for accessing the object contents than hash order",
        },
        {
          name: "--follow-symlinks",
          description:
            "With --batch or --batch-check, follow symlinks inside the repository when requesting objects with extended SHA-1 expressions of the form tree-ish:path-in-tree",
        },
        {
          name: "-Z",
          description:
            "Only meaningful with --batch, --batch-check, or --batch-command; input and output is NUL-delimited instead of newline-delimited",
        },
        {
          name: "-z",
          description:
            "Only meaningful with --batch, --batch-check, or --batch-command; input is NUL-delimited instead of newline-delimited",
        },
      ],
    },
    {
      name: "check-attr",
      description: "Display gitattributes information",
      args: { name: "pathname", isOptional: true, isVariadic: true },
      options: [
        {
          name: ["-a", "--all"],
          description:
            "List all attributes that are associated with the specified paths",
        },
        {
          name: "--cached",
          description:
            "Consider .gitattributes in the index only, ignoring the working tree",
        },
        {
          name: "--stdin",
          description:
            "Read pathnames from the standard input, one per line, instead of from the command line",
        },
        {
          name: "-z",
          description: "Terminate input and output records by a NUL character",
        },
        {
          name: "--source",
          description: "Check attributes against the specified tree-ish",
          args: { name: "tree-ish", generators: gitGenerators.treeish },
        },
      ],
    },
    {
      name: "check-ignore",
      description: "Debug gitignore / exclude files",
      args: { name: "pathname", isOptional: true, isVariadic: true },
      options: [
        {
          name: ["-q", "--quiet"],
          description: "Don't output anything, just set exit status",
        },
        {
          name: ["-v", "--verbose"],
          description:
            "Instead of printing the paths that are excluded, for each path that matches an exclude pattern, print the exclude pattern together with the path",
        },
        {
          name: "--stdin",
          description:
            "Read pathnames from the standard input, one per line, instead of from the command-line",
        },
        {
          name: "-z",
          description: "Terminate input and output records by a NUL character",
        },
        {
          name: ["-n", "--non-matching"],
          description: "Show given paths which don't match any pattern",
        },
        {
          name: "--no-index",
          description: "Don't look in the index when undertaking the checks",
        },
      ],
    },
    {
      name: "check-mailmap",
      description: "Show canonical names and email addresses of contacts",
      args: { name: "contact", isVariadic: true },
      options: [
        {
          name: "--stdin",
          description:
            "Read contacts, one per line, from the standard input after exhausting contacts provided on the command-line",
        },
        {
          name: "--mailmap-file",
          description:
            "In addition to any configured mailmap files, read the specified mailmap file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--mailmap-blob",
          description:
            "Like --mailmap-file, but consider the value as a reference to a blob in the repository",
          args: { name: "blob" },
        },
      ],
    },
    {
      name: "check-ref-format",
      description: "Ensures that a reference name is well formed",
      args: { name: "refname", isOptional: true },
      options: [
        {
          name: "--allow-onelevel",
          description:
            "Controls whether one-level refnames are accepted (i.e., refnames that do not contain multiple /-separated components)",
        },
        { name: "--no-allow-onelevel", description: "Negate --allow-onelevel" },
        {
          name: "--refspec-pattern",
          description:
            "Interpret <refname> as a reference name pattern for a refspec (as used with remote repositories)",
        },
        {
          name: "--normalize",
          description:
            "Normalize 'refname' by removing any leading slash (/) characters and collapsing runs of adjacent slashes between name components into a single slash",
        },
      ],
    },
    {
      name: "checkout-index",
      description: "Copy files from the index to the working tree",
      args: {
        name: "file",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: ["-u", "--index"],
          description:
            "Update stat information for the checked out entries in the index file",
        },
        {
          name: ["-q", "--quiet"],
          description: "Be quiet if files exist or are not in the index",
        },
        {
          name: ["-f", "--force"],
          description: "Forces overwrite of existing files",
        },
        {
          name: ["-a", "--all"],
          description:
            "Checks out all files in the index except for those with the skip-worktree bit set (see --ignore-skip-worktree-bits)",
        },
        {
          name: ["-n", "--no-create"],
          description:
            "Don't checkout new files, only refresh files already checked out",
        },
        {
          name: "--prefix",
          description:
            "When creating files, prepend <string> (usually a directory including a trailing /)",
          args: { name: "string" },
        },
        {
          name: "--stage",
          description:
            "Instead of checking out unmerged entries, copy out the files from the named stage",
          args: { name: "number" },
        },
        {
          name: "--temp",
          description:
            "Instead of copying the files to the working directory, write the content to temporary files",
        },
        {
          name: "--ignore-skip-worktree-bits",
          description:
            "Check out all files, including those with the skip-worktree bit set",
        },
        {
          name: "--stdin",
          description:
            "Instead of taking a list of paths from the command line, read the list of paths from the standard input",
        },
        {
          name: "-z",
          description:
            "Only meaningful with --stdin; paths are separated with NUL character instead of LF",
        },
      ],
    },
    {
      name: "cherry",
      description: "Find commits yet to be applied to upstream",
      options: [
        {
          name: "-v",
          description: "Show the commit subjects next to the SHA1s",
        },
      ],
      args: [
        { name: "upstream", isOptional: true, generators: gitGenerators.revs },
        { name: "head", isOptional: true, generators: gitGenerators.revs },
        { name: "limit", isOptional: true, generators: gitGenerators.revs },
      ],
    },
    { name: "citool", description: "Graphical alternative to git-commit" },
    {
      name: "column",
      description: "Display data in columns",
      options: [
        {
          name: "--command",
          description:
            "Look up layout mode using configuration variable column.<name> and column.ui",
          args: { name: "name" },
        },
        {
          name: "--mode",
          description: "Specify layout mode",
          args: { name: "mode" },
        },
        {
          name: "--raw-mode",
          description: "Same as --mode but take mode encoded as a number",
          args: { name: "n" },
        },
        {
          name: "--width",
          description: "Specify the terminal width",
          args: { name: "width" },
        },
        {
          name: "--indent",
          description: "String to be printed at the beginning of each line",
          args: { name: "string" },
        },
        {
          name: "--nl",
          description:
            "String to be printed at the end of each line, including newline character",
          args: { name: "string" },
        },
        {
          name: "--padding",
          description: "The number of spaces between columns",
          args: { name: "N" },
        },
      ],
    },
    {
      name: "commit-graph",
      description: "Write and verify Git commit-graph files",
      subcommands: [
        {
          name: "verify",
          description:
            "Read the commit-graph file and verify its contents against the object database",
          options: [
            {
              name: "--shallow",
              description:
                "If the commit-graph is split, only verify the tip file",
            },
            {
              name: "--progress",
              description: "Turn progress on/off explicitly",
            },
          ],
        },
        {
          name: "write",
          description:
            "Write a commit-graph file based on the commits found in packfiles",
          options: [
            { name: "--reachable", description: "Start walk at all refs" },
            {
              name: "--stdin-packs",
              description: "Scan pack-indexes listed by stdin for commits",
            },
            {
              name: "--stdin-commits",
              description: "Start walk at commits listed by stdin",
            },
            {
              name: "--append",
              description:
                "Include all commits already in the commit-graph file",
            },
            {
              name: "--changed-paths",
              description: "Enable computation for changed paths",
            },
            {
              name: "--split",
              description: "Allow writing an incremental commit-graph file",
              args: {
                name: "strategy",
                isOptional: true,
                suggestions: ["no-merge", "replace"],
              },
              requiresSeparator: true,
            },
            {
              name: "--max-commits",
              description:
                "Maximum number of commits in a non-base split commit-graph",
              args: { name: "n" },
            },
            {
              name: "--size-multiple",
              description:
                "Maximum ratio between two levels of a split commit-graph",
              args: { name: "n" },
            },
            {
              name: "--expire-time",
              description: "Only expire files older than a given date-time",
              args: { name: "expiry-date" },
            },
            {
              name: "--max-new-filters",
              description:
                "Maximum number of changed-path Bloom filters to compute",
              requiresSeparator: true,
              args: { name: "n" },
            },
            {
              name: "--progress",
              description: "Turn progress on/off explicitly",
            },
          ],
        },
      ],
      options: [
        {
          name: "--object-dir",
          description:
            "Use given directory for the location of packfiles and commit-graph file",
          args: { name: "dir", template: "folders" },
        },
      ],
    },
    {
      name: "commit-tree",
      description: "Create a new commit object",
      args: { name: "tree", generators: gitGenerators.treeish },
      options: [
        {
          name: "-p",
          description: "Each -p indicates the id of a parent commit object",
          args: { name: "parent" },
        },
        {
          name: "-m",
          description: "A paragraph in the commit log message",
          args: { name: "message" },
        },
        {
          name: "-F",
          description: "Read the commit log message from the given file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: ["-S", "--gpg-sign"],
          description: "GPG-sign commits",
          requiresSeparator: true,
          args: { name: "keyid", isOptional: true },
        },
        { name: "--no-gpg-sign", description: "Negate --gpg-sign" },
      ],
    },
    {
      name: "count-objects",
      description:
        "Count unpacked number of objects and their disk consumption",
      options: [
        {
          name: ["-v", "--verbose"],
          description: "Provide more detailed reports",
        },
        {
          name: ["-H", "--human-readable"],
          description: "Print sizes in human readable format",
        },
      ],
    },
    {
      name: "credential",
      description: "Retrieve and store user credentials",
      args: {
        name: "operation",
        suggestions: ["fill", "approve", "reject", "capability"],
      },
    },
    {
      name: "credential-cache",
      description: "Helper to temporarily store passwords in memory",
      options: [
        {
          name: "--timeout",
          description: "Number of seconds to cache credentials (default: 900)",
          args: { name: "seconds" },
        },
        {
          name: "--socket",
          description:
            "Use <path> to contact a running cache daemon (or start a new cache daemon if one is not started)",
          args: { name: "path", template: "filepaths" },
        },
      ],
      args: { name: "action", suggestions: ["get", "store", "erase", "exit"] },
    },
    {
      name: "credential-store",
      description: "Helper to store credentials on disk",
      options: [
        {
          name: "--file",
          description: "Use <path> to lookup and store credentials",
          args: { name: "path", template: "filepaths" },
        },
      ],
      args: { name: "action", suggestions: ["get", "store", "erase"] },
    },
    {
      name: "cvsexportcommit",
      description: "Export a single commit to a CVS checkout",
      args: [
        { name: "parent-commit", isOptional: true },
        { name: "commit-id", isOptional: true },
      ],
      options: [
        {
          name: "-c",
          description: "Commit automatically if the patch applied cleanly",
        },
        {
          name: "-p",
          description: "Be pedantic (paranoid) when applying patches",
        },
        { name: "-a", description: "Add authorship information" },
        { name: "-d", description: "Set an alternative CVSROOT to use" },
        {
          name: "-f",
          description: "Force the merge even if the files are not up to date",
        },
        {
          name: "-P",
          description:
            "Force the parent commit, even if it is not a direct parent",
        },
        {
          name: "-m",
          description: "Prepend the commit message with the provided prefix",
        },
        {
          name: "-u",
          description:
            "Update affected files from CVS repository before attempting export",
        },
        {
          name: "-k",
          description:
            "Reverse CVS keyword expansion (e.g. $Revision: 1.2.3.4$ becomes $Revision$) in working CVS checkout before applying patch",
        },
        {
          name: "-w",
          description:
            "Specify the location of the CVS checkout to use for the export",
        },
        {
          name: "-W",
          description:
            "Tell cvsexportcommit that the current working directory is not only a Git checkout, but also the CVS checkout",
        },
        { name: "-v", description: "Verbose" },
      ],
    },
    {
      name: "cvsimport",
      description: "Salvage your data out of another SCM people love to hate",
      args: { name: "CVS-module", isOptional: true },
      options: [
        {
          name: "-v",
          description: "Verbosity: let 'cvsimport' report what it is doing",
        },
        {
          name: "-d",
          description: "The root of the CVS archive",
          args: { name: "CVSROOT" },
        },
        {
          name: "-C",
          description: "The Git repository to import to",
          args: { name: "target-dir" },
        },
        {
          name: "-r",
          description: "The Git remote to import this CVS repository into",
          args: { name: "remote", generators: gitGenerators.remotes },
        },
        {
          name: "-o",
          description:
            "When no remote is specified (via -r) the HEAD branch from CVS is imported to the 'origin' branch within the Git repository, as HEAD already has a special meaning for Git",
          args: { name: "branch-for-HEAD" },
        },
        {
          name: "-i",
          description: "Import-only: don't perform a checkout after importing",
        },
        {
          name: "-k",
          description:
            "Kill keywords: will extract files with '-kk' from the CVS archive to avoid noisy changesets",
        },
        {
          name: "-u",
          description: "Convert underscores in tag and branch names to dots",
        },
        {
          name: "-s",
          description:
            'Substitute the character "/" in branch names with <subst>',
          args: { name: "subst" },
        },
        {
          name: "-p",
          description: "Additional options for cvsps",
          args: { name: "options-for-cvsps" },
        },
        {
          name: "-z",
          description: "Pass the timestamp fuzz factor to cvsps, in seconds",
          args: { name: "fuzz" },
        },
        {
          name: "-P",
          description:
            "Instead of calling cvsps, read the provided cvsps output file",
          args: { name: "cvsps-output-file" },
        },
        {
          name: "-m",
          description: "Attempt to detect merges based on the commit message",
        },
        {
          name: "-M",
          description:
            "Attempt to detect merges based on the commit message with a custom regex",
          args: { name: "regex" },
        },
        {
          name: "-S",
          description: "Skip paths matching the regex",
          args: { name: "regex" },
        },
        {
          name: "-a",
          description: "Import all commits, including recent ones",
        },
        {
          name: "-L",
          description: "Limit the number of commits imported",
          args: { name: "limit" },
        },
        {
          name: "-A",
          description:
            "CVS by default uses the Unix username when writing its commit logs",
          args: { name: "author-conv-file" },
        },
        {
          name: "-R",
          description:
            "Generate a $GIT_DIR/cvs-revisions file containing a mapping from CVS revision numbers to newly-created Git commit IDs",
        },
      ],
    },
    {
      name: "cvsserver",
      description: "A CVS server emulator for Git",
      args: { name: "HEAD_name", isOptional: true },
      options: [
        {
          name: "--base-path",
          description: "Prepend 'path' to requested CVSROOT",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--strict-paths",
          description: "Don't allow recursing into subdirectories",
        },
        {
          name: "--export-all",
          description: "Don't check for gitcvs.enabled in config",
        },
        {
          name: ["-V", "--version"],
          description: "Print version information and exit",
        },
        {
          name: ["-H", "--help"],
          description: "Print usage information and exit",
        },
      ],
    },
    {
      name: "diagnose",
      description: "Generate a zip archive of diagnostic information",
      options: [
        {
          name: ["-o", "--output-directory"],
          description:
            "Place the resulting diagnostics archive in <path> instead of the current directory",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-s", "--suffix"],
          description:
            "Specify an alternate suffix for the diagnostics archive name, to create a file named 'git-diagnostics-<formatted-suffix>'",
          args: { name: "format" },
        },
        {
          name: "--mode",
          description:
            "Specify the type of diagnostics that should be collected",
          args: { suggestions: ["stats", "all"] },
        },
      ],
    },
    {
      name: "diff-files",
      description: "Compares files in the working tree and the index",
      args: {
        name: "path",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: withShared(
        [
          {
            name: ["-1", "--base"],
            description:
              'Diff against the "base" version, "our branch", or "their branch" respectively',
          },
          {
            name: ["-2", "--ours"],
            description:
              'Diff against the "base" version, "our branch", or "their branch" respectively',
          },
          {
            name: ["-3", "--theirs"],
            description:
              'Diff against the "base" version, "our branch", or "their branch" respectively',
          },
          {
            name: "-0",
            description:
              'Diff against the "base" version, "our branch", or "their branch" respectively',
          },
          {
            name: ["-c", "--cc"],
            description:
              "This compares stage 2 (our branch), stage 3 (their branch), and the working tree file and outputs a combined diff, similar to the way 'diff-tree' shows a merge commit with these flags",
          },
          {
            name: "-q",
            description: "Remain silent even for nonexistent files",
          },
        ],
        diffOptions
      ),
    },
    {
      name: "diff-index",
      description: "Compare a tree to the working tree or index",
      args: [
        { name: "tree-ish", generators: gitGenerators.treeish },
        {
          name: "path",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: withShared(
        [
          {
            name: "--cached",
            description: "Do not consider the on-disk file at all",
          },
          {
            name: "--merge-base",
            description:
              "Instead of comparing <tree-ish> directly, use the merge base between <tree-ish> and HEAD instead",
          },
          {
            name: "-m",
            description:
              "By default, files recorded in the index but not checked out are reported as deleted",
          },
        ],
        diffOptions
      ),
    },
    {
      name: "diff-pairs",
      description: "Compare the content and mode of provided blob pairs",
      options: withShared([], diffOptions),
    },
    {
      name: "diff-tree",
      description:
        "Compares the content and mode of blobs found via two tree objects",
      args: [
        { name: "tree-ish", generators: gitGenerators.treeish },
        {
          name: "tree-ish",
          isOptional: true,
          generators: gitGenerators.treeish,
        },
        {
          name: "path",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: withShared(
        [
          { name: "-r", description: "Recurse into sub-trees" },
          {
            name: "-t",
            description: "Show tree entry itself as well as subtrees",
          },
          {
            name: "--root",
            description:
              "When --root is specified the initial commit will be shown as a big creation event",
          },
          {
            name: "--merge-base",
            description:
              'Instead of comparing the <tree-ish>s directly, use the merge base between the two <tree-ish>s as the "before" side',
          },
          {
            name: "--stdin",
            description:
              "When --stdin is specified, the command does not take <tree-ish> arguments from the command line",
          },
          {
            name: "-m",
            description:
              "By default, 'git diff-tree --stdin' does not show differences for merge commits",
          },
          { name: "-s", description: "Suppress diff output" },
          {
            name: "-v",
            description:
              "This flag causes 'git diff-tree --stdin' to also show the commit message before the differences",
          },
          {
            name: "--no-commit-id",
            description:
              "'git diff-tree' outputs a line with the commit ID when applicable",
          },
          {
            name: "-c",
            description:
              "This flag changes the way a merge commit is displayed (which means it is useful only when the command is given one <tree-ish>, or --stdin)",
          },
          {
            name: "--cc",
            description:
              "This flag changes the way a merge commit patch is displayed, in a similar way to the -c option",
          },
          {
            name: "--combined-all-paths",
            description:
              "This flag causes combined diffs (used for merge commits) to list the name of the file from all parents",
          },
          {
            name: "--always",
            description:
              "Show the commit itself and the commit log message even if the diff itself is empty",
          },
        ],
        [...prettyOptions, ...diffOptions]
      ),
    },
    {
      name: "difftool",
      description: "Show changes using common diff tools",
      args: {
        name: "path",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: ["-d", "--dir-diff"],
          description:
            "Copy the modified files to a temporary location and perform a directory diff on them",
        },
        {
          name: ["-y", "--no-prompt"],
          description: "Do not prompt before launching a diff tool",
        },
        {
          name: "--prompt",
          description: "Prompt before each invocation of the diff tool",
        },
        {
          name: "--rotate-to",
          description:
            "Start showing the diff for <file>, the paths before it will move to the end and output",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--skip-to",
          description:
            "Start showing the diff for <file>, skipping all the paths before it",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: ["-t", "--tool"],
          description: "Use the diff tool specified by <tool>",
          args: { name: "tool" },
        },
        {
          name: "--tool-help",
          description:
            "Print a list of diff tools that may be used with --tool",
        },
        {
          name: "--symlinks",
          description:
            "Git difftool's default behavior is to create symlinks to the working tree when run in --dir-diff mode and the right-hand side of the comparison yields the same content as the file in the working tree",
        },
        { name: "--no-symlinks", description: "Negate --symlinks" },
        {
          name: ["-x", "--extcmd"],
          description: "Specify a custom command for viewing diffs",
          args: { name: "command" },
        },
        {
          name: ["-g", "--gui"],
          description:
            "When git-difftool is invoked with the -g or --gui option the default diff tool will be read from the configured diff.guitool variable instead of diff.tool",
        },
        { name: "--no-gui", description: "Negate --gui" },
        {
          name: "--trust-exit-code",
          description:
            "Errors reported by the diff tool are ignored by default",
        },
        {
          name: "--no-trust-exit-code",
          description: "Negate --trust-exit-code",
        },
        { name: "--no-index", description: "Passed to `diff`" },
      ],
    },
    {
      name: "fast-export",
      description: "Git data exporter",
      args: { name: "revision-range", isOptional: true },
      options: [
        {
          name: "--progress",
          description:
            "Insert 'progress' statements every <n> objects, to be shown by 'git fast-import' during import",
          args: { name: "n" },
        },
        {
          name: "--signed-tags",
          description: "Specify how to handle signed tags",
          args: {
            suggestions: [
              "verbatim",
              "warn-verbatim",
              "warn-strip",
              "strip",
              "abort",
            ],
          },
        },
        {
          name: "--signed-commits",
          description: "Specify how to handle signed commits",
          args: {
            suggestions: [
              "verbatim",
              "warn-verbatim",
              "warn-strip",
              "strip",
              "abort",
            ],
          },
        },
        {
          name: "--tag-of-filtered-object",
          description:
            "Specify how to handle tags whose tagged object is filtered out",
          args: { suggestions: ["abort", "drop", "rewrite"] },
        },
        {
          name: ["-M", "-C"],
          description:
            "Perform move and/or copy detection, as described in the git-diff(1) manual page, and use it to generate rename and copy commands in the output dump",
        },
        {
          name: "--export-marks",
          description: "Dumps the internal marks table to <file> when complete",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--import-marks",
          description:
            "Before processing any input, load the marks specified in <file>",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--mark-tags",
          description:
            "In addition to labelling blobs and commits with mark ids, also label tags",
        },
        {
          name: "--fake-missing-tagger",
          description: "Some old repositories have tags without a tagger",
        },
        {
          name: "--use-done-feature",
          description:
            "Start the stream with a 'feature done' stanza, and terminate it with a 'done' command",
        },
        {
          name: "--no-data",
          description:
            "Skip output of blob objects and instead refer to blobs via their original SHA-1 hash",
        },
        {
          name: "--full-tree",
          description: "Output full tree for each commit",
        },
        {
          name: "--anonymize",
          description:
            "Anonymize the contents of the repository while still retaining the shape of the history and stored tree",
        },
        {
          name: "--anonymize-map",
          description: "Convert token <from> to <to> in the anonymized output",
          args: { name: "from" },
        },
        {
          name: "--reference-excluded-parents",
          description:
            "Reference parents which are not in fast-export stream by object id",
        },
        {
          name: "--show-original-ids",
          description:
            "Add an extra directive to the output for commits and blobs, original-oid <SHA1SUM>",
        },
        {
          name: "--reencode",
          description:
            "Specify how to handle encoding header in commit objects",
          args: { suggestions: ["yes", "no", "abort"] },
        },
        {
          name: "--refspec",
          description: "Apply the specified refspec to each ref exported",
          args: { name: "refspec" },
          isRepeatable: true,
        },
        {
          name: "--import-marks-if-exists",
          description: "Import marks from this file if it exists",
          args: { name: "file", template: "filepaths" },
        },
      ],
    },
    {
      name: "fast-import",
      description: "Backend for fast Git data importers",
      options: [
        {
          name: "--force",
          description:
            "Force updating modified existing branches, even if doing so would cause commits to be lost (as the new commit does not contain the old commit)",
        },
        {
          name: "--quiet",
          description:
            "Disable the output shown by --stats, making fast-import usually be silent when it is successful",
        },
        {
          name: "--stats",
          description:
            "Display some basic statistics about the objects fast-import has created, the packfiles they were stored into, and the memory used by fast-import during this run",
        },
        {
          name: "--allow-unsafe-features",
          description:
            "Many command-line options can be provided as part of the fast-import stream itself by using the feature or option commands",
        },
        {
          name: "--signed-tags",
          description: "Specify how to handle signed tags",
          args: { name: "mode" },
        },
        {
          name: "--signed-commits",
          description: "Specify how to handle signed commits",
          args: { name: "mode" },
        },
        {
          name: "--cat-blob-fd",
          description:
            "Write responses to get-mark, cat-blob, and ls queries to the file descriptor <fd> instead of stdout",
          args: { name: "fd" },
        },
        {
          name: "--date-format",
          description:
            "Specify the type of dates the frontend will supply to fast-import within author, committer and tagger commands",
          args: { name: "fmt" },
        },
        {
          name: "--done",
          description:
            "Terminate with error if there is no done command at the end of the stream",
        },
        {
          name: "--export-marks",
          description: "Dumps the internal marks table to <file> when complete",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--import-marks",
          description:
            "Before processing any input, load the marks specified in <file>",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--import-marks-if-exists",
          description:
            "Like --import-marks but instead of erroring out, silently skips the file if it does not exist",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--relative-marks",
          description:
            "After specifying --relative-marks the paths specified with --import-marks= and --export-marks= are relative to an internal directory in the current repository",
        },
        { name: "--no-relative-marks", description: "Negate --relative-marks" },
        {
          name: "--rewrite-submodules-from",
          description:
            "Rewrite the object IDs for the submodule specified by <name> from the values used in the from <file> to those used in the to <file>",
          args: { name: "name" },
        },
        {
          name: "--rewrite-submodules-to",
          description:
            "Rewrite the object IDs for the submodule specified by <name> from the values used in the from <file> to those used in the to <file>",
          args: { name: "name" },
        },
        {
          name: "--active-branches",
          description: "Maximum number of branches to maintain active at once",
          args: { name: "n" },
        },
        {
          name: "--big-file-threshold",
          description:
            "Maximum size of a blob that fast-import will attempt to create a delta for, expressed in bytes",
          args: { name: "n" },
        },
        {
          name: "--depth",
          description: "Maximum delta depth, for blob and tree deltification",
          args: { name: "n" },
        },
        {
          name: "--export-pack-edges",
          description:
            "After creating a packfile, print a line of data to <file> listing the filename of the packfile and the last commit on each branch that was written to that packfile",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--max-pack-size",
          description: "Maximum size of each output packfile",
          args: { name: "n" },
        },
      ],
    },
    {
      name: "fetch-pack",
      description: "Receive missing objects from another repository",
      args: [
        { name: "repository" },
        { name: "refs", isOptional: true, isVariadic: true },
      ],
      options: [
        { name: "--all", description: "Fetch all remote refs" },
        {
          name: "--stdin",
          description: "Take the list of refs from stdin, one per line",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Pass -q flag to 'git unpack-objects'; this makes the cloning process less verbose",
        },
        {
          name: ["-k", "--keep"],
          description:
            "Do not invoke 'git unpack-objects' on received data, but create a single packfile out of it instead, and store it in the object database",
        },
        {
          name: "--thin",
          description:
            'Fetch a "thin" pack, which records objects in deltified form based on objects not included in the pack to reduce network traffic',
        },
        {
          name: "--include-tag",
          description:
            "If the remote side supports it, annotated tags objects will be downloaded on the same connection as the other objects if the object the tag references is downloaded",
        },
        {
          name: "--upload-pack",
          description:
            "Use this to specify the path to 'git-upload-pack' on the remote side, if it is not found on your $PATH",
          args: { name: "git-upload-pack" },
        },
        {
          name: "--exec",
          description: "Same as --upload-pack=<git-upload-pack>",
          args: { name: "git-upload-pack" },
        },
        {
          name: "--depth",
          description:
            "Limit fetching to ancestor-chains not longer than n. 'git-upload-pack' treats the special depth 2147483647 as infinite even if there is an ancestor-chain that long",
          args: { name: "n" },
        },
        {
          name: "--shallow-since",
          description:
            "Deepen or shorten the history of a shallow repository to include all reachable commits after <date>",
          args: { name: "date" },
        },
        {
          name: "--shallow-exclude",
          description:
            "Deepen or shorten the history of a shallow repository to exclude commits reachable from a specified remote branch or tag",
          args: { name: "ref" },
        },
        {
          name: "--deepen-relative",
          description:
            "Argument --depth specifies the number of commits from the current shallow boundary instead of from the tip of each remote branch history",
        },
        {
          name: "--refetch",
          description:
            "Skips negotiating commits with the server in order to fetch all matching objects",
        },
        { name: "--no-progress", description: "Do not show the progress" },
        {
          name: "--check-self-contained-and-connected",
          description:
            'Output "connectivity-ok" if the received pack is self-contained and connected',
        },
        { name: "-v", description: "Run verbosely" },
      ],
    },
    {
      name: "filter-branch",
      description: "Rewrite branches",
      options: [
        {
          name: "--setup",
          description:
            "This is not a real filter executed for each commit but a one time setup just before the loop",
          args: { name: "command" },
        },
        {
          name: "--subdirectory-filter",
          description:
            "Only look at the history which touches the given subdirectory",
          args: { name: "directory", template: "folders" },
        },
        {
          name: "--env-filter",
          description:
            "This filter may be used if you only need to modify the environment in which the commit will be performed",
          args: { name: "command" },
        },
        {
          name: "--tree-filter",
          description:
            "This is the filter for rewriting the tree and its contents",
          args: { name: "command" },
        },
        {
          name: "--index-filter",
          description: "This is the filter for rewriting the index",
          args: { name: "command" },
        },
        {
          name: "--parent-filter",
          description:
            "This is the filter for rewriting the commit's parent list",
          args: { name: "command" },
        },
        {
          name: "--msg-filter",
          description: "This is the filter for rewriting the commit messages",
          args: { name: "command" },
        },
        {
          name: "--commit-filter",
          description: "This is the filter for performing the commit",
          args: { name: "command" },
        },
        {
          name: "--tag-name-filter",
          description: "This is the filter for rewriting tag names",
          args: { name: "command" },
        },
        {
          name: "--prune-empty",
          description:
            "Some filters will generate empty commits that leave the tree untouched",
        },
        {
          name: "--original",
          description:
            "Use this option to set the namespace where the original commits will be stored",
          args: { name: "namespace" },
        },
        {
          name: "-d",
          description:
            "Use this option to set the path to the temporary directory used for rewriting",
          args: { name: "directory", template: "folders" },
        },
        {
          name: ["-f", "--force"],
          description:
            "'git filter-branch' refuses to start with an existing temporary directory or when there are already refs starting with 'refs/original/', unless forced",
        },
        {
          name: "--state-branch",
          description:
            "This option will cause the mapping from old to new objects to be loaded from named branch upon startup and saved as a new commit to that branch upon exit, enabling incremental of large trees",
          args: { name: "branch", generators: gitGenerators.localBranches },
        },
      ],
    },
    {
      name: "fmt-merge-msg",
      description: "Produce a merge commit message",
      options: [
        {
          name: "--log",
          description:
            "In addition to branch names, populate the log message with one-line descriptions from the actual commits that are being merged",
          requiresSeparator: true,
          args: { name: "n", isOptional: true },
        },
        {
          name: "--no-log",
          description:
            "Do not list one-line descriptions from the actual commits being merged",
        },
        {
          name: "--summary",
          description:
            "Synonyms to --log and --no-log; these are deprecated and will be removed in the future",
        },
        { name: "--no-summary", description: "Negate --summary" },
        {
          name: ["-m", "--message"],
          description:
            "Use <message> instead of the branch names for the first line of the log message",
          args: { name: "message" },
        },
        {
          name: "--into-name",
          description:
            "Prepare the merge message as if merging to the branch <branch>, instead of the name of the real branch to which the merge is made",
          args: { name: "branch", generators: gitGenerators.localBranches },
        },
        {
          name: ["-F", "--file"],
          description:
            "Take the list of merged objects from <file> instead of stdin",
          args: { name: "file", template: "filepaths" },
        },
      ],
    },
    {
      name: "for-each-ref",
      description: "Output information on each ref",
      options: [
        {
          name: "--stdin",
          description:
            "The list of patterns is read from standard input instead of from the argument list",
        },
        {
          name: "--count",
          description: "Stop after showing <count> refs",
          args: { name: "count" },
        },
        {
          name: "--sort",
          description: "Sort on the field name <key>",
          args: { name: "key" },
        },
        {
          name: "--format",
          description:
            "A string that interpolates %(fieldname) from a ref being shown and the object it points at",
          args: { name: "format" },
        },
        {
          name: "--color",
          description: "Respect any colors specified in the --format option",
          requiresSeparator: true,
          args: {
            name: "when",
            isOptional: true,
            suggestions: ["always", "never", "auto"],
          },
        },
        {
          name: ["-s", "--shell"],
          description:
            "If given, strings that substitute %(fieldname) placeholders are quoted as string literals suitable for the specified host language",
        },
        {
          name: ["-p", "--perl"],
          description:
            "If given, strings that substitute %(fieldname) placeholders are quoted as string literals suitable for the specified host language",
        },
        {
          name: "--python",
          description:
            "If given, strings that substitute %(fieldname) placeholders are quoted as string literals suitable for the specified host language",
        },
        {
          name: "--tcl",
          description:
            "If given, strings that substitute %(fieldname) placeholders are quoted as string literals suitable for the specified host language",
        },
        {
          name: "--points-at",
          description: "Only list refs which points at the given object",
          args: { name: "object" },
        },
        {
          name: "--merged",
          description:
            "Only list refs whose tips are reachable from the specified commit (HEAD if not specified)",
          requiresSeparator: true,
          args: { name: "object", isOptional: true },
        },
        {
          name: "--no-merged",
          description:
            "Only list refs whose tips are not reachable from <object>(HEAD if not specified)",
          requiresSeparator: true,
          args: { name: "object", isOptional: true },
        },
        {
          name: "--contains",
          description:
            "Only list refs which contain <object>(HEAD if not specified)",
          requiresSeparator: true,
          args: { name: "object", isOptional: true },
        },
        {
          name: "--no-contains",
          description:
            "Only list refs which don't contain <object> (HEAD if not specified)",
          requiresSeparator: true,
          args: { name: "object", isOptional: true },
        },
        {
          name: "--ignore-case",
          description: "Sorting and filtering refs are case insensitive",
        },
        {
          name: "--omit-empty",
          description:
            "Do not print a newline after formatted refs where the format expands to the empty string",
        },
        {
          name: "--exclude",
          description:
            "If one or more --exclude options are given, only refs which do not match any <excluded-pattern> parameters are shown",
          args: { name: "excluded-pattern" },
        },
        {
          name: "--include-root-refs",
          description:
            "List root refs (HEAD and pseudorefs) apart from regular refs",
        },
        {
          name: "--start-after",
          description:
            "Allows paginating the output by skipping references up to and including the specified marker",
          args: { name: "marker" },
        },
      ],
      args: { name: "pattern", isOptional: true, isVariadic: true },
    },
    {
      name: "for-each-repo",
      description: "Run a Git command on a list of repositories",
      args: { name: "arguments", isVariadic: true },
      options: [
        {
          name: "--config",
          description:
            "Use the given config variable as a multi-valued list storing absolute path names",
          args: { name: "config" },
        },
        {
          name: "--keep-going",
          description:
            "Continue with the remaining repositories if the command failed on a repository",
        },
      ],
    },
    {
      name: "format-rev",
      description: "EXPERIMENTAL: Pretty format revisions on demand",
      options: [
        {
          name: "--stdin-mode",
          description: "How to interpret standard input data",
          args: { name: "mode" },
        },
        {
          name: "--format",
          description: "Pretty format string",
          args: { name: "pretty" },
        },
        {
          name: "--notes",
          description: "Custom notes ref",
          args: { name: "ref" },
        },
        { name: "--no-notes", description: "Negate --notes" },
        {
          name: ["-z", "--null"],
          description:
            "Use NUL character to terminate both input and output instead of newline",
        },
        {
          name: "--null-output",
          description:
            "Use NUL character to terminate output instead of newline",
        },
        { name: "--no-null-output", description: "Negate --null-output" },
        {
          name: "--null-input",
          description:
            "Use NUL character to terminate input instead of newline",
        },
        { name: "--no-null-input", description: "Negate --null-input" },
      ],
    },
    {
      name: "fsck",
      description:
        "Verifies the connectivity and validity of the objects in the database",
      args: { name: "object", isOptional: true, isVariadic: true },
      options: [
        {
          name: "--unreachable",
          description:
            "Print out objects that exist but that aren't reachable from any of the reference nodes",
        },
        {
          name: "--dangling",
          description:
            "Print objects that exist but that are never 'directly' used (default)",
        },
        { name: "--no-dangling", description: "Negate --dangling" },
        { name: "--root", description: "Report root nodes" },
        { name: "--tags", description: "Report tags" },
        {
          name: "--cache",
          description:
            "Consider any object recorded in the index also as a head node for an unreachability trace",
        },
        {
          name: "--no-reflogs",
          description:
            "Do not consider commits that are referenced only by an entry in a reflog to be reachable",
        },
        {
          name: "--full",
          description:
            "Check not just objects in GIT_OBJECT_DIRECTORY ($GIT_DIR/objects), but also the ones found in alternate object pools listed in GIT_ALTERNATE_OBJECT_DIRECTORIES or $GIT_DIR/objects/info/alternates, and in packed Git archives found in $GIT_DIR/objects/pack and corresponding pack subdirectories in alternate object pools",
        },
        {
          name: "--connectivity-only",
          description:
            "Check only the connectivity of reachable objects, making sure that any objects referenced by a reachable tag, commit, or tree are present",
        },
        {
          name: "--strict",
          description:
            "Enable more strict checking, namely to catch a file mode recorded with g+w bit set, which was created by older versions of Git",
        },
        { name: ["-v", "--verbose"], description: "Be chatty" },
        {
          name: "--lost-found",
          description:
            "Write dangling objects into .git/lost-found/commit/ or .git/lost-found/other/, depending on type",
        },
        {
          name: "--name-objects",
          description:
            "When displaying names of reachable objects, in addition to the SHA-1 also display a name that describes how they are reachable, compatible with git-rev-parse(1), e.g. HEAD@{1234567890}~25^2:src/",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless --no-progress or --verbose is specified",
        },
        { name: "--no-progress", description: "Negate --progress" },
        {
          name: "--references",
          description:
            "Control whether to check the references database consistency via 'git refs verify'",
        },
        { name: "--no-references", description: "Negate --references" },
        { name: "--reflogs", description: "Make reflogs head nodes (default)" },
      ],
    },
    {
      name: "get-tar-commit-id",
      description:
        "Extract commit ID from an archive created using git-archive",
    },
    {
      name: "gui",
      description: "A portable graphical interface to Git",
      subcommands: [
        {
          name: "blame",
          description:
            "Start a blame viewer on the specified file on the given version (or working directory if not specified)",
        },
        {
          name: "browser",
          description:
            "Start a tree browser showing all files in the specified commit",
        },
        {
          name: "citool",
          description:
            "Start 'git gui' and arrange to make exactly one commit before exiting and returning to the shell",
        },
        {
          name: "version",
          description: "Display the currently running version of 'git gui'",
        },
      ],
    },
    {
      name: "hash-object",
      description:
        "Compute object ID and optionally create an object from a file",
      args: {
        name: "file",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: "-t",
          description:
            'Specify the type of object to be created (default: "blob")',
          args: { name: "type" },
        },
        {
          name: "-w",
          description: "Actually write the object into the object database",
        },
        {
          name: "--stdin",
          description:
            "Read the object from standard input instead of from a file",
        },
        {
          name: "--stdin-paths",
          description:
            "Read file names from the standard input, one per line, instead of from the command-line",
        },
        {
          name: "--path",
          description: "Hash object as if it were located at the given path",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--no-filters",
          description:
            "Hash the contents as is, ignoring any input filter that would have been chosen by the attributes mechanism, including the end-of-line conversion",
        },
        {
          name: "--literally",
          description:
            "Allow --stdin to hash any garbage into a loose object which might not otherwise pass standard object parsing or git-fsck checks",
        },
      ],
    },
    {
      name: "help",
      description: "Display help information about Git",
      args: {
        name: "command|doc",
        isOptional: true,
        generators: {
          script: ["git", "--list-cmds=main,others,alias,nohelpers"],
          splitOn: "\n",
        },
      },
      options: [
        {
          name: ["-a", "--all"],
          description:
            "Print all the available commands on the standard output",
        },
        {
          name: "--no-external-commands",
          description:
            'When used with --all, exclude the listing of external "git-*" commands found in the $PATH',
        },
        {
          name: "--no-aliases",
          description:
            "When used with --all, exclude the listing of configured aliases",
        },
        {
          name: ["-v", "--verbose"],
          description:
            "When used with --all, print description for all recognized commands",
        },
        {
          name: ["-c", "--config"],
          description: "List all available configuration variables",
        },
        {
          name: ["-g", "--guides"],
          description:
            "Print a list of the Git concept guides on the standard output",
        },
        {
          name: "--user-interfaces",
          description:
            "Print a list of the repository, command and file interfaces documentation on the standard output",
        },
        {
          name: "--developer-interfaces",
          description:
            "Print a list of file formats, protocols and other developer interfaces documentation on the standard output",
        },
        {
          name: ["-i", "--info"],
          description:
            "Display manual page for the command in the 'info' format",
        },
        {
          name: ["-m", "--man"],
          description:
            "Display manual page for the command in the 'man' format",
        },
        {
          name: ["-w", "--web"],
          description:
            "Display manual page for the command in the 'web' (HTML) format",
        },
        {
          name: "--external-commands",
          description: "Show external commands in --all",
        },
        { name: "--aliases", description: "Show aliases in --all" },
      ],
    },
    {
      name: "hook",
      description: "Run Git hooks",
      subcommands: [
        {
          name: "run",
          description:
            "Runs hooks configured for <hook-name>, in the order they are discovered during the config parse",
          options: [
            {
              name: "--allow-unknown-hook-name",
              description: "Allow running a hook with a non-native hook name",
            },
            {
              name: "--ignore-missing",
              description: "Ignore any missing hook by quietly returning zero",
            },
            {
              name: "--to-stdin",
              description:
                'For "run"; specify a file which will be streamed into the hook\'s stdin',
              args: { name: "path", template: "filepaths" },
            },
            {
              name: ["-j", "--jobs"],
              description:
                "Run up to <n> hooks simultaneously (-1 for CPU count)",
              args: { name: "n" },
            },
          ],
          args: { name: "hook-name" },
        },
        {
          name: "list",
          description:
            "Print a list of hooks which will be run on <hook-name> event",
          options: [
            {
              name: "-z",
              description:
                'Terminate "list" output lines with NUL instead of newlines',
            },
            {
              name: "--show-scope",
              description:
                'For "list"; prefix each configured hook\'s friendly name with a tab-separated config scope (e.g. local, global, system), mirroring the output style of git config --show-scope',
            },
            {
              name: "--allow-unknown-hook-name",
              description: "Allow running a hook with a non-native hook name",
            },
          ],
          args: { name: "hook-name" },
        },
      ],
    },
    {
      name: "http-backend",
      description: "Server side implementation of Git over HTTP",
    },
    {
      name: "http-fetch",
      description: "Download from a remote Git repository via HTTP",
      hidden: true,
      args: { name: "URL" },
      options: [
        {
          name: ["-a", "-c", "-t"],
          description: "These options are ignored for historical reasons",
        },
        { name: "-v", description: "Report what is downloaded" },
        {
          name: "-w",
          description:
            "Writes the commit-id into the specified filename under $GIT_DIR/refs/<filename> on the local end after the transfer is complete",
          args: { name: "filename" },
        },
        {
          name: "--stdin",
          description:
            "Instead of a commit id on the command line (which is not expected in this case), 'git http-fetch' expects lines on stdin in the format",
        },
        {
          name: "--packfile",
          description: "For internal use only",
          args: { name: "hash" },
        },
        {
          name: "--index-pack-arg",
          description: "For internal use only",
          args: { name: "arg" },
        },
        {
          name: "--recover",
          description:
            "Verify that everything reachable from target is fetched",
        },
      ],
    },
    {
      name: "http-push",
      description: "Push objects over HTTP/DAV to another repository",
      hidden: true,
      args: [
        { name: "URL" },
        { name: "ref" },
        { name: "ref", isOptional: true, isVariadic: true },
      ],
      options: [
        {
          name: "--all",
          description:
            "Do not assume that the remote repository is complete in its current state, and verify all objects in the entire local ref's history exist in the remote repository",
        },
        {
          name: "--force",
          description:
            "Usually, the command refuses to update a remote ref that is not an ancestor of the local ref used to overwrite it",
        },
        {
          name: "--dry-run",
          description: "Do everything except actually send the updates",
        },
        {
          name: "--verbose",
          description:
            "Report the list of objects being walked locally and the list of objects successfully sent to the remote repository",
        },
        {
          name: ["-d", "-D"],
          description: "Remove <ref> from remote repository",
        },
      ],
    },
    {
      name: "imap-send",
      description: "Send a collection of patches from stdin to an IMAP folder",
      options: [
        { name: ["-v", "--verbose"], description: "Be verbose" },
        { name: ["-q", "--quiet"], description: "Be quiet" },
        {
          name: ["-f", "--folder"],
          description: "Specify the folder in which the emails have to saved",
          args: { name: "folder" },
        },
        {
          name: "--curl",
          description:
            "Use libcurl to communicate with the IMAP server, unless tunneling into it",
        },
        {
          name: "--no-curl",
          description:
            "Talk to the IMAP server using git's own IMAP routines instead of using libcurl",
        },
        {
          name: "--draft",
          description: "Mark uploaded messages with the IMAP \\Draft flag",
        },
        { name: "--no-draft", description: "Negate --draft" },
        {
          name: "--list",
          description:
            "Run the IMAP LIST command to output a list of all the folders present",
        },
      ],
    },
    {
      name: "index-pack",
      description: "Build pack index file for an existing packed archive",
      args: { name: "pack-file", isOptional: true, template: "filepaths" },
      options: [
        {
          name: "-v",
          description:
            "Be verbose about what is going on, including progress status",
        },
        {
          name: "-o",
          description: "Write the generated pack index into the specified file",
          args: { name: "index-file" },
        },
        {
          name: "--rev-index",
          description:
            "When this flag is provided, generate a reverse index (a .rev file) corresponding to the given pack",
        },
        { name: "--no-rev-index", description: "Negate --rev-index" },
        {
          name: "--stdin",
          description:
            "When this flag is provided, the pack is read from stdin instead and a copy is then written to <pack-file>",
        },
        {
          name: "--fix-thin",
          description:
            'Fix a "thin" pack produced by git pack-objects --thin (see git-pack-objects(1) for details) by adding the excluded objects the deltified objects are based on to the pack',
        },
        {
          name: "--keep",
          description:
            "Before moving the index into its final destination create an empty .keep file for the associated pack file",
        },
        {
          name: "--index-version",
          description: "This is intended to be used by the test suite only",
          args: { name: "version" },
        },
        {
          name: "--strict",
          description: "Die, if the pack contains broken objects or links",
          requiresSeparator: true,
          args: { name: "msg-id", isOptional: true },
        },
        { name: "--progress-title", description: "For internal use only" },
        {
          name: "--check-self-contained-and-connected",
          description: "Die if the pack contains broken links",
        },
        {
          name: "--fsck-objects",
          description:
            "Die if the pack contains broken objects, but unlike --strict, don't choke on broken links",
          requiresSeparator: true,
          args: { name: "msg-id", isOptional: true },
        },
        {
          name: "--threads",
          description:
            "Specifies the number of threads to spawn when resolving deltas",
          args: { name: "n" },
        },
        {
          name: "--max-input-size",
          description: "Die, if the pack is larger than <size>",
          args: { name: "size" },
        },
        {
          name: "--object-format",
          description:
            "Specify the given object format (hash algorithm) for the pack",
          args: { name: "hash-algorithm" },
        },
        {
          name: "--promisor",
          description:
            "Before committing the pack-index, create a .promisor file for this pack",
          requiresSeparator: true,
          args: { name: "message", isOptional: true },
        },
      ],
    },
    {
      name: "instaweb",
      description: "Instantly browse your working repository in gitweb",
      options: [
        {
          name: ["-l", "--local"],
          description: "Only bind the web server to the local IP (127.0.0.1)",
        },
        {
          name: ["-d", "--httpd"],
          description: "The HTTP daemon command-line that will be executed",
        },
        {
          name: ["-m", "--module-path"],
          description: "The module path (only needed if httpd is Apache)",
        },
        {
          name: ["-p", "--port"],
          description: "The port number to bind the httpd to",
        },
        {
          name: ["-b", "--browser"],
          description:
            "The web browser that should be used to view the gitweb page",
        },
        { name: "--start", description: "Start the httpd instance and exit" },
        { name: "--stop", description: "Stop the httpd instance and exit" },
        {
          name: "--restart",
          description: "Restart the httpd instance and exit",
        },
      ],
    },
    {
      name: "interpret-trailers",
      description: "Add or parse metadata in commit messages",
      args: {
        name: "file",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        { name: "--in-place", description: "Edit the files in place" },
        { name: "--no-in-place", description: "Negate --in-place" },
        {
          name: "--trim-empty",
          description:
            "If the <value> part of any trailer contains only whitespace, the whole trailer will be removed from the output",
        },
        { name: "--no-trim-empty", description: "Negate --trim-empty" },
        {
          name: "--trailer",
          description:
            "Specify a (<key>, <value>) pair that should be applied as a trailer to the inputs",
          args: { name: "key" },
        },
        { name: "--no-trailer", description: "Negate --trailer" },
        {
          name: "--where",
          description: "Specify where all new trailers will be added",
          args: { name: "placement" },
        },
        { name: "--no-where", description: "Negate --where" },
        {
          name: "--if-exists",
          description:
            "Specify what action will be performed when there is already at least one trailer with the same <key> in the input",
          args: { name: "action" },
        },
        { name: "--no-if-exists", description: "Negate --if-exists" },
        {
          name: "--if-missing",
          description:
            "Specify what action will be performed when there is no other trailer with the same <key> in the input",
          args: { name: "action" },
        },
        { name: "--no-if-missing", description: "Negate --if-missing" },
        {
          name: "--only-trailers",
          description:
            "Output only the trailers, not any other parts of the input",
        },
        { name: "--no-only-trailers", description: "Negate --only-trailers" },
        {
          name: "--only-input",
          description:
            "Output only trailers that exist in the input; do not add any from the command-line or by applying trailer.<key-alias> configuration variables",
        },
        { name: "--no-only-input", description: "Negate --only-input" },
        {
          name: "--unfold",
          description:
            'If a trailer has a value that runs over multiple lines (aka "folded"), reformat the value into a single line',
        },
        { name: "--no-unfold", description: "Negate --unfold" },
        {
          name: "--parse",
          description:
            "A convenience alias for --only-trailers --only-input --unfold",
        },
        {
          name: "--divider",
          description: "Treat --- as the end of the commit message",
        },
        { name: "--no-divider", description: "Negate --divider" },
      ],
    },
    {
      name: "ls-files",
      description:
        "Show information about files in the index and the working tree",
      args: {
        name: "file",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: ["-c", "--cached"],
          description:
            "Show all files cached in Git's index, i.e. all tracked files",
        },
        {
          name: ["-d", "--deleted"],
          description: "Show files with an unstaged deletion",
        },
        {
          name: ["-m", "--modified"],
          description:
            "Show files with an unstaged modification (note that an unstaged deletion also counts as an unstaged modification)",
        },
        {
          name: ["-o", "--others"],
          description: "Show other (i.e. untracked) files in the output",
        },
        {
          name: ["-i", "--ignored"],
          description: "Show only ignored files in the output",
        },
        {
          name: ["-s", "--stage"],
          description:
            "Show staged contents' mode bits, object name and stage number in the output",
        },
        {
          name: "--directory",
          description:
            'If a whole directory is classified as "other", show just its name (with a trailing slash) and not its whole contents',
        },
        {
          name: "--no-empty-directory",
          description: "Do not list empty directories",
        },
        {
          name: ["-u", "--unmerged"],
          description:
            "Show information about unmerged files in the output, but do not show any other tracked files (forces --stage, overrides --cached)",
        },
        {
          name: ["-k", "--killed"],
          description:
            "Show untracked files on the filesystem that need to be removed due to file/directory conflicts for tracked files to be able to be written to the filesystem",
        },
        {
          name: "--resolve-undo",
          description:
            "Show files having resolve-undo information in the index together with their resolve-undo information",
        },
        {
          name: "-z",
          description:
            "\\0 line termination on output and do not quote filenames",
        },
        {
          name: "--deduplicate",
          description:
            "When only filenames are shown, suppress duplicates that may come from having multiple stages during a merge, or giving --deleted and --modified option at the same time",
        },
        {
          name: ["-x", "--exclude"],
          description: "Skip untracked files matching pattern",
          args: { name: "pattern" },
        },
        {
          name: ["-X", "--exclude-from"],
          description: "Read exclude patterns from <file>; 1 per line",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--exclude-per-directory",
          description:
            "Read additional exclude patterns that apply only to the directory and its subdirectories in <file>",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--exclude-standard",
          description:
            "Add the standard Git exclusions: .git/info/exclude, .gitignore in each directory, and the user's global exclusion file",
        },
        {
          name: "--error-unmatch",
          description:
            "If any <file> does not appear in the index, treat this as an error (return 1)",
        },
        {
          name: "--with-tree",
          description:
            "When using --error-unmatch to expand the user supplied <file> (i.e. path pattern) arguments to paths, pretend that paths which were removed in the index since the named <tree-ish> are still present",
          args: { name: "tree-ish", generators: gitGenerators.treeish },
        },
        { name: "-t", description: "Show status tags together with filenames" },
        {
          name: "-v",
          description:
            "Similar to -t, but use lowercase letters for files that are marked as 'assume unchanged' (see git-update-index(1))",
        },
        {
          name: "-f",
          description:
            "Similar to -t, but use lowercase letters for files that are marked as 'fsmonitor valid' (see git-update-index(1))",
        },
        {
          name: "--full-name",
          description:
            "When run from a subdirectory, the command usually outputs paths relative to the current directory",
        },
        {
          name: "--recurse-submodules",
          description:
            "Recursively calls ls-files on each active submodule in the repository",
        },
        {
          name: "--abbrev",
          description:
            "Instead of showing the full 40-byte hexadecimal object lines, show the shortest prefix that is at least '<n>' hexdigits long that uniquely refers the object",
          requiresSeparator: true,
          args: { name: "n", isOptional: true },
        },
        {
          name: "--debug",
          description:
            "After each line that describes a file, add more data about its cache entry",
        },
        { name: "--eol", description: "Show <eolinfo> and <eolattr> of files" },
        {
          name: "--sparse",
          description:
            "If the index is sparse, show the sparse directories without expanding to the contained files",
        },
        {
          name: "--format",
          description:
            "A string that interpolates %(fieldname) from the result being shown",
          args: { name: "format" },
        },
        {
          name: "--empty-directory",
          description: "Don't show empty directories",
        },
      ],
    },
    {
      name: "ls-tree",
      description: "List the contents of a tree object",
      args: [
        { name: "tree-ish", generators: gitGenerators.treeish },
        {
          name: "path",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: [
        {
          name: "-d",
          description:
            "Show only the named tree entry itself, not its children",
        },
        { name: "-r", description: "Recurse into sub-trees" },
        {
          name: "-t",
          description: "Show tree entries even when going to recurse them",
        },
        {
          name: ["-l", "--long"],
          description: "Show object size of blob (file) entries",
        },
        {
          name: "-z",
          description:
            "\\0 line termination on output and do not quote filenames",
        },
        {
          name: ["--name-only", "--name-status"],
          description:
            'List only filenames (instead of the "long" output), one per line',
        },
        {
          name: "--object-only",
          description: "List only names of the objects, one per line",
        },
        {
          name: "--abbrev",
          description:
            "Instead of showing the full 40-byte hexadecimal object lines, show the shortest prefix that is at least '<n>' hexdigits long that uniquely refers the object",
          requiresSeparator: true,
          args: { name: "n", isOptional: true },
        },
        {
          name: "--full-name",
          description:
            "Instead of showing the path names relative to the current working directory, show the full path names",
        },
        {
          name: "--full-tree",
          description:
            "Do not limit the listing to the current working directory",
        },
        {
          name: "--format",
          description:
            "A string that interpolates %(fieldname) from the result being shown",
          args: { name: "format" },
        },
      ],
    },
    {
      name: "mailinfo",
      description: "Extracts patch and authorship from a single e-mail message",
      args: [{ name: "msg" }, { name: "patch" }],
      options: [
        { name: "-k", description: "Keep subject" },
        {
          name: "-b",
          description:
            "When -k is not in effect, all leading strings bracketed with '[' and ']' pairs are stripped",
        },
        {
          name: "-u",
          description:
            "The commit log message, author name and author email are taken from the e-mail, and after minimally decoding MIME transfer encoding, re-coded in the charset specified by i18n.commitEncoding (defaulting to UTF-8) by transliterating them",
        },
        {
          name: "--encoding",
          description: "Similar to -u",
          args: { name: "encoding" },
        },
        {
          name: "-n",
          description: "Disable all charset re-coding of the metadata",
        },
        {
          name: ["-m", "--message-id"],
          description:
            "Copy the Message-ID header at the end of the commit message",
        },
        {
          name: "--scissors",
          description:
            'Remove everything in body before a scissors line (e.g. "-- >8 --")',
        },
        { name: "--no-scissors", description: "Ignore scissors lines" },
        {
          name: "--quoted-cr",
          description:
            "Action when processes email messages sent with base64 or quoted-printable encoding, and the decoded lines end with a CRLF instead of a simple LF",
          args: { name: "action" },
        },
      ],
    },
    {
      name: "mailsplit",
      description: "Simple UNIX mbox splitter program",
      options: [
        {
          name: "-o",
          description: "Directory in which to place the individual messages",
          args: { name: "directory", template: "folders" },
        },
        {
          name: "-b",
          description:
            "If any file doesn't begin with a From line, assume it is a single mail message instead of signaling an error",
        },
        {
          name: "-d",
          description:
            "Instead of the default 4 digits with leading zeros, different precision can be specified for the generated filenames",
          args: { name: "prec" },
        },
        {
          name: "-f",
          description:
            "Skip the first <nn> numbers, for example if -f3 is specified, start the numbering with 0004",
          args: { name: "nn" },
        },
        {
          name: "--keep-cr",
          description: "Do not remove \\r from lines ending with \\r\\n",
        },
        {
          name: "--mboxrd",
          description:
            'Input is of the "mboxrd" format and "^>+From " line escaping is reversed',
        },
      ],
      args: {
        name: "mbox|Maildir",
        isOptional: true,
        isVariadic: true,
        template: ["filepaths", "folders"],
      },
    },
    {
      name: "merge-base",
      description: "Find as good common ancestors as possible for a merge",
      args: [
        { name: "commit", isOptional: true, generators: gitGenerators.commits },
        {
          name: "commit",
          isOptional: true,
          isVariadic: true,
          generators: gitGenerators.commits,
        },
      ],
      options: [
        {
          name: ["-a", "--all"],
          description:
            "Output all merge bases for the commits, instead of just one",
        },
        {
          name: "--octopus",
          description: "Find ancestors for a single n-way merge",
        },
        {
          name: "--independent",
          description: "List revs not reachable from others",
        },
        {
          name: "--is-ancestor",
          description: "Is the first one ancestor of the other?",
        },
        {
          name: "--fork-point",
          description: "Find where <commit> forked from reflog of <ref>",
        },
      ],
    },
    {
      name: "merge-file",
      description: "Run a three-way file merge",
      args: [
        { name: "current", template: "filepaths" },
        { name: "base", template: "filepaths" },
        { name: "other", template: "filepaths" },
      ],
      options: [
        {
          name: "--object-id",
          description:
            "Specify the contents to merge as blobs in the current repository instead of files",
        },
        {
          name: "-L",
          description: "Set labels for file1/orig-file/file2",
          args: { name: "label" },
        },
        {
          name: ["-p", "--stdout"],
          description:
            "Send results to standard output instead of overwriting <current>",
        },
        {
          name: ["-q", "--quiet"],
          description: "Quiet; do not warn about conflicts",
        },
        { name: "--diff3", description: 'Show conflicts in "diff3" style' },
        { name: "--zdiff3", description: 'Show conflicts in "zdiff3" style' },
        {
          name: "--ours",
          description:
            "Instead of leaving conflicts in the file, resolve conflicts favouring our (or their or both) side of the lines",
        },
        {
          name: "--theirs",
          description:
            "Instead of leaving conflicts in the file, resolve conflicts favouring our (or their or both) side of the lines",
        },
        {
          name: "--union",
          description:
            "Instead of leaving conflicts in the file, resolve conflicts favouring our (or their or both) side of the lines",
        },
        {
          name: "--diff-algorithm",
          description: "Use a different diff algorithm while merging",
          args: {
            name: "algorithm",
            suggestions: ["myers", "minimal", "patience", "histogram"],
          },
        },
        {
          name: "--marker-size",
          description: "For conflicts, use this marker size",
          args: { name: "n" },
        },
      ],
    },
    {
      name: "merge-index",
      description: "Run a merge for files needing merging",
      args: { name: "merge-program" },
      options: [
        {
          name: "-a",
          description:
            "Run merge against all files in the index that need merging",
        },
        {
          name: "-o",
          description:
            "Instead of stopping at the first failed merge, do all of them in one shot - continue with merging even when previous merges returned errors, and only return the error code after all the merges",
        },
        {
          name: "-q",
          description:
            "Do not complain about a failed merge program (a merge program failure usually indicates conflicts during the merge)",
        },
      ],
    },
    {
      name: "merge-one-file",
      description: "The standard helper program to use with git-merge-index",
    },
    {
      name: "merge-tree",
      description: "Perform merge without touching index or working tree",
      args: [
        { name: "branch1", generators: gitGenerators.revs },
        { name: "branch2", generators: gitGenerators.revs },
      ],
      options: [
        {
          name: "--stdin",
          description:
            "Read the commits to merge from the standard input rather than the command-line",
        },
        {
          name: "-z",
          description:
            "Do not quote filenames in the <Conflicted file info> section, and end each filename with a NUL character rather than newline",
        },
        {
          name: "--name-only",
          description:
            "In the Conflicted file info section, instead of writing a list of (mode, oid, stage, path) tuples to output for conflicted files, just provide a list of filenames with conflicts (and do not list filenames multiple times if they have multiple conflicting stages)",
        },
        {
          name: "--messages",
          description:
            'Write any informational messages such as "Auto-merging <path>" or CONFLICT notices to the end of stdout',
        },
        { name: "--no-messages", description: "Negate --messages" },
        { name: "--quiet", description: "Disable all output from the program" },
        {
          name: "--allow-unrelated-histories",
          description:
            "Merge-tree will by default error out if the two branches specified share no common history",
        },
        {
          name: "--merge-base",
          description:
            "Instead of finding the merge-bases for <branch1> and <branch2>, specify a merge-base for the merge",
          args: { name: "tree-ish", generators: gitGenerators.treeish },
        },
        {
          name: ["-X", "--strategy-option"],
          description:
            "Pass the merge strategy-specific option through to the merge strategy",
          args: { name: "option" },
        },
        {
          name: "--write-tree",
          description: "Do a real merge instead of a trivial merge",
        },
        { name: "--trivial-merge", description: "Do a trivial merge only" },
      ],
    },
    {
      name: "mktag",
      description: "Creates a tag object with extra validation",
      options: [
        { name: "--strict", description: "Enable more strict checking" },
      ],
    },
    {
      name: "mktree",
      description: "Build a tree-object from ls-tree formatted text",
      options: [
        {
          name: "-z",
          description: "Read the NUL-terminated ls-tree -z output instead",
        },
        { name: "--missing", description: "Allow missing objects" },
        {
          name: "--batch",
          description:
            "Allow building of more than one tree object before exiting",
        },
      ],
    },
    {
      name: "multi-pack-index",
      description: "Write and verify multi-pack-indexes",
      subcommands: [
        {
          name: "repack",
          description: "Run git multi-pack-index repack",
          options: [
            {
              name: "--batch-size",
              description:
                "During repack, collect pack-files of smaller size into a batch that is larger than this size",
              args: { name: "n" },
            },
          ],
        },
        {
          name: "write",
          description: "Run git multi-pack-index write",
          options: [
            {
              name: "--preferred-pack",
              description: "Pack for reuse when computing a multi-pack bitmap",
              args: { name: "preferred-pack" },
            },
            { name: "--bitmap", description: "Write multi-pack bitmap" },
            {
              name: "--base",
              description: "Base MIDX for incremental writes",
              args: { name: "checksum" },
            },
            {
              name: "--incremental",
              description: "Write a new incremental MIDX",
            },
            {
              name: "--write-chain-file",
              description: "Write the multi-pack-index chain file",
            },
            {
              name: "--stdin-packs",
              description:
                "Write multi-pack index containing only given indexes",
            },
            {
              name: "--refs-snapshot",
              description: "Refs snapshot for selecting bitmap commits",
              args: { name: "file", template: "filepaths" },
            },
          ],
        },
        {
          name: "compact",
          description: "Run git multi-pack-index compact",
          options: [
            {
              name: "--base",
              description: "Base MIDX for incremental writes",
              args: { name: "checksum" },
            },
            { name: "--bitmap", description: "Write multi-pack bitmap" },
            {
              name: "--incremental",
              description: "Write a new incremental MIDX",
            },
            {
              name: "--write-chain-file",
              description: "Write the multi-pack-index chain file",
            },
          ],
        },
        { name: "verify", description: "Run git multi-pack-index verify" },
        { name: "expire", description: "Run git multi-pack-index expire" },
      ],
      options: [
        {
          name: "--object-dir",
          description: "Use given directory for the location of Git objects",
          args: { name: "dir", template: "folders" },
        },
        { name: "--progress", description: "Turn progress on/off explicitly" },
      ],
    },
    {
      name: "name-rev",
      description: "Find symbolic names for given revs",
      options: [
        {
          name: "--tags",
          description:
            "Do not use branch names, but only tags to name the commits",
        },
        {
          name: "--refs",
          description: "Only use refs whose names match a given shell pattern",
          args: { name: "pattern" },
        },
        {
          name: "--exclude",
          description:
            "Do not use any ref whose name matches a given shell pattern",
          args: { name: "pattern" },
        },
        {
          name: "--all",
          description: "List all commits reachable from all refs",
        },
        {
          name: "--annotate-stdin",
          description:
            'Transform stdin by substituting all the 40-character SHA-1 hexes (say $hex) with "$hex ($rev_name)"',
        },
        {
          name: "--name-only",
          description:
            "Instead of printing both the SHA-1 and the name, print only the name",
        },
        {
          name: "--no-undefined",
          description:
            "Die with error code != 0 when a reference is undefined, instead of printing undefined",
        },
        {
          name: "--always",
          description: "Show uniquely abbreviated commit object as fallback",
        },
        {
          name: "--undefined",
          description: "Allow to print `undefined` names (default)",
        },
        {
          name: "--format",
          description: "Pretty format to use",
          args: { name: "format" },
        },
        {
          name: "--stdin-mode",
          description: "How revs are processed",
          args: { name: "stdin-mode" },
        },
        {
          name: "--notes",
          description: "Display notes for pretty format",
          args: { name: "notes" },
        },
        {
          name: ["-z", "--null"],
          description: "Use NUL for input and output termination",
        },
        { name: "--null-input", description: "Use NUL for input termination" },
        {
          name: "--null-output",
          description: "Use NUL for output termination",
        },
      ],
      args: {
        name: "commit-ish",
        isOptional: true,
        isVariadic: true,
        generators: gitGenerators.revs,
      },
    },
    {
      name: "p4",
      description: "Import from and submit to Perforce repositories",
      subcommands: [
        {
          name: "clone",
          description:
            "Create a new Git repository and import from Perforce into it",
          args: { name: "p4-depot-path", isVariadic: true },
          options: [
            {
              name: "--branch",
              description:
                "Import changes into <ref> instead of refs/remotes/p4/master",
              args: { name: "ref" },
            },
            {
              name: "--detect-branches",
              description:
                "Use the branch detection algorithm to find new paths in p4",
            },
            {
              name: "--changesfile",
              description:
                "Import exactly the p4 change numbers listed in 'file', one per line",
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--silent",
              description: "Do not print any progress information",
            },
            {
              name: "--detect-labels",
              description:
                "Query p4 for labels associated with the depot paths, and add them as tags in Git",
            },
            {
              name: "--import-labels",
              description: "Import labels from p4 into Git",
            },
            {
              name: "--import-local",
              description:
                "Store p4 branches in refs/heads/p4/ instead of refs/remotes/p4/",
            },
            {
              name: "--max-changes",
              description:
                "Import at most 'n' changes, rather than the entire range of changes included in the given revision specifier",
              args: { name: "n" },
            },
            {
              name: "--changes-block-size",
              description:
                "The internal block size to use when converting a revision specifier such as '@all' into a list of specific change numbers",
              args: { name: "n" },
            },
            {
              name: "--keep-path",
              description:
                "Keep the depot path in the Git file names instead of stripping it",
            },
            {
              name: "--use-client-spec",
              description:
                "Use a client spec to find the list of interesting files in p4",
            },
            {
              name: "-/",
              description:
                "Exclude selected depot paths when cloning or syncing",
              isRepeatable: true,
              args: { name: "path" },
            },
            {
              name: "--destination",
              description: "Where to create the Git repository",
              args: { name: "directory", template: "folders" },
            },
            { name: "--bare", description: "Perform a bare clone" },
          ],
        },
        {
          name: "sync",
          description:
            "Import the latest changes from Perforce into the p4 remote-tracking branch",
          args: { name: "p4-depot-path", isOptional: true, isVariadic: true },
          options: [
            {
              name: "--branch",
              description:
                "Import changes into <ref> instead of refs/remotes/p4/master",
              args: { name: "ref" },
            },
            {
              name: "--detect-branches",
              description:
                "Use the branch detection algorithm to find new paths in p4",
            },
            {
              name: "--changesfile",
              description:
                "Import exactly the p4 change numbers listed in 'file', one per line",
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--silent",
              description: "Do not print any progress information",
            },
            {
              name: "--detect-labels",
              description:
                "Query p4 for labels associated with the depot paths, and add them as tags in Git",
            },
            {
              name: "--import-labels",
              description: "Import labels from p4 into Git",
            },
            {
              name: "--import-local",
              description:
                "Store p4 branches in refs/heads/p4/ instead of refs/remotes/p4/",
            },
            {
              name: "--max-changes",
              description:
                "Import at most 'n' changes, rather than the entire range of changes included in the given revision specifier",
              args: { name: "n" },
            },
            {
              name: "--changes-block-size",
              description:
                "The internal block size to use when converting a revision specifier such as '@all' into a list of specific change numbers",
              args: { name: "n" },
            },
            {
              name: "--keep-path",
              description:
                "Keep the depot path in the Git file names instead of stripping it",
            },
            {
              name: "--use-client-spec",
              description:
                "Use a client spec to find the list of interesting files in p4",
            },
            {
              name: "-/",
              description:
                "Exclude selected depot paths when cloning or syncing",
              isRepeatable: true,
              args: { name: "path" },
            },
          ],
        },
        {
          name: "rebase",
          description:
            "Sync from Perforce and rebase the current branch onto the updated p4 branch",
          options: [
            { name: "--import-labels", description: "Import p4 labels" },
          ],
        },
        {
          name: ["submit", "commit"],
          description: "Submit Git commits back to the Perforce depot",
          args: {
            name: "master-branch-name",
            isOptional: true,
            generators: gitGenerators.localBranches,
          },
          options: [
            {
              name: "--origin",
              description:
                "Upstream location from which commits are identified to submit to p4",
              args: { name: "commit", generators: gitGenerators.commits },
            },
            { name: "-M", description: "Detect renames" },
            {
              name: "--preserve-user",
              description: "Re-author p4 changes before submitting to p4",
            },
            {
              name: "--export-labels",
              description: "Export tags from Git as p4 labels",
            },
            {
              name: ["-n", "--dry-run"],
              description:
                "Show just what commits would be submitted to p4; do not change state in Git or p4",
            },
            {
              name: "--prepare-p4-only",
              description:
                "Apply a commit to the p4 workspace as for a normal submit, then stop without submitting",
            },
            {
              name: "--shelve",
              description:
                "Instead of submitting create a series of shelved changelists",
            },
            {
              name: "--update-shelve",
              description:
                "Update an existing shelved changelist with this commit",
              isRepeatable: true,
              args: { name: "changelist" },
            },
            {
              name: "--conflict",
              description: "What to do when applying a commit to p4 conflicts",
              requiresSeparator: true,
              args: { name: "mode", suggestions: ["ask", "skip", "quit"] },
            },
            {
              name: "--branch",
              description:
                "After submitting, sync this named branch instead of the default p4/master",
              args: { name: "branch" },
            },
            {
              name: "--commit",
              description:
                "Submit only the specified commit or range of commits, instead of the full list of changes that are in the current Git branch",
              args: {
                name: "sha1|sha1..sha1",
                generators: gitGenerators.commits,
              },
            },
            {
              name: "--disable-rebase",
              description:
                "Disable the automatic rebase after all commits have been successfully submitted",
            },
            {
              name: "--disable-p4sync",
              description:
                "Disable the automatic sync of p4/master from Perforce after commits have been submitted",
            },
            {
              name: "--no-verify",
              description: "Bypass the p4-pre-submit and p4-changelist hooks",
            },
          ],
        },
        {
          name: "unshelve",
          description: "Unshelve a P4 changelist into a Git commit",
          args: { name: "changelist", isVariadic: true },
          options: [
            {
              name: "--origin",
              description:
                "The Git refspec against which the shelved P4 changelist is compared",
              args: { name: "refspec", generators: gitGenerators.revs },
            },
          ],
        },
        {
          name: "branches",
          description:
            "Show the Git branches that hold imports and their corresponding Perforce depot paths",
        },
      ],
      options: [
        {
          name: "--git-dir",
          description: "Set the GIT_DIR environment variable",
          isPersistent: true,
          args: { name: "dir", template: "folders" },
        },
        {
          name: ["-v", "--verbose"],
          description: "Provide more progress information",
          isPersistent: true,
        },
      ],
    },
    {
      name: "pack-objects",
      description: "Create a packed archive of objects",
      args: { name: "base-name", isOptional: true },
      options: [
        {
          name: "--stdout",
          description:
            "Write the pack contents (what would have been written to .pack file) out to the standard output",
        },
        {
          name: "--revs",
          description:
            "Read the revision arguments from the standard input, instead of individual object names",
        },
        { name: "--unpacked", description: "This implies --revs" },
        { name: "--all", description: "This implies --revs" },
        {
          name: "--include-tag",
          description:
            "Include unasked-for annotated tags if the object they reference was included in the resulting packfile",
        },
        {
          name: "--stdin-packs",
          description:
            "Read the basenames of packfiles (e.g., pack-1234abcd.pack) from the standard input, instead of object names or revision arguments",
          requiresSeparator: true,
          args: { name: "mode", isOptional: true },
        },
        {
          name: "--cruft",
          description:
            'Packs unreachable objects into a separate "cruft" pack, denoted by the existence of a .mtimes file',
        },
        {
          name: "--cruft-expiration",
          description:
            "If specified, objects are eliminated from the cruft pack if they have an mtime older than <approxidate>",
          args: { name: "approxidate", isOptional: true },
          requiresSeparator: true,
        },
        {
          name: "--window",
          description: "Limit pack window by objects",
          args: { name: "n" },
        },
        {
          name: "--depth",
          description:
            "Maximum length of delta chain allowed in the resulting pack",
          args: { name: "n" },
        },
        {
          name: "--window-memory",
          description:
            "Limit pack window by memory in addition to object limit",
          args: { name: "n" },
        },
        {
          name: "--max-pack-size",
          description:
            "In unusual scenarios, you may not be able to create files larger than a certain size on your filesystem, and this option can be used to tell the command to split the output packfile into multiple independent packfiles, each not larger than the given size",
          args: { name: "n" },
        },
        {
          name: "--honor-pack-keep",
          description:
            "This flag causes an object already in a local pack that has a .keep file to be ignored, even if it would have otherwise been packed",
        },
        {
          name: "--keep-pack",
          description:
            "This flag causes an object already in the given pack to be ignored, even if it would have otherwise been packed",
          args: { name: "pack-name" },
        },
        {
          name: "--incremental",
          description:
            "This flag causes an object already in a pack to be ignored even if it would have otherwise been packed",
        },
        {
          name: "--local",
          description:
            "This flag causes an object that is borrowed from an alternate object store to be ignored even if it would have otherwise been packed",
        },
        {
          name: "--non-empty",
          description:
            "Only create a packed archive if it would contain at least one object",
        },
        {
          name: "--progress",
          description:
            "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified",
        },
        {
          name: "--all-progress",
          description:
            "When --stdout is specified then progress report is displayed during the object count and compression phases but inhibited during the write-out phase",
        },
        {
          name: "--all-progress-implied",
          description: "Similar to --all-progress when progress meter is shown",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "This flag makes the command not to report its progress on the standard error stream",
        },
        {
          name: "--no-reuse-delta",
          description:
            "When creating a packed archive in a repository that has existing packs, the command reuses existing deltas",
        },
        {
          name: "--no-reuse-object",
          description:
            "This flag tells the command not to reuse existing object data at all, including non deltified object, forcing recompression of everything",
        },
        {
          name: "--compression",
          description:
            "Specifies compression level for newly-compressed data in the generated pack",
          args: { name: "n" },
        },
        {
          name: "--sparse",
          description:
            'Toggle the "sparse" algorithm to determine which objects to include in the pack, when combined with the "--revs" option',
        },
        { name: "--no-sparse", description: "Negate --sparse" },
        {
          name: "--thin",
          description:
            'Create a "thin" pack by omitting the common objects between a sender and a receiver in order to reduce network transfer',
        },
        {
          name: "--shallow",
          description:
            "Optimize a pack that will be provided to a client with a shallow repository",
        },
        {
          name: "--delta-base-offset",
          description:
            "A packed archive can express the base object of a delta as either a 20-byte object name or as an offset in the stream, but ancient versions of Git don't understand the latter",
        },
        {
          name: "--threads",
          description:
            "Specifies the number of threads to spawn when searching for best delta matches",
          args: { name: "n" },
        },
        {
          name: "--index-version",
          description:
            "Write the pack index file in the specified idx format version",
          args: { name: "version" },
        },
        {
          name: "--keep-true-parents",
          description:
            "With this option, parents that are hidden by grafts are packed nevertheless",
        },
        {
          name: "--filter",
          description:
            "Omits certain objects (usually blobs) from the resulting packfile",
          args: { name: "filter-spec" },
        },
        {
          name: "--no-filter",
          description: "Turns off any previous --filter= argument",
        },
        {
          name: "--missing",
          description:
            'A debug option to help with future "partial clone" development',
          args: { name: "missing-action" },
        },
        {
          name: "--exclude-promisor-objects",
          description:
            "Omit objects that are known to be in the promisor remote",
        },
        {
          name: "--keep-unreachable",
          description:
            "Objects unreachable from the refs in packs named with --unpacked= option are added to the resulting pack, in addition to the reachable objects that are not in packs marked with *.keep files",
        },
        {
          name: "--pack-loose-unreachable",
          description:
            "Pack unreachable loose objects (and their loose counterparts removed)",
        },
        {
          name: "--unpack-unreachable",
          description: "Keep unreachable objects in loose form",
          args: { name: "time", isOptional: true },
          requiresSeparator: true,
        },
        {
          name: "--delta-islands",
          description: 'Restrict delta matches based on "islands"',
        },
        {
          name: "--name-hash-version",
          description:
            "While performing delta compression, Git groups objects that may be similar based on heuristics using the path to that object",
          args: { name: "n" },
        },
        {
          name: "--path-walk",
          description:
            "Perform compression by first organizing objects by path, then a second pass that compresses across paths as normal",
        },
        { name: "--reuse-delta", description: "Reuse existing deltas" },
        { name: "--reuse-object", description: "Reuse existing objects" },
        {
          name: "--reflog",
          description: "Include objects referred by reflog entries",
        },
        {
          name: "--indexed-objects",
          description: "Include objects referred to by the index",
        },
        {
          name: "--use-bitmap-index",
          description:
            "Use a bitmap index if available to speed up counting objects",
        },
        {
          name: "--write-bitmap-index",
          description: "Write a bitmap index together with the pack index",
        },
        {
          name: "--exclude-promisor-objects-best-effort",
          description: "Implies --missing=allow-any",
        },
        {
          name: "--uri-protocol",
          description:
            "Exclude any configured uploadpack.blobpackfileuri with this protocol",
          args: { name: "protocol" },
        },
      ],
    },
    {
      name: "pack-redundant",
      description:
        "Find redundant pack files (deprecated and scheduled for removal: use git gc)",
      deprecated: true,
      args: {
        name: "pack-file",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: "--i-still-use-this",
          description:
            "Acknowledge that git pack-redundant is deprecated and run it anyway",
        },
        { name: "--all", description: "Processes all packs" },
        {
          name: "--alt-odb",
          description:
            "Don't require objects present in packs from alternate object database (odb) directories to be present in local packs",
        },
        { name: "--verbose", description: "Outputs some statistics to stderr" },
      ],
    },
    {
      name: "pack-refs",
      description: "Pack heads and tags for efficient repository access",
      options: [
        {
          name: "--all",
          description:
            "Pack all refs, not only tags and refs that are already packed",
        },
        {
          name: "--no-prune",
          description: "Do not remove the loose refs after packing them",
        },
        {
          name: "--auto",
          description:
            "Pack refs as needed depending on the current state of the ref database",
        },
        {
          name: "--include",
          description: "Pack refs based on a glob(7) pattern",
          args: { name: "pattern" },
        },
        {
          name: "--exclude",
          description: "Do not pack refs matching the given glob(7) pattern",
          args: { name: "pattern" },
        },
      ],
    },
    {
      name: "patch-id",
      description: "Compute unique IDs for patches",
      options: [
        {
          name: "--verbatim",
          description:
            "Calculate the patch ID of the input as it is given, do not strip any whitespace",
        },
        {
          name: "--stable",
          description: 'Use a "stable" sum of hashes as the patch ID',
        },
        {
          name: "--unstable",
          description: 'Use an "unstable" hash as the patch ID',
        },
      ],
    },
    {
      name: "prune",
      description: "Prune all unreachable objects from the object database",
      args: { name: "head", isOptional: true, isVariadic: true },
      options: [
        {
          name: ["-n", "--dry-run"],
          description:
            "Do not remove anything; just report what it would remove",
        },
        {
          name: ["-v", "--verbose"],
          description: "Report all removed objects",
        },
        { name: "--progress", description: "Show progress" },
        {
          name: "--expire",
          description: "Only expire loose objects older than <time>",
          args: { name: "time" },
        },
        {
          name: "--exclude-promisor-objects",
          description: "Limit traversal to objects outside promisor packfiles",
        },
      ],
    },
    {
      name: "prune-packed",
      description: "Remove extra objects that are already in pack files",
      options: [
        {
          name: ["-n", "--dry-run"],
          description:
            "Don't actually remove any objects, only show those that would have been removed",
        },
        {
          name: ["-q", "--quiet"],
          description: "Squelch the progress indicator",
        },
      ],
    },
    {
      name: "quiltimport",
      description: "Applies a quilt patchset onto the current branch",
      options: [
        {
          name: ["-n", "--dry-run"],
          description:
            "Walk through the patches in the series and warn if we cannot find all of the necessary information to commit a patch",
        },
        {
          name: "--patches",
          description: "The directory to find the quilt patches",
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--series",
          description: "The quilt series file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--keep-non-patch",
          description: "Pass -b flag to 'git mailinfo' (see git-mailinfo(1))",
        },
      ],
    },
    {
      name: "read-tree",
      description: "Reads tree information into the index",
      options: [
        { name: "-m", description: "Perform a merge, not just a read" },
        {
          name: "--reset",
          description:
            "Same as -m, except that unmerged entries are discarded instead of failing",
        },
        {
          name: "-u",
          description:
            "After a successful merge, update the files in the work tree with the result of the merge",
        },
        {
          name: "-i",
          description: "Don't check the working tree after merging",
        },
        {
          name: ["-n", "--dry-run"],
          description:
            "Check if the command would error out, without updating the index or the files in the working tree for real",
        },
        {
          name: ["-v", "--verbose"],
          description: "Show the progress of checking files out",
        },
        {
          name: "--trivial",
          description:
            "Restrict three-way merge by 'git read-tree' to happen only if there is no file-level merging required, instead of resolving merge for trivial cases and leaving conflicting files unresolved in the index",
        },
        {
          name: "--aggressive",
          description: "3-way merge in presence of adds and removes",
        },
        {
          name: "--prefix",
          description:
            "Keep the current index contents, and read the contents of the named tree-ish under the directory at <prefix>",
          args: { name: "prefix" },
        },
        {
          name: "--index-output",
          description:
            "Instead of writing the results out to $GIT_INDEX_FILE, write the resulting index in the named file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--recurse-submodules",
          description:
            "Using --recurse-submodules will update the content of all active submodules according to the commit recorded in the superproject by calling read-tree recursively, also setting the submodules' HEAD to be detached at that commit",
        },
        {
          name: "--no-recurse-submodules",
          description: "Negate --recurse-submodules",
        },
        {
          name: "--no-sparse-checkout",
          description:
            "Disable sparse checkout support even if core.sparseCheckout is true",
        },
        {
          name: "--empty",
          description:
            "Instead of reading tree object(s) into the index, just empty it",
        },
        {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages",
        },
        { name: "--super-prefix", description: "Option --super-prefix" },
        {
          name: "--exclude-per-directory",
          description: "Allow explicitly ignored files to be overwritten",
          args: { name: "gitignore" },
        },
        { name: "--debug-unpack", description: "Debug unpack-trees" },
      ],
      args: {
        name: "tree-ish",
        isOptional: true,
        isVariadic: true,
        generators: gitGenerators.treeish,
      },
    },
    {
      name: "receive-pack",
      description: "Receive what is pushed into the repository",
      hidden: true,
      args: { name: "git-dir", template: "folders" },
      options: [
        {
          name: "--http-backend-info-refs",
          description:
            "Used by git-http-backend(1) to serve up $GIT_URL/info/refs?service=git-receive-pack requests",
        },
        {
          name: "--skip-connectivity-check",
          description:
            "Bypasses the connectivity checks that validate the existence of all objects in the transitive closure of reachable objects",
        },
        { name: ["-q", "--quiet"], description: "Quiet" },
        {
          name: "--advertise-refs",
          description: "Alias of --http-backend-info-refs",
        },
      ],
    },
    {
      name: "repack",
      description: "Pack unpacked objects in a repository",
      options: [
        {
          name: "-a",
          description:
            "Instead of incrementally packing the unpacked objects, pack everything referenced into a single pack",
        },
        { name: "-A", description: "Same as -a, unless -d is used" },
        {
          name: "-d",
          description:
            "After packing, if the newly created packs make some existing packs redundant, remove the redundant packs",
        },
        { name: "--cruft", description: "Same as -a, unless -d is used" },
        {
          name: "--cruft-expiration",
          description:
            "Expire unreachable objects older than <approxidate> immediately instead of waiting for the next git gc invocation",
          args: { name: "approxidate" },
        },
        {
          name: "--max-cruft-size",
          description: "Override --max-pack-size for cruft packs",
          args: { name: "n" },
        },
        {
          name: "--combine-cruft-below-size",
          description:
            'When generating cruft packs without pruning, only repack existing cruft packs whose size is strictly less than <n> bytes, which can optionally be suffixed with "k", "m", or "g"',
          args: { name: "n" },
        },
        {
          name: "--expire-to",
          description:
            "Write a cruft pack containing pruned objects (if any) to the directory <dir>",
          args: { name: "dir", template: "folders" },
        },
        {
          name: ["-l", "--local"],
          description: "Pass the --local option to 'git pack-objects'",
        },
        {
          name: "-f",
          description:
            "Pass the --no-reuse-delta option to git-pack-objects, see git-pack-objects(1)",
        },
        {
          name: "-F",
          description:
            "Pass the --no-reuse-object option to git-pack-objects, see git-pack-objects(1)",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Show no progress over the standard error stream and pass the -q option to 'git pack-objects'",
        },
        {
          name: "-n",
          description:
            "Do not update the server information with 'git update-server-info'",
        },
        {
          name: "--window",
          description: "Size of the window used for delta compression",
          args: { name: "n" },
        },
        {
          name: "--depth",
          description: "Limits the maximum delta depth",
          args: { name: "n" },
        },
        {
          name: "--threads",
          description: "Limits the maximum number of threads",
          args: { name: "n" },
        },
        {
          name: "--window-memory",
          description:
            "Same as the above, but limit memory size instead of entries count",
          args: { name: "n" },
        },
        {
          name: "--max-pack-size",
          description: "Maximum size of each output pack file",
          args: { name: "n" },
        },
        {
          name: "--filter",
          description:
            "Remove objects matching the filter specification from the resulting packfile and put them into a separate packfile",
          args: { name: "filter-spec" },
        },
        {
          name: "--filter-to",
          description:
            "Write the pack containing filtered out objects to the directory <dir>",
          args: { name: "dir", template: "folders" },
        },
        {
          name: "--drop-filtered",
          description:
            "Delete the local objects that match the --filter specification instead of keeping them in a separate packfile, reclaiming the disk space they occupy",
        },
        {
          name: "--dry-run",
          description: "Only meaningful with --drop-filtered",
        },
        {
          name: ["-b", "--write-bitmap-index"],
          description:
            "Write a reachability bitmap index as part of the repack",
        },
        {
          name: "--pack-kept-objects",
          description: "Include objects in .keep files when repacking",
        },
        {
          name: "--keep-pack",
          description: "Exclude the given pack from repacking",
          args: { name: "pack-name" },
        },
        {
          name: "--unpack-unreachable",
          description:
            "When loosening unreachable objects, do not bother loosening any objects older than <when>",
          requiresSeparator: true,
          args: {
            name: "when",
            description: "An approxidate, such as 2.weeks.ago or now",
            suggestions: ["now"],
          },
        },
        {
          name: ["-k", "--keep-unreachable"],
          description:
            "When used with -ad, any unreachable objects from existing packs will be appended to the end of the packfile instead of being removed",
        },
        {
          name: ["-i", "--delta-islands"],
          description:
            "Pass the --delta-islands option to git-pack-objects, see git-pack-objects(1)",
        },
        {
          name: ["-g", "--geometric"],
          description:
            "Arrange resulting pack structure so that each successive pack contains at least <factor> times the number of objects as the next-largest pack",
          args: { name: "factor" },
        },
        {
          name: "-m",
          description:
            "Write a multi-pack index (see git-multi-pack-index(1)) containing the non-redundant packs, in the default mode",
        },
        {
          name: "--write-midx",
          description:
            "Write a multi-pack index (see git-multi-pack-index(1)) containing the non-redundant packs",
          requiresSeparator: true,
          args: {
            name: "mode",
            isOptional: true,
            suggestions: ["default", "incremental"],
          },
        },
        {
          name: "--name-hash-version",
          description:
            "Provide this argument to the underlying git pack-objects process",
          args: { name: "n" },
        },
        {
          name: "--path-walk",
          description:
            "Pass the --path-walk option to the underlying git pack-objects process",
        },
      ],
    },
    {
      name: "replace",
      description: "Create, list, delete refs to replace objects",
      args: [
        { name: "object", isOptional: true, generators: gitGenerators.revs },
        {
          name: "replacement",
          isOptional: true,
          generators: gitGenerators.revs,
        },
      ],
      options: [
        {
          name: ["-f", "--force"],
          description:
            "If an existing replace ref for the same object exists, it will be overwritten (instead of failing)",
        },
        {
          name: ["-d", "--delete"],
          description: "Delete existing replace refs for the given objects",
        },
        {
          name: ["-e", "--edit"],
          description: "Edit an object's content interactively",
          args: { name: "object" },
        },
        {
          name: "--raw",
          description:
            "When editing, provide the raw object contents rather than pretty-printed ones",
        },
        {
          name: ["-g", "--graft"],
          description: "Create a graft commit",
          args: { name: "commit", generators: gitGenerators.commits },
        },
        {
          name: "--convert-graft-file",
          description:
            "Creates graft commits for all entries in $GIT_DIR/info/grafts and deletes that file upon success",
        },
        {
          name: ["-l", "--list"],
          description:
            "List replace refs for objects that match the given pattern (or all if no pattern is given)",
          args: { name: "pattern", isOptional: true },
        },
        {
          name: "--format",
          description:
            "When listing, use the specified <format>, which can be one of 'short', 'medium' and 'long'",
          args: { name: "format" },
        },
      ],
    },
    {
      name: "request-pull",
      description: "Generates a summary of pending changes",
      args: [
        { name: "start", generators: gitGenerators.revs },
        { name: "URL" },
        { name: "end", isOptional: true, generators: gitGenerators.revs },
      ],
      options: [
        { name: "-p", description: "Include patch text in the output" },
      ],
    },
    {
      name: "rerere",
      description: "Reuse recorded resolution of conflicted merges",
      subcommands: [
        {
          name: "clear",
          description:
            "Reset the metadata used by rerere if a merge resolution is to be aborted",
        },
        {
          name: "forget",
          description:
            "Reset the conflict resolutions which rerere has recorded for the current conflicts in paths that match <pathspec>",
          args: { name: "pathspec", isVariadic: true, template: "filepaths" },
        },
        {
          name: "diff",
          description: "Display diffs for the current state of the resolution",
        },
        {
          name: "status",
          description:
            "Print paths with conflicts whose merge resolution rerere will record",
        },
        {
          name: "remaining",
          description:
            "Print paths with conflicts that have not been autoresolved by rerere",
        },
        {
          name: "gc",
          description:
            "Prune records of conflicted merges that occurred a long time ago",
        },
      ],
      options: [
        {
          name: "--rerere-autoupdate",
          description: "Register clean resolutions in index",
        },
      ],
    },
    {
      name: "rev-list",
      description: "Lists commit objects in reverse chronological order",
      args: [
        { name: "commit", generators: gitGenerators.commits },
        {
          name: "path",
          isOptional: true,
          isVariadic: true,
          template: "filepaths",
        },
      ],
      options: withShared(
        [],
        [...revListObjectOptions, ...revListOptions, ...prettyOptions],
        [
          "--no-notes",
          "--no-standard-notes",
          "--notes",
          "--show-notes",
          "--show-notes-by-default",
          "--standard-notes",
        ]
      ),
    },
    {
      name: "rev-parse",
      description: "Pick out and massage parameters",
      args: {
        name: "arg",
        isOptional: true,
        isVariadic: true,
        generators: gitGenerators.revs,
      },
      options: [
        {
          name: "--parseopt",
          description:
            "Use 'git rev-parse' in option parsing mode (see PARSEOPT section below)",
        },
        {
          name: "--sq-quote",
          description:
            "Use 'git rev-parse' in shell quoting mode (see SQ-QUOTE section below)",
        },
        {
          name: "--keep-dashdash",
          description: "Only meaningful in --parseopt mode",
        },
        {
          name: "--stop-at-non-option",
          description: "Only meaningful in --parseopt mode",
        },
        {
          name: "--stuck-long",
          description: "Only meaningful in --parseopt mode",
        },
        {
          name: "--revs-only",
          description:
            "Do not output flags and parameters not meant for 'git rev-list' command",
        },
        {
          name: "--no-revs",
          description:
            "Do not output flags and parameters meant for 'git rev-list' command",
        },
        { name: "--flags", description: "Do not output non-flag parameters" },
        { name: "--no-flags", description: "Do not output flag parameters" },
        {
          name: "--default",
          description:
            "If there is no parameter given by the user, use <arg> instead",
          args: { name: "arg" },
        },
        {
          name: "--prefix",
          description:
            "Behave as if 'git rev-parse' was invoked from the <arg> subdirectory of the working tree",
          args: { name: "arg" },
        },
        {
          name: "--verify",
          description:
            "Verify that exactly one parameter is provided, and that it can be turned into a raw 20-byte SHA-1 that can be used to access the object database",
        },
        {
          name: ["-q", "--quiet"],
          description: "Only meaningful in --verify mode",
        },
        {
          name: "--sq",
          description:
            "Usually the output is made one line per flag and parameter",
        },
        {
          name: "--short",
          description:
            "Same as --verify but shortens the object name to a unique prefix with at least length characters",
          requiresSeparator: true,
          args: { name: "length", isOptional: true },
        },
        {
          name: "--not",
          description:
            "When showing object names, prefix them with '^' and strip '^' prefix from the object names that already have one",
        },
        {
          name: "--abbrev-ref",
          description: "A non-ambiguous short name of the objects name",
          requiresSeparator: true,
          args: { isOptional: true, suggestions: ["strict", "loose"] },
        },
        {
          name: "--symbolic",
          description:
            "Usually the object names are output in SHA-1 form (with possible '^' prefix); this option makes them output in a form as close to the original input as possible",
        },
        {
          name: "--symbolic-full-name",
          description:
            'This is similar to --symbolic, but it omits input that are not refs (i.e. branch or tag names; or more explicitly disambiguating "heads/master" form, when you want to name the "master" branch when there is an unfortunately named tag "master"), and shows them as full refnames (e.g. "refs/heads/master")',
        },
        {
          name: "--output-object-format",
          description:
            "Allow oids to be input from any object format that the current repository supports",
          args: { suggestions: ["sha1", "sha256", "storage"] },
        },
        { name: "--all", description: "Show all refs found in refs/" },
        {
          name: "--branches",
          description:
            "Show all branches, tags, or remote-tracking branches, respectively (i.e., refs found in refs/heads, refs/tags, or refs/remotes, respectively)",
          requiresSeparator: true,
          args: { name: "pattern", isOptional: true },
        },
        {
          name: "--tags",
          description:
            "Show all branches, tags, or remote-tracking branches, respectively (i.e., refs found in refs/heads, refs/tags, or refs/remotes, respectively)",
          requiresSeparator: true,
          args: { name: "pattern", isOptional: true },
        },
        {
          name: "--remotes",
          description:
            "Show all branches, tags, or remote-tracking branches, respectively (i.e., refs found in refs/heads, refs/tags, or refs/remotes, respectively)",
          requiresSeparator: true,
          args: { name: "pattern", isOptional: true },
        },
        {
          name: "--glob",
          description: "Show all refs matching the shell glob pattern pattern",
          args: { name: "pattern" },
        },
        {
          name: "--exclude",
          description:
            "Do not include refs matching '<glob-pattern>' that the next --all, --branches, --tags, --remotes, or --glob would otherwise consider",
          args: { name: "glob-pattern" },
        },
        {
          name: "--exclude-hidden",
          description:
            "Do not include refs that would be hidden by git-fetch, git-receive-pack or git-upload-pack by consulting the appropriate fetch.hideRefs, receive.hideRefs or uploadpack.hideRefs configuration along with transfer.hideRefs (see git-config(1))",
          args: { suggestions: ["fetch", "receive", "uploadpack"] },
        },
        {
          name: "--disambiguate",
          description:
            "Show every object whose name begins with the given prefix",
          args: { name: "prefix" },
        },
        {
          name: "--local-env-vars",
          description:
            "List the GIT_* environment variables that are local to the repository (e.g. GIT_DIR or GIT_WORK_TREE, but not GIT_EDITOR)",
        },
        {
          name: "--path-format",
          description: "Controls the behavior of certain other options",
          args: { suggestions: ["absolute", "relative"] },
        },
        { name: "--git-dir", description: "Show $GIT_DIR if defined" },
        {
          name: "--git-common-dir",
          description: "Show $GIT_COMMON_DIR if defined, else $GIT_DIR",
        },
        {
          name: "--resolve-git-dir",
          description:
            "Check if <path> is a valid repository or a gitfile that points at a valid repository, and print the location of the repository",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--git-path",
          description:
            'Resolve "$GIT_DIR/<path>" and takes other path relocation variables such as $GIT_OBJECT_DIRECTORY, $GIT_INDEX_FILE... into account',
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--show-toplevel",
          description:
            "Show the (by default, absolute) path of the top-level directory of the working tree",
        },
        {
          name: "--show-superproject-working-tree",
          description:
            "Show the absolute path of the root of the superproject's working tree (if exists) that uses the current repository as its submodule",
        },
        {
          name: "--shared-index-path",
          description:
            "Show the path to the shared index file in split index mode, or empty if not in split-index mode",
        },
        {
          name: "--absolute-git-dir",
          description:
            "Like --git-dir, but its output is always the canonicalized absolute path",
        },
        {
          name: "--is-inside-git-dir",
          description:
            'When the current working directory is below the repository directory print "true", otherwise "false"',
        },
        {
          name: "--is-inside-work-tree",
          description:
            'When the current working directory is inside the work tree of the repository print "true", otherwise "false"',
        },
        {
          name: "--is-bare-repository",
          description:
            'When the repository is bare print "true", otherwise "false"',
        },
        {
          name: "--is-shallow-repository",
          description:
            'When the repository is shallow print "true", otherwise "false"',
        },
        {
          name: "--show-cdup",
          description:
            'When the command is invoked from a subdirectory, show the path of the top-level directory relative to the current directory (typically a sequence of "../", or an empty string)',
        },
        {
          name: "--show-prefix",
          description:
            "When the command is invoked from a subdirectory, show the path of the current directory relative to the top-level directory",
        },
        {
          name: "--show-object-format",
          description:
            "Show the object format (hash algorithm) used for the repository for storage inside the .git directory, input, output, or compatibility",
          requiresSeparator: true,
          args: {
            isOptional: true,
            suggestions: ["storage", "input", "output", "compat"],
          },
        },
        {
          name: "--show-ref-format",
          description:
            "Show the reference storage format used for the repository",
        },
        {
          name: "--since",
          description:
            "Parse the date string, and output the corresponding --max-age= parameter for 'git rev-list'",
          args: { name: "datestring" },
        },
        {
          name: "--after",
          description:
            "Parse the date string, and output the corresponding --max-age= parameter for 'git rev-list'",
          args: { name: "datestring" },
        },
        {
          name: "--until",
          description:
            "Parse the date string, and output the corresponding --min-age= parameter for 'git rev-list'",
          args: { name: "datestring" },
        },
        {
          name: "--before",
          description:
            "Parse the date string, and output the corresponding --min-age= parameter for 'git rev-list'",
          args: { name: "datestring" },
        },
      ],
    },
    {
      name: "send-email",
      description: "Send a collection of patches as emails",
      options: [
        {
          name: "--annotate",
          description: "Review and edit each patch you're about to send",
        },
        {
          name: "--bcc",
          description: "Specify a Bcc: value for each email",
          args: { name: "address" },
        },
        {
          name: "--cc",
          description: "Specify a starting Cc: value for each email",
          args: { name: "address" },
        },
        {
          name: "--compose",
          description:
            "Invoke a text editor (see GIT_EDITOR in git-var(1)) to edit an introductory message for the patch series",
        },
        {
          name: "--from",
          description: "Specify the sender of the emails",
          args: { name: "address" },
        },
        {
          name: "--reply-to",
          description:
            "Specify the address where replies from recipients should go to",
          args: { name: "address" },
        },
        {
          name: "--in-reply-to",
          description:
            "Make the first mail (or all the mails with --no-thread) appear as a reply to the given Message-ID, which avoids breaking threads to provide a new patch series",
          args: { name: "identifier" },
        },
        {
          name: "--outlook-id-fix",
          description:
            "Microsoft Outlook SMTP servers discard the Message-ID sent via email and assign a new random Message-ID, thus breaking threads",
        },
        { name: "--no-outlook-id-fix", description: "Negate --outlook-id-fix" },
        {
          name: "--subject",
          description: "Specify the initial subject of the email thread",
          args: { name: "string" },
        },
        {
          name: "--to",
          description: "Specify the primary recipient of the emails generated",
          args: { name: "address" },
        },
        {
          name: "--8bit-encoding",
          description:
            "When encountering a non-ASCII message or subject that does not declare its encoding, add headers/quoting to indicate it is encoded in <encoding>",
          args: { name: "encoding" },
        },
        {
          name: "--compose-encoding",
          description: "Specify encoding of compose message",
          args: { name: "encoding" },
        },
        {
          name: "--transfer-encoding",
          description:
            "Specify the transfer encoding to be used to send the message over SMTP",
          args: {
            suggestions: ["7bit", "8bit", "quoted-printable", "base64", "auto"],
          },
        },
        {
          name: "--xmailer",
          description: "Add (or prevent adding) the X-Mailer: header",
        },
        { name: "--no-xmailer", description: "Negate --xmailer" },
        {
          name: "--envelope-sender",
          description: "Specify the envelope sender used to send the emails",
          args: { name: "address" },
        },
        {
          name: "--sendmail-cmd",
          description: "Specify a command to run to send the email",
          args: { name: "command" },
        },
        {
          name: "--smtp-encryption",
          description:
            "Specify in what way encrypting begins for the SMTP connection",
          args: { name: "encryption" },
        },
        {
          name: "--smtp-domain",
          description:
            "Specify the Fully Qualified Domain Name (FQDN) used in the HELO/EHLO command to the SMTP server",
          args: { name: "FQDN" },
        },
        {
          name: "--smtp-auth",
          description:
            "Whitespace-separated list of allowed SMTP-AUTH mechanisms",
          args: { name: "mechanisms" },
        },
        {
          name: "--smtp-pass",
          description: "Password for SMTP-AUTH",
          requiresSeparator: true,
          args: { name: "password", isOptional: true },
        },
        { name: "--no-smtp-auth", description: "Disable SMTP authentication" },
        {
          name: "--smtp-server",
          description:
            "Specify the outgoing SMTP server to use (e.g. smtp.example.com or a raw IP address)",
          args: { name: "host" },
        },
        {
          name: "--smtp-server-port",
          description:
            "Specify a port different from the default port (SMTP servers typically listen to smtp port 25, but may also listen to submission port 587, or the common SSL smtp port 465); symbolic port names (e.g. submission instead of 587) are also accepted",
          args: { name: "port" },
        },
        {
          name: "--smtp-server-option",
          description: "Specify the outgoing SMTP server option to use",
          args: { name: "option" },
        },
        {
          name: "--smtp-ssl",
          description: "Legacy alias for --smtp-encryption ssl",
        },
        {
          name: "--smtp-ssl-cert-path",
          description:
            "Path to a store of trusted CA certificates for SMTP SSL/TLS certificate validation (either a directory that has been processed by c_rehash, or a single file containing one or more PEM format certificates concatenated together: see the description of the -CAfile <file> and the -CApath <dir> options of https://docs.openssl.org/master/man1/openssl-verify/ [OpenSSL's verify(1) manual page] for more information on these)",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--smtp-ssl-client-cert",
          description:
            "Path to the client certificate file to present if requested by the server",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--smtp-ssl-client-key",
          description:
            "Path to the client private key file that corresponds to the client certificate",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--smtp-user",
          description: "Username for SMTP-AUTH",
          args: { name: "user" },
        },
        {
          name: "--smtp-debug",
          description: "Enable (1) or disable (0) debug output",
          args: { suggestions: ["0", "1"] },
        },
        {
          name: "--imap-sent-folder",
          description:
            "Some email providers (e.g. iCloud) do not send a copy of the emails sent using SMTP to the Sent folder or similar in your mailbox",
          args: { name: "folder" },
        },
        {
          name: "--use-imap-only",
          description:
            "If this is set, all emails will only be copied to the IMAP folder specified with --imap-sent-folder or sendemail.imapSentFolder and will not be sent to the recipients",
        },
        { name: "--no-use-imap-only", description: "Negate --use-imap-only" },
        {
          name: "--batch-size",
          description:
            "Some email servers (e.g. smtp.163.com) limit the number of emails to be sent per session (connection) and this will lead to a failure when sending many messages",
          args: { name: "num" },
        },
        {
          name: "--relogin-delay",
          description:
            "Waiting <int> seconds before reconnecting to SMTP server",
          args: { name: "int" },
        },
        {
          name: ["--no-to", "--no-cc", "--no-bcc"],
          description:
            "Clear any list of To:, Cc:, Bcc: addresses previously set via config",
        },
        {
          name: "--no-identity",
          description:
            "Clear the previously read value of sendemail.identity set via config, if any",
        },
        {
          name: "--to-cmd",
          description:
            "Specify a command to execute once per patch file which should generate patch file specific To: entries",
          args: { name: "command" },
        },
        {
          name: "--cc-cmd",
          description:
            "Specify a command to execute once per patch file which should generate patch file specific Cc: entries",
          args: { name: "command" },
        },
        {
          name: "--header-cmd",
          description:
            "Specify a command that is executed once per outgoing message and output RFC 2822 style header lines to be inserted into them",
          args: { name: "command" },
        },
        {
          name: "--no-header-cmd",
          description: "Disable any header command in use",
        },
        {
          name: "--chain-reply-to",
          description:
            "If this is set, each email will be sent as a reply to the previous email sent",
        },
        { name: "--no-chain-reply-to", description: "Negate --chain-reply-to" },
        {
          name: "--identity",
          description: "A configuration identity",
          args: { name: "identity" },
        },
        {
          name: "--signed-off-by-cc",
          description:
            "If this is set, add emails found in the Signed-off-by trailer or Cc: lines to the cc list",
        },
        {
          name: "--no-signed-off-by-cc",
          description: "Negate --signed-off-by-cc",
        },
        {
          name: "--cc-cover",
          description:
            "If this is set, emails found in Cc: headers in the first patch of the series (typically the cover letter) are added to the cc list for each email set",
        },
        { name: "--no-cc-cover", description: "Negate --cc-cover" },
        {
          name: "--to-cover",
          description:
            "If this is set, emails found in To: headers in the first patch of the series (typically the cover letter) are added to the to list for each email set",
        },
        { name: "--no-to-cover", description: "Negate --to-cover" },
        {
          name: "--suppress-cc",
          description:
            "Specify an additional category of recipients to suppress the auto-cc of",
          args: { name: "category" },
        },
        {
          name: "--suppress-from",
          description:
            "If this is set, do not add the From: address to the Cc: list",
        },
        { name: "--no-suppress-from", description: "Negate --suppress-from" },
        {
          name: "--thread",
          description:
            "If this is set, the In-Reply-To and References headers will be added to each email sent",
        },
        { name: "--no-thread", description: "Negate --thread" },
        {
          name: "--mailmap",
          description:
            "Use the mailmap file (see gitmailmap(5)) to map all addresses to their canonical real name and email address",
        },
        { name: "--no-mailmap", description: "Negate --mailmap" },
        {
          name: "--confirm",
          description: "Confirm just before sending",
          args: { name: "mode" },
        },
        {
          name: "--dry-run",
          description: "Do everything except actually send the emails",
        },
        {
          name: "--format-patch",
          description:
            "When an argument may be understood either as a reference or as a file name, choose to understand it as a format-patch argument (--format-patch) or as a file name (--no-format-patch)",
        },
        { name: "--no-format-patch", description: "Negate --format-patch" },
        { name: "--quiet", description: "Make git send-email less verbose" },
        { name: "--validate", description: "Perform sanity checks on patches" },
        { name: "--no-validate", description: "Negate --validate" },
        {
          name: "--force",
          description: "Send emails even if safety checks would prevent it",
        },
        {
          name: "--dump-aliases",
          description:
            "Instead of the normal operation, dump the shorthand alias names from the configured alias file(s), one per line in alphabetical order",
        },
        {
          name: "--translate-aliases",
          description:
            "Instead of the normal operation, read from standard input and interpret each line as an email alias",
        },
      ],
    },
    {
      name: "send-pack",
      description: "Push objects over Git protocol to another repository",
      args: { name: "directory", template: "folders" },
      options: [
        {
          name: "--receive-pack",
          description:
            "Path to the 'git-receive-pack' program on the remote end",
          args: { name: "git-receive-pack" },
        },
        {
          name: "--exec",
          description: "Same as --receive-pack=<git-receive-pack>",
          args: { name: "git-receive-pack" },
        },
        {
          name: "--all",
          description:
            "Instead of explicitly specifying which refs to update, update all heads that locally exist",
        },
        {
          name: "--stdin",
          description: "Take the list of refs from stdin, one per line",
        },
        {
          name: ["-n", "--dry-run"],
          description: "Do everything except actually send the updates",
        },
        { name: ["-f", "--force"], description: "Force updates" },
        { name: ["-v", "--verbose"], description: "Run verbosely" },
        {
          name: "--thin",
          description:
            'Send a "thin" pack, which records objects in deltified form based on objects not included in the pack to reduce network traffic',
        },
        {
          name: "--atomic",
          description: "Use an atomic transaction for updating the refs",
        },
        {
          name: "--signed",
          description:
            "GPG-sign the push request to update refs on the receiving side, to allow it to be checked by the hooks and/or be logged",
          requiresSeparator: true,
          args: {
            isOptional: true,
            suggestions: ["true", "false", "if-asked"],
          },
        },
        { name: "--no-signed", description: "Negate --signed" },
        {
          name: "--push-option",
          description:
            "Pass the specified string as a push option for consumption by hooks on the server side",
          args: { name: "string" },
        },
        { name: ["-q", "--quiet"], description: "Option --quiet" },
        {
          name: "--remote",
          description: "Remote name",
          args: { name: "remote", generators: gitGenerators.remotes },
        },
        { name: "--mirror", description: "Mirror all refs" },
        { name: "--progress", description: "Force progress reporting" },
        { name: "--stateless-rpc", description: "Use stateless RPC protocol" },
        {
          name: "--helper-status",
          description: "Print status from remote helper",
        },
        {
          name: "--force-with-lease",
          description: "Require old value of ref to be at this value",
          requiresSeparator: true,
          args: { name: "<refname>:<expect>", isOptional: true },
        },
      ],
    },
    {
      name: "shell",
      description: "Restricted login shell for Git-only SSH access",
      hidden: true,
      options: [
        {
          name: "-c",
          description:
            "Run one allowed command (git receive-pack, git upload-pack, git upload-archive, cvs server or a git-shell-commands entry) and exit",
          args: { name: "command" },
        },
      ],
    },
    {
      name: "show-branch",
      description: "Show branches and their commits",
      args: {
        name: "rev|glob",
        isOptional: true,
        isVariadic: true,
        generators: gitGenerators.revs,
      },
      options: [
        {
          name: ["-r", "--remotes"],
          description: "Show the remote-tracking branches",
        },
        {
          name: ["-a", "--all"],
          description: "Show both remote-tracking branches and local branches",
        },
        {
          name: "--current",
          description:
            "With this option, the command includes the current branch in the list of revs to be shown when it is not given on the command line",
        },
        {
          name: "--topo-order",
          description: "Show commits in topological order",
        },
        {
          name: "--date-order",
          description:
            "Topologically sort, maintaining date order where possible",
        },
        {
          name: "--sparse",
          description: "Show merges reachable from only one tip",
        },
        {
          name: "--more",
          description:
            "Usually the command stops output upon showing the commit that is the common ancestor of all the branches",
          args: { name: "n" },
        },
        { name: "--list", description: "Synonym to --more=-1" },
        {
          name: "--merge-base",
          description:
            "Instead of showing the commit list, determine possible merge bases for the specified commits",
        },
        {
          name: "--independent",
          description:
            "Among the <ref>s given, display only the ones that cannot be reached from any other <ref>",
        },
        {
          name: "--no-name",
          description: "Do not show naming strings for each commit",
        },
        {
          name: "--sha1-name",
          description:
            'Instead of naming the commits using the path to reach them from heads (e.g. "master~2" to mean the grandparent of "master"), name them with the unique prefix of their object names',
        },
        {
          name: "--topics",
          description:
            "Shows only commits that are NOT on the first branch given",
        },
        {
          name: ["-g", "--reflog"],
          description:
            "Shows <n> most recent ref-log entries for the given ref",
          requiresSeparator: true,
          args: { name: "n", isOptional: true },
        },
        {
          name: "--color",
          description: "Color the status sign (one of these: *",
          requiresSeparator: true,
          args: {
            name: "when",
            isOptional: true,
            suggestions: ["always", "never", "auto"],
          },
        },
        {
          name: "--no-color",
          description:
            "Turn off colored output, even when the configuration file gives the default to color output",
        },
      ],
    },
    {
      name: "show-index",
      description: "Show packed archive index",
      options: [
        {
          name: "--object-format",
          description:
            "Specify the given object format (hash algorithm) for the index file",
          args: { name: "hash-algorithm" },
        },
      ],
    },
    {
      name: "show-ref",
      description: "List references in a local repository",
      args: { name: "pattern", isOptional: true, isVariadic: true },
      options: [
        {
          name: "--head",
          description:
            "Show the HEAD reference, even if it would normally be filtered out",
        },
        {
          name: ["--branches", "--tags"],
          description: "Limit to local branches and local tags, respectively",
        },
        {
          name: ["-d", "--dereference"],
          description: "Dereference tags into object IDs as well",
        },
        {
          name: ["-s", "--hash"],
          description: "Only show the OID, not the reference name",
          requiresSeparator: true,
          args: { name: "n", isOptional: true },
        },
        {
          name: "--verify",
          description:
            "Enable stricter reference checking by requiring an exact ref path",
        },
        {
          name: "--exists",
          description: "Check whether the given reference exists",
        },
        {
          name: "--abbrev",
          description: "Abbreviate the object name",
          requiresSeparator: true,
          args: { name: "n", isOptional: true },
        },
        {
          name: ["-q", "--quiet"],
          description: "Do not print any results to stdout",
        },
        {
          name: "--exclude-existing",
          description:
            "Make git show-ref act as a filter that reads refs from stdin of the form ^(?:<anything>\\s)?<refname>(?:\\^{})?$ and performs the following actions on each: (1) strip ^{} at the end of line if any; (2) ignore if pattern is provided and does not head-match refname; (3) warn if refname is not a well-formed refname and skip; (4) ignore if refname is a ref that exists in the local repository; (5) otherwise output the line",
          requiresSeparator: true,
          args: { name: "pattern", isOptional: true },
        },
      ],
    },
    {
      name: "stripspace",
      description: "Remove unnecessary whitespace",
      options: [
        {
          name: ["-s", "--strip-comments"],
          description:
            "Skip and remove all lines starting with a comment character (core.commentChar, default #)",
        },
        {
          name: ["-c", "--comment-lines"],
          description:
            "Prepend the comment character and a blank space to each line",
        },
      ],
    },
    {
      name: "svn",
      description:
        "Bidirectional operation between a Subversion repository and Git",
      subcommands: [
        {
          name: "init",
          description:
            "Initializes an empty Git repository with additional metadata directories for git svn",
          args: { name: "url", isOptional: true },
          options: [
            {
              name: ["-T", "--trunk"],
              description: "Trunk subdirectory of the SVN repository",
              args: { name: "trunk-subdir" },
            },
            {
              name: ["-t", "--tags"],
              description: "Tags subdirectory of the SVN repository",
              args: { name: "tags-subdir" },
            },
            {
              name: ["-b", "--branches"],
              description: "Branches subdirectory of the SVN repository",
              args: { name: "branches-subdir" },
            },
            {
              name: ["-s", "--stdlayout"],
              description: "Use the standard trunk/tags/branches layout",
            },
            {
              name: "--no-metadata",
              description:
                "Set the noMetadata option in the [svn-remote] config",
            },
            {
              name: "--use-svm-props",
              description:
                "Set the useSvmProps option in the [svn-remote] config",
            },
            {
              name: "--use-svnsync-props",
              description:
                "Set the useSvnsyncProps option in the [svn-remote] config",
            },
            {
              name: "--rewrite-root",
              description:
                "Set the rewriteRoot option in the [svn-remote] config",
              args: { name: "URL" },
            },
            {
              name: "--rewrite-uuid",
              description:
                "Set the rewriteUUID option in the [svn-remote] config",
              args: { name: "UUID" },
            },
            {
              name: "--username",
              description:
                "SVN username for transports that SVN handles authentication for",
              args: { name: "user" },
            },
            {
              name: "--prefix",
              description:
                "Prefix prepended to the names of the remotes (default origin/)",
              args: { name: "prefix" },
            },
            {
              name: "--ignore-refs",
              description:
                "Ignore refs matching this Perl regular expression (saved as a config key)",
              args: { name: "regex" },
            },
            {
              name: "--ignore-paths",
              description:
                "Skip paths matching this Perl regular expression (saved as a config key)",
              args: { name: "regex" },
            },
            {
              name: "--include-paths",
              description:
                "Include only paths matching this Perl regular expression (saved as a config key)",
              args: { name: "regex" },
            },
            {
              name: "--no-minimize-url",
              description:
                "Do not connect to the root of the SVN repository when tracking multiple directories",
            },
            {
              name: "--shared",
              description:
                "Passed to git init: share the repository among users",
              requiresSeparator: true,
              args: {
                isOptional: true,
                suggestions: [
                  "false",
                  "true",
                  "umask",
                  "group",
                  "all",
                  "world",
                  "everybody",
                ],
              },
            },
            {
              name: "--template",
              description: "Passed to git init: template directory",
              args: { name: "template-directory" },
            },
          ],
        },
        {
          name: "fetch",
          description:
            "Fetch unfetched revisions from the Subversion remote we are tracking",
          options: [
            {
              name: "--localtime",
              description:
                "Store Git commit times in the local time zone instead of UTC",
            },
            {
              name: ["-p", "--parent"],
              description: "Fetch only from the SVN parent of the current HEAD",
            },
            {
              name: ["--fetch-all", "--all"],
              description: "Fetch all SVN remotes, not just the current one",
            },
            {
              name: "--ignore-refs",
              description:
                "Ignore refs for branches or tags matching the Perl regular expression",
              args: { name: "regex" },
            },
            {
              name: "--ignore-paths",
              description: "Skip paths matching this Perl regular expression",
              args: { name: "regex" },
            },
            {
              name: "--include-paths",
              description:
                "Include only paths matching this Perl regular expression",
              args: { name: "regex" },
            },
            {
              name: "--log-window-size",
              description:
                "Fetch <n> log entries per request when scanning Subversion history",
              args: { name: "n" },
            },
            {
              name: ["-r", "--revision"],
              description:
                "Fetch only this revision or range ($NUMBER, $NUMBER1:$NUMBER2, $NUMBER:HEAD, BASE:$NUMBER)",
              args: { name: "arg" },
            },
          ],
        },
        {
          name: "clone",
          description: "Runs init and fetch",
          args: [
            { name: "url" },
            { name: "directory", isOptional: true, template: "folders" },
          ],
          options: [
            {
              name: ["-T", "--trunk"],
              description: "Trunk subdirectory of the SVN repository",
              args: { name: "trunk-subdir" },
            },
            {
              name: ["-t", "--tags"],
              description: "Tags subdirectory of the SVN repository",
              args: { name: "tags-subdir" },
            },
            {
              name: ["-b", "--branches"],
              description: "Branches subdirectory of the SVN repository",
              args: { name: "branches-subdir" },
            },
            {
              name: ["-s", "--stdlayout"],
              description: "Use the standard trunk/tags/branches layout",
            },
            {
              name: "--no-metadata",
              description:
                "Set the noMetadata option in the [svn-remote] config",
            },
            {
              name: "--use-svm-props",
              description:
                "Set the useSvmProps option in the [svn-remote] config",
            },
            {
              name: "--use-svnsync-props",
              description:
                "Set the useSvnsyncProps option in the [svn-remote] config",
            },
            {
              name: "--rewrite-root",
              description:
                "Set the rewriteRoot option in the [svn-remote] config",
              args: { name: "URL" },
            },
            {
              name: "--rewrite-uuid",
              description:
                "Set the rewriteUUID option in the [svn-remote] config",
              args: { name: "UUID" },
            },
            {
              name: "--username",
              description:
                "SVN username for transports that SVN handles authentication for",
              args: { name: "user" },
            },
            {
              name: "--prefix",
              description:
                "Prefix prepended to the names of the remotes (default origin/)",
              args: { name: "prefix" },
            },
            {
              name: "--ignore-refs",
              description:
                "Ignore refs matching this Perl regular expression (saved as a config key)",
              args: { name: "regex" },
            },
            {
              name: "--ignore-paths",
              description:
                "Skip paths matching this Perl regular expression (saved as a config key)",
              args: { name: "regex" },
            },
            {
              name: "--include-paths",
              description:
                "Include only paths matching this Perl regular expression (saved as a config key)",
              args: { name: "regex" },
            },
            {
              name: "--no-minimize-url",
              description:
                "Do not connect to the root of the SVN repository when tracking multiple directories",
            },
            {
              name: "--localtime",
              description:
                "Store Git commit times in the local time zone instead of UTC",
            },
            {
              name: "--log-window-size",
              description:
                "Fetch <n> log entries per request when scanning Subversion history",
              args: { name: "n" },
            },
            {
              name: "--preserve-empty-dirs",
              description:
                "Create a placeholder file in the local Git repository for each empty directory fetched from Subversion",
            },
            {
              name: "--placeholder-filename",
              description:
                "Set the name of placeholder files created by --preserve-empty-dirs",
              args: { name: "filename", template: "filepaths" },
            },
            {
              name: "--shared",
              description:
                "Passed to git init: share the repository among users",
              requiresSeparator: true,
              args: {
                isOptional: true,
                suggestions: [
                  "false",
                  "true",
                  "umask",
                  "group",
                  "all",
                  "world",
                  "everybody",
                ],
              },
            },
            {
              name: "--template",
              description: "Passed to git init: template directory",
              args: { name: "template-directory" },
            },
            {
              name: ["-r", "--revision"],
              description:
                "Fetch only this revision or range ($NUMBER, $NUMBER1:$NUMBER2, $NUMBER:HEAD, BASE:$NUMBER)",
              args: { name: "arg" },
            },
          ],
        },
        {
          name: "rebase",
          description:
            "Fetch revisions from the SVN parent of the current HEAD and rebase the current work against it",
          options: [
            {
              name: ["-l", "--local"],
              description:
                "Do not fetch remotely; only run git rebase against the last fetched commit from the upstream SVN",
            },
            {
              name: ["-m", "--merge"],
              description: "Use merging strategies, if necessary",
            },
            {
              name: ["-s", "--strategy"],
              description: "Merge strategy to use",
              args: { name: "strategy" },
            },
            {
              name: ["-p", "--rebase-merges"],
              description: "Pass --rebase-merges to git rebase",
            },
            {
              name: ["-n", "--dry-run"],
              description: "Show what would be done without doing it",
            },
            {
              name: "--localtime",
              description:
                "Store Git commit times in the local time zone instead of UTC",
            },
            {
              name: ["-v", "--verbose"],
              description: "Be verbose",
            },
            {
              name: ["--fetch-all", "--all"],
              description:
                "Fetch all SVN remotes; only the current one is rebased against",
            },
            {
              name: "--ignore-refs",
              description:
                "Ignore refs for branches or tags matching the Perl regular expression",
              args: { name: "regex" },
            },
            {
              name: "--ignore-paths",
              description: "Skip paths matching this Perl regular expression",
              args: { name: "regex" },
            },
            {
              name: "--include-paths",
              description:
                "Include only paths matching this Perl regular expression",
              args: { name: "regex" },
            },
            {
              name: "--log-window-size",
              description:
                "Fetch <n> log entries per request when scanning Subversion history",
              args: { name: "n" },
            },
          ],
        },
        {
          name: "dcommit",
          description:
            "Commit each diff from the current branch directly to the SVN repository, and then rebase or reset (depending on whether or not there is a diff between SVN and head)",
          args: {
            name: "branch",
            isOptional: true,
            generators: gitGenerators.localBranches,
          },
          options: [
            {
              name: "--no-rebase",
              description: "After committing, do not rebase or reset",
            },
            {
              name: "--commit-url",
              description: "Commit to this SVN URL (the full path)",
              args: { name: "URL" },
            },
            {
              name: "--mergeinfo",
              description: "Add the given merge information during the dcommit",
              args: { name: "mergeinfo" },
            },
            {
              name: ["-i", "--interactive"],
              description:
                "Ask the user to confirm that a patch set should actually be sent to SVN",
            },
            {
              name: "--rmdir",
              description:
                "Remove directories from the SVN tree if no files are left in them",
            },
            {
              name: ["-e", "--edit"],
              description: "Edit the commit message before committing to SVN",
            },
            {
              name: "-l",
              description:
                "Rename/copy detection limit passed to git diff-tree",
              args: { name: "num" },
            },
            {
              name: "--find-copies-harder",
              description:
                "Passed to git diff-tree: inspect unmodified files as copy sources",
            },
            {
              name: ["-m", "--merge"],
              description: "Use merging strategies, if necessary",
            },
            {
              name: ["-s", "--strategy"],
              description: "Merge strategy to use",
              args: { name: "strategy" },
            },
            {
              name: ["-n", "--dry-run"],
              description: "Show what would be done without doing it",
            },
            {
              name: ["-v", "--verbose"],
              description: "Be verbose",
            },
            {
              name: ["--fetch-all", "--all"],
              description: "Fetch all SVN remotes, not just the current one",
            },
            {
              name: ["-r", "--revision"],
              description:
                "SVN revision to commit against, instead of the one recorded in the parent commit's metadata",
              args: { name: "revision" },
            },
            {
              name: ["-C", "--copy-similarity"],
              description:
                "Copy detection similarity index passed to git diff-tree",
              args: { name: "num" },
            },
          ],
        },
        {
          name: "branch",
          description: "Create a branch in the SVN repository",
          args: { name: "name" },
          options: [
            {
              name: ["-m", "--message"],
              description: "Commit message for creating the branch or tag",
              args: { name: "message" },
            },
            {
              name: ["-t", "--tag"],
              description:
                "Create a tag by using the tags_subdir instead of the branches_subdir specified during git svn init",
            },
            {
              name: ["-d", "--destination"],
              description:
                "SVN location to create the branch or tag in, when several branches or tags paths are configured",
              args: { name: "path" },
            },
            {
              name: "--username",
              description: "Specify the SVN username to perform the commit as",
              args: { name: "user" },
            },
            {
              name: "--commit-url",
              description:
                "Use the specified URL to connect to the destination Subversion repository",
              args: { name: "URL" },
            },
            { name: "--parents", description: "Create parent folders" },
            {
              name: ["-n", "--dry-run"],
              description: "Show what would be done without doing it",
            },
          ],
        },
        {
          name: "tag",
          description: "Create a tag in the SVN repository",
          args: { name: "name" },
          options: [
            {
              name: ["-m", "--message"],
              description: "Commit message for creating the tag",
              args: { name: "message" },
            },
            {
              name: ["-d", "--destination"],
              description:
                "SVN location to create the tag in, when several tags paths are configured",
              args: { name: "path" },
            },
            {
              name: "--username",
              description: "Specify the SVN username to perform the commit as",
              args: { name: "user" },
            },
            {
              name: "--commit-url",
              description:
                "Use the specified URL to connect to the destination Subversion repository",
              args: { name: "URL" },
            },
            { name: "--parents", description: "Create parent folders" },
            {
              name: ["-n", "--dry-run"],
              description: "Show what would be done without doing it",
            },
          ],
        },
        {
          name: "log",
          description: "Look up SVN log messages by SVN revision number",
          options: [
            {
              name: ["-r", "--revision"],
              description: "Show the given SVN revision or range (<n>[:<n>])",
              args: { name: "n" },
            },
            {
              name: ["-v", "--verbose"],
              description: "Show the changed paths, like svn log --verbose",
            },
            {
              name: "--limit",
              description:
                "Limit the number of SVN revisions shown (unlike --max-count, merged/excluded commits are not counted)",
              args: { name: "n" },
            },
            { name: "--incremental", description: "Supported, as in svn log" },
            {
              name: "--show-commit",
              description: "Show the Git commit sha1 as well",
            },
            {
              name: "--oneline",
              description: "Our version of --pretty=oneline",
            },
          ],
        },
        {
          name: "blame",
          description:
            "Show what revision and author last modified each line of a file",
          args: { name: "file", template: "filepaths" },
          options: [
            {
              name: "--git-format",
              description:
                "Produce output in the same format as git blame, but with SVN revision numbers instead of Git commit hashes",
            },
          ],
        },
        {
          name: "find-rev",
          description:
            "Find the Git commit for an SVN revision, or the SVN revision for a Git commit",
          args: {
            name: "r<revision>|commit",
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: ["-B", "--before"],
              description:
                "For an SVN revision without an exact match, find the commit for the state of the current branch at that revision",
            },
            {
              name: ["-A", "--after"],
              description:
                "For an SVN revision without an exact match, return the closest match searching forward",
            },
          ],
        },
        {
          name: "set-tree",
          description:
            "Commit the specified commits or trees to SVN (dcommit is preferred)",
          args: {
            name: "commit",
            isOptional: true,
            isVariadic: true,
            generators: gitGenerators.commits,
          },
          options: [
            {
              name: "--stdin",
              description:
                "Read the list of commits to commit from standard input",
            },
            {
              name: "--rmdir",
              description:
                "Remove directories from the SVN tree if no files are left in them",
            },
            {
              name: ["-e", "--edit"],
              description: "Edit the commit message before committing to SVN",
            },
            {
              name: "-l",
              description:
                "Rename/copy detection limit passed to git diff-tree",
              args: { name: "num" },
            },
            {
              name: "--find-copies-harder",
              description:
                "Passed to git diff-tree: inspect unmodified files as copy sources",
            },
          ],
        },
        {
          name: "create-ignore",
          description:
            "Recursively finds the svn:ignore and svn:global-ignores properties on directories and creates matching .gitignore files",
        },
        {
          name: "show-ignore",
          description:
            "Recursively finds and lists the svn:ignore and svn:global-ignores properties on directories",
        },
        {
          name: "mkdirs",
          description:
            "Attempts to recreate empty directories that core Git cannot track based on information in $GIT_DIR/svn/<refname>/unhandled.log files",
        },
        {
          name: "commit-diff",
          description:
            "Commits the diff of two tree-ish arguments from the command-line",
          args: [
            { name: "tree-ish", generators: gitGenerators.treeish },
            { name: "tree-ish", generators: gitGenerators.treeish },
            { name: "url", isOptional: true },
          ],
          options: [
            {
              name: ["-m", "--message"],
              description: "Use the given msg as the commit message",
              args: { name: "msg" },
            },
            {
              name: ["-F", "--file"],
              description: "Take the commit message from the given file",
              args: { name: "filename", template: "filepaths" },
            },
            {
              name: "--rmdir",
              description:
                "Remove directories from the SVN tree if no files are left in them",
            },
            {
              name: ["-e", "--edit"],
              description: "Edit the commit message before committing to SVN",
            },
            {
              name: "-l",
              description:
                "Rename/copy detection limit passed to git diff-tree",
              args: { name: "num" },
            },
            {
              name: "--find-copies-harder",
              description:
                "Passed to git diff-tree: inspect unmodified files as copy sources",
            },
          ],
        },
        {
          name: "info",
          description:
            "Shows information about a file or directory similar to what svn info provides",
          args: { name: "path", isOptional: true, template: "filepaths" },
        },
        {
          name: "proplist",
          description:
            "Lists the properties stored in the Subversion repository about a given file or directory",
          args: { name: "path", isOptional: true, template: "filepaths" },
        },
        {
          name: "propget",
          description:
            "Gets the Subversion property given as the first argument, for a file",
          args: [
            { name: "propname" },
            { name: "path", isOptional: true, template: "filepaths" },
          ],
        },
        {
          name: "propset",
          description:
            "Sets the Subversion property given as the first argument, to the value given as the second argument for the file given as the third argument",
          args: [
            { name: "propname" },
            { name: "value" },
            { name: "path", isOptional: true, template: "filepaths" },
          ],
        },
        {
          name: "show-externals",
          description: "Shows the Subversion externals",
        },
        {
          name: "gc",
          description:
            "Compress $GIT_DIR/svn/<refname>/unhandled.log files and remove $GIT_DIR/svn/<refname>/index files",
        },
        {
          name: "reset",
          description:
            "Undoes the effects of fetch back to the specified revision",
          options: [
            {
              name: ["-r", "--revision"],
              description: "Specify the most recent revision to keep",
              args: { name: "n" },
            },
            {
              name: ["-p", "--parent"],
              description:
                "Discard the specified revision as well, keeping the nearest parent instead",
            },
          ],
        },
      ],
      options: [
        {
          name: ["-A", "--authors-file"],
          description:
            "Map SVN usernames to Git names and emails with this file",
          isPersistent: true,
          args: { name: "filename", template: "filepaths" },
        },
        {
          name: "--authors-prog",
          description:
            "Program that maps SVN committer names missing from the authors file",
          isPersistent: true,
          args: { name: "filename", template: "filepaths" },
        },
        {
          name: ["-q", "--quiet"],
          description: "Make git svn less verbose",
          isPersistent: true,
        },
        {
          name: "--use-log-author",
          description:
            "Take the author from the first From: or Signed-off-by: trailer of the SVN log message",
          isPersistent: true,
        },
        {
          name: "--add-author-from",
          description:
            "Add a From: line with the Git commit author when committing to SVN",
          isPersistent: true,
        },
        {
          name: ["-i", "--id"],
          description: "Set GIT_SVN_ID (instead of using the environment)",
          isPersistent: true,
          args: { name: "GIT_SVN_ID" },
        },
        {
          name: ["-R", "--svn-remote"],
          description:
            'Specify the [svn-remote "<remote-name>"] section to use, this allows SVN multiple repositories to be tracked',
          isPersistent: true,
          args: { name: "remote-name" },
        },
        {
          name: "--follow-parent",
          description:
            "Follow branch copies when tracking branches (default on)",
          isPersistent: true,
        },
      ],
    },
    {
      name: "symbolic-ref",
      description: "Read, modify and delete symbolic refs",
      args: [
        { name: "name", isOptional: true },
        { name: "ref", isOptional: true },
      ],
      options: [
        {
          name: ["-d", "--delete"],
          description: "Delete the symbolic ref <name>",
        },
        {
          name: ["-q", "--quiet"],
          description:
            "Do not issue an error message if the <name> is not a symbolic ref but a detached HEAD; instead exit with non-zero status silently",
        },
        {
          name: "--short",
          description:
            "When showing the value of <name> as a symbolic ref, try to shorten the value, e.g. from refs/heads/master to master",
        },
        {
          name: "--recurse",
          description:
            "When showing the value of <name> as a symbolic ref, if <name> refers to another symbolic ref, follow such a chain of symbolic refs until the result no longer points at a symbolic ref (--recurse, which is the default)",
        },
        { name: "--no-recurse", description: "Negate --recurse" },
        {
          name: "-m",
          description: "Update the reflog for <name> with <reason>",
          args: { name: "reason" },
        },
      ],
    },
    {
      name: "unpack-file",
      description: "Creates a temporary file with a blob's contents",
      args: { name: "blob" },
    },
    {
      name: "unpack-objects",
      description: "Unpack objects from a packed archive",
      options: [
        { name: "-n", description: "Dry run" },
        {
          name: "-q",
          description: "The command usually shows percentage progress",
        },
        {
          name: "-r",
          description:
            "When unpacking a corrupt packfile, the command dies at the first corruption",
        },
        {
          name: "--strict",
          description: "Don't write objects with broken content or links",
        },
        {
          name: "--max-input-size",
          description: "Die, if the pack is larger than <size>",
          args: { name: "size" },
        },
      ],
    },
    {
      name: "update-index",
      description: "Register file contents in the working tree to the index",
      args: {
        name: "file",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: "--add",
          description:
            "If a specified file isn't in the index already then it's added",
        },
        {
          name: "--remove",
          description:
            "If a specified file is in the index but is missing then it's removed",
        },
        {
          name: "--refresh",
          description:
            "Looks at the current index and checks to see if merges or updates are needed by checking stat() information",
        },
        { name: "-q", description: "Quiet" },
        {
          name: "--ignore-submodules",
          description: "Do not try to update submodules",
        },
        {
          name: "--unmerged",
          description:
            "If --refresh finds unmerged changes in the index, the default behavior is to error out",
        },
        {
          name: "--ignore-missing",
          description: "Ignores missing files during a --refresh",
        },
        {
          name: "--cacheinfo",
          description: "Directly insert the specified info into the index",
          args: { name: "mode" },
        },
        {
          name: "--index-info",
          description: "Read index information from stdin",
        },
        {
          name: "--chmod",
          description: "Set the execute permissions on the updated files",
          args: { suggestions: ["+x", "-x"] },
        },
        {
          name: "--assume-unchanged",
          description:
            "When this flag is specified, the object names recorded for the paths are not updated",
        },
        {
          name: "--no-assume-unchanged",
          description: "Negate --assume-unchanged",
        },
        {
          name: "--really-refresh",
          description:
            'Like --refresh, but checks stat information unconditionally, without regard to the "assume unchanged" setting',
        },
        {
          name: "--skip-worktree",
          description:
            "When one of these flags is specified, the object names recorded for the paths are not updated",
        },
        { name: "--no-skip-worktree", description: "Negate --skip-worktree" },
        {
          name: "--ignore-skip-worktree-entries",
          description:
            'Do not remove skip-worktree (AKA "index-only") entries even when the --remove option was specified',
        },
        {
          name: "--no-ignore-skip-worktree-entries",
          description: "Negate --ignore-skip-worktree-entries",
        },
        {
          name: "--fsmonitor-valid",
          description:
            "When one of these flags is specified, the object names recorded for the paths are not updated",
        },
        {
          name: "--no-fsmonitor-valid",
          description: "Negate --fsmonitor-valid",
        },
        {
          name: ["-g", "--again"],
          description:
            "Runs 'git update-index' itself on the paths whose index entries are different from those of the HEAD commit",
        },
        {
          name: "--unresolve",
          description:
            "Restores the 'unmerged' or 'needs updating' state of a file during a merge if it was cleared by accident",
        },
        {
          name: "--info-only",
          description:
            "Do not create objects in the object database for all <file> arguments that follow this flag; just insert their object IDs into the index",
        },
        {
          name: "--force-remove",
          description:
            "Remove the file from the index even when the working directory still has such a file",
        },
        {
          name: "--replace",
          description: "Let files replace directories and vice-versa",
        },
        {
          name: "--stdin",
          description:
            "Instead of taking a list of paths from the command line, read a list of paths from the standard input",
        },
        {
          name: "--verbose",
          description: "Report what is being added and removed from the index",
        },
        {
          name: "--index-version",
          description:
            "Write the resulting index out in the named on-disk format version",
          args: { name: "n" },
        },
        {
          name: "--show-index-version",
          description:
            "Report the index format version used by the on-disk index file",
        },
        {
          name: "-z",
          description:
            "Only meaningful with --stdin or --index-info; paths are separated with NUL character instead of LF",
        },
        {
          name: "--split-index",
          description: "Enable or disable split index mode",
        },
        { name: "--no-split-index", description: "Negate --split-index" },
        {
          name: "--untracked-cache",
          description: "Enable or disable untracked cache feature",
        },
        {
          name: "--no-untracked-cache",
          description: "Negate --untracked-cache",
        },
        {
          name: "--test-untracked-cache",
          description:
            "Only perform tests on the working directory to make sure untracked cache can be used",
        },
        {
          name: "--force-untracked-cache",
          description: "Same as --untracked-cache",
        },
        {
          name: "--fsmonitor",
          description: "Enable or disable files system monitor feature",
        },
        { name: "--no-fsmonitor", description: "Negate --fsmonitor" },
        {
          name: "--clear-resolve-undo",
          description: "(for porcelains) forget saved unresolved conflicts",
        },
        {
          name: "--force-write-index",
          description: "Write out the index even if is not flagged as changed",
        },
      ],
    },
    {
      name: "update-ref",
      description: "Update the object name stored in a ref safely",
      args: [
        { name: "ref", isOptional: true },
        { name: "new-oid", isOptional: true },
        { name: "old-oid", isOptional: true },
      ],
      options: [
        {
          name: "-m",
          description: "Reason of the update",
          args: { name: "reason" },
        },
        { name: "-d", description: "Delete the reference" },
        {
          name: "--no-deref",
          description: "Update <refname> not the one it points to",
        },
        { name: "-z", description: "Stdin has NUL-terminated arguments" },
        { name: "--stdin", description: "Read updates from stdin" },
        { name: "--create-reflog", description: "Create a reflog" },
        {
          name: ["-0", "--batch-updates"],
          description: "Batch reference updates",
        },
      ],
    },
    {
      name: "update-server-info",
      description: "Update auxiliary info file to help dumb servers",
      options: [
        {
          name: ["-f", "--force"],
          description: "Update the info files from scratch",
        },
      ],
    },
    {
      name: "upload-archive",
      description: "Send archive back to git-archive",
      hidden: true,
      args: { name: "repository" },
    },
    {
      name: "upload-pack",
      description: "Send objects packed back to git-fetch-pack",
      hidden: true,
      args: { name: "directory", template: "folders" },
      options: [
        {
          name: "--strict",
          description:
            "Do not try <directory>/.git/ if <directory> is not a Git directory",
        },
        { name: "--no-strict", description: "Negate --strict" },
        {
          name: "--timeout",
          description: "Interrupt transfer after <n> seconds of inactivity",
          args: { name: "n" },
        },
        {
          name: "--stateless-rpc",
          description:
            "Perform only a single read-write cycle with stdin and stdout",
        },
        {
          name: "--http-backend-info-refs",
          description:
            "Used by git-http-backend(1) to serve up $GIT_URL/info/refs?service=git-upload-pack requests",
        },
        {
          name: "--advertise-refs",
          description: "Alias of --http-backend-info-refs",
        },
      ],
    },
    {
      name: "url-parse",
      description: "Parse and extract git URL components",
      args: { name: "url", isVariadic: true },
      options: [
        {
          name: ["-c", "--component"],
          description:
            "Extract the <component> component from the given Git URLs",
          args: { name: "component" },
        },
      ],
    },
    {
      name: "var",
      description: "Show a Git logical variable",
      options: [{ name: "-l", description: "Display the logical variables" }],
      args: {
        name: "variable",
        isOptional: true,
        suggestions: [
          "GIT_AUTHOR_IDENT",
          "GIT_COMMITTER_IDENT",
          "GIT_EDITOR",
          "GIT_SEQUENCE_EDITOR",
          "GIT_PAGER",
          "GIT_DEFAULT_BRANCH",
          "GIT_SHELL_PATH",
          "GIT_ATTR_SYSTEM",
          "GIT_ATTR_GLOBAL",
          "GIT_CONFIG_SYSTEM",
          "GIT_CONFIG_GLOBAL",
        ],
      },
    },
    {
      name: "verify-commit",
      description: "Check the GPG signature of commits",
      args: {
        name: "commit",
        isVariadic: true,
        generators: gitGenerators.commits,
      },
      options: [
        {
          name: "--raw",
          description:
            "Print the raw gpg status output to standard error instead of the normal human-readable output",
        },
        {
          name: ["-v", "--verbose"],
          description:
            "Print the contents of the commit object before validating it",
        },
      ],
    },
    {
      name: "verify-pack",
      description: "Validate packed Git archive files",
      options: [
        {
          name: ["-v", "--verbose"],
          description:
            "After verifying the pack, show the list of objects contained in the pack and a histogram of delta chain length",
        },
        {
          name: ["-s", "--stat-only"],
          description:
            "Do not verify the pack contents; only show the histogram of delta chain length",
        },
        {
          name: "--object-format",
          description: "Specify the hash algorithm to use",
          args: { name: "hash" },
        },
      ],
      args: { name: "pack.idx", isVariadic: true, template: "filepaths" },
    },
    {
      name: "verify-tag",
      description: "Check the GPG signature of tags",
      args: { name: "tag", isVariadic: true, generators: gitGenerators.tags },
      options: [
        {
          name: "--raw",
          description:
            "Print the raw gpg status output to standard error instead of the normal human-readable output",
        },
        {
          name: ["-v", "--verbose"],
          description:
            "Print the contents of the tag object before validating it",
        },
        {
          name: "--format",
          description: "Format to use for the output",
          args: { name: "format" },
        },
      ],
    },
    {
      name: "version",
      description: "Display version information about Git",
      options: [
        {
          name: "--build-options",
          description:
            "Include additional information about how git was built for diagnostic purposes",
        },
      ],
    },
    {
      name: "whatchanged",
      description:
        "Show logs with differences each commit introduces (deprecated: use git log --raw)",
      deprecated: true,
      args: {
        name: "revision-range",
        isOptional: true,
        generators: gitGenerators.revs,
      },
      options: withShared(
        [
          {
            name: "--i-still-use-this",
            description:
              "Acknowledge that git whatchanged is deprecated and run it anyway",
          },
        ],
        [
          ...prettyOptions,
          ...revListOptions,
          ...diffOptions,
          ...diffMergeOptions,
        ],
        ["--exit-code", "--quiet"]
      ),
    },
    {
      name: "write-tree",
      description: "Create a tree object from the current index",
      options: [
        { name: "--missing-ok", description: "Allow missing objects" },
        {
          name: "--prefix",
          description:
            "Writes a tree object that represents a subdirectory <prefix>",
          args: { name: "prefix" },
        },
      ],
    },
  ],
  additionalSuggestions: [
    {
      name: "commit -m 'msg'",
      description: "Git commit shortcut",
      insertValue: "commit -m '{cursor}'",
      icon: "fig://template?color=2ecc71&badge=🔥",
      // type: "shortcut",
    },
  ],
};

export default completionSpec;
