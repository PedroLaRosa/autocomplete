// env (macOS 27.2 BSD env: Xcode 27.2 SDK env(1), unchanged since Xcode 16.3; newest published source is shell_cmds-329, the distribution-macOS macos-265 (macOS 26.5) pin, 2026-12-04). Source: env/env.c (getopt "-0C:iP:S:u:v") and env/env.1 (dated 2024-10-08) at the shell_cmds-329 tag, byte-identical to shell_cmds-326 (macOS 15.5/26.0), cross-checked with the Xcode 27.2 env(1) page (keith/xcode-man-pages); no option changes, not run on macOS
// FreeBSD's -L/-U login-class options are compiled out on Apple (#ifndef __APPLE__), so they are not listed
const enviromentVariables: Fig.Generator = {
  custom: async (_tokens, _executeCommand, generatorContext) => {
    return Object.keys(generatorContext.environmentVariables).map((envVar) => ({
      name: envVar,
      description: "Environment variable",
      icon: "🌎",
    }));
  },
};

const completionSpec: Fig.Spec = {
  name: "env",
  description: "Set environment and execute command, or print environment",
  options: [
    {
      name: "-0",
      description: "End each output line with NUL, not newline",
    },
    {
      name: ["-i", "-"],
      description: "Start with an empty environment",
    },
    {
      name: "-v",
      description: "Print verbose logs; repeat for more detail",
      isRepeatable: true,
    },
    {
      name: "-u",
      description: "Remove variable from the environment",
      isRepeatable: true,
      args: {
        name: "name",
        generators: enviromentVariables,
      },
    },
    {
      name: "-C",
      description:
        "Change to the given working directory before running the utility",
      args: {
        name: "altwd",
        template: "folders",
      },
    },
    {
      name: "-P",
      description:
        "Search the given directories for the utility, rather than the PATH",
      args: {
        name: "altpath",
        template: "folders",
      },
    },
    {
      name: "-S",
      description: "Split the given string into separate arguments",
      args: {
        name: "string",
      },
    },
  ],
  // Only uncomment if env takes an argument
  args: [
    {
      name: "name=value ...",
      description: "Set environment variables",
      isOptional: true,
    },
    {
      name: "utility",
      description: "Utility to run",
      isOptional: true,
      isCommand: true,
    },
  ],
};
export default completionSpec;
