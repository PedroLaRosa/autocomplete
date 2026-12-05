// aider v0.86.2 (PyPI "latest" of aider-chat, 2026-12-04). Source: `aider --help` of 0.86.2 via uvx,
// cross-checked with aider/args.py and aider/deprecated.py at the v0.86.2 tag.
// Every option is also settable as an AIDER_* env var or in .aider.conf.yml; not listed here.
// Edit formats and model aliases baked from aider.coders.__all__ and aider.models.MODEL_ALIASES;
// `aider --list-models` boots litellm, too slow for a generator. ponytail: re-bake on sync.

const editFormats = [
  "architect",
  "ask",
  "context",
  "diff",
  "diff-fenced",
  "editor-diff",
  "editor-diff-fenced",
  "editor-whole",
  "help",
  "patch",
  "udiff",
  "udiff-simple",
  "whole",
];

const modelAliases: Record<string, string> = {
  sonnet: "claude-sonnet-4-5",
  haiku: "claude-haiku-4-5",
  opus: "claude-opus-4-6",
  "4": "gpt-4-0613",
  "4o": "gpt-4o",
  "4-turbo": "gpt-4-1106-preview",
  "35turbo": "gpt-3.5-turbo",
  "35-turbo": "gpt-3.5-turbo",
  "3": "gpt-3.5-turbo",
  deepseek: "deepseek/deepseek-chat",
  flash: "gemini/gemini-flash-latest",
  "flash-lite": "gemini/gemini-2.5-flash-lite",
  quasar: "openrouter/openrouter/quasar-alpha",
  r1: "deepseek/deepseek-reasoner",
  "gemini-2.5-pro": "gemini/gemini-2.5-pro",
  "gemini-3-pro-preview": "gemini/gemini-3-pro-preview",
  gemini: "gemini/gemini-3-pro-preview",
  "gemini-exp": "gemini/gemini-2.5-pro-exp-03-25",
  grok3: "xai/grok-3-beta",
  optimus: "openrouter/openrouter/optimus-alpha",
};

const models: Fig.Suggestion[] = Object.entries(modelAliases).map(
  ([name, model]) => ({ name, description: `Alias for ${model}` })
);

const modelArg = (name: string): Fig.Arg => ({ name, suggestions: models });

const editFormatArg: Fig.Arg = {
  name: "EDIT_FORMAT",
  suggestions: editFormats,
};

const file = (name: string): Fig.Arg => ({ name, template: "filepaths" });

const color: Fig.Arg = { name: "COLOR" };

// BooleanOptionalAction pairs: --x / --no-x
const toggle = (flag: string, description: string): Fig.Option[] => [
  { name: `--${flag}`, description, exclusiveOn: [`--no-${flag}`] },
  {
    name: `--no-${flag}`,
    description: `Opposite of --${flag}`,
    exclusiveOn: [`--${flag}`],
  },
];

const deprecatedSetEnv = (
  flag: string,
  arg: string,
  envVar: string
): Fig.Option => ({
  name: flag,
  description: `Deprecated, use --set-env ${envVar}=<value>`,
  args: { name: arg },
  deprecated: { description: `Use --set-env ${envVar}=<value>` },
});

const deprecatedModel = (
  name: string | string[],
  model: string
): Fig.Option => ({
  name,
  description: `Use ${model} model for the main chat`,
  deprecated: { description: "Use --model" },
});

const completionSpec: Fig.Spec = {
  name: "aider",
  description: "AI pair programming in your terminal",
  args: {
    name: "FILE",
    description: "Files to edit with an LLM",
    template: "filepaths",
    isVariadic: true,
    isOptional: true,
  },
  options: [
    { name: ["-h", "--help"], description: "Show help message and exit" },

    // Main model
    {
      name: "--model",
      description: "Specify the model to use for the main chat",
      args: modelArg("MODEL"),
    },

    // API Keys and settings
    {
      name: "--openai-api-key",
      description: "Specify the OpenAI API key",
      args: { name: "OPENAI_API_KEY" },
    },
    {
      name: "--anthropic-api-key",
      description: "Specify the Anthropic API key",
      args: { name: "ANTHROPIC_API_KEY" },
    },
    {
      name: "--openai-api-base",
      description: "Specify the api base url",
      args: { name: "OPENAI_API_BASE" },
    },
    deprecatedSetEnv("--openai-api-type", "OPENAI_API_TYPE", "OPENAI_API_TYPE"),
    deprecatedSetEnv(
      "--openai-api-version",
      "OPENAI_API_VERSION",
      "OPENAI_API_VERSION"
    ),
    deprecatedSetEnv(
      "--openai-api-deployment-id",
      "OPENAI_API_DEPLOYMENT_ID",
      "OPENAI_API_DEPLOYMENT_ID"
    ),
    deprecatedSetEnv(
      "--openai-organization-id",
      "OPENAI_ORGANIZATION_ID",
      "OPENAI_ORGANIZATION"
    ),
    {
      name: "--set-env",
      description: "Set an environment variable (to control API settings)",
      args: { name: "ENV_VAR_NAME=value" },
      isRepeatable: true,
    },
    {
      name: "--api-key",
      description:
        "Set an API key for a provider (--api-key provider=<key> sets PROVIDER_API_KEY=<key>)",
      args: { name: "PROVIDER=KEY" },
      isRepeatable: true,
    },

    // Model settings
    {
      name: ["--list-models", "--models"],
      description: "List known models which match the (partial) MODEL name",
      args: { name: "MODEL" },
    },
    {
      name: "--model-settings-file",
      description:
        "Specify a file with aider model settings for unknown models",
      args: file("MODEL_SETTINGS_FILE"),
    },
    {
      name: "--model-metadata-file",
      description:
        "Specify a file with context window and costs for unknown models",
      args: file("MODEL_METADATA_FILE"),
    },
    {
      name: "--alias",
      description: "Add a model alias",
      args: { name: "ALIAS:MODEL" },
      isRepeatable: true,
    },
    {
      name: "--reasoning-effort",
      description: "Set the reasoning_effort API parameter (default: not set)",
      args: {
        name: "REASONING_EFFORT",
        suggestions: ["minimal", "low", "medium", "high"],
      },
    },
    {
      name: "--thinking-tokens",
      description:
        "Set the thinking token budget for models that support it, 0 to disable (default: not set)",
      args: { name: "THINKING_TOKENS", suggestions: ["0", "1k", "8k", "32k"] },
    },
    ...toggle(
      "verify-ssl",
      "Verify the SSL cert when connecting to models (default: true)"
    ),
    {
      name: "--timeout",
      description: "Timeout in seconds for API calls",
      args: { name: "TIMEOUT" },
    },
    {
      name: ["--edit-format", "--chat-mode"],
      description:
        "Specify what edit format the LLM should use (default depends on model)",
      args: editFormatArg,
    },
    {
      name: "--architect",
      description: "Use architect edit format for the main chat",
    },
    ...toggle(
      "auto-accept-architect",
      "Automatically accept architect changes (default: true)"
    ),
    {
      name: "--weak-model",
      description:
        "Specify the model to use for commit messages and chat history summarization",
      args: modelArg("WEAK_MODEL"),
    },
    {
      name: "--editor-model",
      description: "Specify the model to use for editor tasks",
      args: modelArg("EDITOR_MODEL"),
    },
    {
      name: "--editor-edit-format",
      description: "Specify the edit format for the editor model",
      args: editFormatArg,
    },
    ...toggle(
      "show-model-warnings",
      "Only work with models that have meta-data available (default: true)"
    ),
    ...toggle(
      "check-model-accepts-settings",
      "Check if model accepts settings like reasoning_effort/thinking_tokens (default: true)"
    ),
    {
      name: "--max-chat-history-tokens",
      description:
        "Soft limit on tokens for chat history, after which summarization begins",
      args: { name: "MAX_CHAT_HISTORY_TOKENS" },
    },

    // Cache settings
    ...toggle("cache-prompts", "Enable caching of prompts (default: false)"),
    {
      name: "--cache-keepalive-pings",
      description:
        "Number of times to ping at 5min intervals to keep prompt cache warm (default: 0)",
      args: { name: "CACHE_KEEPALIVE_PINGS" },
    },

    // Repomap settings
    {
      name: "--map-tokens",
      description:
        "Suggested number of tokens to use for repo map, use 0 to disable",
      args: { name: "MAP_TOKENS" },
    },
    {
      name: "--map-refresh",
      description:
        "Control how often the repo map is refreshed (default: auto)",
      args: {
        name: "MAP_REFRESH",
        suggestions: ["auto", "always", "files", "manual"],
      },
    },
    {
      name: "--map-multiplier-no-files",
      description:
        "Multiplier for map tokens when no files are specified (default: 2)",
      args: { name: "MAP_MULTIPLIER_NO_FILES" },
    },

    // History Files
    {
      name: "--input-history-file",
      description:
        "Specify the chat input history file (default: .aider.input.history)",
      args: file("INPUT_HISTORY_FILE"),
    },
    {
      name: "--chat-history-file",
      description:
        "Specify the chat history file (default: .aider.chat.history.md)",
      args: file("CHAT_HISTORY_FILE"),
    },
    ...toggle(
      "restore-chat-history",
      "Restore the previous chat history messages (default: false)"
    ),
    {
      name: "--llm-history-file",
      description: "Log the conversation with the LLM to this file",
      args: file("LLM_HISTORY_FILE"),
    },

    // Output settings
    {
      name: "--dark-mode",
      description: "Use colors suitable for a dark terminal background",
    },
    {
      name: "--light-mode",
      description: "Use colors suitable for a light terminal background",
    },
    ...toggle("pretty", "Pretty, colorized output (default: true)"),
    ...toggle("stream", "Stream responses (default: true)"),
    {
      name: "--user-input-color",
      description: "Set the color for user input (default: #00cc00)",
      args: color,
    },
    {
      name: "--tool-output-color",
      description: "Set the color for tool output",
      args: color,
    },
    {
      name: "--tool-error-color",
      description: "Set the color for tool error messages (default: #FF2222)",
      args: color,
    },
    {
      name: "--tool-warning-color",
      description: "Set the color for tool warning messages (default: #FFA500)",
      args: color,
    },
    {
      name: "--assistant-output-color",
      description: "Set the color for assistant output (default: #0088ff)",
      args: color,
    },
    {
      name: "--completion-menu-color",
      description: "Set the color for the completion menu",
      args: color,
    },
    {
      name: "--completion-menu-bg-color",
      description: "Set the background color for the completion menu",
      args: color,
    },
    {
      name: "--completion-menu-current-color",
      description: "Set the color for the current item in the completion menu",
      args: color,
    },
    {
      name: "--completion-menu-current-bg-color",
      description:
        "Set the background color for the current item in the completion menu",
      args: color,
    },
    {
      name: "--code-theme",
      description: "Set the markdown code theme, or any Pygments builtin style",
      args: {
        name: "CODE_THEME",
        suggestions: [
          "default",
          "monokai",
          "solarized-dark",
          "solarized-light",
        ],
      },
    },
    {
      name: "--show-diffs",
      description: "Show diffs when committing changes",
    },

    // Git settings
    ...toggle("git", "Look for a git repo (default: true)"),
    ...toggle("gitignore", "Add .aider* to .gitignore (default: true)"),
    ...toggle(
      "add-gitignore-files",
      "Add files listed in .gitignore to aider's editing scope"
    ),
    {
      name: "--aiderignore",
      description:
        "Specify the aider ignore file (default: .aiderignore in git root)",
      args: file("AIDERIGNORE"),
    },
    {
      name: "--subtree-only",
      description:
        "Only consider files in the current subtree of the git repository",
    },
    ...toggle("auto-commits", "Auto commit LLM changes (default: true)"),
    ...toggle(
      "dirty-commits",
      "Allow commits when repo is found dirty (default: true)"
    ),
    ...toggle(
      "attribute-author",
      "Attribute aider code changes in the git author name (default: true)"
    ),
    ...toggle(
      "attribute-committer",
      "Attribute aider commits in the git committer name (default: true)"
    ),
    ...toggle(
      "attribute-commit-message-author",
      "Prefix commit messages with 'aider: ' if aider authored the changes (default: false)"
    ),
    ...toggle(
      "attribute-commit-message-committer",
      "Prefix all commit messages with 'aider: ' (default: false)"
    ),
    ...toggle(
      "attribute-co-authored-by",
      "Attribute aider edits using the Co-authored-by trailer (default: true)"
    ),
    ...toggle(
      "git-commit-verify",
      "Run git pre-commit hooks instead of --no-verify (default: false)"
    ),
    {
      name: "--commit",
      description:
        "Commit all pending changes with a suitable commit message, then exit",
    },
    {
      name: "--commit-prompt",
      description: "Specify a custom prompt for generating commit messages",
      args: { name: "PROMPT" },
    },
    ...toggle("dry-run", "Perform a dry run without modifying files"),
    {
      name: "--skip-sanity-check-repo",
      description: "Skip the sanity check for the git repository",
    },
    ...toggle(
      "watch-files",
      "Watch files for ai coding comments (default: false)"
    ),

    // Fixing and committing
    {
      name: "--lint",
      description:
        "Lint and fix provided files, or dirty files if none provided",
    },
    {
      name: "--lint-cmd",
      description:
        'Specify lint commands to run for different languages, eg: "python: flake8 --select=..."',
      args: { name: "LINT_CMD" },
      isRepeatable: true,
    },
    ...toggle("auto-lint", "Lint automatically after changes (default: true)"),
    {
      name: "--test-cmd",
      description: "Specify command to run tests",
      args: { name: "TEST_CMD" },
    },
    ...toggle("auto-test", "Test automatically after changes (default: false)"),
    {
      name: "--test",
      description: "Run tests, fix problems found and then exit",
    },

    // Analytics
    ...toggle(
      "analytics",
      "Enable analytics for current session (default: random)"
    ),
    {
      name: "--analytics-log",
      description: "Specify a file to log analytics events",
      args: file("ANALYTICS_LOG_FILE"),
    },
    {
      name: "--analytics-disable",
      description: "Permanently disable analytics",
    },
    {
      name: "--analytics-posthog-host",
      description: "Send analytics to custom PostHog instance",
      args: { name: "ANALYTICS_POSTHOG_HOST" },
    },
    {
      name: "--analytics-posthog-project-api-key",
      description: "Send analytics to custom PostHog project",
      args: { name: "ANALYTICS_POSTHOG_PROJECT_API_KEY" },
    },

    // Upgrading
    {
      name: "--just-check-update",
      description: "Check for updates and return status in the exit code",
    },
    ...toggle("check-update", "Check for new aider versions on launch"),
    ...toggle(
      "show-release-notes",
      "Show release notes on first run of new version (default: ask user)"
    ),
    {
      name: "--install-main-branch",
      description: "Install the latest version from the main branch",
    },
    {
      name: ["--upgrade", "--update"],
      description: "Upgrade aider to the latest version from PyPI",
    },
    { name: "--version", description: "Show the version number and exit" },

    // Modes
    {
      name: ["-m", "--message", "--msg"],
      description:
        "Send a single message to the LLM, process reply then exit (disables chat mode)",
      args: { name: "COMMAND" },
    },
    {
      name: ["-f", "--message-file"],
      description:
        "Send the message in a file to the LLM, process reply then exit (disables chat mode)",
      args: file("MESSAGE_FILE"),
    },
    {
      name: ["--gui", "--browser"],
      description: "Run aider in your browser (default: false)",
      exclusiveOn: ["--no-gui", "--no-browser"],
    },
    {
      name: ["--no-gui", "--no-browser"],
      description: "Opposite of --gui",
      exclusiveOn: ["--gui", "--browser"],
    },
    ...toggle(
      "copy-paste",
      "Automatically copy/paste chat between aider and web UI (default: false)"
    ),
    {
      name: "--apply",
      description:
        "Apply the changes from the given file instead of running the chat (debug)",
      args: file("FILE"),
    },
    {
      name: "--apply-clipboard-edits",
      description:
        "Apply clipboard contents as edits using the main model's editor format",
    },
    {
      name: "--exit",
      description:
        "Do all startup activities then exit before accepting user input (debug)",
    },
    {
      name: "--show-repo-map",
      description: "Print the repo map and exit (debug)",
    },
    {
      name: "--show-prompts",
      description: "Print the system prompts and exit (debug)",
    },

    // Voice settings
    {
      name: "--voice-format",
      description:
        "Audio format for voice recording (default: wav), webm and mp3 require ffmpeg",
      args: { name: "VOICE_FORMAT", suggestions: ["wav", "mp3", "webm"] },
    },
    {
      name: "--voice-language",
      description:
        "Specify the language for voice using ISO 639-1 code (default: auto)",
      args: { name: "VOICE_LANGUAGE" },
    },
    {
      name: "--voice-input-device",
      description: "Specify the input device name for voice recording",
      args: { name: "VOICE_INPUT_DEVICE" },
    },

    // Other settings
    {
      name: "--disable-playwright",
      description:
        "Never prompt for or attempt to install Playwright for web scraping",
    },
    {
      name: "--file",
      description: "Specify a file to edit",
      args: file("FILE"),
      isRepeatable: true,
    },
    {
      name: "--read",
      description: "Specify a read-only file",
      args: file("FILE"),
      isRepeatable: true,
    },
    { name: "--vim", description: "Use VI editing mode in the terminal" },
    {
      name: "--chat-language",
      description:
        "Specify the language to use in the chat (default: system settings)",
      args: { name: "CHAT_LANGUAGE" },
    },
    {
      name: "--commit-language",
      description:
        "Specify the language to use in the commit message (default: user language)",
      args: { name: "COMMIT_LANGUAGE" },
    },
    {
      name: "--yes-always",
      description: "Always say yes to every confirmation",
    },
    { name: ["-v", "--verbose"], description: "Enable verbose output" },
    {
      name: "--load",
      description: "Load and execute /commands from a file on launch",
      args: file("LOAD_FILE"),
    },
    {
      name: "--encoding",
      description: "Specify the encoding for input and output (default: utf-8)",
      args: { name: "ENCODING", suggestions: ["utf-8"] },
    },
    {
      name: "--line-endings",
      description: "Line endings to use when writing files (default: platform)",
      args: { name: "LINE_ENDINGS", suggestions: ["platform", "lf", "crlf"] },
    },
    {
      name: ["-c", "--config"],
      description:
        "Specify the config file (default: .aider.conf.yml in git root, cwd or home directory)",
      args: file("CONFIG_FILE"),
    },
    {
      name: "--env-file",
      description: "Specify the .env file to load (default: .env in git root)",
      args: file("ENV_FILE"),
    },
    ...toggle(
      "suggest-shell-commands",
      "Suggest shell commands (default: true)"
    ),
    ...toggle(
      "fancy-input",
      "Fancy input with history and completion (default: true)"
    ),
    ...toggle(
      "multiline",
      "Multi-line input mode with Meta-Enter to submit (default: false)"
    ),
    ...toggle(
      "notifications",
      "Terminal bell notifications when LLM responses are ready (default: false)"
    ),
    {
      name: "--notifications-command",
      description:
        "Specify a command to run for notifications instead of the terminal bell",
      args: { name: "COMMAND" },
    },
    ...toggle(
      "detect-urls",
      "Detect and offer to add URLs to chat (default: true)"
    ),
    {
      name: "--editor",
      description: "Specify which editor to use for the /editor command",
      args: { name: "EDITOR" },
    },
    {
      name: "--shell-completions",
      description:
        "Print shell completion script for the specified SHELL and exit",
      args: { name: "SHELL", suggestions: ["bash", "tcsh", "zsh"] },
    },

    // Deprecated model settings
    deprecatedModel("--opus", "claude-3-opus-20240229"),
    deprecatedModel("--sonnet", "anthropic/claude-3-7-sonnet-20250219"),
    deprecatedModel("--haiku", "claude-3-5-haiku-20241022"),
    deprecatedModel(["-4", "--4"], "gpt-4-0613"),
    deprecatedModel("--4o", "gpt-4o"),
    deprecatedModel("--mini", "gpt-4o-mini"),
    deprecatedModel("--4-turbo", "gpt-4-1106-preview"),
    deprecatedModel(["-3", "--35turbo", "--35-turbo", "--3"], "gpt-3.5-turbo"),
    deprecatedModel("--deepseek", "deepseek/deepseek-chat"),
    deprecatedModel("--o1-mini", "o1-mini"),
    deprecatedModel("--o1-preview", "o1-preview"),
  ],
};

export default completionSpec;
