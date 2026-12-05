// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-server --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, pick, sampling, speculative } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-server",
  description: "OpenAI-compatible HTTP API server for llama.cpp models",
  options: optionList(
    common,
    {
      "--prompt": undefined,
      "--file": undefined,
      "--binary-file": undefined,
      "--parallel": {
        ...common["--parallel"],
        description: "Number of server slots (default: -1, -1 = auto)",
      },
    },
    sampling,
    speculative,
    pick(
      "--ctx-checkpoints",
      "--cache-ram",
      "--kv-unified",
      "--context-shift",
      "--reverse-prompt",
      "--special",
      "--warmup",
      "--pooling",
      "--mmproj",
      "--mmproj-url",
      "--mmproj-auto",
      "--mmproj-offload",
      "--mmproj-device",
      "--image-min-tokens",
      "--image-max-tokens",
      "--video-fps",
      "--video-timestamp-interval",
      "--video-ffmpeg-dir",
      "--embd-normalize",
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
      "--log-prompts-dir",
      "--tts-lang",
      "--tts-voice",
      "--embd-gemma-default",
      "--gpt-oss-20b-default",
      "--gpt-oss-120b-default",
      "--vision-gemma-4b-default",
      "--vision-gemma-12b-default",
      "--spec-default"
    ),
    {
      "--spec-ngram-size-n": {
        name: "--spec-ngram-size-n",
        description:
          "Removed, use the respective --spec-ngram-*-size-n or --spec-ngram-mod-n-match",
        args: { name: "N" },
        deprecated: true,
      },
      "--spec-ngram-size-m": {
        name: "--spec-ngram-size-m",
        description: "Removed, use the respective --spec-ngram-*-size-m",
        args: { name: "N" },
        deprecated: true,
      },
      "--spec-ngram-min-hits": {
        name: "--spec-ngram-min-hits",
        description: "Removed, use the respective --spec-ngram-*-min-hits",
        args: { name: "N" },
        deprecated: true,
      },
      "--lookup-cache-static": {
        name: ["-lcs", "--lookup-cache-static"],
        description:
          "Path to static lookup cache to use for lookup decoding (not updated by generation)",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--lookup-cache-dynamic": {
        name: ["-lcd", "--lookup-cache-dynamic"],
        description:
          "Path to dynamic lookup cache to use for lookup decoding (updated by generation)",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--kv-unified-per-slot": {
        name: "--kv-unified-per-slot",
        description:
          "Context limit per parallel slot; without -c/--ctx-size the shared KV pool is sized to n_parallel*N (default: unset)",
        args: { name: "N" },
      },
      "--checkpoint-min-step": {
        name: ["-cms", "--checkpoint-min-step"],
        description:
          "Minimum spacing between context checkpoints in tokens (default: 8192, 0 = no minimum)",
        args: { name: "N" },
      },
      "--cache-idle-slots": {
        name: ["--cache-idle-slots", "--no-cache-idle-slots"],
        description:
          "Save idle slots to the prompt cache on new task, and clear them when using unified KV (default: enabled, requires cache-ram)",
      },
      "--spm-infill": {
        name: "--spm-infill",
        description:
          "Use Suffix/Prefix/Middle pattern for infill (instead of Prefix/Suffix/Middle) as some models prefer this (default: disabled)",
      },
      "--cont-batching": {
        name: ["-cb", "--cont-batching", "-nocb", "--no-cont-batching"],
        description:
          "Whether to enable continuous batching (a.k.a dynamic batching) (default: enabled)",
      },
      "--mtmd-batch-max-tokens": {
        name: "--mtmd-batch-max-tokens",
        description:
          "Maximum number of image tokens per batch when encoding images (default: 1024)",
        args: { name: "N" },
      },
      "--alias": {
        name: ["-a", "--alias"],
        description:
          "Set model name aliases, comma-separated (to be used by API)",
        args: { name: "STRING" },
        isRepeatable: true,
      },
      "--tags": {
        name: "--tags",
        description:
          "Set model tags, comma-separated (informational, not used for routing)",
        args: { name: "STRING" },
        isRepeatable: true,
      },
      "--host": {
        name: "--host",
        description:
          "IP addresses to listen on, comma-separated, or UNIX socket paths ending in .sock (default: 127.0.0.1)",
        args: { name: "HOST" },
      },
      "--port": {
        name: "--port",
        description: "Port to listen (default: 9931)",
        args: { name: "PORT" },
      },
      "--reuse-port": {
        name: "--reuse-port",
        description:
          "Allow multiple sockets to bind to the same port (default: disabled)",
      },
      "--path": {
        name: "--path",
        description: "Path to serve static files from (default: )",
        args: { name: "PATH", template: "folders" },
      },
      "--cors-origins": {
        name: "--cors-origins",
        description:
          "Comma-separated list of allowed origins for CORS; 'localhost' allows only same-origin requests (default: *)",
        args: { name: "ORIGINS" },
      },
      "--cors-methods": {
        name: "--cors-methods",
        description:
          "Comma-separated list of allowed methods for CORS (default: GET, POST, DELETE, OPTIONS)",
        args: { name: "METHODS" },
      },
      "--cors-headers": {
        name: "--cors-headers",
        description:
          "Comma-separated list of allowed headers for CORS (default: *)",
        args: { name: "HEADERS" },
      },
      "--cors-credentials": {
        name: ["--cors-credentials", "--no-cors-credentials"],
        description: "Whether to allow credentials for CORS (default: enabled)",
      },
      "--api-prefix": {
        name: "--api-prefix",
        description:
          "Prefix path the server serves from, without the trailing slash (default: )",
        args: { name: "PREFIX" },
      },
      "--ui-config": {
        name: ["--ui-config", "--webui-config"],
        description:
          "JSON that provides default UI settings (overrides UI defaults)",
        args: { name: "JSON" },
      },
      "--ui-config-file": {
        name: ["--ui-config-file", "--webui-config-file"],
        description:
          "JSON file that provides default UI settings (overrides UI defaults)",
        args: { name: "PATH", template: "filepaths" },
      },
      "--ui-mcp-proxy": {
        name: [
          "--ui-mcp-proxy",
          "--webui-mcp-proxy",
          "--no-ui-mcp-proxy",
          "--no-webui-mcp-proxy",
        ],
        description:
          "Experimental: enable the MCP CORS proxy so Llama Chat can reach public MCP servers; limits --cors-origins to localhost (default: disabled)",
      },
      "--ui-mcp-proxy-allow-private-urls": {
        name: "--ui-mcp-proxy-allow-private-urls",
        description:
          "Allow the MCP CORS proxy to reach local or private addresses; only has effect with --ui-mcp-proxy (default: disabled)",
      },
      "--tools": {
        name: "--tools",
        description:
          'Experimental: enable built-in tools for AI agents, or "all"; limits --cors-origins to localhost (default: no tools)',
        args: {
          name: "TOOL1,TOOL2,...",
          suggestions: [
            "all",
            "read_file",
            "file_glob_search",
            "grep_search",
            "exec_shell_command",
            "write_file",
            "edit_file",
            "get_info",
          ],
        },
      },
      "--tools-runtime": {
        name: "--tools-runtime",
        description:
          "Experimental: run tools in a separate runtime: docker:<image>, podman:<image>, docker-container:<id>, podman-container:<id> or ssh:<target> (default: host environment)",
        args: { name: "OPTION" },
      },
      "--allow-unauthenticated-tools": {
        name: "--allow-unauthenticated-tools",
        description:
          "Allow server tools, MCP servers or MCP proxy on a non-loopback address without an API key - only for trusted networks (default: disabled)",
      },
      "--mcp-servers-config": {
        name: "--mcp-servers-config",
        description:
          "Experimental: path to a JSON file with MCP server definitions (Cursor-compatible format); limits --cors-origins to localhost (default: none)",
        args: { name: "PATH", template: "filepaths" },
      },
      "--mcp-servers-json": {
        name: "--mcp-servers-json",
        description:
          "Experimental: inline JSON with MCP server definitions (Cursor-compatible format); limits --cors-origins to localhost (default: none)",
        args: { name: "JSON" },
      },
      "--agent": {
        name: ["-ag", "--agent", "-no-ag", "--no-agent"],
        description:
          "Whether to enable the CORS proxy and all built-in tools; limits --cors-origins to localhost (default: disabled)",
      },
      "--ui-agent": {
        name: "--ui-agent",
        description:
          "Enable agent mode in Llama Chat with nothing enabled on the server: browser tools and browser-reached MCP servers only (default: disabled)",
      },
      "--ui": {
        name: ["--ui", "--webui", "--no-ui", "--no-webui"],
        description:
          "Whether to enable Llama Chat, the built-in chat app (default: enabled)",
      },
      "--connect": {
        name: "--connect",
        description:
          "(experimental) open a peer-to-peer tunnel for server using llama-connect (default: disabled)",
      },
      "--connect-code": {
        name: "--connect-code",
        description:
          "Manually specify a 40-character code for --connect (default: generate a new one for each run)",
        args: { name: "CODE" },
      },
      "--embedding": {
        name: ["--embedding", "--embeddings"],
        description:
          "Restrict to only support embedding use case; use only with dedicated embedding models (default: disabled)",
      },
      "--rerank": {
        name: ["--rerank", "--reranking"],
        description: "Enable reranking endpoint on server (default: disabled)",
      },
      "--api-key": {
        name: "--api-key",
        description:
          "API key to use for authentication, multiple keys can be provided as a comma-separated list (default: none)",
        args: { name: "KEY" },
        isRepeatable: true,
      },
      "--api-key-file": {
        name: "--api-key-file",
        description:
          "Path to file containing API keys, one per line; lines starting with a hash are treated as comments (default: none)",
        args: { name: "FNAME", template: "filepaths" },
        isRepeatable: true,
      },
      "--ssl-key-file": {
        name: "--ssl-key-file",
        description: "Path to file a PEM-encoded SSL private key",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--ssl-cert-file": {
        name: "--ssl-cert-file",
        description: "Path to file a PEM-encoded SSL certificate",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--timeout": {
        name: ["-to", "--timeout"],
        description: "Server read/write timeout in seconds (default: 3600)",
        args: { name: "N" },
      },
      "--sse-ping-interval": {
        name: "--sse-ping-interval",
        description:
          "Server SSE ping interval in seconds (-1 = disabled, default: 30)",
        args: { name: "N" },
      },
      "--threads-http": {
        name: "--threads-http",
        description:
          "Number of threads used to process HTTP requests (default: -1)",
        args: { name: "N" },
      },
      "--cache-prompt": {
        name: ["--cache-prompt", "--no-cache-prompt"],
        description: "Whether to enable prompt caching (default: enabled)",
      },
      "--cache-reuse": {
        name: "--cache-reuse",
        description:
          "Min chunk size to attempt reusing from the cache via KV shifting, requires prompt caching (default: 0)",
        args: { name: "N" },
      },
      "--metrics": {
        name: "--metrics",
        description:
          "Enable prometheus compatible metrics endpoint (default: disabled)",
      },
      "--props": {
        name: "--props",
        description:
          "Enable changing global properties via POST /props (default: disabled)",
      },
      "--slots": {
        name: ["--slots", "--no-slots"],
        description: "Expose slots monitoring endpoint (default: enabled)",
      },
      "--slot-save-path": {
        name: "--slot-save-path",
        description: "Path to save slot kv cache (default: disabled)",
        args: { name: "PATH", template: "folders" },
      },
      "--media-path": {
        name: "--media-path",
        description:
          "Directory for loading local media files; files can be accessed via file:// URLs using relative paths (default: disabled)",
        args: { name: "PATH", template: "folders" },
      },
      "--media-allow-private-urls": {
        name: "--media-allow-private-urls",
        description:
          "Allow http(s) media URLs (e.g. image_url) that point to local or private addresses (default: disabled, only public addresses)",
      },
      "--models-dir": {
        name: "--models-dir",
        description:
          "Directory containing models for the router server (default: disabled)",
        args: { name: "PATH", template: "folders" },
      },
      "--models-preset": {
        name: "--models-preset",
        description:
          "Path to INI file containing model presets for the router server (default: disabled)",
        args: { name: "PATH", template: "filepaths" },
      },
      "--models-max": {
        name: "--models-max",
        description:
          "For router server, maximum number of models to load simultaneously (default: 4, 0 = unlimited)",
        args: { name: "N" },
      },
      "--models-memory-margin": {
        name: "--models-memory-margin",
        description:
          "For router server, MiB of device memory to keep free per device, unload LRU models until a new one fits (default: 0, 0 = disabled)",
        args: { name: "N" },
      },
      "--models-autoload": {
        name: ["--models-autoload", "--no-models-autoload"],
        description:
          "For router server, whether to automatically load models (default: enabled)",
      },
      "--prefill-assistant": {
        name: ["--prefill-assistant", "--no-prefill-assistant"],
        description:
          "Whether to prefill the assistant's response if the last message is an assistant message (default: prefill enabled)",
      },
      "--slot-prompt-similarity": {
        name: ["-sps", "--slot-prompt-similarity"],
        description:
          "How much the prompt of a request must match the prompt of a slot in order to use that slot (default: 0.10, 0.0 = disabled)",
        args: { name: "SIMILARITY" },
      },
      "--lora-init-without-apply": {
        name: "--lora-init-without-apply",
        description:
          "Load LoRA adapters without applying them (apply later via POST /lora-adapters) (default: disabled)",
      },
      "--sleep-idle-seconds": {
        name: "--sleep-idle-seconds",
        description:
          "Number of seconds of idleness after which the server will sleep (default: -1; -1 = disabled)",
        args: { name: "SECONDS" },
      },
      "--fim-qwen-1.5b-default": {
        name: "--fim-qwen-1.5b-default",
        description:
          "Use default Qwen 2.5 Coder 1.5B (note: can download weights from the internet)",
      },
      "--fim-qwen-3b-default": {
        name: "--fim-qwen-3b-default",
        description:
          "Use default Qwen 2.5 Coder 3B (note: can download weights from the internet)",
      },
      "--fim-qwen-7b-default": {
        name: "--fim-qwen-7b-default",
        description:
          "Use default Qwen 2.5 Coder 7B (note: can download weights from the internet)",
      },
      "--fim-qwen-7b-spec": {
        name: "--fim-qwen-7b-spec",
        description:
          "Use Qwen 2.5 Coder 7B + 0.5B draft for speculative decoding (note: can download weights from the internet)",
      },
      "--fim-qwen-14b-spec": {
        name: "--fim-qwen-14b-spec",
        description:
          "Use Qwen 2.5 Coder 14B + 0.5B draft for speculative decoding (note: can download weights from the internet)",
      },
      "--fim-qwen-30b-default": {
        name: "--fim-qwen-30b-default",
        description:
          "Use default Qwen 3 Coder 30B A3B Instruct (note: can download weights from the internet)",
      },
    }
  ),
};

export default completionSpec;
