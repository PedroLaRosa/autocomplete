// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: `llama-bench --help` from the official llama-b12774-bin-macos-arm64 release archive, checked
// against the argument parser in tools/llama-bench/llama-bench.cpp at that tag.
import { cacheTypes, gguf } from "./llama-cli";

const formats = ["csv", "json", "jsonl", "md", "sql"];
const zeroOne = ["0", "1"];

// Test parameters take comma-separated values or ranges (first-last, first-last+step, first-last*mult),
// and can be given several times; every combination is benchmarked
const test = (
  name: string | string[],
  description: string,
  arg: string,
  suggestions?: string[]
): Fig.Option => ({
  name,
  description,
  args: { name: arg, suggestions },
  isRepeatable: true,
});

const completionSpec: Fig.Spec = {
  name: "llama-bench",
  description: "Benchmark prompt processing and text generation",
  options: [
    { name: ["-h", "--help"], description: "Show help" },
    { name: "--version", description: "Show version and build info" },
    {
      name: "--numa",
      description: "NUMA mode (default: disabled)",
      args: { name: "mode", suggestions: ["distribute", "isolate", "numactl"] },
    },
    {
      name: ["-r", "--repetitions"],
      description: "Number of times to repeat each test (default: 5)",
      args: { name: "n" },
    },
    {
      name: "--prio",
      description: "Process/thread priority (default: 0)",
      args: { name: "prio", suggestions: ["-1", "0", "1", "2", "3"] },
    },
    {
      name: "--delay",
      description: "Delay between each test in seconds (default: 0)",
      args: { name: "seconds" },
    },
    {
      name: ["-o", "--output"],
      description: "Output format printed to stdout (default: md)",
      args: { name: "format", suggestions: formats },
    },
    {
      name: ["-oe", "--output-err"],
      description: "Output format printed to stderr (default: none)",
      args: { name: "format", suggestions: formats },
    },
    { name: "--list-devices", description: "List available devices and exit" },
    { name: ["-v", "--verbose"], description: "Verbose output" },
    { name: "--progress", description: "Print test progress indicators" },
    {
      name: "--no-warmup",
      description: "Skip warmup runs before benchmarking",
    },
    {
      name: ["-fitt", "--fit-target"],
      description:
        "Fit model to device memory with this margin per device in MiB (default: off)",
      args: { name: "MiB" },
    },
    {
      name: ["-fitc", "--fit-ctx"],
      description: "Minimum ctx size for --fit-target (default: 0)",
      args: { name: "n" },
    },
    {
      name: ["-rpc", "--rpc"],
      description: "Register RPC devices (comma separated)",
      args: { name: "rpc_servers" },
    },
    {
      name: ["-m", "--model"],
      description: "Model file (default: models/7B/ggml-model-q4_0.gguf)",
      args: { name: "filename", generators: gguf },
      isRepeatable: true,
    },
    test(
      ["-hf", "-hfr", "--hf-repo"],
      "Hugging Face model repository; quant is optional (default: Q4_K_M, or the first file in the repo)",
      "<user>/<model>[:quant]"
    ),
    test(
      ["-hff", "--hf-file"],
      "Hugging Face model file, overrides the quant in --hf-repo",
      "file"
    ),
    {
      name: ["-hft", "--hf-token"],
      description:
        "Hugging Face access token (default: value from HF_TOKEN environment variable)",
      args: { name: "token" },
    },
    {
      name: "--offline",
      description:
        "Offline mode: forces use of cache, prevents network access (default: disabled)",
    },
    test(["-p", "--n-prompt"], "Prompt tokens to process (default: 512)", "n"),
    test(["-n", "--n-gen"], "Tokens to generate (default: 128)", "n"),
    test("-pg", "Prompt processing and text generation pair", "pp,tg"),
    test(
      ["-d", "--n-depth"],
      "Context depth to prefill before each test (default: 0)",
      "n"
    ),
    test(["-b", "--batch-size"], "Logical batch size (default: 2048)", "n"),
    test(["-ub", "--ubatch-size"], "Physical batch size (default: 512)", "n"),
    test(
      ["-ctk", "--cache-type-k"],
      "KV cache data type for K (default: f16)",
      "t",
      cacheTypes
    ),
    test(
      ["-ctv", "--cache-type-v"],
      "KV cache data type for V (default: f16)",
      "t",
      cacheTypes
    ),
    test(
      ["-t", "--threads"],
      "Number of threads (default: number of math CPU cores)",
      "n"
    ),
    test(["-C", "--cpu-mask"], "CPU affinity mask (default: 0x0)", "hex,hex"),
    test(
      "--cpu-strict",
      "Use strict CPU placement (default: 0)",
      "0|1",
      zeroOne
    ),
    test("--poll", "Polling level to wait for work (default: 50)", "0...100"),
    test(
      ["-ngl", "--n-gpu-layers"],
      "Number of layers to store in VRAM (default: -1)",
      "n"
    ),
    test(
      ["-ncmoe", "--n-cpu-moe"],
      "Keep the MoE weights of the first N layers in the CPU (default: 0)",
      "n"
    ),
    test(
      ["-sm", "--split-mode"],
      "How to split the model across GPUs (default: layer)",
      "mode",
      ["none", "layer", "row", "tensor"]
    ),
    test(["-mg", "--main-gpu"], "Main GPU index (default: 0)", "i"),
    test(
      ["-nkvo", "--no-kv-offload"],
      "Disable KV cache offloading (default: 0)",
      "0|1",
      zeroOne
    ),
    test(
      ["-fa", "--flash-attn"],
      "Flash Attention use (default: auto)",
      "on|off|auto",
      ["on", "off", "auto"]
    ),
    test(
      ["-dev", "--device"],
      "Devices to use, separated by / (default: auto)",
      "dev0/dev1/..."
    ),
    test(["-lm", "--load-mode"], "Model loading mode (default: auto)", "mode", [
      "auto",
      "none",
      "mmap",
      "mlock",
      "mmap+mlock",
      "dio",
    ]),
    test(
      ["-lzm", "--lazy-mode"],
      "On-demand reading of certain tensors (default: auto)",
      "mode",
      ["on", "auto", "off"]
    ),
    test(
      ["-embd", "--embeddings"],
      "Benchmark embeddings (default: 0)",
      "0|1",
      zeroOne
    ),
    test(
      ["-ts", "--tensor-split"],
      "Fraction of the model to offload to each GPU, separated by / (default: 0)",
      "ts0/ts1/.."
    ),
    test(
      ["-ot", "--override-tensor"],
      "Override tensor buffer types, separated by ; (default: disabled)",
      "<tensor name pattern>=<buffer type>;..."
    ),
    test(
      ["-nopo", "--no-op-offload"],
      "Disable offloading host tensor operations to the device (default: 0)",
      "0|1",
      zeroOne
    ),
    test("--no-host", "Bypass the host buffer (default: 0)", "0|1", zeroOne),
    test("--repack", "Weight repacking (default: 1)", "0|1", zeroOne),
  ],
};

export default completionSpec;
