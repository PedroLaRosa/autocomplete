// create-react-router v8.5.3 (npm latest, 2026-11-29). Source: npm tarball dist/cli.js (parseArgs options, printHelp text,
// package manager list) read statically, plus the remix-run/react-router-templates repo for the official templates.
// --token, --overwrite and --debug are not in the options list of --help but are documented in its body and error messages.
// The --help example remix-run/react-router/templates/basic is left out: that directory no longer exists on GitHub.
const completionSpec: Fig.Spec = {
  name: "create-react-router",
  description: "Create a new React Router app",
  icon: "https://reactrouter.com/favicon-light.png",
  args: {
    name: "projectDir",
    description: "The React Router project directory",
    template: "folders",
    isOptional: true,
  },
  options: [
    {
      name: ["-h", "--help"],
      description: "Print this help message and exit",
      priority: 49,
    },
    {
      name: ["-V", "--version"],
      description: "Print the CLI version and exit",
    },
    {
      name: "--no-color",
      description: "Disable ANSI colors in console output",
    },
    {
      name: "--no-motion",
      description: "Disable animations in console output",
    },
    {
      name: "--template",
      description:
        "The project template to use (GitHub repo shorthand or URL, tarball URL, or local directory or tarball)",
      args: {
        name: "name",
        template: ["folders", "filepaths"],
        suggestions: [
          "remix-run/react-router-templates/default",
          "remix-run/react-router-templates/node-custom-server",
          "remix-run/react-router-templates/unstable_rsc-data-mode-vite",
          "remix-run/react-router-templates/unstable_rsc-framework-mode",
        ],
      },
    },
    {
      name: "--install",
      description: "Install dependencies after creation",
      exclusiveOn: ["--no-install"],
    },
    {
      name: "--no-install",
      description: "Do not install dependencies after creation",
      exclusiveOn: ["--install"],
    },
    {
      name: "--package-manager",
      description: "The package manager to use",
      args: {
        name: "package-manager",
        suggestions: ["npm", "yarn", "pnpm", "bun", "deno", "nub"],
      },
    },
    {
      name: "--show-install-output",
      description: "Show the output of the install process",
    },
    {
      name: "--agent-skills",
      description: "Include the React Router agent skill",
      exclusiveOn: ["--no-agent-skills"],
    },
    {
      name: "--no-agent-skills",
      description: "Do not include the React Router agent skill",
      exclusiveOn: ["--agent-skills"],
    },
    {
      name: "--git-init",
      description: "Initialize a Git repository",
      exclusiveOn: ["--no-git-init"],
    },
    {
      name: "--no-git-init",
      description: "Do not initialize a Git repository",
      exclusiveOn: ["--git-init"],
    },
    {
      name: ["-y", "--yes"],
      description: "Skip all option prompts and run setup",
    },
    {
      name: ["-v", "--react-router-version"],
      description: "The version of React Router to use",
      args: {
        name: "version",
      },
    },
    {
      name: "--token",
      description:
        "GitHub personal access token for a template in a private repo",
      args: {
        name: "token",
      },
    },
    {
      name: "--overwrite",
      description:
        "Overwrite files in a non-empty project directory without prompting",
    },
    {
      name: "--debug",
      description: "Print errors with stack traces",
    },
  ],
};

export default completionSpec;
