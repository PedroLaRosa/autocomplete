// base64 text_cmds-199 (macOS 26.5 BSD: latest apple-oss-distributions/text_cmds tag, 2026-04-13, pinned by distribution-macOS macos-265 release.json; no macOS 27 sources published yet, 2026-12-04). Source: bintrans/bintrans.c (getopt_long "b:Ddhi:o:w:" plus long option table) and bintrans/bintrans.1 (`man base64` = bintrans(1) dated 2024-01-23; base64.1 is a .so link to it) at the text_cmds-199 tag, byte-identical to text_cmds-195 (macOS 15.5) and text_cmds-197; man page and source only, not run on macOS. Spec already matched upstream, header only
const completionSpec: Fig.Spec = {
  name: "base64",
  description: "Encode and decode using Base64 representation",
  parserDirectives: {
    optionsMustPrecedeArguments: true,
  },
  options: [
    {
      name: ["--help", "-h"],
      description: "Print usage summary and exit",
    },
    {
      // --wrap / -w are GNU-compatibility aliases that set the same value
      name: ["--break", "--breaks", "--wrap", "-b", "-w"],
      description:
        "Insert line breaks every count characters.  Default is 0, which generates an unbroken stream",
      args: {
        name: "count",
        suggestions: ["0"],
        default: "0",
      },
    },
    {
      name: ["--decode", "-d", "-D"],
      description: "Decode incoming Base64 stream into binary data",
    },
    {
      name: ["--input", "-i"],
      description:
        "Read input from input_file.  Default is stdin; passing - also represents stdin",
      args: {
        name: "input_file",
        suggestions: ["-"],
        default: "-",
        template: "filepaths",
      },
    },
    {
      name: ["--output", "-o"],
      description:
        "Write output to output_file.  Default is stdout; passing - also represents stdout",
      args: {
        name: "output_file",
        suggestions: ["-"],
        default: "-",
        template: "filepaths",
      },
    },
    {
      name: "--version",
      description: "Print version information and exit",
    },
  ],
};
export default completionSpec;
