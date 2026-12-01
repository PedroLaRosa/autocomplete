// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: `llama-gguf-split --help` from the official llama-b12774-bin-macos-arm64 release archive, checked
// against tools/gguf-split/gguf-split.cpp at that tag.
import { gguf } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-gguf-split",
  description: "Split a GGUF model into shards, or merge shards back",
  args: [
    { name: "GGUF_IN", generators: gguf },
    {
      name: "GGUF_OUT",
      description: "Output file (the shard name prefix when splitting)",
      template: "filepaths",
    },
  ],
  options: [
    { name: ["-h", "--help"], description: "Show this help message and exit" },
    { name: "--version", description: "Show version and build info" },
    {
      name: "--split",
      description: "Split GGUF to multiple GGUF (enabled by default)",
      exclusiveOn: ["--merge"],
    },
    {
      name: "--merge",
      description: "Merge multiple GGUF to a single GGUF",
      exclusiveOn: ["--split"],
    },
    {
      name: "--split-max-tensors",
      description: "Max tensors in each split (default: 128)",
      args: { name: "N" },
      exclusiveOn: ["--split-max-size"],
    },
    {
      name: "--split-max-size",
      description: "Max size per split, e.g. 500M or 2G",
      args: { name: "N(M|G)" },
      exclusiveOn: ["--split-max-tensors"],
    },
    {
      name: "--no-tensor-first-split",
      description:
        "Do not add tensors to the first split (disabled by default)",
    },
    {
      name: "--dry-run",
      description:
        "Only print out a split plan and exit, without writing any new files",
    },
    {
      name: "--delete-splits",
      description:
        "Delete the split files during merge to free up disk space; unrecoverable if the merge fails",
      isDangerous: true,
    },
  ],
};

export default completionSpec;
