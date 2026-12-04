// Fabric v1.4.590 (latest GitHub release of danielmiessler/Fabric, also the Go proxy @latest, 2026-12-04). Source:
// internal/cli/flags.go, completions/ and internal/plugins/ai/gemini/voices.go from the v1.4.590 module zip, all
// unchanged since v1.4.587, whose darwin-arm64 release binary `fabric --help` the flags were first walked from
// (1.4.588-1.4.590 only added OpenAI-compatible vendors, which the --listvendors generator picks up).
// Fabric has no subcommands, only flags. Homebrew installs it as `fabric-ai` (see src/fabric-ai.ts).
// Not listed: per-machine pattern aliases (a symlink named after a pattern runs that pattern).
// No generator for -m/--model: `--listmodels` queries every configured vendor's API, too slow for completion.

// Same `--list* --shell-complete-list` calls the upstream zsh completion makes; they read the local
// fabric config (~20 ms). tokens[0] keeps it working when the binary is `fabric-ai`.
// `--listvendors` ignores --shell-complete-list and prints an "Available Vendors:" header, and
// some vendor names have spaces ("LM Studio"), hence the header filter and the quoting.
const fabricList = (flag: string): Fig.Generator => ({
  script: (tokens) => [tokens[0], flag, "--shell-complete-list"],
  postProcess: (out) =>
    out
      .split("\n")
      .map((line) => line.trim())
      .filter((name) => name && !name.endsWith(":"))
      .map((name) => ({
        name,
        insertValue: name.includes(" ") ? `"${name}"` : undefined,
      })),
});

const listArg = (name: string, flag: string): Fig.Arg => ({
  name,
  generators: fabricList(flag),
});

// `--listextensions` ignores --shell-complete-list too and prints a block per extension: an
// unindented "Extension: <name>" line (label localized, names have no spaces), then indented details.
const extensionArg: Fig.Arg = {
  name: "extension",
  generators: {
    script: (tokens) => [tokens[0], "--listextensions"],
    postProcess: (out) =>
      out
        .split("\n")
        .filter((line) => /^\S/.test(line))
        .map((line) => ({ name: line.trim().split(" ").pop() })),
  },
};

const file = (name: string): Fig.Arg => ({ name, template: "filepaths" });

const search = (name: string, description: string): Fig.Option => ({
  name,
  description,
  args: { name: "query" },
});

const imageOption = (
  name: string,
  description: string,
  args: Fig.Arg
): Fig.Option => ({ name, description, args, dependsOn: ["--image-file"] });

// ponytail: baked from internal/plugins/ai/gemini/voices.go at v1.4.590 (static in source); re-bake on sync
const geminiVoices: Fig.Suggestion[] = [
  ["Kore", "Firm and confident (default)"],
  ["Orus", "Firm and decisive"],
  ["Alnilam", "Firm and strong"],
  ["Puck", "Upbeat and energetic"],
  ["Laomedeia", "Upbeat and lively"],
  ["Zephyr", "Bright and cheerful"],
  ["Autonoe", "Bright and optimistic"],
  ["Charon", "Informative and clear"],
  ["Rasalgethi", "Informative and professional"],
  ["Aoede", "Breezy and natural"],
  ["Leda", "Youthful and energetic"],
  ["Vindemiatrix", "Gentle and kind"],
  ["Achernar", "Soft and gentle"],
  ["Enceladus", "Breathy and soft"],
  ["Sulafat", "Warm and welcoming"],
  ["Capella", "Warm and approachable"],
  ["Iapetus", "Clear and articulate"],
  ["Erinome", "Clear and precise"],
  ["Algieba", "Smooth and pleasant"],
  ["Vega", "Smooth and flowing"],
  ["Algenib", "Gravelly texture"],
  ["Callirrhoe", "Easy-going and relaxed"],
  ["Despina", "Calm and serene"],
  ["Gacrux", "Mature and experienced"],
  ["Pulcherrima", "Forward and expressive"],
  ["Lyra", "Melodic and expressive"],
  ["Fenrir", "Excitable and dynamic"],
  ["Sadachbia", "Lively and animated"],
  ["Achird", "Friendly and approachable"],
  ["Zubenelgenubi", "Casual and conversational"],
  ["Sadaltager", "Experimental voice with a calm and neutral tone"],
  ["Schedar", "Experimental voice with a warm and engaging tone"],
  ["Umbriel", "Experimental voice with a deep and resonant tone"],
].map(([name, description]) => ({ name, description }));

const completionSpec: Fig.Spec = {
  name: "fabric",
  description: "Open-source framework for augmenting humans using AI",
  args: {
    name: "message",
    description: "Message sent to the model (piped stdin is appended)",
    isVariadic: true,
    isOptional: true,
  },
  options: [
    {
      name: ["-p", "--pattern"],
      description: "Choose a pattern from the available patterns",
      args: listArg("pattern", "--listpatterns"),
    },
    {
      name: "--workflow",
      description:
        "Run a sequence of patterns defined in a YAML or JSON workflow file",
      args: file("workflow"),
    },
    {
      name: ["-v", "--variable"],
      description:
        "Values for pattern variables, e.g. -v=#role:expert -v=#points:30",
      isRepeatable: true,
      args: { name: "#name:value" },
    },
    {
      name: ["-C", "--context"],
      description: "Choose a context from the available contexts",
      args: listArg("context", "--listcontexts"),
    },
    {
      name: "--session",
      description: "Choose a session from the available sessions",
      args: listArg("session", "--listsessions"),
    },
    {
      name: ["-a", "--attachment"],
      description:
        "Attachment path or URL (e.g. for OpenAI image recognition messages)",
      isRepeatable: true,
      args: file("path or URL"),
    },
    {
      name: ["-S", "--setup"],
      description: "Run setup for all reconfigurable parts of fabric",
    },
    {
      name: ["-t", "--temperature"],
      description: "Set temperature",
      args: { name: "temperature", default: "0.7" },
    },
    {
      name: ["-T", "--topp"],
      description: "Set top P",
      args: { name: "top-p", default: "0.9" },
    },
    { name: ["-s", "--stream"], description: "Stream" },
    {
      name: ["-P", "--presencepenalty"],
      description: "Set presence penalty",
      args: { name: "penalty", default: "0.0" },
    },
    {
      name: ["-r", "--raw"],
      description:
        "Use the defaults of the model without sending chat options (temperature, top_p, etc.). Only affects OpenAI-compatible providers. Anthropic models always use smart parameter selection to comply with model-specific requirements",
    },
    {
      name: ["-F", "--frequencypenalty"],
      description: "Set frequency penalty",
      args: { name: "penalty", default: "0.0" },
    },
    { name: ["-l", "--listpatterns"], description: "List all patterns" },
    {
      name: "--readpattern",
      description: "Print the contents of the named pattern to the terminal",
      args: listArg("pattern", "--listpatterns"),
    },
    { name: ["-L", "--listmodels"], description: "List all available models" },
    { name: ["-x", "--listcontexts"], description: "List all contexts" },
    { name: ["-X", "--listsessions"], description: "List all sessions" },
    { name: ["-U", "--updatepatterns"], description: "Update patterns" },
    { name: ["-c", "--copy"], description: "Copy to clipboard" },
    {
      name: ["-m", "--model"],
      description: "Choose model",
      args: { name: "model" },
    },
    {
      name: ["-V", "--vendor"],
      description:
        'Specify vendor for the selected model (e.g., -V "LM Studio" -m openai/gpt-oss-20b)',
      args: listArg("vendor", "--listvendors"),
    },
    {
      name: "--modelContextLength",
      description: "Model context length (only affects ollama)",
      args: { name: "length" },
    },
    {
      name: "--maxTokens",
      description:
        "Maximum tokens the model may generate, including reasoning/thinking tokens (0 = vendor default)",
      args: { name: "tokens" },
    },
    {
      name: ["-o", "--output"],
      description: "Output to file",
      args: file("file"),
    },
    {
      name: "--output-session",
      description:
        "Output the entire session (also a temporary one) to the output file",
    },
    {
      name: "--extract",
      description:
        "Output only the first fenced code block from the response (full response if none is found)",
    },
    {
      name: "--extract-last",
      description:
        "Output only the last fenced code block from the response (full response if none is found)",
    },
    {
      name: ["-n", "--latest"],
      description: "Number of latest patterns to list",
      args: { name: "number", default: "0" },
    },
    {
      name: ["-d", "--changeDefaultModel"],
      description: "Change default model",
    },
    {
      name: ["-y", "--youtube"],
      description:
        "YouTube video or playlist URL to grab transcript and comments from, send to chat or print to the console",
      args: { name: "url" },
    },
    {
      name: "--playlist",
      description:
        "Prefer playlist over video if both ids are present in the URL",
    },
    {
      name: "--transcript",
      description:
        "Grab transcript from YouTube video and send to chat (it is used per default)",
    },
    {
      name: "--transcript-with-timestamps",
      description:
        "Grab transcript from YouTube video with timestamps and send to chat",
    },
    {
      name: "--visual",
      description: "Extract visual data from video using OCR and FFmpeg",
    },
    {
      name: "--visual-sensitivity",
      description: "Tolerance for FFmpeg scene detection (0.0 - 1.0)",
      args: { name: "sensitivity", default: "0.4" },
    },
    {
      name: "--visual-fps",
      description:
        "Extract a specific number of frames per second instead of using scene detection",
      args: { name: "fps" },
    },
    {
      name: "--comments",
      description: "Grab comments from YouTube video and send to chat",
    },
    { name: "--metadata", description: "Output video metadata" },
    {
      name: "--yt-dlp-args",
      description:
        "Additional arguments to pass to yt-dlp (e.g. '--cookies-from-browser brave')",
      args: { name: "args" },
    },
    {
      name: "--spotify",
      description:
        "Spotify podcast or episode URL to grab metadata from and send to chat",
      args: { name: "url" },
    },
    {
      name: ["-g", "--language"],
      description:
        "Specify the Language Code for the chat, e.g. -g=en -g=zh -g=pt-BR -g=pt-PT",
      args: { name: "code" },
    },
    {
      name: ["-u", "--scrape_url"],
      description: "Scrape website URL to markdown using Jina AI",
      args: { name: "url" },
    },
    {
      name: ["-q", "--scrape_question"],
      description: "Search question using Jina AI",
      args: { name: "question" },
    },
    search(
      "--serply_search",
      "Search Google using Serply and send the results to chat"
    ),
    search(
      "--parallel_search",
      "Search the web using Parallel (anonymous by default) and return source excerpts"
    ),
    search(
      "--firecrawl_search",
      "Search the web using Firecrawl and send the top pages to chat as Markdown"
    ),
    search(
      "--searchapi_search",
      "Search Google using SearchApi and send the results to chat"
    ),
    search(
      "--sofya_search",
      "Search the web using Sofya and send the top pages to chat as Markdown"
    ),
    search(
      "--keenable_search",
      "Search the web using Keenable (no API key required) and send the results to chat"
    ),
    {
      name: ["-e", "--seed"],
      description: "Seed to be used for LMM generation",
      args: { name: "seed" },
    },
    {
      name: ["-w", "--wipecontext"],
      description: "Wipe context",
      args: listArg("context", "--listcontexts"),
    },
    {
      name: ["-W", "--wipesession"],
      description: "Wipe session",
      args: listArg("session", "--listsessions"),
    },
    {
      name: "--printcontext",
      description: "Print context",
      args: listArg("context", "--listcontexts"),
    },
    {
      name: "--printsession",
      description: "Print session",
      args: listArg("session", "--listsessions"),
    },
    {
      name: "--print-prompt",
      description: "Print the rendered prompt without sending it to a model",
    },
    {
      name: "--readability",
      description: "Convert HTML input into a clean, readable view",
    },
    { name: "--input-has-vars", description: "Apply variables to user input" },
    {
      name: "--no-variable-replacement",
      description: "Disable pattern variable replacement",
    },
    {
      name: "--dry-run",
      description:
        "Show what would be sent to the model without actually sending it",
    },
    { name: "--serve", description: "Serve the Fabric Rest API" },
    {
      name: "--serveOllama",
      description: "Serve the Fabric Rest API with ollama endpoints",
    },
    {
      name: "--address",
      description: "The address to bind the REST API",
      args: { name: "address", default: "127.0.0.1:8080" },
    },
    {
      name: "--api-key",
      description: "API key used to secure server routes (env FABRIC_API_KEY)",
      args: { name: "key" },
    },
    {
      name: "--cors-origins",
      description:
        "Browser origins that can call the server (repeatable; * for all)",
      isRepeatable: true,
      args: { name: "origin" },
    },
    {
      name: "--config",
      description: "Path to YAML config file",
      args: file("config"),
    },
    { name: "--version", description: "Print current version" },
    {
      name: "--listextensions",
      description: "List all registered extensions",
    },
    {
      name: "--addextension",
      description: "Register a new extension from config file path",
      args: file("config"),
    },
    {
      name: "--rmextension",
      description: "Remove a registered extension by name",
      args: extensionArg,
    },
    {
      name: "--strategy",
      description: "Choose a strategy from the available strategies",
      args: listArg("strategy", "--liststrategies"),
    },
    { name: "--liststrategies", description: "List all strategies" },
    { name: "--listvendors", description: "List all vendors" },
    {
      name: "--shell-complete-list",
      description:
        "Output raw list without headers/formatting (for shell completion)",
    },
    {
      name: "--search",
      description:
        "Enable web search tool for supported models (Anthropic, OpenAI, Gemini, Grok)",
    },
    {
      name: "--search-location",
      description:
        "Set location for web search results (e.g., 'America/Los_Angeles')",
      args: { name: "location" },
    },
    {
      name: "--image-file",
      description:
        "Save generated image to specified file path (png, jpeg, jpg or webp)",
      args: file("file"),
    },
    imageOption("--image-size", "Image dimensions", {
      name: "size",
      default: "auto",
      suggestions: ["1024x1024", "1536x1024", "1024x1536", "auto"],
    }),
    imageOption("--image-quality", "Image quality", {
      name: "quality",
      default: "auto",
      suggestions: ["low", "medium", "high", "auto"],
    }),
    imageOption(
      "--image-compression",
      "Compression level 0-100 for JPEG/WebP formats",
      { name: "level" }
    ),
    imageOption(
      "--image-background",
      "Background type (transparent only for PNG/WebP)",
      {
        name: "background",
        default: "opaque",
        suggestions: ["opaque", "transparent"],
      }
    ),
    {
      name: "--suppress-think",
      description: "Suppress text enclosed in thinking tags",
    },
    {
      name: "--think-start-tag",
      description: "Start tag for thinking sections",
      args: { name: "tag", default: "<think>" },
    },
    {
      name: "--think-end-tag",
      description: "End tag for thinking sections",
      args: { name: "tag", default: "</think>" },
    },
    {
      name: "--disable-responses-api",
      description: "Disable OpenAI Responses API",
    },
    {
      name: "--transcribe-file",
      description: "Audio or video file to transcribe",
      args: file("file"),
    },
    {
      name: "--transcribe-model",
      description: "Model to use for transcription (separate from chat model)",
      args: listArg("model", "--list-transcription-models"),
    },
    {
      name: "--split-media-file",
      description: "Split audio/video files larger than 25MB using ffmpeg",
    },
    {
      name: "--voice",
      description: "TTS voice name for supported models",
      args: { name: "voice", default: "Kore", suggestions: geminiVoices },
    },
    {
      name: "--list-gemini-voices",
      description: "List all available Gemini TTS voices",
    },
    {
      name: "--list-transcription-models",
      description: "List all available transcription models",
    },
    {
      name: "--notification",
      description: "Send desktop notification when command completes",
    },
    {
      name: "--notification-command",
      description:
        "Custom command to run for notifications (overrides built-in notifications)",
      args: { name: "command" },
    },
    {
      name: "--thinking",
      description:
        "Set reasoning/thinking level (or numeric tokens for Anthropic or Google Gemini)",
      args: {
        name: "level",
        suggestions: ["off", "low", "medium", "high"],
      },
    },
    {
      name: "--show-metadata",
      description: "Print metadata (input/output tokens) to stderr",
    },
    {
      name: "--debug",
      description: "Set debug level",
      args: {
        name: "level",
        default: "0",
        suggestions: [
          { name: "0", description: "Off" },
          { name: "1", description: "Basic" },
          { name: "2", description: "Detailed" },
          { name: "3", description: "Trace" },
          { name: "4", description: "Wire" },
        ],
      },
    },
    { name: ["-h", "--help"], description: "Show this help message" },
  ],
};

export default completionSpec;
