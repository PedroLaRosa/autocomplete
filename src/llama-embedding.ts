// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: common/arg.cpp at that tag (llama-embedding is an example, not in the release archive): every common
// and sampling option plus the ones tagged LLAMA_EXAMPLE_EMBEDDING.
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, pick, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-embedding",
  description: "Compute embeddings for prompts with a llama.cpp model",
  options: optionList(
    common,
    sampling,
    pick(
      "--verbose-prompt",
      "--warmup",
      "--pooling",
      "--embd-normalize",
      "--embd-gemma-default"
    ),
    {
      "--attention": {
        name: "--attention",
        description:
          "Attention type for embeddings, use model default if unspecified",
        args: { name: "value", suggestions: ["causal", "non-causal"] },
      },
      "--embd-output-format": {
        name: "--embd-output-format",
        description: "Output format of the embeddings (default: plain text)",
        args: {
          name: "FORMAT",
          suggestions: [
            { name: "array", description: "[[],[]...]" },
            { name: "json", description: "OpenAI style" },
            {
              name: "json+",
              description: "Same as json plus a cosine similarity matrix",
            },
            {
              name: "raw",
              description:
                "Plain whitespace-delimited output, one embedding per line",
            },
          ],
        },
      },
      "--embd-separator": {
        name: "--embd-separator",
        description:
          'Separator of embeddings (default \\n) for example "<#sep#>"',
        args: { name: "STRING" },
      },
      "--cls-separator": {
        name: "--cls-separator",
        description:
          'Separator of classification sequences (default \\t) for example "<#seq#>"',
        args: { name: "STRING" },
      },
    }
  ),
};

export default completionSpec;
