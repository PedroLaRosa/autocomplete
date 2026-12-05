// create-vue v3.24.0 (npm latest, 2026-12-04). Source: index.ts at the v3.24.0 tag (help text, node:util parseArgs
// options, feature resolution) cross-checked against the npm tarball bundle.js, read statically (package not executed).
// Every flag is a boolean (parseArgs strict, no short aliases, no --no-* negation); the only positional is DIRECTORY.
const flag = (
  name: string | string[],
  description: string,
  extra?: Partial<Fig.Option>
): Fig.Option => ({ name, description, ...extra });

const spec: Fig.Spec = {
  name: "create-vue",
  description: "Create a new Vite-powered Vue project",
  icon: "https://raw.githubusercontent.com/vuejs/art/a1c78b74569b70a25300925b4eacfefcc143b8f6/logo.svg",
  args: {
    name: "directory",
    description:
      "Project directory; interactive mode runs if it is missing or not a valid package name",
    template: "folders",
    isOptional: true,
  },
  options: [
    flag("--force", "Create the project even if the directory is not empty"),
    flag("--bare", "Create a barebone project without example code"),
    flag("--help", "Display this help message"),
    flag("--version", "Display the version number of this CLI"),
    flag(
      "--default",
      "Create a project with the default configuration (TypeScript, no additional features)"
    ),
    flag(["--ts", "--typescript"], "Add TypeScript support"),
    flag("--jsx", "Add JSX support"),
    flag(["--router", "--vue-router"], "Add Vue Router for SPA development"),
    flag("--pinia", "Add Pinia for state management"),
    flag("--vitest", "Add Vitest for unit testing"),
    flag(
      "--cypress",
      "Add Cypress for end-to-end testing (also Cypress Component Testing without --vitest)"
    ),
    flag("--playwright", "Add Playwright for end-to-end testing"),
    flag("--eslint", "Add ESLint for code quality"),
    flag("--prettier", "Add Prettier for code formatting"),
    flag("--oxfmt", "Add Oxfmt for code formatting"),
    flag(
      "--vue-rc",
      "Use Vue 3.6 Release Candidate (interactive mode needs a package manager)"
    ),
    flag(
      "--tsgo",
      "Add TypeScript support using typescript-native-bridge (tsgo; interactive mode needs a package manager)"
    ),
    flag(
      ["--tests", "--with-tests"],
      "Add unit and end-to-end testing (unstable; currently --vitest --cypress)"
    ),
    flag(
      "--eslint-with-prettier",
      "Add ESLint and Prettier; use --eslint --prettier instead",
      { deprecated: true }
    ),
    flag("--oxlint", "No effect; Oxlint is now always included with --eslint", {
      deprecated: true,
    }),
    flag("--vue-beta", "Use Vue 3.6 Release Candidate; use --vue-rc instead", {
      deprecated: true,
    }),
  ],
};

export default spec;
