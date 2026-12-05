// GitHub Desktop CLI (`github`) v3.7.2 (GitHub release tag release-3.7.2 marked Latest, matches Homebrew cask 3.7.2-c8f8c5f2, 2026-12-04).
// Source: desktop/desktop app/src/cli/main.ts at that tag (read statically, not run; macOS/Windows only).
// CLI parser and macOS github.sh wrapper unchanged since release-3.6.11.
const completionSpec: Fig.Spec = {
  name: "github",
  description: "Open a git repository in GitHub Desktop",
  args: {
    name: "path",
    isOptional: true,
    generators: { template: "folders" },
  },
  options: [
    {
      name: ["-h", "--help"],
      description: "Show the usage of the GitHub Desktop CLI",
      isPersistent: true,
    },
  ],
  subcommands: [
    {
      name: "clone",
      description: "Clone a repository",
      args: {
        name: "url|slug",
        suggestions: [
          {
            name: "https://github.com/",
            icon: "https://github.com/fluidicon.png",
          },
          {
            name: "https://gitlab.com/",
            icon: "https://about.gitlab.com/ico/favicon-32x32.png",
          },
          {
            name: "https://bitbucket.com/",
            icon: "https://wac-cdn.atlassian.com/assets/img/favicons/bitbucket/favicon-32x32.png",
          },
        ],
      },
      options: [
        {
          name: ["--branch", "-b"],
          description: "The branch to checkout after cloning",
          args: { name: "branch" },
        },
      ],
    },
    {
      name: "open",
      description: "Open a git repository in GitHub Desktop",
      args: {
        name: "path",
        isOptional: true,
        generators: { template: "folders" },
      },
    },
    {
      name: "help",
      description: "Show the usage of the GitHub Desktop CLI",
    },
  ],
};

export default completionSpec;
