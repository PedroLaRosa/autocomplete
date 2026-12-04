// gdu v5.39.0 (latest GitHub release of dundee/gdu, 2026-12-04). Source: cobra flags in cmd/gdu/main.go
// and the README usage at the v5.39.0 tag; binary not run (Homebrew installs it as `gdu-go`, since
// coreutils' GNU du also ships as `gdu`). No subcommands.

const durationArg: Fig.Arg = {
  name: "duration",
  suggestions: ["1d", "7d", "30d", "1w", "2h30m", "1y2mo"],
};

const whenArg: Fig.Arg = {
  name: "when",
  description: "RFC3339 timestamp or YYYY-MM-DD",
};

const typesArg: Fig.Arg = {
  name: "types",
  description: "Comma-separated file extensions, e.g. yaml,json",
};

const completionSpec: Fig.Spec = {
  name: "gdu",
  description: "Fast disk usage analyzer with console interface",
  options: [
    { name: ["--help", "-h"], description: "Help for gdu" },
    { name: ["--version", "-v"], description: "Print version" },
    {
      name: "--archive-browsing",
      description:
        "Enable browsing of zip/jar/tar archives (tar, tar.gz, tar.bz2, tar.xz)",
    },
    {
      name: "--collapse-path",
      description: "Collapse single-child directory chains",
    },
    {
      name: "--config-file",
      description: "Read config from file (default is $HOME/.gdu.yaml)",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--ctrl-c-quits",
      description:
        "Quit when Ctrl+C is pressed during a scan instead of stopping the scan and keeping results",
    },
    {
      name: ["--db", "-D"],
      description:
        "Store analysis in database (*.sqlite for SQLite, *.badger for BadgerDB)",
      args: { name: "path", template: ["filepaths", "folders"] },
    },
    {
      name: "--depth",
      description:
        "Show directory structure up to specified depth in non-interactive mode (0 ignores the flag)",
      args: { name: "int" },
    },
    {
      name: "--enable-profiling",
      description:
        "Enable collection of profiling data on http://localhost:6060/debug/pprof/",
    },
    {
      name: ["--exclude-type", "-E"],
      description: "File types to exclude",
      isRepeatable: true,
      args: typesArg,
    },
    {
      name: "--exclusive-size",
      description:
        "Linux only: report usage as the bytes not shared with other files (reflinks)",
    },
    {
      name: ["--follow-symlinks", "-L"],
      description:
        "Follow symlinks for files (symlinks to directories are not followed)",
    },
    {
      name: ["--ignore-dirs", "-i"],
      description:
        "Paths to ignore, comma-separated (default /proc,/dev,/sys,/run)",
      isRepeatable: true,
      args: { name: "paths", template: "folders" },
    },
    {
      name: ["--ignore-dirs-pattern", "-I"],
      description: "Path patterns to ignore, comma-separated",
      isRepeatable: true,
      args: { name: "patterns" },
    },
    {
      name: ["--ignore-from", "-X"],
      description: "Read path patterns to ignore from file",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: ["--ignore-from-gitignore", "-G"],
      description:
        "Read directories to ignore from file with .gitignore-style patterns",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: ["--input-file", "-f"],
      description: "Import analysis from JSON file",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: "--interactive",
      description: "Force interactive mode even when output is not a TTY",
      exclusiveOn: ["--non-interactive", "-n"],
    },
    {
      name: ["--log-file", "-l"],
      description: "Path to a logfile",
      args: { name: "file", template: "filepaths", default: "/dev/null" },
    },
    {
      name: "--max-age",
      description: "Include files with mtime no older than DURATION",
      args: durationArg,
    },
    {
      name: ["--max-cores", "-m"],
      description: "Set max cores that gdu will use (default all)",
      args: { name: "int" },
    },
    {
      name: "--min-age",
      description: "Include files with mtime at least DURATION old",
      args: durationArg,
    },
    { name: "--mouse", description: "Use mouse" },
    { name: ["--no-color", "-c"], description: "Do not use colorized output" },
    {
      name: "--no-confirm-quit",
      description:
        "Do not ask for confirmation before quitting after a long scan",
    },
    {
      name: ["--no-cross", "-x"],
      description: "Do not cross filesystem boundaries",
    },
    { name: "--no-delete", description: "Do not allow deletions" },
    {
      name: ["--no-hidden", "-H"],
      description: "Ignore hidden directories (beginning with dot)",
    },
    {
      name: "--no-prefix",
      description:
        "Show sizes as raw numbers without any prefixes in non-interactive mode",
    },
    {
      name: ["--no-progress", "-p"],
      description: "Do not show progress in non-interactive mode",
    },
    { name: "--no-spawn-shell", description: "Do not allow spawning shell" },
    {
      name: ["--no-unicode", "-u"],
      description: "Do not use Unicode symbols (for size bar)",
    },
    {
      name: "--no-view-file",
      description: "Do not allow viewing file contents",
    },
    {
      name: ["--non-interactive", "-n"],
      description: "Do not run in interactive mode",
      exclusiveOn: ["--interactive"],
    },
    {
      name: "--output-attrs",
      description: "Export only selected JSON attributes, comma-separated",
      args: {
        name: "attrs",
        suggestions: [
          "name",
          "asize",
          "dsize",
          "shsize",
          "items",
          "mtime",
          "notreg",
          "ino",
        ],
      },
    },
    {
      name: ["--output-file", "-o"],
      description: "Export all info into file as JSON",
      args: { name: "file", template: "filepaths" },
    },
    {
      name: ["--read-from-storage", "-r"],
      description: "Use existing database instead of re-scanning",
    },
    {
      name: "--reverse-sort",
      description: "Reverse the sorting order in non-interactive mode",
    },
    {
      name: "--sequential",
      description: "Use sequential scanning (intended for rotating HDDs)",
    },
    {
      name: "--shell",
      description: "Set the shell spawned with the b key",
      args: { name: "shell" },
    },
    {
      name: ["--show-annexed-size", "-A"],
      description:
        "Use apparent size of git-annex'ed files not present locally",
    },
    { name: ["--show-apparent-size", "-a"], description: "Show apparent size" },
    { name: ["--show-disks", "-d"], description: "Show all mounted disks" },
    {
      name: ["--show-in-kib", "-k"],
      description:
        "Show sizes in KiB (or kB with --si) in non-interactive mode",
    },
    {
      name: ["--show-item-count", "-C"],
      description: "Show number of items in directory",
    },
    {
      name: ["--show-mtime", "-M"],
      description: "Show latest mtime of items in directory",
    },
    {
      name: ["--show-relative-size", "-B"],
      description: "Show relative size",
    },
    {
      name: "--show-symlink-target",
      description: "Show symlink target (name -> target) in the file list",
    },
    {
      name: "--si",
      description:
        "Show sizes with decimal SI prefixes (kB, MB, GB) instead of binary ones",
    },
    {
      name: "--since",
      description: "Include files with mtime >= WHEN",
      args: whenArg,
    },
    {
      name: ["--summarize", "-s"],
      description: "Show only a total in non-interactive mode",
    },
    {
      name: ["--top", "-t"],
      description: "Show only top X largest files in non-interactive mode",
      args: { name: "int" },
    },
    {
      name: "--trash-command",
      description:
        "Command used to move items to trash instead of the built-in trash",
      args: { name: "command", isCommand: true },
    },
    {
      name: ["--type", "-T"],
      description: "File types to include",
      isRepeatable: true,
      args: typesArg,
    },
    {
      name: "--until",
      description: "Include files with mtime <= WHEN",
      args: whenArg,
    },
    {
      name: "--web",
      description: "Run the web UI instead of the terminal UI",
    },
    {
      name: "--web-listen",
      description:
        "Address for the web UI to listen on (default localhost with a random free port)",
      args: { name: "address" },
      dependsOn: ["--web"],
    },
    {
      name: "--web-open",
      description:
        "Open the web UI in the default browser on start (default true; use --web-open=false to disable)",
      dependsOn: ["--web"],
    },
    {
      name: "--write-config",
      description: "Write current configuration to file ($HOME/.gdu.yaml)",
    },
  ],
  args: {
    name: "directory",
    description: "Directories to scan",
    isVariadic: true,
    isOptional: true,
    template: "folders",
  },
};
export default completionSpec;
