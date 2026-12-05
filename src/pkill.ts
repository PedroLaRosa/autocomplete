// pkill vadv_cmds-237 + procps-ng v4.0.7 (macOS: adv_cmds tag from apple-oss-distributions/distribution-macOS release.json
// for macOS 26.4/26.5, also the newest adv_cmds tag; Linux: procps-ng v4.0.7 of 2026-08-12, the newest tag on
// gitlab.com/procps-ng/procps, 2026-12-04). Source: pkill.1 (dated 2020-10-05) and pkill.c (getopt
// "DF:G:ILP:U:ac:d:fg:ilnoqt:u:vx", -c/-d/-q rejected by pkill) of adv_cmds-237, byte-identical to adv_cmds-235 (not run on
// macOS); usage(), longopts and the pkill optstring in src/pgrep.c plus man/pgrep.1 of procps-ng v4.0.7, cross-checked
// with `pkill --help` of procps-ng 4.0.4 run locally. Options only one platform accepts are tagged (macOS) or (Linux).
// Left out: the undocumented macOS -D debug flag, the `-<signal>` shorthand, and the pgrep-only procps-ng long options
// pkill still parses (--inverse, --list-name, --list-full, --delimiter, --lightweight, --quiet).
const listArg = (name: string, description: string): Fig.Arg => ({
  name,
  description: `Comma-separated list of ${description}`,
});

const completionSpec: Fig.Spec = {
  name: "pkill",
  description:
    "Send the specified signal (by default SIGTERM) to each specified process",
  options: [
    {
      name: "--signal",
      description: "Signal to send, either number or name (Linux)",
      args: {
        name: "signal",
        description: "Signal to send",
        suggestions: [
          "SIGABRT",
          "SIGALRM",
          "SIGBUS",
          "SIGCHLD",
          "SIGCLD",
          "SIGCONT",
          "SIGEMT",
          "SIGFPE",
          "SIGHUP",
          "SIGILL",
          "SIGINFO",
          "SIGINT",
          "SIGIO",
          "SIGIOT",
          "SIGKILL",
          "SIGLOST",
          "SIGPIPE",
          "SIGPOLL",
          "SIGPROF",
          "SIGPWR",
          "SIGQUIT",
          "SIGSEGV",
          "SIGSTKFLT",
          "SIGSTOP",
          "SIGTSTP",
          "SIGSYS",
          "SIGTERM",
          "SIGTRAP",
          "SIGTTIN",
          "SIGTTOU",
          "SIGUNUSED",
          "SIGURG",
          "SIGUSR1",
          "SIGUSR2",
          "SIGVTALRM",
          "SIGXCPU",
          "SIGXFSZ",
          "SIGWINCH",
        ],
      },
    },
    {
      name: ["-H", "--require-handler"],
      description:
        "Match only processes with a userspace signal handler for the signal to be sent (Linux)",
    },
    {
      name: ["-q", "--queue"],
      description:
        "Integer value to be sent with the signal, via pidfd_send_signal(2) or sigqueue(3) (Linux)",
      args: {
        name: "value",
      },
    },
    {
      name: ["-e", "--echo"],
      description: "Display name and PID of each process killed (Linux)",
    },
    {
      name: ["-m", "--mrelease"],
      description:
        "Release process memory immediately after the kill with process_mrelease(2) (Linux)",
    },
    {
      name: ["-c", "--count"],
      description:
        "Print the count of matching processes; exits non-zero when nothing matches (Linux)",
    },
    {
      name: ["-f", "--full"],
      description:
        "Match the pattern against the full command line instead of the process name",
    },
    {
      name: ["-g", "--pgroup"],
      description:
        "Match listed process group IDs (zero means the group of pkill itself)",
      args: listArg("PGID", "process group IDs"),
    },
    {
      name: ["-G", "--group"],
      description: "Match real group IDs",
      args: listArg("GID", "real group IDs or names"),
    },
    {
      name: ["-i", "--ignore-case"],
      description: "Match case insensitively",
    },
    {
      name: ["-n", "--newest"],
      description: "Select most recently started",
    },
    {
      name: ["-o", "--oldest"],
      description: "Select least recently started",
    },
    {
      name: ["-O", "--older"],
      description: "Select processes older than the given seconds (Linux)",
      args: {
        name: "seconds",
      },
    },
    {
      name: ["-p", "--pid"],
      description: "Match listed process IDs; conflicts with --pidfile (Linux)",
      exclusiveOn: ["-F", "--pidfile"],
      args: listArg("PID", "process IDs"),
    },
    {
      name: ["-P", "--parent"],
      description: "Match only child processes of the given parent",
      args: listArg("PPID", "parent process IDs"),
    },
    {
      name: ["-s", "--session"],
      description:
        "Match session IDs, zero meaning the session of pkill itself (Linux)",
      args: listArg("SID", "session IDs"),
    },
    {
      name: ["-t", "--terminal"],
      description:
        "Match by controlling terminal (a single dash matches processes without one)",
      args: listArg("tty", "terminal names"),
    },
    {
      name: ["-u", "--euid"],
      description: "Match by effective IDs",
      args: listArg("ID", "effective user IDs or names"),
    },
    {
      name: ["-U", "--uid"],
      description: "Match by real IDs",
      args: listArg("ID", "real user IDs or names"),
    },
    {
      name: "-I",
      description:
        "Request confirmation before attempting to signal each process (macOS)",
    },
    {
      name: "-a",
      description:
        "Include process ancestors in the match list; by default pkill and its ancestors are excluded (macOS)",
    },
    {
      name: ["-A", "--ignore-ancestors"],
      description:
        "Exclude the ancestors of pkill from the results, e.g. when elevating with sudo (Linux)",
    },
    {
      name: "-l",
      description:
        "Long output; display the kill command used for each process killed (macOS)",
    },
    {
      name: "-v",
      description:
        "Reverse the sense of the matching; select processes that do not match (macOS)",
    },
    {
      name: ["-x", "--exact"],
      description:
        "Match exactly with the process name (or the command line with -f)",
    },
    {
      name: ["-F", "--pidfile"],
      description: "Read PIDs from file (Linux: '-' reads from stdin)",
      exclusiveOn: ["-p", "--pid"],
      args: {
        name: "file",
        template: "filepaths",
      },
    },
    {
      name: ["-L", "--logpidfile"],
      description:
        "Fail if PID file is not locked (macOS: it must be locked with flock(2) or created with pidfile(3))",
    },
    {
      name: ["-r", "--runstates"],
      description: "Match only processes in the given run states (Linux)",
      args: listArg("state", "process states such as D,R,S,Z"),
    },
    {
      name: ["-Q", "--shell-quote"],
      description: "Output the command line in shell-quoted form (Linux)",
    },
    {
      name: "--cgroup",
      description: "Match by cgroup v2 names (Linux)",
      args: listArg("name", "cgroup v2 names"),
    },
    {
      name: "--env",
      description:
        "Match processes that have these environment variables; without =value only the name is matched (Linux)",
      args: listArg("name[=value]", "environment variables"),
    },
    {
      name: "--ns",
      description:
        "Match the processes that belong to the same namespaces as PID (Linux)",
      args: {
        name: "PID",
      },
    },
    {
      name: "--nslist",
      description:
        "List which namespaces will be considered for the --ns option (Linux)",
      dependsOn: ["--ns"],
      args: {
        ...listArg("ns", "namespaces"),
        suggestions: ["ipc", "mnt", "net", "pid", "user", "uts"],
      },
    },
    {
      name: ["-h", "--help"],
      description: "Output help message and exit (Linux)",
    },
    {
      name: ["-V", "--version"],
      description: "Output version information and exit (Linux)",
    },
  ],
  args: {
    name: "pattern",
    description:
      "Specifies an Extended Regular Expression for matching against the process names or command lines",
    isOptional: true,
    isVariadic: true,
  },
};
export default completionSpec;
