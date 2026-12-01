// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: `llama-fit-params --help` from the official llama-b12774-bin-macos-arm64 release archive.
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-fit-params",
  description: "Compute parameters to fit a model in device memory",
  options: optionList(common, sampling, {
    "--fit-print": {
      name: ["-fitp", "--fit-print"],
      description:
        "Print the estimated required memory ('on' or 'off', default: 'off')",
      args: { name: "value", suggestions: ["on", "off"] },
    },
  }),
};

export default completionSpec;
