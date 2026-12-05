// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-completion --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, pick, sampling, shared } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-completion",
  description: "Text completion and interactive chat with a llama.cpp model",
  options: optionList(
    common,
    {
      "--predict": {
        ...common["--predict"],
        description:
          "Number of tokens to predict (default: -1, -1 = infinity, -2 = until context filled)",
      },
    },
    sampling,
    pick(
      "--verbose-prompt",
      "--display-prompt",
      "--color",
      "--context-shift",
      "--system-prompt",
      "--system-prompt-file",
      "--reverse-prompt",
      "--special",
      "--single-turn",
      "--multiline-input",
      "--warmup",
      "--jinja",
      "--reasoning-format",
      "--reasoning",
      "--reasoning-effort",
      "--reasoning-budget",
      "--reasoning-budget-message",
      "--reasoning-preserve",
      "--chat-template",
      "--chat-template-file",
      "--skip-chat-parsing",
      "--simple-io"
    ),
    {
      "--print-token-count": {
        name: ["-ptc", "--print-token-count"],
        description: "Print token count every N tokens (default: -1)",
        args: { name: "N" },
      },
      "--prompt-cache": {
        name: "--prompt-cache",
        description:
          "File to cache prompt state for faster startup (default: none)",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--prompt-cache-all": {
        name: "--prompt-cache-all",
        description:
          "If specified, saves user input and generations to cache as well",
      },
      "--prompt-cache-ro": {
        name: "--prompt-cache-ro",
        description:
          "If specified, uses the prompt cache but does not update it",
      },
      "--conversation": {
        name: ["-cnv", "--conversation", "-no-cnv", "--no-conversation"],
        description:
          "Whether to run in conversation mode: no special tokens or suffix/prefix, interactive mode enabled (default: auto enabled if a chat template is available)",
      },
      "--interactive": {
        name: ["-i", "--interactive"],
        description: "Run in interactive mode (default: false)",
      },
      "--interactive-first": {
        name: ["-if", "--interactive-first"],
        description:
          "Run in interactive mode and wait for input right away (default: false)",
      },
      "--in-prefix-bos": {
        name: "--in-prefix-bos",
        description:
          "Prefix BOS to user inputs, preceding the `--in-prefix` string",
      },
      "--in-prefix": {
        name: "--in-prefix",
        description: "String to prefix user inputs with (default: empty)",
        args: { name: "STRING" },
      },
      "--in-suffix": {
        name: "--in-suffix",
        description: "String to suffix after user inputs with (default: empty)",
        args: { name: "STRING" },
      },
      "--grp-attn-n": {
        name: ["-gan", "--grp-attn-n"],
        description: "Group-attention factor (default: 1)",
        args: { name: "N" },
      },
      "--grp-attn-w": {
        name: ["-gaw", "--grp-attn-w"],
        description: "Group-attention width (default: 512)",
        args: { name: "N" },
      },
      "--jinja": {
        ...shared["--jinja"],
        description:
          "Whether to use jinja template engine for chat (default: disabled)",
      },
    }
  ),
};

export default completionSpec;
