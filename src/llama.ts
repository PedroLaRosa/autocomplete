// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: app/llama.cpp and app/download.cpp at v1.1.1 (unchanged since v1.1.0), plus `llama help all` and
// `llama download --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64). Each
// command runs the matching llama-* tool, so it reuses that spec.
import cli, { common, shared } from "./llama-cli";
import batchedBench from "./llama-batched-bench";
import bench from "./llama-bench";
import completion from "./llama-completion";
import fitParams from "./llama-fit-params";
import perplexity from "./llama-perplexity";
import quantize from "./llama-quantize";
import server from "./llama-server";

const command = (
  spec: Fig.Spec,
  name: string | string[],
  description: string
): Fig.Subcommand => ({ ...(spec as Fig.Subcommand), name, description });

const completionSpec: Fig.Spec = {
  name: "llama",
  description: "Run llama.cpp: API server, chat CLI, model downloads and tools",
  subcommands: [
    command(server, ["serve", "server"], "HTTP API server"),
    command(cli, ["cli", "client"], "Command-line interactive interface"),
    {
      name: "update",
      description:
        "Update llama to the latest release (only for installs from llama.app)",
      hidden: true,
    },
    {
      name: ["download", "get"],
      description: "Download a model and print the downloaded file paths",
      options: [
        common["--help"],
        shared["--mmproj-auto"],
        common["--model"],
        common["--model-url"],
        common["--docker-repo"],
        common["--hf-repo"],
        common["--hf-file"],
        common["--hf-token"],
        {
          name: "--mtp",
          description:
            "Also download the multi-token prediction (MTP) head, if available (default: unused)",
        },
        {
          name: "--dflash",
          description:
            "Also download the DFlash sidecar, if available (default: unused)",
        },
        {
          name: "--eagle3",
          description:
            "Also download the Eagle3 sidecar, if available (default: unused)",
        },
        common["--offline"],
      ],
    },
    command(completion, ["completion", "complete"], "Text completion"),
    command(bench, "bench", "Benchmark prompt processing and text generation"),
    command(
      batchedBench,
      "batched-bench",
      "Benchmark batched decoding performance"
    ),
    command(
      fitParams,
      "fit-params",
      "Compute parameters to fit a model in device memory"
    ),
    command(quantize, "quantize", "Quantize a model"),
    command(
      perplexity,
      "perplexity",
      "Compute model perplexity and KL divergence"
    ),
    { name: "version", description: "Show version" },
    { name: ["licenses", "credits"], description: "Show third-party licenses" },
    {
      name: "help",
      description: "Show available commands",
      args: {
        name: "all",
        isOptional: true,
        suggestions: [
          { name: "all", description: "Also list hidden commands" },
        ],
      },
    },
  ],
  options: [
    { name: "--version", description: "Show version" },
    {
      name: ["--licenses", "--credits"],
      description: "Show third-party licenses",
    },
    { name: "--help", description: "Show available commands" },
  ],
};

export default completionSpec;
