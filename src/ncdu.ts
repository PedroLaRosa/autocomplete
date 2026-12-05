// ncdu v2.9.2 (latest release on dev.yorhel.nl/download, matches Homebrew, 2026-12-04). Source: the 2.9
// manual (dev.yorhel.nl/ncdu/man2) checked against the option parser in src/main.zig at tag v2.9.2, which
// adds the `-?` help alias and the undocumented --quit-after-scan; binary not run.

// ncdu pairs most flags with an opposite that overrules a value set in the config file.
const toggle = (
  on: string | string[],
  off: string,
  onDescription: string,
  offDescription: string
): Fig.Option[] => [
  { name: on, description: onDescription },
  { name: off, description: offDescription },
];

const sortColumns = [
  "disk-usage",
  "name",
  "apparent-size",
  "itemcount",
  "mtime",
];

const completionSpec: Fig.Spec = {
  name: "ncdu",
  description: "NCurses Disk Usage",
  options: [
    {
      name: ["--help", "-h", "-?"],
      description: "Print a short help message and quit",
    },
    {
      name: ["--version", "-v", "-V"],
      description: "Print version and quit",
    },
    {
      name: "-f",
      description: "Load a file created earlier with -o or -O ('-' for stdin)",
      args: { name: "file", template: "filepaths", suggestions: ["-"] },
    },
    {
      name: "-o",
      description: "Export the directory tree as JSON to file ('-' for stdout)",
      args: { name: "file", template: "filepaths", suggestions: ["-"] },
    },
    {
      name: "-O",
      description:
        "Export the directory tree in binary format to file ('-' for stdout)",
      args: { name: "file", template: "filepaths", suggestions: ["-"] },
    },
    ...toggle(
      ["--extended", "-e"],
      "--no-extended",
      "Enable extended mode: also read ownership, permissions and mtime",
      "Disable extended information mode"
    ),
    {
      name: "--ignore-config",
      description: "Do not attempt to load any configuration files",
    },
    ...toggle(
      ["--one-file-system", "-x"],
      "--cross-file-system",
      "Do not cross filesystem boundaries",
      "Do cross filesystem boundaries (default)"
    ),
    {
      name: "--exclude",
      description: "Exclude files that match pattern from the statistics",
      isRepeatable: true,
      args: { name: "pattern" },
    },
    {
      name: ["--exclude-from", "-X"],
      description: "Exclude files that match any pattern in file",
      args: { name: "file", template: "filepaths" },
    },
    ...toggle(
      "--exclude-caches",
      "--include-caches",
      "Exclude directories containing CACHEDIR.TAG",
      "Include directories containing CACHEDIR.TAG (default)"
    ),
    ...toggle(
      ["--follow-symlinks", "-L"],
      "--no-follow-symlinks",
      "Follow symlinks to files and count the size they point to",
      "Do not follow symlinks"
    ),
    ...toggle(
      "--exclude-kernfs",
      "--include-kernfs",
      "Linux only: exclude pseudo filesystems such as /proc and /sys",
      "Linux only: include pseudo filesystems (default)"
    ),
    {
      name: ["--threads", "-t"],
      description: "Number of threads to use when scanning (default 1)",
      args: { name: "num" },
    },
    ...toggle(
      ["--compress", "-c"],
      "--no-compress",
      "Enable Zstandard compression when exporting to JSON",
      "Disable Zstandard compression when exporting to JSON"
    ),
    {
      name: "--compress-level",
      description: "Zstandard compression level for -O or -c, 1-19",
      args: { name: "num", default: "4" },
    },
    {
      name: "--export-block-size",
      description: "Block size in KiB for the binary export format, 4-16000",
      args: { name: "num" },
    },
    {
      name: "-0",
      description: "Don't give any feedback while scanning or importing",
      exclusiveOn: ["-1", "-2"],
    },
    {
      name: "-1",
      description: "Write progress to the terminal without a full-screen UI",
      exclusiveOn: ["-0", "-2"],
    },
    {
      name: "-2",
      description: "Show a full-screen ncurses interface while scanning",
      exclusiveOn: ["-0", "-1"],
    },
    ...toggle(
      ["--slow-ui-updates", "-q"],
      "--fast-ui-updates",
      "Update the UI once every 2 seconds while scanning",
      "Update the UI 10 times a second while scanning (default)"
    ),
    ...toggle(
      "--enable-shell",
      "--disable-shell",
      "Enable shell spawning from the file browser",
      "Disable shell spawning from the file browser"
    ),
    ...toggle(
      "--enable-delete",
      "--disable-delete",
      "Enable the built-in file deletion feature",
      "Disable the built-in file deletion feature"
    ),
    ...toggle(
      "--enable-refresh",
      "--disable-refresh",
      "Enable directory refreshing from the file browser",
      "Disable directory refreshing from the file browser"
    ),
    {
      name: "-r",
      description:
        "Read-only mode: once disables deletion, twice also disables the shell",
      isRepeatable: 2,
    },
    ...toggle(
      "--si",
      "--no-si",
      "List sizes using base 10 (SI) prefixes",
      "List sizes using base 2 prefixes (default)"
    ),
    ...toggle(
      "--disk-usage",
      "--apparent-size",
      "Display disk usage (default)",
      "Display apparent sizes"
    ),
    ...toggle(
      "--show-hidden",
      "--hide-hidden",
      "Show hidden and excluded files (default)",
      "Hide hidden and excluded files"
    ),
    ...toggle(
      "--show-itemcount",
      "--hide-itemcount",
      "Show the item counts column",
      "Hide the item counts column (default)"
    ),
    ...toggle(
      "--show-mtime",
      "--hide-mtime",
      "Show the last modification time column (extended mode only)",
      "Hide the last modification time column (default)"
    ),
    ...toggle(
      "--show-graph",
      "--hide-graph",
      "Show the relative size bar column (default)",
      "Hide the relative size bar column"
    ),
    ...toggle(
      "--show-percent",
      "--hide-percent",
      "Show the relative size percent column (default)",
      "Hide the relative size percent column"
    ),
    {
      name: "--graph-style",
      description: "How the relative size bar column is drawn",
      args: {
        name: "style",
        default: "hash",
        suggestions: [
          { name: "hash", description: "ASCII '#' characters" },
          { name: "half-block", description: "Half-block drawing characters" },
          {
            name: "eighth-block",
            description: "Eighth-block drawing characters (most precise)",
          },
        ],
      },
    },
    {
      name: "--shared-column",
      description: "Shared size column for directories",
      args: {
        name: "mode",
        default: "shared",
        suggestions: [
          { name: "off", description: "Disable the shared size column" },
          { name: "shared", description: "Show shared directory sizes" },
          { name: "unique", description: "Show unique directory sizes" },
        ],
      },
    },
    {
      name: "--sort",
      description: "Default column to sort on, optionally suffixed -asc/-desc",
      args: {
        name: "column",
        default: "disk-usage",
        suggestions: sortColumns.flatMap((c) => [c, `${c}-asc`, `${c}-desc`]),
      },
    },
    ...toggle(
      "--enable-natsort",
      "--disable-natsort",
      "Use natural sort when sorting by file name (default)",
      "Disable natural sort when sorting by file name"
    ),
    ...toggle(
      "--group-directories-first",
      "--no-group-directories-first",
      "Sort directories before files",
      "Do not sort directories before files"
    ),
    ...toggle(
      "--confirm-quit",
      "--no-confirm-quit",
      "Require a confirmation before quitting",
      "Do not require a confirmation before quitting"
    ),
    ...toggle(
      "--confirm-delete",
      "--no-confirm-delete",
      "Require a confirmation before deleting (default)",
      "Do not require a confirmation before deleting"
    ),
    {
      name: "--delete-command",
      description:
        "Replace the built-in deletion with a shell command; the path is appended",
      args: { name: "command", isCommand: true },
    },
    {
      name: "--color",
      description: "Set the color scheme",
      args: {
        name: "scheme",
        default: "off",
        suggestions: [
          { name: "off", description: "Disable colors" },
          { name: "dark", description: "Scheme for dark backgrounds" },
          {
            name: "dark-bg",
            description: "Dark variant that also works on light backgrounds",
          },
        ],
      },
    },
    {
      name: "--quit-after-scan",
      description: "Quit right after scanning or importing (benchmarking aid)",
      hidden: true,
    },
  ],
  args: {
    name: "dir",
    description: "Directory to scan",
    isOptional: true,
    template: "folders",
  },
};
export default completionSpec;
