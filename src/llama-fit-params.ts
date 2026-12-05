// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-fit-params --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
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
