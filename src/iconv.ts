// iconv v1.19.1 (GNU libiconv 1.19.1 per the Homebrew and MSYS2 packages; Apple libiconv-115.120.2, newest apple-oss-distributions/libiconv tag, 2026-12-04).
// Source: Apple libiconv-115.120.2 iconv/iconv.1 and iconv/iconv.c getopt_long table (-c, -f/--from-code, -l/--list, -s/--silent, -t/--to-code; identical to libiconv-109 and -113),
// GNU libiconv 1.19.1 src/iconv.c usage() and argument loop plus NEWS (from the kiyolee/libiconv-win-build source mirror, as ftp.gnu.org and savannah are not reachable); read only, not run.
// GNU 1.19 and 1.19.1 changed no iconv(1) options. --help, --version and the --*-subst options are GNU-only; macOS's own iconv rejects them.
// Left out: GNU's acceptance of unambiguous long-option prefixes (--from, --sil) and its Windows-only, undocumented --binary (a no-op kept for iconv <= 1.9.1).
const encodingGenerator: Fig.Generator = {
  script: ["bash", "-c", "iconv -l | command tr ' ' '\\n' | sort"],
  postProcess: (out) =>
    out
      .split("\n")
      .filter(Boolean)
      .map((encoding) => ({
        name: encoding,
        description: encoding,
        type: "arg",
      })),
};

const substitutionArg: Fig.Arg = {
  name: "FORMATSTRING",
  description:
    "The formatstring must be a format string in the same format as for the printf command",
};

const completionSpec: Fig.Spec = {
  name: "iconv",
  description: "Character set conversion",
  options: [
    {
      name: "--help",
      description: "Show help for iconv",
    },
    {
      name: "--version",
      description: "Output version information and exit",
    },
    {
      name: ["-f", "--from-code"],
      description: "Specifies the encoding of the input",
      exclusiveOn: ["-l", "--list"],
      args: {
        name: "encoding",
        generators: encodingGenerator,
      },
    },
    {
      name: ["-t", "--to-code"],
      description: "Specifies the encoding of the output",
      exclusiveOn: ["-l", "--list"],
      args: {
        name: "encoding",
        generators: encodingGenerator,
      },
    },
    {
      name: "-c",
      description: "Discard unconvertible characters",
      exclusiveOn: ["-l", "--list"],
    },
    {
      name: ["-s", "--silent"],
      description:
        "Do not output the number of invalid characters or error messages about them",
      exclusiveOn: ["-l", "--list"],
    },
    {
      name: ["-l", "--list"],
      description: "List the supported encodings",
      exclusiveOn: [
        "-f",
        "--from-code",
        "-t",
        "--to-code",
        "-c",
        "-s",
        "--silent",
        "--unicode-subst",
        "--byte-subst",
        "--widechar-subst",
      ],
    },
    {
      name: "--unicode-subst",
      description: "Substitution for unconvertible Unicode characters",
      exclusiveOn: ["-l", "--list"],
      requiresSeparator: true,
      args: substitutionArg,
    },
    {
      name: "--byte-subst",
      description: "Substitution for unconvertible bytes",
      exclusiveOn: ["-l", "--list"],
      requiresSeparator: true,
      args: substitutionArg,
    },
    {
      name: "--widechar-subst",
      description: "Substitution for unconvertible wide characters",
      exclusiveOn: ["-l", "--list"],
      requiresSeparator: true,
      args: substitutionArg,
    },
  ],
  args: {
    name: "inputfile",
    isVariadic: true,
    isOptional: true,
    template: "filepaths",
  },
};
export default completionSpec;
