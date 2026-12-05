// Biome v2.6.10 (npm `@biomejs/biome` latest, 2026-12-04). Source: `biome --help` and every command's and
// subcommand's `--help` (bpaf) from the @biomejs/cli-linux-x64@2.6.10 binary (identical to 2.6.9 apart from the
// version), hidden commands from crates/biome_cli/src/commands/mod.rs at tag @biomejs/biome@2.6.10.
// Biome is the fork of the discontinued Rome.

const boolean: Fig.Arg = {
  name: "boolean",
  suggestions: ["true", "false"],
};

const bool = (name: string, description: string): Fig.Option => ({
  name,
  description,
  args: boolean,
});

const choice = (
  name: string,
  description: string,
  suggestions: string[],
  argName = "value"
): Fig.Option => ({
  name,
  description,
  args: { name: argName, suggestions },
});

const number = (name: string, description: string): Fig.Option => ({
  name,
  description,
  args: { name: "number" },
});

const indentStyles = ["tab", "space"];
const lineEndings = ["lf", "crlf", "cr", "auto"];
const quoteStyles = ["double", "single"];
const attributePositions = ["multiline", "auto"];
const expandModes = ["auto", "always", "never"];

const pathsArg: Fig.Arg = {
  name: "path",
  description:
    "Files or directories to process (default: the current working directory)",
  template: ["filepaths", "folders"],
  isVariadic: true,
  isOptional: true,
};

// `CliOptions`: shared by most commands, listed in each command's help
const globalOptions: Fig.Option[] = [
  choice(
    "--colors",
    "Controls ANSI styling: off disables it, force enables it even when the output does not appear to support it",
    ["off", "force"],
    "mode"
  ),
  {
    name: "--use-server",
    description: "Connects to a running instance of the Biome daemon server",
  },
  {
    name: "--verbose",
    description:
      "Shows additional diagnostic details and lists the files that were processed or modified",
  },
  {
    name: "--config-path",
    description:
      "Sets the path to the configuration file or the directory where Biome should search for biome.json or biome.jsonc",
    args: { name: "path", template: ["filepaths", "folders"] },
  },
  {
    name: "--max-diagnostics",
    description:
      "Limits the number of diagnostics displayed; none removes the limit (default: 20)",
    args: { name: "number", suggestions: ["none"] },
  },
  {
    name: "--skip-parse-errors",
    description:
      "Skips files containing syntax errors instead of emitting an error diagnostic",
  },
  {
    name: "--no-errors-on-unmatched",
    description: "Does not emit an error when no files are processed",
  },
  {
    name: "--error-on-warnings",
    description:
      "Exits with an error status if any warning diagnostics are emitted",
  },
  choice(
    "--reporter",
    "Changes how diagnostics and the run summary are written (default: default)",
    [
      "default",
      "concise",
      "summary",
      "json",
      "json-pretty",
      "github",
      "gitlab",
      "junit",
      "checkstyle",
      "rdjson",
      "sarif",
    ],
    "reporter"
  ),
  {
    name: "--reporter-file",
    description: "Writes the reporter's output to this file",
    args: { name: "path", template: "filepaths" },
  },
  choice(
    "--diagnostic-level",
    "Sets the minimum diagnostic severity to display (default: info)",
    ["info", "warn", "error"],
    "level"
  ),
];

const logOptions: Fig.Option[] = [
  {
    name: "--log-file",
    description:
      "For file-processing commands, writes internal CLI logs to this file instead of standard output",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--log-prefix-name",
    description:
      "When starting the daemon server, sets the file name prefix used for rotated log files (default: server.log)",
    args: { name: "string" },
  },
  {
    name: "--log-path",
    description:
      "When starting the daemon server, sets the directory where log files are stored",
    args: { name: "path", template: "folders" },
  },
  choice(
    "--log-level",
    "For file-processing commands, sets the internal CLI logging level (default: none)",
    ["none", "tracing", "debug", "info", "warn", "error"],
    "level"
  ),
  choice(
    "--log-kind",
    "For file-processing commands, selects the internal CLI log format (default: pretty)",
    ["pretty", "compact", "json"],
    "kind"
  ),
];

const watcherOptions: Fig.Option[] = [
  choice(
    "--watcher-kind",
    "Selects how the daemon server detects file changes (default: recommended)",
    ["polling", "recommended", "none"],
    "kind"
  ),
  number(
    "--watcher-polling-interval",
    "How often the polling watcher checks for file changes, in milliseconds (default: 2000)"
  ),
];

const vcsOptions: Fig.Option[] = [
  bool(
    "--vcs-enabled",
    "Enables or disables version-control integration (default: false)"
  ),
  choice(
    "--vcs-client-kind",
    "Selects the version-control client",
    ["git"],
    "client"
  ),
  bool(
    "--vcs-use-ignore-file",
    "Controls whether Biome applies patterns from .gitignore, .git/info/exclude and .ignore files (default: false)"
  ),
  {
    name: "--vcs-root",
    description:
      "Sets the directory where Biome looks for version-control files",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--vcs-default-branch",
    description:
      "Sets the base branch used by --changed when --since is not provided",
    args: { name: "branch" },
  },
];

const filesOptions: Fig.Option[] = [
  number(
    "--files-max-size",
    "The maximum source-file size in bytes; larger files are skipped (default: 1 MiB)"
  ),
  bool(
    "--files-ignore-unknown",
    "Prevents Biome from emitting diagnostics for unrecognized file types (default: false)"
  ),
];

const jsonParserOptions: Fig.Option[] = [
  bool(
    "--json-parse-allow-comments",
    "Controls whether comments are allowed in files parsed as JSON"
  ),
  bool(
    "--json-parse-allow-trailing-commas",
    "Controls whether trailing commas are allowed in files parsed as JSON"
  ),
];

const cssParserOptions: Fig.Option[] = [
  bool(
    "--css-parse-css-modules",
    "Enables CSS Modules-specific syntax such as :local, :global, composes and @value"
  ),
  bool(
    "--css-parse-tailwind-directives",
    "Enables parsing Tailwind CSS 4.0 directives and functions (default: false)"
  ),
];

const markdownParserOptions: Fig.Option[] = [
  bool(
    "--md-parse-frontmatter",
    "Enables parsing frontmatter at the start of the file (default: false)"
  ),
];

// Global formatter settings. ponytail: Biome 2.6.10 also registers a second
// --bracket-same-line (JavaScript) and --bracket-spacing (GraphQL); only one
// entry per flag is kept here.
const formatterOptions: Fig.Option[] = [
  bool(
    "--format-with-errors",
    "Allows formatting files that contain syntax errors (default: false)"
  ),
  choice(
    "--indent-style",
    "Uses tabs or spaces for indentation (default: tab)",
    indentStyles,
    "style"
  ),
  number(
    "--indent-width",
    "Sets the indentation width, 0 through 24 (default: 2)"
  ),
  choice(
    "--line-ending",
    "Selects the line ending; auto uses the platform convention (default: lf)",
    lineEndings,
    "ending"
  ),
  number(
    "--line-width",
    "Sets the preferred maximum line width, 1 through 320 (default: 80)"
  ),
  choice(
    "--attribute-position",
    "The attribute position style in HTML-like languages (default: auto)",
    attributePositions,
    "position"
  ),
  bool(
    "--bracket-same-line",
    "Places the closing bracket of multiline HTML and JSX opening tags at the end of the last attribute line (default: false)"
  ),
  bool(
    "--bracket-spacing",
    "Controls spaces inside braces in supported single-line structures (default: true)"
  ),
  bool(
    "--delimiter-spacing",
    "Controls spaces immediately inside supported delimiters when their content fits on one line"
  ),
  choice(
    "--expand",
    "Controls whether arrays and objects are formatted on one line or multiple lines",
    expandModes,
    "mode"
  ),
  bool(
    "--trailing-newline",
    "Whether to add a trailing newline at the end of the file (default: true)"
  ),
  bool(
    "--use-editorconfig",
    "Controls whether Biome loads formatter settings from an .editorconfig file (default: false)"
  ),
];

// The flags every language formatter repeats as --<prefix>-formatter-*
const languageFormatterOptions = (
  prefix: string,
  language: string
): Fig.Option[] => [
  bool(
    `--${prefix}-formatter-enabled`,
    `Enables or disables the formatter for ${language}`
  ),
  choice(
    `--${prefix}-formatter-indent-style`,
    `The indent style applied to ${language} (inherits the global setting)`,
    indentStyles,
    "style"
  ),
  number(
    `--${prefix}-formatter-indent-width`,
    `The indentation width applied to ${language} (inherits the global setting)`
  ),
  choice(
    `--${prefix}-formatter-line-ending`,
    `The line ending applied to ${language} (inherits the global setting)`,
    lineEndings,
    "ending"
  ),
  number(
    `--${prefix}-formatter-line-width`,
    `The preferred maximum line width for ${language} (inherits the global setting)`
  ),
  bool(
    `--${prefix}-formatter-trailing-newline`,
    `Whether to add a trailing newline at the end of ${language} files`
  ),
];

const linterEnabled = (prefix: string, language: string): Fig.Option =>
  bool(
    `--${prefix}-linter-enabled`,
    `Enables or disables the linter for ${language}`
  );

const assistEnabled = (prefix: string, language: string): Fig.Option =>
  bool(
    `--${prefix}-assist-enabled`,
    `Enables or disables assist actions for ${language}`
  );

const javascriptFormatterOptions: Fig.Option[] = [
  ...languageFormatterOptions("javascript", "JavaScript"),
  choice(
    "--jsx-quote-style",
    "Selects the preferred quote style for JSX attribute values (default: double)",
    quoteStyles,
    "style"
  ),
  choice(
    "--quote-properties",
    "Controls whether quotes around object property names are preserved (default: as-needed)",
    ["preserve", "as-needed"],
    "mode"
  ),
  choice(
    "--trailing-commas",
    "Controls trailing commas in multiline comma-separated structures (default: all)",
    ["all", "es5", "none"],
    "style"
  ),
  choice(
    "--semicolons",
    "Prints semicolons after every statement or only where needed (default: always)",
    ["always", "as-needed"],
    "style"
  ),
  choice(
    "--arrow-parentheses",
    "Controls parentheses around arrow-function parameters (default: always)",
    ["always", "as-needed"],
    "style"
  ),
  choice(
    "--javascript-formatter-quote-style",
    "Selects the preferred quote style for JavaScript and TypeScript string literals (default: double)",
    quoteStyles,
    "style"
  ),
  choice(
    "--javascript-formatter-attribute-position",
    "The attribute position style in JSX elements (inherits the global setting)",
    attributePositions,
    "position"
  ),
  bool(
    "--javascript-formatter-bracket-spacing",
    "Controls spaces inside the braces of single-line object literals (inherits the global setting)"
  ),
  bool(
    "--javascript-formatter-delimiter-spacing",
    "Controls spaces immediately inside JavaScript and TypeScript delimiters when their content fits on one line"
  ),
  choice(
    "--javascript-formatter-expand",
    "Controls whether JavaScript arrays and objects are formatted on one line or multiple lines",
    expandModes,
    "mode"
  ),
  choice(
    "--javascript-formatter-operator-linebreak",
    "Whether to break binary expressions before or after the operator (default: after)",
    ["before", "after"],
    "position"
  ),
];

const jsonFormatterOptions: Fig.Option[] = [
  ...languageFormatterOptions("json", "JSON"),
  choice(
    "--json-formatter-trailing-commas",
    "Controls trailing commas in multiline JSON arrays and objects (default: none)",
    ["none", "all"],
    "style"
  ),
  choice(
    "--json-formatter-expand",
    "Controls whether JSON arrays and objects are formatted on one line or multiple lines",
    expandModes,
    "mode"
  ),
  bool(
    "--json-formatter-bracket-spacing",
    "Whether to insert spaces inside braces in object literals (inherits the global setting)"
  ),
  bool(
    "--json-formatter-delimiter-spacing",
    "Controls spaces inside JSON square brackets when their content fits on one line"
  ),
];

const cssFormatterOptions: Fig.Option[] = [
  ...languageFormatterOptions("css", "CSS"),
  choice(
    "--css-formatter-quote-style",
    "Selects the preferred quote style for CSS strings (default: double)",
    quoteStyles,
    "style"
  ),
  bool(
    "--css-formatter-delimiter-spacing",
    "Controls spaces inside CSS parentheses and square brackets when their content fits on one line"
  ),
];

const graphqlFormatterOptions: Fig.Option[] = [
  ...languageFormatterOptions("graphql", "GraphQL"),
  choice(
    "--graphql-formatter-quote-style",
    "Reserved for future formatter support; the current GraphQL formatter ignores it",
    quoteStyles,
    "style"
  ),
];

const htmlFormatterOptions: Fig.Option[] = [
  ...languageFormatterOptions("html", "HTML"),
  choice(
    "--html-formatter-attribute-position",
    "The attribute position style in HTML elements (inherits the global setting)",
    attributePositions,
    "position"
  ),
  bool(
    "--html-formatter-bracket-same-line",
    "Places the closing bracket of multiline HTML opening tags at the end of the last attribute line"
  ),
  choice(
    "--html-formatter-whitespace-sensitivity",
    "Controls how the formatter treats whitespace around text and child elements (default: css)",
    ["css", "strict", "ignore"],
    "mode"
  ),
  bool(
    "--html-formatter-indent-script-and-style",
    "Indents the content of <script> and <style> tags by one level (default: false)"
  ),
  choice(
    "--html-formatter-self-close-void-elements",
    "Controls whether void elements are self-closed (default: never)",
    ["always", "never"],
    "mode"
  ),
];

const markdownFormatterOptions: Fig.Option[] = [
  ...languageFormatterOptions("md", "Markdown"),
  choice(
    "--md-formatter-prose-wrap",
    "Controls whether Biome keeps, adds or removes line breaks in Markdown paragraphs",
    ["preserve", "always", "never"],
    "mode"
  ),
  bool(
    "--md-formatter-format-embeds",
    "Formats the code inside fenced code blocks, frontmatter and HTML blocks (default: true)"
  ),
];

const yamlFormatterOptions: Fig.Option[] = [
  // YAML has no --yaml-formatter-indent-style
  ...languageFormatterOptions("yaml", "YAML").filter(
    ({ name }) => name !== "--yaml-formatter-indent-style"
  ),
  choice(
    "--yaml-formatter-quote-style",
    "The type of quotes used in YAML code (default: double)",
    quoteStyles,
    "style"
  ),
  bool(
    "--yaml-formatter-bracket-spacing",
    "Whether to insert spaces inside non-empty single-line flow mappings and sequences"
  ),
];

const mdAnalyzeEmbedsOption = bool(
  "--md-analyze-embeds",
  "Runs the linter and assist actions on the code inside fenced code blocks, frontmatter and HTML blocks (default: false)"
);

// Languages with a --<prefix>-linter-enabled flag on `biome lint`
const lintLanguages: [string, string][] = [
  ["javascript", "JavaScript"],
  ["json", "JSON"],
  ["css", "CSS"],
  ["graphql", "GraphQL"],
  ["md", "Markdown"],
];

// The full `Configuration` (biome.json) as `check` and `ci` expose it
const configurationOptions: Fig.Option[] = [
  ...jsonParserOptions,
  ...cssParserOptions,
  ...markdownParserOptions,
  ...vcsOptions,
  ...filesOptions,
  ...formatterOptions,
  ...javascriptFormatterOptions,
  ...jsonFormatterOptions,
  ...cssFormatterOptions,
  ...graphqlFormatterOptions,
  ...languageFormatterOptions("grit", "GritQL"),
  ...htmlFormatterOptions,
  ...markdownFormatterOptions,
  ...yamlFormatterOptions,
  bool(
    "--jsx-everywhere",
    "Controls whether .js, .mjs and .cjs files may contain JSX syntax (default: true)"
  ),
  mdAnalyzeEmbedsOption,
  ...[
    ...lintLanguages,
    ["yaml", "YAML"],
    ["grit", "GritQL"],
    ["html", "HTML"],
  ].map(([prefix, language]) => linterEnabled(prefix, language)),
  ...[
    ["javascript", "JavaScript"],
    ["json", "JSON"],
    ["css", "CSS"],
    ["graphql", "GraphQL"],
    ["grit", "GritQL"],
    ["html", "HTML"],
  ].map(([prefix, language]) => assistEnabled(prefix, language)),
];

const toolToggleOptions: Fig.Option[] = [
  bool(
    "--formatter-enabled",
    "Enables or disables formatting checks for this command"
  ),
  bool(
    "--linter-enabled",
    "Enables or disables linting checks for this command"
  ),
  bool(
    "--assist-enabled",
    "Enables or disables assist actions for this command"
  ),
  bool(
    "--enforce-assist",
    "Fails the command if required assist actions are not applied (default: true)"
  ),
];

const writeOption = (description: string): Fig.Option => ({
  name: ["--write", "--fix"],
  description,
});

const stdinFilePathOption: Fig.Option = {
  name: "--stdin-file-path",
  description:
    "Reads code from standard input and writes the processed code to standard output; the path picks the language",
  args: { name: "path", template: "filepaths" },
};

const changedOptions = (verb: string): Fig.Option[] => [
  {
    name: "--changed",
    description: `${verb} only files with committed changes compared to vcs.defaultBranch or --since`,
  },
  {
    name: "--since",
    description:
      "Sets the base reference used by --changed, overriding vcs.defaultBranch",
    args: { name: "ref" },
    dependsOn: ["--changed"],
  },
];

const stagedOption = (verb: string): Fig.Option => ({
  name: "--staged",
  description: `${verb} only staged files`,
});

const ruleFilterOptions = (what: string, selector: string): Fig.Option[] => [
  {
    name: "--only",
    description: `Runs only the given ${what}`,
    isRepeatable: true,
    args: { name: "selector", description: selector },
  },
  {
    name: "--skip",
    description: `Skips the given ${what}; takes precedence over --only`,
    isRepeatable: true,
    args: { name: "selector", description: selector },
  },
];

const profileOptions: Fig.Option[] = [
  {
    name: "--profile-rules",
    description: "Reports how long each rule takes to run",
  },
  {
    name: "--profile-type-inference",
    description:
      "Enables type-inference profiling output, grouped and ranked by source file",
  },
];

// bpaf also accepts a parent command's flags after its subcommand
// (`biome migrate eslint --write`)
const persistent = (options: Fig.Option[]): Fig.Option[] =>
  options.map((option) => ({ ...option, isPersistent: true }));

const watchOption: Fig.Option = {
  name: "--watch",
  description:
    "After the initial run, watches the selected paths and reprocesses modified files",
};

const completionSpec: Fig.Spec = {
  name: "biome",
  description:
    "Biome's command-line interface for checking, formatting and linting files, managing configuration and interacting with the daemon",
  options: [
    {
      name: ["-h", "--help"],
      description: "Prints help information",
      isPersistent: true,
    },
    {
      name: ["-V", "--version"],
      description: "Prints version information",
    },
  ],
  subcommands: [
    {
      name: "version",
      description:
        "Prints the Biome CLI version and information about the connected daemon server, if any",
      options: globalOptions,
    },
    {
      name: "upgrade",
      description: "Upgrades Biome to the latest stable version",
    },
    {
      name: "rage",
      description:
        "Prints a troubleshooting report with CLI, platform, environment, configuration, workspace and daemon information",
      options: [
        {
          name: "--daemon-logs",
          description:
            "Includes the latest daemon server log, or discovers running daemon servers when not connected to one",
        },
        {
          name: "--formatter",
          description:
            "Includes the formatter settings loaded from the Biome configuration",
        },
        {
          name: "--linter",
          description:
            "Includes the linter settings and enabled lint rules loaded from the Biome configuration",
        },
        ...globalOptions,
        ...logOptions,
      ],
    },
    {
      name: "start",
      description:
        "Starts the Biome daemon server used by third-party clients such as editor extensions",
      options: [...logOptions, ...watcherOptions],
    },
    {
      name: "stop",
      description: "Stops the Biome daemon server if it is running",
    },
    {
      name: "check",
      description:
        "Checks the specified files for formatting, linting and assist actions",
      args: pathsArg,
      options: [
        writeOption(
          "Applies formatting changes, safe lint fixes and safe assist actions"
        ),
        {
          name: "--unsafe",
          description:
            "Allows --write or --fix to apply unsafe fixes and assist actions",
        },
        ...toolToggleOptions,
        ...profileOptions,
        stdinFilePathOption,
        stagedOption("Checks"),
        ...changedOptions("Checks"),
        ...ruleFilterOptions(
          "lint rule, assist action, group or domain",
          "GROUP|RULE|DOMAIN|ACTION|PLUGIN"
        ),
        watchOption,
        ...configurationOptions,
        ...globalOptions,
        ...logOptions,
      ],
    },
    {
      name: "lint",
      description: "Runs the linter on the specified files",
      args: pathsArg,
      options: [
        writeOption("Applies safe lint fixes"),
        {
          name: "--unsafe",
          description: "Allows --write or --fix to apply unsafe lint fixes",
        },
        {
          name: "--suppress",
          description:
            "Writes comment suppressions for lint rule violations instead of applying rule fixes",
        },
        {
          name: "--reason",
          description:
            "Adds an explanation to suppressions created by --suppress",
          args: { name: "string" },
          dependsOn: ["--suppress"],
        },
        mdAnalyzeEmbedsOption,
        ...ruleFilterOptions(
          "lint rule, rule group or domain",
          "GROUP|RULE|DOMAIN|PLUGIN"
        ),
        stdinFilePathOption,
        stagedOption("Lints"),
        ...changedOptions("Lints"),
        ...profileOptions,
        watchOption,
        ...jsonParserOptions,
        ...cssParserOptions,
        ...markdownParserOptions,
        ...vcsOptions,
        ...filesOptions,
        ...lintLanguages.map(([prefix, language]) =>
          linterEnabled(prefix, language)
        ),
        ...globalOptions,
        ...logOptions,
      ],
    },
    {
      name: "format",
      description: "Formats the specified files",
      args: pathsArg,
      options: [
        writeOption("Applies formatting changes"),
        stdinFilePathOption,
        stagedOption("Formats"),
        ...changedOptions("Formats"),
        watchOption,
        ...formatterOptions,
        ...javascriptFormatterOptions,
        ...jsonParserOptions,
        ...cssParserOptions,
        ...graphqlFormatterOptions,
        ...cssFormatterOptions,
        ...htmlFormatterOptions,
        ...markdownFormatterOptions,
        ...yamlFormatterOptions,
        ...vcsOptions,
        ...filesOptions,
        ...jsonFormatterOptions,
        ...globalOptions,
        ...logOptions,
      ],
    },
    {
      name: "ci",
      description:
        "Runs formatting checks, linting checks and assist actions in CI without modifying files",
      args: pathsArg,
      options: [
        ...toolToggleOptions,
        ...changedOptions("Checks"),
        {
          name: "--threads",
          description: "Sets the number of threads to use (env: BIOME_THREADS)",
          args: { name: "number" },
        },
        ...ruleFilterOptions(
          "lint rule, assist action, group or domain",
          "GROUP|RULE|DOMAIN|ACTION|PLUGIN"
        ),
        ...configurationOptions,
        ...globalOptions,
        ...logOptions,
      ],
    },
    {
      name: "init",
      description:
        "Creates a default Biome configuration file in the current working directory",
      options: [
        {
          name: "--jsonc",
          description: "Creates biome.jsonc instead of biome.json",
        },
        {
          name: "--git",
          description:
            "Enables Git VCS integration and respects Git ignore files",
        },
      ],
    },
    {
      name: "inspect",
      description: "Inspects Biome state without modifying files",
      options: persistent(globalOptions),
      subcommands: [
        {
          name: "plugins",
          description:
            "Lists the plugin rules enabled by the configuration, grouped by plugin",
          options: [
            {
              name: "--path",
              description:
                "Lists only the rules that apply to this file, based on overrides and plugin includes",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
        {
          name: "config",
          description:
            "Shows the final, resolved configuration, including extends and matching overrides",
          args: {
            name: "key",
            description:
              "A dotted configuration key, such as formatter.lineWidth",
            isOptional: true,
          },
          options: [
            {
              name: "--path",
              description: "Evaluates matching overrides for this file path",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
        {
          name: "file",
          description:
            "Provides development information about a file; prints its CST by default",
          args: { name: "path", template: "filepaths" },
          options: [
            { name: "--ast", description: "Prints the AST of the file" },
            {
              name: "--ir",
              description: "Prints the formatter IR, if supported",
            },
            {
              name: "--semantic",
              description: "Prints the semantic information of the file",
            },
          ],
        },
      ],
    },
    {
      name: "lsp-proxy",
      description:
        "Ensures the Biome daemon server is running, then forwards Language Server Protocol messages over stdin/stdout",
      options: [
        ...logOptions,
        ...watcherOptions,
        {
          name: "--stdio",
          description:
            "Provides the argument expected by vscode-languageclient",
          hidden: true,
        },
      ],
    },
    {
      name: "migrate",
      description:
        "Previews configuration updates required by breaking changes, or imports settings from other tools",
      options: persistent([
        writeOption("Applies the proposed migration or imported settings"),
        ...globalOptions,
        ...logOptions,
      ]),
      subcommands: [
        {
          name: "prettier",
          description:
            "Imports Prettier configuration and ignore settings into the Biome configuration",
        },
        {
          name: "eslint",
          description:
            "Imports an ESLint configuration and ignore settings into the Biome configuration",
          options: [
            {
              name: "--include-inspired",
              description:
                "Includes Biome rules inspired by ESLint rules in the migration",
            },
            {
              name: "--include-nursery",
              description: "Includes nursery rules in the migration",
            },
          ],
        },
        {
          name: "stylelint",
          description:
            "Imports a Stylelint configuration and ignore settings into the Biome configuration",
          options: [
            {
              name: "--include-inspired",
              description:
                "Includes Biome rules inspired by Stylelint rules in the migration",
            },
            {
              name: "--include-nursery",
              description: "Includes nursery rules in the migration",
            },
          ],
        },
      ],
    },
    {
      name: "search",
      description:
        "EXPERIMENTAL: Finds code that matches a GritQL pattern, optionally limited to specific files or directories",
      args: [
        {
          name: "pattern",
          description:
            "The GritQL query to find; rewrite queries aren't supported",
        },
        {
          name: "path",
          description:
            "Files or directories to search (default: the current working directory)",
          template: ["filepaths", "folders"],
          isVariadic: true,
          isOptional: true,
        },
      ],
      options: [
        {
          name: ["-l", "--language"],
          description:
            "Selects the language grammar used for the pattern and searched code (default: javascript)",
          args: {
            name: "language",
            suggestions: ["css", "javascript", "json"],
          },
        },
        {
          name: "--stdin-file-path",
          description:
            "Retained for CLI compatibility; standard-input search is not supported",
          args: { name: "path", template: "filepaths" },
          hidden: true,
        },
        ...filesOptions,
        ...vcsOptions,
        ...globalOptions,
        ...logOptions,
      ],
    },
    {
      name: "explain",
      description:
        "Prints documentation for a lint rule or the path to the daemon server log directory",
      args: {
        name: "name",
        description: "A lint rule name or daemon-logs",
        suggestions: ["daemon-logs"],
      },
    },
    {
      name: "clean",
      description: "Removes the Biome daemon server log files",
    },
    {
      name: "__run_server",
      description: "Runs the Biome daemon server process (internal)",
      hidden: true,
      options: [
        {
          name: "--stop-on-disconnect",
          description: "Stops the server when the last client disconnects",
        },
        ...logOptions,
        ...watcherOptions,
      ],
    },
    {
      name: "__print_socket",
      description: "Prints the path of the daemon server socket (internal)",
      hidden: true,
    },
    {
      name: "__where_am_i",
      description: "Prints the path of the Biome binary (internal)",
      hidden: true,
    },
  ],
};

export default completionSpec;
