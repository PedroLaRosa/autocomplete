// LLM v0.38 (PyPI "latest" of llm, 2026-12-04). Source: the Click command tree of `llm` 0.38 dumped by
// introspection (llm.cli:cli via `uv run --with llm==0.38`), cross-checked with `--help` on every command.
// Core commands only, including `llm openai` from the built-in openai_models plugin; commands added by
// installed plugins are per-machine and left out.
// No generators for keys, templates or embedding models: their list commands have no --json output.

// Every generator reads an `llm ... --json` listing; a failing one prints no JSON
// (e.g. `collections list` before embeddings.db has a collections table)
const jsonList = <T>(
  script: string[],
  toSuggestions: (data: T) => Fig.Suggestion[]
): Fig.Generator => ({
  script,
  postProcess(out) {
    try {
      return toSuggestions(JSON.parse(out));
    } catch {
      return [];
    }
  },
});

const modelsGenerator = jsonList<{ model_id: string; aliases: string[] }[]>(
  ["llm", "models", "list", "--json"],
  (models) =>
    models.flatMap((m) => [
      { name: m.model_id },
      ...m.aliases.map((alias) => ({
        name: alias,
        description: `Alias for ${m.model_id}`,
      })),
    ])
);

const aliasesGenerator = jsonList<Record<string, string>>(
  ["llm", "aliases", "list", "--json"],
  (aliases) =>
    Object.entries(aliases).map(([name, model]) => ({
      name,
      description: model,
    }))
);

const toolsGenerator = jsonList<{
  tools: { name: string; description?: string }[];
  toolboxes: { name: string }[];
}>(["llm", "tools", "list", "--json"], ({ tools, toolboxes }) => [
  ...tools.map((t) => ({ name: t.name, description: t.description })),
  ...toolboxes.map((t) => ({ name: t.name, description: "Toolbox" })),
]);

const fragmentsGenerator = jsonList<{ aliases: string[]; source?: string }[]>(
  ["llm", "fragments", "list", "--aliases", "--json"],
  (fragments) =>
    fragments.flatMap((f) =>
      f.aliases.map((name) => ({ name, description: f.source }))
    )
);

const schemasGenerator = jsonList<{ id: string; times_used: number }[]>(
  ["llm", "schemas", "list", "--json"],
  (schemas) =>
    schemas.map((s) => ({ name: s.id, description: `Used ${s.times_used}x` }))
);

const collectionsGenerator = jsonList<{ name: string; model: string }[]>(
  ["llm", "collections", "list", "--json"],
  (collections) =>
    collections.map((c) => ({ name: c.name, description: c.model }))
);

const endpointsGenerator = jsonList<{ model_id: string; api_base?: string }[]>(
  ["llm", "openai", "endpoint", "list", "--json"],
  (records) =>
    records.map((r) => ({ name: r.model_id, description: r.api_base }))
);

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show this message and exit",
  isPersistent: true,
};

const json = (description = "Output as JSON"): Fig.Option => ({
  name: "--json",
  description,
});

const modelOpt = (description = "Model to use"): Fig.Option => ({
  name: ["-m", "--model"],
  description,
  args: { name: "model", generators: modelsGenerator },
});

const database = (description = "Path to log database"): Fig.Option => ({
  name: ["-d", "--database"],
  description,
  args: { name: "path", template: "filepaths" },
});

// ponytail: hidden alias of --database on logs list, schemas list and schemas show
const hiddenPath: Fig.Option = {
  name: ["-p", "--path"],
  description: "Path to log database",
  hidden: true,
  args: { name: "path", template: "filepaths" },
};

const query = (description: string, isRepeatable = true): Fig.Option => ({
  name: ["-q", "--query"],
  description,
  isRepeatable,
  args: { name: "query" },
});

const key = (description = "API key to use"): Fig.Option => ({
  name: "--key",
  description,
  args: { name: "key" },
});

const system: Fig.Option = {
  name: ["-s", "--system"],
  description: "System prompt to use",
  args: { name: "system" },
};

const template = (isRepeatable = false): Fig.Option => ({
  name: ["-t", "--template"],
  description: isRepeatable
    ? "Template to use; can be repeated to combine templates"
    : "Template to use",
  isRepeatable,
  args: { name: "template" },
});

const param: Fig.Option = {
  name: ["-p", "--param"],
  description: "Parameters for template",
  isRepeatable: true,
  args: [{ name: "name" }, { name: "value" }],
};

const option: Fig.Option = {
  name: ["-o", "--option"],
  description: "Key/value options for the model",
  isRepeatable: true,
  args: [{ name: "key" }, { name: "value" }],
};

const fragmentArg: Fig.Arg = {
  name: "fragment",
  description: "Alias, URL, hash or file path",
  template: "filepaths",
  generators: fragmentsGenerator,
};

const fragments: Fig.Option[] = [
  {
    name: ["-f", "--fragment"],
    description:
      "Fragment (alias, URL, hash or file path) to add to the prompt",
    isRepeatable: true,
    args: fragmentArg,
  },
  {
    name: ["--sf", "--system-fragment"],
    description: "Fragment to add to system prompt",
    isRepeatable: true,
    args: fragmentArg,
  },
];

const schemaArg: Fig.Arg = {
  name: "schema",
  description: "Schema DSL, JSON schema, filepath or ID",
  template: "filepaths",
  generators: schemasGenerator,
};

const schemas = (multiDescription: string): Fig.Option[] => [
  {
    name: "--schema",
    description: "Schema DSL, JSON schema, filepath or ID",
    args: schemaArg,
  },
  { name: "--schema-multi", description: multiDescription, args: schemaArg },
];

const attachments: Fig.Option[] = [
  {
    name: ["-a", "--attachment"],
    description: "Attachment path or URL or -",
    isRepeatable: true,
    args: { name: "attachment", template: "filepaths" },
  },
  {
    name: ["--at", "--attachment-type"],
    description: "Attachment with explicit mimetype, --at image.jpg image/jpeg",
    isRepeatable: true,
    args: [{ name: "attachment", template: "filepaths" }, { name: "mimetype" }],
  },
];

const functions: Fig.Option = {
  name: "--functions",
  description:
    "Python code block or file path defining functions to register as tools",
  isRepeatable: true,
  args: { name: "code", template: "filepaths" },
};

const toolOptions: Fig.Option[] = [
  {
    name: ["-T", "--tool"],
    description: "Name of a tool to make available to the model",
    isRepeatable: true,
    args: { name: "tool", generators: toolsGenerator },
  },
  functions,
  {
    name: ["--td", "--tools-debug"],
    description: "Show full details of tool executions",
  },
  {
    name: ["--ta", "--tools-approve"],
    description: "Manually approve every tool execution",
  },
  {
    name: ["--cl", "--chain-limit"],
    description:
      "How many chained tool responses to allow, default 5, set 0 for unlimited",
    args: { name: "limit" },
  },
];

const noStream: Fig.Option = {
  name: "--no-stream",
  description: "Do not stream output",
};

const hideReasoning: Fig.Option = {
  name: ["-R", "--hide-reasoning"],
  description: "Hide reasoning output",
};

const conversation: Fig.Option[] = [
  {
    name: ["-c", "--continue"],
    description: "Continue the most recent conversation",
  },
  {
    name: ["--cid", "--conversation"],
    description: "Continue the conversation with the given ID",
    args: { name: "id" },
  },
];

const extract: Fig.Option[] = [
  { name: ["-x", "--extract"], description: "Extract first fenced code block" },
  {
    name: ["--xl", "--extract-last"],
    description: "Extract last fenced code block",
  },
];

const promptArg: Fig.Arg = { name: "prompt", isOptional: true };

const promptOptions: Fig.Option[] = [
  system,
  modelOpt(),
  database(),
  query("Use first model matching these strings"),
  ...attachments,
  ...toolOptions,
  option,
  { name: "--options", description: "Show options for the selected model" },
  ...schemas("Schema for multiple results"),
  ...fragments,
  template(true),
  param,
  noStream,
  { name: ["-n", "--no-log"], description: "Don't log to database" },
  { name: "--log", description: "Log prompt and response to the database" },
  hideReasoning,
  ...conversation,
  key(),
  {
    name: "--save",
    description: "Save prompt with this template name",
    args: { name: "template" },
  },
  { name: "--async", description: "Run prompt asynchronously" },
  { name: ["-u", "--usage"], description: "Show token usage" },
  ...extract,
  json("Output the response as JSON, same format as llm logs --json"),
];

const modelArg: Fig.Arg = { name: "model", generators: modelsGenerator };

const collectionArg: Fig.Arg = {
  name: "collection",
  generators: collectionsGenerator,
};

const embedDatabase = database("Path to embeddings database");

const embedModelOpt: Fig.Option = {
  name: ["-m", "--model"],
  description: "Embedding model to use",
  args: { name: "model" },
};

const binary = (description = "Treat input as binary data"): Fig.Option => ({
  name: "--binary",
  description,
});

const store: Fig.Option = {
  name: "--store",
  description: "Store the text itself in the database",
};

// DefaultGroup: `llm <group> [args]` runs the default subcommand, so the group takes its options too
const group = (
  name: string,
  description: string,
  subcommands: Fig.Subcommand[],
  defaultName = "list"
): Fig.Subcommand => {
  const def = subcommands.find((s) => s.name === defaultName);
  return {
    name,
    description,
    subcommands,
    options: def?.options,
    args: def?.args,
  };
};

const pathCommand = (file: string): Fig.Subcommand => ({
  name: "path",
  description: `Output the path to the ${file}`,
});

const promptSubcommand: Fig.Subcommand = {
  name: "prompt",
  description: "Execute a prompt",
  args: promptArg,
  options: promptOptions,
};

const completionSpec: Fig.Spec = {
  name: "llm",
  description: "Access Large Language Models from the command-line",
  args: promptArg,
  options: [
    help,
    { name: "--version", description: "Show the version and exit" },
    ...promptOptions,
  ],
  subcommands: [
    promptSubcommand,
    {
      name: "chat",
      description: "Hold an ongoing chat with a model",
      options: [
        system,
        modelOpt(),
        ...conversation,
        ...fragments,
        template(),
        param,
        option,
        database(),
        noStream,
        hideReasoning,
        {
          name: ["-u", "--usage"],
          description: "Show token usage after each chat turn",
        },
        key(),
        ...toolOptions,
      ],
    },
    group("keys", "Manage stored API keys for different models", [
      { name: "list", description: "List names of all stored keys" },
      pathCommand("keys.json file"),
      {
        name: "get",
        description: "Return the value of a stored key",
        args: { name: "name" },
      },
      {
        name: "set",
        description: "Save a key in the keys.json file",
        args: { name: "name" },
        options: [
          {
            name: "--value",
            description: "Value to set",
            args: { name: "value" },
          },
        ],
      },
    ]),
    group("logs", "Tools for exploring logged prompts and responses", [
      pathCommand("logs.db file"),
      {
        name: "status",
        description: "Show current status of database logging",
      },
      {
        name: "backup",
        description: "Backup your logs database to this file",
        args: { name: "path", template: "filepaths" },
      },
      { name: "on", description: "Turn on logging for all prompts" },
      { name: "off", description: "Turn off logging for all prompts" },
      {
        name: "list",
        description: "Show logged prompts and their responses",
        options: [
          {
            name: ["-n", "--count"],
            description:
              "Number of entries to show - defaults to 3, use 0 for all",
            args: { name: "count" },
          },
          hiddenPath,
          database(),
          modelOpt("Filter by model or model alias"),
          query("Search for logs matching this string", false),
          {
            name: ["-f", "--fragment"],
            description: "Filter for prompts using these fragments",
            isRepeatable: true,
            args: fragmentArg,
          },
          {
            name: ["-T", "--tool"],
            description: "Filter for prompts with results from these tools",
            isRepeatable: true,
            args: { name: "tool", generators: toolsGenerator },
          },
          {
            name: "--tools",
            description: "Filter for prompts with results from any tools",
          },
          ...schemas("JSON schema used for multiple results"),
          {
            name: ["-l", "--latest"],
            description: "Return latest results matching search query",
          },
          {
            name: "--data",
            description: "Output newline-delimited JSON data for schema",
          },
          {
            name: "--data-array",
            description: "Output JSON array of data for schema",
          },
          {
            name: "--data-key",
            description: "Return JSON objects from array in this key",
            args: { name: "key" },
          },
          {
            name: "--data-ids",
            description: "Attach corresponding IDs to JSON objects",
          },
          {
            name: ["-t", "--truncate"],
            description: "Truncate long strings in output",
          },
          {
            name: ["-s", "--short"],
            description: "Shorter YAML output with truncated prompts",
          },
          { name: ["-u", "--usage"], description: "Include token usage" },
          {
            name: ["-r", "--response"],
            description: "Just output the last response",
          },
          ...extract,
          {
            name: ["-c", "--current"],
            description: "Show logs from the current conversation",
          },
          {
            name: ["--cid", "--conversation"],
            description: "Show logs for this conversation ID",
            args: { name: "id" },
          },
          {
            name: "--id-gt",
            description: "Return responses with ID > this",
            args: { name: "id" },
          },
          {
            name: "--id-gte",
            description: "Return responses with ID >= this",
            args: { name: "id" },
          },
          json("Output logs as JSON"),
          {
            name: ["-e", "--expand"],
            description: "Expand fragments to show their content",
          },
        ],
      },
    ]),
    group("models", "Manage available models", [
      {
        name: "list",
        description: "List available models",
        options: [
          {
            name: "--options",
            description: "Show options for each model, if available",
          },
          { name: "--async", description: "List async models" },
          {
            name: "--schemas",
            description: "List models that support schemas",
          },
          { name: "--tools", description: "List models that support tools" },
          json(),
          query("Search for models matching these strings"),
          { ...modelOpt("Specific model IDs"), isRepeatable: true },
        ],
      },
      {
        name: "default",
        description: "Show or set the default model",
        args: { ...modelArg, isOptional: true },
      },
      group("options", "Manage default options for models", [
        { name: "list", description: "List default options for all models" },
        {
          name: "show",
          description: "List default options set for a specific model",
          args: modelArg,
        },
        {
          name: "set",
          description: "Set a default option for a model",
          args: [modelArg, { name: "key" }, { name: "value" }],
        },
        {
          name: "clear",
          description: "Clear default option(s) for a model",
          args: [modelArg, { name: "key", isOptional: true }],
        },
      ]),
    ]),
    group("templates", "Manage stored prompt templates", [
      { name: "list", description: "List available prompt templates" },
      {
        name: "show",
        description: "Show the specified prompt template",
        args: { name: "name" },
      },
      {
        name: "edit",
        description:
          "Edit the specified prompt template using the default $EDITOR",
        args: { name: "name" },
      },
      pathCommand("templates directory"),
      {
        name: "loaders",
        description: "Show template loaders registered by plugins",
      },
    ]),
    group("schemas", "Manage stored schemas", [
      {
        name: "list",
        description: "List stored schemas",
        options: [
          hiddenPath,
          database(),
          query("Search for schemas matching this string"),
          { name: "--full", description: "Output full schema contents" },
          json(),
          { name: "--nl", description: "Output as newline-delimited JSON" },
        ],
      },
      {
        name: "show",
        description: "Show a stored schema",
        args: { name: "schema_id", generators: schemasGenerator },
        options: [hiddenPath, database()],
      },
      {
        name: "dsl",
        description: "Convert LLM's schema DSL to a JSON schema",
        args: { name: "input" },
        options: [{ name: "--multi", description: "Wrap in an array" }],
      },
    ]),
    group("tools", "Manage tools that can be made available to LLMs", [
      {
        name: "list",
        description:
          "List available tools, optionally including tools supported by a model",
        args: {
          name: "tool_defs",
          isVariadic: true,
          isOptional: true,
          generators: toolsGenerator,
        },
        options: [
          json(),
          modelOpt("List tools supported by this model"),
          functions,
        ],
      },
    ]),
    group("aliases", "Manage model aliases", [
      {
        name: "list",
        description: "List current aliases",
        options: [json()],
      },
      {
        name: "set",
        description: "Set an alias for a model",
        args: [{ name: "alias" }, { ...modelArg, isOptional: true }],
        options: [query("Set alias for model matching these strings")],
      },
      {
        name: "remove",
        description: "Remove an alias",
        args: { name: "alias", generators: aliasesGenerator },
      },
      pathCommand("aliases.json file"),
    ]),
    group("fragments", "Manage fragments that are stored in the database", [
      {
        name: "list",
        description: "List current fragments",
        options: [
          query("Search for fragments matching these strings"),
          {
            name: "--aliases",
            description: "Show only fragments with aliases",
          },
          json(),
        ],
      },
      {
        name: "set",
        description: "Set an alias for a fragment",
        args: [{ name: "alias" }, fragmentArg],
      },
      {
        name: "show",
        description: "Display the fragment stored under an alias or hash",
        args: { name: "alias_or_hash", generators: fragmentsGenerator },
      },
      {
        name: "remove",
        description: "Remove a fragment alias",
        args: { name: "alias", generators: fragmentsGenerator },
      },
      {
        name: "loaders",
        description: "Show fragment loaders registered by plugins",
      },
    ]),
    {
      name: "plugins",
      description: "List installed plugins",
      options: [
        { name: "--all", description: "Include built-in default plugins" },
        {
          name: "--hook",
          description: "Filter for plugins that implement this hook",
          isRepeatable: true,
          args: {
            name: "hook",
            suggestions: [
              "register_commands",
              "register_models",
              "register_embedding_models",
              "register_template_loaders",
              "register_fragment_loaders",
              "register_tools",
            ],
          },
        },
      ],
    },
    {
      name: "install",
      description:
        "Install packages from PyPI into the same environment as LLM",
      args: { name: "packages", isVariadic: true, isOptional: true },
      options: [
        {
          name: ["-U", "--upgrade"],
          description: "Upgrade packages to latest version",
        },
        {
          name: ["-e", "--editable"],
          description: "Install a project in editable mode from this path",
          args: { name: "path", template: "folders" },
        },
        {
          name: "--force-reinstall",
          description:
            "Reinstall all packages even if they are already up-to-date",
        },
        { name: "--no-cache-dir", description: "Disable the cache" },
        {
          name: "--pre",
          description: "Include pre-release and development versions",
        },
      ],
    },
    {
      name: "uninstall",
      description: "Uninstall Python packages from the LLM environment",
      args: { name: "packages", isVariadic: true },
      options: [
        { name: ["-y", "--yes"], description: "Don't ask for confirmation" },
      ],
    },
    {
      name: "embed",
      description: "Embed text and store or return the result",
      args: [
        { ...collectionArg, isOptional: true },
        { name: "id", isOptional: true },
      ],
      options: [
        {
          name: ["-i", "--input"],
          description: "File to embed",
          args: { name: "path", template: "filepaths" },
        },
        embedModelOpt,
        key(),
        store,
        embedDatabase,
        {
          name: ["-c", "--content"],
          description: "Content to embed",
          args: { name: "content" },
        },
        binary(),
        ...attachments,
        {
          name: "--metadata",
          description: "JSON object metadata to store",
          args: { name: "json" },
        },
        {
          name: ["-f", "--format"],
          description: "Output format",
          args: {
            name: "format",
            suggestions: ["json", "blob", "base64", "hex"],
          },
        },
      ],
    },
    {
      name: "embed-multi",
      description:
        "Store embeddings for multiple strings at once in the specified collection",
      args: [
        collectionArg,
        { name: "input_path", isOptional: true, template: "filepaths" },
      ],
      options: [
        {
          name: "--format",
          description: "Format of input file - defaults to auto-detect",
          args: { name: "format", suggestions: ["json", "csv", "tsv", "nl"] },
        },
        {
          name: "--files",
          description:
            "Embed files in this directory - specify directory and glob pattern",
          isRepeatable: true,
          args: [{ name: "directory", template: "folders" }, { name: "glob" }],
        },
        ...attachments,
        {
          name: "--encoding",
          description: "Encodings to try when reading --files",
          isRepeatable: true,
          args: { name: "encoding" },
        },
        binary("Treat --files as binary data"),
        {
          name: "--sql",
          description: "Read input using this SQL query",
          args: { name: "sql" },
        },
        {
          name: "--attach",
          description:
            "Additional databases to attach - specify alias and file path",
          isRepeatable: true,
          args: [{ name: "alias" }, { name: "path", template: "filepaths" }],
        },
        {
          name: "--batch-size",
          description: "Batch size to use when running embeddings",
          args: { name: "size" },
        },
        {
          name: "--prefix",
          description: "Prefix to add to the IDs",
          args: { name: "prefix" },
        },
        embedModelOpt,
        key(),
        {
          name: "--prepend",
          description: "Prepend this string to all content before embedding",
          args: { name: "text" },
        },
        store,
        embedDatabase,
      ],
    },
    {
      name: "similar",
      description:
        "Return top N similar IDs from a collection using cosine similarity",
      args: [collectionArg, { name: "id", isOptional: true }],
      options: [
        {
          name: ["-i", "--input"],
          description: "File to embed for comparison",
          args: { name: "path", template: "filepaths" },
        },
        {
          name: ["-c", "--content"],
          description: "Content to embed for comparison",
          args: { name: "content" },
        },
        binary(),
        ...attachments,
        {
          name: ["-n", "--number"],
          description: "Number of results to return",
          args: { name: "number", default: "10" },
        },
        { name: ["-p", "--plain"], description: "Output in plain text format" },
        embedDatabase,
        {
          name: "--prefix",
          description: "Just IDs with this prefix",
          args: { name: "prefix" },
        },
      ],
    },
    group("embed-models", "Manage available embedding models", [
      {
        name: "list",
        description: "List available embedding models",
        options: [query("Search for embedding models matching these strings")],
      },
      {
        name: "default",
        description: "Show or set the default embedding model",
        args: { name: "model", isOptional: true },
        options: [
          {
            name: "--remove-default",
            description: "Reset to specifying no default model",
          },
        ],
      },
    ]),
    group("collections", "View and manage collections of embeddings", [
      pathCommand("embeddings database"),
      {
        name: "list",
        description: "View a list of collections",
        options: [embedDatabase, json()],
      },
      {
        name: "delete",
        description: "Delete the specified collection",
        args: collectionArg,
        options: [embedDatabase],
        isDangerous: true,
      },
    ]),
    {
      name: "openai",
      description:
        "Commands for working with OpenAI and OpenAI-compatible APIs",
      subcommands: [
        group(
          "endpoint",
          "Work with OpenAI-compatible endpoints",
          [
            {
              name: "prompt",
              description:
                "Run against an OpenAI-compatible endpoint without logging",
              args: [{ name: "url" }, promptArg],
              options: [
                modelOpt(
                  "Model ID (required unless --models or provided by template)"
                ),
                system,
                template(),
                param,
                option,
                ...schemas("JSON schema to use for multiple results"),
                ...attachments,
                ...toolOptions,
                key("API key or stored key alias to send"),
                {
                  name: ["-H", "--header"],
                  description: "Additional HTTP header",
                  isRepeatable: true,
                  args: [{ name: "name" }, { name: "value" }],
                },
                {
                  name: "--responses",
                  description:
                    "Use the Responses API instead of Chat Completions",
                },
                { name: "--chat", description: "Start an interactive chat" },
                {
                  name: "--models",
                  description: "List model IDs from the endpoint and exit",
                },
                noStream,
                hideReasoning,
              ],
            },
            {
              name: "add",
              description:
                "Save an OpenAI-compatible endpoint to extra-openai-models.yaml",
              args: { name: "url" },
              options: [
                {
                  name: ["-m", "--model"],
                  description: "Model name to send to the API",
                  isRequired: true,
                  args: { name: "model" },
                },
                {
                  name: "--id",
                  description:
                    "Model ID to use with LLM, defaults to the model name",
                  args: { name: "id" },
                },
                {
                  name: "--alias",
                  description:
                    "Alias for the model, can be used multiple times",
                  isRepeatable: true,
                  args: { name: "alias" },
                },
                key(
                  "Name of a stored key to send to the endpoint, see 'llm keys set'"
                ),
                {
                  name: ["-H", "--header"],
                  description: "Additional HTTP header",
                  isRepeatable: true,
                  args: [{ name: "name" }, { name: "value" }],
                },
                {
                  name: "--responses",
                  description:
                    "Use the Responses API instead of Chat Completions",
                },
                {
                  name: "--completion",
                  description: "Use the Completions API",
                },
                {
                  name: "--supports-tools",
                  description: "Model supports tool calling",
                },
                {
                  name: "--supports-schema",
                  description: "Model supports JSON schema output",
                },
                {
                  name: "--vision",
                  description: "Model accepts image attachments",
                },
                {
                  name: "--audio",
                  description: "Model accepts audio attachments",
                },
                {
                  name: "--reasoning",
                  description: "Model is a reasoning model",
                },
                {
                  name: "--service-tier",
                  description: "Model supports the service_tier option",
                },
                {
                  name: "--no-stream",
                  description: "Model cannot stream responses",
                },
                {
                  name: "--api-type",
                  description: "Azure OpenAI api_type",
                  args: { name: "type" },
                },
                {
                  name: "--api-version",
                  description: "Azure OpenAI api_version",
                  args: { name: "version" },
                },
                {
                  name: "--api-engine",
                  description: "Azure OpenAI api_engine",
                  args: { name: "engine" },
                },
                {
                  name: "--replace",
                  description:
                    "Replace an existing record with the same model ID",
                },
              ],
            },
            {
              name: "list",
              description: "List endpoints saved in extra-openai-models.yaml",
              options: [json()],
            },
            {
              name: "remove",
              description:
                "Remove a saved endpoint from extra-openai-models.yaml",
              args: { name: "model_id", generators: endpointsGenerator },
            },
            pathCommand("extra-openai-models.yaml file"),
          ],
          "prompt"
        ),
        {
          name: "models",
          description: "List models available to you from the OpenAI API",
          options: [json(), key("OpenAI API key")],
        },
      ],
    },
  ],
};

export default completionSpec;
