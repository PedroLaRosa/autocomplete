// cot v7.2.0 (bundled with CotEditor 7.2.0, the latest stable release per the Homebrew cask and GitHub releases, 2026-12-04).
// Source: static read of the argparse definitions in CotEditor/Resources/cot at tag 7.2.0 (the script's __version__
// is 7.2.0); macOS-only, not run here. The old coteditor/cot repo is unmaintained since CotEditor 5.0.2.
// Author: Yavko
const completionSpec: Fig.Spec = {
  name: "cot",
  icon: "https://coteditor.com/favicon@2x.png",
  description: "Command-line utility for CotEditor",
  args: {
    name: "file",
    description: "Path to file or folder to open (- for stdin)",
    isOptional: true,
    isVariadic: true,
    template: "filepaths",
    suggestions: [{ name: "-", description: "Read the text from stdin" }],
  },
  options: [
    {
      description: "Show help message and exit",
      name: ["-h", "--help"],
    },
    {
      description: "Show program's version number and exit",
      name: ["-v", "--version"],
    },
    {
      description: "Wait for a single opened document to be closed",
      name: ["-w", "--wait"],
    },
    {
      description: "Do not bring the application to the foreground",
      name: ["-g", "--background"],
    },
    {
      description: "Open the document as read-only",
      name: ["-r", "--readonly"],
    },
    {
      description: "Create a new blank document or missing FILE",
      name: ["-n", "--new"],
    },
    {
      description: "Set specific syntax to opened document",
      name: ["-s", "--syntax"],
      args: {
        name: "syntax",
      },
    },
    {
      description: "Jump to specific line in frontmost document",
      name: ["-l", "--line"],
      args: {
        name: "line",
      },
    },
    {
      description: "Jump to specific column in frontmost document",
      name: ["-c", "--column"],
      args: {
        name: "column",
      },
    },
    {
      description: "Open FILE and jump to LINE and COLUMN",
      name: "--goto",
      exclusiveOn: ["-l", "--line", "-c", "--column"],
      args: {
        name: "file[:line[:column]]",
        template: "filepaths",
      },
    },
  ],
};
export default completionSpec;
