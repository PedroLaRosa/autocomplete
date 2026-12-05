// xcrun from Xcode 27.2 (27B52; latest stable Xcode on Apple's developer releases page, 2026-12-04). Source: the
// Xcode 27.2 man pages xcrun(1), notarytool(1), stapler(1) and xctrace(1), read statically from the
// keith/xcode-man-pages mirror (commit 03c4382; the xcrun, notarytool and stapler pages are byte-identical in the
// Xcode 27.3 beta 2 export), plus the earlier `xcrun --help` walk (xcrun version 70) for -h and --version. NOT run
// on macOS, and the internal number `xcrun --version` prints for 27.2 is not published anywhere reachable. Left
// out: the man page's --show-toolchain-path (missing from `xcrun --help`) and xctrace's --device-name (only in
// its examples; --device is documented). devicectl stays a stub and scntool is kept as is (neither has a man page).
const pathArg: Fig.Arg = { name: "path", template: "filepaths" };

// notarytool: App Store Connect API key or Apple ID credentials, accepted by every subcommand
const notaryAuthOptions: Fig.Option[] = [
  {
    name: ["-k", "--key"],
    description: "App Store Connect API key: path to the private key file",
    args: { name: "key-path", template: "filepaths" },
  },
  {
    name: ["-d", "--key-id"],
    description: "App Store Connect API key ID",
    args: { name: "key-id" },
  },
  {
    name: ["-i", "--issuer"],
    description:
      "App Store Connect API issuer ID (Team keys only, omit for Individual keys)",
    args: { name: "issuer" },
  },
  {
    name: "--apple-id",
    description: "Apple ID login username used with Developer ID services",
    args: { name: "apple-id" },
  },
  {
    name: "--password",
    description:
      "App-specific password for the Apple ID (prompted for when omitted)",
    args: { name: "app-specific-password" },
  },
  {
    name: "--team-id",
    description: "Developer Team identifier to use",
    args: { name: "team-id" },
  },
];

// notarytool: Keychain profile options, accepted by every subcommand except store-credentials
const notaryProfileOptions: Fig.Option[] = [
  {
    name: ["-p", "--keychain-profile"],
    description:
      "Authenticate with credentials saved by notarytool store-credentials",
    args: { name: "profile-name" },
  },
  {
    name: "--keychain",
    description: "Keychain file to read the --keychain-profile item from",
    args: { name: "keychain-path", template: "filepaths" },
  },
];

// notarytool: output control options, accepted by every subcommand but help
const notaryCommonOptions: Fig.Option[] = [
  {
    name: ["-v", "--verbose"],
    description: "Stream DEBUG level logs to stderr",
  },
  {
    name: "--progress",
    description: "Show progress indicators (default)",
    exclusiveOn: ["--no-progress"],
  },
  {
    name: "--no-progress",
    description: "Hide progress indicators",
    exclusiveOn: ["--progress"],
  },
  {
    name: ["-f", "--output-format"],
    description: "Output format",
    args: {
      name: "format",
      suggestions: ["normal", "json", "plist"],
      default: "normal",
    },
  },
];

const notaryTimeout: Fig.Option = {
  name: "--timeout",
  description:
    "Stop polling after this duration (seconds, or with an s, m or h suffix)",
  args: { name: "duration", suggestions: ["30m", "1h", "2h"] },
};

const submissionIdArg: Fig.Arg = { name: "submission-id" };

const notarytool: Fig.Subcommand = {
  name: "notarytool",
  description: "Manage submissions to the Apple notary service",
  subcommands: [
    {
      name: "store-credentials",
      description: "Save Notary service credentials to the Keychain",
      args: { name: "profile-name" },
      options: [
        ...notaryCommonOptions,
        ...notaryAuthOptions,
        {
          name: "--validate",
          description:
            "Check the credentials with the notary service before saving (default)",
          exclusiveOn: ["--no-validate"],
        },
        {
          name: "--no-validate",
          description: "Save the credentials without checking them",
          exclusiveOn: ["--validate"],
        },
        {
          name: "--keychain",
          description: "Keychain file to write the new profile to",
          args: { name: "keychain-path", template: "filepaths" },
          exclusiveOn: ["--sync"],
        },
        {
          name: "--sync",
          description:
            "Sync the new profile across devices with iCloud Keychain",
          exclusiveOn: ["--keychain"],
        },
      ],
    },
    {
      name: "submit",
      description: "Submit an archive to the Notary service",
      args: {
        name: "file-path",
        description: "UDIF disk image, signed flat installer package or zip",
        template: "filepaths",
      },
      options: [
        ...notaryCommonOptions,
        ...notaryAuthOptions,
        ...notaryProfileOptions,
        {
          name: "--wait",
          description: "Wait for the submission to complete after uploading",
          exclusiveOn: ["--no-wait"],
        },
        {
          name: "--no-wait",
          description: "Exit after a successful upload (default)",
          exclusiveOn: ["--wait"],
        },
        { ...notaryTimeout, dependsOn: ["--wait"] },
        {
          name: "--s3-acceleration",
          description: "Use S3 Transfer Acceleration for the upload (default)",
          exclusiveOn: ["--no-s3-acceleration"],
        },
        {
          name: "--no-s3-acceleration",
          description: "Upload without S3 Transfer Acceleration",
          exclusiveOn: ["--s3-acceleration"],
        },
        {
          name: "--force",
          description:
            "Upload even if pre-flight validation problems are encountered",
        },
      ],
    },
    {
      name: "info",
      description: "Get status information for a submission",
      args: submissionIdArg,
      options: [
        ...notaryCommonOptions,
        ...notaryAuthOptions,
        ...notaryProfileOptions,
      ],
    },
    {
      name: "wait",
      description: "Wait for completion of a previous submission",
      args: submissionIdArg,
      options: [
        ...notaryCommonOptions,
        ...notaryAuthOptions,
        ...notaryProfileOptions,
        notaryTimeout,
      ],
    },
    {
      name: "history",
      description: "Get a list of previous submissions for your team",
      options: [
        ...notaryCommonOptions,
        ...notaryAuthOptions,
        ...notaryProfileOptions,
      ],
    },
    {
      name: "log",
      description:
        "Retrieve notarization log for a single completed submission",
      args: [
        submissionIdArg,
        { name: "output-path", isOptional: true, template: "filepaths" },
      ],
      options: [
        ...notaryCommonOptions,
        ...notaryAuthOptions,
        ...notaryProfileOptions,
      ],
    },
    {
      name: "help",
      description: "Show help for notarytool or one of its subcommands",
      args: {
        name: "subcommand",
        isOptional: true,
        suggestions: [
          "store-credentials",
          "submit",
          "info",
          "wait",
          "history",
          "log",
        ],
      },
    },
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help information",
      isPersistent: true,
    },
    {
      name: "--version",
      description: "Show the notarytool version and build number",
    },
  ],
};

const staplerOptions: Fig.Option[] = [
  {
    name: ["-q", "--quiet"],
    description: "Only return the exit code (--verbose overrides this)",
  },
  {
    name: ["-v", "--verbose"],
    description: "Print additional diagnostic output",
  },
];

const stapler: Fig.Subcommand = {
  name: "stapler",
  description: "Attach and validate notarization tickets",
  subcommands: [
    {
      name: "staple",
      description: "Retrieve a ticket and attach it to the file at path",
      options: staplerOptions,
      args: pathArg,
    },
    {
      name: "validate",
      description: "Validate an existing stapled ticket",
      options: staplerOptions,
      args: pathArg,
    },
  ],
};

// xctrace: shared args and options
const traceFileArg: Fig.Arg = {
  name: "file",
  description: "A .trace bundle or .atrc file",
  template: "filepaths",
  isOptional: true,
};
const traceInput: Fig.Option = {
  name: "--input",
  description: "Input file (legacy form of the positional file argument)",
  args: { name: "file", template: "filepaths" },
};
const traceOutput: Fig.Option = {
  name: "--output",
  description: "Save the result to this path",
  args: { name: "path", template: ["filepaths", "folders"] },
};
const tracePackage: Fig.Option = {
  name: "--package",
  description:
    "Install this Instruments Package for the duration of the command",
  args: { name: "file", template: "filepaths" },
};
const traceTemplate: Fig.Option = {
  name: ["-t", "--template"],
  description: "Trace template name or path (see xctrace list templates)",
  args: { name: "path | name", template: "filepaths" },
};
const traceInstrument: Fig.Option = {
  name: ["-i", "--instrument"],
  description: "Add the named Instrument (see xctrace list instruments)",
  isRepeatable: true,
  args: { name: "name" },
};
const traceAppendRun: Fig.Option = {
  name: "--append-run",
  description: "Append a new run to the existing trace given to --output",
};
const traceRunName: Fig.Option = {
  name: "--run-name",
  description: "Name of the new run",
  args: { name: "name" },
};
const traceRun: Fig.Option = {
  name: "--run",
  description: "Run number or label (not needed for single-run traces)",
  args: { name: "number | label" },
};
const traceFormat: Fig.Option = {
  name: ["-f", "--format"],
  description: "Output format",
  args: { name: "format", suggestions: ["text", "markdown"], default: "text" },
};
const traceTime: Fig.Arg = {
  name: "time",
  description: "Trace-relative time with a unit suffix: ns, us, ms or s",
};
const traceTimeRange: Fig.Option[] = [
  {
    name: "--time-start",
    description: "Start of the trace-relative time range (default 0)",
    args: traceTime,
  },
  {
    name: "--time-end",
    description: "End of the trace-relative time range",
    args: traceTime,
    exclusiveOn: ["--duration"],
  },
  {
    name: "--duration",
    description: "Length of the time range",
    args: traceTime,
    exclusiveOn: ["--time-end"],
  },
];
const traceTarget = ["--all-processes", "--attach", "--launch"];
const traceDetail = ["--calltree", "--summary", "--list"];
const listVerbose: Fig.Option = {
  name: ["-v", "--verbose"],
  description: "Print each entry's description below its name",
};

const xctraceCommands = [
  "record",
  "import",
  "export",
  "remodel",
  "symbolicate",
  "triage",
  "show",
  "toc",
  "list",
];

const xctrace: Fig.Subcommand = {
  name: "xctrace",
  description:
    "Record, import, export, symbolicate and triage Instruments traces",
  subcommands: [
    {
      name: "record",
      description: "Record a new trace on a device with the given template",
      options: [
        {
          ...traceOutput,
          description: "Save the trace to this path or directory",
        },
        traceAppendRun,
        traceRunName,
        traceTemplate,
        traceInstrument,
        {
          name: "--device",
          description:
            "Record on the device with this name or UDID (see xctrace list devices)",
          args: { name: "name | UDID" },
        },
        {
          name: ["-l", "--time-limit"],
          description: "Stop recording after this time (ms, s, m or h)",
          args: { name: "time", suggestions: ["5s", "30s", "1m"] },
        },
        {
          name: "--window",
          description: "Keep only the most recent events, as a ring buffer",
          args: { name: "duration", suggestions: ["5s", "30s", "1m"] },
        },
        {
          name: "--all-processes",
          description: "Record all processes running on the system",
          exclusiveOn: traceTarget.filter((o) => o !== "--all-processes"),
        },
        {
          name: "--attach",
          description: "Attach to and record the running process",
          args: { name: "pid | name" },
          exclusiveOn: traceTarget.filter((o) => o !== "--attach"),
        },
        {
          name: "--launch",
          description:
            "Launch and record a command (must be the last option, after --)",
          args: {
            name: "command",
            isVariadic: true,
            template: "filepaths",
          },
          exclusiveOn: traceTarget.filter((o) => o !== "--launch"),
        },
        tracePackage,
        {
          name: "--target-stdin",
          description: "Feed the launched process's stdin from a file or -",
          args: { name: "file", suggestions: ["-"], template: "filepaths" },
        },
        {
          name: "--target-stdout",
          description: "Redirect the launched process's stdout to a file or -",
          args: { name: "file", suggestions: ["-"], template: "filepaths" },
        },
        {
          name: "--env",
          description: "Set an environment variable for the launched process",
          isRepeatable: true,
          args: { name: "VAR=value" },
        },
        {
          name: "--no-prompt",
          description: "Skip prompts such as privacy warnings",
        },
        {
          name: "--notify-tracing-started",
          description:
            "Post a Darwin notification with this name once recording starts",
          args: { name: "name" },
        },
        {
          name: "--recording-options",
          description: "Apply instrument recording options from a JSON file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "--show-recording-options",
          description:
            "Print the configurable recording options as JSON and exit",
        },
      ],
    },
    {
      name: "import",
      description: "Import a supported file format into a new .trace file",
      options: [
        {
          ...traceInput,
          description: "Import data from the file at this path",
        },
        traceOutput,
        traceAppendRun,
        traceTemplate,
        traceRunName,
        traceInstrument,
        tracePackage,
      ],
    },
    {
      name: "export",
      description: "Export data from a trace file as XML",
      args: traceFileArg,
      options: [
        traceInput,
        {
          ...traceOutput,
          description: "Write the export here instead of standard output",
        },
        {
          name: "--toc",
          description: "Export the table of contents of the trace",
          exclusiveOn: ["--xpath", "--har"],
        },
        {
          name: "--xpath",
          description:
            "XPath query on the table of contents selecting entities to export",
          args: { name: "expression" },
          exclusiveOn: ["--toc", "--har"],
        },
        {
          name: "--har",
          description:
            "Export as an HTTP Archive (needs the HTTP Traffic instrument)",
          exclusiveOn: ["--toc", "--xpath"],
        },
        {
          ...traceTemplate,
          description: "Template for the implicit import of a non-.trace input",
        },
        traceInstrument,
        tracePackage,
        ...traceTimeRange,
      ],
    },
    {
      name: "remodel",
      description: "Remodel a trace using the installed packages and modelers",
      options: [
        { ...traceInput, description: "Remodel the .trace file at this path" },
        {
          ...traceOutput,
          description: "Save the remodeled trace to this path",
        },
        tracePackage,
      ],
    },
    {
      name: "symbolicate",
      description: "Symbolicate a trace file using debug symbols (dSYM)",
      options: [
        {
          ...traceInput,
          description: "Symbolicate addresses in the .trace file at this path",
        },
        {
          ...traceOutput,
          description: "Save the symbolicated trace here (default: in place)",
        },
        {
          name: "--dsym",
          description:
            "Path to a dSYM, or a directory to search recursively for dSYMs",
          args: { name: "path", template: ["filepaths", "folders"] },
        },
      ],
    },
    {
      name: "triage",
      description: "Report the hangs recorded in a trace for one process",
      args: traceFileArg,
      options: [
        traceInput,
        {
          name: "--process",
          description:
            "Process to triage (not needed for single-process traces)",
          args: { name: "pid | name" },
        },
        traceRun,
        {
          name: "--style",
          description: "Performance focus for the triage",
          isRequired: true,
          args: { name: "style", suggestions: ["hangs"] },
        },
        {
          name: "--limit",
          description: "Report at most this many hangs, longest first",
          args: { name: "count", suggestions: ["none"], default: "10" },
        },
        traceFormat,
      ],
    },
    {
      name: "show",
      description: "Show a call tree, summary or list detail from a trace",
      args: traceFileArg,
      options: [
        traceInput,
        {
          name: "--track",
          description:
            "Track to read, as a /-separated path of track titles (see xctrace toc)",
          isRequired: true,
          args: { name: "path" },
        },
        ...[
          ["--calltree", "call tree"],
          ["--summary", "summary"],
          ["--list", "list"],
        ].map(([name, detail]): Fig.Option => ({
          name,
          description: `Show the ${detail} detail with this name`,
          args: { name: "name" },
          exclusiveOn: traceDetail.filter((o) => o !== name),
        })),
        traceRun,
        ...traceTimeRange,
        traceFormat,
        {
          name: "--sort",
          description: "Order rows by the column with this title",
          args: { name: "column" },
        },
        {
          name: "--ascending",
          description: "Sort smallest first",
          dependsOn: ["--sort"],
          exclusiveOn: ["--descending"],
        },
        {
          name: "--descending",
          description: "Sort largest first (default)",
          dependsOn: ["--sort"],
          exclusiveOn: ["--ascending"],
        },
        {
          name: "--arrange-columns",
          description: "Select and order columns by title, separated by |",
          args: { name: "expression" },
        },
        {
          name: "--filter",
          description: "Keep only rows whose column matches the value",
          isRepeatable: true,
          args: { name: "column=value" },
        },
        {
          name: "--match-all",
          description: "Rows must match every --filter (default)",
          exclusiveOn: ["--match-any"],
        },
        {
          name: "--match-any",
          description: "Rows must match any one --filter",
          exclusiveOn: ["--match-all"],
        },
        {
          name: "--minimum-value",
          description: "Keep only rows whose column value is at least this",
          isRepeatable: true,
          args: { name: "column=value" },
        },
        {
          name: "--maximum-value",
          description: "Keep only rows whose column value is at most this",
          isRepeatable: true,
          args: { name: "column=value" },
        },
        {
          name: "--hide-node-ids",
          description: "Do not print the leading ID column",
        },
        {
          name: "--focus",
          description:
            "Follow the focus action of the summary row with this ID",
          dependsOn: ["--summary"],
          args: { name: "id" },
        },
        {
          name: "--title",
          description: "Focus destination to follow when a row has several",
          dependsOn: ["--focus"],
          args: { name: "label" },
        },
        {
          name: "--hide-heaviest-stack",
          description:
            "Do not print the heaviest stack trace above the call tree",
          dependsOn: ["--calltree"],
        },
        {
          name: "--include-source-info",
          description:
            "Print the source file and line of each call tree symbol",
          dependsOn: ["--calltree"],
        },
        {
          name: "--source",
          description: "Print the annotated source of the call tree node",
          dependsOn: ["--calltree"],
          args: { name: "node-id" },
        },
        {
          name: "--source-mode",
          description: "What to annotate",
          dependsOn: ["--source"],
          args: {
            name: "mode",
            suggestions: ["source", "disassembly", "interleave"],
            default: "source",
          },
        },
        {
          name: "--full-source",
          description: "Print the whole source file, not only the symbol",
          dependsOn: ["--source"],
        },
        {
          name: "--function",
          description: "Apply a call tree function before printing",
          isRepeatable: true,
          dependsOn: ["--calltree"],
          args: { name: "expression", suggestions: ["invert-calltree"] },
        },
        {
          name: "--list-functions",
          description: "List the available call tree functions and exit",
          dependsOn: ["--calltree"],
        },
        {
          name: "--resolve",
          description: "Print the symbol descriptor JSON of the call tree node",
          isRepeatable: true,
          dependsOn: ["--calltree"],
          args: { name: "node-id" },
        },
      ],
    },
    {
      name: "toc",
      description: "Print a trace's tracks and their details as a tree",
      args: traceFileArg,
      options: [traceInput, traceRun, traceFormat],
    },
    {
      name: "list",
      description: "List devices, templates, instruments, runs or tracks",
      subcommands: [
        {
          name: "devices",
          description: "List the non-host devices that can be recorded",
        },
        {
          name: "templates",
          description: "List the templates known to xctrace",
          options: [listVerbose],
        },
        {
          name: "instruments",
          description: "List the Instruments available for record or import",
          options: [listVerbose],
        },
        {
          name: "runs",
          description: "List the number and label of each run in a trace",
          args: traceFileArg,
          options: [traceInput],
        },
        {
          name: "tracks",
          description: "List the tracks of one dynamic-track shape",
          args: traceFileArg,
          options: [
            traceInput,
            {
              name: "--type",
              description: "Dynamic-track shape, e.g. Process/Thread",
              isRequired: true,
              args: { name: "path" },
            },
            traceRun,
          ],
        },
      ],
    },
    {
      name: "help",
      description: "Show general help or help for a command",
      args: { name: "command", isOptional: true, suggestions: xctraceCommands },
    },
  ],
  options: [
    {
      name: ["-q", "--quiet"],
      description: "Make terminal output less verbose",
      isPersistent: true,
    },
  ],
};

const completionSpec: Fig.Spec = {
  name: "xcrun",
  description:
    "Find and execute the named command line tool from the active xCode developer directory",
  subcommands: [
    {
      name: "scntool",
      description: "SceneKit CLI utilities",
      options: [
        {
          name: "--convert",
          description: "File to convert",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--format",
          description: "Format to convert to",
          args: {
            suggestions: ["scn", "dae", "c3d"],
            name: "format",
          },
        },
        {
          name: "--output",
          description: "Path to the output file",
          args: {
            name: "file",
            template: "filepaths",
          },
        },
        {
          name: "--force-y-up",
          description: "Convert objects to use y axis up",
        },
        {
          name: "--force-interleaved",
          description:
            "Interleave the vertex data for multiple semantics in the same array to achieve better rendering performance",
        },
        {
          name: "--prefer-compressed-textures",
          description:
            "Use .ktx, .astc and .pvrtc files for textures if available in the asset catalog",
        },
        {
          name: "--verbose",
          description: "Get pretty error message",
        },
      ],
    },
    {
      name: "xcodebuild",
      loadSpec: "xcodebuild",
    },
    {
      name: "simctl",
      loadSpec: "simctl",
    },
    notarytool,
    stapler,
    {
      name: "devicectl",
      description: "Interact with connected Apple devices (requires Xcode)",
    },
    xctrace,
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Help message",
    },
    {
      name: "--version",
      description: "Show the xcrun version",
    },
    {
      name: ["-v", "--verbose"],
      description: "Show verbose logging output",
    },
    {
      name: "--sdk",
      description: "Find the tool for the given SDK name",
      // ponytail: static list; `xcodebuild -showsdks` needs full Xcode and is slow
      args: {
        name: "sdk name",
        suggestions: [
          "macosx",
          "iphoneos",
          "iphonesimulator",
          "appletvos",
          "appletvsimulator",
          "watchos",
          "watchsimulator",
          "xros",
          "xrsimulator",
          "driverkit",
        ],
      },
    },
    {
      name: "--toolchain",
      description: "Find the tool for the given toolchain",
      args: { name: "name" },
    },
    {
      name: ["-l", "--log"],
      description: "Show commands to be executed (with --run)",
    },
    {
      name: ["-f", "--find"],
      description: "Only find and print the tool path",
    },
    {
      name: ["-r", "--run"],
      description: "Find and execute the tool (the default behavior)",
    },
    {
      name: ["-n", "--no-cache"],
      description: "Do not use the lookup cache",
    },
    {
      name: ["-k", "--kill-cache"],
      description: "Invalidate all existing cache entries",
      isDangerous: true,
    },
    {
      name: "--show-sdk-path",
      description: "Show selected SDK install path",
    },
    {
      name: "--show-sdk-version",
      description: "Show selected SDK version",
    },
    {
      name: "--show-sdk-build-version",
      description: "Show selected SDK build version",
    },
    {
      name: "--show-sdk-platform-path",
      description: "Show selected SDK platform path",
    },
    {
      name: "--show-sdk-platform-version",
      description: "Show selected SDK platform version",
    },
  ],
};

export default completionSpec;
