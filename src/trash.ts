// trash, macOS 27.2.1 /usr/bin/trash (built into macOS Golden Gate 27.2.1, the latest stable macOS, released 2026-11-09; man page from the Xcode 27.2 (27B52) macOS SDK, 2026-12-04).
// Source: trash(8) from the keith/xcode-man-pages mirror (commit 03c4382, byte-identical in Xcode 26.5 and 27.3 beta 2; still "First appeared in macOS 15.0"),
// earlier checked against `trash --help` on macOS 15.5. Man page only for 27.x: the binary is closed source and was not run on macOS.
// The man SYNOPSIS prints "-stopOnError" with one dash; its option list and --help spell it --stopOnError
// ponytail: hasseg trash (-F -l -e -y) dropped; Homebrew still ships it keg_only :shadowed_by_macos, so `trash` is Apple's

const completionSpec: Fig.Spec = {
  name: "trash",
  description: "Move files and directories to the user trash folder",
  args: {
    name: "file",
    isVariadic: true,
    template: ["folders", "filepaths"],
  },
  options: [
    {
      name: ["-h", "--help"],
      description: "Display usage information for the tool and exit",
    },
    {
      name: ["-v", "--verbose"],
      description: "Display more verbose status",
    },
    {
      name: ["-s", "--stopOnError"],
      description: "Exit with an error if any move to a trash folder fails",
    },
  ],
};

export default completionSpec;
