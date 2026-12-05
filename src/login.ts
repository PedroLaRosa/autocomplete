// login v1042.120.1 (latest apple-oss-distributions/system_cmds tag system_cmds-1042.120.1, macOS 26, 2026-12-04). Source: login/login.1 (.Dd September 29, 2022) and login.c getopt string "1fh:lpq" at that tag, both unchanged since macOS 15; read only, not run on macOS.
// Left out -1: login.c accepts it but ignores it, and the man page does not document it.
// Removed -r (rlogin autologin): it is not in macOS login and is no longer handled by shadow 4.x or util-linux 2.42 login.
const completionSpec: Fig.Spec = {
  name: "login",
  description: "Log into the computer",
  options: [
    {
      name: "-p",
      description: "Preserve environment",
    },
    {
      name: "-h",
      description:
        "Specify the host from which the connection was received. Can only be used by the super-user",
      args: {
        name: "host",
      },
    },
    {
      name: "-f",
      description:
        "Don't authenticate user, user is preauthenticated. Can only be used by the super-user or when logging in as oneself",
    },
    {
      name: "-l",
      description:
        "Do not mark the program as a login session and do not change to the user's home directory",
    },
    {
      name: "-q",
      description: "Force a quiet login, as if a .hushlogin file is present",
    },
  ],
  args: [
    {
      name: "username",
      isOptional: true,
      generators: {
        script: ["cat", "/etc/passwd"],
        postProcess: (out) => {
          return out
            .split("\n")
            .filter((line) => line.trim() !== "" && !line.startsWith("#"))
            .map((line) => {
              const [username] = line.split(":");
              return {
                name: username,
                icon: "👤",
              };
            });
        },
      },
    },
    {
      name: "prog",
      description: "Program to run instead of the user's shell (with -f)",
      isOptional: true,
      template: "filepaths",
    },
    {
      name: "args",
      description: "Arguments for the program (with -f)",
      isOptional: true,
      isVariadic: true,
    },
  ],
};
export default completionSpec;
