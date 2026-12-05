// npm v12.2.3 (npm "latest", 2026-12-04). Source: the npm@12.2.3 tarball's
// command classes and config definitions (lib/utils/cmd-list.js,
// lib/commands/**, @npmcli/config definitions), i.e. what `npm <cmd> --help`
// prints for every command and subcommand. Typo aliases (innit, isntall,
// udpate, ...) are left out. npm accepts any config key on any command; only
// the flags each command's help lists are offered, plus the --loglevel
// shorthands at the root and a few flags the commands honor that their help
// omits (install/ci --registry, ci --audit/--script-shell, explain/outdated
// -ws, install --legacy-peer-deps, exec --yes/--no, token --json/--parseable,
// deprecated prune --production). `npm version`
// leaves out the --save-* variants its help repeats from install.

function uninstallSubcommand(named: string | string[]): Fig.Subcommand {
  return {
    name: named,
    description: "Remove a package",
    args: {
      name: "package",
      generators: dependenciesGenerator,
      filterStrategy: "fuzzy",
      isVariadic: true,
    },
    options: pick(
      "save",
      "no-save",
      "save-prod",
      "save-dev",
      "save-optional",
      "save-peer",
      "save-bundle",
      "global",
      "workspace",
      "workspaces",
      "include-workspace-root",
      "install-links"
    ),
  };
}

const atsInStr = (s: string) => (s.match(/@/g) || []).length;

export const createNpmSearchHandler =
  (keywords?: string[]) =>
  async (
    context: string[],
    executeShellCommand: Fig.ExecuteCommandFunction,
    shellContext: Fig.ShellContext
  ): Promise<Fig.Suggestion[]> => {
    const searchTerm = context[context.length - 1];
    if (searchTerm === "") {
      return [];
    }
    // Add optional keyword parameter
    const keywordParameter =
      keywords && keywords.length > 0 ? `+keywords:${keywords.join(",")}` : "";

    const queryPackagesUrl = keywordParameter
      ? `https://api.npms.io/v2/search?size=20&q=${searchTerm}${keywordParameter}`
      : `https://api.npms.io/v2/search/suggestions?q=${searchTerm}&size=20`;

    // Query the API with the package name
    const queryPackages = [
      "-s",
      "-H",
      "Accept: application/json",
      queryPackagesUrl,
    ];
    // We need to remove the '@' at the end of the searchTerm before querying versions
    const queryVersions = [
      "-s",
      "-H",
      "Accept: application/vnd.npm.install-v1+json",
      `https://registry.npmjs.org/${searchTerm.slice(0, -1)}`,
    ];
    // If the end of our token is '@', then we want to generate version suggestions
    // Otherwise, we want packages
    const out = (query: string) =>
      executeShellCommand({
        command: "curl",
        args: query[query.length - 1] === "@" ? queryVersions : queryPackages,
      });
    // If our token starts with '@', then a 2nd '@' tells us we want
    // versions.
    // Otherwise, '@' anywhere else in the string will indicate the same.
    const shouldGetVersion = searchTerm.startsWith("@")
      ? atsInStr(searchTerm) > 1
      : searchTerm.includes("@");

    try {
      const data = JSON.parse((await out(searchTerm)).stdout);
      if (shouldGetVersion) {
        // create dist tags suggestions
        const versions = Object.entries(data["dist-tags"] || {}).map(
          ([key, value]) => ({
            name: key,
            description: value,
          })
        ) as Fig.Suggestion[];
        // create versions
        versions.push(
          ...Object.keys(data.versions)
            .map((version) => ({ name: version }) as Fig.Suggestion)
            .reverse()
        );
        return versions;
      }

      const results = keywordParameter ? data.results : data;
      return results.map(
        (item: { package: { name: string; description: string } }) => ({
          name: item.package.name,
          description: item.package.description,
        })
      ) as Fig.Suggestion[];
    } catch (error) {
      console.error({ error });
      return [];
    }
  };

// GENERATORS
export const npmSearchGenerator: Fig.Generator = {
  trigger: (newToken, oldToken) => {
    // If the package name starts with '@', we want to trigger when
    // the 2nd '@' is typed because we'll need to generate version
    // suggetsions
    // e.g. @typescript-eslint/types
    if (oldToken.startsWith("@")) {
      return !(atsInStr(oldToken) > 1 && atsInStr(newToken) > 1);
    }

    // If the package name doesn't start with '@', then trigger when
    // we see the first '@' so we can generate version suggestions
    return !(oldToken.includes("@") && newToken.includes("@"));
  },
  getQueryTerm: "@",
  cache: {
    ttl: 1000 * 60 * 60 * 24 * 2, // 2 days
  },
  custom: createNpmSearchHandler(),
};

const workspaceGenerator: Fig.Generator = {
  // script: "cat $(npm prefix)/package.json",
  custom: async (tokens, executeShellCommand) => {
    const { stdout: npmPrefix } = await executeShellCommand({
      command: "npm",
      // eslint-disable-next-line @tabsmith/fig-linter/no-useless-arrays
      args: ["prefix"],
    });

    const { stdout: out } = await executeShellCommand({
      command: "cat",
      // eslint-disable-next-line @tabsmith/fig-linter/no-useless-arrays
      args: [`${npmPrefix}/package.json`],
    });

    const suggestions: Fig.Suggestion[] = [];
    try {
      if (out.trim() == "") {
        return suggestions;
      }

      const packageContent = JSON.parse(out);
      const workspaces = packageContent["workspaces"];

      if (workspaces) {
        for (const workspace of workspaces) {
          suggestions.push({
            name: workspace,
            description: "Workspaces",
          });
        }
      }
    } catch (e) {
      console.log(e);
    }
    return suggestions;
  },
};

/** Generator that lists package.json dependencies */
export const dependenciesGenerator: Fig.Generator = {
  trigger: (newToken) => newToken === "-g" || newToken === "--global",
  custom: async function (tokens, executeShellCommand) {
    if (!tokens.includes("-g") && !tokens.includes("--global")) {
      const { stdout: npmPrefix } = await executeShellCommand({
        command: "npm",
        // eslint-disable-next-line @tabsmith/fig-linter/no-useless-arrays
        args: ["prefix"],
      });
      const { stdout: out } = await executeShellCommand({
        command: "cat",
        // eslint-disable-next-line @tabsmith/fig-linter/no-useless-arrays
        args: [`${npmPrefix}/package.json`],
      });
      const packageContent = JSON.parse(out);
      const dependencies = packageContent["dependencies"] ?? {};
      const devDependencies = packageContent["devDependencies"];
      const optionalDependencies = packageContent["optionalDependencies"] ?? {};
      Object.assign(dependencies, devDependencies, optionalDependencies);

      return Object.keys(dependencies)
        .filter((pkgName) => {
          const isListed = tokens.some((current) => current === pkgName);
          return !isListed;
        })
        .map((pkgName) => ({
          name: pkgName,
          icon: "📦",
          description: dependencies[pkgName]
            ? "dependency"
            : optionalDependencies[pkgName]
              ? "optionalDependency"
              : "devDependency",
        }));
    } else {
      const { stdout } = await executeShellCommand({
        command: "bash",
        args: ["-c", "ls -1 `npm root -g`"],
      });
      return stdout.split("\n").map((name) => ({
        name,
        icon: "📦",
        description: "Global dependency",
      }));
    }
  },
};

/** Generator that lists package.json scripts (with the respect to the `fig` field) */
export const npmScriptsGenerator: Fig.Generator = {
  cache: {
    strategy: "stale-while-revalidate",
    cacheByDirectory: true,
  },
  script: [
    "bash",
    "-c",
    "until [[ -f package.json ]] || [[ $PWD = '/' ]]; do cd ..; done; cat package.json",
  ],
  postProcess: function (out, [npmClient]) {
    if (out.trim() == "") {
      return [];
    }

    try {
      const packageContent = JSON.parse(out);
      const scripts = packageContent["scripts"];
      const figCompletions = packageContent["fig"] || {};

      if (scripts) {
        return Object.entries(scripts).map(([scriptName, scriptContents]) => {
          const icon =
            npmClient === "yarn"
              ? "fig://icon?type=yarn"
              : "fig://icon?type=npm";
          const customScripts: Fig.Suggestion = figCompletions[scriptName];
          return {
            name: scriptName,
            icon,
            description: scriptContents as string,
            priority: 51,
            /**
             * If there are custom definitions for the scripts
             * we want to override the default values
             * */
            ...customScripts,
          };
        });
      }
    } catch (e) {
      console.error(e);
    }

    return [];
  },
};

// One entry per flag that some command's help lists. Generated from npm's
// config definitions (type, short flag, aliases, enum values, first sentence
// of the description); negated booleans (--no-*) use hand-written wording.
const npmFlags = {
  access: {
    name: "--access",
    description:
      "Set the access level of a scoped package (unscoped packages cannot be restricted)",
    args: { name: "access", suggestions: ["restricted", "public", "private"] },
  },
  all: {
    name: ["-a", "--all"],
    description:
      "Show or act on all packages, not just the ones your project directly depends on",
  },
  "allow-directory": {
    name: "--allow-directory",
    description:
      "Limits the ability for npm to install dependencies from directories",
    args: {
      name: "allow-directory",
      suggestions: ["all", "none", "root"],
      default: "all",
    },
  },
  "allow-file": {
    name: "--allow-file",
    description:
      "Limits the ability for npm to install dependencies from tarball files",
    args: {
      name: "allow-file",
      suggestions: ["all", "none", "root"],
      default: "all",
    },
  },
  "allow-git": {
    name: "--allow-git",
    description:
      "Limits the ability for npm to fetch dependencies from git references",
    args: {
      name: "allow-git",
      suggestions: ["all", "none", "root"],
      default: "none",
    },
  },
  "allow-remote": {
    name: "--allow-remote",
    description: "Limits the ability for npm to fetch dependencies from urls",
    args: {
      name: "allow-remote",
      suggestions: ["all", "none", "root"],
      default: "none",
    },
  },
  "allow-same-version": {
    name: "--allow-same-version",
    description:
      "Prevents throwing an error when `npm version` is used to set the new version to the same value as the current version",
  },
  "allow-scripts": {
    name: "--allow-scripts",
    description:
      "Comma-separated list of packages whose install-time lifecycle scripts are allowed to run",
    args: { name: "package-list" },
    isRepeatable: true,
  },
  "allow-scripts-pending": {
    name: "--allow-scripts-pending",
    description:
      "List packages with install scripts that are not yet covered by the allowScripts policy",
  },
  "allow-unused-patches": {
    name: "--allow-unused-patches",
    description:
      "Install even when a registered patch in `patchedDependencies` matches no installed package",
  },
  audit: {
    name: "--audit",
    description:
      "Submit audit reports alongside the current npm command (the default)",
    exclusiveOn: ["--no-audit"],
  },
  "audit-level": {
    name: "--audit-level",
    description:
      "The minimum level of vulnerability for npm audit to exit with a non-zero exit code",
    args: {
      name: "audit-level",
      suggestions: ["info", "low", "moderate", "high", "critical", "none"],
    },
  },
  "auth-type": {
    name: "--auth-type",
    description: "What authentication strategy to use with `login`",
    args: { name: "auth-type", suggestions: ["legacy", "web"], default: "web" },
  },
  before: {
    name: "--before",
    description:
      "Only install versions that were available on or before the given date",
    args: { name: "date" },
  },
  browser: {
    name: "--browser",
    description: "The browser that is called by npm commands to open websites",
    args: { name: "browser", isOptional: true },
    exclusiveOn: ["--no-browser"],
  },
  "bypass-2fa": {
    name: "--bypass-2fa",
    description:
      "When creating a Granular Access Token with `npm token create`, setting this to true will allow the token to bypass two-factor authentication",
  },
  cache: {
    name: "--cache",
    description: "The location of npm's cache directory",
    args: { name: "cache", template: "folders" },
  },
  call: {
    name: ["-c", "--call"],
    description: "Custom command to be run along with the installed packages",
    args: { name: "call" },
  },
  cidr: {
    name: "--cidr",
    description:
      "This is a list of CIDR address to be used when configuring limited access tokens with the `npm token create` command",
    args: { name: "cidr" },
    isRepeatable: true,
  },
  color: {
    name: "--color",
    description:
      'If false, never shows colors; "always" always shows colors; true only colors tty output',
    args: { name: "always", suggestions: ["always"], isOptional: true },
    exclusiveOn: ["--no-color"],
  },
  cpu: {
    name: "--cpu",
    description: "Override CPU architecture of native modules to install",
    args: { name: "cpu" },
  },
  "dangerously-allow-all-scripts": {
    name: "--dangerously-allow-all-scripts",
    description:
      "Bypass the allowScripts policy and run every dependency install script, approved or denied",
  },
  depth: {
    name: "--depth",
    description: "The depth to go when recursing packages for `npm ls`",
    args: { name: "depth" },
  },
  diff: {
    name: "--diff",
    description: "Define arguments to compare in `npm diff`",
    args: { name: "package-spec" },
    isRepeatable: true,
  },
  "diff-dst-prefix": {
    name: "--diff-dst-prefix",
    description: "Destination prefix to be used in `npm diff` output",
    args: { name: "path" },
  },
  "diff-ignore-all-space": {
    name: "--diff-ignore-all-space",
    description: "Ignore whitespace when comparing lines in `npm diff`",
  },
  "diff-name-only": {
    name: "--diff-name-only",
    description: "Prints only filenames when using `npm diff`",
  },
  "diff-no-prefix": {
    name: "--diff-no-prefix",
    description:
      "Do not show any source or destination prefix in `npm diff` output",
  },
  "diff-src-prefix": {
    name: "--diff-src-prefix",
    description: "Source prefix to be used in `npm diff` output",
    args: { name: "path" },
  },
  "diff-text": {
    name: "--diff-text",
    description: "Treat all files as text in `npm diff`",
  },
  "diff-unified": {
    name: "--diff-unified",
    description: "The number of lines of context to print in `npm diff`",
    args: { name: "number" },
  },
  "dry-run": {
    name: "--dry-run",
    description:
      "Indicates that you don't want npm to make any changes and that it should only report what it would have done",
  },
  "edit-dir": {
    name: "--edit-dir",
    description:
      "Override the temporary directory used by `npm patch add` to prepare a package for editing",
    args: { name: "edit-dir", template: "folders" },
  },
  editor: {
    name: "--editor",
    description: "The command to run for `npm edit` and `npm config edit`",
    args: { name: "editor" },
  },
  "expect-result-count": {
    name: "--expect-result-count",
    description:
      "Exit with an error code if the query does not return exactly this many results",
    args: { name: "count" },
    exclusiveOn: ["--expect-results", "--no-expect-results"],
  },
  "expect-results": {
    name: "--expect-results",
    description: "Exit with an error code if the query has no results",
    exclusiveOn: ["--no-expect-results", "--expect-result-count"],
  },
  expires: {
    name: "--expires",
    description:
      "When creating a Granular Access Token with `npm token create`, this sets the expiration in days",
    args: { name: "expires" },
  },
  force: {
    name: ["-f", "--force"],
    description:
      "Removes various protections against unfortunate side effects, common mistakes, unnecessary performance degradation, and malicious input",
  },
  "foreground-scripts": {
    name: "--foreground-scripts",
    description:
      "Run all build scripts for installed packages in the foreground process, sharing standard input, output, and error with the main npm process",
  },
  global: {
    name: ["-g", "--global"],
    description:
      'Operates in "global" mode, so that packages are installed into the `prefix` folder instead of the current working directory',
  },
  "global-style": {
    name: "--global-style",
    description:
      "Only install direct dependencies in the top level `node_modules`, but hoist on deeper dependencies (deprecated, use --install-strategy=shallow)",
    deprecated: true,
  },
  "if-present": {
    name: "--if-present",
    description:
      "If true, npm will not exit with an error code when `run` is invoked for a script that isn't defined in the `scripts` section of `package.json`",
  },
  "ignore-existing": {
    name: "--ignore-existing",
    description:
      "With `npm patch add`, discard a previous unfinished edit directory and start fresh",
  },
  "ignore-patch-failures": {
    name: "--ignore-patch-failures",
    description:
      "Install even when a registered patch fails to apply, with a warning per failure",
  },
  "ignore-scripts": {
    name: "--ignore-scripts",
    description:
      "If true, npm does not run scripts specified in package.json files",
  },
  include: {
    name: "--include",
    description: "Dependency types to include in the installation tree on disk",
    args: { name: "include", suggestions: ["prod", "dev", "optional", "peer"] },
    isRepeatable: 4,
  },
  "include-attestations": {
    name: "--include-attestations",
    description:
      "When used with `npm audit signatures --json`, includes the full sigstore attestation bundles in the JSON output for each verified package",
  },
  "include-workspace-root": {
    name: "--include-workspace-root",
    description:
      "Include the workspace root when workspaces are enabled for a command",
  },
  "init-author-name": {
    name: "--init-author-name",
    description:
      "The value `npm init` should use by default for the package author's name",
    args: { name: "name" },
  },
  "init-author-url": {
    name: "--init-author-url",
    description:
      "The value npm init should use by default for the package author's homepage",
    args: { name: "url" },
  },
  "init-license": {
    name: "--init-license",
    description:
      "The value `npm init` should use by default for the package license",
    args: { name: "license" },
  },
  "init-module": {
    name: "--init-module",
    description: "A module that will be loaded by the npm init command",
    args: { name: "module", template: "filepaths" },
  },
  "init-private": {
    name: "--init-private",
    description:
      "The value `npm init` should use by default for the package's private flag",
  },
  "init-type": {
    name: "--init-type",
    description:
      "The value that `npm init` should use by default for the package.json type field",
    args: { name: "type" },
  },
  "init-version": {
    name: "--init-version",
    description:
      "The value that `npm init` should use by default for the package version number, if not already set in package.json",
    args: { name: "version" },
  },
  "install-links": {
    name: "--install-links",
    description:
      "Install file: protocol dependencies outside the project root as regular dependencies instead of creating a symlink",
  },
  "install-strategy": {
    name: "--install-strategy",
    description: "Sets the strategy for installing packages in node_modules",
    args: {
      name: "install-strategy",
      suggestions: ["hoisted", "nested", "shallow", "linked"],
      default: "hoisted",
    },
  },
  json: {
    name: "--json",
    description:
      "Whether or not to output JSON data, rather than the normal output",
  },
  "keep-edit-dir": {
    name: "--keep-edit-dir",
    description:
      "With `npm patch commit`, do not remove the edit directory after committing the patch",
  },
  "legacy-bundling": {
    name: "--legacy-bundling",
    description:
      "Instead of hoisting package installs in `node_modules`, install packages in the same manner that they are depended on (deprecated, use --install-strategy=nested)",
    deprecated: true,
  },
  "legacy-peer-deps": {
    name: "--legacy-peer-deps",
    description:
      "Ignore peerDependencies when building a package tree, as in npm versions 3 through 6",
  },
  libc: {
    name: "--libc",
    description: "Override libc of native modules to install",
    args: { name: "libc" },
  },
  link: {
    name: "--link",
    description:
      "Used with `npm ls`, limiting output to only those packages that are linked",
  },
  location: {
    name: ["-L", "--location"],
    description:
      "When passed to `npm config` this refers to which config file to use",
    args: {
      name: "location",
      suggestions: ["global", "user", "project"],
      default: "user",
    },
  },
  loglevel: {
    name: "--loglevel",
    description: "What level of logs to report",
    args: {
      name: "loglevel",
      suggestions: [
        "silent",
        "error",
        "warn",
        "notice",
        "http",
        "info",
        "verbose",
        "silly",
      ],
      default: "notice",
    },
  },
  long: {
    name: ["-l", "--long"],
    description:
      "Show extended information in `ls`, `search`, and `help-search`",
  },
  "min-release-age": {
    name: "--min-release-age",
    description:
      "If set, npm will build the npm tree such that only versions that were available more than the given number of days ago will be installed",
    args: { name: "days" },
  },
  "min-release-age-exclude": {
    name: "--min-release-age-exclude",
    description:
      "A list of package names or `minimatch` glob patterns that are exempt from the `min-release-age` (and `before`) filter",
    args: { name: "min-release-age-exclude" },
    isRepeatable: true,
  },
  name: {
    name: "--name",
    description:
      "When creating a Granular Access Token with `npm token create`, this sets the name/description for the token",
    args: { name: "name" },
  },
  "no-allow-scripts-pin": {
    name: "--no-allow-scripts-pin",
    description:
      "Write unpinned (name-only) entries when approving install scripts",
  },
  "no-audit": {
    name: "--no-audit",
    description:
      "Do not submit audit reports alongside the current npm command",
  },
  "no-bin-links": {
    name: "--no-bin-links",
    description:
      "Tells npm to not create symlinks (or .cmd shims on Windows) for package executables",
  },
  "no-browser": {
    name: "--no-browser",
    description: "Print URLs to the terminal instead of opening a browser",
    exclusiveOn: ["--browser"],
  },
  "no-color": {
    name: "--no-color",
    description: "Never show colors",
    exclusiveOn: ["--color"],
  },
  "no-commit-hooks": {
    name: "--no-commit-hooks",
    description:
      "Do not run git commit hooks when using the npm version command",
  },
  "no-description": {
    name: "--no-description",
    description: "Do not show descriptions",
  },
  "no-expect-results": {
    name: "--no-expect-results",
    description: "Exit with an error code if the query has any results",
    exclusiveOn: ["--expect-results", "--expect-result-count"],
  },
  "no-fund": {
    name: "--no-fund",
    description:
      "Hides the message at the end of each npm install acknowledging the number of dependencies looking for funding",
  },
  "no-git-tag-version": {
    name: "--no-git-tag-version",
    description: "Do not tag the commit when using the npm version command",
  },
  "no-package-lock": {
    name: "--no-package-lock",
    description: "Ignores package-lock.json files when installing",
  },
  "no-save": {
    name: "--no-save",
    description: "Prevents saving to dependencies",
  },
  "no-unicode": {
    name: "--no-unicode",
    description:
      "Use ascii characters instead of unicode glyphs in the tree output",
    exclusiveOn: ["--unicode"],
  },
  "no-workspaces-update": {
    name: "--no-workspaces-update",
    description:
      "Do not update the workspace dependencies in node_modules after the command",
  },
  offline: {
    name: "--offline",
    description:
      "Force offline mode: no network requests will be done during install",
  },
  omit: {
    name: "--omit",
    description: "Dependency types to omit from the installation tree on disk",
    args: { name: "omit", suggestions: ["dev", "optional", "peer"] },
    isRepeatable: 3,
  },
  orgs: {
    name: "--orgs",
    description:
      "When creating a Granular Access Token with `npm token create`, this limits the token access to specific organizations",
    args: { name: "orgs" },
    isRepeatable: true,
  },
  "orgs-permission": {
    name: "--orgs-permission",
    description:
      "When creating a Granular Access Token with `npm token create`, sets the permission level for organizations",
    args: {
      name: "orgs-permission",
      suggestions: ["read-only", "read-write", "no-access"],
    },
  },
  os: {
    name: "--os",
    description: "Override OS of native modules to install",
    args: { name: "os" },
  },
  otp: {
    name: "--otp",
    description: "One-time password from a two-factor authenticator",
    args: { name: "otp" },
  },
  "pack-destination": {
    name: "--pack-destination",
    description: "Directory in which npm pack will save tarballs",
    args: { name: "pack-destination", template: "folders" },
  },
  package: {
    name: "--package",
    description: "The package or packages to install for `npm exec`",
    args: {
      name: "package-spec",
      generators: npmSearchGenerator,
      debounce: true,
    },
    isRepeatable: true,
  },
  "package-lock-only": {
    name: "--package-lock-only",
    description:
      "If set to true, the current operation will only use the `package-lock.json`, ignoring `node_modules`",
  },
  packages: {
    name: "--packages",
    description:
      "When creating a Granular Access Token with `npm token create`, this limits the token access to specific packages",
    args: { name: "packages" },
    isRepeatable: true,
  },
  "packages-all": {
    name: "--packages-all",
    description:
      "When creating a Granular Access Token with `npm token create`, grants the token access to all packages instead of limiting to specific packages",
  },
  "packages-and-scopes-permission": {
    name: "--packages-and-scopes-permission",
    description:
      "When creating a Granular Access Token with `npm token create`, sets the permission level for packages and scopes",
    args: {
      name: "packages-and-scopes-permission",
      suggestions: [
        "read-only",
        "read-write",
        "read-write-stage-only",
        "no-access",
      ],
    },
  },
  parseable: {
    name: ["-p", "--parseable"],
    description:
      "Output parseable results from commands that write to standard output",
  },
  password: {
    name: "--password",
    description: "Password for authentication",
    args: { name: "password" },
  },
  "patches-dir": {
    name: "--patches-dir",
    description:
      "The directory, relative to the project root, where `npm patch commit` writes patch files for `patchedDependencies`",
    args: { name: "patches-dir", template: "folders" },
  },
  "prefer-dedupe": {
    name: "--prefer-dedupe",
    description:
      "Prefer to deduplicate packages if possible, rather than choosing a newer version of a dependency",
  },
  "prefer-offline": {
    name: "--prefer-offline",
    description:
      "If true, staleness checks for cached data will be bypassed, but missing data will be requested from the server",
  },
  "prefer-online": {
    name: "--prefer-online",
    description:
      "If true, staleness checks for cached data will be forced, making the CLI look for updates immediately even for fresh package data",
  },
  preid: {
    name: "--preid",
    description:
      'The "prerelease identifier" to use as a prefix for the "prerelease" part of a semver',
    args: { name: "prerelease-id" },
  },
  provenance: {
    name: "--provenance",
    description:
      "When publishing from a supported cloud CI/CD system, link the package to where it was built and published from",
    exclusiveOn: ["--provenance-file"],
  },
  "provenance-file": {
    name: "--provenance-file",
    description:
      "When publishing, the provenance bundle at the given path will be used",
    args: { name: "file", template: "filepaths" },
    exclusiveOn: ["--provenance"],
  },
  "read-only": {
    name: "--read-only",
    description:
      "This is used to mark a token as unable to publish when configuring limited access tokens with the `npm token create` command",
  },
  registry: {
    name: "--registry",
    description: "The base URL of the npm registry",
    args: { name: "registry" },
  },
  save: {
    name: ["-S", "--save"],
    description:
      "Save installed packages to a package.json file as dependencies",
  },
  "save-bundle": {
    name: ["-B", "--save-bundle"],
    description:
      "If a package would be saved at install time by the use of `--save`, `--save-dev`, or `--save-optional`, then also put it in the `bundleDependencies` list",
  },
  "save-dev": {
    name: ["-D", "--save-dev"],
    description:
      "Save installed packages to a package.json file as `devDependencies`",
  },
  "save-exact": {
    name: ["-E", "--save-exact"],
    description:
      "Dependencies saved to package.json will be configured with an exact version rather than using npm's default semver range operator",
  },
  "save-optional": {
    name: ["-O", "--save-optional"],
    description:
      "Save installed packages to a package.json file as `optionalDependencies`",
  },
  "save-peer": {
    name: "--save-peer",
    description:
      "Save installed packages to a package.json file as `peerDependencies`",
  },
  "save-prod": {
    name: ["-P", "--save-prod"],
    description: "Save installed packages into `dependencies` specifically",
  },
  "sbom-format": {
    name: "--sbom-format",
    description: "SBOM format to use when generating SBOMs",
    args: { name: "sbom-format", suggestions: ["cyclonedx", "spdx"] },
  },
  "sbom-type": {
    name: "--sbom-type",
    description: "The type of package described by the generated SBOM",
    args: {
      name: "sbom-type",
      suggestions: ["library", "application", "framework"],
      default: "library",
    },
  },
  scope: {
    name: "--scope",
    description: "Associate an operation with a scope for a scoped registry",
    args: { name: "@scope" },
  },
  scopes: {
    name: "--scopes",
    description:
      "When creating a Granular Access Token with `npm token create`, this limits the token access to specific scopes",
    args: { name: "scopes" },
    isRepeatable: true,
  },
  "script-shell": {
    name: "--script-shell",
    description:
      "The shell to use for scripts run with the `npm exec`, `npm run` and `npm init <package-spec>` commands",
    args: { name: "script-shell" },
  },
  searchexclude: {
    name: "--searchexclude",
    description: "Space-separated options that limit the results from search",
    args: { name: "searchexclude" },
  },
  searchlimit: {
    name: "--searchlimit",
    description: "Number of items to limit search results to",
    args: { name: "number" },
  },
  searchopts: {
    name: "--searchopts",
    description: "Space-separated options that are always passed to search",
    args: { name: "searchopts" },
  },
  shell: {
    name: "--shell",
    description: "The shell to run for the `npm explore` command",
    args: { name: "shell" },
  },
  "sign-git-tag": {
    name: "--sign-git-tag",
    description:
      "If set to true, then the `npm version` command will tag the version using `-s` to add a signature",
  },
  "strict-allow-scripts": {
    name: "--strict-allow-scripts",
    description:
      "Fail the install when a dependency has install scripts not covered by allowScripts, instead of only warning",
  },
  "strict-peer-deps": {
    name: "--strict-peer-deps",
    description:
      "If set to true, and --legacy-peer-deps is not set, then any conflicting peerDependencies will be treated as an install failure",
  },
  tag: {
    name: "--tag",
    description:
      "The dist-tag to publish under, or to use when no version is given",
    args: { name: "tag" },
  },
  to: {
    name: "--to",
    description: "Version to rebase a patch onto with `npm patch update`",
    args: { name: "version" },
  },
  "token-description": {
    name: "--token-description",
    description: "Description text for the token when using `npm token create`",
    args: { name: "token-description" },
  },
  unicode: {
    name: "--unicode",
    description: "Use unicode characters in the tree output",
    exclusiveOn: ["--no-unicode"],
  },
  viewer: {
    name: "--viewer",
    description: "The program to use to view help content",
    args: { name: "viewer" },
  },
  which: {
    name: "--which",
    description:
      "If there are multiple funding sources, which 1-indexed source URL to open",
    args: { name: "fundingSourceNumber" },
  },
  workspace: {
    name: ["-w", "--workspace"],
    description:
      "Run the command in the context of the given configured workspace",
    args: { name: "workspace-name", generators: workspaceGenerator },
    isRepeatable: true,
  },
  workspaces: {
    name: ["-ws", "--workspaces"],
    description:
      "Run the command in the context of all the configured workspaces",
  },
  yes: {
    name: ["-y", "--yes"],
    description:
      'Automatically answer "yes" to any prompts that npm might print on the command line',
  },
} satisfies Record<string, Fig.Option>;

const pick = (...names: (keyof typeof npmFlags)[]): Fig.Option[] =>
  names.map((name) => npmFlags[name]);

// For commands whose subcommands are positional words (`npm token create`):
// npm parses the command's flags anywhere after it.
const persistent = (options: Fig.Option[]): Fig.Option[] =>
  options.map((option) => ({ ...option, isPersistent: true }));

const lsOptions = pick(
  "all",
  "json",
  "long",
  "parseable",
  "global",
  "depth",
  "omit",
  "include",
  "link",
  "package-lock-only",
  "unicode",
  "no-unicode",
  "workspace",
  "workspaces",
  "include-workspace-root",
  "install-links"
);

const installOptions = pick(
  "save",
  "no-save",
  "save-prod",
  "save-dev",
  "save-optional",
  "save-peer",
  "save-bundle",
  "save-exact",
  "global",
  "install-strategy",
  "legacy-bundling",
  "global-style",
  "omit",
  "include",
  "strict-peer-deps",
  "prefer-dedupe",
  "no-package-lock",
  "package-lock-only",
  "foreground-scripts",
  "ignore-scripts",
  "allow-directory",
  "allow-file",
  "allow-git",
  "allow-remote",
  "allow-scripts",
  "strict-allow-scripts",
  "dangerously-allow-all-scripts",
  "no-audit",
  "before",
  "min-release-age",
  "min-release-age-exclude",
  "no-bin-links",
  "no-fund",
  "dry-run",
  "cpu",
  "os",
  "libc",
  "workspace",
  "workspaces",
  "include-workspace-root",
  "install-links"
);

const ciOptions = pick(
  "install-strategy",
  "legacy-bundling",
  "global-style",
  "omit",
  "include",
  "strict-peer-deps",
  "foreground-scripts",
  "ignore-scripts",
  "allow-directory",
  "allow-file",
  "allow-git",
  "allow-remote",
  "allow-scripts",
  "strict-allow-scripts",
  "dangerously-allow-all-scripts",
  "no-audit",
  "no-bin-links",
  "no-fund",
  "dry-run",
  "workspace",
  "workspaces",
  "include-workspace-root",
  "install-links"
);

const scriptsApprovalOptions = pick(
  "all",
  "allow-scripts-pending",
  "no-allow-scripts-pin",
  "json"
);

const lifecycleScriptOptions = (script: string): Fig.Option[] => [
  ...pick("ignore-scripts", "script-shell"),
  {
    name: "--",
    description: `Arguments to be passed to the ${script} script`,
    args: { name: "args", isVariadic: true },
  },
];

const trustPermissionOptions: Fig.Option[] = [
  {
    name: "--allow-publish",
    description:
      "Allows the trusted publisher to run npm publish for the package",
  },
  {
    name: ["--allow-stage-publish", "--allow-staged-publish"],
    description:
      "Allows the trusted publisher to run npm stage for the package",
  },
];

const trustCreateOptions = pick("dry-run", "json", "registry", "yes");

const completionSpec: Fig.Spec = {
  name: "npm",
  parserDirectives: {
    flagsArePosixNoncompliant: true,
  },
  description: "Node package manager",
  options: [
    { name: ["-v", "--version"], description: "Print the npm version" },
    { name: "-l", description: "Display usage info for all commands" },
    ...persistent([
      { name: ["-h", "--help"], description: "Quick help on a command" },
      npmFlags.loglevel,
      {
        name: ["-s", "--silent"],
        description: "Shorthand for --loglevel silent",
      },
      { name: ["-q", "--quiet"], description: "Shorthand for --loglevel warn" },
      { name: "-d", description: "Shorthand for --loglevel info" },
      { name: "--verbose", description: "Shorthand for --loglevel verbose" },
    ]),
  ],
  subcommands: [
    {
      name: ["install", "i", "add"],
      description: "Install a package",
      args: {
        name: "package",
        isOptional: true,
        generators: npmSearchGenerator,
        debounce: true,
        isVariadic: true,
      },
      // --legacy-peer-deps and --registry are honored but not in `--help`
      options: [
        ...installOptions,
        npmFlags["legacy-peer-deps"],
        npmFlags.registry,
      ],
    },
    {
      name: ["run", "run-script"],
      description: "Run arbitrary package scripts",
      options: [
        ...pick(
          "workspace",
          "workspaces",
          "include-workspace-root",
          "if-present",
          "ignore-scripts",
          "foreground-scripts",
          "script-shell"
        ),
        {
          name: "--",
          args: {
            name: "args",
            isVariadic: true,
            // TODO: load the spec based on the runned script (see yarn spec `yarnScriptParsedDirectives`)
          },
        },
      ],
      args: {
        name: "script",
        description: "Script to run from your package.json",
        filterStrategy: "fuzzy",
        generators: npmScriptsGenerator,
      },
    },
    {
      name: ["init", "create"],
      description: "Create a package.json file",
      args: {
        name: "package-spec",
        description:
          "Initializer to run (`npm init foo` runs `npx create-foo`, `npm init @scope` runs `npx @scope/create`)",
        isOptional: true,
      },
      options: pick(
        "init-author-name",
        "init-author-url",
        "init-license",
        "init-module",
        "init-type",
        "init-version",
        "init-private",
        "yes",
        "force",
        "scope",
        "workspace",
        "workspaces",
        "no-workspaces-update",
        "include-workspace-root"
      ),
    },
    {
      name: "access",
      description: "Set access level on published packages",
      subcommands: [
        {
          name: "list",
          description: "List packages or collaborators",
          subcommands: [
            {
              name: "packages",
              description:
                "List all packages accessible by a user, scope or team",
              args: [
                { name: "user|scope|scope:team", isOptional: true },
                { name: "package", isOptional: true },
              ],
            },
            {
              name: "collaborators",
              description: "List all users with access to a package",
              args: [
                { name: "package", isOptional: true },
                { name: "user", isOptional: true },
              ],
            },
          ],
        },
        {
          name: "get",
          description: "Get the access status of a package",
          subcommands: [
            {
              name: "status",
              description: "Get the visibility status of a package",
              args: { name: "package", isOptional: true },
            },
          ],
        },
        {
          name: "set",
          description:
            "Set the visibility status or publishing MFA requirement of a package",
          args: [
            {
              name: "status|mfa",
              suggestions: [
                "status=public",
                "status=private",
                "mfa=none",
                "mfa=publish",
                "mfa=automation",
              ],
            },
            { name: "package", isOptional: true },
          ],
        },
        {
          name: "grant",
          description:
            "Grant a team read-only or read-write access to a package",
          args: [
            { name: "permissions", suggestions: ["read-only", "read-write"] },
            { name: "scope:team" },
            { name: "package", isOptional: true },
          ],
        },
        {
          name: "revoke",
          description: "Revoke a team's access to a package",
          args: [{ name: "scope:team" }, { name: "package", isOptional: true }],
        },
      ],
      options: persistent(pick("json", "otp", "registry")),
    },
    {
      name: "approve-scripts",
      description: "Approve install scripts for specific dependencies",
      args: {
        name: "pkg",
        isOptional: true,
        isVariadic: true,
        generators: dependenciesGenerator,
      },
      options: scriptsApprovalOptions,
    },
    {
      name: "login",
      description: "Login to a registry user account",
      options: pick("registry", "scope", "auth-type"),
    },
    {
      name: "audit",
      description: "Run a security audit",
      subcommands: [
        {
          name: "signatures",
          description:
            "Verify registry signatures and provenance attestations of downloaded packages",
        },
        {
          name: "fix",
          description:
            "If the fix argument is provided, then remediations will be applied to the package tree",
        },
      ],
      options: persistent(
        pick(
          "audit-level",
          "dry-run",
          "force",
          "json",
          "package-lock-only",
          "no-package-lock",
          "omit",
          "include",
          "foreground-scripts",
          "ignore-scripts",
          "include-attestations",
          "workspace",
          "workspaces",
          "include-workspace-root",
          "install-links"
        )
      ),
    },
    {
      name: ["bugs", "issues"],
      description: "Report bugs for a package in a web browser",
      args: {
        name: "package",
        isOptional: true,
        generators: npmSearchGenerator,
        debounce: true,
        isVariadic: true,
      },
      options: pick(
        "browser",
        "no-browser",
        "registry",
        "workspace",
        "workspaces",
        "include-workspace-root"
      ),
    },
    {
      name: "cache",
      description: "Manipulates packages and npx cache",
      subcommands: [
        {
          name: "add",
          description: "Add the specified packages to the local cache",
          args: {
            name: "package-spec",
            generators: npmSearchGenerator,
            debounce: true,
            isVariadic: true,
          },
        },
        {
          name: "clean",
          description:
            "Delete a single entry or all entries out of the cache folder",
          args: { name: "key", isOptional: true },
        },
        {
          name: "ls",
          description: "List given entries or all entries in the local cache",
          args: { name: "name@version", isOptional: true, isVariadic: true },
        },
        {
          name: "verify",
          description:
            "Verify the contents of the cache folder, garbage collecting any unneeded data, and verifying the integrity of the cache index and all cached data",
        },
        {
          name: "npx",
          description: "Manipulates the npx cache",
          subcommands: [
            {
              name: "ls",
              description: "List all entries in the npx cache",
            },
            {
              name: "rm",
              description:
                "Remove given entries or all entries from the npx cache",
              args: { name: "key", isOptional: true, isVariadic: true },
            },
            {
              name: "info",
              description:
                "Get detailed information about given entries in the npx cache",
              args: { name: "key", isVariadic: true },
            },
          ],
        },
      ],
      options: persistent(pick("cache")),
    },
    {
      name: ["ci", "clean-install", "ic", "install-clean"],
      description: "Clean install a project",
      // --audit, --registry and --script-shell are honored but not in `--help`
      options: [
        ...ciOptions,
        npmFlags.audit,
        npmFlags.registry,
        npmFlags["script-shell"],
      ],
    },
    { name: "completion", description: "Tab completion for npm" },
    {
      name: ["config", "c"],
      description: "Manage the npm configuration files",
      subcommands: [
        {
          name: "set",
          description: "Sets each config key to its value",
          args: { name: "key=value", isVariadic: true },
        },
        {
          name: "get",
          description: "Echo the config value(s) to stdout",
          args: { name: "key", isOptional: true, isVariadic: true },
        },
        {
          name: "list",
          description: "Show all the config settings",
        },
        {
          name: "delete",
          description: "Deletes the key from all configuration files",
          args: { name: "key", isVariadic: true },
        },
        {
          name: "edit",
          description: "Opens the config file in an editor",
        },
        {
          name: "fix",
          description:
            "Attempts to repair invalid configuration items, such as attaching authentication configuration to the configured registry",
        },
      ],
      options: persistent(pick("json", "global", "editor", "location", "long")),
    },
    {
      name: ["dedupe", "ddp"],
      description: "Reduce duplication in the package tree",
      options: pick(
        "install-strategy",
        "legacy-bundling",
        "global-style",
        "strict-peer-deps",
        "no-package-lock",
        "omit",
        "include",
        "ignore-scripts",
        "allow-directory",
        "allow-file",
        "allow-git",
        "allow-remote",
        "no-audit",
        "no-bin-links",
        "no-fund",
        "dry-run",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "install-links"
      ),
    },
    {
      name: "deny-scripts",
      description: "Deny install scripts for specific dependencies",
      args: {
        name: "pkg",
        isOptional: true,
        isVariadic: true,
        generators: dependenciesGenerator,
      },
      options: scriptsApprovalOptions,
    },
    {
      name: "deprecate",
      description: "Deprecate a version of a package",
      args: [{ name: "package-spec" }, { name: "message" }],
      options: pick("registry", "otp", "dry-run"),
    },
    {
      name: "diff",
      description: "The registry diff command",
      args: {
        name: "paths",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: pick(
        "diff",
        "diff-name-only",
        "diff-unified",
        "diff-ignore-all-space",
        "diff-no-prefix",
        "diff-src-prefix",
        "diff-dst-prefix",
        "diff-text",
        "global",
        "tag",
        "workspace",
        "workspaces",
        "include-workspace-root"
      ),
    },
    {
      name: "dist-tag",
      description: "Modify package distribution tags",
      subcommands: [
        {
          name: "add",
          description: "Tag the specified version of a package",
          args: [
            { name: "package-spec", description: "Package with version" },
            { name: "tag", isOptional: true },
          ],
        },
        {
          name: "rm",
          description: "Clear a tag that is no longer in use from the package",
          args: [{ name: "package-spec" }, { name: "tag" }],
        },
        {
          name: "ls",
          description: "Show all of the dist-tags for a package",
          args: { name: "package-spec", isOptional: true },
        },
      ],
      options: persistent(
        pick("workspace", "workspaces", "include-workspace-root")
      ),
    },
    {
      name: ["docs", "home"],
      description: "Open documentation for a package in a web browser",
      args: {
        name: "package",
        isOptional: true,
        generators: npmSearchGenerator,
        debounce: true,
        isVariadic: true,
      },
      options: pick(
        "browser",
        "no-browser",
        "registry",
        "workspace",
        "workspaces",
        "include-workspace-root"
      ),
    },
    {
      name: "doctor",
      description: "Check the health of your npm environment",
      args: {
        name: "check",
        isOptional: true,
        isVariadic: true,
        suggestions: [
          "connection",
          "registry",
          "versions",
          "environment",
          "permissions",
          "cache",
        ],
      },
      options: pick("registry"),
    },
    {
      name: "edit",
      description: "Edit an installed package",
      args: {
        name: "pkg",
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      options: pick("editor"),
    },
    {
      name: ["exec", "x"],
      description: "Run a command from a local or remote npm package",
      args: {
        name: "command",
        isOptional: true,
        isVariadic: true,
      },
      options: [
        ...pick(
          "package",
          "call",
          "workspace",
          "workspaces",
          "include-workspace-root",
          "allow-scripts",
          "strict-allow-scripts",
          "dangerously-allow-all-scripts"
        ),
        {
          ...npmFlags.yes,
          description:
            "Automatically answer 'yes' to the prompt to install missing packages",
          exclusiveOn: ["--no"],
        },
        {
          name: "--no",
          description:
            "Automatically answer 'no' to the prompt to install missing packages",
          exclusiveOn: ["-y", "--yes"],
        },
      ],
    },
    {
      name: ["explain", "why"],
      description: "Explain installed packages",
      args: {
        name: "package-spec",
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
        isVariadic: true,
      },
      // -ws is honored (explain supports workspaces) but not in `--help`
      options: pick("json", "workspace", "workspaces"),
    },
    {
      name: "explore",
      description: "Browse an installed package",
      args: {
        name: "package",
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      options: pick("shell"),
    },
    {
      name: "find-dupes",
      description: "Find duplication in the package tree",
      options: pick(
        "install-strategy",
        "legacy-bundling",
        "global-style",
        "strict-peer-deps",
        "no-package-lock",
        "omit",
        "include",
        "ignore-scripts",
        "no-audit",
        "no-bin-links",
        "no-fund",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "install-links"
      ),
    },
    {
      name: "fund",
      description: "Retrieve funding information",
      args: {
        name: "package-spec",
        isOptional: true,
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      options: pick(
        "json",
        "browser",
        "no-browser",
        "unicode",
        "no-unicode",
        "workspace",
        "which"
      ),
    },
    {
      name: "get",
      description: "Get a value from the npm configuration",
      args: { name: "key", isOptional: true, isVariadic: true },
      options: pick("long"),
    },
    {
      name: "help",
      description: "Get help on npm",
      args: {
        name: "term",
        isVariadic: true,
        description: "Terms to search for",
      },
      options: pick("viewer"),
    },
    {
      name: "help-search",
      description: "Search npm help documentation",
      args: {
        name: "text",
        description: "Text to search for",
      },
      options: pick("long"),
    },
    {
      name: ["install-ci-test", "cit", "clean-install-test"],
      description: "Install a project with a clean slate and run tests",
      options: ciOptions,
    },
    {
      name: "install-scripts",
      description: "Manage install-script approvals for dependencies",
      subcommands: [
        {
          name: "approve",
          description:
            "Approve install scripts for packages, pinned to their installed version",
          args: {
            name: "pkg",
            isOptional: true,
            isVariadic: true,
            generators: dependenciesGenerator,
          },
        },
        {
          name: "deny",
          description: "Deny install scripts for packages so they stay blocked",
          args: {
            name: "pkg",
            isOptional: true,
            isVariadic: true,
            generators: dependenciesGenerator,
          },
        },
        {
          name: "ls",
          description: "List packages whose install scripts still need review",
        },
        {
          name: "prune",
          description: "Remove stale allowScripts entries",
        },
      ],
      options: persistent(
        pick("all", "no-allow-scripts-pin", "dry-run", "json")
      ),
    },
    {
      name: ["install-test", "it"],
      description: "Install package(s) and run tests",
      args: {
        name: "package",
        isOptional: true,
        generators: npmSearchGenerator,
        debounce: true,
        isVariadic: true,
      },
      options: installOptions,
    },
    {
      name: ["link", "ln"],
      description: "Symlink a package folder",
      args: { name: "path", isOptional: true, template: "filepaths" },
      options: pick(
        "save",
        "no-save",
        "save-prod",
        "save-dev",
        "save-optional",
        "save-peer",
        "save-bundle",
        "save-exact",
        "global",
        "install-strategy",
        "legacy-bundling",
        "global-style",
        "strict-peer-deps",
        "no-package-lock",
        "omit",
        "include",
        "ignore-scripts",
        "allow-directory",
        "allow-file",
        "allow-git",
        "allow-remote",
        "no-audit",
        "no-bin-links",
        "no-fund",
        "dry-run",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "install-links"
      ),
    },
    {
      name: "logout",
      description: "Log out of the registry",
      options: pick("registry", "scope"),
    },
    {
      name: ["ls", "list"],
      description: "List installed packages",
      options: lsOptions,
      args: { name: "[@scope]/pkg", isOptional: true, isVariadic: true },
    },
    {
      name: ["ll", "la"],
      description: "List installed packages with extended information",
      options: lsOptions,
      args: { name: "[@scope]/pkg", isOptional: true, isVariadic: true },
    },
    {
      name: "org",
      description: "Manage orgs",
      subcommands: [
        {
          name: "set",
          description: "Add a user to an org or manage roles",
          args: [
            {
              name: "orgname",
              description: "Organization name",
            },
            {
              name: "username",
              description: "User name",
            },
            {
              name: "role",
              isOptional: true,
              suggestions: ["developer", "admin", "owner"],
            },
          ],
        },
        {
          name: "rm",
          description: "Remove a user from an org",
          args: [
            {
              name: "orgname",
              description: "Organization name",
            },
            {
              name: "username",
              description: "User name",
            },
          ],
        },
        {
          name: "ls",
          description:
            "List users in an org or see what roles a particular user has in an org",
          args: [
            {
              name: "orgname",
              description: "Organization name",
            },
            {
              name: "username",
              description: "User name",
              isOptional: true,
            },
          ],
        },
      ],
      options: persistent(pick("registry", "otp", "json", "parseable")),
    },
    {
      name: "outdated",
      description: "Check for outdated packages",
      args: {
        name: "[<@scope>/]<pkg>",
        isVariadic: true,
        isOptional: true,
      },
      // -ws is honored (outdated supports workspaces) but not in `--help`
      options: pick(
        "all",
        "json",
        "long",
        "parseable",
        "global",
        "workspace",
        "workspaces",
        "before",
        "min-release-age",
        "min-release-age-exclude"
      ),
    },
    {
      name: ["owner", "author"],
      description: "Manage package owners",
      subcommands: [
        {
          name: "ls",
          description:
            "List all the users who have access to modify a package and push new versions. Handy when you need to know who to bug for help",
          args: { name: "[@scope/]pkg" },
        },
        {
          name: "add",
          description:
            "Add a new user as a maintainer of a package. This user is enabled to modify metadata, publish new versions, and add other owners",
          args: [{ name: "user" }, { name: "[@scope/]pkg" }],
        },
        {
          name: "rm",
          description:
            "Remove a user from the package owner list. This immediately revokes their privileges",
          args: [{ name: "user" }, { name: "[@scope/]pkg" }],
        },
      ],
      options: persistent(pick("registry", "otp", "workspace", "workspaces")),
    },
    {
      name: "pack",
      description: "Create a tarball from a package",
      args: {
        name: "[<@scope>/]<pkg>",
        isOptional: true,
      },
      options: pick(
        "dry-run",
        "json",
        "pack-destination",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "ignore-scripts"
      ),
    },
    {
      name: "patch",
      description:
        "Apply local patches to installed dependencies (a bare <pkg> runs `patch add`)",
      args: {
        name: "pkg",
        description: "Package to prepare for editing, as <pkg>[@<version>]",
        isOptional: true,
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      subcommands: [
        {
          name: "add",
          description: "Prepare an installed package for editing",
          args: {
            name: "pkg",
            description: "<pkg>[@<version>]",
            filterStrategy: "fuzzy",
            generators: dependenciesGenerator,
          },
        },
        {
          name: "commit",
          description:
            "Write the changes in an edit directory to a patch file and register it",
          args: { name: "edit-dir", template: "folders" },
        },
        {
          name: "update",
          description: "Rebase an existing patch onto a new version",
          args: {
            name: "pkg",
            description: "<pkg>[@<old-version>]",
            filterStrategy: "fuzzy",
            generators: dependenciesGenerator,
          },
        },
        {
          name: "ls",
          description: "List the registered patches",
        },
        {
          name: "rm",
          description: "Remove a registered patch",
          args: {
            name: "pkg",
            description: "<pkg>[@<version>]",
            filterStrategy: "fuzzy",
            generators: dependenciesGenerator,
          },
        },
      ],
      options: persistent(
        pick(
          "patches-dir",
          "allow-unused-patches",
          "ignore-patch-failures",
          "edit-dir",
          "ignore-existing",
          "keep-edit-dir",
          "to",
          "registry"
        )
      ),
    },
    {
      name: "ping",
      description: "Ping npm registry",
      options: pick("registry"),
    },
    {
      name: "pkg",
      description: "Manages your package.json",
      subcommands: [
        {
          name: "get",
          description:
            "Retrieves a value key, defined in your package.json file. It is possible to get multiple values and values for child fields",
          args: {
            name: "field",
            description:
              "Name of the field to get. You can view child fields by separating them with a period",
            isVariadic: true,
          },
        },
        {
          name: "set",
          description:
            "Sets a value in your package.json based on the field value. It is possible to set multiple values and values for child fields",
          args: {
            // Format is <field>=<value>. How to achieve this?
            name: "field",
            description:
              "Name of the field to set. You can set child fields by separating them with a period",
            isVariadic: true,
          },
        },
        {
          name: "delete",
          description: "Deletes a key from your package.json",
          args: {
            name: "key",
            description:
              "Name of the key to delete. You can delete child fields by separating them with a period",
            isVariadic: true,
          },
        },
        {
          name: "fix",
          description: "Auto corrects common errors in your package.json",
        },
      ],
      options: persistent(pick("force", "json", "workspace", "workspaces")),
    },
    {
      name: "prefix",
      description: "Display prefix",
      options: pick("global"),
    },
    {
      name: "profile",
      description: "Change settings on your registry profile",
      subcommands: [
        {
          name: "get",
          description:
            "Display all of the properties of your profile, or one or more specific properties",
          args: {
            name: "property",
            isOptional: true,
            description: "Property name",
          },
        },
        {
          name: "set",
          description: "Set the value of a profile property",
          args: [
            {
              name: "property",
              description: "Property name",
              suggestions: [
                "email",
                "fullname",
                "homepage",
                "freenode",
                "twitter",
                "github",
              ],
            },
            {
              name: "value",
              description: "Property value",
            },
          ],
          subcommands: [
            {
              name: "password",
              description:
                "Change your password. This is interactive, you'll be prompted for your current password and a new password",
            },
          ],
        },
        {
          name: "enable-2fa",
          description: "Enables two-factor authentication",
          args: {
            name: "mode",
            description:
              "Mode for two-factor authentication. Defaults to auth-and-writes mode",
            isOptional: true,
            suggestions: [
              {
                name: "auth-only",
                description:
                  "Require an OTP when logging in or making changes to your account's authentication",
              },
              {
                name: "auth-and-writes",
                description:
                  "Requires an OTP at all the times auth-only does, and also requires one when publishing a module, setting the latest dist-tag, or changing access via npm access and npm owner",
              },
            ],
          },
        },
        {
          name: "disable-2fa",
          description: "Disables two-factor authentication",
        },
      ],
      options: persistent(pick("registry", "json", "parseable", "otp")),
    },
    {
      name: "prune",
      description: "Remove extraneous packages",
      args: {
        name: "[<@scope>/]<pkg>",
        isOptional: true,
        isVariadic: true,
      },
      options: [
        ...pick(
          "omit",
          "include",
          "dry-run",
          "json",
          "foreground-scripts",
          "ignore-scripts",
          "workspace",
          "workspaces",
          "include-workspace-root",
          "install-links"
        ),
        {
          name: "--production",
          description: "Alias for --omit=dev (deprecated, use --omit=dev)",
          deprecated: true,
        },
      ],
    },
    {
      name: "publish",
      description: "Publish a package",
      args: {
        name: "tarball|folder",
        isOptional: true,
        description:
          "A url or file path to a gzipped tar archive containing a single folder with a package.json file inside | A folder containing a package.json file",
        template: ["folders"],
      },
      options: pick(
        "tag",
        "access",
        "dry-run",
        "otp",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "provenance",
        "provenance-file"
      ),
    },
    {
      name: "query",
      description: "Retrieve a filtered list of packages",
      args: {
        name: "selector",
        description: "Dependency selector, e.g. ':root > .prod'",
      },
      options: pick(
        "global",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "package-lock-only",
        "expect-results",
        "no-expect-results",
        "expect-result-count",
        "before",
        "min-release-age",
        "min-release-age-exclude"
      ),
    },
    {
      name: ["rebuild", "rb"],
      description: "Rebuild a package",
      args: {
        name: "[<@scope>/]<pkg>[@<version>]",
        isOptional: true,
        isVariadic: true,
      },
      options: pick(
        "global",
        "no-bin-links",
        "foreground-scripts",
        "ignore-scripts",
        "allow-scripts",
        "strict-allow-scripts",
        "dangerously-allow-all-scripts",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "install-links"
      ),
    },
    {
      name: "repo",
      description: "Open package repository page in the browser",
      args: {
        name: "package",
        isOptional: true,
        generators: npmSearchGenerator,
        debounce: true,
        isVariadic: true,
      },
      options: pick(
        "browser",
        "no-browser",
        "registry",
        "workspace",
        "workspaces",
        "include-workspace-root"
      ),
    },
    {
      name: "restart",
      description: "Restart a package",
      options: lifecycleScriptOptions("restart"),
    },
    {
      name: "root",
      description: "Display npm root",
      options: pick("global"),
    },
    {
      name: "sbom",
      description: "Generate a Software Bill of Materials (SBOM)",
      options: pick(
        "omit",
        "package-lock-only",
        "sbom-format",
        "sbom-type",
        "workspace",
        "workspaces"
      ),
    },
    {
      name: ["search", "s", "se", "find"],
      description: "Search for packages",
      args: {
        name: "search terms",
        isVariadic: true,
      },
      options: pick(
        "json",
        "color",
        "no-color",
        "parseable",
        "no-description",
        "searchlimit",
        "searchopts",
        "searchexclude",
        "registry",
        "prefer-online",
        "prefer-offline",
        "offline"
      ),
    },
    {
      name: "set",
      description: "Set a value in the npm configuration",
      args: { name: "key=value", isVariadic: true },
      options: pick("global", "location"),
    },
    {
      name: "stage",
      description:
        "Stage packages for publishing, deferring proof-of-presence (2FA) to a later point in time",
      subcommands: [
        {
          name: "publish",
          description:
            "Stage a package for publishing, deferring proof-of-presence (2FA) to a later point in time",
          args: {
            name: "package-spec",
            isOptional: true,
            template: ["folders"],
          },
          options: pick(
            "tag",
            "access",
            "dry-run",
            "otp",
            "workspace",
            "workspaces",
            "include-workspace-root",
            "provenance",
            "provenance-file"
          ),
        },
        {
          name: "list",
          description: "List all staged package versions",
          args: { name: "package-spec", isOptional: true },
          options: pick("json", "registry"),
        },
        {
          name: "view",
          description: "View details of a specific staged package",
          args: { name: "stage-id" },
          options: pick("json", "registry"),
        },
        {
          name: "approve",
          description:
            "Approve a staged package, publishing it to the npm registry",
          args: { name: "stage-id" },
          options: pick("otp", "registry"),
        },
        {
          name: "reject",
          description: "Reject a staged package, removing it from the registry",
          args: { name: "stage-id" },
          options: pick("otp", "registry"),
        },
        {
          name: "download",
          description:
            "Download the tarball of a staged package for inspection",
          args: { name: "stage-id" },
          options: pick("json", "registry"),
        },
      ],
    },
    {
      name: "start",
      description: "Start a package",
      options: lifecycleScriptOptions("start"),
    },
    {
      name: "stop",
      description: "Stop a package",
      options: lifecycleScriptOptions("stop"),
    },
    {
      name: "team",
      description: "Manage organization teams and team memberships",
      subcommands: [
        {
          name: "create",
          description: "Create a new team",
          args: { name: "scope:team" },
        },
        {
          name: "destroy",
          description: "Destroy an existing team",
          args: { name: "scope:team" },
        },
        {
          name: "add",
          description: "Add a user to an existing team",
          args: [{ name: "scope:team" }, { name: "user" }],
        },
        {
          name: "rm",
          description: "Remove a user from a team they belong to",
          args: [{ name: "scope:team" }, { name: "user" }],
        },
        {
          name: "ls",
          description:
            "List the teams of a scope, or the members of a team when given scope:team",
          args: { name: "scope|scope:team" },
        },
      ],
      options: persistent(pick("registry", "otp", "parseable", "json")),
    },
    {
      name: ["test", "tst", "t"],
      description: "Test a package",
      options: lifecycleScriptOptions("test"),
    },
    {
      name: "token",
      description: "Manage your authentication tokens",
      subcommands: [
        {
          name: "list",
          description: "Shows a table of all active authentication tokens",
        },
        {
          name: "create",
          description: "Create a new authentication token",
        },
        {
          name: "revoke",
          description:
            "Immediately removes an authentication token from the registry. You will no longer be able to use it",
          args: { name: "id|token" },
        },
      ],
      options: persistent(
        pick(
          "name",
          "token-description",
          "expires",
          "packages",
          "packages-all",
          "scopes",
          "orgs",
          "packages-and-scopes-permission",
          "orgs-permission",
          "cidr",
          "bypass-2fa",
          "password",
          "registry",
          "otp",
          "read-only",
          // honored by `token list`/`token create`, not in `--help`
          "json",
          "parseable"
        )
      ),
    },
    {
      name: "trust",
      description:
        "Create a trusted relationship between a package and an OIDC provider",
      subcommands: [
        {
          name: "github",
          description:
            "Create a trusted relationship between a package and GitHub Actions",
          args: { name: "package", isOptional: true },
          options: [
            {
              name: "--file",
              description:
                "Name of the workflow file within the repository's .github folder (must end in yaml or yml)",
              isRequired: true,
              args: { name: "file" },
            },
            {
              name: ["--repository", "--repo"],
              description: "Name of the repository in the format owner/repo",
              args: { name: "repository" },
            },
            {
              name: ["--environment", "--env"],
              description: "CI environment name",
              args: { name: "environment" },
            },
            ...trustPermissionOptions,
            ...trustCreateOptions,
          ],
        },
        {
          name: "gitlab",
          description:
            "Create a trusted relationship between a package and GitLab CI/CD",
          args: { name: "package", isOptional: true },
          options: [
            {
              name: "--file",
              description: "Name of the pipeline file (e.g. .gitlab-ci.yml)",
              isRequired: true,
              args: { name: "file" },
            },
            {
              name: "--project",
              description:
                "Name of the project in the format group/project or group/subgroup/project",
              args: { name: "project" },
            },
            {
              name: ["--environment", "--env"],
              description: "CI environment name",
              args: { name: "environment" },
            },
            ...trustPermissionOptions,
            ...trustCreateOptions,
          ],
        },
        {
          name: "circleci",
          description:
            "Create a trusted relationship between a package and CircleCI",
          args: { name: "package", isOptional: true },
          options: [
            {
              name: "--org-id",
              description: "CircleCI organization UUID",
              isRequired: true,
              args: { name: "org-id" },
            },
            {
              name: "--project-id",
              description: "CircleCI project UUID",
              isRequired: true,
              args: { name: "project-id" },
            },
            {
              name: "--pipeline-definition-id",
              description: "CircleCI pipeline definition UUID",
              isRequired: true,
              args: { name: "pipeline-definition-id" },
            },
            {
              name: "--vcs-origin",
              description:
                "CircleCI repository origin in the format provider/owner/repo",
              isRequired: true,
              args: { name: "vcs-origin" },
            },
            {
              name: "--context-id",
              description: "CircleCI context UUID to match",
              isRepeatable: true,
              args: { name: "context-id" },
            },
            ...trustPermissionOptions,
            ...trustCreateOptions,
          ],
        },
        {
          name: "list",
          description: "List trusted relationships for a package",
          args: { name: "package", isOptional: true },
          options: pick("json", "registry"),
        },
        {
          name: "revoke",
          description: "Revoke a trusted relationship for a package",
          args: { name: "package", isOptional: true },
          options: [
            {
              name: "--id",
              description: "ID of the trusted relationship to revoke",
              isRequired: true,
              args: { name: "trust-id" },
            },
            ...pick("dry-run", "registry"),
          ],
        },
      ],
    },
    {
      name: "undeprecate",
      description: "Undeprecate a version of a package",
      args: { name: "package-spec" },
      options: pick("registry", "otp", "dry-run"),
    },
    uninstallSubcommand(["uninstall", "unlink", "remove", "rm", "r", "un"]),
    {
      name: "unpublish",
      description: "Remove a package from the registry",
      args: {
        name: "[<@scope>/]<pkg>[@<version>]",
        isOptional: true,
      },
      options: pick("dry-run", "force", "workspace", "workspaces"),
    },
    {
      name: ["update", "upgrade", "up", "u"],
      description: "Update packages",
      args: {
        name: "pkg",
        isOptional: true,
        isVariadic: true,
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      options: pick(
        "save",
        "no-save",
        "save-prod",
        "save-dev",
        "save-optional",
        "save-peer",
        "save-bundle",
        "global",
        "install-strategy",
        "legacy-bundling",
        "global-style",
        "omit",
        "include",
        "strict-peer-deps",
        "no-package-lock",
        "foreground-scripts",
        "ignore-scripts",
        "allow-scripts",
        "strict-allow-scripts",
        "dangerously-allow-all-scripts",
        "no-audit",
        "before",
        "min-release-age",
        "min-release-age-exclude",
        "no-bin-links",
        "no-fund",
        "dry-run",
        "workspace",
        "workspaces",
        "include-workspace-root",
        "install-links"
      ),
    },
    {
      name: "version",
      description: "Bump a package version",
      args: {
        name: "newversion",
        isOptional: true,
        suggestions: [
          "major",
          "minor",
          "patch",
          "premajor",
          "preminor",
          "prepatch",
          "prerelease",
          "from-git",
        ],
      },
      options: pick(
        "allow-same-version",
        "no-commit-hooks",
        "no-git-tag-version",
        "json",
        "preid",
        "sign-git-tag",
        "save",
        "no-save",
        "workspace",
        "workspaces",
        "no-workspaces-update",
        "include-workspace-root",
        "ignore-scripts"
      ),
    },
    {
      name: ["view", "v", "info", "show"],
      description: "View registry info",
      args: [
        {
          name: "package-spec",
          isOptional: true,
          generators: npmSearchGenerator,
          debounce: true,
        },
        { name: "field", isOptional: true, isVariadic: true },
      ],
      options: pick(
        "json",
        "workspace",
        "workspaces",
        "include-workspace-root"
      ),
    },
    {
      name: "whoami",
      description: "Display npm username",
      options: pick("registry"),
    },
  ],
};

export default completionSpec;
