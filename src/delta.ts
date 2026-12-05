// delta v0.23.0 (latest GitHub release of dandavison/delta, 2026-12-04; the installed binary is 0.19.2, so it was not run).
// Source: src/cli.rs, src/subcommands/ and src/features/mod.rs at tag 0.23.0; `delta tui` options from src/cli.rs of the
// delta-gitu fork it embeds (dandavison/gitu, crate delta-gitu 0.1.28).
// Hidden upstream and kept hidden: --tui/--gitu (aliases for `delta tui`), --agent-instructions (experimental, refused
// unless git config sets `experimental = true`), `delta tui review` and --pr-state-machine-diagram (for agents and scripts).

const builtinFeatures: Fig.Suggestion[] = [
  "color-only",
  "diff-highlight",
  "diff-so-fancy",
  "difftastic",
  "hyperlinks",
  "keep-plus-minus-markers",
  "line-numbers",
  "navigate",
  "raw",
  "side-by-side",
].map((name) => ({ name, description: "Builtin feature" }));

const syntaxThemeGenerator: Fig.Generator = {
  // Piped, delta prints one "dark|light<TAB>Theme Name" line per theme
  script: ["delta", "--list-syntax-themes"],
  postProcess: (out) =>
    out
      .split("\n")
      .filter((line) => line.includes("\t"))
      .map((line) => {
        const [mode, name] = line.split("\t");
        return { name, description: `${mode} syntax theme` };
      }),
};

const featureGenerator: Fig.Generator = {
  // A feature is a [delta "name"] section, so its keys print as delta.<name>.<key>
  script: ["git", "config", "--name-only", "--get-regexp", "^delta\\..+\\."],
  postProcess: (out) =>
    [
      ...new Set(
        out
          .split("\n")
          // A plain [delta] key (delta.<key>) has no second dot and is not a feature
          .filter(
            (line) => line.startsWith("delta.") && line.indexOf(".", 6) > 0
          )
          .map((line) => line.slice(6, line.lastIndexOf(".")))
      ),
    ].map((name) => ({ name, description: "Feature from git config" })),
};

const opt = (
  name: string | string[],
  description: string,
  arg: string,
  dflt?: string
): Fig.Option => ({
  name,
  description,
  args: { name: arg, ...(dflt === undefined ? {} : { default: dflt }) },
});

const style = (name: string, description: string, dflt?: string) =>
  opt(`--${name}`, description, "STYLE", dflt);

const choice = (
  name: string,
  description: string,
  values: string[],
  dflt?: string
): Fig.Option => ({
  name,
  description,
  args: {
    name: "value",
    suggestions: values,
    ...(dflt === undefined ? {} : { default: dflt }),
  },
});

// --flag[=BOOL]: a bare flag means true, a value must follow '='
const toggle = (name: string | string[], description: string): Fig.Option => ({
  name,
  description,
  requiresSeparator: true,
  args: {
    name: "BOOL",
    isOptional: true,
    default: "false",
    suggestions: ["true", "false"],
  },
});

const whenValues = ["auto", "always", "never"];

const prOpts: Fig.Option[] = [
  opt("--head", "The PR's branch, instead of the current branch", "HEAD"),
  opt("--base", "The PR's base, instead of the one gh gives", "BASE"),
];

const commentArg: Fig.Arg = {
  name: "comment",
  description:
    "The comment's id, as `delta tui review show --format json` prints it",
};

const localDraftOpts: Fig.Option[] = [
  {
    name: "--local",
    description: "Make it local-only: sync never posts it to GitHub",
    exclusiveOn: ["--draft"],
  },
  {
    name: "--draft",
    description: "Put it in your draft review, which sync posts to GitHub",
    exclusiveOn: ["--local"],
  },
];

const agentOpt = opt(
  "--agent",
  "The name of the agent writing it, shown with it",
  "AGENT"
);

const tui: Fig.Subcommand = {
  name: "tui",
  description:
    "An interactive git client and pager, with delta as its renderer (experimental)",
  subcommands: [
    {
      name: "show",
      description: "Show a commit",
      args: { name: "reference", description: "Commit, branch or tag" },
    },
    {
      name: "rebase",
      description:
        "Interactively rebase onto <upstream>, editing the instruction list in the TUI",
      args: { name: "upstream" },
    },
    {
      name: "sequence-editor",
      description:
        "Edit a `git rebase -i` instruction list, for use as GIT_SEQUENCE_EDITOR",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "blame",
      description: "Blame a file",
      args: { name: "file", template: "filepaths" },
      options: [opt(["-r", "--rev"], "Revision to blame at", "REV")],
    },
    {
      name: "review",
      description:
        "Read and write a local PR's reviews, for scripts and agents",
      hidden: true,
      subcommands: [
        {
          name: "fetch",
          description:
            "Copy the reviews of the branch's GitHub PR into the local PR",
          options: prOpts,
        },
        {
          name: "edit",
          description: "Edit a comment, with its new text read from stdin",
          args: commentArg,
          options: [
            {
              name: "--publish",
              description: "Change it although it is in a submitted review",
            },
            ...prOpts,
          ],
        },
        {
          name: "delete",
          description:
            "Delete a local comment, or your own reply in a review on GitHub",
          args: commentArg,
          options: [
            {
              name: "--publish",
              description: "Delete it although it is in a submitted review",
            },
            ...prOpts,
          ],
        },
        {
          name: "show",
          description: "Print the PR's review threads",
          options: [
            choice(
              "--format",
              "Output format",
              ["markdown", "json"],
              "markdown"
            ),
            ...prOpts,
          ],
        },
        {
          name: "comment",
          description:
            "Comment on a line of the PR's diff, with the comment read from stdin",
          options: [
            {
              ...opt(
                "--path",
                "The file's path, from the top of the repository",
                "PATH"
              ),
              isRequired: true,
            },
            {
              ...opt("--line", "The line number", "LINE"),
              isRequired: true,
            },
            choice("--side", "The side of the diff", ["new", "old"], "new"),
            agentOpt,
            ...localDraftOpts,
            ...prOpts,
          ],
        },
        {
          name: "sync",
          description:
            "Sync the PR with GitHub: fetch its reviews and post draft comments",
          options: [
            {
              name: "--create-pr",
              description: "Create a draft PR on GitHub if the branch has none",
            },
            ...prOpts,
          ],
        },
        {
          name: "reply",
          description: "Reply to a thread, with the reply read from stdin",
          args: {
            name: "thread",
            description:
              "The thread's id, as `delta tui review show` prints it",
          },
          options: [agentOpt, ...localDraftOpts, ...prOpts],
        },
        {
          name: "listen",
          description:
            "Wait for messages to agents sent from delta tui, print them and exit",
          options: prOpts,
        },
        {
          name: "move",
          description:
            "Move a local comment to local-only or to your draft review",
          args: commentArg,
          options: [...localDraftOpts, ...prOpts],
        },
      ],
    },
  ],
  options: [
    opt(["-k", "--keys"], "Send keys on startup (e.g. `-k ll`)", "KEYS"),
    { name: "--print", description: "Print one frame and exit" },
    {
      name: "--quit-if-one-screen",
      description:
        "As git's pager, print the patch and exit if it fits on one screen",
    },
    { name: "--log", description: "Enable logging to 'delta-tui.log'" },
    {
      name: "--debug",
      description: "Show external command output in the message area",
    },
    {
      name: "--show-config",
      description:
        "Print every setting the TUI takes from git config's [delta] section",
      requiresSeparator: true,
      args: {
        name: "FORMAT",
        isOptional: true,
        default: "text",
        suggestions: ["text", "json"],
      },
    },
    {
      name: ["-c", "--config"],
      description: "Config file to use",
      args: { name: "CONFIG", template: "filepaths" },
    },
    {
      name: "--migrate-old-config",
      description:
        "Print the settings in old [delta-tui] sections as they go in [delta], and exit",
    },
    {
      name: "--agent-instructions",
      description:
        "Print instructions for AI agents on reviewing code with delta",
      hidden: true,
    },
    {
      name: "--pr-state-machine-diagram",
      description: "Print a diagram of the states a PR's reviews go through",
      hidden: true,
      args: { name: "FORMAT", suggestions: ["d2"] },
    },
    { name: "--version", description: "Print version" },
    { name: ["-h", "--help"], description: "Print help" },
  ],
};

const completionSpec: Fig.Spec = {
  name: "delta",
  description: "A viewer for git and diff output",
  subcommands: [
    {
      name: "git",
      description: "Run git with colors on and show its output through delta",
      loadSpec: "git",
    },
    {
      name: "rg",
      description: "Run `rg --json` and show its output through delta",
      loadSpec: "rg",
    },
    tui,
  ],
  options: [
    style(
      "blame-code-style",
      "Style string for the code section of a git blame line"
    ),
    opt(
      "--blame-format",
      "Format string for git blame commit metadata",
      "FMT",
      "{timestamp:<15} {author:<15.14} {commit:<8}"
    ),
    opt(
      "--blame-palette",
      "Background colors used for git blame lines (space-separated string)",
      "COLORS"
    ),
    {
      name: "--blame-separator-format",
      description:
        "Separator between the blame format and the code section of a git blame line",
      args: { name: "FMT", default: "│{n:^4}│", suggestions: ["none"] },
    },
    style(
      "blame-separator-style",
      "Style string for the blame-separator-format"
    ),
    opt(
      "--blame-timestamp-format",
      "Format of `git blame` timestamp in raw git output received by delta",
      "FMT",
      "%Y-%m-%d %H:%M:%S %z"
    ),
    opt(
      "--blame-timestamp-output-format",
      "Format string (strftime) for git blame timestamp output",
      "FMT"
    ),
    {
      name: "--color-only",
      description:
        "Do not alter the input structurally; only color and highlight hunk lines",
    },
    {
      name: "--config",
      description: "Load the config file at PATH instead of ~/.gitconfig",
      args: { name: "PATH", template: "filepaths" },
    },
    style(
      "commit-decoration-style",
      "Style string for the commit hash decoration"
    ),
    opt(
      "--commit-regex",
      "Regular expression used to identify the commit line when parsing git output",
      "REGEX",
      "^commit "
    ),
    style("commit-style", "Style string for the commit hash line", "raw"),
    {
      name: "--dark",
      description:
        "Use default colors appropriate for a dark terminal background",
    },
    {
      name: "--default-language",
      description: "Default language used for syntax highlighting",
      args: { name: "LANG", default: "txt" },
    },
    choice(
      "--detect-dark-light",
      "Detect whether the terminal is dark or light by querying for its colors",
      whenValues,
      "auto"
    ),
    opt(
      ["-@", "--diff-args"],
      "Extra arguments to pass to `git diff` when using delta to diff two files",
      "STRING"
    ),
    toggle("--diff-highlight", "Emulate diff-highlight"),
    toggle("--diff-so-fancy", "Emulate diff-so-fancy"),
    opt(
      "--diff-stat-align-width",
      "Width allocated for file paths in a diff stat section",
      "N",
      "48"
    ),
    {
      name: "--features",
      description:
        "Names of delta features to activate (space-separated); -name turns one off",
      args: {
        name: "FEATURES",
        suggestions: builtinFeatures,
        generators: featureGenerator,
      },
    },
    opt(
      "--file-added-label",
      "Text to display before an added file path",
      "STRING",
      "added:"
    ),
    opt(
      "--file-copied-label",
      "Text to display before a copied file path",
      "STRING",
      "copied:"
    ),
    style(
      "file-decoration-style",
      "Style string for the file decoration",
      "blue ul"
    ),
    opt(
      "--file-modified-label",
      "Text to display before a modified file path",
      "STRING"
    ),
    opt(
      "--file-removed-label",
      "Text to display before a removed file path",
      "STRING",
      "removed:"
    ),
    opt(
      "--file-renamed-label",
      "Text to display before a renamed file path",
      "STRING",
      "renamed:"
    ),
    style("file-style", "Style string for the file section", "blue"),
    opt(
      "--file-transformation",
      "Sed-style command transforming file paths for display",
      "SED_CMD"
    ),
    choice(
      "--generate-completion",
      "Print completion file for the given shell",
      ["bash", "elvish", "fish", "powershell", "zsh"]
    ),
    style(
      "grep-context-line-style",
      "Style string for non-matching lines of grep output"
    ),
    style(
      "grep-file-style",
      "Style string for file paths in grep output",
      "magenta"
    ),
    style(
      "grep-header-decoration-style",
      "Style string for the header decoration in grep output"
    ),
    style(
      "grep-header-file-style",
      "Style string for the file path part of the header in grep output"
    ),
    style(
      "grep-line-number-style",
      "Style string for line numbers in grep output",
      "green"
    ),
    style(
      "grep-match-line-style",
      "Style string for matching lines of grep output"
    ),
    style(
      "grep-match-word-style",
      "Style string for the matching substrings within a matching line of grep output"
    ),
    choice("--grep-output-type", "Grep output format", ["ripgrep", "classic"]),
    {
      name: "--grep-separator-symbol",
      description:
        "Separator symbol printed after the file path and line number in grep output",
      args: { name: "STRING", default: ":", suggestions: ["keep"] },
    },
    style(
      "hunk-header-decoration-style",
      "Style string for the hunk-header decoration",
      "blue box"
    ),
    style(
      "hunk-header-file-style",
      "Style string for the file path part of the hunk-header",
      "blue"
    ),
    style(
      "hunk-header-line-number-style",
      "Style string for the line number part of the hunk-header",
      "blue"
    ),
    style(
      "hunk-header-style",
      "Style string for the hunk-header",
      "line-number syntax"
    ),
    opt("--hunk-label", "Text to display before a hunk header", "STRING"),
    toggle(
      "--hyperlinks",
      "Render commit hashes, file names, and line numbers as hyperlinks"
    ),
    opt(
      "--hyperlinks-commit-link-format",
      "Format string for commit hyperlinks (requires --hyperlinks)",
      "FMT"
    ),
    opt(
      "--hyperlinks-file-link-format",
      "Format string for file hyperlinks (requires --hyperlinks)",
      "FMT",
      "file://{path}"
    ),
    style(
      "inline-hint-style",
      "Style string for short inline hint text",
      "blue"
    ),
    choice(
      "--inspect-raw-lines",
      "Kill-switch for --color-moved support",
      ["true", "false"],
      "true"
    ),
    toggle(
      "--keep-plus-minus-markers",
      "Prefix added/removed lines with a +/- character, as git does"
    ),
    {
      name: "--light",
      description:
        "Use default colors appropriate for a light terminal background",
    },
    opt("--line-buffer-size", "Size of internal line buffer", "N", "32"),
    choice("--line-fill-method", "Line-fill method in side-by-side mode", [
      "ansi",
      "spaces",
    ]),
    toggle(["-n", "--line-numbers"], "Display line numbers next to the diff"),
    opt(
      "--line-numbers-left-format",
      "Format string for the left column of line numbers",
      "FMT",
      "{nm:^4}⋮"
    ),
    style(
      "line-numbers-left-style",
      "Style string for the left column of line numbers",
      "auto"
    ),
    style(
      "line-numbers-minus-style",
      "Style string for line numbers in the old (minus) version of the file",
      "auto"
    ),
    style(
      "line-numbers-plus-style",
      "Style string for line numbers in the new (plus) version of the file",
      "auto"
    ),
    opt(
      "--line-numbers-right-format",
      "Format string for the right column of line numbers",
      "FMT",
      "{np:^4}│"
    ),
    style(
      "line-numbers-right-style",
      "Style string for the right column of line numbers",
      "auto"
    ),
    style(
      "line-numbers-zero-style",
      "Style string for line numbers in unchanged (zero) lines",
      "auto"
    ),
    {
      name: "--list-languages",
      description: "List supported languages and associated file extensions",
    },
    {
      name: "--list-syntax-themes",
      description: "List available syntax-highlighting color themes",
    },
    opt(
      "--map-styles",
      "Map styles encountered in raw input to desired output styles",
      "STYLES_MAP"
    ),
    opt(
      "--max-line-distance",
      "Maximum line pair distance (0.0 - 1.0) in within-line diff algorithm",
      "DIST",
      "0.6"
    ),
    opt("--max-line-length", "Truncate lines longer than this", "N", "3000"),
    opt(
      "--max-syntax-highlighting-length",
      "Stop syntax highlighting lines after this many characters",
      "N",
      "400"
    ),
    opt(
      "--merge-conflict-begin-symbol",
      "String marking the beginning of a merge conflict region",
      "STRING",
      "▼"
    ),
    opt(
      "--merge-conflict-end-symbol",
      "String marking the end of a merge conflict region",
      "STRING",
      "▲"
    ),
    style(
      "merge-conflict-ours-diff-header-decoration-style",
      "Style string for the decoration of the header above the 'ours' merge conflict diff",
      "box"
    ),
    style(
      "merge-conflict-ours-diff-header-style",
      "Style string for the header above the 'ours' branch merge conflict diff",
      "normal"
    ),
    style(
      "merge-conflict-theirs-diff-header-decoration-style",
      "Style string for the decoration of the header above the 'theirs' merge conflict diff",
      "box"
    ),
    style(
      "merge-conflict-theirs-diff-header-style",
      "Style string for the header above the 'theirs' branch merge conflict diff",
      "normal"
    ),
    style(
      "minus-empty-line-marker-style",
      "Style string for removed empty line marker",
      "normal auto"
    ),
    style(
      "minus-emph-style",
      "Style string for emphasized sections of removed lines",
      "normal auto"
    ),
    style(
      "minus-non-emph-style",
      "Style string for non-emphasized sections of removed lines that have an emphasized section",
      "minus-style"
    ),
    style("minus-style", "Style string for removed lines", "normal auto"),
    toggle("--navigate", "Activate diff navigation (n forwards, N backwards)"),
    opt(
      "--navigate-regex",
      "Regular expression defining navigation stop points",
      "REGEX"
    ),
    {
      name: "--no-gitconfig",
      description: "Do not read any settings from git config",
    },
    opt("--pager", "Which pager to use (default: less)", "CMD"),
    choice(
      "--paging",
      "Whether to use a pager when displaying output",
      whenValues,
      "auto"
    ),
    {
      name: "--parse-ansi",
      description: "Display ANSI color escape sequences in human-readable form",
    },
    style(
      "plus-emph-style",
      "Style string for emphasized sections of added lines",
      "syntax auto"
    ),
    style(
      "plus-empty-line-marker-style",
      "Style string for added empty line marker",
      "normal auto"
    ),
    style(
      "plus-non-emph-style",
      "Style string for non-emphasized sections of added lines that have an emphasized section",
      "plus-style"
    ),
    style("plus-style", "Style string for added lines", "syntax auto"),
    { name: "--raw", description: "Do not alter the input in any way" },
    {
      name: "--relative-paths",
      description: "Output all file paths relative to the current directory",
    },
    opt(
      "--right-arrow",
      "Text to display with a changed file path",
      "STRING",
      "⟶  "
    ),
    { name: "--show-colors", description: "Show available named colors" },
    {
      name: "--show-config",
      description: "Display the active values for all Delta options",
    },
    {
      name: "--show-syntax-themes",
      description: "Show example diff for available syntax-highlighting themes",
    },
    {
      name: "--show-themes",
      description: "Show example diff for available delta themes",
    },
    {
      name: ["-s", "--side-by-side"],
      description:
        "Display diffs side-by-side, optionally above a minimum width (=80) or per hunk (=hunk[,140])",
      requiresSeparator: true,
      args: {
        name: "WHEN",
        isOptional: true,
        default: "false",
        suggestions: ["true", "false", "hunk"],
      },
    },
    {
      name: "--syntax-theme",
      description: "The syntax-highlighting theme to use",
      args: {
        name: "SYNTAX_THEME",
        suggestions: [
          { name: "none", description: "Disable syntax highlighting" },
        ],
        generators: syntaxThemeGenerator,
      },
    },
    opt(
      "--tabs",
      "The number of spaces to replace tab characters with",
      "N",
      "8"
    ),
    choice(
      "--true-color",
      'Whether to emit 24-bit ("true color") RGB color codes',
      whenValues,
      "auto"
    ),
    {
      name: ["--tui", "--gitu"],
      description: "Same as `delta tui`, as the first argument",
      hidden: true,
    },
    {
      name: "--agent-instructions",
      description: "Print instructions for AI agents on using delta",
      hidden: true,
    },
    style(
      "whitespace-error-style",
      "Style string for whitespace errors",
      "auto auto"
    ),
    {
      name: ["-w", "--width"],
      description: "The width of underline/overline decorations",
      args: { name: "N", suggestions: ["variable"] },
    },
    opt(
      "--word-diff-regex",
      "Regular expression defining a 'word' in within-line diff algorithm",
      "REGEX",
      "\\w+"
    ),
    opt(
      "--wrap-left-symbol",
      "End-of-line wrapped content symbol (left-aligned)",
      "STRING",
      "↵"
    ),
    {
      name: "--wrap-max-lines",
      description: "How often a line should be wrapped if it does not fit",
      args: { name: "N", default: "2", suggestions: ["0", "unlimited"] },
    },
    opt(
      "--wrap-right-percent",
      "Threshold for right-aligning wrapped content",
      "PERCENT",
      "37.0"
    ),
    opt(
      "--wrap-right-prefix-symbol",
      "Pre-wrapped content symbol (right-aligned)",
      "STRING",
      "…"
    ),
    opt(
      "--wrap-right-symbol",
      "End-of-line wrapped content symbol (right-aligned)",
      "STRING",
      "↴"
    ),
    style("zero-style", "Style string for unchanged lines", "syntax normal"),
    {
      ...choice("--24-bit-color", "Deprecated: use --true-color", whenValues),
      deprecated: { description: "Use --true-color" },
    },
    {
      name: ["-h", "--help"],
      description: "Print help (see more with '--help')",
    },
    { name: ["-V", "--version"], description: "Print version" },
  ],
  args: [
    {
      name: "minus_file",
      description:
        "First file to compare (`delta a b` is `diff -u a b | delta`)",
      template: "filepaths",
      isOptional: true,
    },
    {
      name: "plus_file",
      description: "Second file to compare",
      template: "filepaths",
      isOptional: true,
    },
  ],
};

export default completionSpec;
