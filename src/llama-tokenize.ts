// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-tokenize --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-tokenize",
  description: "Tokenize a prompt with a model's vocabulary",
  options: optionList(common, sampling, {
    "--ids": {
      name: "--ids",
      description:
        "Only print the token IDs, in a Python-parseable list form like [1, 2, 3] (default: false)",
    },
    "--stdin": {
      name: "--stdin",
      description:
        "Read the prompt from stdin (takes precedence over -f/--file and -p/--prompt) (default: false)",
    },
    "--no-bos": {
      name: "--no-bos",
      description:
        "Do not add a BOS token to the prompt, even if the model normally uses one (default: false)",
    },
    "--no-parse-special": {
      name: "--no-parse-special",
      description:
        "Do not parse special tokens (chat, tool, etc) (default: false)",
    },
    "--show-count": {
      name: "--show-count",
      description: "Print the total number of tokens (default: false)",
    },
  }),
};

export default completionSpec;
