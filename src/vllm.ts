// vLLM v0.34.0 (PyPI "latest" of vllm, released 2026-11-16, 2026-12-04). Source: argparse definitions at the v0.34.0 tag
// (vllm/entrypoints/cli/**, vllm/entrypoints/common/cli_args.py, vllm/entrypoints/launchers/run_batch.py,
// vllm/engine/arg_utils.py, vllm/config/**, vllm/benchmarks/**) and the CLI reference generated from those
// parsers at https://docs.vllm.ai/en/v0.34.0/cli/. Not run locally: installing vllm pulls torch.
// Enum lists below are baked from source (QuantizationMethods, LoadFormats, the tool and reasoning parser
// registries, AttentionBackendEnum); plugins can register more. ponytail: re-bake on sync.
// Not listed: the `None` choice argparse shows for optional enums (same as leaving the flag unset).

const quantizationMethods = [
  "awq",
  "auto_awq",
  "fp8",
  "w4afp8",
  "fbgemm_fp8",
  "modelopt",
  "modelopt_fp4",
  "modelopt_mxfp8",
  "modelopt_mixed",
  "auto_gptq",
  "gptq",
  "gptq_marlin",
  "awq_marlin",
  "humming",
  "compressed-tensors",
  "experts_int8",
  "quark",
  "moe_wna16",
  "torchao",
  "inc",
  "mxfp4",
  "gpt_oss_mxfp4",
  "deepseek_v4_fp8",
  "online",
  "fp8_per_tensor",
  "fp8_per_block",
  "fp8_per_channel",
  "int8_per_channel_weight_only",
  "nvfp4_per_token",
  "mxfp8",
  "lut_b_moe",
  "mxfp4_hadamard32",
];

const loadFormats = [
  "auto",
  "hf",
  "dummy",
  "fastsafetensors",
  "instanttensor",
  "ipc_cache",
  "mistral",
  "modelexpress",
  "npcache",
  "pt",
  "runai_streamer",
  "runai_streamer_sharded",
  "safetensors",
  "sharded_state",
  "tensorizer",
];

const toolCallParsers = [
  "dots",
  "deepseek_v3",
  "deepseek_v31",
  "deepseek_v32",
  "deepseek_v4",
  "deepseek_v41",
  "cohere_command3",
  "cohere_command4",
  "ernie45",
  "glm45",
  "glm47",
  "ling3",
  "granite-20b-fc",
  "granite",
  "granite4",
  "granite_toolcall_parser",
  "hermes",
  "hf",
  "beam",
  "poolside_v1",
  "hunyuan_a13b",
  "hy_v3",
  "hy_v4",
  "internlm",
  "jamba",
  "lfm2",
  "kimi_k2",
  "kimi_k3",
  "k2_horizon",
  "llama3_json",
  "llama4_json",
  "llama4_pythonic",
  "longcat",
  "mimo",
  "minimax_m2",
  "minimax_m3",
  "minicpm5",
  "mistral",
  "olmo3",
  "plamo3",
  "muse",
  "muse_glimmer",
  "musespark",
  "openai",
  "phi4_mini_json",
  "pythonic",
  "qwen3_coder",
  "qwen3_json",
  "qwen3_xml",
  "ripple",
  "seed_oss",
  "step3",
  "step3p5",
  "step5",
  "inkling",
  "xlam",
  "gigachat3",
  "functiongemma",
  "gemma4",
  "apertus",
  "zaya",
  "zaya_xml",
];

const reasoningParsers = [
  "none",
  "deepseek_r1",
  "deepseek_v3",
  "deepseek_v4",
  "deepseek_v41",
  "poolside_v1",
  "cohere_command3",
  "cohere_command4",
  "ernie45",
  "gemma4",
  "glm45",
  "glm47",
  "ling3",
  "openai_gptoss",
  "granite",
  "granite_thinking_parser",
  "hf",
  "beam",
  "holo2",
  "hunyuan_a13b",
  "hy_v3",
  "hy_v4",
  "kimi_k2",
  "kimi_k3",
  "k2_horizon",
  "mimo",
  "minicpmv",
  "minimax_m2",
  "minimax_m2_append_think",
  "minimax_m3",
  "mistral",
  "nemotron_v3",
  "olmo3",
  "plamo3",
  "muse",
  "muse_glimmer",
  "musespark",
  "qwen3",
  "ripple",
  "seed_oss",
  "step3",
  "step3p5",
  "step5",
  "inkling",
  "zaya",
];

// AttentionBackendEnum member names; only --attention-backend also accepts "auto"
const attentionBackends = [
  "FLASH_ATTN",
  "FLASH_ATTN_DIFFKV",
  "TRITON_ATTN",
  "TRITON_ATTN_DIFFKV",
  "TRITON_FLASH_ATTN",
  "ROCM_ATTN",
  "ROCM_SEGMENTED_ATTN",
  "ROCM_AITER_MLA",
  "ROCM_AITER_TRITON_MLA",
  "ROCM_AITER_FA",
  "ROCM_AITER_MLA_SPARSE",
  "XPU_MLA_SPARSE",
  "TORCH_SDPA",
  "FLASHINFER",
  "FLASHINFER_TS",
  "TRITON_FLASHINFER",
  "FLASHINFER_MLA",
  "TOKENSPEED_MLA",
  "FLASHINFER_MLA_SPARSE",
  "FLASHINFER_MLA_SPARSE_SM120",
  "FLASHINFER_MLA_SPARSE_SM90",
  "TRITON_MLA",
  "CUTLASS_MLA",
  "FLASHMLA",
  "FLASHMLA_SPARSE",
  "FLASHMLA_SPARSE_DSV4",
  "FLASHINFER_MLA_SPARSE_DSV4",
  "ROCM_FLASHMLA_SPARSE_DSV4",
  "FLASHMLA_SPARSE_DSV41",
  "FLASHINFER_MLA_SPARSE_DSV41",
  "ROCM_FLASHMLA_SPARSE_DSV41",
  "FLASHMLA_MEGA_ATTN_DSV41",
  "B12X",
  "FLASH_ATTN_MLA",
  "FLASH_ATTN_MLA_SPARSE",
  "FLASH_ATTN_MLA_SPARSE_FA4",
  "MINIMAX_M3_SPARSE",
  "CUTLASS_MSA",
  "TRITON_MSA",
  "STEP5_DSA",
  "KIMI_K3_KV_BALANCED_MLA",
  "NO_ATTENTION",
  "FLEX_ATTENTION",
  "HPC_ATTN",
  "ROCM_AITER_UNIFIED_ATTN",
  "CPU_ATTN",
  "CPU_MLA",
  "AMX_MLA",
  "TURBOQUANT",
  "ROCM_OCTAVE",
  "ULTRAQUANT",
  "CUSTOM",
];

// ModelConfig
const modelConfigOptions: Fig.Option[] = [
  {
    name: "--model",
    description: "Name or path of the Hugging Face model to use",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--runner",
    description: "The type of model runner to use",
    args: {
      name: "choice",
      suggestions: ["auto", "draft", "generate", "pooling"],
    },
  },
  {
    name: "--convert",
    description:
      "Convert the model using adapters defined in vllm.model_executor.models.adapters",
    args: {
      name: "choice",
      suggestions: ["auto", "classify", "embed", "none"],
    },
  },
  {
    name: "--tokenizer",
    description: "Name or path of the Hugging Face tokenizer to use",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--tokenizer-mode",
    description: "Tokenizer mode",
    args: {
      name: "choice",
      suggestions: [
        "alpamayo2_super",
        "auto",
        "cohere",
        "deepseek_v32",
        "deepseek_v4",
        "glm5_next",
        "hf",
        "inkling",
        "kimi_k3",
        "mistral",
      ],
    },
  },
  {
    name: ["--trust-remote-code", "--no-trust-remote-code"],
    description:
      "Trust remote code (e.g., from HuggingFace) when downloading the model and tokenizer",
  },
  {
    name: "--dtype",
    description: "Data type for model weights and activations",
    args: {
      name: "choice",
      suggestions: ["auto", "bfloat16", "float", "float16", "float32", "half"],
    },
  },
  {
    name: "--seed",
    description: "Random seed for reproducibility",
    args: { name: "int" },
  },
  {
    name: "--hf-config-path",
    description: "Name or path of the Hugging Face config to use",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--allowed-local-media-path",
    description:
      "Allowing API requests to read local images or videos from directories specified by the server file system",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--allowed-media-domains",
    description:
      "If set, only media URLs that belong to this domain can be used for multi-modal inputs",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--revision",
    description: "The specific model version to use",
    args: { name: "value" },
  },
  {
    name: "--code-revision",
    description:
      "The specific revision to use for the model code on the Hugging Face Hub",
    args: { name: "value" },
  },
  {
    name: "--tokenizer-revision",
    description:
      "The specific revision to use for the tokenizer on the Hugging Face Hub",
    args: { name: "value" },
  },
  {
    name: "--max-model-len",
    description: "Model context length (prompt and output)",
    args: { name: "int" },
  },
  {
    name: ["--quantization", "-q"],
    description: "Method used to quantize the weights",
    args: { name: "choice", suggestions: quantizationMethods },
  },
  {
    name: "--quantization-config",
    description: "User-facing quantization configuration",
    args: { name: "json" },
  },
  {
    name: [
      "--allow-deprecated-quantization",
      "--no-allow-deprecated-quantization",
    ],
    description: "Whether to allow deprecated quantization methods",
  },
  {
    name: ["--enforce-eager", "--no-enforce-eager"],
    description: "Whether to always use eager-mode PyTorch",
  },
  {
    name: ["--enable-return-routed-experts", "--disable-return-routed-experts"],
    description: "Capture and return routed-experts auxiliary outputs",
  },
  {
    name: ["--return-sampling-mask", "--no-return-sampling-mask"],
    description:
      "Whether to return the post-processing token support for each sample",
  },
  {
    name: "--max-logprobs",
    description:
      "Maximum number of log probabilities to return when logprobs is specified in SamplingParams",
    args: { name: "int" },
  },
  {
    name: "--logprobs-mode",
    description:
      "Indicates the content returned in the logprobs and prompt_logprobs",
    args: {
      name: "choice",
      suggestions: [
        "processed_logits",
        "processed_logprobs",
        "raw_logits",
        "raw_logprobs",
      ],
    },
  },
  {
    name: ["--use-fp64-gumbel", "--no-use-fp64-gumbel"],
    description:
      "Whether to use FP64 (instead of FP32) random noise for Gumbel-max and equivalent exponential-race sampling",
  },
  {
    name: ["--enable-trace-replay", "--disable-trace-replay"],
    description:
      "Whether to allow requests to set SamplingParams.trace_decode_token_ids, which forces decoding to follow a predetermined token sequence while still computing real logprobs",
  },
  {
    name: ["--disable-sliding-window", "--enable-sliding-window"],
    description: "Whether to disable sliding window",
  },
  {
    name: ["--disable-cascade-attn", "--enable-cascade-attn"],
    description:
      "--disable-cascade-attn is deprecated and has no effect since cascade attention has been removed",
    deprecated: true,
  },
  {
    name: ["--skip-tokenizer-init", "--no-skip-tokenizer-init"],
    description: "Skip initialization of tokenizer and detokenizer",
  },
  {
    name: ["--enable-prompt-embeds", "--disable-prompt-embeds"],
    description:
      "If True, enables passing text embeddings as inputs via the prompt_embeds key",
  },
  {
    name: "--served-model-name",
    description: "The model name(s) used in the API",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--config-format",
    description: "The format of the model config to load",
    args: { name: "choice", suggestions: ["auto", "hf", "mistral"] },
  },
  {
    name: "--hf-token",
    description:
      "The token to use as HTTP bearer authorization for remote files",
    args: { name: "value", isOptional: true },
  },
  {
    name: "--hf-overrides",
    description:
      "If a dictionary, contains arguments to be forwarded to the Hugging Face config",
    args: { name: "json" },
  },
  {
    name: "--model-class-overrides",
    description:
      'Override the model class used for one or more architectures, mapping the architecture name to a "module:class" target (the same format accepted by ModelRegistry.register_model)',
    args: { name: "json" },
  },
  {
    name: "--pooler-config",
    description:
      "Pooler config which controls the behaviour of output pooling in pooling models",
    args: { name: "json" },
  },
  {
    name: "--generation-config",
    description: "The folder path to the generation config",
    args: { name: "path", template: "folders", suggestions: ["auto", "vllm"] },
  },
  {
    name: "--override-generation-config",
    description: "Overrides or sets generation config",
    args: { name: "json" },
  },
  {
    name: ["--enable-sleep-mode", "--disable-sleep-mode"],
    description:
      "Enable sleep mode for the engine (only cuda and hip platforms are supported)",
  },
  {
    name: "--sleep-mode-backend",
    description: "Mechanism used to free and restore GPU state for sleep mode",
    args: { name: "value" },
  },
  {
    name: [
      "--sleep-mode-offload-cudagraph",
      "--no-sleep-mode-offload-cudagraph",
    ],
    description:
      "Back up CUDA graph memory to CPU during sleep, restored in place on wake",
  },
  {
    name: "--sleep-preserve-parameter-names",
    description: "Parameter-name globs to preserve across level-2 sleep",
    args: { name: "value", isVariadic: true },
  },
  {
    name: ["--enable-cumem-allocator", "--disable-cumem-allocator"],
    description:
      "Enable the custom cumem allocator to leverage advanced GPU memory allocation features such as multi-node NVLink support",
  },
  {
    name: ["--enable-nccl-comm-suspend", "--disable-nccl-comm-suspend"],
    description:
      "Enable releasing NCCL communicator memory during sleep mode (ncclCommSuspend/ncclCommResume)",
  },
  {
    name: [
      "--checkpoint-prepare-on-startup",
      "--no-checkpoint-prepare-on-startup",
    ],
    description:
      "Prepare each engine for a process checkpoint once it starts, as /checkpoint/prepare does",
  },
  {
    name: "--model-impl",
    description: "Which implementation of the model to use",
    args: {
      name: "choice",
      suggestions: ["auto", "terratorch", "transformers", "vllm"],
    },
  },
  {
    name: "--logits-processors",
    description:
      "One or more logits processors' fully-qualified class names or class definitions",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--io-processor-plugin",
    description: "IOProcessor plugin name to load at model startup",
    args: { name: "value" },
  },
  {
    name: "--renderer-num-workers",
    description: "Number of worker threads in the renderer thread pool",
    args: { name: "int" },
  },
];

// LoadConfig
const loadConfigOptions: Fig.Option[] = [
  {
    name: "--load-format",
    description: "The format of the model weights to load",
    args: { name: "choice", suggestions: loadFormats },
  },
  {
    name: "--download-dir",
    description:
      "Directory to download and load the weights, default to the default cache directory of Hugging Face",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--safetensors-load-strategy",
    description: "Specifies the loading strategy for safetensors weights",
    args: {
      name: "choice",
      suggestions: ["eager", "lazy", "prefetch", "torchao"],
    },
  },
  {
    name: "--safetensors-prefetch-num-threads",
    description:
      "Number of worker threads used to prefetch safetensors checkpoint files into the OS page cache when safetensors prefetching is enabled",
    args: { name: "int" },
  },
  {
    name: "--safetensors-prefetch-block-size",
    description:
      "Read size in bytes for each safetensors checkpoint file prefetch",
    args: { name: "int" },
  },
  {
    name: "--model-loader-extra-config",
    description: "Extra config for model loader",
    args: { name: "json" },
  },
  {
    name: "--ignore-patterns",
    description: "The list of patterns to ignore when loading the model",
    args: { name: "value", isVariadic: true },
  },
  {
    name: ["--use-tqdm-on-load", "--no-use-tqdm-on-load"],
    description:
      "Whether to enable tqdm for showing progress bar when loading model weights",
  },
  {
    name: "--pt-load-map-location",
    description:
      'The map location for loading pytorch checkpoint, to support loading checkpoints can only be loaded on certain devices like "cuda", this is equivalent to {"": "cuda"}',
    args: { name: "json" },
  },
  {
    name: ["--shuffle-safetensors-files", "--no-shuffle-safetensors-files"],
    description:
      "Whether to shuffle the safetensors checkpoint files during loading",
  },
];

// AttentionConfig
const attentionConfigOptions: Fig.Option[] = [
  {
    name: "--attention-backend",
    description: "Attention backend to use",
    args: { name: "choice", suggestions: ["auto", ...attentionBackends] },
  },
];

// MambaConfig
const mambaConfigOptions: Fig.Option[] = [
  {
    name: "--mamba-backend",
    description: "Mamba SSU backend to use",
    args: { name: "choice", suggestions: ["triton", "flashinfer", "cpu"] },
  },
  {
    name: "--mamba-ssu-algorithm",
    description:
      "Selective state update algorithm to use with the FlashInfer backend",
    args: {
      name: "choice",
      suggestions: ["auto", "horizontal", "simple", "vertical"],
    },
  },
  {
    name: [
      "--enable-mamba-cache-stochastic-rounding",
      "--disable-mamba-cache-stochastic-rounding",
    ],
    description:
      "Enable stochastic rounding when writing SSM state to fp16 cache",
  },
  {
    name: "--mamba-cache-philox-rounds",
    description:
      "Number of Philox PRNG rounds for stochastic rounding random number generation",
    args: { name: "int" },
  },
];

// StructuredOutputsConfig
const structuredOutputsConfigOptions: Fig.Option[] = [
  {
    name: "--reasoning-parser",
    description:
      "Select the reasoning parser depending on the model that you're using",
    args: { name: "choice", suggestions: reasoningParsers },
  },
  {
    name: "--reasoning-parser-plugin",
    description:
      "Path to a dynamically reasoning parser plugin that can be dynamically loaded and registered",
    args: { name: "path", template: "filepaths" },
  },
];

// ParallelConfig
const parallelConfigOptions: Fig.Option[] = [
  {
    name: "--distributed-executor-backend",
    description:
      'Backend to use for distributed model workers, either "ray" or "mp" (multiprocessing)',
    args: {
      name: "choice",
      suggestions: ["external_launcher", "mp", "ray", "uni"],
    },
  },
  {
    name: ["--pipeline-parallel-size", "-pp"],
    description: "Number of pipeline parallel groups",
    args: { name: "int" },
  },
  {
    name: "--master-addr",
    description:
      "Distributed master address for multi-node distributed inference when distributed_executor_backend is mp",
    args: { name: "value" },
  },
  {
    name: "--master-port",
    description:
      "Distributed master port for multi-node distributed inference when distributed_executor_backend is mp",
    args: { name: "int" },
  },
  {
    name: ["--nnodes", "-n"],
    description:
      "Num of nodes for multi-node distributed inference when distributed_executor_backend is mp",
    args: { name: "int" },
  },
  {
    name: ["--node-rank", "-r"],
    description:
      "Distributed node rank for multi-node distributed inference when distributed_executor_backend is mp",
    args: { name: "int" },
  },
  {
    name: "--distributed-timeout-seconds",
    description:
      "Timeout in seconds for distributed operations (e.g., init_process_group)",
    args: { name: "int" },
  },
  {
    name: "--cpu-distributed-timeout-seconds",
    description: "Timeout (in seconds) for cpu communication groups",
    args: { name: "int" },
  },
  {
    name: ["--numa-bind", "--no-numa-bind"],
    description: "Enable NUMA binding for GPU worker subprocesses",
  },
  {
    name: "--numa-bind-nodes",
    description: "NUMA node to bind each GPU worker to",
    args: { name: "int", isVariadic: true },
  },
  {
    name: "--numa-bind-cpus",
    description: "Optional CPU lists to bind each GPU worker to",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--device-ids",
    description:
      'Comma-separated physical GPU device IDs or UUIDs to use (e.g. --device-ids "2,3,5,7")',
    args: { name: "value" },
  },
  {
    name: ["--tensor-parallel-size", "-tp"],
    description: "Number of tensor parallel groups",
    args: { name: "int" },
  },
  {
    name: ["--decode-context-parallel-size", "-dcp"],
    description: "Number of ranks that shard the decode KV cache",
    args: { name: "int" },
  },
  {
    name: "--dcp-comm-backend",
    description: "Communication backend for Decode Context Parallel (DCP)",
    args: { name: "choice", suggestions: ["a2a", "ag_rs"] },
  },
  {
    name: ["--dcp-q-replicate", "--no-dcp-q-replicate"],
    description:
      "Replicate the MLA query projection within each DCP group so decode can skip the query all-gather",
  },
  {
    name: "--dcp-kv-cache-interleave-size",
    description:
      "Interleave size of kv_cache storage while using DCP (replaced by --cp-kv-cache-interleave-size)",
    args: { name: "int" },
  },
  {
    name: "--cp-kv-cache-interleave-size",
    description: "Interleave size of kv_cache storage while using DCP",
    args: { name: "int" },
  },
  {
    name: ["--prefill-context-parallel-size", "-pcp"],
    description: "Number of ranks that split prefill sequence computation",
    args: { name: "int" },
  },
  {
    name: ["--data-parallel-size", "-dp"],
    description: "Number of data parallel groups",
    args: { name: "int" },
  },
  {
    name: ["--data-parallel-rank", "-dpn"],
    description: "Data parallel rank of this instance",
    args: { name: "int" },
  },
  {
    name: ["--data-parallel-start-rank", "-dpr"],
    description: "Starting data parallel rank for secondary nodes",
    args: { name: "int" },
  },
  {
    name: ["--data-parallel-size-local", "-dpl"],
    description: "Number of data parallel replicas to run on this node",
    args: { name: "int" },
  },
  {
    name: ["--data-parallel-address", "-dpa"],
    description: "Address of data parallel cluster head-node",
    args: { name: "value" },
  },
  {
    name: ["--data-parallel-rpc-port", "-dpp"],
    description: "Fixed port for data parallel RPC communication",
    args: { name: "int" },
  },
  {
    name: ["--data-parallel-backend", "-dpb"],
    description: 'Backend for data parallel, either "mp" or "ray"',
    args: { name: "choice", suggestions: ["mp", "ray"] },
  },
  {
    name: ["--data-parallel-hybrid-lb", "--no-data-parallel-hybrid-lb", "-dph"],
    description: 'Whether to use "hybrid" DP LB mode',
  },
  {
    name: [
      "--data-parallel-external-lb",
      "--no-data-parallel-external-lb",
      "-dpe",
    ],
    description: 'Whether to use "external" DP LB mode',
  },
  {
    name: ["--data-parallel-multi-port-external-lb", "-dpm"],
    description:
      "Run a node-local supervisor that launches one external-LB API server per local data parallel rank and exposes aggregated health on a supervisor port",
  },
  {
    name: ["--enable-hc-sp", "--disable-hc-sp"],
    description:
      "Enable sequence parallelism for HyperConnection (HC) computation",
  },
  {
    name: ["--enable-expert-parallel", "-ep", "--disable-expert-parallel"],
    description:
      "Use expert parallelism instead of tensor parallelism for MoE layers",
  },
  {
    name: [
      "--enable-batch-sharded-sampling",
      "--disable-batch-sharded-sampling",
    ],
    description: "Use sharded sampling across tensor parallel ranks",
  },
  {
    name: ["--enable-ep-weight-filter", "--disable-ep-weight-filter"],
    description:
      "Skip non-local expert weights during model loading when expert parallelism is active",
  },
  {
    name: "--all2all-backend",
    description: "All2All backend for MoE expert parallel communication",
    args: {
      name: "choice",
      suggestions: [
        "allgather_reducescatter",
        "deepep_high_throughput",
        "deepep_low_latency",
        "deepep_v2",
        "flashinfer_all2allv",
        "flashinfer_nvlink_one_sided",
        "flashinfer_nvlink_two_sided",
        "moonep",
        "mori",
        "mori_high_throughput",
        "mori_low_latency",
        "naive",
        "nixl_ep",
        "pplx",
      ],
    },
  },
  {
    name: ["--enable-dbo", "--disable-dbo"],
    description: "Enable dual batch overlap for the model executor",
  },
  {
    name: ["--enable-shm-tensor-arena", "--disable-shm-tensor-arena"],
    description:
      "Route large CPU tensors (e.g. multimodal pixel_values) in the engine→worker broadcast through a zero-copy shared-memory arena instead of sending a copy to every reader",
  },
  {
    name: "--ubatch-size",
    description: "Number of ubatch size",
    args: { name: "int" },
  },
  {
    name: ["--enable-elastic-ep", "--disable-elastic-ep"],
    description:
      "Enable elastic expert parallelism with stateless NCCL groups for DP/EP",
  },
  {
    name: "--elastic-ep-max-dp-size",
    description:
      "Maximum data parallel size supported by elastic expert parallelism",
    args: { name: "int" },
  },
  {
    name: "--dbo-decode-token-threshold",
    description:
      "The threshold for dual batch overlap for batches only containing decodes",
    args: { name: "int" },
  },
  {
    name: "--dp-sync-interval",
    description:
      "Steps between DP finish-sync all-reduces; must match across DP ranks",
    args: { name: "int" },
  },
  {
    name: "--dbo-prefill-token-threshold",
    description:
      "The threshold for dual batch overlap for batches that contain one or more prefills",
    args: { name: "int" },
  },
  {
    name: [
      "--disable-nccl-for-dp-synchronization",
      "--enable-nccl-for-dp-synchronization",
    ],
    description:
      "Forces the dp synchronization logic in vllm/v1/worker/dp_utils.py to use Gloo instead of NCCL for its all reduce",
  },
  {
    name: ["--enable-eplb", "--disable-eplb"],
    description: "Enable expert parallelism load balancing for MoE layers",
  },
  {
    name: "--eplb-config",
    description: "Expert parallelism configuration",
    args: { name: "json" },
  },
  {
    name: "--expert-placement-strategy",
    description: "The expert placement strategy for MoE layers",
    args: { name: "choice", suggestions: ["linear", "round_robin"] },
  },
  {
    name: "--max-parallel-loading-workers",
    description:
      "Maximum number of parallel loading workers when loading model sequentially in multiple batches",
    args: { name: "int" },
  },
  {
    name: ["--ray-workers-use-nsight", "--no-ray-workers-use-nsight"],
    description:
      "Whether to profile Ray workers with nsight, see https://docs.ray.io/en/latest/ray-observability/user-guides/profiling.html#profiling-nsight-profiler",
  },
  {
    name: ["--disable-custom-all-reduce", "--enable-custom-all-reduce"],
    description: "Disable the custom all-reduce kernel and fall back to NCCL",
  },
  {
    name: "--worker-cls",
    description: "The full name of the worker class to use",
    args: { name: "value" },
  },
  {
    name: "--worker-extension-cls",
    description: "The full name of the worker extension class to use",
    args: { name: "value" },
  },
  {
    name: ["--enable-fault-tolerance", "--disable-fault-tolerance"],
    description:
      "Enable fault tolerance for detailed error recovery, such as scaling down faulty DPEngineCores",
  },
  {
    name: "--fault-tolerance-config",
    description: "The configurations for fault tolerance",
    args: { name: "json" },
  },
];

// CacheConfig
const cacheConfigOptions: Fig.Option[] = [
  {
    name: "--block-size",
    description: "Size of a contiguous cache block in number of tokens",
    args: { name: "int" },
  },
  {
    name: ["--gpu-memory-utilization", "--device-memory-utilization"],
    description:
      "The fraction of GPU memory to be used for the model executor, which can range from 0 to 1",
    args: { name: "float" },
  },
  {
    name: "--kv-cache-memory-bytes",
    description: "Size of KV Cache per GPU in bytes",
    args: { name: "int" },
  },
  {
    name: ["--enable-extensible-kv-cache", "--disable-extensible-kv-cache"],
    description:
      "Reserve the KV cache address range with device virtual memory and commit physical pages after warmup, so the cache is sized from the memory actually free after CUDA graph capture rather than from a profiling estimate",
  },
  {
    name: "--kv-cache-dtype",
    description: "Data type for kv cache storage",
    args: {
      name: "choice",
      suggestions: [
        "auto",
        "bfloat16",
        "float16",
        "fp8",
        "fp8_ds_mla",
        "fp8_e4m3",
        "fp8_e5m2",
        "fp8_inc",
        "fp8_per_token_head",
        "int4_per_token_head",
        "int8_per_token_head",
        "nvfp4",
        "nvfp4_4over6",
        "nvfp4_ds_mla",
        "octave_k3v3",
        "octave_k3v3_compact",
        "octave_k3v4",
        "turboquant_3bit_nc",
        "turboquant_4bit_nc",
        "turboquant_k3v4_nc",
        "turboquant_k8v4",
        "ultraquant_4bit",
      ],
    },
  },
  {
    name: "--num-gpu-blocks-override",
    description: "Number of GPU blocks to use",
    args: { name: "int" },
  },
  {
    name: ["--enable-prefix-caching", "--disable-prefix-caching"],
    description: "Whether to enable prefix caching",
  },
  {
    name: "--prefix-caching-hash-algo",
    description: "Set the hash algorithm for prefix caching",
    args: {
      name: "choice",
      suggestions: ["sha256", "sha256_cbor", "xxhash", "xxhash_cbor"],
    },
  },
  {
    name: "--prefix-cache-retention-interval",
    description:
      "Token interval between retained sliding-window and Mamba prefix-cache checkpoints",
    args: { name: "int" },
  },
  {
    name: "--kv-cache-dtype-skip-layers",
    description: "Layer patterns to skip KV cache quantization",
    args: { name: "value", isVariadic: true },
  },
  {
    name: ["--kv-sharing-fast-prefill", "--no-kv-sharing-fast-prefill"],
    description:
      "In some KV sharing setups, e.g. YOCO (https://arxiv.org/abs/2405.05254), some layers can skip tokens corresponding to prefill",
  },
  {
    name: ["--swa-bounded-replay", "--no-swa-bounded-replay"],
    description:
      "Keep the sliding-window KV of models that support it (DeepSeek-V4.1) out of prefix caching and rebuild it after a prefix hit by recomputing the hit's last window",
  },
  {
    name: "--mamba-cache-dtype",
    description:
      "The data type to use for the Mamba cache (both the conv as well as the ssm state)",
    args: {
      name: "choice",
      suggestions: ["auto", "bfloat16", "float16", "float32"],
    },
  },
  {
    name: "--mamba-ssm-cache-dtype",
    description:
      "The data type to use for the Mamba cache (ssm state only, conv state will still be controlled by mamba_cache_dtype)",
    args: {
      name: "choice",
      suggestions: ["auto", "bfloat16", "float16", "float32"],
    },
  },
  {
    name: "--mamba-block-size",
    description:
      "Size of a contiguous cache block in number of tokens for mamba cache",
    args: { name: "int" },
  },
  {
    name: "--prefix-match-unit",
    description:
      "The finest token boundary (in tokens) a prefix-cache hit can land on",
    args: { name: "int" },
  },
  {
    name: "--mamba-cache-mode",
    description:
      "Deprecated and has no effect: Mamba prefix caching follows --enable-prefix-caching",
    args: { name: "choice", suggestions: ["align", "none"] },
    deprecated: true,
  },
  {
    name: [
      "--enable-mamba-shared-prefix-checkpoint",
      "--disable-mamba-shared-prefix-checkpoint",
    ],
    description:
      'Also register a Mamba "align" checkpoint at the shared-prefix junction -- where an EAGLE/MTP sibling was observed to resume -- instead of only at the prompt tail',
  },
  {
    name: "--replayssm-buffer-len",
    description: "ReplaySSM logical history length B for Mamba2",
    args: { name: "int" },
  },
  {
    name: ["--use-replayssm", "--no-use-replayssm"],
    description:
      "Use the ReplaySSM Mamba2 decode kernel: cache recent SSM inputs and skip the per-step full-state store, writing the checkpoint back only on flush",
  },
  {
    name: "--kv-offloading-size",
    description: "Size of the KV cache offloading buffer in GiB",
    args: { name: "float" },
  },
  {
    name: "--kv-offloading-backend",
    description: "The backend to use for KV cache offloading",
    args: { name: "choice", suggestions: ["lmcache", "native"] },
  },
];

// OffloadConfig
const offloadConfigOptions: Fig.Option[] = [
  {
    name: "--offload-backend",
    description: "The backend for weight offloading",
    args: { name: "choice", suggestions: ["auto", "prefetch", "uva"] },
  },
  {
    name: "--cpu-offload-gb",
    description: "The space in GiB to offload to CPU, per GPU",
    args: { name: "float" },
  },
  {
    name: "--cpu-offload-params",
    description:
      "The set of parameter name segments to target for CPU offloading",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--offload-group-size",
    description: "Group every N layers together",
    args: { name: "int" },
  },
  {
    name: "--offload-num-in-group",
    description: "Number of layers to offload per group",
    args: { name: "int" },
  },
  {
    name: "--offload-prefetch-step",
    description: "Number of layers to prefetch ahead",
    args: { name: "int" },
  },
  {
    name: "--offload-params",
    description:
      "The set of parameter name segments to target for prefetch offloading",
    args: { name: "value", isVariadic: true },
  },
];

// MultiModalConfig
const multiModalConfigOptions: Fig.Option[] = [
  {
    name: ["--language-model-only", "--no-language-model-only"],
    description:
      "If True, disables all multimodal inputs by setting all modality limits to 0",
  },
  {
    name: "--limit-mm-per-prompt",
    description:
      "The maximum number of input items and options allowed per prompt for each modality",
    args: { name: "json" },
  },
  {
    name: ["--enable-mm-embeds", "--disable-mm-embeds"],
    description:
      'If True, enables passing multimodal embeddings: for LLM class, this refers to tensor inputs under multi_modal_data; for the OpenAI-compatible server, this refers to chat messages with content "type": "*_embeds"',
  },
  {
    name: "--media-io-kwargs",
    description:
      "Additional args passed to process media inputs, keyed by modalities",
    args: { name: "json" },
  },
  {
    name: "--mm-processor-kwargs",
    description:
      "Arguments to be forwarded to the model's processor for multi-modal data, e.g., image processor",
    args: { name: "json" },
  },
  {
    name: "--mm-processor-cache-gb",
    description:
      "The size (in GiB) of the multi-modal processor cache, which is used to avoid re-processing past multi-modal inputs",
    args: { name: "float" },
  },
  {
    name: "--mm-processor-cache-type",
    description: "Type of cache to use for the multi-modal preprocessor/mapper",
    args: { name: "choice", suggestions: ["lru", "shm"] },
  },
  {
    name: "--mm-hasher-algorithm",
    description: "Hash algorithm to use for multi-modal input caching",
    args: { name: "choice", suggestions: ["blake3", "sha256", "sha512"] },
  },
  {
    name: "--mm-shm-cache-max-object-size-mb",
    description:
      "Size limit (in MiB) for each object stored in the multi-modal processor shared memory cache",
    args: { name: "int" },
  },
  {
    name: ["--mm-encoder-only", "--no-mm-encoder-only"],
    description: "When enabled, skips the language component of the model",
  },
  {
    name: "--mm-encoder-tp-mode",
    description:
      "Indicates how to optimize multi-modal encoder inference using tensor parallelism (TP)",
    args: { name: "choice", suggestions: ["data", "weights"] },
  },
  {
    name: "--mm-encoder-attn-backend",
    description:
      "Optional override for the multi-modal encoder attention backend when using vision transformers",
    args: { name: "choice", suggestions: attentionBackends },
  },
  {
    name: "--mm-encoder-attn-dtype",
    description: "Optional dtype override for ViT encoder attention",
    args: { name: "choice", suggestions: ["fp8"] },
  },
  {
    name: "--mm-encoder-fp8-scale-path",
    description:
      "Path to a JSON file containing per-layer FP8 Q/K/V scales for ViT encoder attention",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--mm-encoder-fp8-scale-save-path",
    description:
      'When set with dynamic FP8 scaling (mm_encoder_attn_dtype="fp8" and no mm_encoder_fp8_scale_path), saves the calibrated scales to this file after the amax history buffer is full',
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--mm-encoder-fp8-scale-save-margin",
    description: "Safety margin multiplied onto scales when auto-saving",
    args: { name: "float" },
  },
  {
    name: ["--interleave-mm-strings", "--no-interleave-mm-strings"],
    description:
      "Enable fully interleaved support for multimodal prompts, while using --chat-template-content-format=string",
  },
  {
    name: ["--skip-mm-profiling", "--no-skip-mm-profiling"],
    description:
      "When enabled, skips multimodal memory profiling and only profiles with language backbone model during engine initialization",
  },
  {
    name: "--video-pruning-rate",
    description: "Fraction of video tokens to prune from each video",
    args: { name: "float" },
  },
  {
    name: "--video-pruning-method",
    description:
      "Video token pruning algorithm applied when video_pruning_rate > 0",
    args: { name: "choice", suggestions: ["evs", "vidcom2"] },
  },
  {
    name: "--mm-tensor-ipc",
    description:
      "IPC (inter-process communication) method for multimodal tensors",
    args: { name: "choice", suggestions: ["direct_rpc", "torch_shm"] },
  },
  {
    name: "--mm-processor-device",
    description:
      "Device the HF multi-modal processor runs the image/video transform on",
    args: { name: "choice", suggestions: ["auto", "cpu"] },
  },
  {
    name: "--mm-ipc-gpu-memory-gb",
    description:
      "Amount of GPU memory (in GiB) sequestered on the engine's device for GPU-side multimodal work in the API-server (frontend) process, such as hardware video decoding",
    args: { name: "float" },
  },
  {
    name: ["--mm-device-do-normalize", "--no-mm-device-do-normalize"],
    description:
      "Move the do_normalize computation in the mm preprocessing to before the ViT, and let the device do it, so that CPU computation can be saved",
  },
];

// LoRAConfig
const loRAConfigOptions: Fig.Option[] = [
  {
    name: ["--enable-lora", "--disable-lora"],
    description: "If True, enable handling of LoRA adapters",
  },
  {
    name: "--max-loras",
    description: "Max number of LoRAs in a single batch",
    args: { name: "int" },
  },
  {
    name: "--max-lora-rank",
    description: "Max LoRA rank",
    args: {
      name: "choice",
      suggestions: ["1", "8", "16", "32", "64", "128", "256", "320", "512"],
    },
  },
  {
    name: "--lora-dtype",
    description: "Data type for LoRA",
    args: { name: "choice", suggestions: ["auto", "float16", "bfloat16"] },
  },
  {
    name: ["--enable-tower-connector-lora", "--disable-tower-connector-lora"],
    description:
      "If True, LoRA support for the tower (vision encoder) and connector of multimodal models will be enabled",
  },
  {
    name: "--max-cpu-loras",
    description: "Maximum number of LoRAs to store in CPU memory",
    args: { name: "int" },
  },
  {
    name: ["--fully-sharded-loras", "--no-fully-sharded-loras"],
    description:
      "By default, only half of the LoRA computation is sharded with tensor parallelism",
  },
  {
    name: "--lora-target-modules",
    description:
      'Restrict LoRA to specific module suffixes (e.g., ["o_proj", "qkv_proj"])',
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--default-mm-loras",
    description:
      "Dictionary mapping specific modalities to LoRA model paths; this field is only applicable to multimodal models and should be leveraged when a model always expects a LoRA to be active when a given modality is present",
    args: { name: "json" },
  },
  {
    name: ["--specialize-active-lora", "--no-specialize-active-lora"],
    description:
      "Whether to construct lora kernel grid by the number of active LoRA adapters",
  },
  {
    name: ["--enable-mixed-moe-lora-format", "--disable-mixed-moe-lora-format"],
    description:
      "If True, force the engine to use the universal 2D MoE LoRA wrapper (FusedMoEWithLoRA) regardless of the model's is_3d_moe_weight flag, so that 2D-format and 3D-format MoE LoRA adapters can be served in the same deployment",
  },
  {
    name: ["--enable-moe-shared-loras", "--disable-moe-shared-loras"],
    description:
      'If True, load MoE expert adapters in the "shared-outer" layout, where the gate/up (w1/w3) lora_A and the down (w2) lora_B are shared across all experts (stored once with expert-dim 1) instead of per-expert',
  },
  {
    name: "--max-lora-cls-labels",
    description: "Maximum output size for LoRA classification heads",
    args: { name: "int" },
  },
];

// LoggingConfig
const loggingConfigOptions: Fig.Option[] = [
  {
    name: "--logging-config",
    description: "Logging configuration",
    args: { name: "json" },
  },
  {
    name: "--log-level",
    description: "Shortcut for --logging-config.log_level",
    args: {
      name: "choice",
      suggestions: ["CRITICAL", "ERROR", "WARNING", "INFO", "DEBUG", "NOTSET"],
    },
  },
  {
    name: "--log-config-file",
    description:
      "Deprecated: use --logging-config.pylogging_config_file instead",
    args: { name: "path", template: "filepaths" },
    deprecated: true,
  },
];

// ObservabilityConfig
const observabilityConfigOptions: Fig.Option[] = [
  {
    name: "--show-hidden-metrics-for-version",
    description:
      "Enable deprecated Prometheus metrics that have been hidden since the specified version",
    args: { name: "value" },
  },
  {
    name: "--otlp-traces-endpoint",
    description: "Target URL to which OpenTelemetry traces will be sent",
    args: { name: "value" },
  },
  {
    name: "--collect-detailed-traces",
    description:
      "It makes sense to set this only if --otlp-traces-endpoint is set",
    args: {
      name: "choice",
      suggestions: ["all", "model", "worker"],
      isVariadic: true,
    },
  },
  {
    name: "--per-request-spec-decode-metrics",
    description:
      "Include per-request speculative-decoding acceptance metrics in the response under metrics.speculative_decoding",
    args: { name: "choice", suggestions: ["detailed", "none", "summary"] },
  },
  {
    name: ["--kv-cache-metrics", "--no-kv-cache-metrics"],
    description:
      "Enable KV cache residency metrics (lifetime, idle time, reuse gaps)",
  },
  {
    name: "--kv-cache-metrics-sample",
    description: "Sampling rate for KV cache metrics (0.0, 1.0]",
    args: { name: "float" },
  },
  {
    name: "--custom-histogram-buckets",
    description:
      "Custom Prometheus histogram bucket boundaries, as a JSON mapping from bucket-family key to a list of strictly increasing, positive, finite upper bounds",
    args: { name: "json" },
  },
  {
    name: ["--cudagraph-metrics", "--no-cudagraph-metrics"],
    description:
      "Enable CUDA graph metrics (number of padded/unpadded tokens, runtime cudagraph dispatch modes, and their observed frequencies at every logging interval)",
  },
  {
    name: [
      "--enable-layerwise-nvtx-tracing",
      "--disable-layerwise-nvtx-tracing",
    ],
    description:
      "Deprecated: per-layer tracing was only implemented by the removed Model Runner V1",
    deprecated: true,
  },
  {
    name: ["--enable-mfu-metrics", "--disable-mfu-metrics"],
    description: "Enable Model FLOPs Utilization (MFU) metrics",
  },
  {
    name: [
      "--enable-logging-iteration-details",
      "--disable-logging-iteration-details",
    ],
    description: "Enable detailed logging of iteration details",
  },
  {
    name: "--jit-monitor-mode",
    description: "How to handle post-warmup JIT compilation events",
    args: { name: "choice", suggestions: ["error", "warn"] },
  },
  {
    name: ["--jit-monitor-verbose", "--no-jit-monitor-verbose"],
    description: "Log every monitored JIT compile with runtime details",
  },
];

// SchedulerConfig
const schedulerConfigOptions: Fig.Option[] = [
  {
    name: "--max-num-batched-tokens",
    description:
      "Maximum number of tokens that can be processed in a single iteration",
    args: { name: "int" },
  },
  {
    name: "--max-num-scheduled-tokens",
    description:
      "Maximum number of tokens that the scheduler may issue in a single iteration",
    args: { name: "int" },
  },
  {
    name: "--max-num-seqs",
    description:
      "Maximum number of sequences to be processed in a single iteration",
    args: { name: "int" },
  },
  {
    name: "--max-num-active-seqs",
    description: "Maximum number of requests the scheduler admits into RUNNING",
    args: { name: "int" },
  },
  {
    name: "--max-num-inflight-kv-loads",
    description:
      "Maximum number of requests holding KV blocks for an async KV connector load (e.g. a P/D NIXL pull) before they run: loads in progress, or finished and waiting for a running slot",
    args: { name: "int" },
  },
  {
    name: "--max-num-queued-reqs",
    description:
      "Maximum number of requests that can be in-flight (waiting or running) at the same time, or None for no limit",
    args: { name: "int" },
  },
  {
    name: "--max-num-queued-tokens",
    description:
      "Maximum total prompt tokens of requests currently in the prefill phase, or None for no limit",
    args: { name: "int" },
  },
  {
    name: "--long-prefill-token-threshold",
    description:
      "For chunked prefill, a request is considered long if the prompt is longer than this number of tokens",
    args: { name: "int" },
  },
  {
    name: [
      "--long-prefill-token-threshold-adaptive",
      "--no-long-prefill-token-threshold-adaptive",
    ],
    description:
      "Floor the effective long prefill token threshold at a fair share of the token budget: max_num_batched_tokens divided by the number of queued and running requests",
  },
  {
    name: "--scheduling-policy",
    description: "The scheduling policy to use",
    args: { name: "choice", suggestions: ["fcfs", "priority"] },
  },
  {
    name: ["--enable-chunked-prefill", "--disable-chunked-prefill"],
    description:
      "If True, prefill requests can be chunked based on the remaining max_num_batched_tokens",
  },
  {
    name: ["--disable-chunked-mm-input", "--enable-chunked-mm-input"],
    description:
      "If set to true and chunked prefill is enabled, we do not want to partially schedule a multimodal item",
  },
  {
    name: "--scheduler-cls",
    description: "The scheduler class to use",
    args: { name: "value" },
  },
  {
    name: ["--scheduler-reserve-full-isl", "--no-scheduler-reserve-full-isl"],
    description:
      "If True, the scheduler checks whether the full input sequence length fits in the KV cache before admitting a new request, rather than only checking the first chunk",
  },
  {
    name: "--watermark",
    description:
      "Fraction of total KV cache blocks to keep free (the watermark) when admitting waiting or preempted requests into the running queue",
    args: { name: "float" },
  },
  {
    name: "--prefill-schedule-interval",
    description:
      "Only admit prefill once every N engine steps, leaving the steps in between to decode alone",
    args: { name: "int" },
  },
  {
    name: "--cache-aware-admission-window",
    description: "Look-ahead window for cache-aware admission",
    args: { name: "int" },
  },
  {
    name: "--cache-aware-admission-threshold",
    description:
      "KV cache usage below which cache_aware_admission_window is not applied",
    args: { name: "float" },
  },
  {
    name: [
      "--disable-hybrid-kv-cache-manager",
      "--enable-hybrid-kv-cache-manager",
    ],
    description:
      "If set to True, KV cache manager will allocate the same size of KV cache for all attention layers even if there are multiple type of attention layers like full attention and sliding window attention",
  },
  {
    name: ["--async-scheduling", "--no-async-scheduling"],
    description: "If set to False, disable async scheduling",
  },
  {
    name: "--stream-interval",
    description:
      "The interval (or buffer size) for streaming in terms of token length",
    args: { name: "int" },
  },
];

// CompilationConfig
const compilationConfigOptions: Fig.Option[] = [
  {
    name: "--cudagraph-capture-sizes",
    description:
      "Sizes to capture cudagraph. Deprecated with Model Runner V2, which takes prefill_cudagraph_capture_token_sizes and decode_cudagraph_capture_request_sizes instead",
    args: { name: "int", isVariadic: true },
    deprecated: true,
  },
  {
    name: "--max-cudagraph-capture-size",
    description:
      "The maximum cudagraph capture size. Deprecated with Model Runner V2, which takes max_prefill_cudagraph_capture_tokens and max_decode_cudagraph_capture_requests instead",
    args: { name: "int" },
    deprecated: true,
  },
];

// KernelConfig
const kernelConfigOptions: Fig.Option[] = [
  {
    name: "--ir-op-priority",
    description:
      "Deprecated: vLLM IR is being removed and kernels will be selected by the platform. vLLM IR op priority for dispatching/lowering during the forward pass",
    args: { name: "json" },
    deprecated: true,
  },
  {
    name: ["--enable-flashinfer-autotune", "--disable-flashinfer-autotune"],
    description:
      "Benchmark FlashInfer kernel implementations during warmup and use the fastest",
  },
  {
    name: ["--monokernel", "--no-monokernel"],
    description:
      "If True, run the eligible layers of decode steps on the model's MonoKernel: a persistent kernel that runs most or all of one decoder layer in a single launch (DeepSeek-V4.1 on MI355X, DeepSeek-V4-Pro at TP8 on MI355X; Muse Spark MXFP4 on MI355X with tensor parallel size 8, expert parallelism and a 7-token DSpark draft, for speculative verify steps of 1-16 requests, with bf16 MoE activations instead of the checkpoint's MXFP4)",
  },
  {
    name: "--moe-backend",
    description: "Backend for MoE expert computation kernels",
    args: {
      name: "choice",
      suggestions: [
        "aiter",
        "aiter_mega_moe",
        "aiter_triton_mxfp4_bf16",
        "aiter_triton_mxfp4_mxfp4",
        "auto",
        "b12x",
        "batched_triton",
        "cutlass",
        "deep_gemm",
        "deep_gemm_mega_moe",
        "emulation",
        "flashinfer_b12x",
        "flashinfer_cutedsl",
        "flashinfer_cutlass",
        "flashinfer_moe_ep_cutedsl",
        "flashinfer_moe_ep_mega_deep_gemm",
        "flashinfer_trtllm",
        "flydsl",
        "hpc",
        "humming",
        "marlin",
        "rdna3",
        "triton",
        "triton_unfused",
      ],
    },
  },
  {
    name: "--linear-backend",
    description: "Backend for linear layer GEMM kernels",
    args: {
      name: "choice",
      suggestions: [
        "aiter",
        "auto",
        "b12x",
        "conch",
        "cutlass",
        "deep_gemm",
        "emulation",
        "exllama",
        "fbgemm",
        "flashinfer_b12x",
        "flashinfer_cudnn",
        "flashinfer_cutedsl",
        "flashinfer_cutlass",
        "flashinfer_trtllm",
        "humming",
        "machete",
        "marlin",
        "torch",
        "triton",
        "xpu",
        "xpu_woq",
      ],
    },
  },
  {
    name: "--sparse-indexer-topk-backend",
    description: "Backend for the DSA sparse indexer decode top-k kernel",
    args: {
      name: "choice",
      suggestions: [
        "aiter",
        "auto",
        "cooperative",
        "deep_select",
        "flashinfer",
        "per_row",
        "persistent",
        "torch",
      ],
    },
  },
];

// VllmConfig
const vllmConfigOptions: Fig.Option[] = [
  {
    name: ["--speculative-config", "-sc"],
    description: "Speculative decoding configuration",
    args: { name: "json" },
  },
  {
    name: "--spec-method",
    description: "The name of the speculative method to use",
    args: {
      name: "choice",
      suggestions: [
        "bailing_hybrid_mtp",
        "bailing_hybrid_v3_mtp",
        "deepseek_mtp",
        "dflash",
        "dots3_note_mtp",
        "draft_model",
        "dspark",
        "eagle",
        "eagle3",
        "ernie_mtp",
        "exaone4_5_mtp",
        "exaone_moe_mtp",
        "extract_hidden_states",
        "gemma4_mtp",
        "glm4_moe_lite_mtp",
        "glm4_moe_mtp",
        "glm5_next_mtp",
        "glm_ocr_mtp",
        "hy_v3_mtp",
        "hy_v4_mtp",
        "inkling_mtp",
        "kimi_k3_mtp",
        "longcat_flash_mtp",
        "mimo_mtp",
        "mimo_v2_mtp",
        "minimax_m3_mtp",
        "mtp",
        "nemotron3_5_transcribe_mtp",
        "nemotron_h_mtp",
        "ngram",
        "ngram_gpu",
        "pangu_ultra_moe_mtp",
        "qwen3_5_mtp",
        "qwen3_next_mtp",
        "qwen4_exp_mtp",
        "step3p5_mtp",
        "step5_mtp",
        "suffix",
      ],
    },
  },
  {
    name: "--spec-model",
    description:
      "The name of the draft model, eagle head, or additional weights, if provided",
    args: { name: "value" },
  },
  {
    name: "--spec-tokens",
    description: "The number of speculative tokens, if provided",
    args: { name: "int" },
  },
  {
    name: "--watermark-config",
    description: "Text watermarking configuration",
    args: { name: "json" },
  },
  {
    name: ["--diffusion-config", "-dc"],
    description: "Diffusion LLM (dLLM) configuration",
    args: { name: "json" },
  },
  {
    name: "--kv-transfer-config",
    description: "The configurations for distributed KV cache transfer",
    args: { name: "json" },
  },
  {
    name: "--kv-events-config",
    description: "The configurations for event publishing",
    args: { name: "json" },
  },
  {
    name: "--ec-transfer-config",
    description: "The configurations for distributed EC cache transfer",
    args: { name: "json" },
  },
  {
    name: "--ec-manager-config",
    description: "The configurations for custom encoder cache manager",
    args: { name: "json" },
  },
  {
    name: ["--compilation-config", "-cc"],
    description:
      "Torch.compile and cudagraph capture configuration for the model",
    args: { name: "json" },
  },
  {
    name: ["--attention-config", "-ac"],
    description: "Attention configuration",
    args: { name: "json" },
  },
  {
    name: "--engram-config",
    description: "N-gram embedding storage and sharding settings",
    args: { name: "json" },
  },
  {
    name: "--reasoning-config",
    description: "The configurations for reasoning model",
    args: { name: "json" },
  },
  {
    name: "--kernel-config",
    description: "Kernel configuration",
    args: { name: "json" },
  },
  {
    name: "--additional-config",
    description: "Additional config for specified platform",
    args: { name: "json" },
  },
  {
    name: "--structured-outputs-config",
    description: "Structured outputs configuration",
    args: { name: "json" },
  },
  {
    name: "--aux-output-config",
    description: "Execution auxiliary output configuration",
    args: { name: "json" },
  },
  {
    name: "--profiler-config",
    description: "Profiling configuration",
    args: { name: "json" },
  },
  {
    name: "--watchdog-config",
    description: "Configuration for the stack-dump watchdog",
    args: { name: "json" },
  },
  {
    name: ["--optimization-level", "-O"],
    description: "The optimization level",
    args: { name: "choice", suggestions: ["0", "1", "2", "3"] },
  },
  {
    name: "--performance-mode",
    description:
      "Performance mode for runtime behavior, 'balanced' is the default",
    args: {
      name: "choice",
      suggestions: ["balanced", "interactivity", "throughput"],
    },
  },
  {
    name: "--weight-transfer-config",
    description: "The configurations for weight transfer during RL training",
    args: { name: "json" },
  },
];

const engineArgsOptions: Fig.Option[] = [
  { name: "--disable-log-stats", description: "Disable logging statistics" },
  {
    name: "--aggregate-engine-logging",
    description:
      "Log aggregate rather than per-engine statistics when using data parallelism",
  },
  {
    name: ["--fail-on-environ-validation", "--no-fail-on-environ-validation"],
    description:
      "If set, the engine will raise an error if environment validation fails",
  },
  {
    name: "--shutdown-timeout",
    description: "Shutdown timeout in seconds",
    args: { name: "int" },
  },
  {
    name: "--gdn-prefill-backend",
    description: "Select GDN prefill backend",
    args: {
      name: "choice",
      suggestions: [
        "flashinfer",
        "triton",
        "cutedsl",
        "aiter_flydsl",
        "sycl",
        "hip",
      ],
    },
  },
  {
    name: "--kda-prefill-backend",
    description: "Select KDA prefill backend",
    args: {
      name: "choice",
      suggestions: ["auto", "triton", "flashkda", "flashinfer", "fused"],
    },
  },
  {
    name: "--kda-decode-backend",
    description: "Select KDA decode backend",
    args: {
      name: "choice",
      suggestions: ["auto", "native", "flashinfer", "triton"],
    },
  },
];

const enableLogRequests: Fig.Option = {
  name: ["--enable-log-requests", "--disable-log-requests"],
  description: "Enable logging request information, dependent on log level",
};

const serveArgsOptions: Fig.Option[] = [
  { name: "--headless", description: "Run in headless mode" },
  {
    name: "--headless-client-handshake-address",
    description:
      "Local handshake endpoint passed by the Rust frontend's managed serve",
    args: { name: "value" },
    hidden: true,
  },
  {
    name: ["--api-server-count", "-asc"],
    description: "How many API server processes to run",
    args: { name: "int" },
  },
  {
    name: "--config",
    description: "Read CLI options from a config file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--grpc",
    description:
      "Launch the Python gRPC (SMG VllmEngine) server on --port instead of the HTTP OpenAI-compatible server",
  },
];

const baseFrontendOptions: Fig.Option[] = [
  {
    name: "--lora-modules",
    description:
      "LoRA modules configurations in either 'name=path' format or JSON format or JSON list format",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--chat-template",
    description:
      "The file path to the chat template, or the template in single-line form for the specified model",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--chat-template-content-format",
    description: "The format to render message content within a chat template",
    args: { name: "choice", suggestions: ["auto", "openai", "string"] },
  },
  {
    name: ["--trust-request-chat-template", "--no-trust-request-chat-template"],
    description: "Whether to trust the chat template provided in the request",
  },
  {
    name: ["--trust-request-mm-kwargs", "--no-trust-request-mm-kwargs"],
    description:
      "Whether to trust per-request multimodal kwargs (mm_processor_kwargs and media_io_kwargs)",
  },
  {
    name: "--default-chat-template-kwargs",
    description:
      "Default keyword arguments to pass to the chat template renderer",
    args: { name: "json" },
  },
  {
    name: "--reasoning-effort-map",
    description:
      "JSON mapping that rewrites a request's reasoning effort to a value the chat template supports, for templates that silently fall back on efforts they do not recognize",
    args: { name: "json" },
  },
  {
    name: "--response-role",
    description:
      "The role name to return if request.add_generation_prompt=true",
    args: { name: "value" },
  },
  {
    name: ["--return-tokens-as-token-ids", "--no-return-tokens-as-token-ids"],
    description:
      "When --max-logprobs is specified, represents single tokens as strings of the form 'token_id:{token_id}' so that tokens that are not JSON-encodable can be identified",
  },
  {
    name: ["--enable-auto-tool-choice", "--disable-auto-tool-choice"],
    description: "Enable auto tool choice for supported models",
  },
  {
    name: [
      "--exclude-tools-when-tool-choice-none",
      "--no-exclude-tools-when-tool-choice-none",
    ],
    description:
      "If specified, exclude tool definitions in prompts when tool_choice='none'",
  },
  {
    name: "--tool-call-parser",
    description:
      "Select the tool call parser depending on the model that you're using",
    args: { name: "choice", suggestions: toolCallParsers },
  },
  {
    name: "--tool-parser-plugin",
    description:
      "Special the tool parser plugin write to parse the model-generated tool into OpenAI API format, the name register in this plugin can be used in --tool-call-parser",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--tool-strict-level",
    description:
      "Server-side floor for structural-tag based tool calling, applied on top of the per-tool strict field",
    args: { name: "choice", suggestions: ["auto", "function", "parameter"] },
  },
  {
    name: "--tool-server",
    description:
      "Comma-separated list of host:port pairs (IPv4, IPv6, or hostname)",
    args: { name: "value" },
  },
  {
    name: "--max-log-len",
    description:
      "Max number of prompt characters or prompt ID numbers being printed in log",
    args: { name: "int" },
  },
  {
    name: ["--enable-prompt-tokens-details", "--disable-prompt-tokens-details"],
    description: "If set to True, enable prompt_tokens_details in usage",
  },
  {
    name: ["--enable-per-request-metrics", "--disable-per-request-metrics"],
    description:
      "If set to True, include per-request timing metrics in API responses",
  },
  {
    name: ["--enable-server-load-tracking", "--disable-server-load-tracking"],
    description:
      "If set to True, enable tracking server_load_metrics in the app state",
  },
  {
    name: ["--enable-force-include-usage", "--disable-force-include-usage"],
    description: "If set to True, including usage on every request",
  },
  {
    name: "--sse-keep-alive-interval",
    description:
      "Send an SSE keep-alive comment line every this many seconds when a /v1/chat/completions or /v1/completions streaming response is idle (queued, prefill, or between tokens), to prevent reverse proxies/tunnels with read timeouts from closing the connection",
    args: { name: "int" },
  },
  {
    name: [
      "--enable-tokenizer-info-endpoint",
      "--disable-tokenizer-info-endpoint",
    ],
    description: "Enable the /tokenizer_info endpoint",
  },
  {
    name: ["--enable-log-outputs", "--disable-log-outputs"],
    description: "If set to True, log model outputs (generations)",
  },
  {
    name: ["--enable-log-deltas", "--disable-log-deltas"],
    description: "If set to False, output deltas will not be logged",
  },
  {
    name: ["--cohere-is-reasoning-model", "--no-cohere-is-reasoning-model"],
    description: "Cohere /cohere/v2/chat only",
  },
  {
    name: "--cohere-format",
    description: "Cohere --tokenizer-mode cohere only",
    args: { name: "value" },
  },
  {
    name: "--anthropic-disabled-thinking-effort",
    description:
      'The reasoning_effort used for Anthropic Messages, token counting, and render requests with thinking: {"type": "disabled"} or thinking: {"type": "between_tools"}',
    args: {
      name: "choice",
      suggestions: ["auto", "high", "low", "max", "medium", "none", "xhigh"],
    },
  },
  {
    name: ["--log-error-stack", "--no-log-error-stack"],
    description: "If set to True, log the stack trace of error responses",
  },
  {
    name: ["--tokens-only", "--no-tokens-only"],
    description: "If set to True, only enable the Tokens In<>Out endpoint",
  },
  {
    name: ["--enable-scale-out", "--disable-scale-out"],
    description:
      "If set to True, register the scale-out endpoints (/render, /derender, /inference/v1/generate and /inference/v1/abort_requests) on vllm serve",
  },
  {
    name: "--fingerprint-mode",
    description: "Controls the system_fingerprint field on responses",
    args: { name: "choice", suggestions: ["custom", "full", "hash", "none"] },
  },
  {
    name: "--fingerprint-value",
    description:
      "Literal fingerprint string used when --fingerprint-mode=custom",
    args: { name: "value" },
  },
];

const frontendOptions: Fig.Option[] = [
  ...baseFrontendOptions,
  { name: "--host", description: "Host name", args: { name: "value" } },
  { name: "--port", description: "Port number", args: { name: "int" } },
  {
    name: "--grpc-port",
    description:
      "Enable the Rust frontend's additional gRPC Inference and Control services on this port",
    args: { name: "int" },
  },
  {
    name: "--data-parallel-supervisor-port",
    description:
      "HTTP port for aggregated health endpoints in multi-port external LB mode",
    args: { name: "int" },
  },
  {
    name: "--dp-supervisor-probe-interval-s",
    description:
      "Seconds between aggregated health probes in multi-port external LB mode",
    args: { name: "float" },
  },
  {
    name: "--dp-supervisor-probe-timeout-s",
    description:
      "Seconds to wait between retries when a child health probe fails with a connection error in multi-port external LB mode",
    args: { name: "float" },
  },
  {
    name: "--dp-supervisor-probe-failure-threshold",
    description:
      "Number of consecutive connection-error retries before a child health probe is declared failed in multi-port external LB mode",
    args: { name: "int" },
  },
  {
    name: "--uds",
    description: "Unix domain socket path",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--uvicorn-log-level",
    description: "Log level for uvicorn",
    args: {
      name: "choice",
      suggestions: ["critical", "debug", "error", "info", "trace", "warning"],
    },
  },
  {
    name: ["--disable-uvicorn-access-log", "--enable-uvicorn-access-log"],
    description: "Disable uvicorn access log",
  },
  {
    name: "--disable-access-log-for-endpoints",
    description:
      "Comma-separated list of endpoint paths to exclude from uvicorn access logs",
    args: { name: "value" },
  },
  {
    name: ["--allow-credentials", "--no-allow-credentials"],
    description: "Allow credentials",
  },
  {
    name: "--allowed-origins",
    description: "Allowed origins",
    args: { name: "json" },
  },
  {
    name: "--allowed-methods",
    description: "Allowed methods",
    args: { name: "json" },
  },
  {
    name: "--allowed-headers",
    description: "Allowed headers",
    args: { name: "json" },
  },
  {
    name: "--api-key",
    description:
      "If provided, the server will require one of these keys to be presented in the header",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--ssl-keyfile",
    description: "The file path to the SSL key file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--ssl-certfile",
    description: "The file path to the SSL cert file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--ssl-ca-certs",
    description: "The CA certificates file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: ["--enable-ssl-refresh", "--disable-ssl-refresh"],
    description: "Refresh SSL Context when SSL certificate files change",
  },
  {
    name: "--ssl-cert-reqs",
    description:
      "Whether client certificate is required (see stdlib ssl module's)",
    args: { name: "int" },
  },
  {
    name: "--ssl-ciphers",
    description: "SSL cipher suites for HTTPS (TLS 1.2 and below only)",
    args: { name: "value" },
  },
  {
    name: "--root-path",
    description:
      "FastAPI root_path when app is behind a path based routing proxy",
    args: { name: "value" },
  },
  {
    name: "--middleware",
    description: "Additional ASGI middleware to apply to the app",
    args: { name: "value" },
    isRepeatable: true,
  },
  {
    name: ["--enable-request-id-headers", "--disable-request-id-headers"],
    description:
      "If specified, API server will add X-Request-Id header to responses",
  },
  {
    name: ["--disable-fastapi-docs", "--enable-fastapi-docs"],
    description:
      "Disable FastAPI's OpenAPI schema, Swagger UI, and ReDoc endpoint",
  },
  {
    name: "--h11-max-incomplete-event-size",
    description:
      "Maximum size (bytes) of an incomplete HTTP event (header or body) for h11 parser",
    args: { name: "int" },
  },
  {
    name: "--h11-max-header-count",
    description:
      "Maximum number of HTTP headers allowed in a request for h11 parser",
    args: { name: "int" },
  },
  {
    name: ["--enable-offline-docs", "--disable-offline-docs"],
    description:
      "Enable offline FastAPI documentation for air-gapped environments",
  },
  {
    name: [
      "--enable-flash-late-interaction",
      "--disable-flash-late-interaction",
    ],
    description:
      "If set, run pooling score MaxSim on GPU in the API server process",
  },
];

const batchFrontendOptions: Fig.Option[] = [
  ...baseFrontendOptions,
  {
    name: ["-i", "--input-file"],
    description: "The path or url to a single input file",
    args: { name: "path", template: "filepaths" },
    isRequired: true,
  },
  {
    name: ["-o", "--output-file"],
    description: "The path or url to a single output file",
    args: { name: "path", template: "filepaths" },
    isRequired: true,
  },
  {
    name: "--output-tmp-dir",
    description:
      "Directory for staging a URL input, a piped input, or the output before it is uploaded to a URL",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--max-inflight",
    description: "Maximum number of requests queued at the engine at once",
    args: { name: "int" },
  },
  { name: "--enable-metrics", description: "Enable Prometheus metrics" },
  {
    name: "--host",
    description:
      "Host name for the Prometheus metrics server (only needed if enable-metrics is set)",
    args: { name: "value" },
  },
  {
    name: "--port",
    description:
      "Port number for the Prometheus metrics server (only needed if enable-metrics is set)",
    args: { name: "int" },
  },
  {
    name: "--url",
    description:
      "[DEPRECATED] Host name for the Prometheus metrics server (only needed if enable-metrics is set)",
    args: { name: "value" },
    deprecated: true,
  },
];

const url: Fig.Option = {
  name: "--url",
  description: "Url of the running OpenAI-Compatible RESTful API server",
  args: { name: "value" },
};

const modelName: Fig.Option = {
  name: "--model-name",
  description:
    "The model name used in prompt completion, default to the first model in list models API call",
  args: { name: "value" },
};

const apiKey: Fig.Option = {
  name: "--api-key",
  description: "API key for OpenAI services",
  args: { name: "value" },
};

const stats: Fig.Option = {
  name: "--stats",
  description: "Print TTFT and TPS statistics after each response",
};

const n: Fig.Option = {
  name: "--n",
  description: "Number of generated sequences per prompt",
  args: { name: "int" },
};

const useBeamSearch: Fig.Option = { name: "--use-beam-search" };

const numPrompts: Fig.Option = {
  name: "--num-prompts",
  description: "Number of prompts to process",
  args: { name: "int" },
};

const randomInputLen: Fig.Option = {
  name: "--random-input-len",
  description:
    "Number of input tokens per request, used only for random sampling",
  args: { name: "int" },
};

const randomOutputLen: Fig.Option = {
  name: "--random-output-len",
  description:
    "Number of output tokens per request, used only for random sampling",
  args: { name: "int" },
};

const randomRangeRatio: Fig.Option = {
  name: "--random-range-ratio",
  description:
    "Range ratio for sampling input/output length, used only for random sampling",
  args: { name: "value" },
};

const randomPrefixLen: Fig.Option = {
  name: "--random-prefix-len",
  description:
    "Number of fixed prefix tokens before the random context in a request",
  args: { name: "int" },
};

const randomBatchSize: Fig.Option = {
  name: "--random-batch-size",
  description: "Batch size for random sampling",
  args: { name: "int" },
};

const noReranker: Fig.Option = {
  name: "--no-reranker",
  description: "Whether the model supports reranking natively",
};

const randomMmBaseItemsPerRequest: Fig.Option = {
  name: "--random-mm-base-items-per-request",
  description: "Base number of multimodal items per request for random-mm",
  args: { name: "int" },
};

const randomMmNumMmItemsRangeRatio: Fig.Option = {
  name: "--random-mm-num-mm-items-range-ratio",
  description: "Range ratio r in [0, 1] for sampling items per request",
  args: { name: "float" },
};

const randomMmLimitMmPerPrompt: Fig.Option = {
  name: "--random-mm-limit-mm-per-prompt",
  description:
    'Per-modality hard caps for items attached per request, e.g. \'{"image": 3, "video": 0}\'',
  args: { name: "json" },
};

const randomMmBucketConfig: Fig.Option = {
  name: "--random-mm-bucket-config",
  description:
    "Mapping of multimodal item sampling configurations (H, W, T) to probabilities",
  args: { name: "value" },
};

const outputLen: Fig.Option = {
  name: "--output-len",
  description: "Output length for each request",
  args: { name: "int" },
};

const noOversample: Fig.Option = {
  name: "--no-oversample",
  description:
    "Do not oversample if the dataset has fewer samples than num-prompts",
};

const enableMultimodalChat: Fig.Option = {
  name: "--enable-multimodal-chat",
  description:
    "Enable multimodal chat transformation for datasets that support it",
};

const profile: Fig.Option = {
  name: "--profile",
  description: "Use vLLM Profiling",
};

const hfSubset: Fig.Option = {
  name: "--hf-subset",
  description: "Subset of the HF dataset",
  args: { name: "value" },
};

const hfSplit: Fig.Option = {
  name: "--hf-split",
  description: "Split of the HF dataset",
  args: { name: "value" },
};

const prefixRepetitionPrefixLen: Fig.Option = {
  name: "--prefix-repetition-prefix-len",
  description:
    "Number of prefix tokens per request, used only for prefix repetition dataset",
  args: { name: "int" },
};

const prefixRepetitionSuffixLen: Fig.Option = {
  name: "--prefix-repetition-suffix-len",
  description:
    "Number of suffix tokens per request, used only for prefix repetition dataset",
  args: { name: "int" },
};

const prefixRepetitionNumPrefixes: Fig.Option = {
  name: "--prefix-repetition-num-prefixes",
  description:
    "Number of prefixes to generate, used only for prefix repetition dataset",
  args: { name: "int" },
};

const prefixRepetitionOutputLen: Fig.Option = {
  name: "--prefix-repetition-output-len",
  description:
    "Number of output tokens per request, used only for prefix repetition dataset",
  args: { name: "int" },
};

const serveCmd: Fig.Option = {
  name: "--serve-cmd",
  description: "The command used to run the server: vllm serve",
  args: { name: "value" },
  isRequired: true,
};

const benchCmd: Fig.Option = {
  name: "--bench-cmd",
  description: "The command used to run the benchmark: vllm bench serve",
  args: { name: "value" },
  isRequired: true,
};

const afterBenchCmd: Fig.Option = {
  name: "--after-bench-cmd",
  description:
    "After a benchmark run is complete, invoke this command instead of the default ServerWrapper.clear_cache()",
  args: { name: "value" },
};

const showStdout: Fig.Option = {
  name: "--show-stdout",
  description: "If set, logs the standard output of subcommands",
};

const serverReadyTimeout: Fig.Option = {
  name: "--server-ready-timeout",
  description: "Timeout in seconds to wait for the server to become ready",
  args: { name: "int" },
};

const serveParams: Fig.Option = {
  name: "--serve-params",
  description:
    "Path to JSON file containing parameter combinations for the vllm serve command",
  args: { name: "path", template: "filepaths" },
};

const linkVars: Fig.Option = {
  name: "--link-vars",
  description:
    "Comma-separated list of linked variables between serve and bench, e.g. max_num_seqs=max_concurrency,max_model_len=random_input_len",
  args: { name: "value" },
};

const benchParams: Fig.Option = {
  name: "--bench-params",
  description:
    "Path to JSON file containing parameter combinations for the vllm bench serve command",
  args: { name: "path", template: "filepaths" },
};

const outputDir: Fig.Option = {
  name: ["-o", "--output-dir"],
  description: "The main directory to which results are written",
  args: { name: "path", template: "folders" },
};

const experimentName: Fig.Option = {
  name: ["-e", "--experiment-name"],
  description: "The name of this experiment (defaults to current timestamp)",
  args: { name: "value" },
};

const numRuns: Fig.Option = {
  name: "--num-runs",
  description: "Number of runs per parameter combination",
  args: { name: "int" },
};

const warmupNumPrompts: Fig.Option = {
  name: "--warmup-num-prompts",
  description:
    "Number of prompts in one unmeasured warmup run before each parameter combination",
  args: { name: "int" },
};

const continueOnError: Fig.Option = {
  name: "--continue-on-error",
  description:
    "Record and skip a failed warmup or benchmark run instead of terminating the entire sweep",
};

const dryRun: Fig.Option = {
  name: "--dry-run",
  description:
    "If set, prints the commands to run, then exits without executing them",
};

const resume: Fig.Option = {
  name: "--resume",
  description:
    "Resume a previous execution of this script, i.e., only run parameter combinations for which there are still no output files under output_dir/experiment_name",
};

const chatOptions: Fig.Option[] = [
  url,
  modelName,
  apiKey,
  {
    name: "--system-prompt",
    description:
      "The system prompt to be added to the chat template, used for models that support system prompts",
    args: { name: "value" },
  },
  {
    name: ["-q", "--quick"],
    description:
      "Send a single prompt as MESSAGE and print the response, then exit",
    args: { name: "value" },
  },
  stats,
];

const completeOptions: Fig.Option[] = [
  url,
  modelName,
  apiKey,
  {
    name: "--max-tokens",
    description: "Maximum number of tokens to generate per output sequence",
    args: { name: "int" },
  },
  {
    name: ["-q", "--quick"],
    description:
      "Send a single prompt and print the completion output, then exit",
    args: { name: "value" },
  },
  stats,
];

const downloadKernelsOptions: Fig.Option[] = [
  {
    name: "--dry-run",
    description: "Print the install commands without running them",
  },
];

const preloadOptions: Fig.Option[] = [
  {
    name: "--weight-cache-socket-dir",
    description: "Directory for the daemon Unix sockets (default: tempdir)",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--weight-cache-master-port",
    description: "Rendezvous port for the daemon's own TP group",
    args: { name: "int" },
  },
  {
    name: "--weight-cache-draft-master-port",
    description: "Rendezvous port for the MTP draft daemon group",
    args: { name: "int" },
  },
  {
    name: "--weight-cache-health-port",
    description: "Port for the parent /health endpoint; disabled by default",
    args: { name: "int" },
  },
  {
    name: "--weight-cache-health-host",
    description: "Host for the parent /health endpoint (default: 0.0.0.0)",
    args: { name: "value" },
  },
  {
    name: "--seed-listen-host",
    description: "Host to bind for authenticated daemon-to-daemon requests",
    args: { name: "value" },
  },
  {
    name: "--seed-listen-port",
    description:
      "Base port for daemon-to-daemon requests; each daemon binds base_port + group offset + its global rank",
    args: { name: "int" },
  },
  {
    name: "--seed-source-host",
    description: "Host of a source daemon replica to seed warmup caches from",
    args: { name: "value" },
  },
  {
    name: "--seed-source-port",
    description:
      "Base port of the source daemon replica; each daemon dials base_port + group offset + its global rank",
    args: { name: "int" },
  },
  {
    name: "--seed-token",
    description: "Shared secret for daemon-to-daemon requests",
    args: { name: "value" },
  },
  {
    name: "--warmup-cache-stores",
    description:
      "Comma-separated shared store backends mirroring the warmup caches (e.g. 'mooncake', connected via MOONCAKE_CONFIG_PATH)",
    args: { name: "value" },
  },
];

const benchForwardOptions: Fig.Option[] = [
  {
    name: "--case",
    description:
      "NAME=REQS, where REQS is a comma list of [N*]Q[@K][c][:D] (query length Q, KV length K including the query (default Q), D draft tokens, N requests)",
    args: { name: "value" },
    isRepeatable: true,
  },
  {
    name: "--shapes",
    description: "JSON or YAML file with cases",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--kv-len-jitter",
    description:
      "Draw each request's prefix (KV length minus query length) uniformly within +-this fraction of its value, like the varied lengths of a real batch, capped at the max model length",
    args: { name: "float" },
  },
  {
    name: "--kv-init",
    description: "Initial KV cache contents of each case's blocks",
    args: { name: "choice", suggestions: ["zeros"] },
  },
  {
    name: "--routing",
    description: "MoE routing",
    args: { name: "choice", suggestions: ["auto", "real", "balanced", "zipf"] },
  },
  { name: "--exclude-drafter", description: "Time only the target model" },
  { name: "--iters", description: "Replays per sample", args: { name: "int" } },
  { name: "--samples", args: { name: "int" } },
  {
    name: "--output-json",
    description: "Write results to this file",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--profile-dir",
    description:
      "After timing, trace a few replays of each case and write <case>.rank<r>.trace.json.gz (Perfetto) and <case>.rank<r>.kernels.json (GPU time per kernel per forward) here",
    args: { name: "path", template: "folders" },
  },
];

const benchLatencyOptions: Fig.Option[] = [
  { name: "--input-len", args: { name: "int" } },
  { name: "--output-len", args: { name: "int" } },
  { name: "--batch-size", args: { name: "int" } },
  n,
  useBeamSearch,
  {
    name: "--num-iters-warmup",
    description: "Number of iterations to run for warmup",
    args: { name: "int" },
  },
  {
    name: "--num-iters",
    description: "Number of iterations to run",
    args: { name: "int" },
  },
  {
    name: "--profile",
    description: "Profile the generation process of a single batch",
  },
  {
    name: "--output-json",
    description: "Path to save the latency results in JSON format",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--disable-detokenize",
    description:
      "Do not detokenize responses (i.e. do not include detokenization time in the latency measurement)",
  },
];

const benchMmProcessorOptions: Fig.Option[] = [
  {
    name: "--dataset-name",
    description: "Name of the dataset to benchmark on",
    args: { name: "choice", suggestions: ["random-mm", "hf"] },
  },
  numPrompts,
  {
    name: "--num-warmups",
    description: "Number of warmup prompts to process",
    args: { name: "int" },
  },
  randomInputLen,
  randomOutputLen,
  randomRangeRatio,
  randomPrefixLen,
  randomBatchSize,
  noReranker,
  randomMmBaseItemsPerRequest,
  randomMmNumMmItemsRangeRatio,
  randomMmLimitMmPerPrompt,
  randomMmBucketConfig,
  {
    name: "--dataset-path",
    description:
      "Path to the dataset file or HuggingFace dataset name (e.g., 'yale-nlp/MMVU', 'lmarena-ai/VisionArena-Chat')",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--hf-subset",
    description: "Subset of the HuggingFace dataset (optional)",
    args: { name: "value" },
  },
  {
    name: "--hf-split",
    description:
      "Split of the HuggingFace dataset (e.g., 'train', 'test', 'validation')",
    args: { name: "value" },
  },
  outputLen,
  {
    name: "--output-json",
    description: "Path to save the benchmark results in JSON format",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--metric-percentiles",
    description:
      "Comma-separated list of percentiles to calculate (e.g., '50,90,99')",
    args: { name: "value" },
  },
  { name: "--disable-tqdm", description: "Disable tqdm progress bar" },
];

const benchServeOptions: Fig.Option[] = [
  {
    name: "--trust-remote-code",
    description: "Trust remote code from huggingface",
  },
  { name: "--seed", args: { name: "int" } },
  numPrompts,
  {
    name: "--dataset-name",
    description: "Name of the dataset to benchmark on",
    args: {
      name: "choice",
      suggestions: [
        "sharegpt",
        "burstgpt",
        "random",
        "random-mm",
        "random-rerank",
        "hf",
        "custom",
        "custom_audio",
        "custom_image",
        "prefix_repetition",
        "spec_bench",
        "speed_bench",
        "timed_trace",
      ],
    },
  },
  {
    name: "--no-stream",
    description: "Do not load the dataset in streaming mode",
  },
  {
    name: "--dataset-path",
    description:
      "Path to the ShareGPT dataset or the HF dataset ID if using HF dataset",
    args: { name: "path", template: "filepaths" },
  },
  noOversample,
  {
    name: "--skip-chat-template",
    description:
      "Skip applying chat template to prompt for datasets that support it",
  },
  enableMultimodalChat,
  {
    name: "--disable-shuffle",
    description:
      "Disable shuffling of dataset samples for deterministic ordering",
  },
  {
    name: "--label",
    description: "The label (prefix) of the benchmark results",
    args: { name: "value" },
  },
  {
    name: "--backend",
    description: "The type of backend or endpoint to use for the benchmark",
    args: {
      name: "choice",
      suggestions: [
        "vllm",
        "openai",
        "openai-chat",
        "openai-responses",
        "openai-audio",
        "openai-embeddings",
        "openai-embeddings-chat",
        "openai-embeddings-clip",
        "openai-embeddings-vlm2vec",
        "infinity-embeddings",
        "infinity-embeddings-clip",
        "vllm-pooling",
        "vllm-rerank",
      ],
    },
  },
  {
    name: "--base-url",
    description: "Server or API base url if not using http host and port",
    args: { name: "value" },
  },
  { name: "--host", args: { name: "value" } },
  { name: "--port", args: { name: "int" } },
  { name: "--endpoint", description: "API endpoint", args: { name: "value" } },
  {
    name: "--header",
    description:
      "Key-value pairs (e.g, --header x-additional-info=0.3.3) for headers to be passed with each request",
    args: { name: "value", isVariadic: true, isOptional: true },
  },
  {
    name: "--max-concurrency",
    description: "Maximum number of concurrent requests",
    args: { name: "int" },
  },
  {
    name: "--model",
    description: "Name of the model",
    args: { name: "value" },
  },
  {
    name: "--input-len",
    description: "General input length for datasets",
    args: { name: "int" },
  },
  {
    name: "--output-len",
    description: "General output length for datasets",
    args: { name: "int" },
  },
  {
    name: "--tokenizer",
    description:
      "Name or path of the tokenizer, if not using the default tokenizer",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--tokenizer-mode",
    description: "Tokenizer mode",
    args: {
      name: "choice",
      suggestions: ["auto", "hf", "mistral", "deepseek_v32"],
    },
  },
  useBeamSearch,
  {
    name: "--logprobs",
    description:
      "Number of logprobs-per-token to compute & return as part of the request",
    args: { name: "int" },
  },
  {
    name: "--request-rate",
    description: "Number of requests per second",
    args: { name: "float" },
  },
  {
    name: "--burstiness",
    description: "Burstiness factor of the request generation",
    args: { name: "float" },
  },
  {
    name: "--probe-request-rate",
    description:
      "If positive, send single-token text-only probe requests at this rate (req/s) alongside the main workload, bypassing --max-concurrency, and report their latency separately",
    args: { name: "float" },
  },
  {
    name: "--disable-tqdm",
    description: "Specify to disable tqdm progress bar",
  },
  {
    name: "--num-warmups",
    description: "Number of warmup requests",
    args: { name: "int" },
  },
  profile,
  {
    name: "--save-result",
    description: "Specify to save benchmark results to a json file",
  },
  {
    name: "--save-detailed",
    description:
      "When saving the results, whether to include per request information such as response, error, ttfts, tpots, etc",
  },
  {
    name: "--append-result",
    description: "Append the benchmark result to the existing json file",
  },
  {
    name: "--metadata",
    description:
      "Key-value pairs (e.g, --metadata version=0.3.3 tp=1) for metadata of this run to be saved in the result JSON file for record keeping purposes",
    args: { name: "value", isVariadic: true, isOptional: true },
  },
  {
    name: "--result-dir",
    description: "Specify directory to save benchmark json results",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--result-filename",
    description: "Specify the filename to save benchmark json results",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--ignore-eos",
    description: "Set ignore_eos flag when sending the benchmark request",
  },
  {
    name: ["--self-timed", "--no-self-timed"],
    description:
      "Use timing information from the traces instead of the configuration",
  },
  {
    name: "--percentile-metrics",
    description:
      "Comma-separated list of selected metrics to report percentiles",
    args: { name: "value" },
  },
  {
    name: "--metric-percentiles",
    description: "Comma-separated list of percentiles for selected metrics",
    args: { name: "value" },
  },
  {
    name: "--goodput",
    description:
      'Specify service level objectives for goodput as "KEY:VALUE" pairs, where the key is a metric name, and the value is in milliseconds',
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--request-id-prefix",
    description: "Specify the prefix of request id",
    args: { name: "value" },
  },
  {
    name: "--served-model-name",
    description: "The model name used in the API",
    args: { name: "value" },
  },
  {
    name: "--lora-modules",
    description:
      "A subset of LoRA module names passed in when launching the server",
    args: { name: "value", isVariadic: true },
  },
  {
    name: "--lora-assignment",
    description: "Strategy for assigning LoRA modules to requests",
    args: { name: "choice", suggestions: ["random", "round-robin"] },
  },
  {
    name: "--ramp-up-strategy",
    description: "The ramp-up strategy",
    args: { name: "choice", suggestions: ["linear", "exponential"] },
  },
  {
    name: "--ramp-up-start-rps",
    description: "The starting request rate for ramp-up (RPS)",
    args: { name: "int" },
  },
  {
    name: "--ramp-up-end-rps",
    description: "The ending request rate for ramp-up (RPS)",
    args: { name: "int" },
  },
  {
    name: "--ready-check-timeout-sec",
    description:
      "Maximum time to wait for the endpoint to become ready in seconds",
    args: { name: "int" },
  },
  {
    name: "--chat-template-kwargs",
    description:
      "A JSON string of kwargs forwarded to the tokenizer's apply_chat_template when a dataset renders prompts client-side (e.g. custom / speed_bench)",
    args: { name: "json" },
  },
  {
    name: "--extra-body",
    description:
      "A JSON string representing extra body parameters to include in each request",
    args: { name: "json" },
  },
  {
    name: "--skip-tokenizer-init",
    description: "Skip initialization of tokenizer and detokenizer",
  },
  { name: "--insecure", description: "Disable SSL certificate verification" },
  {
    name: "--plot-timeline",
    description: "Generate an HTML timeline plot showing request execution",
  },
  {
    name: "--timeline-itl-thresholds",
    description: "ITL thresholds in milliseconds for timeline plot coloring",
    args: { name: "value" },
  },
  {
    name: "--plot-dataset-stats",
    description:
      "Generate a matplotlib figure with dataset statistics showing prompt tokens, output tokens, and combined token distributions",
  },
  {
    name: "--custom-output-len",
    description: "Number of output tokens per request",
    args: { name: "int" },
  },
  {
    name: "--custom-ensure-client-side-data",
    description:
      "Ensure custom dataset media is sent as client-side data instead of references",
  },
  {
    name: "--spec-bench-output-len",
    description:
      "Num of output tokens per request, used only for spec bench dataset",
    args: { name: "int" },
  },
  {
    name: "--spec-bench-category",
    description: "Category for spec bench dataset",
    args: { name: "value" },
  },
  {
    name: "--sharegpt-output-len",
    description: "Output length for each request",
    args: { name: "int" },
  },
  {
    name: "--timed-trace-chunk-hash-size",
    description:
      "Each hash tokens, if present, represent how many token hashes",
    args: { name: "int" },
  },
  {
    name: "--timed-trace-sec-multiplier",
    description: "What multiplier to use when converting timestamps to seconds",
    args: { name: "float" },
  },
  {
    name: "--timed-trace-label-timestamp",
    description: "What json label to use to index the timestamp in the trace",
    args: { name: "value" },
  },
  {
    name: "--timed-trace-label-input-length",
    description:
      "What json label to use to index the input length field in the trace",
    args: { name: "value" },
  },
  {
    name: "--timed-trace-label-output-length",
    description:
      "What json label to use to index the output length field in the trace",
    args: { name: "value" },
  },
  {
    name: "--timed-trace-label-hash-ids",
    description:
      "What json label to use to index the hash ids for the input prompts",
    args: { name: "value" },
  },
  {
    name: "--blazedit-min-distance",
    description: "Minimum distance for blazedit dataset",
    args: { name: "float" },
  },
  {
    name: "--blazedit-max-distance",
    description: "Maximum distance for blazedit dataset",
    args: { name: "float" },
  },
  {
    name: "--asr-max-audio-len-sec",
    description: "Maximum audio length in seconds for ASR dataset",
    args: { name: "float" },
  },
  {
    name: "--asr-min-audio-len-sec",
    description: "Minimum audio length in seconds for ASR dataset",
    args: { name: "float" },
  },
  randomInputLen,
  randomOutputLen,
  randomRangeRatio,
  randomPrefixLen,
  randomBatchSize,
  noReranker,
  randomMmBaseItemsPerRequest,
  randomMmNumMmItemsRangeRatio,
  randomMmLimitMmPerPrompt,
  randomMmBucketConfig,
  hfSubset,
  hfSplit,
  {
    name: "--hf-name",
    description:
      "Name of the dataset on HuggingFace (e.g., 'lmarena-ai/VisionArena-Chat')",
    args: { name: "value" },
  },
  {
    name: "--hf-output-len",
    description: "Output length for each request",
    args: { name: "int" },
  },
  {
    name: "--bfcl-categories",
    description:
      "Comma-separated list of BFCL v3 category names (without the 'BFCL_v3_' prefix or '.json' suffix) to sample from, e.g. 'simple,live_simple,multiple'",
    args: { name: "value" },
  },
  prefixRepetitionPrefixLen,
  prefixRepetitionSuffixLen,
  prefixRepetitionNumPrefixes,
  prefixRepetitionOutputLen,
  {
    name: "--speed-bench-dataset-subset",
    description: "Subset of the SPEED-Bench dataset",
    args: {
      name: "choice",
      suggestions: [
        "throughput_32k",
        "qualitative",
        "throughput_1k",
        "throughput_16k",
        "throughput_8k",
        "throughput_2k",
      ],
    },
  },
  {
    name: "--speed-bench-output-len",
    description:
      "Num of output tokens per request, used only for speed bench dataset",
    args: { name: "int" },
  },
  {
    name: "--speed-bench-category",
    description: "Category for speed bench dataset",
    args: { name: "value" },
  },
  {
    name: "--top-p",
    description: "Top-p sampling parameter",
    args: { name: "float" },
  },
  {
    name: "--top-k",
    description: "Top-k sampling parameter",
    args: { name: "int" },
  },
  {
    name: "--min-p",
    description: "Min-p sampling parameter",
    args: { name: "float" },
  },
  {
    name: "--temperature",
    description: "Temperature sampling parameter",
    args: { name: "float" },
  },
  {
    name: "--frequency-penalty",
    description: "Frequency penalty sampling parameter",
    args: { name: "float" },
  },
  {
    name: "--presence-penalty",
    description: "Presence penalty sampling parameter",
    args: { name: "float" },
  },
  {
    name: "--repetition-penalty",
    description: "Repetition penalty sampling parameter",
    args: { name: "float" },
  },
];

const benchStartupOptions: Fig.Option[] = [
  {
    name: "--num-iters-cold",
    description: "Number of cold startup iterations",
    args: { name: "int" },
  },
  {
    name: "--num-iters-warmup",
    description:
      "Number of warmup iterations before benchmarking warm startups",
    args: { name: "int" },
  },
  {
    name: "--num-iters-warm",
    description: "Number of warm startup iterations",
    args: { name: "int" },
  },
  {
    name: "--output-json",
    description: "Path to save the startup time results in JSON format",
    args: { name: "path", template: "filepaths" },
  },
];

const benchThroughputOptions: Fig.Option[] = [
  {
    name: "--backend",
    args: { name: "choice", suggestions: ["vllm", "hf", "mii", "vllm-chat"] },
  },
  {
    name: "--dataset-name",
    description: "Name of the dataset to benchmark on",
    args: {
      name: "choice",
      suggestions: [
        "sharegpt",
        "random",
        "burstgpt",
        "hf",
        "prefix_repetition",
        "random-mm",
        "random-rerank",
        "custom_audio",
      ],
    },
  },
  {
    name: "--dataset-path",
    description: "Path to the dataset",
    args: { name: "path", template: "filepaths" },
  },
  noOversample,
  enableMultimodalChat,
  {
    name: "--custom-output-len",
    description: "Number of output tokens per request for custom datasets",
    args: { name: "int" },
  },
  {
    name: "--input-len",
    description: "Input prompt length for each request",
    args: { name: "int" },
  },
  outputLen,
  n,
  numPrompts,
  {
    name: "--num-warmups",
    description:
      "Number of warmup prompts to process before the timed benchmark",
    args: { name: "int" },
  },
  {
    name: "--hf-max-batch-size",
    description: "Maximum batch size for HF backend",
    args: { name: "int" },
  },
  {
    name: "--hf-enable-torch-compile",
    description: "Enable Torch compile for HF backend",
  },
  {
    name: "--output-json",
    description: "Path to save the throughput results in JSON format",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--async-engine",
    description: "Use vLLM async engine rather than LLM class",
  },
  {
    name: "--prequeue-requests",
    description:
      "For the vLLM backends, enqueue all requests before allowing the scheduler to process them",
  },
  {
    name: "--disable-detokenize",
    description:
      "Do not detokenize the response (i.e. do not include detokenization time in the measurement)",
  },
  {
    name: "--lora-path",
    description: "Path to the lora adapters to use",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--lora-assignment",
    description: "Strategy for assigning LoRA adapters to requests",
    args: { name: "choice", suggestions: ["random", "round-robin"] },
  },
  {
    name: "--prefix-len",
    description:
      "Number of fixed prefix tokens before the random context in a request",
    args: { name: "int" },
  },
  hfSubset,
  hfSplit,
  {
    name: "--hf-name",
    description:
      "Name of the dataset on HuggingFace (e.g., 'lmms-lab/LLaVA-OneVision-Data')",
    args: { name: "value" },
  },
  profile,
  prefixRepetitionPrefixLen,
  prefixRepetitionSuffixLen,
  prefixRepetitionNumPrefixes,
  prefixRepetitionOutputLen,
  randomInputLen,
  randomOutputLen,
  randomRangeRatio,
  randomPrefixLen,
  randomBatchSize,
  noReranker,
  randomMmBaseItemsPerRequest,
  randomMmNumMmItemsRangeRatio,
  randomMmLimitMmPerPrompt,
  randomMmBucketConfig,
  {
    name: "--asr-min-audio-len-sec",
    description: "Minimum audio duration in seconds for ASR dataset filtering",
    args: { name: "float" },
  },
  {
    name: "--asr-max-audio-len-sec",
    description: "Maximum audio duration in seconds for ASR dataset filtering",
    args: { name: "float" },
  },
];

const benchSweepServeOptions: Fig.Option[] = [
  serveCmd,
  benchCmd,
  afterBenchCmd,
  showStdout,
  serverReadyTimeout,
  serveParams,
  linkVars,
  benchParams,
  outputDir,
  experimentName,
  numRuns,
  warmupNumPrompts,
  continueOnError,
  dryRun,
  resume,
];

const benchSweepServeWorkloadOptions: Fig.Option[] = [
  serveCmd,
  benchCmd,
  afterBenchCmd,
  showStdout,
  serverReadyTimeout,
  serveParams,
  linkVars,
  benchParams,
  outputDir,
  experimentName,
  numRuns,
  warmupNumPrompts,
  continueOnError,
  dryRun,
  resume,
  {
    name: "--workload-var",
    description: "The variable to adjust in each iteration",
    args: { name: "choice", suggestions: ["request_rate", "max_concurrency"] },
  },
  {
    name: "--workload-iters",
    description: "Number of workload levels to explore",
    args: { name: "int" },
  },
];

const benchSweepStartupOptions: Fig.Option[] = [
  {
    name: "--startup-cmd",
    description: "The command used to run the startup benchmark",
    args: { name: "value" },
  },
  serveParams,
  {
    name: "--startup-params",
    description:
      "Path to JSON file containing parameter combinations for the vllm bench startup command",
    args: { name: "path", template: "filepaths" },
  },
  {
    name: "--strict-params",
    description:
      "If set, unknown parameters in sweep files raise an error instead of being ignored",
  },
  outputDir,
  experimentName,
  numRuns,
  showStdout,
  dryRun,
  resume,
];

const benchSweepPlotOptions: Fig.Option[] = [
  {
    name: "--fig-dir",
    description: "The directory to save the figures, relative to OUTPUT_DIR",
    args: { name: "path", template: "folders" },
  },
  {
    name: "--fig-by",
    description:
      "A comma-separated list of variables, such that a separate figure is created for each combination of these variables",
    args: { name: "value" },
  },
  {
    name: "--row-by",
    description:
      "A comma-separated list of variables, such that a separate row is created for each combination of these variables",
    args: { name: "value" },
  },
  {
    name: "--col-by",
    description:
      "A comma-separated list of variables, such that a separate column is created for each combination of these variables",
    args: { name: "value" },
  },
  {
    name: "--curve-by",
    description:
      "A comma-separated list of variables, such that a separate curve is created for each combination of these variables",
    args: { name: "value" },
  },
  {
    name: "--var-x",
    description: "The variable for the x-axis",
    args: { name: "value" },
  },
  {
    name: "--var-y",
    description: "The variable for the y-axis",
    args: { name: "value" },
  },
  {
    name: "--filter-by",
    description:
      "A comma-separated list of statements indicating values to filter by",
    args: { name: "value" },
  },
  {
    name: "--bin-by",
    description:
      "A comma-separated list of statements indicating values to bin by",
    args: { name: "value" },
  },
  {
    name: "--scale-x",
    description: "The scale to use for the x-axis",
    args: { name: "value" },
  },
  {
    name: "--scale-y",
    description: "The scale to use for the y-axis",
    args: { name: "value" },
  },
  {
    name: "--fig-name",
    description: "Name prefix for the output figure file",
    args: { name: "value" },
  },
  {
    name: "--no-error-bars",
    description: "If set, disables error bars on the plot",
  },
  {
    name: "--fig-height",
    description: "Height of each subplot in inches",
    args: { name: "float" },
  },
  {
    name: "--fig-dpi",
    description: "Resolution of the output figure in dots per inch",
    args: { name: "int" },
  },
  {
    name: "--dry-run",
    description:
      "If set, prints the information about each figure to plot, then exits without drawing them",
  },
];

const benchSweepPlotParetoOptions: Fig.Option[] = [
  {
    name: "--user-count-var",
    description: "Result key that stores concurrent user count",
    args: { name: "value" },
  },
  {
    name: "--gpu-count-var",
    description: "Result key that stores GPU count",
    args: { name: "value" },
  },
  {
    name: "--label-by",
    description:
      "Comma-separated list of fields to annotate on Pareto frontier points",
    args: { name: "value" },
  },
  {
    name: "--dry-run",
    description: "If set, prints the figures to plot without drawing them",
  },
];

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show help message and exit",
  isPersistent: true,
};

const engineGroups = [
  "ModelConfig",
  "LoadConfig",
  "AttentionConfig",
  "MambaConfig",
  "StructuredOutputsConfig",
  "ParallelConfig",
  "CacheConfig",
  "OffloadConfig",
  "MultiModalConfig",
  "LoRAConfig",
  "LoggingConfig",
  "ObservabilityConfig",
  "SchedulerConfig",
  "CompilationConfig",
  "KernelConfig",
  "VllmConfig",
];

// `--help=<group|flag|keyword>` filters the help of commands built on the engine arguments
const searchableHelp = (groups: string[]): Fig.Option => ({
  name: ["-h", "--help"],
  description:
    "Show help; --help=all lists every flag, --help=<group or keyword> filters it",
  args: {
    name: "filter",
    isOptional: true,
    suggestions: ["all", ...groups],
  },
  requiresSeparator: true,
});

const engineOptions: Fig.Option[] = [
  ...engineArgsOptions,
  ...modelConfigOptions,
  ...loadConfigOptions,
  ...attentionConfigOptions,
  ...mambaConfigOptions,
  ...structuredOutputsConfigOptions,
  ...parallelConfigOptions,
  ...cacheConfigOptions,
  ...offloadConfigOptions,
  ...multiModalConfigOptions,
  ...loRAConfigOptions,
  ...loggingConfigOptions,
  ...observabilityConfigOptions,
  ...schedulerConfigOptions,
  ...compilationConfigOptions,
  ...kernelConfigOptions,
  ...vllmConfigOptions,
];

// `vllm serve`, `vllm launch render` and `vllm snapshot create` share one parser
const serveOptions: Fig.Option[] = [
  searchableHelp(["Frontend", ...engineGroups]),
  ...serveArgsOptions,
  ...frontendOptions,
  ...engineOptions,
  enableLogRequests,
];

// `vllm serve` hides --model from its help and warns that it will be removed
const vllmServeOptions = serveOptions.map((option) =>
  option.name === "--model"
    ? {
        ...option,
        description:
          "Deprecated: pass the model as the positional model_tag instead",
        deprecated: true,
      }
    : option
);

const modelTag: Fig.Arg = {
  name: "model_tag",
  description: "The model to serve (optional if set in --config)",
  isOptional: true,
  template: "folders",
};

const benchEngineCommand = (
  name: string,
  description: string,
  options: Fig.Option[]
): Fig.Subcommand => ({
  name,
  description,
  options: [searchableHelp(engineGroups), ...options, ...engineOptions],
});

const experimentDir: Fig.Arg = {
  name: "EXPERIMENT_DIR",
  description: "The directory containing the sweep results to plot",
  template: "folders",
};

const snapshotDir: Fig.Arg = {
  name: "snapshot_dir",
  description: "Snapshot directory",
  template: "folders",
};

const completionSpec: Fig.Spec = {
  name: "vllm",
  description: "Serve, benchmark and chat with LLMs using vLLM",
  subcommands: [
    {
      name: "chat",
      description: "Generate chat completions via the running API server",
      options: chatOptions,
    },
    {
      name: "complete",
      description:
        "Generate text completions based on the given prompt via the running API server",
      options: completeOptions,
    },
    {
      name: "serve",
      description:
        "Launch a local OpenAI-compatible API server to serve LLM completions via HTTP",
      args: modelTag,
      options: vllmServeOptions,
    },
    {
      name: "launch",
      description: "Launch individual vLLM components",
      subcommands: [
        {
          name: "render",
          description:
            "Launch a GPU-less rendering server (preprocessing and postprocessing only)",
          args: modelTag,
          options: serveOptions,
        },
      ],
    },
    {
      name: "bench",
      description: "Benchmark vLLM",
      subcommands: [
        benchEngineCommand(
          "mm-processor",
          "Benchmark multimodal processor latency across different configurations",
          benchMmProcessorOptions
        ),
        benchEngineCommand(
          "forward",
          "Benchmark the model forward of exact batches as CUDA graphs",
          benchForwardOptions
        ),
        benchEngineCommand(
          "latency",
          "Benchmark the latency of a single batch of requests",
          benchLatencyOptions
        ),
        {
          name: "serve",
          description: "Benchmark the online serving throughput",
          options: benchServeOptions,
        },
        benchEngineCommand(
          "startup",
          "Benchmark the startup time of vLLM models",
          benchStartupOptions
        ),
        {
          name: "sweep",
          description: "Benchmark for a parameter sweep",
          subcommands: [
            {
              name: "serve",
              description: "Run vLLM server benchmark under multiple settings",
              options: benchSweepServeOptions,
            },
            {
              name: "serve_workload",
              description:
                "Explore the latency-throughput tradeoff for different workload levels",
              options: benchSweepServeWorkloadOptions,
            },
            {
              name: "startup",
              description:
                "Benchmark vLLM startup time over parameter combinations",
              options: benchSweepStartupOptions,
            },
            {
              name: "plot",
              description:
                "Plot performance curves from parameter sweep results",
              args: experimentDir,
              options: benchSweepPlotOptions,
            },
            {
              name: "plot_pareto",
              description:
                "Plot Pareto frontier between tokens/s/user and tokens/s/GPU from parameter sweep results",
              args: experimentDir,
              options: benchSweepPlotParetoOptions,
            },
          ],
        },
        benchEngineCommand(
          "throughput",
          "Benchmark offline inference throughput",
          [...benchThroughputOptions, enableLogRequests]
        ),
      ],
    },
    {
      name: "collect-env",
      description: "Start collecting environment information",
    },
    {
      name: "download-kernels",
      description: "Install precompiled kernels for faster startup",
      options: downloadKernelsOptions,
    },
    {
      name: "preload",
      description:
        "Launch weight cache daemons (one per GPU) for fast engine restarts",
      options: [
        searchableHelp(engineGroups),
        ...preloadOptions,
        ...engineOptions,
      ],
    },
    {
      name: "run-batch",
      description: "Run batch prompts and write results to file",
      options: [
        searchableHelp(["BatchFrontend", ...engineGroups]),
        ...batchFrontendOptions,
        ...engineOptions,
        enableLogRequests,
      ],
    },
    {
      name: "snapshot",
      description: "Create, inspect, or restore an initialized vLLM snapshot",
      subcommands: [
        {
          name: "create",
          description: "Create a snapshot from an initialized TP1 engine",
          args: modelTag,
          options: [
            ...serveOptions,
            {
              name: "--snapshot-dir",
              description: "Directory to write the snapshot to",
              args: { name: "path", template: "folders" },
              isRequired: true,
            },
          ],
        },
        {
          name: "inspect",
          description: "Inspect a snapshot without restoring it",
          args: snapshotDir,
        },
        {
          name: "restore",
          description: "Restore a same-host TP1 snapshot",
          args: snapshotDir,
          options: [
            {
              name: "--host",
              description: "Host to bind the restored server to",
              args: { name: "value" },
            },
            {
              name: "--port",
              description: "Port to bind the restored server to",
              args: { name: "int" },
            },
          ],
        },
      ],
    },
  ],
  options: [
    help,
    {
      name: ["-v", "--version"],
      description: "Show program's version number and exit",
    },
    {
      name: "--omni",
      description:
        "Delegate the command to vLLM-Omni (requires the vllm-omni package)",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
