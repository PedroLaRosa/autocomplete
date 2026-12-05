// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `--help` of every llama-* binary in the official v1.1.0 release archive (llama-b12774-bin-macos-arm64;
// llama-embedding is not in it: its options come from common/arg.cpp), re-checked against the
// v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes). The option groups below are shared
// by those binaries and exported for the sibling llama-* specs.
import { filepaths } from "@tabsmith/autocomplete-generators";

export const gguf = filepaths({ extensions: ["gguf"] });
const gbnf = filepaths({ extensions: ["gbnf"] });
const jinja = filepaths({ extensions: ["jinja"] });
const json = filepaths({ extensions: ["json"] });

export const cacheTypes = [
  "f32",
  "f16",
  "bf16",
  "f8_e4m3",
  "q8_0",
  "q4_0",
  "q4_1",
  "iq4_nl",
  "q5_0",
  "q5_1",
];

// Built-in templates listed by `llama-cli --help`
const chatTemplates = [
  "bailing",
  "bailing-think",
  "bailing2",
  "chatglm3",
  "chatglm4",
  "chatml",
  "command-r",
  "deepseek",
  "deepseek-ocr",
  "deepseek2",
  "deepseek3",
  "exaone-moe",
  "exaone3",
  "exaone4",
  "falcon3",
  "gemma",
  "gigachat",
  "glmedge",
  "gpt-oss",
  "granite",
  "granite-4.0",
  "granite-4.1",
  "grok-2",
  "hunyuan-dense",
  "hunyuan-moe",
  "hunyuan-vl",
  "kimi-k2",
  "llama2",
  "llama2-sys",
  "llama2-sys-bos",
  "llama2-sys-strip",
  "llama3",
  "llama4",
  "megrez",
  "minicpm",
  "mistral-v1",
  "mistral-v3",
  "mistral-v3-tekken",
  "mistral-v7",
  "mistral-v7-tekken",
  "monarch",
  "openchat",
  "orion",
  "pangu-embedded",
  "phi3",
  "phi4",
  "rwkv-world",
  "seed_oss",
  "smolvlm",
  "solar-open",
  "vicuna",
  "vicuna-orca",
  "yandex",
  "zephyr",
];

type Options = Record<string, Fig.Option | undefined>;

// Merges option groups in order: a later group replaces an option by key, `undefined` drops it
export const optionList = (...groups: Options[]): Fig.Option[] =>
  Object.values(Object.assign({}, ...groups)).filter(Boolean) as Fig.Option[];

export const outputFile = (dflt: string): Fig.Option => ({
  name: ["-o", "--output", "--output-file"],
  description: `Output file (default: '${dflt}')`,
  args: { name: "FNAME", template: "filepaths" },
});

export const common = {
  "--help": {
    name: ["-h", "--help", "--usage"],
    description: "Print usage and exit",
  },
  "--version": {
    name: "--version",
    description: "Show version and build info",
  },
  "--cache-list": {
    name: ["-cl", "--cache-list"],
    description: "Show list of models in cache",
  },
  "--completion-bash": {
    name: "--completion-bash",
    description: "Print source-able bash completion script for llama.cpp",
  },
  "--threads": {
    name: ["-t", "--threads"],
    description: "Number of CPU threads to use during generation (default: -1)",
    args: { name: "N" },
  },
  "--threads-batch": {
    name: ["-tb", "--threads-batch"],
    description:
      "Number of threads to use during batch and prompt processing (default: same as --threads)",
    args: { name: "N" },
  },
  "--cpu-mask": {
    name: ["-C", "--cpu-mask"],
    description:
      'CPU affinity mask: arbitrarily long hex. Complements cpu-range (default: "")',
    args: { name: "M" },
  },
  "--cpu-range": {
    name: ["-Cr", "--cpu-range"],
    description: "Range of CPUs for affinity. Complements --cpu-mask",
    args: { name: "lo-hi" },
  },
  "--cpu-strict": {
    name: "--cpu-strict",
    description: "Use strict CPU placement (default: 0)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--prio": {
    name: "--prio",
    description:
      "Set process/thread priority : low(-1), normal(0), medium(1), high(2), realtime(3) (default: 0)",
    args: {
      name: "N",
      suggestions: [
        { name: "-1", description: "Low" },
        { name: "0", description: "Normal" },
        { name: "1", description: "Medium" },
        { name: "2", description: "High" },
        { name: "3", description: "Realtime" },
      ],
    },
  },
  "--poll": {
    name: "--poll",
    description:
      "Use polling level to wait for work (0 - no polling, default: 50)",
    args: { name: "<0...100>" },
  },
  "--cpu-mask-batch": {
    name: ["-Cb", "--cpu-mask-batch"],
    description:
      "CPU affinity mask: arbitrarily long hex. Complements cpu-range-batch (default: same as --cpu-mask)",
    args: { name: "M" },
  },
  "--cpu-range-batch": {
    name: ["-Crb", "--cpu-range-batch"],
    description: "Ranges of CPUs for affinity. Complements --cpu-mask-batch",
    args: { name: "lo-hi" },
  },
  "--cpu-strict-batch": {
    name: "--cpu-strict-batch",
    description: "Use strict CPU placement (default: same as --cpu-strict)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--prio-batch": {
    name: "--prio-batch",
    description:
      "Set process/thread priority : 0-normal, 1-medium, 2-high, 3-realtime (default: 0)",
    args: {
      name: "N",
      suggestions: [
        { name: "0", description: "Normal" },
        { name: "1", description: "Medium" },
        { name: "2", description: "High" },
        { name: "3", description: "Realtime" },
      ],
    },
  },
  "--poll-batch": {
    name: "--poll-batch",
    description: "Use polling to wait for work (default: same as --poll)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--ctx-size": {
    name: ["-c", "--ctx-size"],
    description:
      "Size of the prompt context (default: 0, 0 = loaded from model)",
    args: { name: "N" },
  },
  "--predict": {
    name: ["-n", "--predict", "--n-predict"],
    description: "Number of tokens to predict (default: -1, -1 = infinity)",
    args: { name: "N" },
  },
  "--batch-size": {
    name: ["-b", "--batch-size"],
    description: "Logical maximum batch size (default: 2048)",
    args: { name: "N" },
  },
  "--ubatch-size": {
    name: ["-ub", "--ubatch-size"],
    description: "Physical maximum batch size (default: 512)",
    args: { name: "N" },
  },
  "--keep": {
    name: "--keep",
    description:
      "Number of tokens to keep from the initial prompt (default: 0, -1 = all)",
    args: { name: "N" },
  },
  "--swa-full": {
    name: "--swa-full",
    description: "Use full-size SWA cache (default: false)",
  },
  "--flash-attn": {
    name: ["-fa", "--flash-attn"],
    description:
      "Set Flash Attention use ('on', 'off', or 'auto', default: 'auto')",
    args: { name: "value", suggestions: ["on", "off", "auto"] },
  },
  "--prompt": {
    name: ["-p", "--prompt"],
    description:
      "Prompt to start generation with; for system message, use -sys",
    args: { name: "PROMPT" },
  },
  "--perf": {
    name: ["--perf", "--no-perf"],
    description:
      "Whether to enable internal libllama performance timings (default: false)",
  },
  "--file": {
    name: ["-f", "--file"],
    description: "A file containing the prompt (default: none)",
    args: { name: "FNAME", template: "filepaths" },
  },
  "--binary-file": {
    name: ["-bf", "--binary-file"],
    description: "Binary file containing the prompt (default: none)",
    args: { name: "FNAME", template: "filepaths" },
  },
  "--escape": {
    name: ["-e", "--escape", "--no-escape"],
    description:
      "Whether to process escapes sequences (\\n, \\r, \\t, \\', \\\", \\\\) (default: true)",
  },
  "--rope-scaling": {
    name: "--rope-scaling",
    description:
      "RoPE frequency scaling method, defaults to linear unless specified by the model",
    args: { name: "value", suggestions: ["none", "linear", "yarn"] },
  },
  "--rope-scale": {
    name: "--rope-scale",
    description:
      "RoPE context scaling factor, expands context by a factor of N",
    args: { name: "N" },
  },
  "--rope-freq-base": {
    name: "--rope-freq-base",
    description:
      "RoPE base frequency, used by NTK-aware scaling (default: loaded from model)",
    args: { name: "N" },
  },
  "--rope-freq-scale": {
    name: "--rope-freq-scale",
    description:
      "RoPE frequency scaling factor, expands context by a factor of 1/N",
    args: { name: "N" },
  },
  "--yarn-orig-ctx": {
    name: "--yarn-orig-ctx",
    description:
      "YaRN: original context size of model (default: 0 = model training context size)",
    args: { name: "N" },
  },
  "--yarn-ext-factor": {
    name: "--yarn-ext-factor",
    description:
      "YaRN: extrapolation mix factor (default: -1.00, 0.0 = full interpolation)",
    args: { name: "N" },
  },
  "--yarn-attn-factor": {
    name: "--yarn-attn-factor",
    description: "YaRN: scale sqrt(t) or attention magnitude (default: -1.00)",
    args: { name: "N" },
  },
  "--yarn-beta-slow": {
    name: "--yarn-beta-slow",
    description: "YaRN: high correction dim or alpha (default: -1.00)",
    args: { name: "N" },
  },
  "--yarn-beta-fast": {
    name: "--yarn-beta-fast",
    description: "YaRN: low correction dim or beta (default: -1.00)",
    args: { name: "N" },
  },
  "--kv-offload": {
    name: ["-kvo", "--kv-offload", "-nkvo", "--no-kv-offload"],
    description: "Whether to enable KV cache offloading (default: enabled)",
  },
  "--repack": {
    name: ["--repack", "-nr", "--no-repack"],
    description: "Whether to enable weight repacking (default: enabled)",
  },
  "--no-host": {
    name: "--no-host",
    description: "Bypass host buffer allowing extra buffers to be used",
  },
  "--cache-type-k": {
    name: ["-ctk", "--cache-type-k"],
    description: "KV cache data type for K",
    args: { name: "TYPE", suggestions: cacheTypes },
  },
  "--cache-type-v": {
    name: ["-ctv", "--cache-type-v"],
    description: "KV cache data type for V",
    args: { name: "TYPE", suggestions: cacheTypes },
  },
  "--parallel": {
    name: ["-np", "--parallel"],
    description: "Number of parallel sequences to decode (default: 1)",
    args: { name: "N" },
  },
  "--rpc": {
    name: "--rpc",
    description: "Comma-separated list of RPC servers (host:port)",
    args: { name: "SERVERS" },
    isRepeatable: true,
  },
  "--load-mode": {
    name: ["-lm", "--load-mode"],
    description: "Model loading mode (default: auto)",
    args: {
      name: "MODE",
      suggestions: [
        {
          name: "auto",
          description: "Mmap, unless a device does not support it",
        },
        { name: "none", description: "No special loading mode" },
        {
          name: "mmap",
          description:
            "Memory-map model (if mmap disabled, slower load but may reduce pageouts if not using mlock)",
        },
        {
          name: "mlock",
          description:
            "Force system to keep model in RAM rather than swapping or compressing",
        },
        {
          name: "mmap+mlock",
          description:
            "Mmap + force system to keep model in RAM rather than swapping or compressing",
        },
        { name: "dio", description: "Use DirectIO if available" },
      ],
    },
  },
  "--lazy-mode": {
    name: ["-lzm", "--lazy-mode"],
    description:
      "On-demand reading of certain tensors, for example per-layer embeddings (default: auto)",
    args: {
      name: "MODE",
      suggestions: [
        {
          name: "on",
          description:
            "Read the rows of such tensors from disk on demand instead of keeping them resident (requires mmap)",
        },
        {
          name: "auto",
          description: "On, but only for tensors larger than 4 GiB",
        },
        { name: "off", description: "Always keep them resident" },
      ],
    },
  },
  "--numa": {
    name: "--numa",
    description: "Attempt optimizations that help on some NUMA systems",
    args: {
      name: "TYPE",
      suggestions: [
        {
          name: "distribute",
          description: "Spread execution evenly over all nodes",
        },
        {
          name: "isolate",
          description:
            "Only spawn threads on CPUs on the node that execution started on",
        },
        { name: "numactl", description: "Use the CPU map provided by numactl" },
      ],
    },
  },
  "--device": {
    name: ["-dev", "--device"],
    description:
      "Comma-separated list of devices to use for offloading (none = don't offload)",
    args: { name: "<dev1,dev2,..>" },
  },
  "--list-devices": {
    name: "--list-devices",
    description: "Print list of available devices and exit",
  },
  "--override-tensor": {
    name: ["-ot", "--override-tensor"],
    description: "Override tensor buffer type",
    args: { name: "<tensor name pattern>=<buffer type>,..." },
    isRepeatable: true,
  },
  "--cpu-moe": {
    name: ["-cmoe", "--cpu-moe"],
    description: "Keep all Mixture of Experts (MoE) weights in the CPU",
  },
  "--n-cpu-moe": {
    name: ["-ncmoe", "--n-cpu-moe"],
    description:
      "Keep the Mixture of Experts (MoE) weights of the first N layers in the CPU",
    args: { name: "N" },
  },
  "--moe-cache-mib": {
    name: "--moe-cache-mib",
    description:
      "GPU cache size in MiB for the MoE experts kept in the CPU, split among GPUs like the layers (default: 0, disabled)",
    args: { name: "N" },
  },
  "--moe-cache-cpu-share": {
    name: "--moe-cache-cpu-share",
    description:
      "Share of the MoE cache misses that the CPU computes from the host experts once the cache is full, from 0 to 1 (default: 0.00)",
    args: { name: "F" },
  },
  "--n-cpu-ffn": {
    name: ["-ncffn", "--n-cpu-ffn"],
    description:
      "Keep the dense FFN weights of the first N layers in the CPU (dense models; for MoE expert weights use --n-cpu-moe)",
    args: { name: "N" },
  },
  "--gpu-layers": {
    name: ["-ngl", "--gpu-layers", "--n-gpu-layers"],
    description:
      "Max. number of layers to store in VRAM, either an exact number, 'auto', or 'all' (default: auto)",
    args: { name: "N", suggestions: ["auto", "all"] },
  },
  "--split-mode": {
    name: ["-sm", "--split-mode"],
    description: "How to split the model across multiple GPUs (default: layer)",
    args: { name: "value", suggestions: ["none", "layer", "row", "tensor"] },
  },
  "--tensor-split": {
    name: ["-ts", "--tensor-split"],
    description:
      "Fraction of the model to offload to each GPU, comma-separated list of proportions, e.g. 3,1",
    args: { name: "N0,N1,N2,..." },
  },
  "--main-gpu": {
    name: ["-mg", "--main-gpu"],
    description:
      "The GPU to use for the model (with split-mode = none), or for intermediate results and KV (with split-mode = row) (default: 0)",
    args: { name: "INDEX" },
  },
  "--fit": {
    name: ["-fit", "--fit"],
    description:
      "Whether to adjust unset arguments to fit in device memory ('on' or 'off', default: 'on')",
    args: { name: "value", suggestions: ["on", "off"] },
  },
  "--fit-target": {
    name: ["-fitt", "--fit-target"],
    description:
      "Target margin per device for --fit, comma-separated list of values, single value is broadcast across all devices, default: 1024",
    args: { name: "MiB0,MiB1,MiB2,..." },
  },
  "--fit-ctx": {
    name: ["-fitc", "--fit-ctx"],
    description:
      "Minimum ctx size that can be set by --fit option, default: 4096",
    args: { name: "N" },
  },
  "--check-tensors": {
    name: "--check-tensors",
    description: "Check model tensor data for invalid values (default: false)",
  },
  "--override-kv": {
    name: "--override-kv",
    description:
      "Advanced option to override model metadata by key, comma-separated (types: int, float, bool, str)",
    args: { name: "KEY=TYPE:VALUE,..." },
    isRepeatable: true,
  },
  "--op-offload": {
    name: ["--op-offload", "--no-op-offload"],
    description:
      "Whether to offload host tensor operations to device (default: true)",
  },
  "--lora": {
    name: "--lora",
    description:
      "Path to LoRA adapter (use comma-separated values to load multiple adapters)",
    args: { name: "FNAME", generators: gguf },
    isRepeatable: true,
  },
  "--lora-scaled": {
    name: "--lora-scaled",
    description:
      "Path to LoRA adapter with user defined scaling, comma-separated (format: FNAME:SCALE,...)",
    args: { name: "FNAME:SCALE,...", template: "filepaths" },
    isRepeatable: true,
  },
  "--control-vector": {
    name: "--control-vector",
    description: "Add a control vector (comma-separated for multiple)",
    args: { name: "FNAME", generators: gguf },
    isRepeatable: true,
  },
  "--control-vector-scaled": {
    name: "--control-vector-scaled",
    description:
      "Add a control vector with user defined scaling SCALE, comma-separated (format: FNAME:SCALE,...)",
    args: { name: "FNAME:SCALE,...", template: "filepaths" },
    isRepeatable: true,
  },
  "--control-vector-layer-range": {
    name: "--control-vector-layer-range",
    description:
      "Layer range to apply the control vector(s) to, start and end inclusive",
    args: [{ name: "START" }, { name: "END" }],
  },
  "--model": {
    name: ["-m", "--model"],
    description: "Model path to load",
    args: { name: "FNAME", generators: gguf },
  },
  "--shard": {
    name: ["--ple", "--shard"],
    description:
      "Extra GGUF shards for the model, comma separated; may be given more than once",
    args: { name: "FNAME,...", generators: gguf },
    isRepeatable: true,
  },
  "--model-url": {
    name: ["-mu", "--model-url"],
    description: "Model download url (default: unused)",
    args: { name: "MODEL_URL" },
  },
  "--docker-repo": {
    name: ["-dr", "--docker-repo"],
    description:
      "Docker Hub model repository; repo defaults to ai/ and quant to :latest (default: unused)",
    args: { name: "[<repo>/]<model>[:quant]" },
  },
  "--hf-repo": {
    name: ["-hf", "-hfr", "--hf-repo"],
    description:
      "Hugging Face model repository; quant is optional (default: Q4_K_M, or the first file in the repo); mmproj is downloaded too unless --no-mmproj",
    args: { name: "<user>/<model>[:quant]" },
  },
  "--hf-file": {
    name: ["-hff", "--hf-file"],
    description:
      "Hugging Face model file. If specified, it will override the quant in --hf-repo (default: unused)",
    args: { name: "FILE" },
  },
  "--hf-token": {
    name: ["-hft", "--hf-token"],
    description:
      "Hugging Face access token (default: value from HF_TOKEN environment variable)",
    args: { name: "TOKEN" },
  },
  "--log-disable": {
    name: "--log-disable",
    description: "Log disable",
  },
  "--log-file": {
    name: "--log-file",
    description: "Log to file",
    args: { name: "FNAME", template: "filepaths" },
  },
  "--log-jsonl": {
    name: ["--log-jsonl", "--no-log-jsonl"],
    description:
      "Log as JSONL (one JSON object per line) to stdout, this also disables colored logging (default: disabled)",
  },
  "--log-colors": {
    name: "--log-colors",
    description:
      "Set colored logging ('on', 'off', or 'auto', default: 'auto')",
    args: { name: "value", suggestions: ["on", "off", "auto"] },
  },
  "--verbose": {
    name: ["-v", "--verbose", "--log-verbose"],
    description:
      "Set verbosity level to infinity (i.e. log all messages, useful for debugging)",
  },
  "--offline": {
    name: "--offline",
    description: "Offline mode: forces use of cache, prevents network access",
  },
  "--verbosity": {
    name: ["-lv", "--verbosity", "--log-verbosity"],
    description:
      "Set the verbosity threshold. Messages with a higher verbosity will be ignored (default: 3)",
    args: {
      name: "N",
      suggestions: [
        { name: "0", description: "Generic output" },
        { name: "1", description: "Error" },
        { name: "2", description: "Warning" },
        { name: "3", description: "Info" },
        { name: "4", description: "Trace (more info)" },
        { name: "5", description: "Debug" },
      ],
    },
  },
  "--log-prefix": {
    name: ["--log-prefix", "--no-log-prefix"],
    description: "Enable prefix in log messages",
  },
  "--log-timestamps": {
    name: ["--log-timestamps", "--no-log-timestamps"],
    description: "Enable timestamps in log messages",
  },
  "--spec-draft-type-k": {
    name: ["--spec-draft-type-k", "-ctkd", "--cache-type-k-draft"],
    description: "KV cache data type for K for the draft model",
    args: { name: "TYPE", suggestions: cacheTypes },
  },
  "--spec-draft-type-v": {
    name: ["--spec-draft-type-v", "-ctvd", "--cache-type-v-draft"],
    description: "KV cache data type for V for the draft model",
    args: { name: "TYPE", suggestions: cacheTypes },
  },
} satisfies Record<string, Fig.Option>;

export const sampling = {
  "--samplers": {
    name: "--samplers",
    description:
      "Samplers that will be used for generation in the order, separated by ';' (default: penalties;dry;top_n_sigma;top_k;typ_p;top_p;min_p;xtc;temperature)",
    args: { name: "SAMPLERS" },
  },
  "--seed": {
    name: ["-s", "--seed"],
    description: "RNG seed (default: -1, use random seed for -1)",
    args: { name: "SEED" },
  },
  "--sampler-seq": {
    name: ["--sampler-seq", "--sampling-seq"],
    description:
      "Simplified sequence for samplers that will be used (default: edskypmxt)",
    args: { name: "SEQUENCE" },
  },
  "--ignore-eos": {
    name: "--ignore-eos",
    description:
      "Ignore end of stream token and continue generating (implies --logit-bias EOS-inf)",
  },
  "--temp": {
    name: ["--temp", "--temperature"],
    description: "Temperature (default: 0.80)",
    args: { name: "N" },
  },
  "--top-k": {
    name: "--top-k",
    description: "Top-k sampling (default: 40, 0 = disabled)",
    args: { name: "N" },
  },
  "--top-p": {
    name: "--top-p",
    description: "Top-p sampling (default: 0.95, 1.0 = disabled)",
    args: { name: "N" },
  },
  "--min-p": {
    name: "--min-p",
    description: "Min-p sampling (default: 0.05, 0.0 = disabled)",
    args: { name: "N" },
  },
  "--top-nsigma": {
    name: ["--top-nsigma", "--top-n-sigma"],
    description: "Top-n-sigma sampling (default: -1.00, -1.0 = disabled)",
    args: { name: "N" },
  },
  "--xtc-probability": {
    name: "--xtc-probability",
    description: "Xtc probability (default: 0.00, 0.0 = disabled)",
    args: { name: "N" },
  },
  "--xtc-threshold": {
    name: "--xtc-threshold",
    description: "Xtc threshold (default: 0.10, 1.0 = disabled)",
    args: { name: "N" },
  },
  "--typical": {
    name: ["--typical", "--typical-p"],
    description:
      "Locally typical sampling, parameter p (default: 1.00, 1.0 = disabled)",
    args: { name: "N" },
  },
  "--repeat-last-n": {
    name: "--repeat-last-n",
    description:
      "Last n tokens to consider for penalize (default: 64, 0 = disabled)",
    args: { name: "N" },
  },
  "--repeat-penalty": {
    name: "--repeat-penalty",
    description:
      "Penalize repeat sequence of tokens (default: 1.00, 1.0 = disabled)",
    args: { name: "N" },
  },
  "--presence-penalty": {
    name: "--presence-penalty",
    description:
      "Repeat alpha presence penalty (default: 0.00, 0.0 = disabled)",
    args: { name: "N" },
  },
  "--frequency-penalty": {
    name: "--frequency-penalty",
    description:
      "Repeat alpha frequency penalty (default: 0.00, 0.0 = disabled)",
    args: { name: "N" },
  },
  "--dry-multiplier": {
    name: "--dry-multiplier",
    description: "Set DRY sampling multiplier (default: 0.00, 0.0 = disabled)",
    args: { name: "N" },
  },
  "--dry-base": {
    name: "--dry-base",
    description: "Set DRY sampling base value (default: 1.75)",
    args: { name: "N" },
  },
  "--dry-allowed-length": {
    name: "--dry-allowed-length",
    description: "Set allowed length for DRY sampling (default: 2)",
    args: { name: "N" },
  },
  "--dry-penalty-last-n": {
    name: "--dry-penalty-last-n",
    description:
      "Set DRY penalty for the last n tokens (default: 64, 0 = disable)",
    args: { name: "N" },
  },
  "--dry-sequence-breaker": {
    name: "--dry-sequence-breaker",
    description:
      'Add a sequence breaker for DRY sampling, clearing the default breakers; use "none" for no breakers',
    args: { name: "STRING" },
    isRepeatable: true,
  },
  "--adaptive-target": {
    name: "--adaptive-target",
    description:
      "Adaptive-p: select tokens near this probability (valid range 0.0 to 1.0; negative = disabled) (default: -1.00)",
    args: { name: "N" },
  },
  "--adaptive-decay": {
    name: "--adaptive-decay",
    description:
      "Adaptive-p: decay rate for target adaptation over time, from 0.0 to 0.99; lower is more reactive (default: 0.90)",
    args: { name: "N" },
  },
  "--dynatemp-range": {
    name: "--dynatemp-range",
    description: "Dynamic temperature range (default: 0.00, 0.0 = disabled)",
    args: { name: "N" },
  },
  "--dynatemp-exp": {
    name: "--dynatemp-exp",
    description: "Dynamic temperature exponent (default: 1.00)",
    args: { name: "N" },
  },
  "--mirostat": {
    name: "--mirostat",
    description:
      "Use Mirostat sampling; Top K, Nucleus and Locally Typical samplers are ignored if used (default: 0)",
    args: {
      name: "N",
      suggestions: [
        { name: "0", description: "Disabled" },
        { name: "1", description: "Mirostat" },
        { name: "2", description: "Mirostat 2.0" },
      ],
    },
  },
  "--mirostat-lr": {
    name: "--mirostat-lr",
    description: "Mirostat learning rate, parameter eta (default: 0.10)",
    args: { name: "N" },
  },
  "--mirostat-ent": {
    name: "--mirostat-ent",
    description: "Mirostat target entropy, parameter tau (default: 5.00)",
    args: { name: "N" },
  },
  "--logit-bias": {
    name: ["-l", "--logit-bias"],
    description:
      "Modify the likelihood of a token appearing in the completion, e.g. 15043+1 or 15043-1",
    args: { name: "TOKEN_ID(+/-)BIAS" },
    isRepeatable: true,
  },
  "--grammar": {
    name: "--grammar",
    description:
      "BNF-like grammar to constrain generations (see samples in grammars/ dir)",
    args: { name: "GRAMMAR" },
  },
  "--grammar-file": {
    name: "--grammar-file",
    description: "File to read grammar from",
    args: { name: "FNAME", generators: gbnf },
  },
  "--json-schema": {
    name: ["-j", "--json-schema"],
    description:
      'JSON schema to constrain generations (https://json-schema.org/), e.g. \'{"type": "object"}\'',
    args: { name: "SCHEMA" },
  },
  "--json-schema-file": {
    name: ["-jf", "--json-schema-file"],
    description:
      "File containing a JSON schema to constrain generations (https://json-schema.org/)",
    args: { name: "FILE", generators: json },
  },
  "--backend-sampling": {
    name: ["-bs", "--backend-sampling"],
    description: "Enable backend sampling (experimental) (default: disabled)",
  },
} satisfies Record<string, Fig.Option>;

export const speculative = {
  "--spec-draft-hf": {
    name: ["--spec-draft-hf", "-hfd", "-hfrd", "--hf-repo-draft"],
    description: "Same as --hf-repo, but for the draft model (default: unused)",
    args: { name: "<user>/<model>[:quant]" },
  },
  "--spec-draft-threads": {
    name: ["--spec-draft-threads", "-td", "--threads-draft"],
    description:
      "Number of threads to use during generation (default: same as --threads)",
    args: { name: "N" },
  },
  "--spec-draft-threads-batch": {
    name: ["--spec-draft-threads-batch", "-tbd", "--threads-batch-draft"],
    description:
      "Number of threads to use during batch and prompt processing (default: same as --threads-draft)",
    args: { name: "N" },
  },
  "--spec-draft-cpu-mask": {
    name: ["--spec-draft-cpu-mask", "-Cd", "--cpu-mask-draft"],
    description:
      "Draft model CPU affinity mask. Complements cpu-range-draft (default: same as --cpu-mask)",
    args: { name: "M" },
  },
  "--spec-draft-cpu-range": {
    name: ["--spec-draft-cpu-range", "-Crd", "--cpu-range-draft"],
    description: "Ranges of CPUs for affinity. Complements --cpu-mask-draft",
    args: { name: "lo-hi" },
  },
  "--spec-draft-cpu-strict": {
    name: ["--spec-draft-cpu-strict", "--cpu-strict-draft"],
    description:
      "Use strict CPU placement for draft model (default: same as --cpu-strict)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--spec-draft-prio": {
    name: ["--spec-draft-prio", "--prio-draft"],
    description:
      "Set draft process/thread priority : 0-normal, 1-medium, 2-high, 3-realtime (default: 0)",
    args: {
      name: "N",
      suggestions: [
        { name: "0", description: "Normal" },
        { name: "1", description: "Medium" },
        { name: "2", description: "High" },
        { name: "3", description: "Realtime" },
      ],
    },
  },
  "--spec-draft-poll": {
    name: ["--spec-draft-poll", "--poll-draft"],
    description:
      "Use polling to wait for draft model work (default: same as --poll)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--spec-draft-cpu-mask-batch": {
    name: ["--spec-draft-cpu-mask-batch", "-Cbd", "--cpu-mask-batch-draft"],
    description:
      "Draft model CPU affinity mask. Complements cpu-range-draft (default: same as --cpu-mask)",
    args: { name: "M" },
  },
  "--spec-draft-cpu-strict-batch": {
    name: ["--spec-draft-cpu-strict-batch", "--cpu-strict-batch-draft"],
    description:
      "Use strict CPU placement for draft model (default: --cpu-strict-draft)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--spec-draft-prio-batch": {
    name: ["--spec-draft-prio-batch", "--prio-batch-draft"],
    description:
      "Set draft process/thread priority : 0-normal, 1-medium, 2-high, 3-realtime (default: 0)",
    args: {
      name: "N",
      suggestions: [
        { name: "0", description: "Normal" },
        { name: "1", description: "Medium" },
        { name: "2", description: "High" },
        { name: "3", description: "Realtime" },
      ],
    },
  },
  "--spec-draft-poll-batch": {
    name: ["--spec-draft-poll-batch", "--poll-batch-draft"],
    description:
      "Use polling to wait for draft model work (default: --poll-draft)",
    args: { name: "value", suggestions: ["0", "1"] },
  },
  "--spec-draft-override-tensor": {
    name: ["--spec-draft-override-tensor", "-otd", "--override-tensor-draft"],
    description: "Override tensor buffer type for draft model",
    args: { name: "<tensor name pattern>=<buffer type>,..." },
    isRepeatable: true,
  },
  "--spec-draft-cpu-moe": {
    name: ["--spec-draft-cpu-moe", "-cmoed", "--cpu-moe-draft"],
    description:
      "Keep all Mixture of Experts (MoE) weights in the CPU for the draft model",
  },
  "--spec-draft-n-cpu-moe": {
    name: [
      "--spec-draft-n-cpu-moe",
      "--spec-draft-ncmoe",
      "-ncmoed",
      "--n-cpu-moe-draft",
    ],
    description:
      "Keep the Mixture of Experts (MoE) weights of the first N layers in the CPU for the draft model",
    args: { name: "N" },
  },
  "--spec-draft-n-max": {
    name: "--spec-draft-n-max",
    description:
      "Number of tokens to draft for speculative decoding (default: 3)",
    args: { name: "N" },
  },
  "--spec-draft-n-min": {
    name: "--spec-draft-n-min",
    description:
      "Minimum number of draft tokens to use for speculative decoding (default: 0)",
    args: { name: "N" },
  },
  "--spec-draft-n-ubatch": {
    name: "--spec-draft-n-ubatch",
    description:
      "Physical maximum batch size of the draft context, use a smaller value to spare VRAM (default: 0 - same as --n-ubatch)",
    args: { name: "N" },
  },
  "--spec-synth-len": {
    name: "--spec-synth-len",
    description:
      "Target mean synthetic acceptance length, including the target token (benchmarking only)",
    args: { name: "L" },
  },
  "--spec-synth-rates": {
    name: "--spec-synth-rates",
    description:
      "Comma-separated unconditional per-position synthetic acceptance probabilities (benchmarking only)",
    args: { name: "P0,P1,..." },
  },
  "--spec-draft-p-split": {
    name: ["--spec-draft-p-split", "--draft-p-split"],
    description: "Speculative decoding split probability (default: 0.10)",
    args: { name: "P" },
  },
  "--spec-draft-p-min": {
    name: ["--spec-draft-p-min", "--draft-p-min"],
    description:
      "Minimum speculative decoding probability (greedy) (default: 0.00)",
    args: { name: "P" },
  },
  "--spec-draft-backend-sampling": {
    name: ["--spec-draft-backend-sampling", "--no-spec-draft-backend-sampling"],
    description: "Offload draft sampling to the backend (default: enabled)",
  },
  "--spec-draft-sampling": {
    name: "--spec-draft-sampling",
    description:
      "How the draft is sampled: greedy takes its argmax, probabilistic samples it and has the target verify by rejection sampling (default: greedy)",
    args: { name: "value", suggestions: ["greedy", "probabilistic"] },
  },
  "--spec-draft-device": {
    name: ["--spec-draft-device", "-devd", "--device-draft"],
    description:
      "Comma-separated list of devices to use for offloading the draft model (none = don't offload, default: follows --device)",
    args: { name: "<dev1,dev2,..>" },
  },
  "--spec-draft-ngl": {
    name: [
      "--spec-draft-ngl",
      "-ngld",
      "--gpu-layers-draft",
      "--n-gpu-layers-draft",
    ],
    description:
      "Max. number of draft model layers to store in VRAM, either an exact number, 'auto', or 'all' (default: auto)",
    args: { name: "N", suggestions: ["auto", "all"] },
  },
  "--spec-draft-model": {
    name: ["--spec-draft-model", "-md", "--model-draft"],
    description: "Draft model for speculative decoding (default: unused)",
    args: { name: "FNAME", generators: gguf },
  },
  "--spec-type": {
    name: "--spec-type",
    description:
      "Comma-separated list of types of speculative decoding to use (default: none)",
    args: {
      name: "types",
      suggestions: [
        "none",
        "draft-simple",
        "draft-eagle3",
        "draft-mtp",
        "draft-dflash",
        "draft-dspark",
        "draft-dflash2",
        "draft-lilicorr",
        "ngram-simple",
        "ngram-map-k",
        "ngram-map-k4v",
        "ngram-mod",
        "ngram-cache",
      ],
    },
    isRepeatable: true,
  },
  "--spec-ngram-mod-n-min": {
    name: "--spec-ngram-mod-n-min",
    description:
      "Minimum number of ngram tokens to use for ngram-based speculative decoding (default: 48)",
    args: { name: "N" },
  },
  "--spec-ngram-mod-n-max": {
    name: "--spec-ngram-mod-n-max",
    description:
      "Maximum number of ngram tokens to use for ngram-based speculative decoding (default: 64)",
    args: { name: "N" },
  },
  "--spec-ngram-mod-n-match": {
    name: "--spec-ngram-mod-n-match",
    description: "Ngram-mod lookup length (default: 24)",
    args: { name: "N" },
  },
  "--spec-ngram-simple-size-n": {
    name: "--spec-ngram-simple-size-n",
    description:
      "Ngram size N for ngram-simple speculative decoding, length of lookup n-gram (default: 12)",
    args: { name: "N" },
  },
  "--spec-ngram-simple-size-m": {
    name: "--spec-ngram-simple-size-m",
    description:
      "Ngram size M for ngram-simple speculative decoding, length of draft m-gram (default: 48)",
    args: { name: "N" },
  },
  "--spec-ngram-simple-min-hits": {
    name: "--spec-ngram-simple-min-hits",
    description:
      "Minimum hits for ngram-simple speculative decoding (default: 1)",
    args: { name: "N" },
  },
  "--spec-ngram-map-k-size-n": {
    name: "--spec-ngram-map-k-size-n",
    description:
      "Ngram size N for ngram-map-k speculative decoding, length of lookup n-gram (default: 12)",
    args: { name: "N" },
  },
  "--spec-ngram-map-k-size-m": {
    name: "--spec-ngram-map-k-size-m",
    description:
      "Ngram size M for ngram-map-k speculative decoding, length of draft m-gram (default: 48)",
    args: { name: "N" },
  },
  "--spec-ngram-map-k-min-hits": {
    name: "--spec-ngram-map-k-min-hits",
    description:
      "Minimum hits for ngram-map-k speculative decoding (default: 1)",
    args: { name: "N" },
  },
  "--spec-ngram-map-k4v-size-n": {
    name: "--spec-ngram-map-k4v-size-n",
    description:
      "Ngram size N for ngram-map-k4v speculative decoding, length of lookup n-gram (default: 12)",
    args: { name: "N" },
  },
  "--spec-ngram-map-k4v-size-m": {
    name: "--spec-ngram-map-k4v-size-m",
    description:
      "Ngram size M for ngram-map-k4v speculative decoding, length of draft m-gram (default: 48)",
    args: { name: "N" },
  },
  "--spec-ngram-map-k4v-min-hits": {
    name: "--spec-ngram-map-k4v-min-hits",
    description:
      "Minimum hits for ngram-map-k4v speculative decoding (default: 1)",
    args: { name: "N" },
  },
  "--draft": {
    name: ["--draft", "--draft-n", "--draft-max"],
    description: "Removed, use --spec-draft-n-max or --spec-ngram-mod-n-max",
    args: { name: "N" },
    deprecated: true,
  },
  "--draft-min": {
    name: ["--draft-min", "--draft-n-min"],
    description: "Removed, use --spec-draft-n-min or --spec-ngram-mod-n-min",
    args: { name: "N" },
    deprecated: true,
  },
} satisfies Record<string, Fig.Option>;

export const shared = {
  "--kv-unified": {
    name: ["-kvu", "--kv-unified", "-no-kvu", "--no-kv-unified"],
    description:
      "Use single unified KV buffer shared across all sequences (default: enabled if number of slots is auto)",
  },
  "--verbose-prompt": {
    name: "--verbose-prompt",
    description: "Print a verbose prompt before generation (default: false)",
  },
  "--display-prompt": {
    name: ["--display-prompt", "--no-display-prompt"],
    description: "Whether to print prompt at generation (default: true)",
  },
  "--color": {
    name: ["-co", "--color"],
    description:
      "Colorize output to distinguish prompt and user input from generations ('on', 'off', or 'auto', default: 'auto')",
    args: { name: "value", suggestions: ["on", "off", "auto"] },
  },
  "--ctx-checkpoints": {
    name: ["-ctxcp", "--ctx-checkpoints", "--swa-checkpoints"],
    description:
      "Max number of context checkpoints to create per slot (default: 32)",
    args: { name: "N" },
  },
  "--cache-ram": {
    name: ["-cram", "--cache-ram"],
    description:
      "Set the maximum cache size in MiB (default: 8192, -1 = no limit, 0 = disable)",
    args: { name: "N" },
  },
  "--context-shift": {
    name: ["--context-shift", "--no-context-shift"],
    description:
      "Whether to use context shift on infinite text generation (default: disabled)",
  },
  "--system-prompt": {
    name: ["-sys", "--system-prompt"],
    description:
      "System prompt to use with model (if applicable, depending on chat template)",
    args: { name: "PROMPT" },
  },
  "--system-prompt-file": {
    name: ["-sysf", "--system-prompt-file"],
    description: "A file containing the system prompt (default: none)",
    args: { name: "FNAME", template: "filepaths" },
  },
  "--reverse-prompt": {
    name: ["-r", "--reverse-prompt"],
    description:
      "Halt generation at PROMPT, return control in interactive mode",
    args: { name: "PROMPT" },
    isRepeatable: true,
  },
  "--special": {
    name: ["-sp", "--special"],
    description: "Special tokens output enabled (default: false)",
  },
  "--single-turn": {
    name: ["-st", "--single-turn"],
    description:
      "Run conversation for a single turn only, then exit; not interactive if the first turn is given with --prompt (default: false)",
  },
  "--multiline-input": {
    name: ["-mli", "--multiline-input"],
    description:
      "Allows you to write or paste multiple lines without ending each in '\\'",
  },
  "--warmup": {
    name: ["--warmup", "--no-warmup"],
    description:
      "Whether to perform warmup with an empty run (default: enabled)",
  },
  "--mmproj": {
    name: ["-mm", "--mmproj"],
    description: "Path to a multimodal projector file; can be omitted with -hf",
    args: { name: "FILE", generators: gguf },
  },
  "--mmproj-url": {
    name: ["-mmu", "--mmproj-url"],
    description: "URL to a multimodal projector file",
    args: { name: "URL" },
  },
  "--mmproj-auto": {
    name: ["--mmproj-auto", "--no-mmproj", "--no-mmproj-auto"],
    description:
      "Whether to use multimodal projector file (if available), useful when using -hf (default: enabled)",
  },
  "--mmproj-offload": {
    name: ["--mmproj-offload", "--no-mmproj-offload"],
    description:
      "Whether to enable GPU offloading for multimodal projector (default: enabled)",
  },
  "--mmproj-device": {
    name: ["-mmdev", "--mmproj-device"],
    description:
      "Device to use for the multimodal projector (none = don't offload, default: follows --device)",
    args: { name: "DEVICE" },
  },
  "--image": {
    name: ["--image", "--audio", "--video"],
    description:
      "Path to an image, audio, or video file; use with multimodal models, use comma-separated values for multiple files",
    args: { name: "FILE", template: "filepaths" },
    isRepeatable: true,
  },
  "--image-min-tokens": {
    name: "--image-min-tokens",
    description:
      "Minimum number of tokens each image can take, only used by vision models with dynamic resolution (default: read from model)",
    args: { name: "N" },
  },
  "--image-max-tokens": {
    name: "--image-max-tokens",
    description:
      "Maximum number of tokens each image can take, only used by vision models with dynamic resolution (default: read from model)",
    args: { name: "N" },
  },
  "--video-fps": {
    name: "--video-fps",
    description: "Target video frame rate (default: 4.0)",
    args: { name: "N" },
  },
  "--video-timestamp-interval": {
    name: "--video-timestamp-interval",
    description:
      "Interval in milliseconds between text timestamps (default: 5000)",
    args: { name: "N" },
  },
  "--video-ffmpeg-dir": {
    name: "--video-ffmpeg-dir",
    description:
      "Path to the directory containing ffmpeg and ffprobe (default: search in PATH)",
    args: { name: "DIR", template: "folders" },
  },
  "--chat-template-kwargs": {
    name: "--chat-template-kwargs",
    description:
      'Sets additional params for the json template parser, must be a valid json object string, e.g. \'{"key1":"value1","key2":"value2"}\'',
    args: { name: "STRING" },
  },
  "--jinja": {
    name: ["--jinja", "--no-jinja"],
    description:
      "Whether to use jinja template engine for chat (default: enabled)",
  },
  "--reasoning-format": {
    name: "--reasoning-format",
    description:
      "Controls whether thought tags are allowed and/or extracted from the response, and in which format they're returned (default: auto)",
    args: {
      name: "FORMAT",
      suggestions: [
        {
          name: "none",
          description: "Leaves thoughts unparsed in `message.content`",
        },
        {
          name: "deepseek",
          description: "Puts thoughts in `message.reasoning_content`",
        },
        {
          name: "deepseek-legacy",
          description:
            "Keeps `<think>` tags in `message.content` while also populating `message.reasoning_content`",
        },
      ],
    },
  },
  "--reasoning": {
    name: ["-rea", "--reasoning"],
    description:
      "Use reasoning/thinking in the chat ('on', 'off', or 'auto', default: 'auto' (detect from template))",
    args: { name: "value", suggestions: ["on", "off", "auto"] },
  },
  "--reasoning-effort": {
    name: "--reasoning-effort",
    description:
      "Reasoning effort level given to the chat template (default: default)",
    args: {
      name: "LEVEL",
      suggestions: [
        { name: "default", description: "Keep the template default" },
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh",
        "max",
      ],
    },
  },
  "--reasoning-budget": {
    name: "--reasoning-budget",
    description:
      "Token budget for thinking: -1 for unrestricted, 0 for immediate end, N>0 for token budget (default: -1)",
    args: { name: "N" },
  },
  "--reasoning-budget-message": {
    name: "--reasoning-budget-message",
    description:
      "Message injected before the end-of-thinking tag when reasoning budget is exhausted (default: none)",
    args: { name: "MESSAGE" },
  },
  "--reasoning-preserve": {
    name: ["--reasoning-preserve", "--no-reasoning-preserve"],
    description:
      "Preserve the reasoning trace in the full history, not just the last assistant message (default: enabled)",
  },
  "--chat-template": {
    name: "--chat-template",
    description:
      "Set a custom jinja chat template, or one of the built-in templates (default: template taken from the model's metadata)",
    args: { name: "JINJA_TEMPLATE", suggestions: chatTemplates },
  },
  "--chat-template-file": {
    name: "--chat-template-file",
    description:
      "Set a custom jinja chat template file (default: template taken from the model's metadata)",
    args: { name: "JINJA_TEMPLATE_FILE", generators: jinja },
  },
  "--skip-chat-parsing": {
    name: ["--skip-chat-parsing", "--no-skip-chat-parsing"],
    description:
      "Force a pure content parser, even if a Jinja template is specified; model will output everything in the content section, including any reasoning and/or tool calls (default: disabled)",
  },
  "--simple-io": {
    name: "--simple-io",
    description:
      "Use basic IO for better compatibility in subprocesses and limited consoles",
  },
  "--log-prompts-dir": {
    name: "--log-prompts-dir",
    description:
      "Log prompts to directory (auto-created if not present; only used for debugging, default: disabled)",
    args: { name: "PATH", template: "folders" },
  },
  "--gpt-oss-20b-default": {
    name: "--gpt-oss-20b-default",
    description:
      "Use gpt-oss-20b (note: can download weights from the internet)",
  },
  "--gpt-oss-120b-default": {
    name: "--gpt-oss-120b-default",
    description:
      "Use gpt-oss-120b (note: can download weights from the internet)",
  },
  "--vision-gemma-4b-default": {
    name: "--vision-gemma-4b-default",
    description:
      "Use Gemma 3 4B QAT (note: can download weights from the internet)",
  },
  "--vision-gemma-12b-default": {
    name: "--vision-gemma-12b-default",
    description:
      "Use Gemma 3 12B QAT (note: can download weights from the internet)",
  },
  "--spec-default": {
    name: "--spec-default",
    description: "Enable default speculative decoding config",
  },
  "--chunks": {
    name: "--chunks",
    description: "Max number of chunks to process (default: -1, -1 = all)",
    args: { name: "N" },
  },
  "--pooling": {
    name: "--pooling",
    description:
      "Pooling type for embeddings, use model default if unspecified",
    args: {
      name: "value",
      suggestions: ["none", "mean", "cls", "last", "rank"],
    },
  },
  "--embd-normalize": {
    name: "--embd-normalize",
    description: "Normalisation for embeddings (default: 2)",
    args: {
      name: "N",
      suggestions: [
        { name: "-1", description: "None" },
        { name: "0", description: "Max absolute int16" },
        { name: "1", description: "Taxicab" },
        { name: "2", description: "Euclidean" },
        { name: "3", description: "P-norm (any value above 2)" },
      ],
    },
  },
  "--tts-lang": {
    name: "--tts-lang",
    description: "Language (ISO 639-1) for audio generation",
    args: { name: "LANG" },
  },
  "--tts-voice": {
    name: "--tts-voice",
    description: "Voice for audio generation (model-dependent)",
    args: { name: "VOICE" },
  },
  "--embd-gemma-default": {
    name: "--embd-gemma-default",
    description:
      "Use default EmbeddingGemma model (note: can download weights from the internet)",
  },
} satisfies Record<string, Fig.Option>;

// Options from `shared` by key
export const pick = (...keys: (keyof typeof shared)[]): Options => {
  const picked: Options = {};
  for (const key of keys) {
    picked[key] = shared[key];
  }
  return picked;
};

const completionSpec: Fig.Spec = {
  name: "llama-cli",
  description: "Chat with a llama.cpp model in the terminal",
  options: optionList(
    common,
    {
      "--verbosity": {
        ...common["--verbosity"],
        description:
          "Set the verbosity threshold. Messages with a higher verbosity will be ignored (default: 1)",
      },
    },
    sampling,
    speculative,
    pick(
      "--verbose-prompt",
      "--display-prompt",
      "--color",
      "--ctx-checkpoints",
      "--cache-ram",
      "--context-shift",
      "--system-prompt",
      "--system-prompt-file",
      "--reverse-prompt",
      "--special",
      "--single-turn",
      "--multiline-input",
      "--warmup",
      "--mmproj",
      "--mmproj-url",
      "--mmproj-auto",
      "--mmproj-offload",
      "--mmproj-device",
      "--image",
      "--image-min-tokens",
      "--image-max-tokens",
      "--video-fps",
      "--video-timestamp-interval",
      "--video-ffmpeg-dir",
      "--chat-template-kwargs",
      "--jinja",
      "--reasoning-format",
      "--reasoning",
      "--reasoning-effort",
      "--reasoning-budget",
      "--reasoning-budget-message",
      "--reasoning-preserve",
      "--chat-template",
      "--chat-template-file",
      "--skip-chat-parsing",
      "--simple-io",
      "--log-prompts-dir",
      "--gpt-oss-20b-default",
      "--gpt-oss-120b-default",
      "--vision-gemma-4b-default",
      "--vision-gemma-12b-default",
      "--spec-default"
    ),
    {
      "--server-base": {
        name: "--server-base",
        description:
          "Connect to this server instead of starting a new one, example: 'http://localhost:9931' (default: none)",
        args: { name: "URL" },
      },
      "--show-timings": {
        name: ["--show-timings", "--no-show-timings"],
        description:
          "Whether to show timing information after each response (default: true)",
      },
      "--output": outputFile(""),
    }
  ),
};

export default completionSpec;
