// banner text_cmds-199 (macOS 26.5 BSD banner: latest apple-oss-distributions/text_cmds tag, 2026-04-13, pinned by distribution-macOS macos-265 release.json, 2026-12-04).
// Source: banner/banner.6 (man page dated 2021-06-21) and banner/banner.c (getopt "w:td", DWIDTH 132, MAXMSG 1024) at the text_cmds-199 tag, byte-identical to text_cmds-195 (macOS 15.5) and text_cmds-197; read statically, not run on macOS.
const completionSpec: Fig.Spec = {
  name: "banner",
  description: "Prints a large, high quality banner on the standard output",
  args: {
    name: "message",
    description:
      "Text to print; if omitted, one line (up to 1024 characters) is read from standard input",
    isOptional: true,
    isVariadic: true,
  },
  options: [
    {
      name: "-t",
      description: "Enable trace",
    },
    {
      name: "-d",
      description: "Enable debug",
    },
    {
      name: "-w",
      description:
        "Change the output from a width of 132 to width, suitable for a narrow terminal",
      args: {
        name: "width",
        description: "Output width (1-132)",
      },
    },
  ],
};

export default completionSpec;
