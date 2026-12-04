// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-perplexity --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, pick, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-perplexity",
  description: "Compute model perplexity, KL divergence and benchmark scores",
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
    pick("--kv-unified", "--context-shift", "--chunks", "--warmup"),
    {
      "--hellaswag": {
        name: "--hellaswag",
        description:
          "Compute HellaSwag score over random tasks from datafile supplied with -f",
      },
      "--hellaswag-tasks": {
        name: "--hellaswag-tasks",
        description:
          "Number of tasks to use when computing the HellaSwag score (default: 400)",
        args: { name: "N" },
      },
      "--winogrande": {
        name: "--winogrande",
        description:
          "Compute Winogrande score over random tasks from datafile supplied with -f",
      },
      "--winogrande-tasks": {
        name: "--winogrande-tasks",
        description:
          "Number of tasks to use when computing the Winogrande score (default: 0)",
        args: { name: "N" },
      },
      "--multiple-choice": {
        name: "--multiple-choice",
        description:
          "Compute multiple choice score over random tasks from datafile supplied with -f",
      },
      "--multiple-choice-tasks": {
        name: "--multiple-choice-tasks",
        description:
          "Number of tasks to use when computing the multiple choice score (default: 0)",
        args: { name: "N" },
      },
      "--kl-divergence": {
        name: "--kl-divergence",
        description:
          "Computes KL-divergence to logits provided via --kl-divergence-base",
      },
      "--save-all-logits": {
        name: ["--save-all-logits", "--kl-divergence-base"],
        description: "Set logits file",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--ppl-stride": {
        name: "--ppl-stride",
        description: "Stride for perplexity calculation (default: 0)",
        args: { name: "N" },
      },
      "--ppl-output-type": {
        name: "--ppl-output-type",
        description: "Output type for perplexity calculation (default: 0)",
        args: { name: "value", suggestions: ["0", "1"] },
      },
    }
  ),
};

export default completionSpec;
