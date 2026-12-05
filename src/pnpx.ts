// pnpx v12.26.0 (pnpm npm package, latest dist-tag, 2026-12-04). pnpx is an alias of `pnpm dlx` (the package also ships it as `pnx`). Source: `pnpm dlx --help`
// of the @pnpm/exe.linux-x64 12.26.0 binary, pnpm/pnpm tag v12.26.0 pnpm/crates/cli/src/cli_args/dlx.rs (DlxArgs), cli_command.rs (global options),
// config_overrides/tokens.rs (BARE_SETTING_FLAGS), shorthands.rs, and CHANGELOG.md 12.22.0 to 12.26.0.
// Left out on purpose: the workspace and recursive-run global options every pnpm command accepts (--filter, --recursive, --ignore-workspace, --stream, ...),
// which do not apply to dlx, and the generic `--<setting>` / `--config.<key>=<value>` overrides other than those the changelog documents for dlx.
// The old npx-style options (--cache, --call, --shell, --always-spawn, --no-install, ...) are rejected by `pnpm dlx`.
import { npxSuggestions } from "./npx";
import { npmSearchGenerator } from "./npm";

const archOption = (
  name: string,
  description: string,
  suggestions?: string[]
): Fig.Option => ({
  name,
  description,
  isRepeatable: true,
  args: {
    name: name.slice(2),
    ...(suggestions && { suggestions }),
  },
});

const completionSpec: Fig.Spec = {
  name: "pnpx",
  description: "Run a package in a temporary environment",
  args: {
    name: "command",
    isCommand: true,
    description: "The command to run, followed by its arguments",
    generators: npmSearchGenerator,
    debounce: true,
    suggestions: [...npxSuggestions],
  },
  options: [
    {
      name: "--package",
      description: "The package to install before running the command",
      isRepeatable: true,
      args: {
        name: "package",
        generators: npmSearchGenerator,
        debounce: true,
      },
    },
    {
      name: ["-c", "--shell-mode"],
      description:
        "Run the command inside of a shell. Uses /bin/sh on UNIX and cmd.exe on Windows",
    },
    {
      name: "--allow-build",
      description:
        "Package names allowed to run lifecycle (build) scripts during the dlx install. Prefix a name with ! to deny its scripts instead. Repeat or comma-separate for multiple",
      isRepeatable: true,
      args: { name: "package" },
    },
    {
      name: "--ignore-scripts",
      description: "Skip lifecycle (build) scripts during the dlx install",
    },
    {
      name: "--minimum-release-age",
      description:
        "Only install versions published at least this many minutes ago, for this run",
      args: { name: "minutes" },
    },
    {
      name: "--minimum-release-age-exclude",
      description: "Packages exempt from --minimum-release-age, for this run",
      args: { name: "pattern" },
    },
    archOption(
      "--cpu",
      "CPU architectures whose platform-tagged optional dependencies the dlx install should keep. Repeat or comma-separate for multiple"
    ),
    archOption(
      "--os",
      "Operating systems whose platform-tagged optional dependencies the dlx install should keep"
    ),
    archOption(
      "--libc",
      "Libc families whose platform-tagged optional dependencies the dlx install should keep",
      ["glibc", "musl"]
    ),
    {
      name: ["-C", "--dir"],
      description:
        "Run as if pnpm was started in <path> instead of the current working directory",
      args: {
        name: "path",
        template: "folders",
      },
    },
    {
      name: "--env-file",
      description:
        "Load environment variables from a dotenv-style file before running",
      isRepeatable: true,
      args: {
        name: "path",
        template: "filepaths",
      },
    },
    {
      name: "--registry",
      description:
        "Base URL of the npm registry to resolve and fetch packages from",
      args: { name: "url" },
    },
    {
      name: "--https-proxy",
      description: "Proxy for HTTPS registry and tarball requests",
      args: { name: "url" },
    },
    {
      name: "--http-proxy",
      description: "Proxy for HTTP registry and tarball requests",
      args: { name: "url" },
    },
    {
      name: "--no-proxy",
      description: "Hosts that bypass configured proxies",
      args: { name: "hosts" },
    },
    {
      name: ["--npmrc-auth-file", "--userconfig"],
      description:
        "Path to an .npmrc to read auth settings from, overriding the default ~/.npmrc",
      args: {
        name: "path",
        template: "filepaths",
      },
    },
    {
      name: "--store-dir",
      description: "Directory in which the package store is created",
      args: {
        name: "dir",
        template: "folders",
      },
    },
    {
      name: "--state-dir",
      description: "Directory in which pnpm persists machine-local state",
      args: {
        name: "dir",
        template: "folders",
      },
    },
    {
      name: "--color",
      description: "Force colored output",
      requiresSeparator: true,
      args: {
        name: "when",
        isOptional: true,
        suggestions: ["always", "auto", "never"],
      },
    },
    {
      name: "--reporter",
      description: "Reporter output format",
      args: {
        name: "reporter",
        suggestions: ["default", "append-only", "ndjson", "silent"],
      },
    },
    {
      name: ["-s", "--silent"],
      description: "Same as --reporter=silent",
    },
    {
      name: "--loglevel",
      description: "What level of logs to print",
      args: {
        name: "level",
        suggestions: ["silent", "error", "warn", "info", "debug"],
      },
    },
    {
      name: "--no-progress",
      description: "Disable dependency and download progress output",
    },
    {
      name: "--use-stderr",
      description:
        "Divert the reporter's output to stderr, leaving stdout for the command's own result",
    },
    {
      name: ["-y", "--yes"],
      description: "Automatically answer yes to prompts",
    },
    {
      name: ["-v", "--version"],
      description: "Print the pnpm version",
    },
    {
      name: ["-h", "--help"],
      description: "Print help",
    },
  ],
};

export default completionSpec;
