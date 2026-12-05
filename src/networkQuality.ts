// networkQuality macOS 27.2.1 (built into macOS Golden Gate 27.2.1, the latest stable macOS, released 2026-11-09; man page from the Xcode 27.2 (27B52) macOS SDK, 2026-12-04).
// Source: networkQuality(8) from the keith/xcode-man-pages mirror (commit 03c4382, byte-identical in Xcode 27.3 beta 2), cross-checked with
// zsh-completions' _networkQuality (written for macOS 26, same option set). Man page only: the binary is closed source and was not run on macOS.
// -f takes a comma-separated list, so its values come from a generator that completes after each ","
const protocolSelections: Fig.Suggestion[] = [
  { name: "h1", description: "Enforce HTTP/1.1" },
  { name: "h2", description: "Enforce HTTP/2" },
  { name: "h3", description: "Enforce HTTP/3 (QUIC)" },
  { name: "L4S", description: "Force-enable L4S" },
  { name: "noL4S", description: "Force-disable L4S" },
];

const completionSpec: Fig.Spec = {
  name: "networkQuality",
  description: "Measure the different aspects of network quality",
  options: [
    {
      name: "-h",
      description: "Show help for networkQuality",
    },
    {
      name: "-B",
      description: "Run against specified Bonjour instance",
      args: {
        name: "Bonjour name",
      },
    },
    {
      name: "-b",
      description: "Show Bonjour advertised networkQuality servers",
    },
    {
      name: "-C",
      description: "Use custom configuration URL or path (with scheme file://)",
      args: {
        name: "configuration URL/path",
      },
    },
    {
      name: "-c",
      description:
        "Produce computer-readable output (JSON), to STDOUT unless a filename is given",
      args: {
        name: "filename",
        isOptional: true,
        template: "filepaths",
      },
    },
    {
      name: "-d",
      description: "Do not run a download test (implies -s)",
    },
    {
      name: "-f",
      description:
        "Force usage of a specific protocol selection (comma-separated list)",
      args: {
        name: "option[,option,...]",
        generators: {
          getQueryTerm: ",",
          custom: async () => protocolSelections,
        },
      },
    },
    {
      name: "-I",
      description:
        "Bind test to interface (the default interface if not specified)",
      args: {
        name: "interface",
        generators: {
          script: ["networksetup", "-listallhardwareports"],
          postProcess: (out) => {
            const suggestions: Fig.Suggestion[] = [];
            const re = /^Hardware Port: (.*?)\n.*?Device: (.*?)$/gms;
            for (const match of out.matchAll(re)) {
              suggestions.push({ name: match[2], description: match[1] });
            }
            return suggestions;
          },
        },
      },
    },
    {
      name: "-k",
      description: "Disable verification of the server identity via TLS",
    },
    {
      name: "-M",
      description: "Maximum runtime in seconds",
      args: {
        name: "max run time",
      },
    },
    {
      name: "-p",
      description: "Use iCloud Private Relay",
    },
    {
      name: "-r",
      description:
        "Connect to host or IP, overriding DNS for initial config request",
      args: {
        name: "host",
      },
    },
    {
      name: "-S",
      description:
        "Run a local networkQuality server on the specified port and print its config URL for -C (self-signed, so clients need -k)",
      args: {
        name: "port",
      },
    },
    {
      name: "-s",
      description: "Run tests sequentially instead of parallel upload/download",
    },
    {
      name: "-u",
      description: "Do not run an upload test (implies -s)",
    },
    {
      name: "-v",
      description: "Verbose output",
    },
  ],
};
export default completionSpec;
