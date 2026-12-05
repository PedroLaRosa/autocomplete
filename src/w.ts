// w shell_cmds-329 (macOS 26.5 BSD w: newest apple-oss-distributions/shell_cmds tag and the distribution-macOS macos-265 release.json pin, 2026-12-04).
// Source: w/w.c getopt string "dhiflM:N:nsuw" and w/w.1 (dated 2025-09-11) at shell_cmds-329, cross-checked with the Xcode 27.3 beta 2 w(1) page
// (keith/xcode-man-pages); option set unchanged since shell_cmds-326 (macOS 15.5). -d/-f/-l/-s/-u/-w/-M/-N are rejected ("no longer supported")
// and left out. macOS w only (procps-ng w on Linux has other flags); man page and source only, not run on macOS
const completionSpec: Fig.Spec = {
  name: "w",
  description: "Display who is logged in and what they are doing",
  parserDirectives: {
    optionsMustPrecedeArguments: true,
  },
  options: [
    {
      name: "--libxo",
      description:
        "Generate output via libxo in human or machine readable formats",
      args: {
        name: "options",
        suggestions: ["json", "xml", "html", "text", "pretty", "warn"],
      },
    },
    {
      name: "-h",
      description: "Suppress the heading",
    },
    {
      name: "-i",
      description: "Output is sorted by idle time",
    },
    {
      name: "-n",
      description:
        "Do not resolve network addresses; twice resolves utmp hostnames to addresses",
      isRepeatable: 2,
    },
  ],
  args: {
    name: "user",
    isVariadic: true,
    isOptional: true,
  },
};
export default completionSpec;
