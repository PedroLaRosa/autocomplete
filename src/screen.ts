// GNU Screen v5.0.3 (Homebrew stable and conda-forge latest, 2026-12-04). Source:
// the man page and the `screen -h` usage text in the conda-forge 5.0.3 build (built
// from the same GNU tarball as Homebrew), diffed against the 5.0.2 build: the
// command-line options are unchanged in 5.0.3, which only changed rendition syntax
// inside .screenrc. The `-d -m`/`-D -m` forms come from the man page.
const identifierArg: Fig.Arg = {
  name: "identifier",
  isOptional: true,
  suggestions: [
    "pid",
    "pid.tty",
    "pid.tty.host",
    "sessionowner/pid",
    "sessionowner/pid.tty",
    "sessionowner/pid.tty.host",
  ],
};

const commandArgs: Fig.Arg[] = [
  {
    name: "cmd",
    description: "Command to invoke",
  },
  {
    name: "args",
    description: "Arguments to pass",
    isVariadic: true,
  },
];

const sessionNameOption: Fig.Option = {
  name: "-S",
  description: "Name this session <pid>.sockname instead of <pid>.<tty>.<host>",
  args: {
    name: "sockname",
  },
};

const detachedStart = (description: string): Fig.Subcommand => ({
  name: "-m",
  description,
  icon: "fig://icon?type=option",
  options: [sessionNameOption],
  args: commandArgs,
});

const completionSpec: Fig.Spec = {
  name: "screen",
  description: "Screen manager with VT100/ANSI terminal emulation",
  parserDirectives: {
    optionsMustPrecedeArguments: true,
    flagsArePosixNoncompliant: true,
  },
  subcommands: [
    {
      name: "-d",
      description:
        "Does not start screen, but detaches the elsewhere running screen session",
      icon: "fig://icon?type=option",
      args: identifierArg,
      subcommands: [
        {
          name: "-r",
          description: "Reattach a session and if necessary detach it first",
          icon: "fig://icon?type=option",
          args: identifierArg,
        },
        {
          name: "-R",
          description:
            "Reattach a session and if necessary detach or even create it first",
          icon: "fig://icon?type=option",
          args: identifierArg,
        },
        {
          name: "-RR",
          description:
            "Reattach a session and if necessary detach or create it. Use the first session if more than one session is available",
          icon: "fig://icon?type=option",
          args: identifierArg,
        },
        detachedStart(
          "Start screen in detached mode: create a new session but don't attach to it"
        ),
      ],
    },
    {
      name: "-D",
      description:
        "Does not start screen, but detaches the elsewhere running screen session (power detach)",
      icon: "fig://icon?type=option",
      args: identifierArg,
      subcommands: [
        {
          name: "-r",
          description:
            "Reattach a session. If necessary detach and logout remotely first",
          icon: "fig://icon?type=option",
          args: identifierArg,
        },
        {
          name: "-R",
          description:
            "Attach here and now. In detail this means: If a session is running, then reattach. If necessary detach and logout remotely first",
          icon: "fig://icon?type=option",
          args: identifierArg,
        },
        {
          name: "-RR",
          description: "Attach here and now. Whatever that means, just do it",
          icon: "fig://icon?type=option",
          args: identifierArg,
        },
        detachedStart(
          "Start screen in detached mode without forking; exits when the session terminates"
        ),
      ],
    },
    {
      name: "-r",
      description: "Resumes a detached screen session",
      icon: "fig://icon?type=option",
      args: identifierArg,
    },
    {
      name: "-R",
      description: "Reattach if possible, otherwise start a new session",
      icon: "fig://icon?type=option",
      args: identifierArg,
    },
    {
      name: "-RR",
      description:
        "Attempts to resume the first detached screen session it finds",
      icon: "fig://icon?type=option",
      args: identifierArg,
    },
    {
      name: "-dmS",
      description: "Start as daemon: Screen session in detached mode",
      icon: "fig://icon?type=option",
      args: {
        name: "name",
        description: "Name of the screen session",
      },
    },
  ],
  options: [
    {
      name: "-4",
      description: "Resolve hostnames only to IPv4 addresses",
    },
    {
      name: "-6",
      description: "Resolve hostnames only to IPv6 addresses",
    },
    {
      name: "-a",
      description: "Force all capabilities into each window's termcap",
    },
    {
      name: "-A",
      description: "Adapt all windows to the new display width & height",
    },
    {
      name: "-c",
      description: "Read configuration file instead of '.screenrc'",
      args: {
        name: "file",
        template: "filepaths",
      },
    },
    {
      name: "-e",
      description: "Change command characters",
      args: {
        name: "xy",
        description:
          "Specifies the command character to be x and the character generating a literal command character to y",
      },
    },
    {
      name: "-f",
      description: "Flow control on",
    },
    {
      name: "-fn",
      description: "Flow control off",
    },
    {
      name: "-fa",
      description: "Flow control automatic",
    },
    {
      name: "-h",
      description: "Set the size of the scrollback history buffer",
      args: {
        name: "h",
        description: "Lines",
      },
    },
    {
      name: "-i",
      description: "Interrupt output sooner when flow control is on",
    },
    {
      name: "-l",
      description: "Turn login mode on (for /etc/utmp updating)",
    },
    {
      name: "-ln",
      description: "Turn login mode off",
    },
    {
      name: ["-list", "-ls"],
      description: "Do nothing, just list our SocketDir",
      args: {
        name: "match",
        isOptional: true,
      },
    },
    {
      name: "-L",
      description: "Turn on output logging",
    },
    {
      name: "-Logfile",
      description: "Set logfile name",
      args: {
        name: "file",
        template: "filepaths",
      },
    },
    {
      name: "-m",
      description: "Ignore $STY variable, do create a new screen session",
    },
    {
      name: "-O",
      description: "Choose optimal output rather than exact vt100 emulation",
    },
    {
      name: "-p",
      description: "Preselect the named window if it exists",
      args: {
        name: "window",
        description:
          "Window number or name; '=' opens the window list on the blank window",
        suggestions: [
          { name: "-", description: "The blank window" },
          { name: "+", description: "Create a new window" },
        ],
      },
    },
    {
      name: "-P",
      description: "Tell screen to enable authentication",
    },
    {
      name: "-q",
      description:
        "Quiet startup. Exits with non-zero return code if unsuccessful",
    },
    {
      name: "-Q",
      description:
        "Query a command; the response goes to the stdout of the querying process",
      args: {
        name: "command",
        suggestions: [
          "echo",
          "info",
          "lastmsg",
          "number",
          "select",
          "time",
          "title",
          "windows",
        ],
      },
    },
    {
      name: "-s",
      description: "Shell to execute rather than $SHELL",
      args: {
        name: "shell",
      },
    },
    sessionNameOption,
    {
      name: "-t",
      description: "Set title. (window's name)",
      args: {
        name: "title",
      },
    },
    {
      name: "-T",
      description: "Use term as $TERM for windows, rather than 'screen'",
      args: {
        name: "term",
      },
    },
    {
      name: "-U",
      description: "Tell screen to use UTF-8 encoding",
    },
    {
      name: ["-v", "--version"],
      description: "Print version number",
    },
    {
      name: "--help",
      description: "Show usage",
    },
    {
      name: "-wipe",
      description: "Do nothing, just clean up SocketDir",
      args: {
        name: "match",
        description: "Screen session to match",
        isOptional: true,
        suggestions: ["sessionowner/[pid.tty.host]"],
      },
    },
    {
      name: "-x",
      description: "Attach to a not detached screen. (Multi display mode)",
    },
    {
      name: "-X",
      description: "Execute <cmd> as a screen command in the specified session",
    },
  ],
  args: commandArgs,
};

export default completionSpec;
