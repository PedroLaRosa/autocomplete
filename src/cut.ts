// cut text_cmds-199 (macOS 26 BSD cut, apple-oss-distributions/text_cmds latest tag text_cmds-199 of 2026-04-13, shipped in macOS 26.4 and 26.5 per distribution-macOS macos-265, 2026-12-04). Source: text_cmds-199 cut/cut.1 (dated 2017-08-03) and cut/cut.c getopt "b:c:d:f:snw", byte-identical to text_cmds-195 and -197, so the options are unchanged; not a live run on macOS.
// -d, -s and -w are only valid with -f and -n only with -b, but they carry no dependsOn so `cut -d, -f1` (delimiter first) still completes
const listArg = (description: string): Fig.Arg => ({
  name: "list",
  description: `${description}, as a comma or whitespace separated set of numbers and ranges (e.g. 1,3-5)`,
});

const completionSpec: Fig.Spec = {
  name: "cut",
  description: "Cut out selected portions of each line of a file",
  args: {
    template: "filepaths",
    isOptional: true,
    isVariadic: true,
  },
  options: [
    {
      name: "-b",
      description: "Select byte positions",
      exclusiveOn: ["-f"],
      args: listArg("Byte positions"),
    },
    {
      name: "-c",
      description: "Select character positions",
      exclusiveOn: ["-f"],
      args: listArg("Character positions"),
    },
    {
      name: "-f",
      description:
        "Select fields, separated in the input by the field delimiter character",
      exclusiveOn: ["-b", "-c"],
      args: listArg("Fields"),
    },
    {
      name: "-n",
      description: "Do not split multi-byte characters (only valid with -b)",
      exclusiveOn: ["-f"],
    },
    {
      name: "-d",
      description:
        "Use delim as the field delimiter character instead of the tab character",
      exclusiveOn: ["-w"],
      args: {
        name: "delim",
        description: "Field delimiter to use instead of the tab character",
      },
    },
    {
      name: "-s",
      description:
        "Suppress lines with no field delimiter characters.  Unless specified, lines with no delimiters are passed through unmodified",
    },
    {
      name: "-w",
      description:
        "Use whitespace (spaces and tabs) as the delimiter.  Consecutive spaces and tabs count as one single field separator",
      exclusiveOn: ["-d"],
    },
  ],
};

export default completionSpec;
