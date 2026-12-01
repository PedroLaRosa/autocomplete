// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: `llama-export-lora --help` from the official llama-b12774-bin-macos-arm64 release archive.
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
