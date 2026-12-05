// basename shell_cmds-329 (apple-oss-distributions/shell_cmds latest tag, 2026-04-13 drop, `man basename` dated 2020-05-26, 2026-12-04). Source: basename/basename.1 and basename.c getopt "as:" at tag shell_cmds-329, identical to shell_cmds-326; not a live run on macOS. Spec already matched upstream
const completionSpec: Fig.Spec = {
  name: "basename",
  description: "Return filename portion of pathname",
  options: [
    {
      name: "-a",
      description: "Treat every argument as a string",
    },
    {
      name: "-s",
      description: "Suffix to remove from string",
      args: {
        name: "suffix",
      },
    },
  ],
  args: {
    name: "string",
    description: "String to operate on (typically filenames)",
    isVariadic: true,
    template: "filepaths",
  },
};
export default completionSpec;
