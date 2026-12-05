// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-export-lora --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, outputFile, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-export-lora",
  description: "Merge LoRA adapters into a base model",
  options: optionList(
    common,
    {
      "--model": {
        ...common["--model"],
        description: "Model path from which to load base model",
      },
    },
    sampling,
    {
      "--output": outputFile("ggml-lora-merged-f16.gguf"),
    }
  ),
};

export default completionSpec;
