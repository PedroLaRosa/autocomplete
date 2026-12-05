// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-imatrix --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import {
  common,
  optionList,
  outputFile,
  pick,
  sampling,
  speculative,
} from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-imatrix",
  description: "Compute an importance matrix for quantization",
  options: optionList(
    common,
    {
      "--ctx-size": {
        ...common["--ctx-size"],
        description:
          "Size of the prompt context (default: 512, 0 = loaded from model)",
      },
      "--escape": {
        ...common["--escape"],
        description:
          "Whether to process escapes sequences (\\n, \\r, \\t, \\', \\\", \\\\) (default: false)",
      },
    },
    sampling,
    { "--spec-draft-model": speculative["--spec-draft-model"] },
    pick("--context-shift", "--chunks"),
    {
      "--in-file": {
        name: "--in-file",
        description:
          "An input file (use comma-separated values to specify multiple files)",
        args: { name: "FNAME", template: "filepaths" },
        isRepeatable: true,
      },
      "--output": outputFile("imatrix.gguf"),
      "--output-frequency": {
        name: ["-ofreq", "--output-frequency"],
        description: "Output the imatrix every N iterations (default: 10)",
        args: { name: "N" },
      },
      "--output-format": {
        name: "--output-format",
        description: "Output format for imatrix file (default: gguf)",
        args: { name: "value", suggestions: ["gguf", "dat"] },
      },
      "--save-frequency": {
        name: "--save-frequency",
        description: "Save an imatrix copy every N iterations (default: 0)",
        args: { name: "N" },
      },
      "--process-output": {
        name: "--process-output",
        description: "Collect data for the output tensor (default: false)",
      },
      "--nextn": {
        name: "--nextn",
        description: "Collect data for MTP/NextN layers (default: false)",
      },
      "--ppl": {
        name: ["--ppl", "--no-ppl"],
        description: "Whether to compute perplexity (default: true)",
      },
      "--chunk": {
        name: ["--chunk", "--from-chunk"],
        description: "Start processing the input from chunk N (default: 0)",
        args: { name: "N" },
      },
      "--show-statistics": {
        name: "--show-statistics",
        description: "Show imatrix statistics and then exit (default: false)",
      },
      "--parse-special": {
        name: "--parse-special",
        description: "Parse special tokens (chat, tool, etc) (default: false)",
      },
    }
  ),
};

export default completionSpec;
