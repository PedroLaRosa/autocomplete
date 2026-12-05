// dirname shell_cmds-329 (macOS 26.5 BSD: latest apple-oss-distributions/shell_cmds tag, 2026-04-13, pinned by distribution-macOS macos-265 release.json, 2026-12-04). Source: dirname/dirname.c (getopt "", usage: dirname string [...]) and basename/basename.1 (dated 2020-05-26; dirname.1 is a .so link to it) at the shell_cmds-329 tag, byte-identical to shell_cmds-326 and main; man page and source only, not run on macOS. Spec already matched upstream, header only
const completionSpec: Fig.Spec = {
  name: "dirname",
  description: "Return directory portion of pathname",
  args: {
    name: "string",
    description: "String to operate on (typically filenames)",
    isVariadic: true,
    template: "filepaths",
  },
};
export default completionSpec;
