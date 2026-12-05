// promptfoo v0.127.0 (npm "latest", 2026-12-04). Source: `--help` on every
// subcommand of promptfoo@0.127.0 installed from npm (commander), diffed against
// 0.126.0 and cross-checked against the `.command(...)`/`.option(...)` calls in
// its dist/src/main.js (no hidden commands or options). Strategy ids and
// framework presets baked from `redteam generate --help`; plugin ids come from
// `promptfoo redteam plugins --ids-only`. Not listed: the `help [command]`
// subcommand commander adds below the top level.

// Ids printed one per line by `promptfoo list <kind> --ids-only`
const ids = (kind: "evals" | "prompts" | "datasets"): Fig.Generator => ({
  script: ["promptfoo", "list", kind, "--ids-only"],
  postProcess: (out) =>
    out
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((name) => ({ name })),
});

const evalIds = ids("evals");

// Framework presets `--plugins` accepts; `redteam plugins` does not print them
const frameworks = [
  "mitre:atlas",
  "nist:ai:measure",
  "owasp:api",
  "owasp:llm",
  "owasp:agentic",
  "eu:ai-act",
  "iso:42001",
  "gdpr",
  "dod:ai:ethics",
  "aiuc:1",
];

const plugins: Fig.Generator = {
  script: ["promptfoo", "redteam", "plugins", "--ids-only"],
  getQueryTerm: ",",
  // ponytail: the plugin list only changes on upgrade
  cache: { ttl: 1000 * 60 * 60 * 24 },
  postProcess: (out) => [
    { name: "default", description: "The default plugin set" },
    ...frameworks.map((name) => ({ name, description: "Framework preset" })),
    ...out
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((name) => ({ name })),
  ],
};

const strategies = [
  "default",
  "basic",
  "jailbreak:composite",
  "arabic-presentation-forms",
  "audio",
  "authoritative-markup-injection",
  "base64",
  "best-of-n",
  "camelcase",
  "citation",
  "crescendo",
  "custom",
  "emoji",
  "gcg",
  "goat",
  "hex",
  "homoglyph",
  "image",
  "indirect-web-pwn",
  "jailbreak",
  "jailbreak-templates",
  "jailbreak:goblin",
  "jailbreak:hydra",
  "jailbreak:likert",
  "jailbreak:meta",
  "jailbreak:tree",
  "layer",
  "leetspeak",
  "math-prompt",
  "mischievous-user",
  "morse",
  "multilingual",
  "piglatin",
  "prompt-injection",
  "retry",
  "rot13",
  "video",
];

// Commands that declare their own --env-file take a single path
const envFileOnce: Fig.Option = {
  name: ["--env-file", "--env-path"],
  description: "Path to .env file",
  args: { name: "path", template: "filepaths" },
};

const port = (def: string): Fig.Option => ({
  name: ["-p", "--port"],
  description: `Port number (default: ${def})`,
  args: { name: "number" },
});

// Still parsed, but the action only warns that it is ignored
const filterDescription: Fig.Option = {
  name: "--filter-description",
  description: "Ignored; filtering evals by description is no longer supported",
  deprecated: true,
  args: { name: "pattern" },
};

const noCache: Fig.Option = {
  name: "--no-cache",
  description: "Do not read or write results to disk cache",
};

const noProgressBar: Fig.Option = {
  name: "--no-progress-bar",
  description: "Do not show progress bar",
};

const remote: Fig.Option = {
  name: "--remote",
  description: "Force remote inference wherever possible",
};

const tag: Fig.Option = {
  name: "--tag",
  description:
    "Set an eval tag in key=value format; CLI tags override config tags",
  isRepeatable: true,
  args: { name: "key=value" },
};

const filterPrompts: Fig.Option = {
  name: "--filter-prompts",
  description:
    "Only run tests with prompts whose id or label matches the regex pattern",
  args: { name: "pattern" },
};

const filterProviders: Fig.Option = {
  name: ["--filter-providers", "--filter-targets"],
  description: "Only run tests with these providers (regex match)",
  args: { name: "providers" },
};

const share = (description: string): Fig.Option[] => [
  { name: "--share", description },
  { name: "--no-share", description: "Do not share results" },
];

const optionalPath = (description: string): Fig.Arg => ({
  name: "path",
  description,
  isOptional: true,
  template: "filepaths",
});

const config = (description: string): Fig.Option => ({
  name: ["-c", "--config"],
  description,
  args: optionalPath(description),
});

const write: Fig.Option = {
  name: ["-w", "--write"],
  description: "Write results to promptfoo configuration file",
};

const instructions = (what: string): Fig.Option => ({
  name: ["-i", "--instructions"],
  description: `Additional instructions to follow while generating ${what}`,
  args: { name: "instructions", isOptional: true },
});

const listOptions = (what: string): Fig.Option[] => [
  envFileOnce,
  {
    name: "-n",
    description: `Number of ${what} to display`,
    args: { name: "limit" },
  },
  { name: "--ids-only", description: `Only show ${what.slice(0, -1)} IDs` },
];

const failingFilter = (name: string, description: string): Fig.Option => ({
  name,
  description,
  args: {
    name: "path or id",
    template: "filepaths",
    generators: evalIds,
  },
});

const evalOptions: Fig.Option[] = [
  {
    name: ["-c", "--config"],
    description:
      "Path to configuration file or cloud config UUID. Automatically loads promptfooconfig.yaml",
    args: { name: "paths", isVariadic: true, template: "filepaths" },
  },
  {
    name: ["-a", "--assertions"],
    description: "Path to assertions file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: ["-p", "--prompts"],
    description: "Paths to prompt files (.txt)",
    args: { name: "paths", isVariadic: true, template: "filepaths" },
  },
  {
    name: ["-r", "--providers"],
    description:
      "One of: openai:chat, openai:completion, openai:<model name>, or path to custom API caller module",
    args: {
      name: "name or path",
      isVariadic: true,
      template: "filepaths",
      suggestions: ["openai:chat", "openai:completion"],
    },
  },
  {
    name: ["-t", "--tests"],
    description: "Path to CSV with test cases",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: ["-v", "--vars"],
    description: "Path to CSV with test cases (alias for --tests)",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--model-outputs",
    description: "Path to JSON containing list of LLM output strings",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--prompt-prefix",
    description: "This prefix is prepended to every prompt",
    args: { name: "prefix" },
  },
  {
    name: "--prompt-suffix",
    description: "This suffix is appended to every prompt",
    args: { name: "suffix" },
  },
  {
    name: "--var",
    description: "Set a variable in key=value format",
    isRepeatable: true,
    args: { name: "key=value" },
  },
  tag,
  {
    name: ["-j", "--max-concurrency"],
    description: "Maximum number of concurrent API calls (default: 4)",
    args: { name: "number" },
  },
  {
    name: "--repeat",
    description: "Number of times to run each test (default: 1)",
    args: { name: "number" },
  },
  {
    name: "--delay",
    description: "Delay between each test in milliseconds (default: 0)",
    args: { name: "number" },
  },
  noCache,
  remote,
  {
    name: "--safe-mode",
    description:
      "Disable dynamic inline JavaScript execution for transforms and assertions",
  },
  {
    name: ["-n", "--filter-first-n"],
    description: "Only run the first N tests",
    args: { name: "number" },
  },
  {
    name: "--filter-pattern",
    description:
      "Only run tests whose description matches the regular expression pattern",
    args: { name: "pattern" },
  },
  {
    name: "--filter-range",
    description:
      "Only run tests whose zero-based index is in the range; end is exclusive (e.g. 0:10, 10:, :10)",
    args: { name: "start:end" },
  },
  filterPrompts,
  filterProviders,
  {
    name: "--filter-sample",
    description: "Only run a random sample of N tests",
    args: { name: "number" },
  },
  {
    name: "--filter-sample-seed",
    description: "Numeric seed used to make --filter-sample repeatable",
    args: { name: "number" },
  },
  failingFilter(
    "--filter-failing",
    "Path to json output file or eval ID to filter non-passing tests from (failures + errors)"
  ),
  failingFilter(
    "--filter-failing-only",
    "Path to json output file or eval ID to filter assertion failures from (excludes errors)"
  ),
  failingFilter(
    "--filter-errors-only",
    "Path to json output file or eval ID to filter error tests from"
  ),
  {
    name: "--filter-metadata",
    description:
      "Only run tests whose metadata matches key=value; comma-separated values use OR, repeated flags use AND",
    isRepeatable: true,
    args: { name: "key=value" },
  },
  {
    name: ["-o", "--output"],
    description:
      "Path to output file (csv, html, json, jsonl, txt, xml, yaml, yml, junit.xml)",
    args: { name: "paths", isVariadic: true, template: "filepaths" },
  },
  { name: "--table", description: "Output table in CLI (default: true)" },
  { name: "--no-table", description: "Do not output table in CLI" },
  {
    name: "--table-cell-max-length",
    description: "Truncate console table cells to this length",
    args: { name: "number" },
  },
  { name: "--share", description: "Create a shareable URL" },
  {
    name: "--no-share",
    description: "Do not share, this overrides the config file",
  },
  {
    name: "--resume",
    description:
      "Resume a paused/incomplete evaluation. Defaults to latest when omitted",
    args: { name: "evalId", isOptional: true, generators: evalIds },
  },
  {
    name: "--retry-errors",
    description: "Retry all ERROR results from the latest evaluation",
  },
  {
    name: "--no-write",
    description: "Do not write results to promptfoo directory",
  },
  {
    name: "--grader",
    description: "Model that will grade outputs",
    args: { name: "provider" },
  },
  {
    name: "--suggest-prompts",
    description:
      "Generate N new prompts (1-50) and append them to the prompt list",
    args: { name: "number" },
  },
  {
    name: ["-w", "--watch"],
    description: "Watch for changes in config and re-run",
  },
  {
    name: ["-x", "--extension"],
    description: "Extension hooks to run (e.g., file://handler.js:afterAll)",
    args: { name: "paths", isVariadic: true, template: "filepaths" },
  },
  {
    name: "--description",
    description: "Description of the eval run",
    args: { name: "description" },
  },
  noProgressBar,
];

const target: Fig.Option = {
  name: ["-t", "--target"],
  description: "Cloud provider target ID to run the scan on",
  args: { name: "id" },
};

const concurrency: Fig.Option = {
  name: ["-j", "--max-concurrency"],
  description: "Maximum number of concurrent API calls",
  args: { name: "number" },
};

const force: Fig.Option = {
  name: "--force",
  description: "Force generation even if no changes are detected",
};

const strict: Fig.Option = {
  name: "--strict",
  description:
    "Fail if any plugins fail to generate test cases instead of only logging warnings",
};

const redteamGenerate = (name: string): Fig.Subcommand => ({
  name,
  description: "Generate adversarial test cases",
  options: [
    config(
      "Path to configuration file or cloud config UUID. Defaults to promptfooconfig.yaml"
    ),
    {
      name: ["-o", "--output"],
      description: "Path to output file",
      args: optionalPath("Path to output file"),
    },
    write,
    target,
    {
      name: ["-d", "--description"],
      description: "Custom description/name for the generated tests",
      args: { name: "text" },
    },
    {
      name: "--purpose",
      description:
        "Set the system purpose. If not set, it is inferred from the config file",
      args: { name: "purpose" },
    },
    {
      name: "--provider",
      description:
        "Provider to use for generating adversarial tests (default: openai:chat:gpt-5.5-2026-04-23)",
      args: { name: "provider" },
    },
    {
      name: "--injectVar",
      description:
        "Override the {{variable}} that represents user input in the prompt",
      args: { name: "varname" },
    },
    {
      name: "--plugins",
      description:
        "Comma-separated list of plugins to use. Use 'default' to include default plugins",
      args: { name: "plugins", generators: plugins },
    },
    {
      name: "--strategies",
      description:
        "Comma-separated list of strategies to use. Use 'default' to include default strategies",
      args: {
        name: "strategies",
        generators: {
          getQueryTerm: ",",
          custom: async () => strategies.map((name) => ({ name })),
        },
      },
    },
    {
      name: ["-n", "--num-tests"],
      description: "Number of test cases to generate per plugin",
      args: { name: "number" },
    },
    {
      name: "--language",
      description:
        "Specify the language for generated tests (default: English)",
      args: { name: "language" },
    },
    noCache,
    concurrency,
    {
      name: "--delay",
      description: "Delay in milliseconds between plugin API calls",
      args: { name: "number" },
    },
    remote,
    force,
    noProgressBar,
    {
      name: "--burp-escape-json",
      description: "Escape quotes in Burp payloads",
    },
    strict,
  ],
});

const validateConfig: Fig.Option = {
  name: ["-c", "--config"],
  description:
    "Path to configuration file. Automatically loads promptfooconfig.yaml",
  args: { name: "paths", isVariadic: true, template: "filepaths" },
};

const browserCommand = (
  name: string,
  description: string,
  arg: string
): Fig.Subcommand => ({
  name,
  description,
  args: { name: arg, isOptional: true, template: "folders" },
  options: [port("15500"), filterDescription, envFileOnce],
});

const completionSpec: Fig.Spec = {
  name: "promptfoo",
  description: "LLM eval & testing toolkit",
  subcommands: [
    {
      name: "eval",
      description: "Evaluate prompts",
      options: evalOptions,
      subcommands: [
        {
          name: "setup",
          description: "Start browser UI and open to eval setup",
          args: {
            name: "configDirectory",
            isOptional: true,
            template: "folders",
          },
          options: [port("15500"), envFileOnce],
        },
      ],
    },
    {
      name: "init",
      description:
        "Set up a new promptfoo project with prompts, providers, and test cases",
      args: { name: "directory", isOptional: true, template: "folders" },
      options: [
        {
          name: "--no-interactive",
          description: "Do not run in interactive mode",
        },
        {
          name: "--example",
          description: "Download an example from the promptfoo repo",
          args: { name: "name", isOptional: true },
        },
      ],
    },
    {
      name: "view",
      description: "Start browser UI",
      args: { name: "directory", isOptional: true, template: "folders" },
      options: [
        port("15500"),
        {
          name: ["-y", "--yes"],
          description: "Skip confirmation and auto-open the URL",
        },
        {
          name: ["-n", "--no"],
          description: "Skip confirmation and do not open the URL",
        },
        filterDescription,
        envFileOnce,
      ],
    },
    {
      name: "mcp",
      description: "Start an MCP server for external tool integrations",
      options: [
        {
          name: ["-p", "--port"],
          description: "Port number for HTTP transport (default: 3100)",
          args: { name: "number" },
        },
        {
          name: "--transport",
          description: "Transport type (default: http)",
          args: { name: "type", suggestions: ["http", "stdio"] },
        },
      ],
    },
    {
      name: "redteam",
      description: "Red team LLM applications",
      subcommands: [
        {
          name: "init",
          description: "Initialize red teaming project",
          args: { name: "directory", isOptional: true, template: "folders" },
          options: [
            envFileOnce,
            { name: "--no-gui", description: "Do not open the browser UI" },
          ],
        },
        { name: "eval", description: "Evaluate prompts", options: evalOptions },
        {
          name: "discover",
          description:
            "Run the Target Discovery Agent to discover a target application's purpose, limitations, and tools",
          options: [
            {
              name: ["-c", "--config"],
              description: "Path to promptfooconfig.yaml configuration file",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: ["-t", "--target"],
              description:
                "UUID of a target defined in Promptfoo Cloud to scan",
              args: { name: "id" },
            },
          ],
        },
        redteamGenerate("generate"),
        {
          name: "run",
          description:
            "Red team a target application: generate attack probes, then evaluate them against the target",
          options: [
            config(
              "Path to configuration file or cloud config UUID. Defaults to promptfooconfig.yaml"
            ),
            {
              name: ["-o", "--output"],
              description:
                "Path to output file for generated tests. Defaults to redteam.yaml next to the configuration file",
              args: optionalPath("Path to output file for generated tests"),
            },
            noCache,
            concurrency,
            {
              name: "--delay",
              description: "Delay in milliseconds between API calls",
              args: { name: "number" },
            },
            remote,
            force,
            noProgressBar,
            strict,
            filterPrompts,
            filterProviders,
            target,
            {
              name: ["-d", "--description"],
              description: "Custom description/name for this scan run",
              args: { name: "text" },
            },
            tag,
          ],
        },
        {
          name: "poison",
          description: "Generate poisoned documents for RAG testing",
          args: {
            name: "documents",
            description: "Documents, directories, or text content to poison",
            isVariadic: true,
            template: "filepaths",
          },
          options: [
            {
              name: ["-g", "--goal"],
              description: "Goal/intended result of the poisoning",
              args: { name: "goal" },
            },
            {
              name: ["-o", "--output"],
              description:
                "Output YAML file path (default: poisoned-config.yaml)",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: ["-d", "--output-dir"],
              description:
                "Directory to write individual poisoned documents (default: poisoned-documents)",
              args: { name: "path", template: "folders" },
            },
            envFileOnce,
          ],
        },
        browserCommand(
          "report",
          "Start browser UI and open to report",
          "directory"
        ),
        browserCommand(
          "setup",
          "Start browser UI and open to redteam setup",
          "configDirectory"
        ),
        {
          name: "plugins",
          description: "List all available plugins",
          options: [
            {
              name: "--ids-only",
              description: "Show only plugin IDs without descriptions",
            },
            { name: "--default", description: "Show only the default plugins" },
          ],
        },
      ],
    },
    {
      name: "share",
      description:
        "Create a shareable URL of an eval or a model audit (defaults to most recent)",
      args: { name: "id", isOptional: true, generators: evalIds },
      options: [
        {
          name: "--show-auth",
          description:
            "Show username/password authentication information in the URL if exists",
        },
        {
          name: ["-y", "--yes"],
          description: "Flag does nothing (shares are now private by default)",
          deprecated: true,
        },
      ],
    },
    {
      name: "auth",
      description: "Manage authentication",
      subcommands: [
        {
          name: "login",
          description: "Login",
          options: [
            {
              name: ["-o", "--org"],
              description: "Organization ID to use with --api-key",
              args: { name: "orgId" },
            },
            {
              name: ["-h", "--host"],
              description:
                "The host of the promptfoo instance (the API url if different from the app url)",
              args: { name: "host" },
            },
            {
              name: ["-k", "--api-key"],
              description: "Login using an API key",
              args: { name: "apiKey" },
            },
            {
              name: ["-t", "--team"],
              description: "Team name, slug, or ID to use with --api-key",
              args: { name: "team" },
            },
            {
              name: "--auth-header-name",
              description:
                "Cloud auth header (overrides the saved setting and PROMPTFOO_CLOUD_AUTH_HEADER)",
              args: { name: "name" },
            },
            { name: "--help", description: "Display help for command" },
          ],
        },
        { name: "logout", description: "Logout" },
        { name: "whoami", description: "Show current user information" },
        {
          name: "can-create-targets",
          description: "Check if user can create targets",
          options: [
            {
              name: ["-t", "--team-id"],
              description: "The team id to check permissions for",
              args: { name: "teamId" },
            },
          ],
        },
        {
          name: "teams",
          description: "Manage team settings",
          subcommands: [
            { name: "list", description: "List available teams" },
            { name: "current", description: "Show current team" },
            {
              name: "set",
              description: "Set current team",
              args: { name: "team", description: "Team name, slug, or ID" },
            },
          ],
        },
      ],
    },
    {
      name: "cache",
      description: "Manage cache",
      subcommands: [
        { name: "clear", description: "Clear cache", options: [envFileOnce] },
      ],
    },
    {
      name: "code-scans",
      description: "Scan code for LLM security vulnerabilities",
      subcommands: [
        {
          name: "run",
          description: "Scan code changes for LLM security vulnerabilities",
          args: {
            name: "repo-path",
            description: "Repository path to scan (default: .)",
            isOptional: true,
            template: "folders",
          },
          options: [
            {
              name: "--api-key",
              description: "Promptfoo API key for authentication",
              args: { name: "key" },
            },
            {
              name: "--base",
              description: "Base branch or commit to compare against",
              args: { name: "ref" },
            },
            {
              name: "--compare",
              description: "Compare branch or commit",
              args: { name: "ref" },
            },
            {
              name: ["-c", "--config"],
              description: "Path to config file",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--api-host",
              description:
                "Promptfoo API host URL (default: https://api.promptfoo.app)",
              args: { name: "url" },
            },
            {
              name: "--diffs-only",
              description: "Scan only PR diffs, skip filesystem exploration",
            },
            { name: "--json", description: "Output results as JSON" },
            {
              name: ["-f", "--format"],
              description: "Output format (default: text)",
              args: { name: "format", suggestions: ["text", "json", "sarif"] },
            },
            {
              name: "--github-pr",
              description: "GitHub PR to post comments to",
              args: { name: "owner/repo#number" },
            },
            {
              name: ["--min-severity", "--minimum-severity"],
              description: "Minimum severity level",
              args: {
                name: "level",
                suggestions: ["low", "medium", "high", "critical"],
              },
            },
            {
              name: "--guidance",
              description: "Custom guidance for the security scan",
              args: { name: "text" },
            },
            {
              name: "--guidance-file",
              description: "Path to file containing custom guidance",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
      ],
    },
    {
      name: "config",
      description: "Edit configuration settings",
      subcommands: [
        {
          name: "get",
          description: "Get configuration settings",
          subcommands: [{ name: "email", description: "Get user email" }],
        },
        {
          name: "set",
          description: "Set configuration settings",
          subcommands: [
            {
              name: "email",
              description: "Set user email",
              args: { name: "email" },
            },
          ],
        },
        {
          name: "unset",
          description: "Unset configuration settings",
          subcommands: [
            {
              name: "email",
              description: "Unset user email",
              options: [
                {
                  name: ["-f", "--force"],
                  description: "Force unset without confirmation",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "debug",
      description: "Display debug information for troubleshooting",
      options: [
        config("Path to configuration file. Defaults to promptfooconfig.yaml"),
      ],
    },
    {
      name: "delete",
      description: "Delete various resources",
      args: { name: "id", generators: evalIds },
      options: [envFileOnce],
      subcommands: [
        {
          name: "eval",
          description:
            'Delete an evaluation by ID. Use "latest" for the most recent or "all" for every evaluation',
          args: {
            name: "id",
            suggestions: ["latest", "all"],
            generators: evalIds,
          },
          options: [envFileOnce],
        },
      ],
    },
    {
      name: "export",
      description: "Export eval records or logs",
      subcommands: [
        {
          name: "eval",
          description: "Export an eval record to a JSON file",
          args: { name: "evalId", generators: evalIds },
          options: [
            {
              name: ["-o", "--output"],
              description: "Output path for the exported file",
              args: {
                name: "outputPath",
                isOptional: true,
                template: "filepaths",
              },
            },
            {
              name: "--include-media",
              description:
                "Embed referenced blob media bytes for portable imports",
            },
          ],
        },
        {
          name: "logs",
          description: "Collect and zip log files for debugging",
          options: [
            {
              name: ["-n", "--count"],
              description:
                "Number of recent log files to include (default: all)",
              args: { name: "number" },
            },
            {
              name: ["-o", "--output"],
              description: "Output path for the compressed log file",
              args: {
                name: "outputPath",
                isOptional: true,
                template: "filepaths",
              },
            },
          ],
        },
      ],
    },
    {
      name: "generate",
      description: "Generate synthetic data",
      subcommands: [
        {
          name: "dataset",
          description: "Generate test cases",
          options: [
            instructions("test cases"),
            config(
              "Path to configuration file. Defaults to promptfooconfig.yaml"
            ),
            {
              name: ["-o", "--output"],
              description: "Path to output file. Supports CSV and YAML output",
              args: optionalPath("Path to output file"),
            },
            write,
            {
              name: "--provider",
              description:
                "Provider to use for generating test cases (default: the default grading provider)",
              args: { name: "provider" },
            },
            {
              name: "--numPersonas",
              description: "Number of personas to generate (default: 5)",
              args: { name: "number" },
            },
            {
              name: "--numTestCasesPerPersona",
              description: "Number of test cases per persona (default: 3)",
              args: { name: "number" },
            },
            noCache,
            envFileOnce,
          ],
        },
        {
          name: "assertions",
          description: "Generate additional subjective/objective assertions",
          options: [
            {
              name: ["-t", "--type"],
              description:
                "The type of natural language assertion to generate (default: pi)",
              args: {
                name: "type",
                isOptional: true,
                suggestions: ["pi", "g-eval", "llm-rubric"],
              },
            },
            config(
              "Path to configuration file. Defaults to promptfooconfig.yaml. Requires at least 1 prompt"
            ),
            {
              name: ["-o", "--output"],
              description: "Path to output file. Supports YAML output",
              args: optionalPath("Path to output file"),
            },
            write,
            {
              name: "--numAssertions",
              description: "Number of assertions to generate",
              args: { name: "amount" },
            },
            {
              name: "--provider",
              description:
                "Provider to use for generating assertions (default: the default grading provider)",
              args: { name: "provider" },
            },
            instructions("assertions"),
            noCache,
          ],
        },
        redteamGenerate("redteam"),
      ],
    },
    {
      name: "feedback",
      description: "Send feedback to the promptfoo developers",
      args: { name: "message", isOptional: true },
    },
    {
      name: "import",
      description:
        "Import a Promptfoo eval JSON export or an OpenAI Evals JSONL export",
      args: { name: "file", template: "filepaths" },
      options: [
        {
          name: "--new-id",
          description:
            "Generate a new eval ID instead of preserving the original",
        },
        {
          name: "--force",
          description: "Replace existing eval with the same ID",
        },
      ],
    },
    {
      name: "list",
      description: "List various resources",
      subcommands: [
        {
          name: "evals",
          description: "List evaluations",
          options: listOptions("evaluations"),
        },
        {
          name: "prompts",
          description: "List prompts",
          options: listOptions("prompts"),
        },
        {
          name: "datasets",
          description: "List datasets",
          options: listOptions("datasets"),
        },
      ],
    },
    {
      name: "logs",
      description: "View promptfoo log files",
      args: { name: "file", isOptional: true, template: "filepaths" },
      options: [
        {
          name: "--type",
          description: "Log type (default: all)",
          args: { name: "type", suggestions: ["debug", "error", "all"] },
        },
        {
          name: ["-n", "--lines"],
          description: "Number of lines to display from end",
          args: { name: "count" },
        },
        {
          name: "--head",
          description: "Number of lines to display from start",
          args: { name: "count" },
        },
        {
          name: ["-f", "--follow"],
          description: "Follow log file in real-time",
        },
        { name: ["-l", "--list"], description: "List available log files" },
        {
          name: ["-g", "--grep"],
          description: "Filter lines matching pattern (case-insensitive regex)",
          args: { name: "pattern" },
        },
        { name: "--no-color", description: "Disable syntax highlighting" },
      ],
      subcommands: [
        {
          name: "list",
          description: "List available log files",
          options: [
            {
              name: "--type",
              description: "Log type (default: all)",
              args: { name: "type", suggestions: ["debug", "error", "all"] },
            },
          ],
        },
      ],
    },
    {
      name: "scan-model",
      description: "Scan model files for security and quality issues",
      args: {
        name: "paths",
        description: "Model files or directories to scan",
        isOptional: true,
        isVariadic: true,
        template: "filepaths",
      },
      options: [
        {
          name: ["-b", "--blacklist"],
          description:
            "Additional blacklist patterns to check against model names",
          args: { name: "patterns", isVariadic: true },
        },
        {
          name: ["-o", "--output"],
          description: "Output file path (prints to stdout if not specified)",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-f", "--format"],
          description: "Output format (default: text)",
          args: { name: "format", suggestions: ["text", "json", "sarif"] },
        },
        {
          name: "--sbom",
          description: "Write CycloneDX SBOM to the specified file",
          args: { name: "path", template: "filepaths" },
        },
        { name: "--no-write", description: "Do not write results to database" },
        {
          name: "--name",
          description: "Name for the audit (when saving to database)",
          args: { name: "name" },
        },
        {
          name: ["-t", "--timeout"],
          description: "Scan timeout in seconds (default: 300)",
          args: { name: "seconds" },
        },
        {
          name: "--max-size",
          description: "Override auto-detected size limits (e.g., 10GB, 500MB)",
          args: { name: "size" },
        },
        {
          name: "--strict",
          description:
            "Strict mode: fail on warnings, scan all file types, strict license validation",
        },
        {
          name: "--dry-run",
          description:
            "Preview what would be scanned/downloaded without actually doing it",
        },
        {
          name: "--no-cache",
          description: "Force disable caching (overrides smart detection)",
        },
        { name: "--quiet", description: "Silence detection messages" },
        {
          name: "--progress",
          description:
            "Force enable progress reporting (auto-detected by default)",
        },
        {
          name: "--stream",
          description:
            "Scan and delete downloaded files immediately after scan",
        },
        {
          name: "--scanners",
          description:
            "Only run selected ModelAudit scanners (IDs/classes; comma-separated or repeated)",
          isRepeatable: true,
          args: { name: "scanner" },
        },
        {
          name: "--exclude-scanner",
          description:
            "Exclude a ModelAudit scanner from the active set (comma-separated or repeated)",
          isRepeatable: true,
          args: { name: "scanner" },
        },
        {
          name: "--list-scanners",
          description: "List registered ModelAudit scanners and exit",
        },
        {
          name: "--force",
          description: "Force scan even if model was already scanned",
        },
        ...share("Share the model audit results"),
      ],
    },
    {
      name: "optimize",
      description: "Optimize one prompt against one configured provider",
      options: [
        {
          name: ["-c", "--config"],
          description:
            "Path to configuration file. Defaults to promptfooconfig.yaml",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--prompt-index",
          description: "Zero-based prompt index to optimize (default: 0)",
          args: { name: "index" },
        },
        {
          name: "--provider-index",
          description:
            "Zero-based provider index to optimize against (default: 0)",
          args: { name: "index" },
        },
        {
          name: "--validation-split",
          description:
            "Hold out this fraction of tests for validation scoring (0 < n <= 0.5)",
          args: { name: "fraction" },
        },
        envFileOnce,
      ],
    },
    {
      name: "retry",
      description: "Retry all ERROR results from a given evaluation",
      args: { name: "evalId", generators: evalIds },
      options: [
        {
          name: ["-c", "--config"],
          description:
            "Path to configuration file (uses original eval config if not provided)",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "--max-concurrency",
          description: "Maximum number of concurrent evaluations",
          args: { name: "number" },
        },
        {
          name: "--delay",
          description: "Delay between evaluations in milliseconds",
          args: { name: "number" },
        },
        ...share(
          "Share results to cloud (auto-shares when cloud is configured)"
        ),
      ],
    },
    {
      name: "validate",
      description: "Validate configuration files and test providers",
      // `config` is the default subcommand, so its options also work here
      options: [validateConfig],
      subcommands: [
        {
          name: "config",
          description:
            "Validate a promptfoo configuration file (default subcommand)",
          options: [validateConfig],
        },
        {
          name: "target",
          description:
            "Test providers from a config file or a specific provider",
          options: [
            {
              name: ["-t", "--target"],
              description: "Provider ID or cloud UUID to test",
              args: { name: "id" },
            },
            {
              name: ["-c", "--config"],
              description: "Path to configuration file to test all providers",
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
      ],
    },
    {
      name: "show",
      description:
        "Show details of a specific resource (defaults to most recent)",
      args: { name: "id", isOptional: true, generators: evalIds },
      options: [envFileOnce],
      subcommands: [
        {
          name: "eval",
          description:
            "Show details of a specific evaluation (defaults to most recent)",
          args: { name: "id", isOptional: true, generators: evalIds },
        },
        {
          name: "prompt",
          description: "Show details of a specific prompt",
          args: { name: "id", generators: ids("prompts") },
        },
        {
          name: "dataset",
          description: "Show details of a specific dataset",
          args: { name: "id", generators: ids("datasets") },
        },
      ],
    },
    {
      name: "help",
      description: "Display help for command",
      args: { name: "command", isOptional: true },
    },
  ],
  options: [
    { name: ["-V", "--version"], description: "Output the version number" },
    {
      name: ["-v", "--verbose"],
      description: "Show debug logs",
      isPersistent: true,
    },
    {
      name: ["--env-file", "--env-path"],
      description:
        "Path(s) to .env file(s); repeat the flag or use comma-separated values",
      isPersistent: true,
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    {
      name: ["-h", "--help"],
      description: "Display help for command",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
