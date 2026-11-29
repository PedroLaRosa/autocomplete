// speedtest-go v1.8.3 (GitHub release showwin/speedtest-go "Latest", 2026-11-29).
// Source: kingpin flag definitions in speedtest.go at tag v1.8.3, city labels
// from speedtest/location.go, help text from README.md. Homebrew's
// `speedtest-go` formula installs it as `speedtest`; the Ookla `speedtest`
// CLI (different flags) is not covered.

// ponytail: static list (26 labels in v1.8.3); `--city-list` is offline but
// prints a table, not worth a generator.
const cities: Fig.Suggestion[] = [
  ["bangkok", "TH"],
  ["beijing", "CN"],
  ["berlin", "DE"],
  ["brasilia", "BR"],
  ["capetown", "ZA"],
  ["delhi", "IN"],
  ["hongkong", "HK"],
  ["honolulu", "US"],
  ["kampala", "UG"],
  ["london", "UK"],
  ["maputo", "MZ"],
  ["monterrey", "MX"],
  ["moscow", "RU"],
  ["newyork", "US"],
  ["osaka", "JP"],
  ["ottawa", "CA"],
  ["paris", "FR"],
  ["perth", "AU"],
  ["sanfrancisco", "US"],
  ["seoul", "KR"],
  ["shanghai", "CN"],
  ["sydney", "AU"],
  ["tokyo", "JP"],
  ["urumqi", "CN"],
  ["warsaw", "PL"],
  ["yishun", "SG"],
].map(([name, description]) => ({ name, description }));

const completionSpec: Fig.Spec = {
  name: "speedtest",
  description:
    "Command line interface to test internet speed using speedtest.net",
  options: [
    {
      name: "--help",
      description:
        "Show context-sensitive help (also try --help-long and --help-man)",
    },
    { name: "--help-long", description: "Generate long help", hidden: true },
    { name: "--help-man", description: "Generate a man page", hidden: true },
    {
      name: "--completion-bash",
      description: "Output possible completions for the given args",
      hidden: true,
    },
    {
      name: "--completion-script-bash",
      description: "Generate completion script for bash",
      hidden: true,
    },
    {
      name: "--completion-script-zsh",
      description: "Generate completion script for ZSH",
      hidden: true,
    },
    { name: "--version", description: "Show application version" },
    {
      name: ["-l", "--list"],
      description: "Show available speedtest.net servers",
    },
    {
      name: ["-s", "--server"],
      description: "Select server id to run speedtest (repeatable)",
      isRepeatable: true,
      // ponytail: plain arg; the only server list (`--list`) hits the network
      args: { name: "id" },
    },
    {
      name: "--custom-url",
      description:
        "Specify the url of the server instead of fetching from speedtest.net",
      args: { name: "url" },
    },
    {
      name: "--saving-mode",
      description:
        "Test with few resources, though low accuracy (especially > 30Mbps)",
    },
    { name: "--json", description: "Output results in json format" },
    {
      name: "--jsonl",
      description: "Output results in jsonl format (one json object per line)",
    },
    { name: "--unix", description: "Output results in unix like format" },
    {
      name: "--location",
      description:
        "Change the location with a precise coordinate (format: lat,lon)",
      args: { name: "lat,lon" },
    },
    {
      name: "--city",
      description: "Change the location with a predefined city label",
      args: { name: "city", suggestions: cities },
    },
    { name: "--city-list", description: "List all predefined city labels" },
    {
      name: "--proxy",
      description: "Set a proxy (http[s] or socks) for the speedtest",
      args: { name: "url", description: "E.g. socks://10.20.0.101:7890" },
    },
    {
      name: "--source",
      description: "Bind a source interface for the speedtest",
      args: {
        name: "source",
        description: "IP address, or interface name (Linux only)",
      },
    },
    {
      name: "--dns-bind-source",
      description: "DNS request binding source (experimental)",
    },
    { name: ["-m", "--multi"], description: "Enable multi-server mode" },
    {
      name: ["-t", "--thread"],
      description:
        "Set the maximum number of concurrent connections (upload adapts automatically; default cap 8)",
      args: { name: "n" },
    },
    {
      name: "--search",
      description: "Fuzzy search servers by a keyword",
      args: { name: "keyword" },
    },
    {
      name: "--ua",
      description: "Set the user-agent header for the speedtest",
      args: { name: "user-agent" },
    },
    { name: "--no-download", description: "Disable download test" },
    { name: "--no-upload", description: "Disable upload test" },
    {
      name: "--ping-mode",
      description: "Select a method for Ping (default: http)",
      args: { name: "mode", suggestions: ["http", "tcp", "icmp"] },
    },
    {
      name: ["-p", "--protocol"],
      description: "Select the download/upload protocol (default: http)",
      args: { name: "protocol", suggestions: ["http", "tcp"] },
    },
    {
      name: ["-u", "--unit"],
      description: "Set human-readable and auto-scaled rate units for output",
      args: {
        name: "unit",
        suggestions: [
          "decimal-bits",
          "decimal-bytes",
          "binary-bits",
          "binary-bytes",
        ],
      },
    },
    {
      name: "--filter-cc",
      description: "Filter servers by country code (repeatable)",
      isRepeatable: true,
      args: {
        name: "cc",
        suggestions: [
          { name: "auto", description: "Your own country, from your IP" },
        ],
      },
    },
    {
      name: "--mask-isp",
      description:
        "Mask sensitive info (IP address and coordinates) in ISP output",
    },
    { name: ["-d", "--debug"], description: "Enable debug mode" },
  ],
};
export default completionSpec;
