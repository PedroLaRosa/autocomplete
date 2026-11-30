// ack v3.10.0 (latest tag of beyondgrep/ack3, 2026-11-30). Source: show_help in lib/App/Ack.pm and the Getopt spec in
// lib/App/Ack/ConfigLoader.pm at the v3.10.0 tag (binary not run). File types from lib/App/Ack/ConfigDefault.pm.
// Every file type is also a flag (`--python`); `--no<type>` is left out since `-T <type>` does the same.
// Types added in the user's .ackrc are per-machine and not listed.

const types = [
  "actionscript",
  "ada",
  "asm",
  "asp",
  "aspx",
  "batch",
  "bazel",
  "cc",
  "cfmx",
  "clojure",
  "cmake",
  "coffeescript",
  "cpp",
  "crystal",
  "csharp",
  "css",
  "dart",
  "delphi",
  "elisp",
  "elixir",
  "elm",
  "erlang",
  "fortran",
  "go",
  "groovy",
  "gsp",
  "haskell",
  "hh",
  "hpp",
  "html",
  "jade",
  "java",
  "js",
  "json",
  "jsp",
  "kotlin",
  "less",
  "lisp",
  "lua",
  "make",
  "markdown",
  "matlab",
  "objc",
  "objcpp",
  "ocaml",
  "perl",
  "perltest",
  "php",
  "plone",
  "pod",
  "powershell",
  "purescript",
  "pytest",
  "python",
  "rake",
  "rr",
  "rst",
  "ruby",
  "rust",
  "sass",
  "scala",
  "scheme",
  "shell",
  "smalltalk",
  "smarty",
  "sql",
  "stylus",
  "svg",
  "swift",
  "tcl",
  "terraform",
  "tex",
  "toml",
  "ts",
  "ttml",
  "vb",
  "verilog",
  "vhdl",
  "vim",
  "xml",
  "yaml",
];

const typeArg: Fig.Arg = { name: "TYPE", suggestions: types };

const patternArg: Fig.Arg = { name: "PATTERN" };

const contextArg: Fig.Arg = { name: "NUM", isOptional: true, default: "2" };

// Getopt `name!` flags: --name, --noname and --no-name
const negatable = (name: string, description: string): Fig.Option[] => [
  { name: `--${name}`, description },
  {
    name: [`--no${name}`, `--no-${name}`],
    description: `Negates --${name}`,
  },
];

const completionSpec: Fig.Spec = {
  name: "ack",
  description: "Grep-like source code search tool",
  args: [
    patternArg,
    {
      name: "FILES OR DIRECTORIES",
      isOptional: true,
      isVariadic: true,
      template: ["filepaths", "folders"],
    },
  ],
  options: [
    {
      name: "-f",
      description:
        "Only print the files selected, without searching. The PATTERN must not be specified",
    },
    {
      name: "-g",
      description: "Same as -f, but only select files matching PATTERN",
    },
    {
      name: ["-l", "--files-with-matches"],
      description: "Print filenames with at least one match",
    },
    {
      name: ["-L", "--files-without-matches"],
      description: "Print filenames with no matches",
    },
    {
      name: ["-c", "--count"],
      description: "Print filenames and count of matching lines",
    },
    {
      name: ["-i", "--ignore-case"],
      description: "Ignore case distinctions in PATTERN",
    },
    {
      name: ["-S", "--smart-case"],
      description:
        "Ignore case distinctions in PATTERN, only if PATTERN contains no upper case",
    },
    {
      name: ["--nosmart-case", "--no-smart-case"],
      description: "Negates --smart-case",
    },
    {
      name: ["-I", "--no-ignore-case"],
      description: "Turns on case-sensitivity in PATTERN",
    },
    {
      name: ["-v", "--invert-match"],
      description: "Invert match: select non-matching lines",
    },
    {
      name: ["-w", "--word-regexp"],
      description: "Force PATTERN to match only whole words",
    },
    {
      name: ["-Q", "--literal"],
      description: "Quote all metacharacters; PATTERN is literal",
    },
    {
      name: "--range-start",
      args: patternArg,
      description: "Specify PATTERN as the start of a match range",
    },
    {
      name: "--range-end",
      args: patternArg,
      description: "Specify PATTERN as the end of a match range",
    },
    {
      name: ["--range-invert", "--norange-invert", "--no-range-invert"],
      hidden: true,
      description: "Undocumented: invert the --range-start/--range-end range",
    },
    {
      name: "--match",
      args: patternArg,
      description: "Specify PATTERN explicitly. Typically omitted",
    },
    {
      name: "--and",
      isRepeatable: true,
      args: patternArg,
      description: "PATTERN that MUST also be found on the line for a match",
    },
    {
      name: "--or",
      isRepeatable: true,
      args: patternArg,
      description: "PATTERN that MAY also be found on the line for a match",
    },
    {
      name: "--not",
      isRepeatable: true,
      args: patternArg,
      description: "PATTERN that must NOT be found on the line for a match",
    },
    {
      name: "--output",
      args: { name: "EXPR", suggestions: ["$&", "$1", "$f", "$."] },
      description:
        "Output the evaluation of EXPR for each line (turns off text highlighting)",
    },
    {
      name: "-o",
      description:
        "Show only the part of a line matching PATTERN. Same as --output='$&'",
    },
    {
      name: "--passthru",
      description: "Print all lines, whether matching or not",
    },
    {
      name: ["-m", "--max-count"],
      args: { name: "NUM" },
      description: "Stop searching in each file after NUM matches",
    },
    { name: "-1", description: "Stop searching after one match of any kind" },
    {
      name: ["-H", "--with-filename"],
      description: "Print the filename for each match",
    },
    {
      name: ["-h", "--no-filename"],
      description: "Suppress the prefixing filename on output",
    },
    ...negatable("column", "Show the column number of the first match"),
    {
      name: ["-A", "--after-context"],
      args: contextArg,
      description: "Print NUM lines of trailing context after matching lines",
    },
    {
      name: ["-B", "--before-context"],
      args: contextArg,
      description: "Print NUM lines of leading context before matching lines",
    },
    {
      name: ["-C", "--context"],
      args: contextArg,
      description: "Print NUM lines (default 2) of output context",
    },
    {
      name: "--print0",
      description:
        "Print null byte as separator between filenames, only works with -f, -g, -l, -L or -c",
    },
    {
      name: "-s",
      description:
        "Suppress error messages about nonexistent or unreadable files",
    },
    {
      name: "--pager",
      args: { name: "COMMAND", isOptional: true, suggestions: ["less -R"] },
      description: "Pipes all ack output through COMMAND",
    },
    {
      name: "--nopager",
      description: "Do not send output through a pager",
    },
    ...negatable(
      "heading",
      "Print a filename heading above each file's results"
    ),
    ...negatable("break", "Print a break between results from different files"),
    ...negatable("group", "Same as --heading --break"),
    {
      name: ["-p", "--proximate"],
      args: { name: "LINES", isOptional: true, default: "1" },
      description:
        "Separate match output with blank lines unless they are within LINES lines from each other",
    },
    { name: "-P", description: "Negates --proximate" },
    ...negatable("underline", "Print a line of carets under the matched text"),
    {
      name: ["--color", "--colour"],
      description: "Highlight the matching text",
    },
    {
      name: ["--nocolor", "--no-color", "--nocolour", "--no-colour"],
      description: "Do not highlight the matching text",
    },
    ...[
      ["filename", "filenames"],
      ["match", "matches"],
      ["colno", "column numbers"],
      ["lineno", "line numbers"],
    ].map(([part, what]): Fig.Option => ({
      name: `--color-${part}`,
      args: { name: "COLOR" },
      description: `Set the color for ${what} (see --help-colors)`,
    })),
    {
      name: "--help-colors",
      description: "Show a list of possible color combinations",
    },
    {
      name: "--help-rgb-colors",
      description: "Show a list of advanced RGB colors",
    },
    {
      name: "--flush",
      description:
        "Flush output immediately, even when ack is used non-interactively",
    },
    { name: "--sort-files", description: "Sort the found files lexically" },
    { name: "--show-types", description: "Show which types each file has" },
    {
      name: "--files-from",
      args: { name: "FILE", template: "filepaths" },
      description: "Read the list of files to search from FILE",
    },
    { name: "-x", description: "Read the list of files to search from STDIN" },
    {
      name: ["--ignore-dir", "--ignore-directory"],
      isRepeatable: true,
      args: { name: "NAME", template: "folders" },
      description: "Add directory to list of ignored dirs",
    },
    {
      name: [
        "--noignore-dir",
        "--noignore-directory",
        "--no-ignore-dir",
        "--no-ignore-directory",
      ],
      isRepeatable: true,
      args: { name: "NAME", template: "folders" },
      description: "Remove directory from list of ignored dirs",
    },
    {
      name: "--ignore-file",
      isRepeatable: true,
      args: {
        name: "FILTER:ARGS",
        suggestions: ["ext:", "is:", "match:", "firstlinematch:"],
      },
      description: "Add filter for ignoring files",
    },
    {
      name: ["-r", "-R", "--recurse"],
      description: "Recurse into subdirectories (default: on)",
    },
    {
      name: ["-n", "--no-recurse"],
      description: "No descending into subdirectories",
    },
    ...negatable("follow", "Follow symlinks. Default is off"),
    {
      name: ["-t", "--type"],
      isRepeatable: true,
      args: typeArg,
      description: "Include only TYPE files (--type=noTYPE excludes)",
    },
    {
      name: "-T",
      isRepeatable: true,
      args: typeArg,
      description: "Exclude TYPE files",
    },
    {
      name: ["-k", "--known-types"],
      description: "Include only files of types that ack recognizes",
    },
    {
      name: "--help-types",
      description: "Display all known types, and how they're defined",
    },
    {
      name: "--type-set",
      isRepeatable: true,
      args: { name: "TYPE:FILTER:ARGS" },
      description: "Replace the definition of TYPE with FILTER applied to ARGS",
    },
    {
      name: "--type-add",
      isRepeatable: true,
      args: { name: "TYPE:FILTER:ARGS" },
      description: "Recognize files matching FILTER applied to ARGS as TYPE",
    },
    {
      name: "--type-del",
      isRepeatable: true,
      args: typeArg,
      description: "Removes all filters associated with TYPE",
    },
    ...types.map((type): Fig.Option => ({
      name: `--${type}`,
      description: `Include only ${type} files`,
    })),
    { name: "--version", description: "Display version & copyright" },
    {
      name: ["--noenv", "--no-env"],
      description: "Ignore environment variables and global ackrc files",
    },
    { name: "--env", description: "Legal but redundant" },
    {
      name: "--ackrc",
      args: { name: "FILE", template: "filepaths" },
      description: "Specify an ackrc file to use",
    },
    {
      name: "--ignore-ack-defaults",
      description: "Ignore default definitions included with ack",
    },
    {
      name: "--create-ackrc",
      description:
        "Outputs a default ackrc for your customization to standard output",
    },
    {
      name: "--dump",
      description:
        "Dump information on which options are loaded and where they're defined",
    },
    {
      name: "--filter",
      description: "Force ack to treat standard input as a pipe",
    },
    {
      name: ["--nofilter", "--no-filter"],
      description: "Force ack to treat standard input as a tty",
    },
    { name: "--debug", hidden: true, description: "Undocumented debug output" },
    { name: "--help", description: "This help" },
    { name: "--man", description: "Print the manual" },
    { name: "--thpppt", description: "Bill the Cat" },
    { name: "--bar", description: "The warning admiral" },
    { name: "--cathy", description: "Chocolate! Chocolate! Chocolate!" },
  ],
};

export default completionSpec;
