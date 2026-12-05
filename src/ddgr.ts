// ddgr v2.2 (GitHub release v2.2 = Homebrew stable, 2026-12-04). Source: read statically (not executed)
// the argparse definitions in the `ddgr` script and the ddgr.1 man page at tag v2.2.
const completionSpec: Fig.Spec = {
  name: "ddgr",
  description: "DuckDuckGo from the terminal",
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help text and exit",
    },
    {
      name: ["-n", "--num"],
      description:
        "Show N (0<=N<=25) results per page; N=0 shows the actual number of results fetched per page",
      args: {
        name: "N",
        default: "10",
      },
    },
    {
      name: ["-r", "--reg"],
      description:
        "Region-specific search, e.g. 'us-en' for US; see https://duckduckgo.com/params",
      args: {
        name: "REG",
        default: "us-en",
      },
    },
    {
      name: "--colorize",
      description:
        "Whether to colorize output; 'auto' enables color when stdout is a tty device, without an argument it is 'always'",
      args: {
        name: "mode",
        default: "auto",
        isOptional: true,
        suggestions: ["auto", "always", "never"],
      },
    },
    {
      name: ["-C", "--nocolor"],
      description: "Equivalent to --colorize=never",
    },
    {
      name: "--colors",
      description:
        "Set output colors as a six-letter string (see the man page for details; default from $DDGR_COLORS or oCdgxy)",
      args: {
        name: "COLORS",
        default: "oCdgxy",
      },
    },
    {
      name: ["-j", "--ducky"],
      description: "Open the first result in a web browser; implies --np",
    },
    {
      name: ["-t", "--time"],
      description: "Time limit search",
      args: {
        name: "SPAN",
        suggestions: [
          { name: "d", description: "Past day" },
          { name: "w", description: "Past week" },
          { name: "m", description: "Past month" },
          { name: "y", description: "Past year" },
        ],
      },
    },
    {
      name: ["-w", "--site"],
      description: "Search a site using DuckDuckGo",
      isRepeatable: true,
      args: {
        name: "SITE",
      },
    },
    {
      name: ["-x", "--expand"],
      description: "Show complete URL in search results",
    },
    {
      name: ["-p", "--proxy"],
      description: "Tunnel traffic through an HTTPS proxy",
      args: {
        name: "URI",
        description: "In the form of [http[s]://][user:pwd@]host[:port]",
      },
    },
    {
      name: "--unsafe",
      description: "Disable safe search",
    },
    {
      name: "--noua",
      description: "Disable user agent; results are fetched faster",
    },
    {
      name: "--json",
      description: "Output in JSON format; implies --np",
    },
    {
      name: ["--gb", "--gui-browser"],
      description: "Open a bang directly in a GUI browser",
    },
    {
      name: ["--np", "--noprompt"],
      description: "Perform search and exit, do not prompt",
    },
    {
      name: ["--rev", "--reverse"],
      description: "List entries in reversed order",
    },
    {
      name: "--url-handler",
      description: "Custom script or cli utility to open results",
      args: {
        name: "UTIL",
      },
    },
    {
      name: "--show-browser-logs",
      description: "Do not suppress browser output (stdout and stderr)",
    },
    {
      name: ["-v", "--version"],
      description: "Show version number and exit",
    },
    {
      name: ["-d", "--debug"],
      description: "Enable debugging",
    },
    {
      name: "--complete",
      description: "Print query completions for a prefix",
      hidden: true,
      args: {
        name: "prefix",
      },
    },
  ],
  args: {
    name: "KEYWORD",
    description: "Search keywords; a leading !bang searches that site",
    isVariadic: true,
    isOptional: true,
  },
};

export default completionSpec;
