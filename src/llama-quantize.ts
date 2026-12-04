// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-quantize --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// checked against tools/quantize/quantize.cpp at v1.1.1; ggml type names from ggml/src/ggml.c at v1.1.1.
import { gguf } from "./llama-cli";

// "allowed quantization types" from --help; the numeric ids are accepted too
const quantTypes: Fig.Suggestion[] = [
  ["Q1_0", "1.125 bpw quantization"],
  ["Q2_0", "2.25 bpw quantization (group 64)"],
  ["Q4_0", "4.34G, +0.4685 ppl @ Llama-3-8B"],
  ["Q4_1", "4.78G, +0.4511 ppl @ Llama-3-8B"],
  ["MXFP4_MOE", "MXFP4 MoE"],
  ["Q5_0", "5.21G, +0.1316 ppl @ Llama-3-8B"],
  ["Q5_1", "5.65G, +0.1062 ppl @ Llama-3-8B"],
  ["IQ2_XXS", "2.06 bpw quantization"],
  ["IQ2_XS", "2.31 bpw quantization"],
  ["IQ2_S", "2.5 bpw quantization"],
  ["IQ2_M", "2.7 bpw quantization"],
  ["IQ1_S", "1.56 bpw quantization"],
  ["IQ1_M", "1.75 bpw quantization"],
  ["TQ1_0", "1.69 bpw ternarization"],
  ["TQ2_0", "2.06 bpw ternarization"],
  ["Q2_K", "2.96G, +3.5199 ppl @ Llama-3-8B"],
  ["Q2_K_S", "2.96G, +3.1836 ppl @ Llama-3-8B"],
  ["IQ3_XXS", "3.06 bpw quantization"],
  ["IQ3_S", "3.44 bpw quantization"],
  ["IQ3_M", "3.66 bpw quantization mix"],
  ["Q3_K", "Alias for Q3_K_M"],
  ["IQ3_XS", "3.3 bpw quantization"],
  ["Q3_K_S", "3.41G, +1.6321 ppl @ Llama-3-8B"],
  ["Q3_K_M", "3.74G, +0.6569 ppl @ Llama-3-8B"],
  ["Q3_K_L", "4.03G, +0.5562 ppl @ Llama-3-8B"],
  ["IQ4_NL", "4.50 bpw non-linear quantization"],
  ["IQ4_XS", "4.25 bpw non-linear quantization"],
  ["Q4_K", "Alias for Q4_K_M"],
  ["Q4_K_S", "4.37G, +0.2689 ppl @ Llama-3-8B"],
  ["Q4_K_M", "4.58G, +0.1754 ppl @ Llama-3-8B"],
  ["Q5_K", "Alias for Q5_K_M"],
  ["Q5_K_S", "5.21G, +0.1049 ppl @ Llama-3-8B"],
  ["Q5_K_M", "5.33G, +0.0569 ppl @ Llama-3-8B"],
  ["Q6_K", "6.14G, +0.0217 ppl @ Llama-3-8B"],
  ["Q8_0", "7.96G, +0.0026 ppl @ Llama-3-8B"],
  ["F16", "14.00G, +0.0020 ppl @ Mistral-7B"],
  ["BF16", "14.00G, -0.0050 ppl @ Mistral-7B"],
  ["F32", "26.00G @ 7B"],
  ["COPY", "Only copy tensors, no quantizing"],
].map(([name, description]) => ({ name, description }));

// ggml_type names (matched case-insensitively)
const ggmlTypes = [
  "f32",
  "f16",
  "bf16",
  "f8_e4m3",
  "q1_0",
  "q2_0",
  "q4_0",
  "q4_1",
  "q5_0",
  "q5_1",
  "q8_0",
  "mxfp4",
  "nvfp4",
  "q2_K",
  "q3_K",
  "q4_K",
  "q5_K",
  "q6_K",
  "iq1_s",
  "iq1_m",
  "iq2_xxs",
  "iq2_xs",
  "iq2_s",
  "iq3_xxs",
  "iq3_s",
  "iq4_nl",
  "iq4_xs",
  "tq1_0",
  "tq2_0",
];

const completionSpec: Fig.Spec = {
  name: "llama-quantize",
  description: "Quantize a GGUF model",
  args: [
    { name: "model-f32.gguf", generators: gguf },
    {
      name: "model-quant.gguf",
      description:
        "Output file, or the type directly (default: ggml-model-<type>.gguf next to the input)",
      isOptional: true,
      template: "filepaths",
      suggestions: quantTypes,
    },
    { name: "type", suggestions: quantTypes },
    { name: "nthreads", isOptional: true },
  ],
  options: [
    { name: "--help", description: "Show help" },
    {
      name: "--allow-requantize",
      description:
        "Allow requantizing tensors that have already been quantized (can severely reduce quality)",
    },
    {
      name: "--leave-output-tensor",
      description:
        "Leave output.weight un(re)quantized; bigger model, may increase quality",
    },
    {
      name: "--pure",
      description:
        "Disable k-quant mixtures and quantize all tensors to the same type",
    },
    {
      name: "--imatrix",
      description:
        "Use data in file_name as importance matrix for quant optimizations",
      args: { name: "file_name", template: "filepaths" },
    },
    {
      name: "--include-weights",
      description: "Use importance matrix for this/these tensor(s)",
      args: { name: "tensor_name" },
      isRepeatable: true,
      exclusiveOn: ["--exclude-weights"],
    },
    {
      name: "--exclude-weights",
      description: "Do not use importance matrix for this/these tensor(s)",
      args: { name: "tensor_name" },
      isRepeatable: true,
      exclusiveOn: ["--include-weights"],
    },
    {
      name: "--output-tensor-type",
      description: "Use this ggml_type for the output.weight tensor",
      args: { name: "ggml_type", suggestions: ggmlTypes },
    },
    {
      name: "--token-embedding-type",
      description: "Use this ggml_type for the token embeddings tensor",
      args: { name: "ggml_type", suggestions: ggmlTypes },
    },
    {
      name: "--tensor-type",
      description:
        "Quantize this tensor to this ggml_type, e.g. attn_q=q8_0 (advanced)",
      args: { name: "tensor_name=ggml_type" },
      isRepeatable: true,
    },
    {
      name: "--tensor-type-file",
      description:
        "File listing tensor_name=ggml_type pairs, separated by spaces or newlines (advanced)",
      args: { name: "tensor_types.txt", template: "filepaths" },
    },
    {
      name: "--prune-layers",
      description:
        "Comma-separated list of layer numbers to prune from the model (advanced)",
      args: { name: "L0,L1,L2..." },
    },
    {
      name: "--keep-split",
      description: "Generate quantized model in the same shards as input",
    },
    {
      name: "--override-kv",
      description:
        "Override model metadata by key in the quantized model (advanced)",
      args: { name: "KEY=TYPE:VALUE" },
      isRepeatable: true,
    },
    {
      name: "--dry-run",
      description:
        "Calculate and show the final quantization size without performing quantization",
    },
    {
      name: "--max-buffer-size",
      description:
        "Max amount of tensor rows kept in memory while quantizing one tensor (default: 8192)",
      args: { name: "MiB" },
    },
    {
      name: "--target-bpw",
      description:
        "Automatically select quantization types to reach this bits per weight, 0.0 to 16.0 (0 = smallest)",
      args: { name: "n" },
      exclusiveOn: ["--target-size"],
    },
    {
      name: "--target-size",
      description:
        "Automatically select quantization types to reach this file size, units b, k|kib, m|mib, g|gib, t|tib (0 = smallest)",
      args: { name: "n" },
      exclusiveOn: ["--target-bpw"],
    },
    {
      name: "--target-exclude",
      description:
        "Comma-separated ggml_type names or ordinals that automatic quant type selection must ignore",
      args: { name: "type[,type...]", suggestions: ggmlTypes },
      isRepeatable: true,
    },
    {
      name: "--state-file",
      description:
        "State file to use/save for --target-bpw/--target-size (default name if none is given)",
      args: { name: "filename", isOptional: true, template: "filepaths" },
    },
  ],
};

export default completionSpec;
