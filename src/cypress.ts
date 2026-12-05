// Cypress v16.5.0 (npm "latest", 2026-12-04). Source: --help of every command
// of the npm package, cli/lib/cli.ts, cli/lib/tap/build-program.ts,
// packages/cypress-sessions/lib/tap-contract.ts and
// packages/launcher/lib/known-browsers.ts at tag v16.5.0, plus
// https://docs.cypress.io/app/references/command-line

// `cypress tap sessions --json` prints a guidance string, not JSON, when nothing
// is running, so both generators fall back to an empty list.
const tapJson = <T>(out: string): T[] => {
  try {
    const parsed = JSON.parse(out);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const sessionGenerator: Fig.Generator = {
  script: ["cypress", "tap", "sessions", "--json"],
  postProcess: (out) =>
    tapJson<{ pid: number; projectRoot: string; testingType: string | null }>(
      out
    ).map((s) => ({
      name: String(s.pid),
      description: [s.projectRoot, s.testingType].filter(Boolean).join(" - "),
    })),
};

const specGenerator: Fig.Generator = {
  script: ["cypress", "tap", "specs", "--json"],
  postProcess: (out) =>
    tapJson<{ relativePath: string; lastModified?: string }>(out).map((s) => ({
      name: s.relativePath,
      description: s.lastModified ?? "Spec",
      icon: "fig://icon?type=file",
    })),
};

const browsers: Fig.Suggestion[] = [
  { name: "chrome", description: "Google Chrome" },
  { name: "chrome:beta", description: "Google Chrome Beta" },
  { name: "chrome:canary", description: "Google Chrome Canary" },
  { name: "chrome-for-testing", description: "Google Chrome for Testing" },
  { name: "chromium", description: "Chromium" },
  { name: "edge", description: "Microsoft Edge" },
  { name: "edge:beta", description: "Microsoft Edge Beta" },
  { name: "edge:canary", description: "Microsoft Edge Canary" },
  { name: "edge:dev", description: "Microsoft Edge Dev" },
  {
    name: "electron",
    description: "Electron (bundled; deprecated, use another browser)",
  },
  { name: "firefox", description: "Mozilla Firefox" },
  { name: "firefox:dev", description: "Firefox Developer Edition" },
  { name: "firefox:nightly", description: "Firefox Nightly" },
];

const browser: Fig.Option = {
  name: ["-b", "--browser"],
  description:
    "Run Cypress in the browser with the given name, or the browser at the given path",
  args: { name: "browser-name-or-path", suggestions: browsers },
};

const testingType: Fig.Option[] = [
  {
    name: "--component",
    description: "Run component tests",
    exclusiveOn: ["--e2e"],
  },
  {
    name: "--e2e",
    description: "Run end to end tests",
    exclusiveOn: ["--component"],
  },
];

const shared: Fig.Option[] = [
  ...testingType,
  {
    name: ["-c", "--config"],
    description:
      "Set configuration values, comma separated; overrides cypress.config.{js,ts,mjs,cjs,mts,cts}",
    args: { name: "config" },
  },
  {
    name: ["-C", "--config-file"],
    description:
      'Path to the config file (default: "cypress.config.{js,ts,mjs,cjs,mts,cts}")',
    args: { name: "config-file", template: "filepaths" },
  },
  {
    name: ["-e", "--env"],
    description:
      "Set environment variables, comma separated; overrides the config and cypress.env.json",
    args: { name: "env" },
  },
  {
    name: ["-x", "--expose"],
    description:
      "Set exposed public configuration variables, comma separated; overrides the config",
    args: { name: "expose" },
  },
  {
    name: ["-p", "--port"],
    description: "Run Cypress on a specific port; overrides the config",
    args: { name: "port" },
  },
  {
    name: ["-P", "--project"],
    description: "Path to the project",
    args: { name: "project-path", template: "folders" },
  },
];

// Internal: only registered when `--dev` is passed, for developing Cypress itself
const devFlag: Fig.Option = {
  name: "--dev",
  description: "Run Cypress in development and bypass the binary check",
  hidden: true,
};

const devFlags: Fig.Option[] = [
  devFlag,
  {
    name: "--inspect",
    description: "Enable the Node.js inspector (only with --dev)",
    dependsOn: ["--dev"],
    hidden: true,
  },
  {
    name: "--inspect-brk",
    description:
      "Enable the Node.js inspector and break before start (only with --dev)",
    dependsOn: ["--dev"],
    hidden: true,
  },
];

const reporters = [
  "spec",
  "dot",
  "list",
  "min",
  "progress",
  "landing",
  "nyan",
  "tap",
  "json",
  "json-stream",
  "doc",
  "markdown",
  "xunit",
  "junit",
  "teamcity",
];

// tap command options, from tap-contract.ts
const testId: Fig.Option = {
  name: ["-t", "--test-id"],
  description: "Test id, as listed by the reporter command",
  args: { name: "test-id" },
};

const commandId: Fig.Option = {
  name: ["-c", "--command-id"],
  description:
    'Command id from the reporter command: a row number, an e-prefixed event id, or hook-qualified like "h1:3"',
  args: { name: "command-id" },
};

const attempt: Fig.Option = {
  name: ["-a", "--attempt"],
  description: "1-based attempt; defaults to the latest",
  args: { name: "attempt" },
};

const selector = (dflt?: string): Fig.Option => ({
  name: ["-e", "--selector"],
  description: `A CSS selector matching exactly one element${
    dflt ? ` (default: ${dflt})` : ""
  }`,
  args: { name: "selector" },
});

const atIndex: Fig.Option = {
  name: "--at",
  description:
    "When a selector matches multiple elements, the 0-based index of the match to read",
  args: { name: "index" },
};

const completionSpec: Fig.Spec = {
  name: "cypress",
  description: "Test anything that runs in a browser",
  subcommands: [
    {
      name: "run",
      description: "Run Cypress tests from the CLI without the GUI",
      options: [
        browser,
        ...shared,
        {
          name: "--auto-cancel-after-failures",
          description:
            "Failed test threshold for auto cancellation when recording, or false to disable it",
          args: { name: "test-failure-count", suggestions: ["false"] },
        },
        {
          name: "--ci-build-id",
          description:
            "Unique identifier for a run on your CI provider; auto-detected for most providers",
          args: { name: "id" },
        },
        {
          name: "--group",
          description: "Named group for recorded runs in Cypress Cloud",
          args: { name: "name" },
        },
        {
          name: ["-k", "--key"],
          description:
            "Your secret Record Key; can be set with CYPRESS_RECORD_KEY instead",
          args: { name: "record-key" },
        },
        {
          name: "--headed",
          description: "Display the browser instead of running headlessly",
          exclusiveOn: ["--headless"],
        },
        {
          name: "--headless",
          description: "Hide the browser (default for cypress run)",
          exclusiveOn: ["--headed"],
        },
        {
          name: "--no-exit",
          description: "Keep the browser open after tests finish",
        },
        {
          name: "--parallel",
          description:
            "Run specs concurrently, load-balanced across multiple machines or processes",
        },
        {
          name: "--pass-with-no-tests",
          description: "Pass when no tests are found",
        },
        {
          name: "--posix-exit-codes",
          description: "Use POSIX exit codes for error handling",
        },
        {
          name: ["-q", "--quiet"],
          description: "Run quietly, using only the configured reporter",
        },
        {
          name: "--record",
          description:
            "Record the run, sending results, screenshots and videos to Cypress Cloud",
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
        },
        {
          name: ["-r", "--reporter"],
          description:
            'Mocha reporter to use, or a path to a custom one (default: "spec")',
          args: { name: "reporter", suggestions: reporters },
        },
        {
          name: ["-o", "--reporter-options"],
          description: "Options for the mocha reporter",
          args: { name: "reporter-options" },
        },
        {
          name: "--runner-ui",
          description: "Display the Cypress Runner UI",
          exclusiveOn: ["--no-runner-ui"],
        },
        {
          name: "--no-runner-ui",
          description: "Hide the Cypress Runner UI",
          exclusiveOn: ["--runner-ui"],
        },
        {
          name: ["-s", "--spec"],
          description:
            'Spec file(s) to run, comma separated; quote globs (default: "all")',
          args: { name: "spec", template: "filepaths" },
        },
        {
          name: ["-t", "--tag"],
          description: "Named tag(s) for recorded runs in Cypress Cloud",
          args: { name: "tag" },
        },
        ...devFlags,
      ],
    },
    {
      name: "open",
      description: "Open Cypress in the interactive GUI",
      options: [
        browser,
        ...shared,
        {
          name: ["-d", "--detached"],
          description: "Run the Cypress application in detached mode",
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
        },
        {
          name: "--global",
          description:
            "Force Cypress into global mode, as if it were globally installed",
        },
        {
          name: "--headless",
          description:
            "Start a session for cypress tap with the browser headless and the window hidden; needs --e2e or --component",
        },
        ...devFlags,
      ],
    },
    {
      name: "install",
      description:
        "Install the Cypress executable matching this package's version",
      options: [
        {
          name: ["-f", "--force"],
          description: "Force install the Cypress binary",
        },
      ],
    },
    {
      name: "verify",
      description: "Verify that Cypress is installed correctly and executable",
      options: [devFlag],
    },
    {
      name: "cache",
      description: "Manage the Cypress binary cache",
      subcommands: [
        {
          name: "list",
          description: "List cached binary versions",
          options: [
            {
              name: "--size",
              description: "Show the sizes of the cached folders",
            },
          ],
        },
        { name: "path", description: "Print the path to the binary cache" },
        { name: "clear", description: "Delete all cached binaries" },
        {
          name: "prune",
          description:
            "Delete all cached binaries except the version currently in use",
        },
      ],
    },
    {
      name: "tap",
      description:
        "Discover, control, and query an open-mode Cypress session from the command line",
      options: [
        {
          name: ["-s", "--session"],
          description: "Target a local Cypress session by its process id (PID)",
          args: { name: "pid", generators: sessionGenerator },
          isPersistent: true,
        },
        {
          name: "--json",
          description:
            "Print the raw JSON result instead of the human-readable rendering",
          isPersistent: true,
        },
        {
          name: "--timeout",
          description:
            "How long to wait on any single call into the session, in ms (default: 30000)",
          args: { name: "ms" },
          isPersistent: true,
        },
      ],
      subcommands: [
        {
          name: "sessions",
          description: "List the Cypress sessions this CLI can reach",
        },
        {
          name: "status",
          description: "Report where a Cypress session is in its lifecycle",
        },
        {
          name: "specs",
          description:
            "List the specs the Cypress session can run, most recently modified first",
        },
        {
          name: "run",
          description: "Run (or rerun) a spec by its project-relative path",
          args: { name: "spec", generators: specGenerator },
        },
        {
          name: "dom",
          description:
            "Read the application-under-test DOM as HTML: the page body, or one element and its children",
          options: [
            selector("body"),
            {
              name: ["-m", "--max-chars"],
              description: "Cap on returned HTML characters (default: 30000)",
              args: { name: "max-chars" },
            },
            atIndex,
          ],
        },
        {
          name: "aria",
          description:
            "Read the accessibility (ARIA) tree of the page body, or the subtree at a selector",
          options: [
            selector("body"),
            {
              name: ["-m", "--max-nodes"],
              description:
                "Cap on the number of accessibility nodes returned (default: 200)",
              args: { name: "max-nodes" },
            },
            atIndex,
          ],
        },
        {
          name: "inspect",
          description:
            "Retrieve the tag, attributes, computed styles, box model, and accessibility node of an element",
          options: [{ ...selector(), isRequired: true }, atIndex],
        },
        {
          name: "command",
          description:
            "Retrieve the reporter row, pinnable DOM snapshots, and console properties of one command in a test",
          options: [
            { ...testId, isRequired: true },
            { ...commandId, isRequired: true },
            attempt,
            {
              name: ["-d", "--depth"],
              description:
                'Levels of nested console properties to expand: a number or "all" (default: 3)',
              args: { name: "depth", suggestions: ["all"] },
            },
          ],
        },
        {
          name: "reporter",
          description:
            "Retrieve the test runner reporter for the spec or a specific test",
          options: [testId, { ...attempt, dependsOn: ["--test-id"] }],
        },
        {
          name: "pin",
          description:
            "Pin a command's DOM snapshot into the live application-under-test frame",
          options: [
            {
              ...testId,
              dependsOn: ["--command-id"],
              exclusiveOn: ["--clear"],
            },
            {
              ...commandId,
              dependsOn: ["--test-id"],
              exclusiveOn: ["--clear"],
            },
            attempt,
            {
              name: "--at",
              description:
                'Snapshot to pin: a name like "before"/"after" or a 1-based index (default: the last)',
              args: { name: "snapshot", suggestions: ["before", "after"] },
            },
            {
              name: "--clear",
              description:
                "Release the current pin and restore the app to its pre-pin state",
            },
          ],
        },
        {
          name: "run-state",
          description:
            "Report where the Cypress session is in its run lifecycle",
          hidden: true,
        },
        {
          name: "resolve-selector",
          description:
            "List a unique CSS selector for each element a selector matches",
          args: { name: "selector" },
          hidden: true,
        },
      ],
    },
    {
      name: "info",
      description: "Print Cypress and system information",
      options: [devFlag],
    },
    {
      name: "version",
      description: "Print Cypress version",
      options: [
        {
          name: "--component",
          description: "Component to report the version for",
          args: {
            name: "component",
            suggestions: ["package", "binary", "electron", "node"],
          },
        },
      ],
    },
    { name: "help", description: "Show CLI help and exit" },
  ],
  options: [
    { name: ["-v", "--version"], description: "Print Cypress version" },
    {
      name: ["-h", "--help"],
      description: "Show help for command",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
