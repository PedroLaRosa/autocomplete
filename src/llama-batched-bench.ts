// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-batched-bench --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, pick, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-batched-bench",
  description: "Benchmark batched decoding performance",
  options: optionList(common, sampling, pick("--kv-unified"), {
    "-pps": {
      name: "-pps",
      description:
        "Is the prompt shared across parallel sequences (default: false)",
    },
    "-tgs": {
      name: "-tgs",
      description:
        "Is the text generation separated across the different sequences (default: false)",
    },
    "-npp": {
      name: "-npp",
      description: "Number of prompt tokens",
      args: { name: "n0,n1,..." },
      isRepeatable: true,
    },
    "-ntg": {
      name: "-ntg",
      description: "Number of text generation tokens",
      args: { name: "n0,n1,..." },
      isRepeatable: true,
    },
    "-npl": {
      name: "-npl",
      description: "Number of parallel prompts",
      args: { name: "n0,n1,..." },
      isRepeatable: true,
    },
    "--output-format": {
      name: "--output-format",
      description: "Output format for batched-bench results (default: md)",
      args: { name: "value", suggestions: ["md", "jsonl"] },
    },
  }),
};

export default completionSpec;
