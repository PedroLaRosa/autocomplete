// chsh util-linux v2.42.4 (latest util-linux git tag and Homebrew formula, 2026-12-04) and macOS 26.5 chpass
// (system_cmds-1042.120.1, newest Apple OSS drop macos-265; chpass unchanged since macOS 15.5, man page dated
// 2021-05-25). Source: util-linux login-utils/chsh.c and chsh.1.adoc at v2.42.4, Apple chpass/chpass.c and
// chpass.1 at system_cmds-1042.120.1. -l and -u mean different things on each OS. macOS getopt also accepts
// an undocumented -a (commented out of its man page), left out.

// ponytail: /etc/shells is what both macOS and util-linux `chsh -l` read; `chsh -l` fails on macOS
const shells: Fig.Generator = {
  script: ["cat", "/etc/shells"],
  postProcess: (output) =>
    output
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((shell) => ({ name: shell })),
};

const completionSpec: Fig.Spec = {
  name: "chsh",
  description: "Change your login shell",
  options: [
    {
      name: ["-s", "--shell"],
      description: "Specify login shell",
      args: {
        name: "shell",
        generators: shells,
      },
    },
    {
      name: "-l",
      description:
        "Edit the user record on the directory node at this location (macOS); print list of shells and exit (Linux)",
      args: {
        name: "location",
        isOptional: true,
      },
    },
    {
      name: "--list-shells",
      description: "Print list of shells and exit (Linux)",
    },
    {
      name: "-u",
      description:
        "User name to authenticate to the directory node with (macOS); deprecated alias of --help (Linux)",
      args: {
        name: "authname",
        isOptional: true,
      },
    },
    {
      name: ["-h", "--help"],
      description: "Print help message and exit (Linux)",
    },
    {
      name: ["-V", "--version"],
      description: "Print version and exit (Linux)",
    },
    {
      name: "-v",
      description: "Print version and exit (Linux)",
      deprecated: { description: "Use -V" },
    },
  ],
  args: {
    name: "user",
    description: "Target user (Linux also accepts a UID)",
    isOptional: true,
  },
};
export default completionSpec;
