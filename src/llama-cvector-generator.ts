// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: `llama-cvector-generator --help` from the official llama-b12774-bin-macos-arm64 release archive.
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, outputFile, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-cvector-generator",
  description: "Generate a control vector from positive and negative prompts",
  options: optionList(common, sampling, {
    "--output": outputFile("control_vector.gguf"),
    "--positive-file": {
      name: "--positive-file",
      description:
        "Positive prompts file, one prompt per line (default: 'tools/cvector-generator/positive.txt')",
      args: { name: "FNAME", template: "filepaths" },
    },
    "--negative-file": {
      name: "--negative-file",
      description:
        "Negative prompts file, one prompt per line (default: 'tools/cvector-generator/negative.txt')",
      args: { name: "FNAME", template: "filepaths" },
    },
    "--pca-batch": {
      name: "--pca-batch",
      description:
        "Batch size used for PCA. Larger batch runs faster, but uses more memory (default: 100)",
      args: { name: "N" },
    },
    "--pca-iter": {
      name: "--pca-iter",
      description: "Number of iterations used for PCA (default: 1000)",
      args: { name: "N" },
    },
    "--method": {
      name: "--method",
      description: "Dimensionality reduction method to be used (default: pca)",
      args: { name: "value", suggestions: ["pca", "mean"] },
    },
  }),
};

export default completionSpec;
