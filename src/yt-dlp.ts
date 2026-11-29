// yt-dlp v2026.11.23 (GitHub release "Latest" and PyPI, 2026-11-29). Source: `yt-dlp --help`
// of v2026.11.23 (via uvx), yt_dlp/options.py at tag 2026.11.23 for the hidden options and
// undocumented aliases, and the README "Deprecated options" section for their replacements

const youtubeIcon =
  "https://www.youtube.com/s/desktop/810941b4/img/favicon_32.png";

const ytDlpGenerators: Record<string, Fig.Generator> = {
  listVideos: {
    script: (context) => [
      "yt-dlp",
      "--flat-playlist",
      "-J",
      ...context.filter((token) => token.includes("youtube.")),
    ],
    postProcess: function (out) {
      try {
        return JSON.parse(out)["entries"].map((video, index) => ({
          name: `${index + 1} - ${video.title}`,
          description: video.uploader,
          insertValue: `${index + 1}`,
          icon: youtubeIcon,
        }));
      } catch (e) {
        console.error(e);
        return [];
      }
    },
  },

  listClipboard: {
    script: ["pbpaste"],
    postProcess: (out) =>
      /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/.test(out.trim())
        ? [{ name: out.trim(), description: "Clipboard", icon: youtubeIcon }]
        : [],
  },

  // `--ap-list-mso` prints a title line, a header line, then "MSO   name" rows
  listMso: {
    script: ["yt-dlp", "--ap-list-mso"],
    postProcess: (out) =>
      out
        .split("\n")
        .slice(2)
        .filter((line) => line.trim())
        .map((line) => {
          const [name, ...description] = line.trim().split(/\s+/);
          return { name, description: description.join(" ") };
        }),
  },
};

// Aliases options.py still accepts but --help no longer shows (README "Old aliases")
const oldAlias = (
  name: string,
  current: string,
  args?: Fig.Arg
): Fig.Option => ({
  name,
  description: `Old alias of ${current}`,
  hidden: true,
  deprecated: { description: `Use ${current}` },
  args,
});

const defaultSearchPrefixes: Fig.Suggestion[] = [
  { name: "auto", description: "Let yt-dlp guess" },
  {
    name: "auto_warning",
    description: "Guess, and emit a warning when guessing",
  },
  { name: "error", description: "Throw an error" },
  {
    name: "fixup_error",
    description:
      "Repair broken URLs, but emit an error if this is not possible instead of searching (default)",
  },
  { name: "ytsearch:", description: "Search YouTube" },
];

const colorPolicies: Fig.Suggestion[] = [
  { name: "always", description: "Always emit color codes" },
  { name: "auto", description: "Emit color codes when supported (default)" },
  { name: "never", description: "Never emit color codes" },
  { name: "no_color", description: "Use non color terminal sequences" },
  { name: "auto-tty", description: "Decide based on terminal support only" },
  {
    name: "no_color-tty",
    description: "Use non color sequences, based on terminal support only",
  },
  ...["stdout:", "stderr:"].map((name) => ({
    name,
    description: "Apply the policy to this stream only",
  })),
];

// options.py `--compat-options` allowed_values and aliases
const compatOptions = [
  "all",
  "youtube-dl",
  "youtube-dlc",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
  "abort-on-error",
  "allow-unsafe-exec-expansion",
  "allow-unsafe-ext",
  "embed-metadata",
  "embed-thumbnail-atomicparsley",
  "filename",
  "filename-sanitization",
  "format-sort",
  "format-spec",
  "list-formats",
  "manifest-filesize-approx",
  "mtime-by-default",
  "multistreams",
  "no-attach-info-json",
  "no-certifi",
  "no-clean-infojson",
  "no-direct-merge",
  "no-external-downloader-progress",
  "no-keep-subs",
  "no-live-chat",
  "no-playlist-metafiles",
  "no-youtube-channel-redirect",
  "no-youtube-prefer-utc-upload-date",
  "no-youtube-unavailable-videos",
  "playlist-index",
  "playlist-match-filter",
  "prefer-legacy-http-handler",
  "prefer-vp9-sort",
  "seperate-video-versions",
];

const presetAliases: Fig.Suggestion[] = [
  {
    name: "mp3",
    description: "-f 'ba[acodec^=mp3]/ba/b' -x --audio-format mp3",
  },
  {
    name: "aac",
    description:
      "-f 'ba[acodec^=aac]/ba[acodec^=mp4a.40.]/ba/b' -x --audio-format aac",
  },
  {
    name: "mp4",
    description:
      "--merge-output-format mp4 --remux-video mp4 -S vcodec:h264,lang,quality,res,fps,hdr:12,acodec:aac",
  },
  { name: "mkv", description: "--merge-output-format mkv --remux-video mkv" },
  {
    name: "sleep",
    description:
      "--sleep-subtitles 5 --sleep-requests 0.75 --sleep-interval 10 --max-sleep-interval 20",
  },
];

const dateSuggestions = ["today", "yesterday", "now"];

const downloaders = [
  "native",
  "aria2c",
  "axel",
  "curl",
  "ffmpeg",
  "httpie",
  "wget",
];

const browsers = [
  "brave",
  "chrome",
  "chromium",
  "edge",
  "firefox",
  "opera",
  "safari",
  "vivaldi",
  "whale",
];

const mergeFormats = ["avi", "flv", "mkv", "mov", "mp4", "webm"];

const audioFormats = [
  "best",
  "aac",
  "alac",
  "flac",
  "m4a",
  "mp3",
  "opus",
  "vorbis",
  "wav",
];

const remuxFormats = [
  ...mergeFormats,
  "gif",
  "aac",
  "aiff",
  "alac",
  "flac",
  "m4a",
  "mka",
  "mp3",
  "ogg",
  "opus",
  "vorbis",
  "wav",
];

const fixupPolicies: Fig.Suggestion[] = [
  { name: "never", description: "Do nothing" },
  { name: "ignore", description: "Do nothing (same as never)" },
  { name: "warn", description: "Only emit a warning" },
  {
    name: "detect_or_warn",
    description: "Fix file if we can, warn otherwise (default)",
  },
  { name: "force", description: "Try fixing even if the file already exists" },
];

const sponsorBlockCategories: Fig.Suggestion[] = [
  { name: "sponsor", description: "Sponsor" },
  { name: "intro", description: "Intermission/Intro Animation" },
  { name: "outro", description: "Endcards/Credits" },
  { name: "selfpromo", description: "Unpaid/Self Promotion" },
  { name: "preview", description: "Preview/Recap" },
  { name: "filler", description: "Filler Tangent" },
  { name: "interaction", description: "Interaction Reminder" },
  { name: "music_offtopic", description: "Non-Music Section" },
  { name: "hook", description: "Hook/Greetings" },
];

const subtitleLanguages = [
  "all",
  "live_chat",
  "af",
  "sq",
  "am",
  "ar",
  "hy",
  "az",
  "bn",
  "eu",
  "be",
  "bs",
  "bg",
  "my",
  "ca",
  "ceb",
  "zh-Hans",
  "zh-Hant",
  "co",
  "hr",
  "cs",
  "da",
  "nl",
  "en",
  "eo",
  "et",
  "fil",
  "fi",
  "fr",
  "gl",
  "ka",
  "de",
  "el",
  "gu",
  "ht",
  "ha",
  "haw",
  "iw",
  "hi",
  "hmn",
  "hu",
  "is",
  "ig",
  "id",
  "ga",
  "it",
  "ja",
  "jv",
  "kn",
  "kk",
  "km",
  "rw",
  "ko",
  "ku",
  "ky",
  "lo",
  "la",
  "lv",
  "lt",
  "lb",
  "mk",
  "mg",
  "ms",
  "ml",
  "mt",
  "mi",
  "mr",
  "mn",
  "ne",
  "no",
  "ny",
  "or",
  "ps",
  "fa",
  "pl",
  "pt",
  "pa",
  "ro",
  "ru",
  "sm",
  "gd",
  "sr",
  "sn",
  "sd",
  "si",
  "sk",
  "sl",
  "so",
  "st",
  "es",
  "su",
  "sw",
  "sv",
  "tg",
  "ta",
  "tt",
  "te",
  "th",
  "tr",
  "tk",
  "uk",
  "ur",
  "ug",
  "uz",
  "vi",
  "cy",
  "fy",
  "xh",
  "yi",
  "yo",
  "zu",
];

const deprecatedOptions: Fig.Option[] = [
  {
    name: "--xattr-set-filesize",
    description: "Set file xattribute ytdl.filesize with expected file size",
    hidden: true,
    deprecated: { description: "No longer supported" },
  },
  {
    name: "--dump-user-agent",
    description: "Display the current browser identification",
    hidden: true,
    deprecated: { description: "No longer supported" },
  },
  {
    name: "--youtube-include-dash-manifest",
    description: "Download the DASH manifests of YouTube videos",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--no-youtube-skip-dash-manifest",
    description: "Download the DASH manifests of YouTube videos",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--youtube-skip-dash-manifest",
    description: "Skip the DASH manifests of YouTube videos",
    hidden: true,
    deprecated: { description: 'Use --extractor-args "youtube:skip=dash"' },
  },
  {
    name: "--no-youtube-include-dash-manifest",
    description: "Skip the DASH manifests of YouTube videos",
    hidden: true,
    deprecated: { description: 'Use --extractor-args "youtube:skip=dash"' },
  },
  {
    name: "--youtube-include-hls-manifest",
    description: "Download the HLS manifests of YouTube videos",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--no-youtube-skip-hls-manifest",
    description: "Download the HLS manifests of YouTube videos",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--youtube-skip-hls-manifest",
    description: "Skip the HLS manifests of YouTube videos",
    hidden: true,
    deprecated: { description: 'Use --extractor-args "youtube:skip=hls"' },
  },
  {
    name: "--no-youtube-include-hls-manifest",
    description: "Skip the HLS manifests of YouTube videos",
    hidden: true,
    deprecated: { description: 'Use --extractor-args "youtube:skip=hls"' },
  },
  {
    name: "--youtube-print-sig-code",
    description: "Print the YouTube signature deciphering code",
    hidden: true,
    deprecated: { description: "Removed testing functionality" },
  },
  {
    name: "--sponskrub",
    description: "Use SponSkrub to mark sponsored sections",
    hidden: true,
    deprecated: { description: "Use --sponsorblock-mark all" },
  },
  {
    name: "--no-sponskrub",
    description: "Do not use SponSkrub",
    hidden: true,
    deprecated: { description: "Use --no-sponsorblock" },
  },
  {
    name: "--sponskrub-cut",
    description: "Cut out sponsored sections with SponSkrub",
    hidden: true,
    deprecated: { description: "Use --sponsorblock-remove all" },
  },
  {
    name: "--no-sponskrub-cut",
    description: "Do not cut out sponsored sections",
    hidden: true,
    deprecated: { description: "Use --sponsorblock-remove -all" },
  },
  {
    name: "--sponskrub-force",
    description: "Run SponSkrub even if the video was already downloaded",
    hidden: true,
    deprecated: { description: "SponSkrub support was removed" },
  },
  {
    name: "--no-sponskrub-force",
    description: "Do not run SponSkrub on already downloaded videos",
    hidden: true,
    deprecated: { description: "SponSkrub support was removed" },
  },
  {
    name: "--prefer-avconv",
    description: "Prefer avconv over ffmpeg for running the postprocessors",
    hidden: true,
    deprecated: { description: "Avconv is not officially supported by yt-dlp" },
  },
  {
    name: "--no-prefer-ffmpeg",
    description: "Prefer avconv over ffmpeg for running the postprocessors",
    hidden: true,
    deprecated: { description: "Avconv is not officially supported by yt-dlp" },
  },
  {
    name: "--prefer-ffmpeg",
    description: "Prefer ffmpeg over avconv for running the postprocessors",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--no-prefer-avconv",
    description: "Prefer ffmpeg over avconv for running the postprocessors",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "-C",
    description: "Contact the yt-dlp server for debugging",
    hidden: true,
    deprecated: { description: "Not implemented" },
  },
  {
    name: "--call-home",
    description: "Contact the yt-dlp server for debugging",
    hidden: true,
    deprecated: { description: "Not implemented" },
  },
  {
    name: "--no-call-home",
    description: "Do not contact the yt-dlp server for debugging",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--include-ads",
    description: "Download advertisements as well",
    hidden: true,
    deprecated: { description: "No longer supported" },
  },
  {
    name: "--no-include-ads",
    description: "Do not download advertisements",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--write-annotations",
    description: "Write video annotations to a .annotations.xml file",
    hidden: true,
    deprecated: { description: "No supported site has annotations now" },
  },
  {
    name: "--no-write-annotations",
    description: "Do not write video annotations",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--sponskrub-location",
    description: "Location of the SponSkrub binary",
    hidden: true,
    deprecated: { description: "SponSkrub support was removed" },
    args: { name: "PATH" },
  },
  {
    name: "--sponskrub-args",
    description: "Arguments to pass to SponSkrub",
    hidden: true,
    deprecated: { description: "SponSkrub support was removed" },
    args: { name: "ARGS" },
  },
  {
    name: "--cn-verification-proxy",
    description:
      "Use this proxy to verify the IP address for some geo-restricted sites",
    hidden: true,
    deprecated: { description: "Use --geo-verification-proxy" },
    args: { name: "URL" },
  },
];

const generalOptions: Fig.Option[] = [
  { name: ["-h", "--help"], description: "Print this help text and exit" },
  { name: "--version", description: "Print program version and exit" },
  {
    name: ["-U", "--update"],
    description: "Update this program to the latest stable version",
  },
  { name: "--no-update", description: "Do not check for updates (default)" },
  {
    name: "--update-to",
    description:
      'Upgrade/downgrade to a specific version. CHANNEL can be a repository as well. CHANNEL and TAG default to "stable" and "latest" respectively if omitted; See "UPDATE" for details. Supported channels: stable, nightly, master',
    args: {
      name: "[CHANNEL]@[TAG]",
      suggestions: ["stable", "nightly", "master"],
    },
  },
  {
    name: ["-i", "--ignore-errors"],
    description:
      "Ignore download and postprocessing errors. The download will be considered successful even if the postprocessing fails",
  },
  {
    name: "--no-abort-on-error",
    description:
      "Continue with next video on download errors; e.g. to skip unavailable videos in a playlist (default)",
  },
  {
    name: ["--abort-on-error", "--no-ignore-errors"],
    description: "Abort downloading of further videos if an error occurs",
  },
  {
    name: "--list-extractors",
    description: "List all supported extractors and exit",
  },
  {
    name: "--extractor-descriptions",
    description: "Output descriptions of all supported extractors and exit",
  },
  {
    name: ["--use-extractors", "--ies"],
    description:
      'Extractor names to use separated by commas. You can also use regexes, "all", "default" and "end" (end URL matching); e.g. --ies "holodex.*,end,youtube". Prefix the name with a "-" to exclude it, e.g. --ies default,-generic. Use --list-extractors for a list of extractor names',
    isRepeatable: true,
    args: { name: "NAMES", suggestions: ["all", "default", "end", "generic"] },
  },
  {
    name: "--force-generic-extractor",
    description: "Force extraction to use the generic extractor",
    hidden: true,
    deprecated: { description: "Use --ies generic,default" },
  },
  {
    name: "--default-search",
    description:
      'Use this prefix for unqualified URLs. E.g. "gvsearch2:python" downloads two videos from google videos for the search term "python". Use the value "auto" to let yt-dlp guess ("auto_warning" to emit a warning when guessing). "error" just throws an error. The default value "fixup_error" repairs broken URLs, but emits an error if this is not possible instead of searching',
    args: { name: "PREFIX", suggestions: defaultSearchPrefixes },
  },
  {
    name: ["--ignore-config", "--no-config"],
    description:
      "Don't load any more configuration files except those given to --config-locations. For backward compatibility, if this option is found inside the system configuration file, the user configuration is not loaded",
  },
  {
    name: "--no-config-locations",
    description:
      "Do not load any custom configuration files (default). When given inside a configuration file, ignore all previous --config-locations defined in the current file",
  },
  {
    name: "--config-locations",
    description:
      'Location of the main configuration file; either the path to the config or its containing directory ("-" for stdin). Can be used multiple times and inside other configuration files',
    isRepeatable: true,
    args: {
      name: "PATH",
      suggestions: ["-"],
      template: ["filepaths", "folders"],
    },
  },
  {
    name: "--plugin-dirs",
    description:
      'Path to an additional directory to search for plugins. This option can be used multiple times to add multiple directories. Use "default" to search the default plugin directories (default)',
    isRepeatable: true,
    args: { name: "DIR", suggestions: ["default"], template: "folders" },
  },
  {
    name: "--no-plugin-dirs",
    description:
      "Clear plugin directories to search, including defaults and those provided by previous --plugin-dirs",
  },
  {
    name: "--js-runtimes",
    description:
      'Additional JavaScript runtime to enable, with an optional location for the runtime (either the path to the binary or its containing directory). This option can be used multiple times to enable multiple runtimes. Supported runtimes are (in order of priority, from highest to lowest): deno, node, quickjs, bun. Only "deno" is enabled by default. The highest priority runtime that is both enabled and available will be used. In order to use a lower priority runtime when "deno" is available, --no-js-runtimes needs to be passed before enabling other runtimes',
    isRepeatable: true,
    args: {
      name: "RUNTIME[:PATH]",
      suggestions: ["deno", "node", "quickjs", "bun"],
    },
  },
  {
    name: "--no-js-runtimes",
    description:
      "Clear JavaScript runtimes to enable, including defaults and those provided by previous --js-runtimes",
  },
  {
    name: "--remote-components",
    description:
      "Remote components to allow yt-dlp to fetch when required. This option is currently not needed if you are using an official executable or have the requisite version of the yt-dlp-ejs package installed. You can use this option multiple times to allow multiple components. Supported values: ejs:npm (external JavaScript components from npm), ejs:github (external JavaScript components from yt-dlp-ejs GitHub). By default, no remote components are allowed",
    isRepeatable: true,
    args: { name: "COMPONENT", suggestions: ["ejs:npm", "ejs:github"] },
  },
  {
    name: "--no-remote-components",
    description:
      "Disallow fetching of all remote components, including any previously allowed by --remote-components or defaults",
  },
  {
    name: "--flat-playlist",
    description:
      "Do not extract a playlist's URL result entries; some entry metadata may be missing and downloading may be bypassed",
  },
  {
    name: "--no-flat-playlist",
    description: "Fully extract the videos of a playlist (default)",
  },
  {
    name: "--live-from-start",
    description:
      "Download livestreams from the start. Currently experimental and only supported for YouTube, Twitch, TVer, and mellow-fan",
  },
  {
    name: "--no-live-from-start",
    description: "Download livestreams from the current time (default)",
  },
  {
    name: "--wait-for-video",
    description:
      "Wait for scheduled streams to become available. Pass the minimum number of seconds (or range) to wait between retries",
    args: { name: "MIN[-MAX]" },
  },
  {
    name: "--no-wait-for-video",
    description: "Do not wait for scheduled streams (default)",
  },
  {
    name: "--mark-watched",
    description: "Mark videos watched (even with --simulate)",
  },
  {
    name: "--no-mark-watched",
    description: "Do not mark videos watched (default)",
  },
  {
    name: ["--no-colors", "--no-colours"],
    description: "Do not emit color codes in output",
    hidden: true,
    deprecated: { description: "Use --color no_color" },
  },
  {
    name: "--color",
    description:
      'Whether to emit color codes in output, optionally prefixed by the STREAM (stdout or stderr) to apply the setting to. Can be one of "always", "auto" (default), "never", or "no_color" (use non color terminal sequences). Use "auto-tty" or "no_color-tty" to decide based on terminal support only. Can be used multiple times',
    isRepeatable: true,
    args: { name: "[STREAM:]POLICY", suggestions: colorPolicies },
  },
  {
    name: "--compat-options",
    description:
      'Options that can help keep compatibility with youtube-dl or youtube-dlc configurations by reverting some of the changes made in yt-dlp. See "Differences in default behavior" for details',
    isRepeatable: true,
    args: {
      name: "OPTS",
      suggestions: compatOptions,
      generators: { getQueryTerm: "," },
    },
  },
  {
    name: "--alias",
    description:
      'Create aliases for an option string. Unless an alias starts with a dash "-", it is prefixed with "--". Arguments are parsed according to the Python string formatting mini-language. E.g. --alias get-audio,-X "-S aext:{0},abr -x --audio-format {0}" creates options "--get-audio" and "-X" that takes an argument (ARG0) and expands to "-S aext:ARG0,abr -x --audio-format ARG0". All defined aliases are listed in the --help output. Alias options can trigger more aliases; so be careful to avoid defining recursive options. As a safety measure, each alias may be triggered a maximum of 100 times. This option can be used multiple times',
    isRepeatable: true,
    args: [{ name: "ALIASES" }, { name: "OPTIONS" }],
  },
  {
    name: ["-t", "--preset-alias"],
    description:
      'Applies a predefined set of options. e.g. --preset-alias mp3. The following presets are available: mp3, aac, mp4, mkv, sleep. See the "Preset Aliases" section at the end for more info. This option can be used multiple times',
    isRepeatable: true,
    args: { name: "PRESET", suggestions: presetAliases },
  },
];

const networkOptions: Fig.Option[] = [
  {
    name: "--proxy",
    description:
      'Use the specified HTTP/HTTPS/SOCKS proxy. To enable SOCKS proxy, specify a proper scheme, e.g. socks5://user:pass@127.0.0.1:1080/. Pass in an empty string (--proxy "") for direct connection',
    args: { name: "URL" },
  },
  {
    name: "--socket-timeout",
    description: "Time to wait before giving up, in seconds",
    args: { name: "SECONDS" },
  },
  {
    name: "--source-address",
    description: "Client-side IP address to bind to",
    args: { name: "IP" },
  },
  {
    name: "--impersonate",
    description:
      'Client to impersonate for requests. E.g. chrome, chrome-110, chrome:windows-10. Pass --impersonate="" to impersonate any client. Note that forcing impersonation for all requests may have a detrimental impact on download speed and stability',
    args: {
      name: "CLIENT[:OS]",
      suggestions: ["chrome", "edge", "firefox", "safari", "tor"],
    },
  },
  {
    name: "--list-impersonate-targets",
    description: "List available clients to impersonate",
  },
  {
    name: ["-4", "--force-ipv4"],
    description: "Make all connections via IPv4",
  },
  {
    name: ["-6", "--force-ipv6"],
    description: "Make all connections via IPv6",
  },
  {
    name: "--enable-file-urls",
    description:
      "Enable file:// URLs. This is disabled by default for security reasons",
  },
];

const geoRestrictionOptions: Fig.Option[] = [
  {
    name: "--geo-verification-proxy",
    description:
      "Use this proxy to verify the IP address for some geo-restricted sites. The default proxy specified by --proxy (or none, if the option is not present) is used for the actual downloading",
    args: { name: "URL" },
  },
  {
    name: "--xff",
    description:
      'How to fake X-Forwarded-For HTTP header to try bypassing geographic restriction. One of "default" (only when known to be useful), "never", an IP block in CIDR notation, or a two-letter ISO 3166-2 country code',
    args: { name: "VALUE", suggestions: ["default", "never"] },
  },
  {
    name: "--geo-bypass",
    description:
      "Bypass geographic restriction via faking X-Forwarded-For HTTP header",
    hidden: true,
    deprecated: { description: 'Use --xff "default"' },
  },
  {
    name: "--no-geo-bypass",
    description:
      "Do not bypass geographic restriction via faking X-Forwarded-For HTTP header",
    hidden: true,
    deprecated: { description: 'Use --xff "never"' },
  },
  {
    name: "--geo-bypass-country",
    description:
      "Force bypass geographic restriction with explicitly provided two-letter ISO 3166-2 country code",
    hidden: true,
    deprecated: { description: "Use --xff CODE" },
    args: { name: "CODE" },
  },
  {
    name: "--geo-bypass-ip-block",
    description:
      "Force bypass geographic restriction with explicitly provided IP block in CIDR notation",
    hidden: true,
    deprecated: { description: "Use --xff IP_BLOCK" },
    args: { name: "IP_BLOCK" },
  },
];

const videoSelectionOptions: Fig.Option[] = [
  {
    name: "--playlist-start",
    description: "Playlist video to start at (default is 1)",
    hidden: true,
    deprecated: { description: "Use -I NUMBER:" },
    args: {
      name: "NUMBER",
      default: "1",
      generators: ytDlpGenerators.listVideos,
    },
  },
  {
    name: "--playlist-end",
    description: "Playlist video to end at (default is last)",
    hidden: true,
    deprecated: { description: "Use -I :NUMBER" },
    args: { name: "NUMBER", generators: ytDlpGenerators.listVideos },
  },
  {
    name: ["-I", "--playlist-items"],
    description:
      'Comma-separated playlist_index of the items to download. You can specify a range using "[START]:[STOP][:STEP]". For backward compatibility, START-STOP is also supported. Use negative indices to count from the right and negative STEP to download in reverse order. E.g. "-I 1:3,7,-5::2" used on a playlist of size 15 will download the items at index 1,2,3,7,11,13,15',
    args: { name: "ITEM_SPEC", generators: ytDlpGenerators.listVideos },
  },
  {
    name: "--match-title",
    description:
      "Download only matching titles (case-insensitive regex or alphanumeric sub-string)",
    hidden: true,
    deprecated: { description: 'Use --match-filters "title ~= (?i)REGEX"' },
    args: { name: "REGEX" },
  },
  {
    name: "--reject-title",
    description:
      "Skip download for matching titles (case-insensitive regex or alphanumeric sub-string)",
    hidden: true,
    deprecated: { description: 'Use --match-filters "title !~= (?i)REGEX"' },
    args: { name: "REGEX" },
  },
  {
    name: "--min-filesize",
    description:
      "Abort download if filesize is smaller than SIZE, e.g. 50k or 44.6M",
    args: { name: "SIZE" },
  },
  {
    name: "--max-filesize",
    description:
      "Abort download if filesize is larger than SIZE, e.g. 50k or 44.6M",
    args: { name: "SIZE" },
  },
  {
    name: "--date",
    description:
      'Download only videos uploaded on this date. The date can be "YYYYMMDD" or in the format [now|today|yesterday][-N[day|week|month|year]]. E.g. "--date today-2weeks" downloads only videos uploaded on the same day two weeks ago',
    args: { name: "DATE", suggestions: dateSuggestions },
  },
  {
    name: "--datebefore",
    description:
      "Download only videos uploaded on or before this date. The date formats accepted are the same as --date",
    args: { name: "DATE", suggestions: dateSuggestions },
  },
  {
    name: "--dateafter",
    description:
      "Download only videos uploaded on or after this date. The date formats accepted are the same as --date",
    args: { name: "DATE", suggestions: dateSuggestions },
  },
  {
    name: "--min-views",
    description: "Do not download any videos with less than COUNT views",
    hidden: true,
    deprecated: { description: 'Use --match-filters "view_count >=? COUNT"' },
    args: { name: "COUNT" },
  },
  {
    name: "--max-views",
    description: "Do not download any videos with more than COUNT views",
    hidden: true,
    deprecated: { description: 'Use --match-filters "view_count <=? COUNT"' },
    args: { name: "COUNT" },
  },
  {
    name: "--match-filters",
    description:
      'Generic video filter. Any "OUTPUT TEMPLATE" field can be compared with a number or a string using the operators defined in "Filtering Formats". You can also simply specify a field to match if the field is present, use "!field" to check if the field is not present, and "&" to check multiple conditions. Use a "\\" to escape "&" or quotes if needed. If used multiple times, the filter matches if at least one of the conditions is met. E.g. --match-filters !is_live --match-filters "like_count>?100 & description~=\'(?i)\\bcats \\& dogs\\b\'" matches only videos that are not live OR those that have a like count more than 100 (or the like field is not available) and also has a description that contains the phrase "cats & dogs" (caseless). Use "--match-filters -" to interactively ask whether to download each video',
    isRepeatable: true,
    args: { name: "FILTER" },
  },
  {
    name: "--no-match-filters",
    description: "Do not use any --match-filters (default)",
  },
  {
    name: "--break-match-filters",
    description:
      'Same as "--match-filters" but stops the download process when a video is rejected',
    isRepeatable: true,
    args: { name: "FILTER" },
  },
  {
    name: "--no-break-match-filters",
    description: "Do not use any --break-match-filters (default)",
  },
  {
    name: "--no-playlist",
    description:
      "Download only the video, if the URL refers to a video and a playlist",
  },
  {
    name: "--yes-playlist",
    description:
      "Download the playlist, if the URL refers to a video and a playlist",
  },
  {
    name: "--age-limit",
    description: "Download only videos suitable for the given age",
    args: { name: "YEARS" },
  },
  {
    name: "--download-archive",
    description:
      "Download only videos not listed in the archive file. Record the IDs of all downloaded videos in it",
    args: { name: "FILE", template: "filepaths" },
  },
  {
    name: "--no-download-archive",
    description: "Do not use archive file (default)",
  },
  {
    name: "--max-downloads",
    description: "Abort after downloading NUMBER files",
    args: { name: "NUMBER" },
  },
  {
    name: "--break-on-existing",
    description:
      "Stop the download process when encountering a file that is in the archive supplied with the --download-archive option",
  },
  {
    name: "--no-break-on-existing",
    description:
      "Do not stop the download process when encountering a file that is in the archive (default)",
  },
  {
    name: "--break-on-reject",
    description:
      "Stop the download process when encountering a file that has been filtered out",
    hidden: true,
    deprecated: { description: "Use --break-match-filters" },
  },
  {
    name: "--break-per-input",
    description:
      "Alters --max-downloads, --break-on-existing, --break-match-filters, and autonumber to reset per input URL",
  },
  {
    name: "--no-break-per-input",
    description:
      "--break-on-existing and similar options terminates the entire download queue",
  },
  {
    name: "--skip-playlist-after-errors",
    description:
      "Number of allowed failures until the rest of the playlist is skipped",
    args: { name: "N" },
  },
];

const downloadOptions: Fig.Option[] = [
  {
    name: ["-N", "--concurrent-fragments"],
    description:
      "Number of fragments of a dash/hlsnative video that should be downloaded concurrently (default is 1)",
    args: { name: "N", default: "1" },
  },
  {
    name: ["-r", "--limit-rate"],
    description: "Maximum download rate in bytes per second, e.g. 50K or 4.2M",
    args: { name: "RATE" },
  },
  oldAlias("--rate-limit", "--limit-rate", { name: "RATE" }),
  {
    name: "--throttled-rate",
    description:
      "Minimum download rate in bytes per second below which throttling is assumed and the video data is re-extracted, e.g. 100K",
    args: { name: "RATE" },
  },
  {
    name: ["-R", "--retries"],
    description: 'Number of retries (default is 10), or "infinite"',
    args: { name: "RETRIES", default: "10", suggestions: ["infinite"] },
  },
  {
    name: "--file-access-retries",
    description:
      'Number of times to retry on file access error (default is 3), or "infinite"',
    args: { name: "RETRIES", default: "3", suggestions: ["infinite"] },
  },
  {
    name: "--fragment-retries",
    description:
      'Number of retries for a fragment (default is 10), or "infinite" (DASH, hlsnative and ISM)',
    args: { name: "RETRIES", default: "10", suggestions: ["infinite"] },
  },
  {
    name: "--retry-sleep",
    description:
      "Time to sleep between retries in seconds (optionally) prefixed by the type of retry (http (default), fragment, file_access, extractor) to apply the sleep to. EXPR can be a number, linear=START[:END[:STEP=1]] or exp=START[:END[:BASE=2]]. This option can be used multiple times to set the sleep for the different retry types, e.g. --retry-sleep linear=1::2 --retry-sleep fragment:exp=1:20",
    isRepeatable: true,
    args: { name: "[TYPE:]EXPR" },
  },
  {
    name: [
      "--skip-unavailable-fragments",
      "--no-abort-on-unavailable-fragments",
    ],
    description:
      "Skip unavailable fragments for DASH, hlsnative and ISM downloads (default)",
  },
  {
    name: [
      "--abort-on-unavailable-fragments",
      "--no-skip-unavailable-fragments",
    ],
    description: "Abort download if a fragment is unavailable",
  },
  {
    name: "--keep-fragments",
    description:
      "Keep downloaded fragments on disk after downloading is finished",
  },
  {
    name: "--no-keep-fragments",
    description:
      "Delete downloaded fragments after downloading is finished (default)",
  },
  {
    name: "--buffer-size",
    description: "Size of download buffer, e.g. 1024 or 16K (default is 1024)",
    args: { name: "SIZE", default: "1024" },
  },
  {
    name: "--resize-buffer",
    description:
      "The buffer size is automatically resized from an initial value of --buffer-size (default)",
  },
  {
    name: "--no-resize-buffer",
    description: "Do not automatically adjust the buffer size",
  },
  {
    name: "--http-chunk-size",
    description:
      "Size of a chunk for chunk-based HTTP downloading, e.g. 10485760 or 10M (default is disabled). May be useful for bypassing bandwidth throttling imposed by a webserver (experimental)",
    args: { name: "SIZE" },
  },
  {
    name: "--test",
    description: "Download only part of the video for testing extractors",
    hidden: true,
  },
  {
    name: "--playlist-reverse",
    description: "Download playlist videos in reverse order",
    hidden: true,
    deprecated: { description: "Use -I ::-1" },
  },
  {
    name: "--no-playlist-reverse",
    description: "Download playlist videos in default order",
    hidden: true,
    deprecated: { description: "This is the default behavior" },
  },
  {
    name: "--playlist-random",
    description: "Download playlist videos in random order",
  },
  {
    name: "--lazy-playlist",
    description:
      "Process entries in the playlist as they are received. This disables n_entries, --playlist-random and --playlist-reverse",
  },
  {
    name: "--no-lazy-playlist",
    description:
      "Process videos in the playlist only after the entire playlist is parsed (default)",
  },
  {
    name: "--hls-prefer-native",
    description: "Use the native HLS downloader instead of ffmpeg",
    hidden: true,
    deprecated: { description: 'Use --downloader "m3u8:native"' },
  },
  {
    name: "--hls-prefer-ffmpeg",
    description: "Use ffmpeg instead of the native HLS downloader",
    hidden: true,
    deprecated: { description: 'Use --downloader "m3u8:ffmpeg"' },
  },
  {
    name: "--hls-use-mpegts",
    description:
      "Use the mpegts container for HLS videos; allowing some players to play the video while downloading, and reducing the chance of file corruption if download is interrupted. This is enabled by default for live streams",
  },
  {
    name: "--no-hls-use-mpegts",
    description:
      "Do not use the mpegts container for HLS videos. This is default when not downloading live streams",
  },
  {
    name: "--download-sections",
    description:
      'Download only chapters that match the regular expression. A "*" prefix denotes time-range instead of chapter. Negative timestamps are calculated from the end. "*from-url" can be used to download between the "start_time" and "end_time" extracted from the URL. Needs ffmpeg. This option can be used multiple times to download multiple sections, e.g. --download-sections "*10:15-inf" --download-sections "intro"',
    isRepeatable: true,
    args: { name: "REGEX" },
  },
  {
    name: ["--downloader", "--external-downloader"],
    description:
      'Name or path of the external downloader to use (optionally) prefixed by the protocols (http, ftp, m3u8, dash, rtmp) to use it for. Currently supports native, aria2c, axel, curl, ffmpeg, httpie, wget. You can use this option multiple times to set different downloaders for different protocols. E.g. --downloader aria2c --downloader "dash,m3u8:native" will use aria2c for http/ftp downloads, and the native downloader for dash/m3u8 downloads',
    isRepeatable: true,
    args: { name: "[PROTO:]NAME", suggestions: downloaders },
  },
  {
    name: ["--downloader-args", "--external-downloader-args"],
    description:
      'Give these arguments to the external downloader. Specify the downloader name and the arguments separated by a colon ":". For ffmpeg, arguments can be passed to different positions using the same syntax as --postprocessor-args. You can use this option multiple times to give different arguments to different downloaders',
    isRepeatable: true,
    args: {
      name: "NAME:ARGS",
      suggestions: downloaders.map((name) => `${name}:`),
    },
  },
];

const filesystemOptions: Fig.Option[] = [
  {
    name: ["-a", "--batch-file"],
    description:
      'File containing URLs to download ("-" for stdin), one URL per line. Lines starting with "#", ";" or "]" are considered as comments and ignored',
    args: { name: "FILE", suggestions: ["-"], template: "filepaths" },
  },
  {
    name: "--no-batch-file",
    description: "Do not read URLs from batch file (default)",
  },
  {
    name: "--id",
    description: "Use only video ID in file name",
    hidden: true,
    deprecated: { description: 'Use -o "%(id)s.%(ext)s"' },
  },
  {
    name: ["-P", "--paths"],
    description:
      'The paths where the files should be downloaded. Specify the type of file and the path separated by a colon ":". All the same TYPES as --output are supported. Additionally, you can also provide "home" (default) and "temp" paths. All intermediary files are first downloaded to the temp path and then the final files are moved over to the home path after download is finished. This option is ignored if --output is an absolute path',
    isRepeatable: true,
    args: { name: "[TYPES:]PATH", template: "folders" },
  },
  {
    name: ["-o", "--output"],
    description: 'Output filename template; see "OUTPUT TEMPLATE" for details',
    isRepeatable: true,
    args: { name: "[TYPES:]TEMPLATE" },
  },
  {
    name: "--output-na-placeholder",
    description:
      'Placeholder for unavailable fields in --output (default: "NA")',
    args: { name: "TEXT", default: "NA" },
  },
  {
    name: "--autonumber-size",
    description: "Specify the number of digits in %(autonumber)s",
    hidden: true,
    deprecated: { description: "Use string formatting, e.g. %(autonumber)03d" },
    args: { name: "NUMBER" },
  },
  {
    name: "--autonumber-start",
    description: "Specify the start value for %(autonumber)s",
    hidden: true,
    deprecated: {
      description: "Use internal field formatting like %(autonumber+NUMBER)s",
    },
    args: { name: "NUMBER" },
  },
  {
    name: "--restrict-filenames",
    description:
      'Restrict filenames to only ASCII characters, and avoid "&" and spaces in filenames',
  },
  {
    name: "--no-restrict-filenames",
    description:
      'Allow Unicode characters, "&" and spaces in filenames (default)',
  },
  {
    name: "--windows-filenames",
    description: "Force filenames to be Windows-compatible",
  },
  {
    name: "--no-windows-filenames",
    description: "Sanitize filenames only minimally",
  },
  {
    name: "--trim-filenames",
    description:
      "Limit the filename length (excluding extension) to the specified number of characters",
    args: { name: "LENGTH" },
  },
  oldAlias("--trim-file-names", "--trim-filenames", { name: "LENGTH" }),
  {
    name: ["-w", "--no-overwrites"],
    description: "Do not overwrite any files",
  },
  {
    name: "--force-overwrites",
    description:
      "Overwrite all video and metadata files. This option includes --no-continue",
  },
  oldAlias("--yes-overwrites", "--force-overwrites"),
  {
    name: "--no-force-overwrites",
    description:
      "Do not overwrite the video, but overwrite related files (default)",
  },
  {
    name: ["-c", "--continue"],
    description: "Resume partially downloaded files/fragments (default)",
  },
  {
    name: "--no-continue",
    description:
      "Do not resume partially downloaded fragments. If the file is not fragmented, restart download of the entire file",
  },
  {
    name: "--part",
    description:
      "Use .part files instead of writing directly into output file (default)",
  },
  {
    name: "--no-part",
    description: "Do not use .part files - write directly into output file",
  },
  {
    name: "--mtime",
    description:
      "Use the Last-modified header to set the file modification time",
  },
  {
    name: "--no-mtime",
    description:
      "Do not use the Last-modified header to set the file modification time (default)",
  },
  {
    name: "--write-description",
    description: "Write video description to a .description file",
  },
  {
    name: "--no-write-description",
    description: "Do not write video description (default)",
  },
  {
    name: "--write-info-json",
    description:
      "Write video metadata to a .info.json file (this may contain personal information)",
  },
  {
    name: "--no-write-info-json",
    description: "Do not write video metadata (default)",
  },
  {
    name: "--write-playlist-metafiles",
    description:
      "Write playlist metadata in addition to the video metadata when using --write-info-json, --write-description etc. (default)",
  },
  {
    name: "--no-write-playlist-metafiles",
    description:
      "Do not write playlist metadata when using --write-info-json, --write-description etc",
  },
  {
    name: "--clean-info-json",
    description:
      "Remove some internal metadata such as filenames from the infojson (default)",
  },
  oldAlias("--clean-infojson", "--clean-info-json"),
  {
    name: "--no-clean-info-json",
    description: "Write all fields to the infojson",
  },
  oldAlias("--no-clean-infojson", "--no-clean-info-json"),
  {
    name: ["--write-comments", "--get-comments"],
    description:
      "Retrieve video comments to be placed in the infojson. The comments are fetched even without this option if the extraction is known to be quick",
  },
  {
    name: ["--no-write-comments", "--no-get-comments"],
    description:
      "Do not retrieve video comments unless the extraction is known to be quick",
  },
  {
    name: "--load-info-json",
    description:
      'JSON file containing the video information (created with the "--write-info-json" option)',
    args: { name: "FILE", template: "filepaths" },
  },
  {
    name: "--cookies",
    description:
      "Netscape formatted file to read cookies from and dump cookie jar in",
    args: { name: "FILE", template: "filepaths" },
  },
  {
    name: "--no-cookies",
    description: "Do not read/dump cookies from/to file (default)",
  },
  {
    name: "--cookies-from-browser",
    description:
      'The name of the browser to load cookies from. Currently supported browsers are: brave, chrome, chromium, edge, firefox, opera, safari, vivaldi, whale. Optionally, the KEYRING used for decrypting Chromium cookies on Linux, the name/path of the PROFILE to load cookies from, and the CONTAINER name (if Firefox) ("none" for no container) can be given with their respective separators. By default, all containers of the most recently accessed profile are used. Currently supported keyrings are: basictext, gnomekeyring, kwallet, kwallet5, kwallet6',
    args: {
      name: "BROWSER[+KEYRING][:PROFILE][::CONTAINER]",
      suggestions: browsers,
    },
  },
  {
    name: "--no-cookies-from-browser",
    description: "Do not load cookies from browser (default)",
  },
  {
    name: "--cache-dir",
    description:
      "Location in the filesystem where yt-dlp can store some downloaded information (such as client ids and signatures) permanently. By default ${XDG_CACHE_HOME}/yt-dlp",
    args: { name: "DIR", template: "folders" },
  },
  { name: "--no-cache-dir", description: "Disable filesystem caching" },
  { name: "--rm-cache-dir", description: "Delete all filesystem cache files" },
];

const thumbnailOptions: Fig.Option[] = [
  { name: "--write-thumbnail", description: "Write thumbnail image to disk" },
  {
    name: "--no-write-thumbnail",
    description: "Do not write thumbnail image to disk (default)",
  },
  {
    name: "--write-all-thumbnails",
    description: "Write all thumbnail image formats to disk",
  },
  {
    name: "--list-thumbnails",
    description:
      "List available thumbnails of each video. Simulate unless --no-simulate is used",
  },
];

const internetShortcutOptions: Fig.Option[] = [
  {
    name: "--write-link",
    description:
      "Write an internet shortcut file, depending on the current platform (.url, .webloc or .desktop). The URL may be cached by the OS",
  },
  {
    name: "--write-url-link",
    description:
      "Write a .url Windows internet shortcut. The OS caches the URL based on the file path",
  },
  {
    name: "--write-webloc-link",
    description: "Write a .webloc macOS internet shortcut",
  },
  {
    name: "--write-desktop-link",
    description: "Write a .desktop Linux internet shortcut",
  },
];

const verbosityOptions: Fig.Option[] = [
  {
    name: ["-q", "--quiet"],
    description:
      "Activate quiet mode. If used with --verbose, print the log to stderr",
  },
  { name: "--no-quiet", description: "Deactivate quiet mode. (Default)" },
  { name: "--no-warnings", description: "Ignore warnings" },
  {
    name: ["-s", "--simulate"],
    description: "Do not download the video and do not write anything to disk",
  },
  {
    name: "--no-simulate",
    description: "Download the video even if printing/listing options are used",
  },
  {
    name: "--ignore-no-formats-error",
    description:
      'Ignore "No video formats" error. Useful for extracting metadata even if the videos are not actually available for download (experimental)',
  },
  {
    name: "--no-ignore-no-formats-error",
    description:
      "Throw error when no downloadable video formats are found (default)",
  },
  {
    name: ["--skip-download", "--no-download"],
    description: "Do not download the video but write all related files",
  },
  {
    name: ["-O", "--print"],
    description:
      'Field name or output template to print to screen, optionally prefixed with when to print it, separated by a ":". Supported values of "WHEN" are the same as that of --use-postprocessor (default: video). Implies --quiet. Implies --simulate unless --no-simulate or later stages of WHEN are used. This option can be used multiple times',
    isRepeatable: true,
    args: { name: "[WHEN:]TEMPLATE" },
  },
  {
    name: "--print-to-file",
    description:
      "Append given template to the file. The values of WHEN and TEMPLATE are the same as that of --print. FILE uses the same syntax as the output template. This option can be used multiple times",
    isRepeatable: true,
    args: [
      { name: "[WHEN:]TEMPLATE" },
      { name: "FILE", template: "filepaths" },
    ],
  },
  {
    name: ["-g", "--get-url"],
    description: "Simulate, quiet but print URL",
    hidden: true,
    deprecated: { description: "Use --print urls" },
  },
  {
    name: ["-e", "--get-title"],
    description: "Simulate, quiet but print title",
    hidden: true,
    deprecated: { description: "Use --print title" },
  },
  {
    name: "--get-id",
    description: "Simulate, quiet but print id",
    hidden: true,
    deprecated: { description: "Use --print id" },
  },
  {
    name: "--get-thumbnail",
    description: "Simulate, quiet but print thumbnail URL",
    hidden: true,
    deprecated: { description: "Use --print thumbnail" },
  },
  {
    name: "--get-description",
    description: "Simulate, quiet but print video description",
    hidden: true,
    deprecated: { description: "Use --print description" },
  },
  {
    name: "--get-duration",
    description: "Simulate, quiet but print video length",
    hidden: true,
    deprecated: { description: "Use --print duration_string" },
  },
  {
    name: "--get-filename",
    description: "Simulate, quiet but print output filename",
    hidden: true,
    deprecated: { description: "Use --print filename" },
  },
  {
    name: "--get-format",
    description: "Simulate, quiet but print output format",
    hidden: true,
    deprecated: { description: "Use --print format" },
  },
  {
    name: ["-j", "--dump-json"],
    description:
      'Quiet, but print JSON information for each video. Simulate unless --no-simulate is used. See "OUTPUT TEMPLATE" for a description of available keys',
  },
  {
    name: ["-J", "--dump-single-json"],
    description:
      "Quiet, but print JSON information for each URL or infojson passed. Simulate unless --no-simulate is used. If the URL refers to a playlist, the whole playlist information is dumped in a single line",
  },
  {
    name: "--print-json",
    description:
      "Be quiet and print the video information as JSON (video is still being downloaded)",
    hidden: true,
    deprecated: { description: "Use -j --no-simulate" },
  },
  {
    name: ["--force-write-archive", "--force-download-archive"],
    description:
      "Force download archive entries to be written as far as no errors occur, even if -s or another simulation option is used",
  },
  oldAlias("--force-write-download-archive", "--force-write-archive"),
  { name: "--newline", description: "Output progress bar as new lines" },
  { name: "--no-progress", description: "Do not print progress bar" },
  {
    name: "--progress",
    description: "Show progress bar, even if in quiet mode",
  },
  {
    name: "--console-title",
    description: "Display progress in console titlebar",
  },
  {
    name: "--progress-template",
    description:
      'Template for progress outputs, optionally prefixed with one of "download:" (default), "download-title:" (the console title), "postprocess:", or "postprocess-title:". The video\'s fields are accessible under the "info" key and the progress attributes are accessible under "progress" key. E.g. --console-title --progress-template "download-title:%(info.id)s-%(progress.eta)s"',
    isRepeatable: true,
    args: { name: "[TYPES:]TEMPLATE" },
  },
  {
    name: "--progress-delta",
    description: "Time between progress output (default: 0)",
    args: { name: "SECONDS" },
  },
  {
    name: ["-v", "--verbose"],
    description: "Print various debugging information",
  },
  {
    name: "--dump-pages",
    description:
      "Print downloaded pages encoded using base64 to debug problems (very verbose)",
  },
  {
    name: "--write-pages",
    description:
      "Write downloaded intermediary pages to files in the current directory to debug problems",
  },
  {
    name: "--load-pages",
    description: "Load pages dumped by --write-pages",
    hidden: true,
  },
  {
    name: "--print-traffic",
    description: "Display sent and read HTTP traffic",
  },
];

const workaroundOptions: Fig.Option[] = [
  {
    name: "--encoding",
    description: "Force the specified encoding (experimental)",
    args: { name: "ENCODING" },
  },
  {
    name: "--legacy-server-connect",
    description:
      "Explicitly allow HTTPS connection to servers that do not support RFC 5746 secure renegotiation",
  },
  {
    name: "--no-check-certificates",
    description: "Suppress HTTPS certificate validation",
  },
  {
    name: "--prefer-insecure",
    description:
      "Use an unencrypted connection to retrieve information about the video",
  },
  oldAlias("--prefer-unsecure", "--prefer-insecure"),
  {
    name: "--user-agent",
    description: "Specify a custom user agent",
    hidden: true,
    deprecated: { description: 'Use --add-headers "User-Agent:UA"' },
    args: { name: "UA" },
  },
  {
    name: "--referer",
    description:
      "Specify a custom Referer: use if the video access is restricted to one domain",
    hidden: true,
    deprecated: { description: 'Use --add-headers "Referer:URL"' },
    args: { name: "URL" },
  },
  {
    name: "--add-headers",
    description:
      'Specify a custom HTTP header and its value, separated by a colon ":". You can use this option multiple times',
    isRepeatable: true,
    args: { name: "FIELD:VALUE" },
  },
  {
    name: "--bidi-workaround",
    description:
      "Work around terminals that lack bidirectional text support. Requires bidiv or fribidi executable in PATH",
  },
  {
    name: "--sleep-requests",
    description:
      "Number of seconds to sleep between requests during data extraction",
    args: { name: "SECONDS" },
  },
  {
    name: ["--sleep-interval", "--min-sleep-interval"],
    description:
      "Number of seconds to sleep before each download. This is the minimum time to sleep when used along with --max-sleep-interval",
    args: { name: "SECONDS" },
  },
  {
    name: "--max-sleep-interval",
    description:
      "Maximum number of seconds to sleep. Can only be used along with --min-sleep-interval",
    dependsOn: ["--sleep-interval"],
    args: { name: "SECONDS" },
  },
  {
    name: "--sleep-subtitles",
    description: "Number of seconds to sleep before each subtitle download",
    args: { name: "SECONDS" },
  },
];

const videoFormatOptions: Fig.Option[] = [
  {
    name: ["-f", "--format"],
    description: 'Video format code, see "FORMAT SELECTION" for more details',
    args: { name: "FORMAT" },
  },
  {
    name: ["-S", "--format-sort"],
    description:
      'Sort the formats by the fields given, see "Sorting Formats" for more details',
    isRepeatable: true,
    args: { name: "SORTORDER" },
  },
  {
    name: "--format-sort-reset",
    description:
      "Disregard previous user specified sort order and reset to the default",
  },
  {
    name: ["--format-sort-force", "--S-force"],
    description:
      'Force user specified sort order to have precedence over all fields, see "Sorting Formats" for more details',
  },
  {
    name: "--no-format-sort-force",
    description:
      "Some fields have precedence over the user specified sort order (default)",
  },
  {
    name: "--video-multistreams",
    description: "Allow multiple video streams to be merged into a single file",
  },
  {
    name: "--no-video-multistreams",
    description:
      "Only one video stream is downloaded for each output file (default)",
  },
  {
    name: "--audio-multistreams",
    description: "Allow multiple audio streams to be merged into a single file",
  },
  {
    name: "--no-audio-multistreams",
    description:
      "Only one audio stream is downloaded for each output file (default)",
  },
  {
    name: "--all-formats",
    description: "Download all available video formats",
    hidden: true,
    deprecated: { description: "Use -f all" },
  },
  {
    name: "--prefer-free-formats",
    description:
      'Prefer video formats with free containers over non-free ones of the same quality. Use with "-S ext" to strictly prefer free containers irrespective of quality',
  },
  {
    name: "--no-prefer-free-formats",
    description:
      "Don't give any special preference to free containers (default)",
  },
  {
    name: "--check-formats",
    description:
      "Make sure formats are selected only from those that are actually downloadable",
  },
  {
    name: "--check-all-formats",
    description: "Check all formats for whether they are actually downloadable",
  },
  {
    name: "--no-check-formats",
    description: "Do not check that the formats are actually downloadable",
  },
  {
    name: ["-F", "--list-formats"],
    description:
      "List available formats of each video. Simulate unless --no-simulate is used",
  },
  {
    name: "--list-formats-as-table",
    description: "List formats in the table format",
    hidden: true,
    deprecated: { description: "Use --compat-options -list-formats" },
  },
  {
    name: ["--list-formats-old", "--no-list-formats-as-table"],
    description: "List formats in the old youtube-dl format",
    hidden: true,
    deprecated: { description: "Use --compat-options list-formats" },
  },
  {
    name: "--merge-output-format",
    description:
      'Containers that may be used when merging formats, separated by "/", e.g. "mp4/mkv". Ignored if no merge is required. (currently supported: avi, flv, mkv, mov, mp4, webm)',
    args: { name: "FORMAT", suggestions: mergeFormats },
  },
  {
    name: "--allow-unplayable-formats",
    description: "List unplayable formats also",
    hidden: true,
  },
  {
    name: "--no-allow-unplayable-formats",
    description: "Do not list unplayable formats (default)",
    hidden: true,
  },
];

const subtitleOptions: Fig.Option[] = [
  { name: "--write-subs", description: "Write subtitle file" },
  oldAlias("--write-srt", "--write-subs"),
  {
    name: "--no-write-subs",
    description: "Do not write subtitle file (default)",
  },
  oldAlias("--no-write-srt", "--no-write-subs"),
  {
    name: ["--write-auto-subs", "--write-automatic-subs"],
    description: "Write automatically generated subtitle file",
  },
  {
    name: ["--no-write-auto-subs", "--no-write-automatic-subs"],
    description: "Do not write auto-generated subtitles (default)",
  },
  {
    name: "--all-subs",
    description: "Download all the available subtitles of the video",
    hidden: true,
    deprecated: { description: "Use --sub-langs all --write-subs" },
  },
  {
    name: "--list-subs",
    description:
      "List available subtitles of each video. Simulate unless --no-simulate is used",
  },
  {
    name: "--sub-format",
    description:
      'Subtitle format; accepts formats preference separated by "/", e.g. "srt" or "ass/srt/best"',
    args: {
      name: "FORMAT",
      default: "best",
      suggestions: ["best", "srt", "ass", "vtt", "lrc"],
    },
  },
  {
    name: "--sub-langs",
    description:
      'Languages of the subtitles to download (can be regex) or "all" separated by commas, e.g. --sub-langs "en.*,ja" (where "en.*" is a regex pattern that matches "en" followed by 0 or more of any character). You can prefix the language code with a "-" to exclude it from the requested languages, e.g. --sub-langs all,-live_chat. Use --list-subs for a list of available language tags',
    isRepeatable: true,
    args: {
      name: "LANGS",
      suggestions: subtitleLanguages,
      generators: { getQueryTerm: "," },
    },
  },
  oldAlias("--srt-langs", "--sub-langs", { name: "LANGS" }),
];

const authenticationOptions: Fig.Option[] = [
  {
    name: ["-u", "--username"],
    description: "Login with this account ID",
    args: { name: "USERNAME" },
  },
  {
    name: ["-p", "--password"],
    description:
      "Account password. If this option is left out, yt-dlp will ask interactively",
    args: { name: "PASSWORD" },
  },
  {
    name: ["-2", "--twofactor"],
    description: "Two-factor authentication code",
    args: { name: "TWOFACTOR" },
  },
  { name: ["-n", "--netrc"], description: "Use .netrc authentication data" },
  {
    name: "--netrc-location",
    description:
      "Location of .netrc authentication data; either the path or its containing directory. Defaults to ~/.netrc",
    args: { name: "PATH", template: ["filepaths", "folders"] },
  },
  {
    name: "--netrc-cmd",
    description: "Command to execute to get the credentials for an extractor",
    args: { name: "NETRC_CMD" },
  },
  {
    name: "--video-password",
    description: "Video-specific password",
    args: { name: "PASSWORD" },
  },
  {
    name: "--ap-mso",
    description:
      "Adobe Pass multiple-system operator (TV provider) identifier, use --ap-list-mso for a list of available MSOs",
    args: { name: "MSO", generators: ytDlpGenerators.listMso },
  },
  {
    name: "--ap-username",
    description: "Multiple-system operator account login",
    args: { name: "USERNAME" },
  },
  {
    name: "--ap-password",
    description:
      "Multiple-system operator account password. If this option is left out, yt-dlp will ask interactively",
    args: { name: "PASSWORD" },
  },
  {
    name: "--ap-list-mso",
    description: "List all supported multiple-system operators",
  },
  {
    name: "--client-certificate",
    description:
      "Path to client certificate file in PEM format. May include the private key",
    args: { name: "CERTFILE", template: "filepaths" },
  },
  {
    name: "--client-certificate-key",
    description: "Path to private key file for client certificate",
    args: { name: "KEYFILE", template: "filepaths" },
  },
  {
    name: "--client-certificate-password",
    description:
      "Password for client certificate private key, if encrypted. If not provided, and the key is encrypted, yt-dlp will ask interactively",
    args: { name: "PASSWORD" },
  },
];

const postProcessingOptions: Fig.Option[] = [
  {
    name: ["-x", "--extract-audio"],
    description:
      "Convert video files to audio-only files (requires ffmpeg and ffprobe)",
  },
  {
    name: "--audio-format",
    description:
      "Format to convert the audio to when -x is used. (currently supported: best (default), aac, alac, flac, m4a, mp3, opus, vorbis, wav). You can specify multiple rules using similar syntax as --remux-video",
    dependsOn: ["-x"],
    args: { name: "FORMAT", default: "best", suggestions: audioFormats },
  },
  {
    name: "--audio-quality",
    description:
      "Specify ffmpeg audio quality to use when converting the audio with -x. Insert a value between 0 (best) and 10 (worst) for VBR or a specific bitrate like 128K (default 5)",
    args: { name: "QUALITY", default: "5" },
  },
  {
    name: "--remux-video",
    description:
      'Remux the video into another container if necessary (currently supported: avi, flv, gif, mkv, mov, mp4, webm, aac, aiff, alac, flac, m4a, mka, mp3, ogg, opus, vorbis, wav). If the target container does not support the video/audio codec, remuxing will fail. You can specify multiple rules; e.g. "aac>m4a/mov>mp4/mkv" will remux aac to m4a, mov to mp4 and anything else to mkv',
    args: { name: "FORMAT", suggestions: remuxFormats },
  },
  {
    name: "--recode-video",
    description:
      "Re-encode the video into another format if necessary. The syntax and supported formats are the same as --remux-video",
    args: { name: "FORMAT", suggestions: remuxFormats },
  },
  {
    name: ["--postprocessor-args", "--ppa"],
    description:
      'Give these arguments to the postprocessors. Specify the postprocessor/executable name and the arguments separated by a colon ":" to give the argument to the specified postprocessor/executable. Supported PP are: Merger, ModifyChapters, SplitChapters, ExtractAudio, VideoRemuxer, VideoConvertor, Metadata, EmbedSubtitle, EmbedThumbnail, SubtitlesConvertor, ThumbnailsConvertor, FixupStretched, FixupM4a, FixupM3u8, FixupTimestamp and FixupDuration. The supported executables are: AtomicParsley, FFmpeg and FFprobe. You can also specify "PP+EXE:ARGS" to give the arguments to the specified executable only when being used by the specified postprocessor. Additionally, for ffmpeg/ffprobe, "_i"/"_o" can be appended to the prefix optionally followed by a number to pass the argument before the specified input/output file, e.g. --ppa "Merger+ffmpeg_i1:-v quiet". You can use this option multiple times to give different arguments to different postprocessors',
    isRepeatable: true,
    args: { name: "NAME:ARGS" },
  },
  {
    name: ["-k", "--keep-video"],
    description:
      "Keep the intermediate video file on disk after post-processing",
  },
  {
    name: "--no-keep-video",
    description:
      "Delete the intermediate video file after post-processing (default)",
  },
  {
    name: "--post-overwrites",
    description: "Overwrite post-processed files (default)",
  },
  {
    name: "--no-post-overwrites",
    description: "Do not overwrite post-processed files",
  },
  {
    name: "--embed-subs",
    description:
      "Embed subtitles in the video (only for mp4, webm and mkv videos)",
  },
  { name: "--no-embed-subs", description: "Do not embed subtitles (default)" },
  {
    name: "--embed-thumbnail",
    description: "Embed thumbnail in the video as cover art",
  },
  {
    name: "--no-embed-thumbnail",
    description: "Do not embed thumbnail (default)",
  },
  {
    name: ["--embed-metadata", "--add-metadata"],
    description:
      "Embed metadata to the video file. Also embeds chapters/infojson if present unless --no-embed-chapters/--no-embed-info-json are used",
  },
  {
    name: ["--no-embed-metadata", "--no-add-metadata"],
    description: "Do not add metadata to file (default)",
  },
  {
    name: ["--embed-chapters", "--add-chapters"],
    description: "Add chapter markers to the video file",
  },
  {
    name: ["--no-embed-chapters", "--no-add-chapters"],
    description: "Do not add chapter markers (default)",
  },
  {
    name: "--embed-info-json",
    description: "Embed the infojson as an attachment to mkv/mka video files",
  },
  {
    name: "--no-embed-info-json",
    description: "Do not embed the infojson as an attachment to the video file",
  },
  {
    name: "--metadata-from-title",
    description:
      "Parse additional metadata like song title / artist from the video title",
    hidden: true,
    deprecated: { description: 'Use --parse-metadata "%(title)s:FORMAT"' },
    args: { name: "FORMAT" },
  },
  {
    name: "--parse-metadata",
    description:
      'Parse additional metadata like title/artist from other fields; see "MODIFYING METADATA" for details. Supported values of "WHEN" are the same as that of --use-postprocessor (default: pre_process)',
    isRepeatable: true,
    args: { name: "[WHEN:]FROM:TO" },
  },
  {
    name: "--replace-in-metadata",
    description:
      'Replace text in a metadata field using the given regex. This option can be used multiple times. Supported values of "WHEN" are the same as that of --use-postprocessor (default: pre_process)',
    isRepeatable: true,
    args: [{ name: "[WHEN:]FIELDS" }, { name: "REGEX" }, { name: "REPLACE" }],
  },
  {
    name: "--xattrs",
    description:
      "Write metadata to the video file's xattrs (using Dublin Core and XDG standards)",
  },
  oldAlias("--xattr", "--xattrs"),
  {
    name: "--concat-playlist",
    description:
      'Concatenate videos in a playlist. One of "never", "always", or "multi_video" (default; only when the videos form a single show). All the video files must have the same codecs and number of streams to be concatenable. The "pl_video:" prefix can be used with "--paths" and "--output" to set the output filename for the concatenated files. See "OUTPUT TEMPLATE" for details',
    args: {
      name: "POLICY",
      default: "multi_video",
      suggestions: ["never", "always", "multi_video"],
    },
  },
  {
    name: "--fixup",
    description:
      "Automatically correct known faults of the file. One of never (do nothing), warn (only emit a warning), detect_or_warn (the default; fix the file if we can, warn otherwise), force (try fixing even if the file already exists)",
    args: {
      name: "POLICY",
      default: "detect_or_warn",
      suggestions: fixupPolicies,
    },
  },
  {
    name: "--ffmpeg-location",
    description:
      "Location of the ffmpeg binary; either the path to the binary or its containing directory",
    args: { name: "PATH", template: ["folders", "filepaths"] },
  },
  {
    name: "--exec",
    description:
      'Execute a command, optionally prefixed with when to execute it, separated by a ":". Supported values of "WHEN" are the same as that of --use-postprocessor (default: after_move). The same syntax as the output template can be used to pass any field as arguments to the command; however, for security reasons the only allowed conversions are: "i"/"d" (signed integer decimal), "f" (floating-point decimal) and "q" (shell-quoted). If no fields are passed, %(filepath,_filename|)q is appended to the end of the command. This option can be used multiple times',
    isRepeatable: true,
    args: { name: "[WHEN:]CMD" },
  },
  { name: "--no-exec", description: "Remove any previously defined --exec" },
  {
    name: "--exec-before-download",
    description: "Execute a command before the actual download",
    hidden: true,
    deprecated: { description: 'Use --exec "before_dl:CMD"' },
    isRepeatable: true,
    args: { name: "CMD" },
  },
  {
    name: "--no-exec-before-download",
    description: "Remove any previously defined --exec-before-download",
    hidden: true,
    deprecated: { description: "Use --no-exec" },
  },
  {
    name: ["--convert-subs", "--convert-subtitles"],
    description:
      'Convert the subtitles to another format (currently supported: ass, lrc, srt, vtt). Use "--convert-subs none" to disable conversion (default)',
    args: { name: "FORMAT", suggestions: ["ass", "lrc", "srt", "vtt", "none"] },
  },
  oldAlias("--convert-sub", "--convert-subs", { name: "FORMAT" }),
  {
    name: "--convert-thumbnails",
    description:
      'Convert the thumbnails to another format (currently supported: jpg, png, webp). You can specify multiple rules using similar syntax as "--remux-video". Use "--convert-thumbnails none" to disable conversion (default)',
    args: { name: "FORMAT", suggestions: ["jpg", "png", "webp", "none"] },
  },
  {
    name: "--split-chapters",
    description:
      'Split video into multiple files based on internal chapters. The "chapter:" prefix can be used with "--paths" and "--output" to set the output filename for the split files. See "OUTPUT TEMPLATE" for details',
  },
  oldAlias("--split-tracks", "--split-chapters"),
  {
    name: "--no-split-chapters",
    description: "Do not split video based on chapters (default)",
  },
  oldAlias("--no-split-tracks", "--no-split-chapters"),
  {
    name: "--remove-chapters",
    description:
      "Remove chapters whose title matches the given regular expression. The syntax is the same as --download-sections. This option can be used multiple times",
    isRepeatable: true,
    args: { name: "REGEX" },
  },
  {
    name: "--no-remove-chapters",
    description: "Do not remove any chapters from the file (default)",
  },
  {
    name: "--force-keyframes-at-cuts",
    description:
      "Force keyframes at cuts when downloading/splitting/removing sections. This is slow due to needing a re-encode, but the resulting video may have fewer artifacts around the cuts",
  },
  {
    name: "--no-force-keyframes-at-cuts",
    description:
      "Do not force keyframes around the chapters when cutting/splitting (default)",
  },
  {
    name: "--use-postprocessor",
    description:
      'The (case-sensitive) name of plugin postprocessors to be enabled, and (optionally) arguments to be passed to it, separated by a colon ":". ARGS are a semicolon ";" delimited list of NAME=VALUE. The "when" argument determines when the postprocessor is invoked. It can be one of "pre_process" (after video extraction), "after_filter" (after video passes filter), "video" (after --format; before --print/--output), "before_dl" (before each video download), "post_process" (after each video download; default), "after_move" (after moving the video file to its final location), "after_video" (after downloading and processing all formats of a video), or "playlist" (at end of playlist). This option can be used multiple times to add different postprocessors',
    isRepeatable: true,
    args: { name: "NAME[:ARGS]" },
  },
];

const sponsorBlockOptions: Fig.Option[] = [
  {
    name: "--sponsorblock-mark",
    description:
      'SponsorBlock categories to create chapters for, separated by commas. Available categories are sponsor, intro, outro, selfpromo, preview, filler, interaction, music_offtopic, hook, poi_highlight, chapter, all and default (=all). You can prefix the category with a "-" to exclude it. See [1] for descriptions of the categories. E.g. --sponsorblock-mark all,-preview [1] https://wiki.sponsor.ajay.app/w/Segment_Categories',
    isRepeatable: true,
    args: {
      name: "CATS",
      suggestions: [
        ...sponsorBlockCategories,
        { name: "poi_highlight", description: "Highlight" },
        { name: "chapter", description: "Chapter" },
        { name: "all", description: "All categories" },
        { name: "default", description: "Same as all" },
      ],
      generators: { getQueryTerm: "," },
    },
  },
  {
    name: "--sponsorblock-remove",
    description:
      'SponsorBlock categories to be removed from the video file, separated by commas. If a category is present in both mark and remove, remove takes precedence. The syntax and available categories are the same as for --sponsorblock-mark except that "default" refers to "all,-filler" and poi_highlight, chapter are not available',
    isRepeatable: true,
    args: {
      name: "CATS",
      suggestions: [
        ...sponsorBlockCategories,
        { name: "all", description: "All categories" },
        { name: "default", description: "Same as all,-filler" },
      ],
      generators: { getQueryTerm: "," },
    },
  },
  {
    name: "--sponsorblock-chapter-title",
    description:
      'An output template for the title of the SponsorBlock chapters created by --sponsorblock-mark. The only available fields are start_time, end_time, category, categories, name, category_names. Defaults to "[SponsorBlock]: %(category_names)l"',
    args: { name: "TEMPLATE" },
  },
  {
    name: "--no-sponsorblock",
    description: "Disable both --sponsorblock-mark and --sponsorblock-remove",
  },
  {
    name: "--sponsorblock-api",
    description:
      "SponsorBlock API location, defaults to https://sponsor.ajay.app",
    args: { name: "URL", default: "https://sponsor.ajay.app" },
  },
];

const extractorOptions: Fig.Option[] = [
  {
    name: "--extractor-retries",
    description:
      'Number of retries for known extractor errors (default is 3), or "infinite"',
    args: { name: "RETRIES", default: "3", suggestions: ["infinite"] },
  },
  {
    name: ["--allow-dynamic-mpd", "--no-ignore-dynamic-mpd"],
    description: "Process dynamic DASH manifests (default)",
  },
  {
    name: ["--ignore-dynamic-mpd", "--no-allow-dynamic-mpd"],
    description: "Do not process dynamic DASH manifests",
  },
  {
    name: "--hls-split-discontinuity",
    description:
      "Split HLS playlists to different formats at discontinuities such as ad breaks",
  },
  {
    name: "--no-hls-split-discontinuity",
    description:
      "Do not split HLS playlists into different formats at discontinuities such as ad breaks (default)",
  },
  {
    name: "--extractor-args",
    description:
      'Pass ARGS arguments to the IE_KEY extractor. See "EXTRACTOR ARGUMENTS" for details. You can use this option multiple times to give arguments for different extractors',
    isRepeatable: true,
    args: { name: "IE_KEY:ARGS" },
  },
];

const completionSpec: Fig.Spec = {
  name: "yt-dlp",
  description:
    "Download audio and video from YouTube and thousands of other sites",
  args: {
    name: "URL",
    generators: ytDlpGenerators.listClipboard,
    isVariadic: true,
  },
  options: [
    ...generalOptions,
    ...networkOptions,
    ...geoRestrictionOptions,
    ...videoSelectionOptions,
    ...downloadOptions,
    ...filesystemOptions,
    ...thumbnailOptions,
    ...internetShortcutOptions,
    ...verbosityOptions,
    ...workaroundOptions,
    ...videoFormatOptions,
    ...subtitleOptions,
    ...authenticationOptions,
    ...postProcessingOptions,
    ...sponsorBlockOptions,
    ...extractorOptions,
    ...deprecatedOptions,
  ],
};

export default completionSpec;
