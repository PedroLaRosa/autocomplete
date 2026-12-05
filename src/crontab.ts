// crontab cron-52 (macOS 26 Vixie cron V3, apple-oss-distributions/cron latest tag cron-52, shipped in macOS 26.0 through 26.5 per distribution-macOS macos-265, 2026-12-04).
// Source: crontab/crontab.1 (dated 1993-12-29) and crontab/crontab.c (getopt "u:lerx:") at cron-52, both byte-identical to cron-50. Not run on macOS.
// Only the options macOS crontab documents are listed: no Linux-only -i, -n, -s, and no -x (undocumented debug flags, only in DEBUGGING builds).
const completionSpec: Fig.Spec = {
  name: "crontab",
  description: "Maintain crontab file for individual users",
  options: [
    {
      name: "-e",
      description:
        "Edit the current crontab using the editor specified by the VISUAL or EDITOR environment variables",
      exclusiveOn: ["-l", "-r"],
    },
    {
      name: "-l",
      description: "Display the current crontab on standard output",
      exclusiveOn: ["-e", "-r"],
    },
    {
      name: "-r",
      description: "Remove the current crontab",
      isDangerous: true,
      exclusiveOn: ["-e", "-l"],
    },
    {
      name: "-u",
      description:
        "Specify the name of the user whose crontab is to be tweaked",
      args: {
        name: "user",
      },
    },
  ],
  args: {
    name: "file",
    description:
      "File to install as the new crontab (use - to read from standard input)",
    template: "filepaths",
    isOptional: true,
  },
};

export default completionSpec;
