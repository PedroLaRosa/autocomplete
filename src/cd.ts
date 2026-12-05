// cd shell builtin, bash v5.3 and zsh v5.9.2 (Homebrew bash.rb 5.3 patch 20
// and zsh.rb, 2026-12-04). Source: bash 5.3 `help cd` (cd unchanged since the
// 2026-11-19 sync), zsh-5.9.2 Doc/Zsh/builtins.yo and Src/builtin.c (options
// "qsPL", same as 5.9). zsh's `cd old new` and `cd +n`/`-n` forms are not modelled
import { filepaths } from "@tabsmith/autocomplete-generators";

const completionSpec: Fig.Spec = {
  name: "cd",
  description: "Change the shell working directory",
  options: [
    {
      name: "-L",
      description:
        "Follow symbolic links, resolving them after processing '..' (default)",
      exclusiveOn: ["-P"],
    },
    {
      name: "-P",
      description:
        "Use the physical directory structure, resolving symbolic links before processing '..'",
      exclusiveOn: ["-L"],
    },
    {
      name: "-e",
      description:
        "With -P, exit non-zero if the current directory cannot be determined (bash)",
      dependsOn: ["-P"],
    },
    {
      name: "-@",
      description:
        "Present a file with extended attributes as a directory containing them (bash)",
    },
    {
      name: "-q",
      description: "Don't call the chpwd hook functions (zsh)",
    },
    {
      name: "-s",
      description: "Refuse to change to a path that contains symlinks (zsh)",
    },
  ],
  args: {
    generators: filepaths({
      showFolders: "only",
      // editFolderSuggestions: {
      //   previewComponent: "cd/folderPreview",
      // },
    }),
    filterStrategy: "fuzzy",
    // Add an additional hidden suggestion so users can execute on it if they want to
    suggestions: [
      {
        name: "-",
        description: "Switch to the last used folder",
        hidden: true,
      },
      {
        name: "~",
        description: "Switch to the home directory",
        hidden: true,
      },
    ],
  },
};

export default completionSpec;
