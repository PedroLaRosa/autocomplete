// Bun v1.4.5 (npm "latest", 2026-12-04). Source: `--help` of every command of
// the @oven/bun-linux-x64@1.4.5 binary (`bun fmt --help --all` for fmt), the
// flag tables of src/runtime/cli/Arguments.rs and
// src/install/PackageManager/CommandLineArguments.rs at tag bun-v1.4.5 (which
// command takes which flags, hidden aliases), and docs/pm/cli/pm.mdx for the
// `bun pm` subcommands. Left out: flags Bun hides from --help (Node.js trace
// flags, --provenance), the no-op and unsupported Prettier/oxfmt compatibility
// flags of `bun fmt`, the tsc compiler options `bun check` passes through, the
// undocumented `bun whoami` alias, and internal commands (getcompletes, and
// lint, which release builds disable).
import {
  keyValueList,
  filepaths,
  valueList,
} from "@tabsmith/autocomplete-generators";
import {
  npmScriptsGenerator,
  npmSearchGenerator,
  dependenciesGenerator,
} from "./npm";
import { npxSuggestions } from "./npx";
import { createCLIsGenerator } from "./yarn";

const icon =
  "data:image/svg+xml;base64,PHN2ZyBpZD0iQnVuIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MCA3MCI+PHRpdGxlPkJ1biBMb2dvPC90aXRsZT48cGF0aCBpZD0iU2hhZG93IiBkPSJNNzEuMDksMjAuNzRjLS4xNi0uMTctLjMzLS4zNC0uNS0uNXMtLjMzLS4zNC0uNS0uNS0uMzMtLjM0LS41LS41LS4zMy0uMzQtLjUtLjUtLjMzLS4zNC0uNS0uNS0uMzMtLjM0LS41LS41LS4zMy0uMzQtLjUtLjVBMjYuNDYsMjYuNDYsMCwwLDEsNzUuNSwzNS43YzAsMTYuNTctMTYuODIsMzAuMDUtMzcuNSwzMC4wNS0xMS41OCwwLTIxLjk0LTQuMjMtMjguODMtMTAuODZsLjUuNS41LjUuNS41LjUuNS41LjUuNS41LjUuNUMxOS41NSw2NS4zLDMwLjE0LDY5Ljc1LDQyLDY5Ljc1YzIwLjY4LDAsMzcuNS0xMy40OCwzNy41LTMwQzc5LjUsMzIuNjksNzYuNDYsMjYsNzEuMDksMjAuNzRaIi8+PGcgaWQ9IkJvZHkiPjxwYXRoIGlkPSJCYWNrZ3JvdW5kIiBkPSJNNzMsMzUuN2MwLDE1LjIxLTE1LjY3LDI3LjU0LTM1LDI3LjU0UzMsNTAuOTEsMywzNS43QzMsMjYuMjcsOSwxNy45NCwxOC4yMiwxM1MzMy4xOCwzLDM4LDNzOC45NCw0LjEzLDE5Ljc4LDEwQzY3LDE3Ljk0LDczLDI2LjI3LDczLDM1LjdaIiBzdHlsZT0iZmlsbDojZmJmMGRmIi8+PHBhdGggaWQ9IkJvdHRvbV9TaGFkb3ciIGRhdGEtbmFtZT0iQm90dG9tIFNoYWRvdyIgZD0iTTczLDM1LjdhMjEuNjcsMjEuNjcsMCwwLDAtLjgtNS43OGMtMi43MywzMy4zLTQzLjM1LDM0LjktNTkuMzIsMjQuOTRBNDAsNDAsMCwwLDAsMzgsNjMuMjRDNTcuMyw2My4yNCw3Myw1MC44OSw3MywzNS43WiIgc3R5bGU9ImZpbGw6I2Y2ZGVjZSIvPjxwYXRoIGlkPSJMaWdodF9TaGluZSIgZGF0YS1uYW1lPSJMaWdodCBTaGluZSIgZD0iTTI0LjUzLDExLjE3QzI5LDguNDksMzQuOTQsMy40Niw0MC43OCwzLjQ1QTkuMjksOS4yOSwwLDAsMCwzOCwzYy0yLjQyLDAtNSwxLjI1LTguMjUsMy4xMy0xLjEzLjY2LTIuMywxLjM5LTMuNTQsMi4xNS0yLjMzLDEuNDQtNSwzLjA3LTgsNC43QzguNjksMTguMTMsMywyNi42MiwzLDM1LjdjMCwuNCwwLC44LDAsMS4xOUM5LjA2LDE1LjQ4LDIwLjA3LDEzLjg1LDI0LjUzLDExLjE3WiIgc3R5bGU9ImZpbGw6I2ZmZmVmYyIvPjxwYXRoIGlkPSJUb3AiIGQ9Ik0zNS4xMiw1LjUzQTE2LjQxLDE2LjQxLDAsMCwxLDI5LjQ5LDE4Yy0uMjguMjUtLjA2LjczLjMuNTksMy4zNy0xLjMxLDcuOTItNS4yMyw2LTEzLjE0QzM1LjcxLDUsMzUuMTIsNS4xMiwzNS4xMiw1LjUzWm0yLjI3LDBBMTYuMjQsMTYuMjQsMCwwLDEsMzksMTljLS4xMi4zNS4zMS42NS41NS4zNkM0MS43NCwxNi41Niw0My42NSwxMSwzNy45Myw1LDM3LjY0LDQuNzQsMzcuMTksNS4xNCwzNy4zOSw1LjQ5Wm0yLjc2LS4xN0ExNi40MiwxNi40MiwwLDAsMSw0NywxNy4xMmEuMzMuMzMsMCwwLDAsLjY1LjExYy45Mi0zLjQ5LjQtOS40NC03LjE3LTEyLjUzQzQwLjA4LDQuNTQsMzkuODIsNS4wOCw0MC4xNSw1LjMyWk0yMS42OSwxNS43NmExNi45NCwxNi45NCwwLDAsMCwxMC40Ny05Yy4xOC0uMzYuNzUtLjIyLjY2LjE4LTEuNzMsOC03LjUyLDkuNjctMTEuMTIsOS40NUMyMS4zMiwxNi40LDIxLjMzLDE1Ljg3LDIxLjY5LDE1Ljc2WiIgc3R5bGU9ImZpbGw6I2NjYmVhNztmaWxsLXJ1bGU6ZXZlbm9kZCIvPjxwYXRoIGlkPSJPdXRsaW5lIiBkPSJNMzgsNjUuNzVDMTcuMzIsNjUuNzUuNSw1Mi4yNy41LDM1LjdjMC0xMCw2LjE4LTE5LjMzLDE2LjUzLTI0LjkyLDMtMS42LDUuNTctMy4yMSw3Ljg2LTQuNjIsMS4yNi0uNzgsMi40NS0xLjUxLDMuNi0yLjE5QzMyLDEuODksMzUsLjUsMzgsLjVzNS42MiwxLjIsOC45LDMuMTRjMSwuNTcsMiwxLjE5LDMuMDcsMS44NywyLjQ5LDEuNTQsNS4zLDMuMjgsOSw1LjI3QzY5LjMyLDE2LjM3LDc1LjUsMjUuNjksNzUuNSwzNS43LDc1LjUsNTIuMjcsNTguNjgsNjUuNzUsMzgsNjUuNzVaTTM4LDNjLTIuNDIsMC01LDEuMjUtOC4yNSwzLjEzLTEuMTMuNjYtMi4zLDEuMzktMy41NCwyLjE1LTIuMzMsMS40NC01LDMuMDctOCw0LjdDOC42OSwxOC4xMywzLDI2LjYyLDMsMzUuNywzLDUwLjg5LDE4LjcsNjMuMjUsMzgsNjMuMjVTNzMsNTAuODksNzMsMzUuN0M3MywyNi42Miw2Ny4zMSwxOC4xMyw1Ny43OCwxMyw1NCwxMSw1MS4wNSw5LjEyLDQ4LjY2LDcuNjRjLTEuMDktLjY3LTIuMDktMS4yOS0zLTEuODRDNDIuNjMsNCw0MC40MiwzLDM4LDNaIi8+PC9nPjxnIGlkPSJNb3V0aCI+PGcgaWQ9IkJhY2tncm91bmQtMiIgZGF0YS1uYW1lPSJCYWNrZ3JvdW5kIj48cGF0aCBkPSJNNDUuMDUsNDNhOC45Myw4LjkzLDAsMCwxLTIuOTIsNC43MSw2LjgxLDYuODEsMCwwLDEtNCwxLjg4QTYuODQsNi44NCwwLDAsMSwzNCw0Ny43MSw4LjkzLDguOTMsMCwwLDEsMzEuMTIsNDNhLjcyLjcyLDAsMCwxLC44LS44MUg0NC4yNkEuNzIuNzIsMCwwLDEsNDUuMDUsNDNaIiBzdHlsZT0iZmlsbDojYjcxNDIyIi8+PC9nPjxnIGlkPSJUb25ndWUiPjxwYXRoIGlkPSJCYWNrZ3JvdW5kLTMiIGRhdGEtbmFtZT0iQmFja2dyb3VuZCIgZD0iTTM0LDQ3Ljc5YTYuOTEsNi45MSwwLDAsMCw0LjEyLDEuOSw2LjkxLDYuOTEsMCwwLDAsNC4xMS0xLjksMTAuNjMsMTAuNjMsMCwwLDAsMS0xLjA3LDYuODMsNi44MywwLDAsMC00LjktMi4zMSw2LjE1LDYuMTUsMCwwLDAtNSwyLjc4QzMzLjU2LDQ3LjQsMzMuNzYsNDcuNiwzNCw0Ny43OVoiIHN0eWxlPSJmaWxsOiNmZjYxNjQiLz48cGF0aCBpZD0iT3V0bGluZS0yIiBkYXRhLW5hbWU9Ik91dGxpbmUiIGQ9Ik0zNC4xNiw0N2E1LjM2LDUuMzYsMCwwLDEsNC4xOS0yLjA4LDYsNiwwLDAsMSw0LDEuNjljLjIzLS4yNS40NS0uNTEuNjYtLjc3YTcsNywwLDAsMC00LjcxLTEuOTMsNi4zNiw2LjM2LDAsMCwwLTQuODksMi4zNkE5LjUzLDkuNTMsMCwwLDAsMzQuMTYsNDdaIi8+PC9nPjxwYXRoIGlkPSJPdXRsaW5lLTMiIGRhdGEtbmFtZT0iT3V0bGluZSIgZD0iTTM4LjA5LDUwLjE5YTcuNDIsNy40MiwwLDAsMS00LjQ1LTIsOS41Miw5LjUyLDAsMCwxLTMuMTEtNS4wNSwxLjIsMS4yLDAsMCwxLC4yNi0xLDEuNDEsMS40MSwwLDAsMSwxLjEzLS41MUg0NC4yNmExLjQ0LDEuNDQsMCwwLDEsMS4xMy41MSwxLjE5LDEuMTksMCwwLDEsLjI1LDFoMGE5LjUyLDkuNTIsMCwwLDEtMy4xMSw1LjA1QTcuNDIsNy40MiwwLDAsMSwzOC4wOSw1MC4xOVptLTYuMTctNy40Yy0uMTYsMC0uMi4wNy0uMjEuMDlhOC4yOSw4LjI5LDAsMCwwLDIuNzMsNC4zN0E2LjIzLDYuMjMsMCwwLDAsMzguMDksNDlhNi4yOCw2LjI4LDAsMCwwLDMuNjUtMS43Myw4LjMsOC4zLDAsMCwwLDIuNzItNC4zNy4yMS4yMSwwLDAsMC0uMi0uMDlaIi8+PC9nPjxnIGlkPSJGYWNlIj48ZWxsaXBzZSBpZD0iUmlnaHRfQmx1c2giIGRhdGEtbmFtZT0iUmlnaHQgQmx1c2giIGN4PSI1My4yMiIgY3k9IjQwLjE4IiByeD0iNS44NSIgcnk9IjMuNDQiIHN0eWxlPSJmaWxsOiNmZWJiZDAiLz48ZWxsaXBzZSBpZD0iTGVmdF9CbHVjaCIgZGF0YS1uYW1lPSJMZWZ0IEJsdWNoIiBjeD0iMjIuOTUiIGN5PSI0MC4xOCIgcng9IjUuODUiIHJ5PSIzLjQ0IiBzdHlsZT0iZmlsbDojZmViYmQwIi8+PHBhdGggaWQ9IkV5ZXMiIGQ9Ik0yNS43LDM4LjhhNS41MSw1LjUxLDAsMSwwLTUuNS01LjUxQTUuNTEsNS41MSwwLDAsMCwyNS43LDM4LjhabTI0Ljc3LDBBNS41MSw1LjUxLDAsMSwwLDQ1LDMzLjI5LDUuNSw1LjUsMCwwLDAsNTAuNDcsMzguOFoiIHN0eWxlPSJmaWxsLXJ1bGU6ZXZlbm9kZCIvPjxwYXRoIGlkPSJJcmlzIiBkPSJNMjQsMzMuNjRhMi4wNywyLjA3LDAsMSwwLTIuMDYtMi4wN0EyLjA3LDIuMDcsMCwwLDAsMjQsMzMuNjRabTI0Ljc3LDBhMi4wNywyLjA3LDAsMSwwLTIuMDYtMi4wN0EyLjA3LDIuMDcsMCwwLDAsNDguNzUsMzMuNjRaIiBzdHlsZT0iZmlsbDojZmZmO2ZpbGwtcnVsZTpldmVub2RkIi8+PC9nPjwvc3ZnPg==";

/** Suggest common ports for the various --inspect options */
const inspectArgs: Fig.SingleOrArray<Fig.Arg> = {
  name: "[host:]port",
  isOptional: true,
  suggestions: [
    {
      name: "3000",
      icon: "fig://icon?type=box",
      description: "Serve on port 3000",
    },
    {
      name: "8080",
      icon: "fig://icon?type=box",
      description: "Serve on port 8080",
    },
  ],
  description: "Activate inspector on particular port and/or hostname",
};

const loaders = [
  "js",
  "jsx",
  "ts",
  "tsx",
  "json",
  "toml",
  "text",
  "file",
  "wasm",
  "napi",
];

// The flag tables of src/runtime/cli/Arguments.rs. Each command takes its own
// combination of them:
//   bun <file|script>  version + run-only + auto-or-run + runtime + transpiler + base
//   bun run            run-only + auto-or-run + runtime + transpiler + base
//   bun test           test-only + runtime + transpiler + base
//   bun build          build-only + transpiler + base
// Flags Bun hides from --help (Node.js trace/diagnostic flags,
// --disallow-code-generation-from-strings) are left out.

/** RUNTIME_PARAMS_ */
const runtimeParams: Fig.Option[] = [
  {
    name: "--watch",
    description: "Automatically restart the process on file change",
    priority: 50,
  },
  {
    name: "--watch-kill-signal",
    description:
      'Signal whose handlers run when --watch restarts the process (default: "SIGTERM")',
    args: {
      name: "signal",
      suggestions: [
        "SIGTERM",
        "SIGINT",
        "SIGHUP",
        "SIGQUIT",
        "SIGKILL",
        "SIGUSR1",
        "SIGUSR2",
      ],
    },
  },
  {
    name: "--hot",
    description:
      "Enable auto reload in the Bun runtime, test runner, or bundler",
    priority: 50,
  },
  {
    name: "--no-clear-screen",
    description:
      "Disable clearing the terminal screen on reload when --hot or --watch is enabled",
  },
  {
    name: "--check",
    description:
      "Type check before running. Nothing runs if there are type errors. Alone: bun check",
  },
  {
    name: "--smol",
    description: "Use less memory, but run garbage collection more often",
  },
  {
    name: "--interactive",
    description: "Start a Node.js-compatible REPL, like node --interactive",
  },
  {
    name: ["-r", "--preload"],
    description: "Import a module before other modules are loaded",
    isRepeatable: true,
    args: { name: "module", template: "filepaths" },
  },
  {
    name: "--require",
    description: "Alias of --preload, for Node.js compatibility",
    isRepeatable: true,
    args: { name: "module", template: "filepaths" },
  },
  {
    name: "--import",
    description: "Alias of --preload, for Node.js compatibility",
    isRepeatable: true,
    args: { name: "module", template: "filepaths" },
  },
  {
    name: "--inspect",
    description: "Activate Bun's debugger",
    requiresSeparator: true,
    args: inspectArgs,
  },
  {
    name: "--inspect-wait",
    description:
      "Activate Bun's debugger, wait for a connection before executing",
    requiresSeparator: true,
    args: inspectArgs,
  },
  {
    name: "--inspect-brk",
    description:
      "Activate Bun's debugger, set breakpoint on first line of code and wait",
    requiresSeparator: true,
    args: inspectArgs,
  },
  {
    name: "--cpu-prof",
    description: "Start CPU profiler and write profile to disk on exit",
  },
  {
    name: "--cpu-prof-name",
    description: "Specify the name of the CPU profile file",
    args: { name: "filename" },
  },
  {
    name: "--cpu-prof-dir",
    description: "Specify the directory where the CPU profile will be saved",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--cpu-prof-md",
    description:
      "Output CPU profile in markdown format (grep-friendly, designed for LLM analysis)",
  },
  {
    name: "--cpu-prof-interval",
    description:
      "Specify the sampling interval in microseconds for CPU profiling (default: 1000)",
    args: { name: "microseconds" },
  },
  {
    name: "--heap-prof",
    description: "Write a heap profile to disk on exit (.heapprofile)",
  },
  {
    name: "--heap-prof-name",
    description: "Specify the name of the heap profile file",
    args: { name: "filename" },
  },
  {
    name: "--heap-prof-dir",
    description: "Specify the directory where the heap profile will be saved",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--heap-prof-md",
    description: "Generate markdown heap profile on exit (for CLI analysis)",
  },
  {
    name: "--heap-prof-interval",
    description:
      "Specify the average sampling interval in bytes for heap profiling (default: 524288)",
    args: { name: "bytes" },
  },
  {
    name: "--if-present",
    description: "Exit without an error if the entrypoint does not exist",
  },
  {
    name: "--no-install",
    description: "Disable auto install in the Bun runtime",
  },
  {
    name: "--install",
    description:
      'Configure auto-install behavior. One of "auto" (default, auto-installs when no node_modules), "fallback" (missing packages only), "force" (always)',
    args: {
      name: "mode",
      suggestions: ["auto", "fallback", "force", "disable"],
    },
  },
  {
    name: "-i",
    description:
      "Auto-install dependencies during execution. Equivalent to --install=fallback",
  },
  {
    name: ["-e", "--eval"],
    description: "Evaluate argument as a script",
    args: { name: "script" },
  },
  {
    name: ["-p", "--print"],
    description: "Evaluate argument as a script and print the result",
    args: { name: "script" },
  },
  {
    name: "--prefer-offline",
    description:
      "Skip staleness checks for packages in the Bun runtime and resolve from disk",
  },
  {
    name: "--prefer-latest",
    description:
      "Use the latest matching versions of packages in the Bun runtime, always checking npm",
  },
  {
    name: "--port",
    description: "Set the default port for Bun.serve",
    args: { name: "port" },
  },
  {
    name: "--origin",
    description: "Rewrite import URLs to start with --origin",
    deprecated: true,
    args: { name: "url" },
  },
  {
    name: "--conditions",
    description: "Pass custom conditions to resolve",
    isRepeatable: true,
    args: { name: "condition" },
  },
  {
    name: "--fetch-preconnect",
    description: "Preconnect to a URL while code is loading",
    isRepeatable: true,
    args: { name: "url" },
  },
  {
    name: "--experimental-http2-fetch",
    description:
      "Offer h2 in fetch() TLS ALPN. Same as BUN_FEATURE_FLAG_EXPERIMENTAL_HTTP2_CLIENT=1",
  },
  {
    name: "--experimental-http3-fetch",
    description:
      "Honor Alt-Svc: h3 in fetch() and upgrade to HTTP/3. Same as BUN_FEATURE_FLAG_EXPERIMENTAL_HTTP3_CLIENT=1",
  },
  {
    name: "--max-http-header-size",
    description:
      "Set the maximum size of HTTP headers in bytes. Default is 16KiB",
    args: { name: "bytes" },
  },
  {
    name: "--insecure-http-parser",
    description:
      "Use an insecure HTTP parser that accepts invalid HTTP headers",
  },
  {
    name: "--dns-result-order",
    description:
      "Set the default order of DNS lookup results. Valid orders: verbatim (default), ipv4first, ipv6first",
    args: {
      name: "order",
      suggestions: ["verbatim", "ipv4first", "ipv6first"],
    },
  },
  {
    name: "--experimental-stream-iter",
    description:
      "Enable the experimental stream/iter API (node:stream/iter, node:zlib/iter)",
  },
  {
    name: "--expose-gc",
    description: "Expose gc() on the global object. Has no effect on Bun.gc()",
  },
  {
    name: "--no-deprecation",
    description: "Suppress all reporting of the custom deprecation",
  },
  {
    name: "--throw-deprecation",
    description:
      "Determine whether or not deprecation warnings result in errors",
  },
  {
    name: "--no-warnings",
    description: "Silence all process warnings",
  },
  {
    name: "--trace-warnings",
    description: "Show stack traces on process warnings",
  },
  {
    name: "--trace-deprecation",
    description: "Show stack traces on deprecations",
  },
  {
    name: "--pending-deprecation",
    description: "Emit pending deprecation warnings",
  },
  {
    name: "--redirect-warnings",
    description:
      "Write process warnings to the given file instead of printing to stderr",
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "--disable-warning",
    description: "Silence specific process warnings by code or type",
    isRepeatable: true,
    args: { name: "code-or-type" },
  },
  {
    name: "--title",
    description: "Set the process title",
    args: { name: "title" },
  },
  {
    name: "--zero-fill-buffers",
    description: "Boolean to force Buffer.allocUnsafe(size) to be zero-filled",
  },
  {
    name: "--use-system-ca",
    description: "Use the system's trusted certificate authorities",
  },
  {
    name: "--use-openssl-ca",
    description: "Use OpenSSL's default CA store",
  },
  {
    name: "--use-bundled-ca",
    description: "Use bundled CA store",
  },
  {
    name: "--tls-min-v1.0",
    description: "Set the default TLS minimum to TLSv1.0",
  },
  {
    name: "--tls-min-v1.1",
    description: "Set the default TLS minimum to TLSv1.1",
  },
  {
    name: "--tls-min-v1.2",
    description: "Set the default TLS minimum to TLSv1.2",
  },
  {
    name: "--tls-min-v1.3",
    description: "Set the default TLS minimum to TLSv1.3",
  },
  {
    name: "--tls-max-v1.2",
    description: "Set the default TLS maximum to TLSv1.2",
  },
  {
    name: "--tls-max-v1.3",
    description: "Set the default TLS maximum to TLSv1.3",
  },
  {
    name: "--redis-preconnect",
    description: "Preconnect to $REDIS_URL at startup",
  },
  {
    name: "--sql-preconnect",
    description: "Preconnect to PostgreSQL at startup",
  },
  {
    name: "--no-addons",
    description:
      'Throw an error if process.dlopen or bun:ffi cc() is called, and disable export condition "node-addons"',
  },
  {
    name: "--no-ffi-cc",
    description:
      "Throw an error if bun:ffi cc() is called (disables the C compiler)",
  },
  {
    name: "--unhandled-rejections",
    description:
      'One of "strict", "throw", "warn", "none", or "warn-with-error-code"',
    args: {
      name: "mode",
      suggestions: ["strict", "throw", "warn", "none", "warn-with-error-code"],
    },
  },
  {
    name: "--console-depth",
    description:
      "Set the default depth for console.log object inspection (default: 2)",
    args: { name: "depth" },
  },
  {
    name: "--user-agent",
    description: "Set the default User-Agent header for HTTP requests",
    args: { name: "user-agent" },
  },
  {
    name: "--cron-title",
    description: "Title for cron execution mode",
    args: { name: "title" },
  },
  {
    name: "--cron-period",
    description: "Cron period for cron execution mode",
    args: { name: "period" },
  },
];

/** TRANSPILER_PARAMS_ */
const transpilerParams: Fig.Option[] = [
  {
    name: "--main-fields",
    description:
      "Main fields to lookup in package.json. Defaults to --target dependent",
    isRepeatable: true,
    args: { name: "fields" },
  },
  {
    name: "--preserve-symlinks",
    description: "Preserve symlinks when resolving files",
  },
  {
    name: "--preserve-symlinks-main",
    description: "Preserve symlinks when resolving the main entry point",
  },
  {
    name: "--extension-order",
    description: "Defaults to: .tsx,.ts,.jsx,.js,.json",
    isRepeatable: true,
    args: {
      name: "order",
      generators: valueList({
        values: [".tsx", ".ts", ".jsx", ".js", ".json", ".mjs", ".cjs"],
      }),
    },
  },
  {
    name: "--tsconfig-override",
    description: "Specify custom tsconfig.json. Default $cwd/tsconfig.json",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: ["-d", "--define"],
    description:
      'Substitute K:V while parsing, e.g. --define process.env.NODE_ENV:"development". Values are parsed as JSON',
    isRepeatable: true,
    args: { name: "K:V" },
  },
  {
    name: "--drop",
    description:
      "Remove function calls, e.g. --drop=console removes all console.* calls",
    isRepeatable: true,
    args: { name: "name", suggestions: ["console", "debugger"] },
  },
  {
    name: "--feature",
    description:
      "Enable a feature flag for dead-code elimination, e.g. --feature=SUPER_SECRET",
    isRepeatable: true,
    args: { name: "flag" },
  },
  {
    name: ["-l", "--loader"],
    description:
      "Parse files with .ext:loader, e.g. --loader .js:jsx. Valid loaders: js, jsx, ts, tsx, json, toml, text, file, wasm, napi",
    isRepeatable: true,
    args: {
      name: ".ext:loader",
      generators: keyValueList({
        keys: loaders.map((loader) => "." + loader),
        values: loaders,
        separator: ":",
      }),
    },
  },
  {
    name: "--no-macros",
    description:
      "Disable macros from being executed in the bundler, transpiler and runtime",
  },
  {
    name: "--jsx-factory",
    description:
      "Changes the function called when compiling JSX elements using the classic JSX runtime",
    args: {
      name: "name",
      suggestions: ["React.createElement", "h", "preact.h"],
    },
  },
  {
    name: "--jsx-fragment",
    description: "Changes the function called when compiling JSX fragments",
    args: { name: "name", suggestions: ["React.Fragment", "Fragment"] },
  },
  {
    name: "--jsx-import-source",
    description:
      'Declares the module specifier to be used for importing the jsx and jsxs factory functions. Default: "react"',
    args: { name: "module", suggestions: ["react", "preact"] },
  },
  {
    name: "--jsx-runtime",
    description: '"automatic" (default) or "classic"',
    args: { name: "runtime", suggestions: ["automatic", "classic"] },
  },
  {
    name: "--jsx-side-effects",
    description:
      "Treat JSX elements as having side effects (disable pure annotations)",
  },
  {
    name: "--ignore-dce-annotations",
    description: "Ignore tree-shaking annotations such as @__PURE__",
  },
];

/** BASE_PARAMS_ */
const baseParams: Fig.Option[] = [
  {
    name: "--env-file",
    description: "Load environment variables from the specified file(s)",
    isRepeatable: true,
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--no-env-file",
    description: "Disable automatic loading of .env files",
  },
  {
    name: "--cwd",
    description:
      "Absolute path to resolve files & entry points from. This just changes the process' cwd",
    args: { name: "path", template: "folders" },
  },
  {
    name: ["-c", "--config"],
    description: "Specify path to Bun config file. Default $cwd/bunfig.toml",
    requiresSeparator: true,
    args: { name: "path", isOptional: true, template: "filepaths" },
  },
  {
    name: ["-h", "--help"],
    description: "Display this menu and exit",
  },
];

/** AUTO_OR_RUN_PARAMS: script and workspace flags of `bun <script>` and `bun run` */
const autoOrRunParams: Fig.Option[] = [
  {
    name: ["-F", "--filter"],
    description: "Run a script in all workspace packages matching the pattern",
    isRepeatable: true,
    args: { name: "pattern" },
  },
  {
    name: ["-b", "--bun"],
    description:
      "Force a script or package to use Bun's runtime instead of Node.js (via symlinking node)",
  },
  {
    name: "--no-orphans",
    description:
      "Exit when the parent process dies, and on exit kill every descendant",
  },
  {
    name: "--shell",
    description:
      "Control the shell used for package.json scripts. Supports either 'bun' or 'system'",
    args: { name: "shell", suggestions: ["bun", "system"] },
  },
  {
    name: "--workspaces",
    description:
      'Run a script in all workspace packages (from the "workspaces" field in package.json)',
  },
  {
    name: "--parallel",
    description: "Run multiple scripts concurrently with Foreman-style output",
  },
  {
    name: "--sequential",
    description: "Run multiple scripts sequentially with Foreman-style output",
  },
  {
    name: "--no-exit-on-error",
    description:
      "Continue running other scripts when one fails (with --parallel/--sequential)",
  },
];

/** RUN_ONLY_PARAMS */
const runOnlyParams: Fig.Option[] = [
  {
    name: "--silent",
    description: "Don't print the script command",
  },
  {
    name: "--elide-lines",
    description:
      "Number of lines of script output shown when using --filter (default: 0, show all lines)",
    args: { name: "lines" },
  },
];

const versionParams: Fig.Option[] = [
  {
    name: ["-v", "--version"],
    description: "Print version and exit",
  },
  {
    name: "--revision",
    description: "Print version with revision and exit",
  },
];

/** BUILD_ONLY_PARAMS */
const buildOnlyParams: Fig.Option[] = [
  {
    name: "--production",
    description: "Set NODE_ENV=production and enable minification",
  },
  {
    name: "--compile",
    description:
      "Generate a standalone Bun executable containing your bundled code. Implies --production",
    priority: 50,
  },
  {
    name: "--compile-exec-argv",
    description: "Prepend arguments to the standalone executable's execArgv",
    args: { name: "args" },
  },
  {
    name: "--bytecode-order",
    description:
      "With --compile --bytecode: lay the bytecode out by order file(s) a run of the executable wrote (BUN_BYTECODE_ORDER_OUT); comma-separated or repeated, most important first",
    isRepeatable: true,
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "--compile-jit-policy",
    description:
      "JIT tier-up threshold scale the executable starts with (default 1 = normal; see Bun.unsafe.setJITPolicy)",
    args: { name: "scale" },
  },
  {
    name: "--compile-autoload-dotenv",
    description:
      "Enable autoloading of .env files in standalone executable (default: true)",
  },
  {
    name: "--no-compile-autoload-dotenv",
    description: "Disable autoloading of .env files in standalone executable",
  },
  {
    name: "--compile-autoload-bunfig",
    description:
      "Enable autoloading of bunfig.toml in standalone executable (default: true)",
  },
  {
    name: "--no-compile-autoload-bunfig",
    description: "Disable autoloading of bunfig.toml in standalone executable",
  },
  {
    name: "--compile-autoload-tsconfig",
    description:
      "Enable autoloading of tsconfig.json at runtime in standalone executable (default: false)",
  },
  {
    name: "--no-compile-autoload-tsconfig",
    description:
      "Disable autoloading of tsconfig.json at runtime in standalone executable",
  },
  {
    name: "--compile-autoload-package-json",
    description:
      "Enable autoloading of package.json at runtime in standalone executable (default: false)",
  },
  {
    name: "--no-compile-autoload-package-json",
    description:
      "Disable autoloading of package.json at runtime in standalone executable",
  },
  {
    name: "--compile-executable-path",
    description:
      "Path to a Bun executable to use for cross-compilation instead of downloading",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--asset",
    description:
      "Embed a file or directory into the compiled executable, preserving its relative path (requires --compile)",
    isRepeatable: true,
    args: { name: "path", template: ["filepaths", "folders"] },
  },
  {
    name: "--bytecode",
    description: "Use a bytecode cache",
  },
  {
    name: "--bytecode-depth",
    description:
      "How many levels of nested functions to compile to bytecode ahead of time. Defaults to all",
    args: { name: "depth" },
  },
  {
    name: "--no-optimize-bytecode",
    description:
      "With --bytecode: skip the build-time bytecode optimization passes",
  },
  {
    name: "--watch",
    description: "Automatically restart the process on file change",
    priority: 50,
  },
  {
    name: "--no-clear-screen",
    description:
      "Disable clearing the terminal screen on reload when --watch is enabled",
  },
  {
    name: "--target",
    description:
      'The intended execution environment for the bundle. "browser", "bun" or "node"',
    priority: 50,
    args: { name: "target", suggestions: ["browser", "bun", "node"] },
  },
  {
    name: "--outdir",
    description: 'Default to "dist" if multiple files',
    priority: 50,
    args: { name: "path", template: "folders" },
  },
  {
    name: "--outfile",
    description: "Write to a file",
    priority: 50,
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--metafile",
    description: "Write a JSON file with metadata about the build",
    requiresSeparator: true,
    args: { name: "path", isOptional: true, template: "filepaths" },
  },
  {
    name: "--metafile-md",
    description:
      "Write a markdown file with a visualization of the module graph (LLM-friendly)",
    requiresSeparator: true,
    args: { name: "path", isOptional: true, template: "filepaths" },
  },
  {
    name: "--sourcemap",
    description:
      "Build with sourcemaps - 'linked', 'inline', 'external', or 'none'",
    priority: 50,
    requiresSeparator: true,
    args: {
      name: "type",
      isOptional: true,
      suggestions: ["linked", "inline", "external", "none"],
    },
  },
  {
    name: "--banner",
    description:
      'Add a banner to the bundled output such as "use client"; for a bundle being used with RSCs',
    args: { name: "string" },
  },
  {
    name: "--footer",
    description:
      "Add a footer to the bundled output such as // built with bun!",
    args: { name: "string" },
  },
  {
    name: "--format",
    description:
      'Specifies the module format to build to. "esm", "cjs" and "iife" are supported. Defaults to "esm", or "cjs" with --bytecode',
    args: { name: "format", suggestions: ["esm", "cjs", "iife"] },
  },
  {
    name: "--root",
    description: "Root directory used for multiple entry points",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--splitting",
    description: "Enable code splitting",
    priority: 50,
  },
  {
    name: "--no-split-require",
    description:
      "With --splitting and --target bun: keep a require()'d ESM file in the calling chunk instead of emitting a chunk loaded at the call",
  },
  {
    name: "--no-module-preload",
    description:
      "With --splitting and --target browser: don't emit <link rel=modulepreload> for the chunks an entry or import() loads",
  },
  {
    name: "--min-chunk-size",
    description:
      "With --splitting, also fold side-effect-free chunks smaller than this many source bytes into a chunk more entry points load. Default: 0 (off); 16384 is a good value for browser builds",
    args: { name: "bytes" },
  },
  {
    name: "--public-path",
    description: "A prefix to be appended to any import paths in bundled code",
    args: { name: "path" },
  },
  {
    name: ["-e", "--external"],
    description:
      "Exclude module from transpilation (can use * wildcards). ex: -e react",
    isRepeatable: true,
    args: { name: "module" },
  },
  {
    name: "--allow-unresolved",
    description:
      "Allow unresolved dynamic import()/require() specifiers matching these glob patterns. Use '<empty>' for opaque specifiers. Default is '*' (allow all)",
    isRepeatable: true,
    args: { name: "pattern" },
  },
  {
    name: "--reject-unresolved",
    description:
      "Fail the build on any dynamic import()/require() specifier that cannot be resolved at build time",
  },
  {
    name: "--packages",
    description:
      'Add dependencies to bundle or keep them external. "external", "bundle" is supported. Defaults to "bundle"',
    args: { name: "mode", suggestions: ["external", "bundle"] },
  },
  {
    name: "--entry-naming",
    description:
      'Customize entry point filenames. Defaults to "[dir]/[name].[ext]"',
    args: { name: "template" },
  },
  {
    name: "--chunk-naming",
    description: 'Customize chunk filenames. Defaults to "[name]-[hash].[ext]"',
    args: { name: "template" },
  },
  {
    name: "--asset-naming",
    description: 'Customize asset filenames. Defaults to "[name]-[hash].[ext]"',
    args: { name: "template" },
  },
  {
    name: "--react-fast-refresh",
    description:
      "Enable React Fast Refresh transform (does not emit hot-module code, use this for testing)",
  },
  {
    name: "--react-compiler",
    description: "Enable the React Compiler optimizing transform",
  },
  {
    name: "--no-bundle",
    description: "Transpile file only, do not bundle",
  },
  {
    name: "--check",
    description:
      "Type check the entry points and what they import. Nothing is bundled if there are type errors",
  },
  {
    name: "--emit-dce-annotations",
    description:
      "Re-emit DCE annotations in bundles. Enabled by default unless --minify-whitespace is passed",
  },
  {
    name: "--no-deprecated-namespace-object-setters",
    description:
      "Make bundled module namespace objects getter-only (the default in a future release)",
  },
  {
    name: "--minify",
    description: "Enable all minification flags",
    priority: 50,
  },
  {
    name: "--minify-syntax",
    description: "Minify syntax and inline data",
  },
  {
    name: "--minify-whitespace",
    description: "Minify whitespace",
  },
  {
    name: "--minify-identifiers",
    description: "Minify identifiers",
  },
  {
    name: "--keep-names",
    description: "Preserve original function and class names when minifying",
  },
  {
    name: "--css-chunking",
    description:
      "Chunk CSS files together to reduce duplicated CSS loaded in a browser. Only has an effect when multiple entrypoints import CSS",
  },
  {
    name: "--conditions",
    description: "Pass custom conditions to resolve",
    isRepeatable: true,
    args: { name: "condition" },
  },
  {
    name: "--app",
    description: "(EXPERIMENTAL) Build a web app for production using Bun Bake",
  },
  {
    name: "--env",
    description:
      "Inline environment variables into the bundle as process.env.${name}. Defaults to 'disable'. To inline environment variables matching a prefix, use my prefix like 'FOO_PUBLIC_*'",
    args: { name: "mode", suggestions: ["inline", "disable"] },
  },
  {
    name: "--windows-hide-console",
    description:
      "When using --compile targeting Windows, prevent a Command prompt from opening alongside the executable",
  },
  {
    name: "--windows-icon",
    description:
      "When using --compile targeting Windows, assign an executable icon",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--windows-title",
    description:
      "When using --compile targeting Windows, set the executable product name",
    args: { name: "title" },
  },
  {
    name: "--windows-publisher",
    description:
      "When using --compile targeting Windows, set the executable company name",
    args: { name: "publisher" },
  },
  {
    name: "--windows-version",
    description:
      "When using --compile targeting Windows, set the executable version (e.g. 1.2.3.4)",
    args: { name: "version" },
  },
  {
    name: "--windows-description",
    description:
      "When using --compile targeting Windows, set the executable description",
    args: { name: "description" },
  },
  {
    name: "--windows-copyright",
    description:
      "When using --compile targeting Windows, set the executable copyright",
    args: { name: "copyright" },
  },
];

/** TEST_ONLY_PARAMS */
const testOnlyParams: Fig.Option[] = [
  {
    name: "--no-orphans",
    description:
      "Exit when the parent process dies, and on exit kill every descendant",
  },
  {
    name: "--timeout",
    description: "Set the per-test timeout in milliseconds, default is 5000",
    args: { name: "ms" },
  },
  {
    name: ["-u", "--update-snapshots"],
    description: "Update snapshot files",
  },
  {
    name: "--rerun-each",
    description:
      "Re-run each test file <NUMBER> times, helps catch certain bugs",
    args: { name: "number" },
  },
  {
    name: "--retry",
    description:
      "Default retry count for all tests, overridden by per-test { retry: N }",
    args: { name: "number" },
  },
  {
    name: "--todo",
    description: 'Include tests that are marked with "test.todo()"',
  },
  {
    name: "--only",
    description:
      'Run only tests that are marked with "test.only()" or "describe.only()"',
  },
  {
    name: "--pass-with-no-tests",
    description: "Exit with code 0 when no tests are found",
  },
  {
    name: "--concurrent",
    description: "Treat all tests as `test.concurrent()` tests",
  },
  {
    name: "--randomize",
    description: "Run tests in random order",
  },
  {
    name: "--seed",
    description: "Set the random seed for test randomization",
    args: { name: "number" },
  },
  {
    name: "--coverage",
    description: "Generate a coverage profile",
  },
  {
    name: "--coverage-reporter",
    description:
      "Report coverage in 'text' and/or 'lcov'. Defaults to 'text'. Implies --coverage",
    isRepeatable: true,
    args: { name: "reporter", suggestions: ["text", "lcov"] },
  },
  {
    name: "--coverage-dir",
    description: "Directory for coverage files. Defaults to 'coverage'",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--bail",
    description:
      "Exit the test suite after <NUMBER> failures. If you do not specify a number, it defaults to 1",
    requiresSeparator: true,
    args: { name: "number", isOptional: true },
  },
  {
    name: ["-t", "--test-name-pattern", "--grep"],
    description: "Run only tests with a name that matches the given regex",
    args: { name: "pattern" },
  },
  {
    name: "--reporter",
    description:
      "Test output reporter format. Available: 'junit' (requires --reporter-outfile), 'dots'. Default: console output",
    args: { name: "format", suggestions: ["junit", "dots"] },
  },
  {
    name: "--reporter-outfile",
    description:
      "Output file path for the reporter format (required with --reporter)",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--dots",
    description: "Enable dots reporter. Shorthand for --reporter=dots",
  },
  {
    name: "--only-failures",
    description: "Only display test failures, hiding passing tests",
  },
  {
    name: "--max-concurrency",
    description:
      "Maximum number of concurrent tests to execute at once. Default is 20",
    args: { name: "number" },
  },
  {
    name: "--path-ignore-patterns",
    description: "Glob patterns for test file paths to ignore",
    isRepeatable: true,
    args: { name: "pattern" },
  },
  {
    name: "--changed",
    description:
      "Only run test files affected by changed files according to git. Optionally pass a commit or branch to compare against",
    requiresSeparator: true,
    args: { name: "ref", isOptional: true },
  },
  {
    name: "--isolate",
    description:
      "Run each test file in a fresh global object. Leaked handles from one file cannot affect another",
  },
  {
    name: "--no-isolate",
    description:
      "With --parallel: let each worker keep one global and module registry across the files it runs (faster; files can see each other's leftovers)",
  },
  {
    name: "--parallel",
    description:
      "Run test files in parallel using N worker processes. Implies --isolate. Defaults to CPU core count",
    requiresSeparator: true,
    args: { name: "number", isOptional: true },
  },
  {
    name: "--parallel-delay",
    description:
      "Milliseconds the first --parallel worker must be busy before spawning the rest. 0 spawns all immediately. Default 5",
    args: { name: "ms" },
  },
  {
    name: "--test-worker",
    description:
      "(internal) Run as a --parallel worker, receiving files over IPC",
    hidden: true,
  },
  {
    name: "--shard",
    description:
      "Run a subset of test files, e.g. '--shard=1/3' runs the first of three shards. Useful for splitting tests across multiple CI jobs",
    args: { name: "index/count" },
  },
  {
    name: "--timings",
    description:
      "JSON file(s) of per-file durations (ms); several are merged, e.g. one per CI shard. Balances --shard by total time and makes --parallel start the slowest files first",
    isRepeatable: true,
    args: { name: "file", template: "filepaths" },
  },
  {
    name: "--update-timings",
    description:
      "After the run, write measured per-file durations to the first --timings file (only this shard's files under --shard; merged with what was read otherwise)",
  },
];

const runParams = [
  ...runOnlyParams,
  ...autoOrRunParams,
  ...runtimeParams,
  ...transpilerParams,
  ...baseParams,
];
const rootParams = [...versionParams, ...runParams];
const buildParams = [...buildOnlyParams, ...transpilerParams, ...baseParams];
const testParams = [
  ...testOnlyParams,
  ...runtimeParams,
  ...transpilerParams,
  ...baseParams,
];

/** SHARED_PARAMS of src/install/PackageManager/CommandLineArguments.rs: every package manager command takes these */
const installSharedOptions: Fig.Option[] = [
  {
    name: ["-c", "--config"],
    description: "Specify path to config file (bunfig.toml)",
    requiresSeparator: true,
    args: { name: "path", isOptional: true, template: "filepaths" },
  },
  {
    name: ["-y", "--yarn"],
    description: "Write a yarn.lock file (yarn v1)",
  },
  {
    name: ["-p", "-P", "--production", "--prod"],
    description: "Don't install devDependencies",
  },
  {
    name: "--no-save",
    description: "Don't update package.json or save a lockfile",
  },
  {
    name: "--save",
    description: "Save to package.json (true by default)",
  },
  {
    name: "--ca",
    description: "Provide a Certificate Authority signing certificate",
    isRepeatable: true,
    args: { name: "cert" },
  },
  {
    name: "--cafile",
    description: "The same as `--ca`, but is a file path to the certificate",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--dry-run",
    description: "Perform a dry run without making changes",
  },
  {
    name: "--frozen-lockfile",
    description: "Disallow changes to lockfile",
  },
  {
    name: ["-f", "--force"],
    description:
      "Always request the latest versions from the registry & reinstall all dependencies",
  },
  {
    name: "--cache-dir",
    description: "Store & load cached data from a specific directory path",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--no-cache",
    description: "Ignore manifest cache entirely",
  },
  {
    name: "--silent",
    description: "Don't log anything",
  },
  {
    name: "--quiet",
    description: "Only show tarball name when packing",
  },
  {
    name: "--verbose",
    description: "Excessively verbose logging",
  },
  {
    name: "--no-progress",
    description: "Disable the progress bar",
  },
  {
    name: "--no-summary",
    description: "Don't print a summary",
  },
  {
    name: "--no-verify",
    description: "Skip verifying integrity of newly downloaded packages",
  },
  {
    name: "--offline",
    description:
      "Never touch the network: resolve and install only from the local cache",
  },
  {
    name: "--prefer-offline",
    description:
      "Use cached package metadata regardless of age; only fetch what is missing",
  },
  {
    name: "--ignore-scripts",
    description:
      "Skip lifecycle scripts for all packages, including the project's package.json and trusted dependencies",
  },
  {
    name: "--trust",
    description:
      "Add to trustedDependencies in the project's package.json and install the package(s)",
  },
  {
    name: ["-g", "--global"],
    description: "Install globally",
  },
  {
    name: "--cwd",
    description: "Set a specific cwd",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--env-file",
    description: "Load environment variables from the specified file(s)",
    isRepeatable: true,
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--no-env-file",
    description: "Disable automatic loading of .env files",
  },
  {
    name: "--backend",
    description:
      'Platform-specific optimizations for installing dependencies. Possible values: "clonefile" (macOS default), "hardlink" (default elsewhere), "symlink", "copyfile"',
    args: {
      name: "backend",
      suggestions: ["clonefile", "hardlink", "symlink", "copyfile"],
    },
  },
  {
    name: "--registry",
    description:
      "Use a specific registry by default, overriding .npmrc, bunfig.toml and environment variables",
    args: { name: "url" },
  },
  {
    name: "--concurrent-scripts",
    description:
      "Maximum number of concurrent jobs for lifecycle scripts (default: 2x CPU cores)",
    args: { name: "number" },
  },
  {
    name: "--network-concurrency",
    description: "Maximum number of concurrent network requests (default 64)",
    args: { name: "number" },
  },
  {
    name: "--save-text-lockfile",
    description: "Save a text-based lockfile",
  },
  {
    name: "--omit",
    description:
      "Exclude 'dev', 'optional', or 'peer' dependencies from install",
    isRepeatable: true,
    args: { name: "type", suggestions: ["dev", "optional", "peer"] },
  },
  {
    name: "--lockfile-only",
    description: "Generate a lockfile without installing dependencies",
  },
  {
    name: "--linker",
    description: 'Linker strategy (one of "isolated" or "hoisted")',
    args: { name: "strategy", suggestions: ["isolated", "hoisted"] },
  },
  {
    name: "--minimum-release-age",
    description:
      "Only install packages published at least N seconds ago (security feature)",
    args: { name: "seconds" },
  },
  {
    name: "--minimum-release-age-excludes",
    description:
      "Packages exempt from --minimum-release-age (comma-separated or repeated; replaces the bunfig.toml list)",
    isRepeatable: true,
    args: { name: "packages" },
  },
  {
    name: "--cpu",
    description:
      "Override CPU architecture for optional dependencies (e.g., x64, arm64, * for all)",
    isRepeatable: true,
    args: { name: "arch", suggestions: ["x64", "arm64", "*"] },
  },
  {
    name: "--os",
    description:
      "Override operating system for optional dependencies (e.g., linux, darwin, * for all)",
    isRepeatable: true,
    args: { name: "os", suggestions: ["linux", "darwin", "win32", "*"] },
  },
  {
    name: "--libc",
    description:
      "Override libc for optional dependencies (e.g., glibc, musl, * for all)",
    isRepeatable: true,
    args: { name: "libc", suggestions: ["glibc", "musl", "*"] },
  },
  {
    name: "--use-system-ca",
    description: "Use the system's trusted certificate authorities",
  },
  {
    name: "--use-openssl-ca",
    description: "Use OpenSSL's default CA store",
  },
  {
    name: "--use-bundled-ca",
    description: "Use bundled CA store",
  },
  {
    name: ["-h", "--help"],
    description: "Print this help menu",
  },
];

const optionNames = (option: Fig.Option) => [option.name].flat();

/** The shared options with some descriptions replaced */
const withDescriptions = (
  options: Fig.Option[],
  descriptions: Record<string, string>
): Fig.Option[] =>
  options.map((option) => {
    const name = optionNames(option).find((n) => n in descriptions);
    return name ? { ...option, description: descriptions[name] } : option;
  });

/** `bun link` and `bun unlink` only save when --save is passed */
const linkSharedOptions = withDescriptions(installSharedOptions, {
  "--no-save": "Don't update package.json or save a lockfile (the default)",
  "--save": "Update package.json and save a lockfile (false by default)",
});

const workspaceFilter = (description: string): Fig.Option => ({
  name: ["-F", "--filter"],
  description,
  isRepeatable: true,
  args: { name: "pattern" },
});

const recursive = (description: string): Fig.Option => ({
  name: ["-r", "--recursive"],
  description,
});

const omit = (description: string): Fig.Option => ({
  name: "--omit",
  description,
  isRepeatable: true,
  args: { name: "type", suggestions: ["dev", "optional", "peer"] },
});

const linker = (description: string): Fig.Option => ({
  name: "--linker",
  description,
  args: { name: "strategy", suggestions: ["isolated", "hoisted"] },
});

const production = (description: string): Fig.Option => ({
  name: ["-p", "-P", "--production", "--prod"],
  description,
});

const dryRun = (description: string): Fig.Option => ({
  name: "--dry-run",
  description,
});

const json = (description = "Output in JSON format"): Fig.Option => ({
  name: "--json",
  description,
});

const cwdOption: Fig.Option = {
  name: "--cwd",
  description: "Set a specific cwd",
  args: { name: "path", template: "folders" },
};

const helpOption: Fig.Option = {
  name: ["-h", "--help"],
  description: "Print this help menu",
};

const silentOption: Fig.Option = {
  name: "--silent",
  description: "Don't log anything",
};

const globalOption = (description: string): Fig.Option => ({
  name: ["-g", "--global"],
  description,
});

/** `bun install` and `bun add` */
const addOnlyOptions: Fig.Option[] = [
  {
    name: ["-d", "--dev", "-D", "--development"],
    description: 'Add dependency to "devDependencies"',
    priority: 75,
  },
  {
    name: "--optional",
    description: 'Add dependency to "optionalDependencies"',
  },
  {
    name: "--peer",
    description: 'Add dependency to "peerDependencies"',
  },
  {
    name: "--save-prod",
    description:
      'Add dependency to "dependencies", also when another group lists it',
  },
  {
    name: ["-E", "--exact"],
    description: "Add the exact version instead of the ^range",
  },
  {
    name: ["-a", "--analyze"],
    description:
      "Recursively analyze & install dependencies of files passed as arguments (using Bun's bundler)",
  },
  {
    name: "--only-missing",
    description:
      "Only add dependencies to package.json if they are not already present",
  },
  {
    name: "--catalog",
    description:
      'Add the resolved version to the root package.json catalog and depend on it as "catalog:" (use --catalog=NAME for a named catalog)',
    requiresSeparator: true,
    args: { name: "name", isOptional: true },
  },
];

const installOptions: Fig.Option[] = [
  ...installSharedOptions,
  ...addOnlyOptions,
  workspaceFilter("Install packages for the matching workspaces"),
];

const updateOptions: Fig.Option[] = [
  ...withDescriptions(installSharedOptions, {
    "--production":
      "Only update dependencies and optionalDependencies (alias: --prod)",
  }),
  {
    name: ["-L", "--latest"],
    description:
      "Update packages to their latest versions, ignoring the ranges in package.json",
  },
  {
    name: ["-i", "--interactive"],
    description:
      "Show an interactive list of outdated packages to select for update",
  },
  workspaceFilter("Update packages for the matching workspaces"),
  recursive("Update packages in all workspaces"),
  {
    name: ["-d", "--dev", "-D", "--development"],
    description: "Only update devDependencies",
  },
  {
    name: "--no-optional",
    description: "Don't update optionalDependencies",
  },
  {
    name: "--depth",
    description:
      "Only 0 is accepted: update direct dependencies and keep transitive dependencies at their locked versions",
    args: { name: "depth", suggestions: ["0"] },
  },
  {
    name: ["-E", "--exact"],
    description:
      "Write exact versions to package.json instead of ^ or ~ ranges",
  },
];

/** Generate the globally linked packages stored in $BUN_INSTALL directory */
const bunLinksGenerator: Fig.Generator = {
  script: [
    "command",
    "sh",
    "-c",
    "find $BUN_INSTALL/install/global/node_modules -type l -o -type d -maxdepth 2 | awk -F 'node_modules/' '{print $2}'",
  ],
  postProcess(out) {
    return out.split("\n").map((dep) => {
      return {
        name: dep,
        description: "Link to this package",
        icon: "📦",
      };
    });
  },
  cache: {
    strategy: "stale-while-revalidate",
    ttl: 60 * 60 * 24, // 24 hours
  },
};

/** Options of `bun fmt`, from `bun fmt --help --all` */
const fmtOptions: Fig.Option[] = [
  {
    name: "--config",
    description: "Use this config file instead of looking for one",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--no-config",
    description: "Do not look for a config file",
  },
  {
    name: "--no-editorconfig",
    description: "Do not read .editorconfig",
  },
  {
    name: "--init",
    description: "Add a [fmt] section to bunfig.toml",
  },
  {
    name: "--doctor",
    description:
      "Show which files are formatted natively and which packages you can remove",
  },
  {
    name: "--print-width",
    description: "The line length to wrap at (default: 80)",
    args: { name: "width" },
  },
  {
    name: "--tab-width",
    description: "Spaces per indentation level (default: 2)",
    args: { name: "width" },
  },
  {
    name: "--use-tabs",
    description: "Indent with tabs",
  },
  {
    name: "--no-semi",
    description: "Only print semicolons where they are needed",
  },
  {
    name: "--single-quote",
    description: "Use single quotes",
  },
  {
    name: "--jsx-single-quote",
    description: "Use single quotes in JSX",
  },
  {
    name: "--quote-props",
    description: "One of as-needed (default), consistent, or preserve",
    args: {
      name: "mode",
      suggestions: ["as-needed", "consistent", "preserve"],
    },
  },
  {
    name: "--trailing-comma",
    description: "One of all (default), es5, or none",
    args: { name: "mode", suggestions: ["all", "es5", "none"] },
  },
  {
    name: "--no-bracket-spacing",
    description: "No spaces inside the braces of an object literal",
  },
  {
    name: "--bracket-same-line",
    description:
      "Put the closing bracket of a multi-line element at the end of the last line",
  },
  {
    name: "--arrow-parens",
    description: "One of always (default) or avoid",
    args: { name: "mode", suggestions: ["always", "avoid"] },
  },
  {
    name: "--object-wrap",
    description: "One of preserve (default) or collapse",
    args: { name: "mode", suggestions: ["preserve", "collapse"] },
  },
  {
    name: "--single-attribute-per-line",
    description: "One attribute per line in HTML, Vue, and JSX",
  },
  {
    name: "--html-whitespace-sensitivity",
    description: "One of css (default), strict, or ignore",
    args: { name: "mode", suggestions: ["css", "strict", "ignore"] },
  },
  {
    name: "--vue-indent-script-and-style",
    description: "Indent the code in the script and style tags of Vue files",
  },
  {
    name: "--prose-wrap",
    description: "One of preserve (default), always, or never",
    args: { name: "mode", suggestions: ["preserve", "always", "never"] },
  },
  {
    name: "--embedded-language-formatting",
    description: "One of auto (default) or off",
    args: { name: "mode", suggestions: ["auto", "off"] },
  },
  {
    name: "--end-of-line",
    description: "One of lf (default), crlf, cr, or auto",
    args: { name: "eol", suggestions: ["lf", "crlf", "cr", "auto"] },
  },
  {
    name: "--no-insert-final-newline",
    description: "Do not end files with a newline",
  },
  {
    name: "--sort-imports",
    description: "Sort and group imports",
  },
  {
    name: "--sort-tailwindcss",
    description: "Sort Tailwind CSS classes",
  },
  {
    name: "--sort-package-json",
    description: "Sort the keys of package.json",
  },
  {
    name: "--jsdoc",
    description: "Format JSDoc comments",
  },
  {
    name: "--svelte",
    description:
      "Format Svelte components (default without a Prettier or oxfmt config)",
  },
  {
    name: "--no-svelte",
    description: "Do not format Svelte components",
  },
  {
    name: "--staged",
    description:
      "Only format files that are staged in git, and stage them again",
  },
  {
    name: "--changed",
    description:
      "Only format files that differ from a branch or commit (default: the default branch)",
    requiresSeparator: true,
    args: { name: "ref", isOptional: true },
  },
  {
    name: "--stdin-filepath",
    description: "Format standard input as this file and print the result",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--ignore-path",
    description:
      "Read ignore patterns from these files (default: .gitignore, .prettierignore, .git/info/exclude)",
    isRepeatable: true,
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--ignore-pattern",
    description: "Skip files that match this pattern",
    isRepeatable: true,
    args: { name: "pattern" },
  },
  {
    name: "--with-node-modules",
    description: "Format files in node_modules too",
  },
  {
    name: "--no-error-on-unmatched-pattern",
    description: "Do not fail when an argument matches no file",
  },
  {
    name: ["-u", "--ignore-unknown"],
    description: "Ignore files in an unknown language",
  },
  {
    name: "--allow-unsupported",
    description:
      "Warn instead of failing when the language of a file is not supported",
  },
  {
    name: "--list-files",
    description: "Print the files that would be formatted and exit",
  },
  {
    name: "--cwd",
    description: "Set the working directory",
    args: { name: "path", template: "folders" },
  },
  {
    name: ["-c", "--check"],
    description: "Do not write. Exit with 1 if a file needs formatting",
  },
  {
    name: ["-l", "--list-different"],
    description:
      "Do not write. Print the files that need formatting and exit with 1 if there are any",
  },
  {
    name: "--log-level",
    description: "One of silent, error, warn, log (default), or debug",
    args: {
      name: "level",
      suggestions: ["silent", "error", "warn", "log", "debug"],
    },
  },
  {
    name: ["-f", "--format"],
    description: "With --doctor, print the report as json",
    args: { name: "format", suggestions: ["json"] },
  },
  {
    name: "--color",
    description: "Always use colors",
  },
  {
    name: "--no-color",
    description: "Never use colors",
  },
  {
    name: "--timing",
    description: "Print how long each phase took",
  },
  {
    name: "--threads",
    description: "Number of threads (default: one per CPU core)",
    args: { name: "number" },
  },
  {
    name: "--debug-check",
    description:
      "Do not write. Fail if formatting a file would change what it means",
  },
  {
    name: "--no-script",
    description: "Run the formatter even if the project has a fmt script",
  },
  {
    name: ["-v", "--version"],
    description: "Print the version of Bun",
  },
  {
    name: ["-h", "--help"],
    description: "Print the common flags. With --all, every flag",
  },
  {
    name: "--all",
    description: "With --help, print every flag",
  },
  {
    name: "--help-all",
    description: "The same as --help --all",
  },
  {
    name: ["-w", "--write"],
    description: "Write the files. This is the default",
  },
  {
    name: "--config-precedence",
    description: "One of cli-override (default), file-override, or prefer-file",
    args: {
      name: "mode",
      suggestions: ["cli-override", "file-override", "prefer-file"],
    },
  },
  {
    name: "--find-config-path",
    description: "Print the path of the config for a file and exit",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--parser",
    description:
      "Read every file with this parser. Without files, format standard input",
    args: {
      name: "parser",
      suggestions: [
        "babel",
        "babel-ts",
        "typescript",
        "flow",
        "espree",
        "meriyah",
        "acorn",
        "css",
        "less",
        "scss",
        "json",
        "json5",
        "jsonc",
        "json-stringify",
        "graphql",
        "markdown",
        "mdx",
        "vue",
        "yaml",
        "html",
        "angular",
        "lwc",
        "glimmer",
      ],
    },
  },
  {
    name: "--plugin",
    description: "Load these plugins",
    isRepeatable: true,
    args: { name: "plugin" },
  },
  {
    name: "--require-pragma",
    description:
      "Only format files that start with a @format or @prettier comment",
  },
  {
    name: "--check-ignore-pragma",
    description:
      "Skip files that start with a @noformat or @noprettier comment",
  },
  {
    name: "--insert-pragma",
    description: "Put a @format comment at the top of formatted files",
  },
  {
    name: "--range-start",
    description: "Only format the statements from this offset on",
    args: { name: "offset" },
  },
  {
    name: "--range-end",
    description: "Only format the statements up to this offset",
    args: { name: "offset" },
  },
  {
    name: "--cursor-offset",
    description:
      "For standard input, print on stderr where this offset ends up",
    args: { name: "offset" },
  },
  {
    name: "--experimental-ternaries",
    description: "Put the question mark of a ternary after the condition",
  },
  {
    name: "--experimental-operator-position",
    description: "One of end (default) or start",
    args: { name: "position", suggestions: ["end", "start"] },
  },
  {
    name: "--jsx-bracket-same-line",
    description: "The old name of --bracket-same-line",
    deprecated: true,
  },
  {
    name: "--flavor",
    description: "Without a config file, format like prettier or like oxfmt",
    args: { name: "flavor", suggestions: ["prettier", "oxfmt"] },
  },
  {
    name: "--disable-nested-config",
    description: "Use the config file in the working directory for every file",
  },
];

/** `bun pm ls`, also reachable as `bun list` */
const pmLs = (name: Fig.Subcommand["name"]): Fig.Subcommand => ({
  name,
  description: "List the tree of installed dependencies",
  args: {
    name: "names",
    description: "List every installed package with one of these names",
    isOptional: true,
    isVariadic: true,
    generators: dependenciesGenerator,
  },
  options: [
    {
      name: ["-a", "--all"],
      description: "List the entire tree of installed dependencies",
    },
    {
      name: "--trusted",
      description: "List only trusted dependencies",
    },
    production("Omit devDependencies and the packages only they need"),
    omit("Omit 'dev', 'optional', or 'peer' dependencies"),
    {
      name: "--depth",
      description:
        "Depth of the tree to list. Only 0 (direct dependencies, the default) is accepted",
      args: { name: "depth", suggestions: ["0"] },
    },
    globalOption("List the tree of globally installed dependencies"),
  ],
});

const pmWhoami: Fig.Subcommand = {
  name: "whoami",
  description: "Print the current npm username",
};

const spec: Fig.Spec = {
  name: "bun",
  description:
    "A fast bundler, transpiler, JavaScript Runtime and package manager for web software",
  icon,
  args: [
    {
      name: "file",
      generators: [
        // js jsx mjs cjs ts tsx mts cts
        filepaths({ matches: /\.[mc]?[jt]sx?$/ }),
        npmScriptsGenerator,
      ],
    },
    {
      name: "args",
    },
  ],
  // These flags go before the file, script or subcommand
  options: rootParams,
  subcommands: [
    {
      name: ["c", "create"],
      icon,
      description: "Create a new project from a template",
      args: [
        {
          name: "template",
          description: "Package from @bun-examples, GitHub repo, or local file",
          suggestions: [
            "react",
            "next",
            "hono",
            "discord-interactions",
            "blank",
            "bun-bakery",
            ...npxSuggestions
              .filter((bin) =>
                typeof bin.name === "string"
                  ? bin.name.startsWith("create-")
                  : bin.name.some((name) => name.startsWith("create-"))
              )
              .map((bin) => {
                let name = bin.name;
                if (typeof name !== "string") name = name[0];
                name = name.replace(/^create-/, "");

                return { ...bin, name, priority: 76 };
              }),
          ],
          generators: [
            { template: "folders" },
            {
              custom: async (_, executeCommand, context) => {
                const { stdout } = await executeCommand({
                  command: "ls",
                  args: [
                    "-1",
                    `${context.environmentVariables["HOME"]}/.bun-create`,
                  ],
                });
                return stdout.split("\n").map((name) => ({
                  name,
                }));
              },
            },
            { script: ["command", "ls", "-1", ".bun-create"], splitOn: "\n" },
            createCLIsGenerator,
          ],
          loadSpec: async (token) => ({
            name: "create-" + token,
            type: "global",
          }),
          isCommand: true,
        },
        {
          name: "name",
          template: "folders",
          suggestCurrentToken: true,
        },
      ],
      options: [
        { name: "--force", description: "Overwrite existing files" },
        { name: "--no-install", description: "Don't install node_modules" },
        {
          name: "--ignore-scripts",
          description: "Don't run lifecycle scripts when installing",
        },
        { name: "--no-git", description: "Don't create a git repository" },
        { name: "--verbose", description: "Too many logs" },
        {
          name: "--no-package-json",
          description: "Disable package.json transforms",
        },
        {
          name: "--open",
          description: "On finish, start bun and open in browser",
        },
      ],
    },
    {
      name: "run",
      icon,
      description: "Run a package.json script or executable",
      args: {
        name: "script",
        filterStrategy: "fuzzy",
        generators: [
          filepaths({
            extensions: ["ts", "tsx", "js", "jsx", "mjs", "cjs"],
          }),
          npmScriptsGenerator,
        ],
      },
      options: runParams,
    },
    {
      name: "exec",
      icon,
      description: "Run a shell script directly with Bun",
      args: {
        name: "script",
        description: "Shell script to run with Bun Shell",
      },
    },
    {
      name: "check",
      icon,
      description: "Type check a TypeScript project",
      args: {
        name: "files or directories",
        description: "Check only these and what they import",
        isOptional: true,
        isVariadic: true,
        template: ["filepaths", "folders"],
      },
      options: [
        {
          name: ["-p", "--project", "--tsconfig-override"],
          description: "Path to a tsconfig.json or its directory",
          args: { name: "path", template: ["filepaths", "folders"] },
        },
        {
          name: "--pretty",
          description:
            "Show source code around each error (default in a terminal)",
          requiresSeparator: true,
          args: {
            name: "bool",
            isOptional: true,
            suggestions: ["true", "false"],
          },
        },
        {
          name: ["-b", "--build"],
          description: "Check the projects in references too, like tsc -b",
        },
        {
          name: "--no-pretty",
          description:
            "One line per error, like tsc --pretty false (default when piped)",
        },
        {
          name: "--all",
          description:
            "Show every error (above 50, identical errors are grouped)",
        },
        {
          name: "--threads",
          description: "Number of threads (default: one per CPU core)",
          args: { name: "number" },
        },
        {
          name: "--timing",
          description: "Print load and check times",
        },
        {
          name: "--cwd",
          description: "Set the working directory",
          args: { name: "path", template: "folders" },
        },
        {
          name: "--no-script",
          description:
            "Run the type checker even if the project has a check script",
        },
        helpOption,
      ],
    },
    {
      name: "fmt",
      icon,
      description: "Format JavaScript and TypeScript, like Prettier",
      args: {
        name: "files, directories or patterns",
        isOptional: true,
        isVariadic: true,
        template: ["filepaths", "folders"],
      },
      options: fmtOptions,
    },
    {
      name: ["i", "install"],
      icon: "📦",
      description: "Install dependencies for a package.json",
      options: installOptions,
    },
    {
      name: "ci",
      icon: "📦",
      description:
        "Install exactly what bun.lock lists, failing if package.json is out of sync (bun install --frozen-lockfile)",
      options: installOptions,
    },
    {
      name: ["a", "add"],
      icon: "📦",
      description: "Add a dependency to package.json",
      options: [
        ...installSharedOptions,
        ...addOnlyOptions,
        workspaceFilter(
          "Add the package(s) to the matching workspaces instead of the current package"
        ),
      ],
      args: {
        name: "package",
        isVariadic: true,
        debounce: true,
        generators: npmSearchGenerator,
        filterStrategy: "fuzzy",
      },
    },
    {
      name: ["r", "rm", "remove", "uninstall"],
      icon: "📦",
      description: "Remove a dependency from package.json",
      options: [
        ...installSharedOptions,
        workspaceFilter(
          "Remove the package(s) from the matching workspaces instead of the current package"
        ),
      ],
      args: {
        name: "package",
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
        isVariadic: true,
      },
    },
    {
      name: ["build", "bun"],
      icon,
      description: "Bundle TypeScript & JavaScript into a single file",
      args: {
        name: "entrypoints",
        isVariadic: true,
        generators: filepaths({
          extensions: ["ts", "tsx", "js", "jsx", "mjs", "cjs"],
        }),
        description:
          "Entrypoint to bundle. If multiple entrypoints provided, must specify --outdir",
      },
      options: buildParams,
    },
    {
      name: ["up", "update"],
      icon,
      description: "Update outdated dependencies",
      options: updateOptions,
      args: {
        name: "package",
        description:
          'Name or pattern ("@scope/*", "!name") of packages to update',
        filterStrategy: "fuzzy",
        isOptional: true,
        generators: dependenciesGenerator,
        isVariadic: true,
      },
    },
    {
      name: "outdated",
      icon: "📦",
      description: "Display latest versions of outdated dependencies",
      args: {
        name: "filter",
        isOptional: true,
        isVariadic: true,
        generators: dependenciesGenerator,
      },
      options: [
        ...installSharedOptions,
        workspaceFilter(
          "Display outdated dependencies for each matching workspace"
        ),
        recursive("Check outdated packages in all workspaces"),
      ],
    },
    {
      name: "audit",
      icon: "📦",
      description: "Check installed packages for vulnerabilities",
      options: [
        {
          name: "--audit-level",
          description:
            "Only print advisories with severity greater than or equal to <level>",
          args: {
            name: "level",
            suggestions: ["low", "moderate", "high", "critical"],
          },
        },
        production("Skip packages that are only needed by devDependencies"),
        omit(
          "Skip packages that are only needed by the given dependency types"
        ),
        {
          name: "--ignore",
          description: "Ignore advisories by GHSA or numeric advisory ID",
          isRepeatable: true,
          args: { name: "id" },
        },
        json(),
        dryRun(
          "Show what bun audit fix would change without changing anything"
        ),
        {
          name: ["-L", "--latest"],
          description:
            "Also apply fixes your declared ranges exclude, rewriting package.json",
        },
        cwdOption,
        helpOption,
      ],
      subcommands: [
        {
          name: "fix",
          description:
            "Upgrade vulnerable packages to the lowest safe version that still satisfies every dependent's range",
          options: [
            {
              name: ["-L", "--latest"],
              description:
                "Also apply fixes your declared ranges exclude, rewriting package.json",
            },
            dryRun("Show what would change without changing anything"),
            json("Output the plan and result in JSON format"),
          ],
        },
      ],
    },
    {
      name: "dedupe",
      icon: "📦",
      description: "Remove duplicate versions from the lockfile",
      options: [
        {
          name: "--check",
          description:
            "Exit with code 1 if the lockfile has duplicate versions that can be removed, without changing anything",
        },
        dryRun(
          "Print the duplicate versions that would be removed without changing anything"
        ),
        {
          name: "--lockfile-only",
          description: "Rewrite bun.lock without installing",
        },
        {
          name: "--frozen-lockfile",
          description:
            "Fail instead of rewriting bun.lock when duplicate versions can be removed",
        },
        linker("Install with the given linker"),
        silentOption,
        cwdOption,
        helpOption,
      ],
    },
    {
      name: "why",
      icon: "📦",
      description: "Explain why a package is installed",
      args: {
        name: "package",
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      options: [
        ...installSharedOptions,
        {
          name: "--top",
          description:
            "Show only the top dependency tree instead of nested ones",
        },
        {
          name: "--depth",
          description: "Maximum depth of the dependency tree to display",
          args: { name: "number" },
        },
      ],
    },
    {
      name: "info",
      icon: "📦",
      description: "Display package metadata from the registry",
      args: [
        {
          name: "package",
          debounce: true,
          generators: npmSearchGenerator,
          filterStrategy: "fuzzy",
        },
        {
          name: "property",
          description: "Properties to print (npm view path syntax)",
          isOptional: true,
          isVariadic: true,
        },
      ],
      options: [...installSharedOptions, json()],
    },
    {
      name: "publish",
      icon: "📦",
      description: "Publish a package to the npm registry",
      args: {
        name: "tarball",
        isOptional: true,
        generators: filepaths({ extensions: ["tgz"] }),
      },
      options: [
        ...installSharedOptions,
        {
          name: "--access",
          description: "Set access level for scoped packages",
          args: { name: "level", suggestions: ["public", "restricted"] },
        },
        {
          name: "--tag",
          description: 'Tag the release. Default is "latest"',
          args: { name: "tag" },
        },
        {
          name: "--otp",
          description: "Provide a one-time password for authentication",
          args: { name: "code" },
        },
        {
          name: "--auth-type",
          description:
            "Specify the type of one-time password authentication (default is 'web')",
          args: { name: "type", suggestions: ["web", "legacy"] },
        },
        {
          name: "--gzip-level",
          description:
            "Specify a custom compression level for gzip. Default is 9",
          args: { name: "level" },
        },
        {
          name: "--tolerate-republish",
          description:
            "Don't exit with code 1 when republishing over an existing version number",
        },
        workspaceFilter("Publish each matching workspace package"),
        recursive(
          "Publish every workspace package whose version is not on the registry"
        ),
      ],
    },
    {
      name: "patch",
      icon: "📦",
      description: "Prepare a package for patching",
      args: {
        name: "package",
        filterStrategy: "fuzzy",
        generators: dependenciesGenerator,
      },
      options: [
        ...installSharedOptions,
        {
          name: "--commit",
          description: "Install a package containing modifications in `dir`",
        },
        {
          name: "--patches-dir",
          description:
            "The directory to put the patch file in (only if --commit is used)",
          args: { name: "path", template: "folders" },
        },
      ],
    },
    {
      name: "patch-commit",
      icon: "📦",
      description:
        "Generate a patch out of a directory and save it (bun patch --commit)",
      args: {
        name: "directory",
        description: "Directory containing changes to a package",
        template: "folders",
      },
      options: [
        ...installSharedOptions,
        {
          name: "--patches-dir",
          description: "The directory to put the patch file in",
          args: { name: "path", template: "folders" },
        },
      ],
    },
    {
      name: "prune",
      icon: "📦",
      description:
        "Remove packages that are not in the lockfile from node_modules",
      options: [
        production(
          "Also remove packages that are only needed by devDependencies"
        ),
        omit(
          "Also remove packages that are only needed by the given dependency types"
        ),
        {
          name: "--check",
          description:
            "Exit with code 1 if node_modules has packages that can be removed, without deleting anything",
        },
        dryRun("Print what would be removed without deleting anything"),
        {
          name: "--os",
          description:
            "Prune for a different operating system than the current one",
          isRepeatable: true,
          args: { name: "os", suggestions: ["linux", "darwin", "win32", "*"] },
        },
        {
          name: "--cpu",
          description:
            "Prune for a different CPU architecture than the current one",
          isRepeatable: true,
          args: { name: "arch", suggestions: ["x64", "arm64", "*"] },
        },
        {
          name: "--libc",
          description: "Prune for a different libc than the current one",
          isRepeatable: true,
          args: { name: "libc", suggestions: ["glibc", "musl", "*"] },
        },
        linker(
          "Linker to assume when node_modules mixes isolated and hoisted installs"
        ),
        workspaceFilter(
          "Only prune the node_modules folders of the matching workspaces"
        ),
        silentOption,
        cwdOption,
        helpOption,
      ],
    },
    {
      name: "link",
      icon: "📦",
      description:
        "Run without an argument to register this package to the global package registry. Uses the name field from package.json",
      args: {
        name: "package",
        filterStrategy: "fuzzy",
        isOptional: true,
        generators: bunLinksGenerator,
        description: "Install a package from the global package registry",
      },
      options: linkSharedOptions,
    },
    {
      name: "unlink",
      icon: "📦",
      description: "Unlink this package from the global package registry",
      // Unliking a package by name is not yet implemented. Use bunLinksGenerator once it is implemented.
      options: linkSharedOptions,
    },
    {
      name: "upgrade",
      icon,
      description: "Upgrade to the latest version of Bun",
      options: [
        {
          name: "--canary",
          description: "Install the latest canary release",
        },
        {
          name: "--stable",
          description: "From a canary build, install the latest stable release",
        },
        {
          name: "--profile",
          description: "Install the profile build of Bun (with debug symbols)",
        },
      ],
    },
    {
      name: "test",
      icon,
      description: "Run unit tests with Bun",
      args: {
        name: "files",
        generators: {
          // Suggest test files -> https://bun.sh/docs/cli/test. (not in node_modules or .git)
          script: [
            "command",
            "sh",
            "-c",
            'find $(npm prefix) | grep -E ".*.(test|_test|spec|_spec).(ts|tsx|js|jsx)$" | grep -vE ".*/node_modules/.*" | sed "s|$(npm prefix)/||"',
          ],
          postProcess(out) {
            return out.split("\n").map((file) => {
              return {
                name: file.split("/").pop(),
                priority: 76,
                description: `run ${file}`,
                insertValue: file,
              };
            });
          },
          cache: {
            strategy: "stale-while-revalidate",
            ttl: 60 * 60 * 24, // 24 hours
          },
        },
        isVariadic: true,
        filterStrategy: "fuzzy",
        isOptional: true,
        description: "Test files to run",
      },
      options: testParams,
    },
    {
      name: "pm",
      icon,
      description: "Set of utilities for working with Bun's package manager",
      subcommands: [
        {
          name: "scan",
          description:
            "Scan all packages in the lockfile for security vulnerabilities",
        },
        {
          name: "pack",
          description: "Create a tarball of the current workspace",
          options: [
            dryRun("Do everything except writing the tarball to disk"),
            {
              name: "--destination",
              description: "The directory the tarball will be saved in",
              exclusiveOn: ["--filename"],
              args: { name: "dir", template: "folders" },
            },
            {
              name: "--filename",
              description: "The name of the tarball",
              exclusiveOn: ["--destination"],
              args: { name: "name" },
            },
            {
              name: "--ignore-scripts",
              description: "Don't run pre/postpack and prepare scripts",
            },
            {
              name: "--gzip-level",
              description: "Set the gzip compression level (0-9, default 9)",
              args: { name: "level" },
            },
            {
              name: "--quiet",
              description: "Only output the tarball filename",
            },
          ],
        },
        {
          name: "bin",
          description: "Print the path to bin folder",
          options: [globalOption("Print the global path to bin folder")],
        },
        pmLs(["ls", "list"]),
        {
          name: "why",
          description:
            "Show dependency tree explaining why a package is installed",
          args: {
            name: "package",
            filterStrategy: "fuzzy",
            generators: dependenciesGenerator,
          },
          options: [
            {
              name: "--top",
              description:
                "Show only the top dependency tree instead of nested ones",
            },
            {
              name: "--depth",
              description: "Maximum depth of the dependency tree to display",
              args: { name: "number" },
            },
          ],
        },
        {
          name: "diff",
          description:
            "Show what changed between two versions of a package (or vs a folder/tarball)",
          args: {
            name: "spec",
            description:
              "Registry specs, folders or tarballs to compare, then the files to look at",
            isOptional: true,
            isVariadic: true,
            generators: dependenciesGenerator,
          },
          options: [
            {
              name: ["--raw", "--unformatted"],
              description: "Compare bytes as-is; skip the JS/CSS/JSON re-print",
            },
            {
              name: "--minify",
              description:
                "Also fold equivalent syntax (!0/true, quote style, redundant parens) so only meaning is compared",
            },
            {
              name: "--unminify",
              description:
                "Rename short locals in lockstep in every JS file, not just ones that look minified",
            },
            {
              name: ["-w", "--ignore-space"],
              description:
                "Show files that differ only in whitespace as 'whitespace only' instead of hunks",
            },
            {
              name: "--stat",
              description:
                "One line per file with a change count and bar instead of the hunks",
            },
            {
              name: "--name-only",
              description: "Only list the files that differ",
            },
            {
              name: ["-U", "--unified"],
              description: "Lines of context around each change (default 3)",
              args: { name: "n" },
            },
            {
              name: "--diff",
              description:
                "Name a side the way npm diff does; may be given twice",
              isRepeatable: 2,
              args: { name: "spec" },
            },
            json(
              "One JSON document: from/to, per-file status/counts/patch, notes, and totals"
            ),
          ],
        },
        {
          name: "licenses",
          description: "List installed packages grouped by license",
          options: [
            json("Print a JSON object keyed by license"),
            {
              name: "--long",
              description:
                "Also print each package's author, description, and homepage",
            },
            production("Skip devDependencies (same as --omit=dev)"),
            {
              name: ["-D", "--dev"],
              description: "Only list what devDependencies pull in",
            },
            omit("Skip a dependency type, as with bun install"),
            workspaceFilter(
              "Only list dependencies of the matching workspaces"
            ),
          ],
        },
        pmWhoami,
        {
          name: "view",
          description: "View package metadata from the registry (bun info)",
          args: [
            {
              name: "package",
              debounce: true,
              generators: npmSearchGenerator,
              filterStrategy: "fuzzy",
            },
            {
              name: "property",
              isOptional: true,
              isVariadic: true,
            },
          ],
          options: [json()],
        },
        {
          name: "version",
          description:
            "Bump the version in package.json and create a git commit and tag",
          args: {
            name: "increment",
            isOptional: true,
            suggestions: [
              "patch",
              "minor",
              "major",
              "prepatch",
              "preminor",
              "premajor",
              "prerelease",
              "from-git",
            ],
          },
          options: [
            {
              name: "--git-tag-version",
              description: "Create a git commit and tag (false skips them)",
              args: { name: "bool", suggestions: ["true", "false"] },
            },
            {
              name: "--no-git-tag-version",
              description: "Skip creating a git commit and tag",
            },
            {
              name: "--allow-same-version",
              description: "Prevents throwing error if version is the same",
            },
            {
              name: ["-m", "--message"],
              description:
                "Custom commit message, use %s for version substitution",
              args: { name: "message" },
            },
            {
              name: "--preid",
              description: "Prerelease identifier (i.e beta → 1.0.1-beta.0)",
              args: { name: "id" },
            },
            {
              name: ["-f", "--force"],
              description: "Bypass dirty git history check",
            },
            dryRun(
              "Print the new version without writing, running scripts, or tagging"
            ),
          ],
        },
        {
          name: "pkg",
          description: "Manage data in package.json",
          subcommands: [
            {
              name: "get",
              description: "Get properties from package.json",
              args: { name: "key", isOptional: true, isVariadic: true },
            },
            {
              name: "set",
              description: "Set properties in package.json",
              args: { name: "key=value", isVariadic: true },
              options: [
                json("Parse values as JSON"),
                dryRun(
                  "Print the resulting package.json instead of writing it"
                ),
              ],
            },
            {
              name: "delete",
              description: "Delete properties from package.json",
              args: { name: "key", isVariadic: true },
              options: [
                dryRun(
                  "Print the resulting package.json instead of writing it"
                ),
              ],
            },
            {
              name: "fix",
              description: "Auto-correct common package.json errors",
              options: [
                dryRun(
                  "Print the resulting package.json instead of writing it"
                ),
              ],
            },
          ],
        },
        {
          name: "hash",
          description: "Generate & print the hash of the current lockfile",
        },
        {
          name: "hash-string",
          description: "Print the string used to hash the lockfile",
        },
        {
          name: "hash-print",
          description: "Print the hash stored in the current lockfile",
        },
        {
          name: "cache",
          description: "Print the path to the cache folder",
          subcommands: [
            {
              name: "rm",
              description: "Clear the cache",
              options: [
                dryRun("Print what would be deleted without deleting anything"),
              ],
            },
            {
              name: "prune",
              description: "Remove the packages that are older than 30 days",
              options: [
                {
                  name: "--max-age",
                  description: "Age threshold in days (default 30)",
                  args: { name: "days" },
                },
                dryRun("Print what would be removed without deleting anything"),
              ],
            },
            {
              name: "pack",
              description:
                "Save the cache entries this lockfile needs as one file (for CI caches)",
              args: { name: "file", template: "filepaths" },
              options: [
                dryRun("Read the cache and print what would be packed"),
              ],
            },
            {
              name: "unpack",
              description:
                "Restore cache entries from a file written by bun pm cache pack",
              args: { name: "file", template: "filepaths" },
              options: [dryRun("Check the pack and leave the cache as it is")],
            },
          ],
        },
        {
          name: "fetch",
          description:
            "Download all dependencies into the cache without installing",
          options: [
            globalOption(
              "Fetch the dependencies of globally installed packages"
            ),
            dryRun(
              "Print how many packages are missing from the cache without downloading them"
            ),
            {
              name: "--os",
              description: "Also fetch packages for this operating system",
              isRepeatable: true,
              args: {
                name: "os",
                suggestions: ["linux", "darwin", "win32", "*"],
              },
            },
            {
              name: "--cpu",
              description: "Also fetch packages for this CPU architecture",
              isRepeatable: true,
              args: { name: "arch", suggestions: ["x64", "arm64", "*"] },
            },
          ],
        },
        {
          name: "migrate",
          description:
            "Migrate another package manager's lockfile without installing anything",
          options: [
            dryRun(
              "Run the migration without writing bun.lock or package.json"
            ),
          ],
        },
        {
          name: "untrusted",
          description: "Print current untrusted dependencies with scripts",
        },
        {
          name: "trust",
          description:
            "Run scripts for untrusted dependencies and add to `trustedDependencies`",
          args: { name: "names", isOptional: true, isVariadic: true },
          options: [
            {
              name: "--all",
              description: "Trust all untrusted dependencies",
            },
            dryRun(
              "Print the scripts that would run, without running them or saving"
            ),
          ],
        },
        {
          name: "default-trusted",
          description: "Print the default trusted dependencies list",
        },
      ],
    },
    {
      ...pmLs("list"),
      icon: "📦",
      description: "List the tree of installed dependencies (bun pm ls)",
    },
    {
      name: "completions",
      icon,
      description: "Install shell completions",
    },
    {
      name: "discord",
      icon: "fig://icon?type=discord",
      description: "Open bun's Discord server",
    },
    {
      name: "help",
      description: "Print the help menu",
      icon,
    },
    {
      name: "x",
      icon,
      description:
        "Execute a package binary (CLI), installing if needed (bunx)",
      loadSpec: "bunx",
    },
    {
      name: "repl",
      icon,
      description: "Start a REPL session with Bun",
      options: [
        {
          name: ["-e", "--eval"],
          description: "Evaluate a script with REPL semantics and exit",
          args: { name: "script" },
        },
        {
          name: ["-p", "--print"],
          description:
            "Evaluate a script with REPL semantics and print the result",
          args: { name: "script" },
        },
      ],
    },
    {
      name: "init",
      icon,
      description: "Start an empty Bun project from a built-in template",
      args: {
        name: "folder",
        isOptional: true,
        template: "folders",
      },
      options: [
        {
          name: ["-y", "--yes"],
          description: "Accept all default options",
        },
        {
          name: ["-m", "--minimal"],
          description: "Only initialize type definitions",
        },
        {
          name: ["-r", "--react"],
          description:
            "Initialize a React project, optionally with TailwindCSS or @shadcn/ui and TailwindCSS",
          requiresSeparator: true,
          args: {
            name: "preset",
            isOptional: true,
            suggestions: ["tailwind", "shadcn"],
          },
        },
        {
          name: ["-h", "--help"],
          description: "Print this menu",
        },
      ],
    },
  ],
};

export default spec;
