// xh v0.26.3 (latest GitHub release of ducaale/xh, 2026-12-04). Source: doc/xh.1.md and src/cli.rs at the v0.26.3 tag (binary not run).
// Not listed: the hidden `--no-OPTION` that resets each option, and the `--unstable-m-sig-*` flags, which only exist
// in builds with the non-default http-message-signatures feature. `xhs` (https by default) is a separate binary.

const printParts: Fig.Suggestion[] = [
  { name: "H", description: "Request headers" },
  { name: "B", description: "Request body" },
  { name: "h", description: "Response headers" },
  { name: "b", description: "Response body" },
  { name: "m", description: "Response metadata" },
];

const completionSpec: Fig.Spec = {
  name: "xh",
  description: "Friendly and fast tool for sending HTTP requests",
  args: [
    {
      name: "METHOD",
      isOptional: true,
      suggestions: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
      description:
        "The HTTP method to use. Defaults to GET, or to POST if the request contains a body",
    },
    {
      name: "URL",
      description:
        "The URL to request. Scheme defaults to http:// (https:// as xhs). A leading colon is shorthand for localhost: ':8000' or ':/path'",
    },
    {
      name: "REQUEST_ITEM",
      isOptional: true,
      isVariadic: true,
      description:
        "Key-value pairs: key==value (query string), key=value (body field), key:=json (literal JSON field), key@file (file upload), @file (request body), header:value, header: (unset), header; (empty value)",
    },
  ],
  options: [
    {
      name: ["--json", "-j"],
      description:
        "(default) Serialize data items from the command line as a JSON object",
    },
    {
      name: ["--form", "-f"],
      description: "Serialize data items from the command line as form fields",
    },
    {
      name: "--multipart",
      exclusiveOn: ["--raw", "--compress", "-x"],
      description:
        "Like --form, but force a multipart/form-data request even without files",
    },
    {
      name: "--raw",
      args: { name: "RAW" },
      description: "Pass raw request data without extra processing",
    },
    {
      name: "--pretty",
      args: {
        name: "STYLE",
        suggestions: [
          {
            name: "all",
            description: "(default) Enable both coloring and formatting",
          },
          {
            name: "colors",
            description: "Apply syntax highlighting to output",
          },
          { name: "format", description: "Pretty-print json and sort headers" },
          { name: "none", description: "Disable both coloring and formatting" },
        ],
      },
      description: "Controls output processing",
    },
    {
      name: "--format-options",
      isRepeatable: true,
      args: {
        name: "FORMAT_OPTIONS",
        suggestions: [
          "json.indent:",
          "json.format:true",
          "json.format:false",
          "xml.indent:",
          "xml.format:true",
          "xml.format:false",
          "headers.sort:true",
          "headers.sort:false",
        ],
      },
      description:
        "Set output formatting options, comma-separated (e.g. json.indent:2,headers.sort:false)",
    },
    {
      name: ["--style", "-s"],
      args: {
        name: "THEME",
        suggestions: ["auto", "solarized", "monokai", "fruity"],
      },
      description: "Output coloring style",
    },
    {
      name: "--response-charset",
      args: { name: "ENCODING" },
      description:
        "Override the response encoding for terminal display purposes (e.g. latin1)",
    },
    {
      name: "--response-mime",
      args: { name: "MIME_TYPE" },
      description:
        "Override the response mime type for coloring and formatting for the terminal",
    },
    {
      name: ["--print", "-p"],
      args: { name: "FORMAT", suggestions: printParts },
      description: "String specifying what the output should contain (e.g. Hb)",
    },
    {
      name: ["--headers", "-h"],
      description: "Print only the response headers. Shortcut for --print=h",
    },
    {
      name: ["--body", "-b"],
      description: "Print only the response body. Shortcut for --print=b",
    },
    {
      name: ["--meta", "-m"],
      description: "Print only the response metadata. Shortcut for --print=m",
    },
    {
      name: ["--verbose", "-v"],
      isRepeatable: 2,
      description:
        "Print the whole request as well as the response (--print=HhBb --all). Twice also prints response metadata",
    },
    {
      name: "--debug",
      description: "Print full error stack traces and debug log messages",
    },
    {
      name: "--all",
      description:
        "Show any intermediary requests/responses while following redirects with --follow",
    },
    {
      name: ["--history-print", "-P"],
      args: { name: "FORMAT", suggestions: printParts },
      description:
        "The same as --print but applies only to intermediary requests/responses",
    },
    {
      name: ["--quiet", "-q"],
      isRepeatable: 2,
      description:
        "Do not print to stdout or stderr. Twice also suppresses warnings",
    },
    {
      name: ["--stream", "-S"],
      description: "Always stream the response body",
    },
    {
      name: ["--compress", "-x"],
      isRepeatable: 2,
      description:
        "Compress the request body with Deflate. Repeat to force compression even if the ratio is negative",
    },
    {
      name: ["--output", "-o"],
      args: { name: "FILE", template: "filepaths" },
      description: "Save output to FILE instead of stdout",
    },
    {
      name: ["--download", "-d"],
      description: "Download the body to a file instead of printing it",
    },
    {
      name: ["--continue", "-c"],
      dependsOn: ["--download", "--output"],
      description:
        "Resume an interrupted download. Requires --download and --output",
    },
    {
      name: "--session",
      exclusiveOn: ["--session-read-only"],
      args: { name: "FILE", template: "filepaths" },
      description: "Create, or reuse and update a session",
    },
    {
      name: "--session-read-only",
      exclusiveOn: ["--session"],
      args: { name: "FILE", template: "filepaths" },
      description:
        "Create or read a session without updating it from the request/response exchange",
    },
    {
      name: ["--auth-type", "-A"],
      args: {
        name: "AUTH_TYPE",
        suggestions: ["basic", "bearer", "digest"],
      },
      description: "Specify the auth mechanism",
    },
    {
      name: ["--auth", "-a"],
      args: { name: "USER[:PASS] | TOKEN" },
      description:
        "Authenticate as USER with PASS (-A basic|digest) or with TOKEN (-A bearer)",
    },
    {
      name: "--bearer",
      hidden: true,
      args: { name: "TOKEN" },
      description: "Authenticate with a bearer token",
    },
    {
      name: "--ignore-netrc",
      description: "Do not use credentials from .netrc",
    },
    {
      name: "--offline",
      description: "Construct HTTP requests without sending them anywhere",
    },
    {
      name: "--check-status",
      description:
        "(default) Exit with an error status code if the server replies with an error",
    },
    { name: ["--follow", "-F"], description: "Do follow redirects" },
    {
      name: "--max-redirects",
      args: { name: "NUM" },
      description:
        "Number of redirects to follow. Only respected if --follow is used",
    },
    {
      name: "--timeout",
      args: { name: "SEC" },
      description: "Connection timeout of the request (default 0, no limit)",
    },
    {
      name: "--proxy",
      isRepeatable: true,
      args: {
        name: "PROTOCOL:URL",
        suggestions: ["all:", "http:", "https:"],
      },
      description:
        "Use a proxy for a protocol, e.g. https:http://proxy.host:8080. Repeat for multiple protocols",
    },
    {
      name: "--verify",
      args: {
        name: "VERIFY",
        suggestions: ["yes", "no", "true", "false"],
        template: "filepaths",
      },
      description:
        "If no, skip SSL verification. If a file path, use it as a CA bundle",
    },
    {
      name: "--cert",
      args: { name: "FILE", template: "filepaths" },
      description: "Use a client side certificate for SSL",
    },
    {
      name: "--cert-key",
      args: { name: "FILE", template: "filepaths" },
      description: "A private key file to use with --cert",
    },
    {
      name: "--ssl",
      args: {
        name: "VERSION",
        suggestions: ["auto", "tls1", "tls1.1", "tls1.2", "tls1.3"],
      },
      description: "Force a particular TLS version",
    },
    {
      name: "--native-tls",
      description:
        "Use the system TLS library instead of rustls (if enabled at compile time)",
    },
    {
      name: "--default-scheme",
      hidden: true,
      args: { name: "SCHEME" },
      description: "The default scheme to use if not specified in the URL",
    },
    {
      name: "--https",
      description: "Make HTTPS requests if not specified in the URL",
    },
    {
      name: "--http-version",
      args: {
        name: "VERSION",
        suggestions: [
          "1.0",
          "1.1",
          "2",
          "2-prior-knowledge",
          "3-prior-knowledge",
        ],
      },
      description: "HTTP version to use",
    },
    {
      name: "--resolve",
      isRepeatable: true,
      args: { name: "HOST:ADDRESS" },
      description:
        "Override DNS resolution for specific domain to a custom IP (e.g. example.com:127.0.0.1)",
    },
    {
      name: "--interface",
      args: { name: "NAME" },
      description: "Bind to a network interface or local IP address",
    },
    {
      name: ["--ipv4", "-4"],
      description: "Resolve hostname to ipv4 addresses only",
    },
    {
      name: ["--ipv6", "-6"],
      description: "Resolve hostname to ipv6 addresses only",
    },
    {
      name: "--unix-socket",
      args: { name: "FILE", template: "filepaths" },
      description: "Connect using a Unix domain socket",
    },
    {
      name: ["--ignore-stdin", "-I"],
      description: "Do not attempt to read stdin",
    },
    { name: "--curl", description: "Print a translation to a curl command" },
    {
      name: "--curl-long",
      description: "Use the long versions of curl's flags",
    },
    {
      name: "--generate",
      args: {
        name: "KIND",
        suggestions: [
          {
            name: "complete-bash",
            description: "Generate completions for bash",
          },
          {
            name: "complete-elvish",
            description: "Generate completions for elvish",
          },
          {
            name: "complete-fish",
            description: "Generate completions for fish",
          },
          {
            name: "complete-nushell",
            description: "Generate completions for nushell",
          },
          {
            name: "complete-powershell",
            description: "Generate completions for powershell",
          },
          { name: "complete-zsh", description: "Generate completions for zsh" },
          { name: "man", description: "Generate manual page in roff format" },
          {
            name: "man-markdown",
            description: "Generate manual page in markdown format",
          },
        ],
      },
      description: "Generate shell completions or man pages",
    },
    { name: "--help", description: "Print help" },
    { name: ["--version", "-V"], description: "Print version" },
  ],
};

export default completionSpec;
