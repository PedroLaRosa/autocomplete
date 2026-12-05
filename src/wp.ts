// WP-CLI v3.0.1 (latest stable: Packagist wp-cli/wp-cli and wp-cli-bundle v3.0.1 and Homebrew wp-cli 3.0.1, 2026-12-04). Source: `wp cli cmd-dump` and `wp help` of the official wp-cli-3.0.1.phar (synopses and docblocks of every bundled command package)
// Also checked: non-bundled find-command v3.0.0, dist-archive-command v3.2.3, profile-command v3.0.0 and admin-command v3.0.1 (docblocks at those tags). Subcommand aliases (e.g. db dump, option set, theme upgrade) are listed as name arrays
// https://wp-cli.org/

// To learn more about Fig's autocomplete standard visit: https://fig.io/docs/concepts/cli-skeleton
const global_parameter_path: Fig.Option = {
  name: "--path",
  requiresSeparator: true,
  description: "Path to the WordPress files",
  args: {
    name: "path",
    template: "filepaths",
  },
};

const global_parameter_url: Fig.Option = {
  name: "--url",
  requiresSeparator: true,
  description:
    "Pretend request came from given URL. In multisite, this argument is how the target site is specified",
  args: {
    name: "url",
  },
};

const global_parameter_ssh: Fig.Option = {
  name: "--ssh",
  requiresSeparator: true,
  description:
    "Perform operation against a remote server over SSH (or a container using scheme of “docker”, “docker-compose”, “docker-compose-run”, “vagrant”)",
  args: {
    name: "options",
    suggestions: [
      { name: "scheme:" },
      { name: "user@" },
      { name: "host" },
      { name: "container" },
      { name: ":port" },
      { name: "path" },
    ],
  },
};

const global_parameter_http: Fig.Option = {
  name: "--http",
  requiresSeparator: true,
  description:
    "Perform operation against a remote WordPress installation over HTTP",
  args: {
    name: "http",
  },
};

const global_parameter_user: Fig.Option = {
  name: "--user",
  requiresSeparator: true,
  description: "Set the WordPress user",
  args: {
    name: "options",
    suggestions: [{ name: "id" }, { name: "login" }, { name: "email" }],
  },
};

const global_parameter_skip_plugins1: Fig.Option = {
  name: "--skip-plugins",
  description:
    "Skip loading all plugins, or a comma-separated list of plugins. Note: mu-plugins are still loaded",
};

const global_parameter_skip_plugins2: Fig.Option = {
  name: "--skip-plugins",
  requiresSeparator: true,
  displayName: "--skip-plugins=",
  description:
    "Skip loading all plugins, or a comma-separated list of plugins. Note: mu-plugins are still loaded",
  args: {
    name: "plugins",
  },
};

const global_parameter_skip_themes1: Fig.Option = {
  name: "--skip-themes",
  description: "Skip loading all themes, or a comma-separated list of themes",
};

const global_parameter_skip_themes2: Fig.Option = {
  name: "--skip-themes",
  requiresSeparator: true,
  displayName: "--skip-themes=",
  description: "Skip loading all themes, or a comma-separated list of themes",
  args: {
    name: "themes",
  },
};

const global_parameter_skip_packages: Fig.Option = {
  name: "--skip-packages",
  description: "Skip loading all installed packages",
};

const global_parameter_require: Fig.Option = {
  name: "--require",
  requiresSeparator: true,
  isRepeatable: true,
  description:
    "Load PHP file before running the command (may be used more than once)",
  args: {
    name: "path",
  },
};

const global_parameter_exec: Fig.Option = {
  name: "--exec",
  requiresSeparator: true,
  isRepeatable: true,
  description:
    "Execute PHP code before running the command (may be used more than once)",
  args: {
    name: "php-code",
  },
};

const global_parameter_color: Fig.Option = {
  name: "--color",
  description: "Whether to colorize the output",
};

const global_parameter_no_color: Fig.Option = {
  name: "--no-color",
  description: "Whether to colorize the output",
};

const global_parameter_debug1: Fig.Option = {
  name: "--debug",
  description:
    "Show all PHP errors and add verbosity to WP-CLI output. Built-in groups include: bootstrap, commandfactory, and help",
};

const global_parameter_debug2: Fig.Option = {
  name: "--debug",
  displayName: "--debug=",
  requiresSeparator: true,

  description:
    "Show all PHP errors and add verbosity to WP-CLI output. Built-in groups include: bootstrap, commandfactory, and help",
  args: {
    name: "group",
  },
};

const global_parameter_prompt1: Fig.Option = {
  name: "--prompt",
  description:
    "Prompt the user to enter values for all command arguments, or a subset specified as comma-separated values",
};

const global_parameter_prompt2: Fig.Option = {
  name: "--prompt",
  requiresSeparator: true,
  displayName: "--prompt=",
  description:
    "Prompt the user to enter values for all command arguments, or a subset specified as comma-separated values",
  args: {
    name: "assoc",
  },
};

const global_parameter_quiet: Fig.Option = {
  name: "--quiet",
  description: "Suppress informational messages",
};

const global_parameter_context: Fig.Option = {
  name: "--context",
  requiresSeparator: true,
  description: "Load WordPress in a given context",
  args: {
    name: "context",
    suggestions: ["cli", "admin", "auto", "frontend"],
    default: "auto",
  },
};

const global_parameter_ssh_args: Fig.Option = {
  name: "--ssh-args",
  requiresSeparator: true,
  isRepeatable: true,
  description:
    "Pass additional arguments to SSH (or other tools specified by --ssh scheme)",
  args: {
    name: "args",
  },
};

const global_parameter_alias: Fig.Option = {
  name: "--alias",
  requiresSeparator: true,
  description:
    "Name of the alias to use. Aliases can reference local WordPress installations or remote SSH connections. Aliases are defined in the wp-cli.yml file",
  args: {
    name: "name",
  },
};

const global_parameter_assume_https: Fig.Option = {
  name: "--assume-https",
  description:
    "Set $_SERVER['HTTPS'] to make WordPress treat the site as HTTPS. Use when WordPress is behind an HTTPS proxy or load balancer",
};

// Global parameters accepted by every command (`wp help` GLOBAL PARAMETERS)
const globalParameters: Fig.Option[] = [
  global_parameter_path,
  global_parameter_url,
  global_parameter_ssh,
  global_parameter_ssh_args,
  global_parameter_http,
  global_parameter_user,
  global_parameter_skip_plugins1,
  global_parameter_skip_plugins2,
  global_parameter_skip_themes1,
  global_parameter_skip_themes2,
  global_parameter_skip_packages,
  global_parameter_require,
  global_parameter_exec,
  global_parameter_color,
  global_parameter_no_color,
  global_parameter_debug1,
  global_parameter_debug2,
  global_parameter_prompt1,
  global_parameter_prompt2,
  global_parameter_quiet,
  global_parameter_context,
  global_parameter_alias,
  global_parameter_assume_https,
];

const formatOption = (
  formats: string[],
  defaultFormat?: string
): Fig.Option => ({
  name: "--format",
  requiresSeparator: true,
  description: "Render output in a particular format",
  args: { name: "format", suggestions: formats, default: defaultFormat },
});

const cacheGroupOption: Fig.Option = {
  name: "--group",
  requiresSeparator: true,
  description:
    "Method for grouping data within the cache which allows the same key to be used across groups",
  args: { name: "group", default: "default" },
};

const configFileOption: Fig.Option = {
  name: "--config-file",
  requiresSeparator: true,
  description:
    "Specify the file path to the config file. Defaults to wp-config.php in the root of the WordPress installation",
  args: { name: "path", template: "filepaths" },
};

const singleOption: Fig.Option = {
  name: "--single",
  description: "Whether to return a single value",
};

const dbDefaultsOption: Fig.Option = {
  name: "--defaults",
  description:
    "Loads the environment’s MySQL option files. Default behavior is to skip loading them to avoid failures due to misconfiguration",
};

const excludeOption = (what: string): Fig.Option => ({
  name: "--exclude",
  requiresSeparator: true,
  description: `Comma separated list of ${what} to exclude`,
  args: { name: "names" },
});

const transientNetworkOption: Fig.Option = {
  name: "--network",
  description:
    "Get the value of a network|site transient. On single site, this is a specially-named cache key. On multisite, this is a global cache (instead of local to the site)",
};

const appPasswordUserArg: Fig.Arg = {
  name: "user",
  description: "The user login, user email, or user ID",
};

const appPasswordUuidArg: Fig.Arg = {
  name: "uuid",
  description: "The universally unique ID of the application password",
};

const signupArg: Fig.Arg = {
  name: "signup",
  description:
    "The signup ID, user login, user email, or activation key of the signup",
};

const siteSlugOption: Fig.Option = {
  name: "--slug",
  requiresSeparator: true,
  description:
    "Path of the site. Subdomain on subdomain installs, directory on subdirectory installs",
  args: { name: "slug" },
};

// The below is a dummy example for git. Make sure to change the file name!
const completionSpec: Fig.Spec = {
  name: "wp",
  description: "WP-CLI is the command-line interface for WordPress",
  options: [
    {
      name: "--info",
      description: "Print information about the WP-CLI environment",
    },
    {
      name: "--version",
      description: "Print the installed WP-CLI version",
    },
  ],
  subcommands: [
    {
      name: "ability",
      description:
        "Lists, inspects, and executes abilities registered via the WordPress Abilities API",
      options: [...globalParameters],
      subcommands: [
        {
          name: "can-run",
          description: "Checks if the current user can execute an ability",
          args: {
            name: "name",
            description: "The ability name (namespace/ability-name format)",
          },
          options: [
            {
              name: "--input",
              requiresSeparator: true,
              description:
                "JSON string containing input data for permission checking",
              args: { name: "json" },
            },
          ],
        },
        {
          name: "category",
          description:
            "Lists and inspects ability categories registered via the WordPress Abilities API",
          subcommands: [
            {
              name: "exists",
              description: "Checks whether an ability category is registered",
              args: { name: "slug", description: "The category slug" },
            },
            {
              name: "get",
              description: "Gets details about a registered ability category",
              args: { name: "slug", description: "The category slug" },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole category, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists all registered ability categories",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each category",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific category fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "yaml", "count"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "exists",
          description: "Checks whether an ability is registered",
          args: {
            name: "name",
            description: "The ability name (namespace/ability-name format)",
          },
        },
        {
          name: "get",
          description: "Gets details about a registered ability",
          args: {
            name: "name",
            description: "The ability name (namespace/ability-name format)",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole ability, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: "list",
          description: "Lists all registered abilities",
          options: [
            {
              name: "--category",
              requiresSeparator: true,
              description: "Filter abilities by category slug",
              args: { name: "slug" },
            },
            {
              name: "--namespace",
              requiresSeparator: true,
              description:
                "Filter abilities by namespace prefix (e.g., 'core' for 'core/*' abilities)",
              args: { name: "prefix" },
            },
            {
              name: "--public",
              description:
                "Only list abilities flagged for client exposure. Pass --no-public to invert",
            },
            {
              name: "--show-in-rest",
              description:
                "Only list abilities exposed to the REST API. Pass --no-show-in-rest to invert",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Prints the value of a single field for each ability",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific ability fields",
              args: { name: "fields" },
            },
            formatOption(
              ["table", "csv", "json", "yaml", "count", "ids"],
              "table"
            ),
          ],
        },
        {
          name: "run",
          description: "Executes a registered ability",
          args: {
            name: "name",
            description: "The ability name (namespace/ability-name format)",
          },
          options: [
            {
              name: "--input",
              requiresSeparator: true,
              description:
                "JSON string containing input data for the ability. Use '-' to read from stdin",
              args: { name: "json" },
            },
            formatOption(["json", "yaml", "var_export"], "json"),
          ],
        },
        {
          name: "validate",
          description: "Validates input against an ability's schema",
          args: {
            name: "name",
            description: "The ability name (namespace/ability-name format)",
          },
          options: [
            {
              name: "--input",
              requiresSeparator: true,
              description: "JSON string containing input data to validate",
              args: { name: "json" },
            },
          ],
        },
      ],
    },
    {
      name: "admin",
      description: "Open /wp-admin/ in a browser",
      options: [...globalParameters],
    },
    {
      name: "ai",
      description:
        "Interacts with the WordPress AI Client for text and image generation",
      options: [...globalParameters],
      subcommands: [
        {
          name: "check",
          description: "Checks if a prompt is supported for generation",
          args: { name: "prompt", description: "The prompt to check" },
          options: [
            {
              name: "--type",
              requiresSeparator: true,
              description: "Type to check",
              args: { name: "type", suggestions: ["text", "image"] },
            },
          ],
        },
        {
          name: "generate",
          description: "Generates AI content",
          args: [
            {
              name: "type",
              description: "Type of content to generate",
              suggestions: ["text", "image"],
            },
            { name: "prompt", description: "The prompt to send to the AI" },
          ],
          options: [
            {
              name: "--model",
              requiresSeparator: true,
              description:
                'Comma-separated list of models in order of preference. Format: "provider,model" (e.g., "openai,gpt-4" or "openai,gpt-4,anthropic,claude-3")',
              args: { name: "models" },
            },
            {
              name: "--provider",
              requiresSeparator: true,
              description:
                'Specific AI provider to use (e.g., "openai", "anthropic", "google")',
              args: { name: "provider" },
            },
            {
              name: "--temperature",
              requiresSeparator: true,
              description:
                "Temperature for generation, typically between 0.0 and 1.0. Lower is more deterministic",
              args: { name: "temperature" },
            },
            {
              name: "--top-p",
              requiresSeparator: true,
              description:
                "Top-p (nucleus sampling) parameter. Value between 0.0 and 1.0",
              args: { name: "top-p" },
            },
            {
              name: "--top-k",
              requiresSeparator: true,
              description: "Top-k sampling parameter. Positive integer",
              args: { name: "top-k" },
            },
            {
              name: "--max-tokens",
              requiresSeparator: true,
              description: "Maximum number of tokens to generate",
              args: { name: "tokens" },
            },
            {
              name: "--system-instruction",
              requiresSeparator: true,
              description: "System instruction to guide the AI's behavior",
              args: { name: "instruction" },
            },
            {
              name: "--image",
              requiresSeparator: true,
              description:
                "An image to use as input for text or image generation. Can be a local file path, a URL, a data URI, or a WordPress attachment ID",
              args: { name: "image" },
            },
            {
              name: "--destination-file",
              requiresSeparator: true,
              description:
                "For image generation, path to save the generated image",
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--stdout",
              description:
                "Output the whole image using standard output (incompatible with --destination-file=)",
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Output format for text",
              args: {
                name: "format",
                suggestions: ["text", "json"],
                default: "text",
              },
            },
          ],
        },
        {
          name: "is-supported",
          description:
            "Checks whether AI features are supported in the current environment",
        },
        {
          name: "status",
          description: "Checks which AI capabilities are currently supported",
          options: [formatOption(["table", "csv", "json", "yaml"], "table")],
        },
      ],
    },
    {
      name: "block",
      description: "Manages WordPress block editor blocks and related entities",
      options: [...globalParameters],
      subcommands: [
        {
          name: "binding",
          description: "Retrieves details on registered block binding sources",
          subcommands: [
            {
              name: "get",
              description:
                "Gets details about a registered block binding source",
              args: {
                name: "name",
                description: "Binding source name (e.g., 'core/post-meta')",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole source, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists registered block binding sources",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each source",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific source fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "pattern",
          description: "Retrieves details on registered block patterns",
          subcommands: [
            {
              name: "get",
              description: "Gets details about a registered block pattern",
              args: {
                name: "name",
                description:
                  "Pattern name including namespace (e.g., 'core/query-standard-posts')",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole pattern, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists registered block patterns",
              options: [
                {
                  name: "--category",
                  requiresSeparator: true,
                  description: "Filter by pattern category",
                  args: { name: "category" },
                },
                {
                  name: "--search",
                  requiresSeparator: true,
                  description: "Search patterns by title or keywords",
                  args: { name: "search" },
                },
                {
                  name: "--inserter",
                  description: "Only show patterns visible in the inserter",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each pattern",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific pattern fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "pattern-category",
          description:
            "Retrieves details on registered block pattern categories",
          subcommands: [
            {
              name: "get",
              description:
                "Gets details about a registered block pattern category",
              args: {
                name: "name",
                description: "Category name (e.g., 'buttons', 'columns')",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole category, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists registered block pattern categories",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each category",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific category fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "style",
          description: "Retrieves details on registered block styles",
          subcommands: [
            {
              name: "get",
              description: "Gets details about a registered block style",
              args: [
                {
                  name: "block",
                  description: "Block type name (e.g., 'core/button')",
                },
                { name: "style", description: "Style name (e.g., 'outline')" },
              ],
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole style, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists registered block styles",
              options: [
                {
                  name: "--block",
                  requiresSeparator: true,
                  description:
                    "Filter by block type name (e.g., 'core/button')",
                  args: { name: "block" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each style",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific style fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "synced-pattern",
          description: "Manages synced patterns (reusable blocks)",
          subcommands: [
            {
              name: "create",
              description: "Creates a synced pattern",
              args: {
                name: "file",
                description: "Read content from file. Pass '-' for STDIN",
                isOptional: true,
                template: "filepaths",
              },
              options: [
                {
                  name: "--title",
                  requiresSeparator: true,
                  description: "The pattern title",
                  args: { name: "title" },
                },
                {
                  name: "--slug",
                  requiresSeparator: true,
                  description: "The pattern slug. Default: sanitized title",
                  args: { name: "slug" },
                },
                {
                  name: "--content",
                  requiresSeparator: true,
                  description: "The block content",
                  args: { name: "content" },
                },
                {
                  name: "--sync-status",
                  requiresSeparator: true,
                  description: "Sync status",
                  args: {
                    name: "status",
                    suggestions: ["synced", "unsynced"],
                    default: "synced",
                  },
                },
                {
                  name: "--status",
                  requiresSeparator: true,
                  description: "Post status",
                  args: { name: "status", default: "publish" },
                },
                {
                  name: "--porcelain",
                  description: "Output only the new pattern ID",
                },
              ],
            },
            {
              name: "delete",
              description: "Deletes one or more synced patterns",
              args: {
                name: "id",
                description: "One or more synced pattern IDs",
                isVariadic: true,
              },
              options: [
                {
                  name: "--force",
                  description: "Skip trash and permanently delete",
                },
              ],
            },
            {
              name: "get",
              description: "Gets details about a synced pattern",
              args: { name: "id", description: "The synced pattern ID" },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole pattern, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists synced patterns",
              options: [
                {
                  name: "--sync-status",
                  requiresSeparator: true,
                  description: "Filter by sync status",
                  args: {
                    name: "status",
                    suggestions: ["synced", "unsynced", "all"],
                    default: "all",
                  },
                },
                {
                  name: "--search",
                  requiresSeparator: true,
                  description: "Search by title",
                  args: { name: "search" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each pattern",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
            {
              name: "update",
              description: "Updates a synced pattern",
              args: [
                { name: "id", description: "The synced pattern ID" },
                {
                  name: "file",
                  description: "Read content from file. Pass '-' for STDIN",
                  isOptional: true,
                  template: "filepaths",
                },
              ],
              options: [
                {
                  name: "--title",
                  requiresSeparator: true,
                  description: "The pattern title",
                  args: { name: "title" },
                },
                {
                  name: "--content",
                  requiresSeparator: true,
                  description: "The block content",
                  args: { name: "content" },
                },
                {
                  name: "--sync-status",
                  requiresSeparator: true,
                  description: "Sync status",
                  args: { name: "status", suggestions: ["synced", "unsynced"] },
                },
              ],
            },
          ],
        },
        {
          name: "template",
          description:
            "Retrieves details on block templates and template parts",
          subcommands: [
            {
              name: "export",
              description: "Exports a block template to a file",
              args: { name: "id", description: "Template ID to export" },
              options: [
                {
                  name: "--type",
                  requiresSeparator: true,
                  description: "Template type",
                  args: {
                    name: "type",
                    suggestions: ["wp_template", "wp_template_part"],
                    default: "wp_template",
                  },
                },
                {
                  name: "--file",
                  requiresSeparator: true,
                  description:
                    "File path to export to. Parent directories will be created if needed",
                  args: { name: "file", template: "filepaths" },
                },
                {
                  name: "--dir",
                  requiresSeparator: true,
                  description:
                    "Directory to export to. Defaults to current directory. Creates directory if needed",
                  args: { name: "directory", template: "folders" },
                },
                {
                  name: "--stdout",
                  description: "Output to stdout instead of file",
                },
              ],
            },
            {
              name: "get",
              description: "Gets details about a block template",
              args: {
                name: "id",
                description:
                  "Template ID in format 'theme//slug' (e.g., 'twentytwentyfour//single')",
              },
              options: [
                {
                  name: "--type",
                  requiresSeparator: true,
                  description: "Template type",
                  args: {
                    name: "type",
                    suggestions: ["wp_template", "wp_template_part"],
                    default: "wp_template",
                  },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole template, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists block templates or template parts",
              options: [
                {
                  name: "--type",
                  requiresSeparator: true,
                  description: "Template type",
                  args: {
                    name: "type",
                    suggestions: ["wp_template", "wp_template_part"],
                    default: "wp_template",
                  },
                },
                {
                  name: "--slug",
                  requiresSeparator: true,
                  description:
                    "Filter by template slug(s). Accepts a single slug or comma-separated list",
                  args: { name: "slug" },
                },
                {
                  name: "--area",
                  requiresSeparator: true,
                  description:
                    "For template parts, filter by area (header, footer, sidebar, uncategorized)",
                  args: { name: "area" },
                },
                {
                  name: "--post-type",
                  requiresSeparator: true,
                  description: "Filter templates by post type they apply to",
                  args: { name: "post-type" },
                },
                {
                  name: "--source",
                  requiresSeparator: true,
                  description: "Filter by source (theme, plugin, custom)",
                  args: { name: "source" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each template",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific template fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "type",
          description: "Retrieves details on registered block types",
          subcommands: [
            {
              name: "exists",
              description: "Checks whether a block type is registered",
              args: {
                name: "name",
                description: "The block type name, including namespace",
              },
            },
            {
              name: "get",
              description: "Gets details about a registered block type",
              args: {
                name: "name",
                description: "Block type name (e.g., 'core/paragraph')",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole block type, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists registered block types",
              options: [
                {
                  name: "--namespace",
                  requiresSeparator: true,
                  description:
                    "Filter by block namespace (e.g., 'core', 'my-plugin')",
                  args: { name: "namespace" },
                },
                {
                  name: "--dynamic",
                  description:
                    "Only show dynamic blocks (blocks with render_callback)",
                },
                {
                  name: "--static",
                  description:
                    "Only show static blocks (blocks without render_callback)",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each block type",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific block type fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
          ],
        },
      ],
    },
    {
      name: "cache",
      description:
        "Adds, removes, fetches, and flushes the WP Object Cache object",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add",
          description: "Adds a value to the object cache",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "value",
              description: "Value to add to the key",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
            {
              name: "expiration",
              isOptional: true,
              description:
                "Define how long to keep the value, in seconds. 0 means as long as possible",
            },
          ],
        },
        {
          name: "decr",
          description: "Decrements a value in the object cache",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "offset",
              isOptional: true,
              description: "The amount by which to decrement the item’s value",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
          ],
        },
        {
          name: "delete",
          description: "Removes a value from the object cache",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
          ],
        },
        {
          name: "flush",
          description: "Flushes the object cache",
        },
        {
          name: "flush-group",
          description:
            "Removes all cache items in a group, if the object cache implementation supports it",
          args: {
            name: "group",
            description: "Cache group key",
          },
        },
        {
          name: "get",
          description: "Gets a value from the object cache",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
          ],
        },
        {
          name: "incr",
          description: "Increments a value in the object cache",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "offset",
              isOptional: true,
              description: "The amount by which to increment the item’s value",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
          ],
        },
        {
          name: "patch",
          description: "Updates a nested value from the cache",
          args: [
            {
              name: "action",
              description: "Patch action to perform",
              suggestions: ["insert", "update", "delete"],
            },
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "key-path",
              description:
                "The name(s) of the keys within the value to locate the value to patch",
              isVariadic: true,
            },
            {
              name: "value",
              description:
                "The new value. If omitted, the value is read from STDIN",
              isOptional: true,
            },
          ],
          options: [
            cacheGroupOption,
            {
              name: "--expiration",
              requiresSeparator: true,
              description:
                "Define how long to keep the value, in seconds. 0 means as long as possible",
              args: { name: "expiration", default: "0" },
            },
            formatOption(["plaintext", "json"], "plaintext"),
          ],
        },
        {
          name: "pluck",
          description: "Gets a nested value from the cache",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "key-path",
              description:
                "The name(s) of the keys within the value to locate the value to pluck",
              isVariadic: true,
            },
          ],
          options: [
            cacheGroupOption,
            formatOption(["plaintext", "json", "yaml"], "plaintext"),
          ],
        },
        {
          name: "replace",
          description:
            "Replaces a value in the object cache, if the value already exists",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "value",
              description: "Value to replace",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
            {
              name: "expiration",
              isOptional: true,
              description:
                "Define how long to keep the value, in seconds. 0 means as long as possible",
            },
          ],
        },
        {
          name: "set",
          description:
            "Sets a value to the object cache, regardless of whether it already exists",
          args: [
            {
              name: "key",
              description: "Cache key",
            },
            {
              name: "value",
              description: "Value to set on the key",
            },
            {
              name: "group",
              isOptional: true,
              description:
                "Method for grouping data within the cache which allows the same key to be used across groups",
            },
            {
              name: "expiration",
              isOptional: true,
              description:
                "Define how long to keep the value, in seconds. 0 means as long as possible",
            },
          ],
        },
        {
          name: "supports",
          description:
            "Determines whether the object cache implementation supports a particular feature",
          args: {
            name: "feature",
            description: "Name of the feature to check for",
          },
        },
        {
          name: "type",
          description: "Attempts to determine which object cache is being used",
        },
      ],
    },
    {
      name: "cap",
      description: "Adds, removes, and lists capabilities of a user role",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add",
          description: "Adds capabilities to a given role",
          args: [
            {
              name: "role",
              description: "Key for the role",
            },
            {
              name: "cap",
              isVariadic: true,
              description: "One or more capabilities to add",
            },
          ],
          options: [
            {
              name: "--grant",
              requiresSeparator: true,
              description:
                "Adds the capability as an explicit boolean value, instead of implicitly defaulting to true",
              args: {
                name: "grant",
                isOptional: true,
                suggestions: [{ name: "true" }, { name: "false" }],
              },
            },
          ],
        },
        {
          name: "list",
          description: "Lists capabilities for a given role",
          args: {
            name: "role",
            description: "Key for the role",
          },
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "list" },
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--show-grant",
              description:
                "Display all capabilities defined for a role including grant",
            },
          ],
        },
        {
          name: "remove",
          description: "Removes capabilities from a given role",
          args: [
            {
              name: "role",
              description: "Key for the role",
            },
            {
              name: "cap",
              isVariadic: true,
              description: "One or more capabilities to remove",
            },
          ],
        },
      ],
    },
    {
      name: "cli",
      description:
        "Reviews current WP-CLI info, checks for updates, or views defined aliases",
      options: [...globalParameters],
      subcommands: [
        {
          name: "alias",
          description:
            "Retrieves, sets and updates aliases for WordPress Installations",
          subcommands: [
            {
              name: "add",
              description: "Creates an alias",
              args: {
                name: "key",
                description: "Key for the alias",
              },
              options: [
                {
                  name: "--set-user",
                  requiresSeparator: true,
                  description: "Set user for alias",
                  args: { name: "user" },
                },
                {
                  name: "--set-url",
                  requiresSeparator: true,
                  description: "Set url for alias",
                  args: { name: "url" },
                },
                {
                  name: "--set-path",
                  requiresSeparator: true,
                  description: "Set path for alias",
                  args: {
                    name: "path",
                    template: "folders",
                  },
                },
                {
                  name: "--set-ssh",
                  requiresSeparator: true,
                  description: "Set ssh for alias",
                  args: { name: "ssh" },
                },
                {
                  name: "--set-http",
                  requiresSeparator: true,
                  description: "Set http for alias",
                  args: { name: "http" },
                },
                {
                  name: "--grouping",
                  requiresSeparator: true,
                  description: "For grouping multiple aliases",
                  args: { name: "grouping" },
                },
                {
                  name: "--config",
                  requiresSeparator: true,
                  description: "Config file to be considered for operations",
                  args: {
                    name: "options",
                    suggestions: [{ name: "global" }, { name: "project" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Deletes an alias",
              args: {
                name: "key",
                description: "Key for the alias",
              },
              options: [
                {
                  name: "--config",
                  requiresSeparator: true,
                  description: "Config file to be considered for operations",
                  args: {
                    name: "options",
                    suggestions: [{ name: "global" }, { name: "project" }],
                  },
                },
              ],
            },
            {
              name: "get",
              description: "Gets the value for an alias",
              args: {
                name: "key",
                description: "Key for the alias",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Get the value of a specific field",
                  args: { name: "field" },
                },
                {
                  name: "--raw",
                  description:
                    "Display alias without interpolating environment variables",
                },
              ],
            },
            {
              name: "is-group",
              description: "Check whether an alias is a group",
              args: {
                name: "key",
                description: "Key for the alias",
              },
            },
            {
              name: "list",
              description: "Lists available WP-CLI aliases",
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "yaml" },
                      { name: "json" },
                      { name: "var_export" },
                      { name: "plaintext" },
                    ],
                    default: "yaml",
                  },
                },
                {
                  name: "--raw",
                  description:
                    "Display aliases without interpolating environment variables",
                },
              ],
            },
            {
              name: "update",
              description: "Updates an alias",
              args: {
                name: "key",
                description: "Key for the alias",
              },
              options: [
                {
                  name: "--set-user",
                  requiresSeparator: true,
                  description: "Set user for alias",
                  args: { name: "user" },
                },
                {
                  name: "--set-url",
                  requiresSeparator: true,
                  description: "Set url for alias",
                  args: { name: "url" },
                },
                {
                  name: "--set-path",
                  requiresSeparator: true,
                  description: "Set path for alias",
                  args: {
                    name: "path",
                    template: "folders",
                  },
                },
                {
                  name: "--set-ssh",
                  requiresSeparator: true,
                  description: "Set ssh for alias",
                  args: { name: "ssh" },
                },
                {
                  name: "--set-http",
                  requiresSeparator: true,
                  description: "Set http for alias",
                  args: { name: "http" },
                },
                {
                  name: "--grouping",
                  requiresSeparator: true,
                  description: "For grouping multiple aliases",
                  args: { name: "grouping" },
                },
                {
                  name: "--config",
                  requiresSeparator: true,
                  description: "Config file to be considered for operations",
                  args: {
                    name: "options",
                    suggestions: [{ name: "global" }, { name: "project" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "cache",
          description: "Manages the internal WP-CLI cache",
          subcommands: [
            {
              name: "clear",
              description: "Clears the internal cache",
            },
            {
              name: "prune",
              description: "Prunes the internal cache",
            },
          ],
        },
        {
          name: "check-update",
          description:
            "Checks to see if there is a newer version of WP-CLI available",
          options: [
            {
              name: "--patch",
              description: "Only list patch updates",
            },
            {
              name: "--minor",
              description: "Only list minor updates",
            },
            {
              name: "--major",
              description: "Only list major updates",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each update",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific object fields. Defaults to version,update_type,package_url",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "cmd-dump",
          description: "Dumps the list of installed commands, as JSON",
        },
        {
          name: "completions",
          description: "Generates tab completion strings",
          options: [
            {
              name: "--line",
              isRequired: true,
              requiresSeparator: true,
              description: "The current command line to be executed",
              args: { name: "line" },
            },
            {
              name: "--point",
              isRequired: true,
              requiresSeparator: true,
              description:
                "The index to the current cursor position relative to the beginning of the command",
              args: { name: "point" },
            },
          ],
        },
        {
          name: "has-command",
          description: "Detects if a command exists",
          args: {
            name: "command_name",
            isVariadic: true,
            description: "The command",
          },
        },
        {
          name: "info",
          description: "Prints various details about the WP-CLI environment",
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [{ name: "list" }, { name: "json" }],
              },
            },
          ],
        },
        {
          name: "param-dump",
          description:
            "Dumps the list of global parameters, as JSON or in plaintext format",
          options: [
            {
              name: "--with-values",
              description: "Display current values also",
            },
            {
              name: "--format",
              requiresSeparator: true,
              description:
                "Render output in a particular format. Note: `var_export` is an alias for `plaintext`",
              args: {
                name: "options",
                suggestions: [
                  { name: "var_export" },
                  { name: "plaintext" },
                  { name: "json" },
                ],
              },
            },
          ],
        },
        {
          name: "update",
          description: "Updates WP-CLI to the latest release",
          options: [
            {
              name: "--patch",
              description: "Only perform patch updates",
            },
            {
              name: "--minor",
              description: "Only perform minor updates",
            },
            {
              name: "--major",
              description:
                "Only perform major updates, and allow crossing a major-version boundary",
            },
            {
              name: "--stable",
              description:
                "Update to the latest stable release. Skips update availability check",
            },
            {
              name: "--nightly",
              description:
                "Update to the latest built version of the main branch. Potentially unstable",
            },
            {
              name: "--yes",
              description: "Do not prompt for confirmation",
            },
            {
              name: "--insecure",
              description:
                "Retry without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
          ],
        },
        {
          name: "version",
          description: "Prints WP-CLI version",
        },
      ],
    },
    {
      name: "comment",
      description: "Creates, updates, deletes, and moderates comments",
      options: [...globalParameters],
      subcommands: [
        {
          name: "approve",
          description: "Approves a comment",
          args: {
            name: "id",
            isVariadic: true,
            description: "The IDs of the comments to approve",
          },
        },
        {
          name: "count",
          description: "Counts comments, on whole blog or on a given post",
          args: {
            name: "post-id",
            isOptional: true,
            description: "The ID of the post to count comments in",
          },
        },
        {
          name: "create",
          description: "Creates a new comment",
          options: [
            {
              name: "--comment_agent",
              requiresSeparator: true,
              description: "The HTTP user agent of the comment author",
              args: { name: "comment_agent" },
            },
            {
              name: "--comment_approved",
              requiresSeparator: true,
              description: "Whether the comment has been approved. Default 1",
              args: { name: "comment_approved" },
            },
            {
              name: "--comment_author",
              requiresSeparator: true,
              description: "The name of the author of the comment",
              args: { name: "comment_author" },
            },
            {
              name: "--comment_author_email",
              requiresSeparator: true,
              description: "The email address of the comment author",
              args: { name: "comment_author_email" },
            },
            {
              name: "--comment_author_IP",
              requiresSeparator: true,
              description: "The IP address of the comment author",
              args: { name: "comment_author_IP" },
            },
            {
              name: "--comment_author_url",
              requiresSeparator: true,
              description: "The URL address of the comment author",
              args: { name: "comment_author_url" },
            },
            {
              name: "--comment_content",
              requiresSeparator: true,
              description: "The content of the comment",
              args: { name: "comment_content" },
            },
            {
              name: "--comment_date",
              requiresSeparator: true,
              description: "The date the comment was submitted",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--comment_date_gmt",
              requiresSeparator: true,
              description:
                "The date the comment was submitted in the GMT timezone",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--comment_karma",
              requiresSeparator: true,
              description: "The karma of the comment. Default 0",
              args: { name: "comment_karma" },
            },
            {
              name: "--comment_parent",
              requiresSeparator: true,
              description: "ID of this comment's parent, if any. Default 0",
              args: { name: "comment_parent" },
            },
            {
              name: "--comment_post_ID",
              requiresSeparator: true,
              description: "ID of the post that relates to the comment, if any",
              args: { name: "comment_post_ID" },
            },
            {
              name: "--comment_type",
              requiresSeparator: true,
              description: "Comment type. Default 'comment'",
              args: { name: "comment_type" },
            },
            {
              name: "--comment_meta",
              requiresSeparator: true,
              description:
                "Array in JSON format of comment meta values keyed by their comment meta key",
              args: { name: "comment_meta" },
            },
            {
              name: "--user_id",
              requiresSeparator: true,
              description:
                "ID of the user who submitted the comment. Default 0",
              args: { name: "user_id" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Associative args for the new comment. See wp_insert_comment()",
              args: { name: "field" },
            },
            {
              name: "--porcelain",
              description: "Output just the new comment id",
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes a comment",
          args: {
            name: "id",
            isVariadic: true,
            description: "One or more IDs of comments to delete",
          },
          options: [
            {
              name: "--force",
              description: "Skip the trash bin",
            },
          ],
        },
        {
          name: "exists",
          description: "Verifies whether a comment exists",
          args: {
            name: "id",
            description: "The ID of the comment to check",
          },
        },
        {
          name: "generate",
          description: "Generates some number of new dummy comments",
          options: [
            {
              name: "--count",
              requiresSeparator: true,
              description: "How many comments to generate?",
              args: {
                name: "default",
                suggestions: [{ name: "100" }],
              },
            },
            {
              name: "--post_id",
              requiresSeparator: true,
              description: "Assign comments to a specific post",
              args: {
                name: "post-id",
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [{ name: "progress" }, { name: "ids" }],
              },
            },
          ],
        },
        {
          name: "get",
          description: "Gets the data of a single comment",
          args: {
            name: "id",
            description: "The comment to get",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole comment, returns the value of a single field",
              args: {
                name: "field",
              },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: {
                name: "fields",
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "list",
          description: "Gets a list of comments",
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description: "One or more args to pass to WP_Comment_Query",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Prints the value of a single field for each comment",
              args: {
                name: "field",
              },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: {
                name: "fields",
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "ids" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "meta",
          description:
            "Adds, updates, deletes, and lists comment custom fields",
          subcommands: [
            {
              name: "add",
              description: "Add a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to create",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value of the meta field. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "options",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Delete a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  isOptional: true,
                  description: "The name of the meta field to delete",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value to delete. If omitted, all rows with key will deleted",
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Delete all meta for the object",
                },
              ],
            },
            {
              name: "get",
              description: "Get meta field value",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
              ],
              options: [
                singleOption,
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Get value in a particular format",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "var_export" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all metadata associated with an object",
              args: {
                name: "id",
                description: "ID for the object",
              },
              options: [
                {
                  name: "--keys",
                  requiresSeparator: true,
                  description: "Limit output to metadata of specific keys",
                  args: {
                    name: "keys",
                  },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific row fields. Defaults to id,meta_key,meta_value",
                  args: {
                    name: "fields",
                  },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                      { name: "count" },
                    ],
                  },
                },
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "id" },
                      { name: "meta_key" },
                      { name: "meta_value" },
                    ],
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "options",
                    suggestions: [{ name: "asc" }, { name: "desc" }],
                  },
                },
                {
                  name: "--unserialize",
                  description: "Unserialize meta_value output",
                },
              ],
            },
            {
              name: "patch",
              description: "Update a nested value for a meta field",
              args: [
                {
                  name: "options",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "options",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Get a nested value from a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Update a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "options",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "recount",
          description:
            "Recalculates the comment_count value for one or more posts",
          args: {
            name: "id",
            isVariadic: true,
            description: "IDs for one or more posts to update",
          },
        },
        {
          name: "spam",
          description: "Marks a comment as spam",
          args: {
            name: "id",
            isVariadic: true,
            description: "The IDs of the comments to mark as spam",
          },
        },
        {
          name: "status",
          description: "Gets the status of a comment",
          args: {
            name: "id",
            description: "The ID of the comment to check",
          },
        },
        {
          name: "trash",
          description: "Trashes a comment",
          args: {
            name: "id",
            isVariadic: true,
            description: "The IDs of the comments to trash",
          },
        },
        {
          name: "unapprove",
          description: "Unapproves a comment",
          args: {
            name: "id",
            isVariadic: true,
            description: "The IDs of the comments to unapprove",
          },
        },
        {
          name: "unspam",
          description: "Unmarks a comment as spam",
          args: {
            name: "id",
            isVariadic: true,
            description: "The IDs of the comments to unmark as spam",
          },
        },
        {
          name: "untrash",
          description: "Untrashes a comment",
          args: {
            name: "id",
            isVariadic: true,
            description: "The IDs of the comments to untrash",
          },
        },
        {
          name: "update",
          description: "Updates one or more comments",
          args: {
            name: "id",
            isVariadic: true,
            description: "One or more IDs of comments to update",
          },
          options: [
            {
              name: "--comment_agent",
              requiresSeparator: true,
              description: "The HTTP user agent of the comment author",
              args: { name: "comment_agent" },
            },
            {
              name: "--comment_approved",
              requiresSeparator: true,
              description: "Whether the comment has been approved",
              args: { name: "comment_approved" },
            },
            {
              name: "--comment_author",
              requiresSeparator: true,
              description: "The name of the author of the comment",
              args: { name: "comment_author" },
            },
            {
              name: "--comment_author_email",
              requiresSeparator: true,
              description: "The email address of the comment author",
              args: { name: "comment_author_email" },
            },
            {
              name: "--comment_author_IP",
              requiresSeparator: true,
              description: "The IP address of the comment author",
              args: { name: "comment_author_IP" },
            },
            {
              name: "--comment_author_url",
              requiresSeparator: true,
              description: "The URL address of the comment author",
              args: { name: "comment_author_url" },
            },
            {
              name: "--comment_content",
              requiresSeparator: true,
              description: "The content of the comment",
              args: { name: "comment_content" },
            },
            {
              name: "--comment_date",
              requiresSeparator: true,
              description: "The date the comment was submitted",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--comment_date_gmt",
              requiresSeparator: true,
              description:
                "The date the comment was submitted in the GMT timezone. Note that wp_update_comment() always recalculates this from 'comment_date'",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--comment_karma",
              requiresSeparator: true,
              description: "The karma of the comment",
              args: { name: "comment_karma" },
            },
            {
              name: "--comment_parent",
              requiresSeparator: true,
              description: "ID of this comment's parent, if any",
              args: { name: "comment_parent" },
            },
            {
              name: "--comment_post_ID",
              requiresSeparator: true,
              description: "ID of the post that relates to the comment, if any",
              args: { name: "comment_post_ID" },
            },
            {
              name: "--comment_type",
              requiresSeparator: true,
              description: "Comment type",
              args: { name: "comment_type" },
            },
            {
              name: "--comment_meta",
              requiresSeparator: true,
              description:
                "Array in JSON format of comment meta values keyed by their comment meta key",
              args: { name: "comment_meta" },
            },
            {
              name: "--user_id",
              requiresSeparator: true,
              description: "ID of the user who submitted the comment",
              args: { name: "user_id" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "One or more fields to update. See wp_update_comment()",
            },
          ],
        },
      ],
    },
    {
      name: "config",
      description: "Generates and reads the wp-config.php file",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add",
          description:
            "Adds a new constant or variable to the wp-config.php file",
          args: [
            {
              name: "name",
              description: "Name of the wp-config.php constant or variable",
            },
            {
              name: "value",
              description:
                "Value to set the wp-config.php constant or variable to",
            },
          ],
          options: [
            {
              name: "--raw",
              description:
                "Place the value into the wp-config.php file as is, instead of as a quoted string",
            },
            {
              name: "--anchor",
              requiresSeparator: true,
              description:
                'Anchor string where additions of new values are anchored around. Defaults to "/* That\'s all, stop editing!". The special case "EOF" string uses the end of the file as the anchor',
              args: { name: "anchor" },
            },
            {
              name: "--placement",
              requiresSeparator: true,
              description:
                "Where to place the new values in relation to the anchor string",
              args: {
                name: "placement",
                suggestions: ["before", "after"],
                default: "before",
              },
            },
            {
              name: "--separator",
              requiresSeparator: true,
              description:
                "Separator string to put between an added value and its anchor string. The following escape sequences will be recognized and properly interpreted: '\\n' => newline, '\\r' => carriage return, '\\t' => tab. Defaults to a single EOL (\"\\n\" on *nix and \"\\r\\n\" on Windows)",
              args: { name: "separator" },
            },
            {
              name: "--type",
              requiresSeparator: true,
              description:
                "Type of the config value to add. Defaults to 'constant'",
              args: {
                name: "type",
                suggestions: ["constant", "variable"],
                default: "constant",
              },
            },
            {
              name: "--config-file",
              requiresSeparator: true,
              description:
                'Specify the file path to the config file to be modified. Defaults to the root of the WordPress installation and the filename "wp-config.php"',
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
        {
          name: "create",
          description: "Generates a wp-config.php file",
          options: [
            {
              name: "--dbname",
              requiresSeparator: true,
              description:
                "Set the database name. Required unless `--skip-check` is used or the SQLite integration drop-in is detected",
              args: { name: "dbname" },
            },
            {
              name: "--dbuser",
              requiresSeparator: true,
              description:
                "Set the database user. Required unless `--skip-check` is used or the SQLite integration drop-in is detected",
              args: { name: "dbuser" },
            },
            {
              name: ["--dbpass", "--db_password"],
              requiresSeparator: true,
              description: "Set the database password",
              args: { name: "dbpass" },
            },
            {
              name: "--dbhost",
              requiresSeparator: true,
              description: "Set the database host",
              args: {
                name: "default",
                suggestions: [{ name: "localhost" }],
              },
            },
            {
              name: "--dbprefix",
              requiresSeparator: true,
              description: "Set the database table prefix",
              args: {
                name: "default",
                suggestions: [{ name: "wp_" }],
              },
            },
            {
              name: "--dbcharset",
              requiresSeparator: true,
              description: "Set the database charset",
              args: {
                name: "default",
                suggestions: [{ name: "utf8" }],
              },
            },
            {
              name: "--dbcollate",
              requiresSeparator: true,
              description: "Set the database collation",
              args: { name: "dbcollate" },
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description:
                "Set the WPLANG constant. Defaults to $wp_local_package variable",
              args: { name: "locale" },
            },
            {
              name: "--extra-php",
              description:
                "If set, the command copies additional PHP code into wp-config.php from STDIN",
            },
            {
              name: "--skip-salts",
              description:
                "If set, keys and salts won’t be generated, but should instead be passed via --extra-php",
            },
            {
              name: "--skip-check",
              description: "If set, the database connection is not checked",
            },
            {
              name: "--force",
              description: "Overwrites existing files, if present",
            },
            configFileOption,
            {
              name: "--insecure",
              description:
                "Retry API download without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--ssl",
              description: "Use SSL when checking the database connection",
            },
          ],
        },
        {
          name: "delete",
          description:
            "Deletes a specific constant or variable from the wp-config.php file",
          args: {
            name: "name",
            description: "Name of the wp-config.php constant or variable",
          },
          options: [
            {
              name: "--type",
              requiresSeparator: true,
              description:
                "Type of the config value to delete. Defaults to ‘all’",
              args: {
                name: "options",
                suggestions: [
                  { name: "constant" },
                  { name: "variable" },
                  { name: "all" },
                ],
              },
            },
            configFileOption,
          ],
        },
        {
          name: "edit",
          description: "Launches system editor to edit the wp-config.php file",
          options: [configFileOption],
        },
        {
          name: "get",
          description:
            "Gets the value of a specific constant or variable defined in wp-config.php file",
          args: {
            name: "name",
            description: "Name of the wp-config.php constant or variable",
          },
          options: [
            {
              name: "--type",
              requiresSeparator: true,
              description:
                "Type of config value to retrieve. Defaults to ‘all’",
              args: {
                name: "options",
                suggestions: [
                  { name: "constant" },
                  { name: "variable" },
                  { name: "all" },
                ],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Get value in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "var_export" },
                  { name: "json" },
                  { name: "yaml" },
                  { name: "dotenv" },
                ],
              },
            },
            configFileOption,
          ],
        },
        {
          name: "has",
          description:
            "Checks whether a specific constant or variable exists in the wp-config.php file",
          args: {
            name: "name",
            description: "Name of the wp-config.php constant or variable",
          },
          options: [
            {
              name: "--type",
              requiresSeparator: true,
              description:
                "Type of the config value to check. Defaults to ‘all’",
              args: {
                name: "options",
                suggestions: [
                  { name: "constant" },
                  { name: "variable" },
                  { name: "all" },
                ],
              },
            },
            configFileOption,
          ],
        },
        {
          name: "is-true",
          description:
            "Determines whether value of a specific defined constant or variable is truthy",
          args: {
            name: "name",
            description: "Name of the wp-config.php constant or variable",
          },
          options: [
            {
              name: "--type",
              requiresSeparator: true,
              description:
                "Type of config value to retrieve. Defaults to ‘all’",
              args: {
                name: "type",
                suggestions: ["constant", "variable", "all"],
                default: "all",
              },
            },
            configFileOption,
          ],
        },
        {
          name: "list",
          description:
            "Lists variables, constants, and file includes defined in wp-config.php file",
          args: {
            name: "filter",
            isOptional: true,
            isVariadic: true,
            description: "Name or partial name to filter the list by",
          },
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                  { name: "dotenv" },
                ],
              },
            },
            {
              name: "--strict",
              description: "Enforce strict matching when a filter is provided",
            },
            configFileOption,
          ],
        },
        {
          name: "path",
          description: "Gets the path to wp-config.php file",
        },
        {
          name: "set",
          description:
            "Sets the value of a specific constant or variable defined in wp-config.php file",
          args: [
            {
              name: "name",
              description: "Name of the wp-config.php constant or variable",
            },
            {
              name: "value",
              description:
                "Value to set the wp-config.php constant or variable to",
            },
          ],
          options: [
            {
              name: "--add",
              description:
                "Add the value if it doesn’t exist yet. This is the default behavior, override with --no-add",
            },
            {
              name: "--no-add",
              description:
                "Add the value if it doesn’t exist yet. This is the default behavior, override with --no-add",
            },
            {
              name: "--raw",
              description:
                "Place the value into the wp-config.php file as is, instead of as a quoted string",
            },
            {
              name: "--anchor",
              requiresSeparator: true,
              description:
                "Anchor string where additions of new values are anchored around. Defaults to “/* That’s all, stop editing!”",
              args: { name: "anchor" },
            },
            {
              name: "--placement",
              requiresSeparator: true,
              description:
                "Where to place the new values in relation to the anchor string",
              args: {
                name: "options",
                suggestions: [{ name: "before" }, { name: "after" }],
              },
            },
            {
              name: "--separator",
              requiresSeparator: true,
              description:
                "Separator string to put between an added value and its anchor string. The following escape sequences will be recognized and properly interpreted: '\\n' => newline, '\\r' => carriage return, '\\t' => tab. Defaults to a single EOL (\"\\n\" on *nix and \"\\r\\n\" on Windows)",
              args: { name: "separator" },
            },
            {
              name: "--type",
              requiresSeparator: true,
              description: "Type of the config value to set. Defaults to ‘all’",
              args: {
                name: "options",
                suggestions: [
                  { name: "constant" },
                  { name: "variable" },
                  { name: "all" },
                ],
              },
            },
            configFileOption,
          ],
        },
        {
          name: "shuffle-salts",
          description: "Refreshes the salts defined in the wp-config.php file",
          args: {
            name: "keys",
            isOptional: true,
            isVariadic: true,
            description:
              "One ore more keys to shuffle. If none are provided, this falls back to the default WordPress Core salt keys",
          },
          options: [
            {
              name: "--force",
              description:
                "If an unknown key is requested to be shuffled, add it instead of throwing a warning",
            },
            configFileOption,
            {
              name: "--insecure",
              description:
                "Retry API download without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
          ],
        },
        {
          name: "update",
          description:
            "Updates or adds a constant or variable in the wp-config.php file",
          args: [
            {
              name: "name",
              description: "Name of the wp-config.php constant or variable",
            },
            {
              name: "value",
              description:
                "Value to set the wp-config.php constant or variable to",
            },
          ],
          options: [
            {
              name: "--raw",
              description:
                "Place the value into the wp-config.php file as is, instead of as a quoted string",
            },
            {
              name: "--anchor",
              requiresSeparator: true,
              description:
                'Anchor string where additions of new values are anchored around. Defaults to "/* That\'s all, stop editing!". The special case "EOF" string uses the end of the file as the anchor',
              args: { name: "anchor" },
            },
            {
              name: "--placement",
              requiresSeparator: true,
              description:
                "Where to place the new values in relation to the anchor string",
              args: {
                name: "placement",
                suggestions: ["before", "after"],
                default: "before",
              },
            },
            {
              name: "--separator",
              requiresSeparator: true,
              description:
                "Separator string to put between an added value and its anchor string. The following escape sequences will be recognized and properly interpreted: '\\n' => newline, '\\r' => carriage return, '\\t' => tab. Defaults to a single EOL (\"\\n\" on *nix and \"\\r\\n\" on Windows)",
              args: { name: "separator" },
            },
            {
              name: "--type",
              requiresSeparator: true,
              description:
                "Type of the config value to update. Defaults to 'all'",
              args: {
                name: "type",
                suggestions: ["constant", "variable", "all"],
                default: "all",
              },
            },
            {
              name: "--config-file",
              requiresSeparator: true,
              description:
                'Specify the file path to the config file to be modified. Defaults to the root of the WordPress installation and the filename "wp-config.php"',
              args: { name: "path", template: "filepaths" },
            },
          ],
        },
      ],
    },
    {
      name: "connectors",
      description: "Lists and retrieves information about AI connectors",
      options: [...globalParameters],
      subcommands: [
        {
          name: "get",
          description: "Gets details about a specific AI connector",
          args: {
            name: "connector",
            description: "The connector ID (e.g., openai, anthropic, google)",
          },
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Comma-separated list of fields to include in the output",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: "list",
          description: "Lists all available AI connectors",
          options: [
            {
              name: "--status",
              requiresSeparator: true,
              description: "Filter connectors by status",
              args: {
                name: "status",
                suggestions: [
                  "connected",
                  "active",
                  "installed",
                  "uninstalled",
                ],
              },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Comma-separated list of fields to include in the output",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
      ],
    },
    {
      name: "core",
      description:
        "Downloads, installs, updates, and manages a WordPress installation",
      options: [...globalParameters],
      subcommands: [
        {
          name: "check-update",
          description: "Checks for WordPress updates via Version Check API",
          options: [
            {
              name: "--minor",
              description:
                "Compare only the first two parts of the version number",
            },
            {
              name: "--major",
              description: "Compare only the first part of the version number",
            },
            {
              name: "--force-check",
              description:
                "Bypass the transient cache and force a fresh update check",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each update",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific object fields. Defaults to version,update_type,package_url",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "count" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "check-update-db",
          description: "Checks for the need for WordPress database updates",
          options: [
            {
              name: "--network",
              description: "Check databases for all sites on a network",
            },
          ],
        },
        {
          name: "download",
          description: "Downloads core WordPress files",
          args: {
            name: "download-url",
            isOptional: true,
            description:
              "Download directly from a provided URL instead of fetching the URL from the wordpress.org servers",
          },
          options: [
            {
              name: "--path",
              requiresSeparator: true,
              description:
                "Specify the path in which to install WordPress. Defaults to current directory",
              args: { name: "path", template: "folders" },
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description: "Select which language you want to download",
              args: { name: "locale" },
            },
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "Select which version you want to download. Accepts a version number, ‘latest’ or ‘nightly’",
              args: {
                name: "options",
                suggestions: [
                  { name: "<number>" },
                  { name: "latest" },
                  { name: "nightly" },
                ],
              },
            },
            {
              name: "--skip-content",
              description: "Download WP without the default themes and plugins",
            },
            {
              name: "--force",
              description: "Overwrites existing files, if present",
            },
            {
              name: "--insecure",
              description:
                "Retry download without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--extract",
              description:
                "Whether to extract the downloaded file. Defaults to true",
            },
            {
              name: "--skip-locale-check",
              description:
                "If specified, allows downloading an older version of WordPress when the requested locale is not available for the latest release",
            },
            {
              name: "--no-extract",
              description: "Keep the downloaded archive without extracting it",
            },
          ],
        },
        {
          name: "install",
          description: "Runs the standard WordPress installation process",
          options: [
            {
              name: "--url",
              isRequired: true,
              requiresSeparator: true,
              description: "The address of the new site",
              args: { name: "url" },
            },
            {
              name: "--title",
              isRequired: true,
              requiresSeparator: true,
              description: "The title of the new site",
              args: { name: "site-title" },
            },
            {
              name: "--admin_user",
              isRequired: true,
              requiresSeparator: true,
              description: "The name of the admin user",
              args: { name: "username" },
            },
            {
              name: ["--admin_password", "--admin_pass"],
              requiresSeparator: true,
              description:
                "The password for the admin user. Defaults to randomly generated string",
              args: { name: "password" },
            },
            {
              name: "--admin_email",
              isRequired: true,
              requiresSeparator: true,
              description: "The email address for the admin user",
              args: { name: "email" },
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description:
                "The locale/language for the installation (e.g. `de_DE`). Default is `en_US`",
              args: { name: "locale" },
            },
            {
              name: "--skip-email",
              description:
                "Don’t send an email notification to the new admin user",
            },
          ],
        },
        {
          name: "is-installed",
          description: "Checks if WordPress is installed",
          options: [
            {
              name: "--network",
              description: "Check if this is a multisite installation",
            },
          ],
        },
        {
          name: ["multisite-convert", "install-network"],
          description:
            "Transforms an existing single-site installation into a multisite installation",
          options: [
            {
              name: "--title",
              requiresSeparator: true,
              description: "The title of the new network",
              args: { name: "network-title" },
            },
            {
              name: "--base",
              requiresSeparator: true,
              description:
                "Base path after the domain name that each site url will start with",
              args: {
                name: "url-path",
                suggestions: [{ name: "/" }],
              },
            },
            {
              name: "--subdomains",
              description:
                "If passed, the network will use subdomains, instead of subdirectories. Doesn’t work with ‘localhost’",
            },
            {
              name: "--skip-config",
              description: "Don’t add multisite constants to wp-config.php",
            },
          ],
        },
        {
          name: "multisite-install",
          description: "Installs WordPress multisite from scratch",
          options: [
            {
              name: "--url",
              requiresSeparator: true,
              description: "The address of the new site",
              args: { name: "url" },
            },
            {
              name: "--base",
              requiresSeparator: true,
              description:
                "Base path after the domain name that each site url will start with",
              args: {
                name: "url-path",
                suggestions: [{ name: "/" }],
              },
            },
            {
              name: "--subdomains",
              description:
                "If passed, the network will use subdomains, instead of subdirectories. Doesn’t work with ‘localhost’",
            },
            {
              name: "--title",
              isRequired: true,
              requiresSeparator: true,
              description: "The title of the new site",
              args: { name: "site-title" },
            },
            {
              name: "--admin_user",
              isRequired: true,
              requiresSeparator: true,
              description: "The name of the admin user",
              args: {
                name: "username",
                suggestions: [{ name: "admin" }],
              },
            },
            {
              name: "--admin_password",
              requiresSeparator: true,
              description:
                "The password for the admin user. Defaults to randomly generated string",
              args: { name: "password" },
            },
            {
              name: "--admin_email",
              isRequired: true,
              requiresSeparator: true,
              description: "The email address for the admin user",
              args: { name: "email" },
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description:
                "The locale/language for the installation (e.g. `de_DE`). Default is `en_US`",
              args: { name: "locale" },
            },
            {
              name: "--skip-email",
              description:
                "Don’t send an email notification to the new admin user",
            },
            {
              name: "--skip-config",
              description: "Don’t add multisite constants to wp-config.php",
            },
          ],
        },
        {
          name: ["update", "upgrade"],
          description: "Updates WordPress to a newer version",
          args: {
            name: "zip",
            isOptional: true,
            template: "filepaths",
            description:
              "Path to zip file to use, instead of downloading from wordpress.org",
          },
          options: [
            {
              name: "--minor",
              description:
                "Only perform updates for minor releases (e.g. update from WP 4.3 to 4.3.3 instead of 4.4.2)",
            },
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "Update to a specific version, instead of to the latest version. Alternatively accepts ‘nightly’",
              args: { name: "version" },
            },
            {
              name: "--force",
              description:
                "Update even when installed WP version is greater than the requested version",
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description: "Select which language you want to download",
              args: { name: "locale" },
            },
            formatOption(["table", "csv", "json"]),
            {
              name: "--insecure",
              description:
                "Retry download without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
          ],
        },
        {
          name: "update-db",
          description: "Runs the WordPress database update procedure",
          options: [
            {
              name: "--network",
              description: "Update databases for all sites on a network",
            },
            {
              name: "--dry-run",
              description:
                "Compare database versions without performing the update",
            },
          ],
        },
        {
          name: "verify-checksums",
          description:
            "Verifies WordPress files against WordPress.org’s checksums",
          options: [
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "Verify checksums against a specific version of WordPress",
              args: { name: "version" },
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description:
                "Verify checksums against a specific locale of WordPress",
              args: { name: "locale" },
            },
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--include-root",
              description:
                "Verify all files and folders in the root directory, and warn if any non-WordPress items are found",
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                "Exclude specific files from the checksum verification. Provide a comma-separated list of file paths",
              args: { name: "files" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description:
                "Render output in a specific format. When provided, messages are displayed in the chosen format",
              args: {
                name: "format",
                suggestions: ["plain", "table", "json", "csv", "yaml", "count"],
                default: "plain",
              },
            },
          ],
        },
        {
          name: "version",
          description: "Displays the WordPress version",
          options: [
            {
              name: "--extra",
              description: "Show extended version information",
            },
          ],
        },
      ],
    },
    {
      name: "cron",
      description:
        "Tests, runs, and deletes WP-Cron events; manages WP-Cron schedules",
      options: [...globalParameters],
      subcommands: [
        {
          name: "event",
          description: "Schedules, runs, and deletes WP-Cron events",
          subcommands: [
            {
              name: "delete",
              description:
                "Deletes all scheduled cron events for the given hook",
              args: {
                name: "hook",
                description: "One or more hooks to delete",
                isOptional: true,
                isVariadic: true,
              },
              options: [
                {
                  name: "--due-now",
                  description: "Delete all hooks due right now",
                },
                excludeOption("hooks"),
                {
                  name: "--all",
                  description: "Delete all hooks",
                },
                {
                  name: "--match-args",
                  requiresSeparator: true,
                  description:
                    'Only delete events whose arguments match the given JSON-encoded array or scalar value. Argument types must match exactly (for example, `["123"]` vs `[123]`). Requires exactly one hook name',
                  args: { name: "args" },
                },
              ],
            },
            {
              name: "list",
              description: "Lists scheduled cron events",
              options: [
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific object fields",
                  args: { name: "fields" },
                },
                {
                  name: "--field=value",
                  insertValue: "--",
                  description: "Filter by one or more fields",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each term",
                  args: { name: "field" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "ids" },
                      { name: "json" },
                      { name: "count" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "run",
              description:
                "Runs the next scheduled cron event for the given hook",
              args: {
                name: "hook",
                isOptional: true,
                isVariadic: true,
                description: "One or more hooks to run",
              },
              options: [
                {
                  name: "--due-now",
                  description:
                    "Run all hooks due right now. Respects the doing_cron transient to prevent overlapping runs",
                },
                excludeOption("hooks"),
                {
                  name: "--all",
                  description: "Run all hooks",
                },
                {
                  name: "--network",
                  description:
                    "Run hooks across all sites in a multisite installation",
                },
              ],
            },
            {
              name: "schedule",
              description: "Schedules a new cron event",
              args: [
                {
                  name: "hook",
                  description: "The hook name",
                },
                {
                  name: "next-run",
                  isOptional: true,
                  description:
                    "A Unix timestamp or an English textual datetime description compatible with strtotime(). Defaults to now",
                },
                {
                  name: "recurrence",
                  isOptional: true,
                  description:
                    "How often the event should recur. See wp cron schedule list for available schedule names. Defaults to no recurrence",
                },
              ],
              options: [
                {
                  name: "--field=value",
                  insertValue: "--",
                  description:
                    "Arguments to pass to the hook for the event. <field> should be a numeric key, not a string",
                },
              ],
            },
            {
              name: "unschedule",
              description: "Unschedules all cron events for a given hook",
              args: {
                name: "hook",
                description:
                  "Name of the hook for which all events should be unscheduled",
              },
            },
          ],
        },
        {
          name: "schedule",
          description: "Gets WP-Cron schedules",
          subcommands: [
            {
              name: "list",
              description: "List available cron schedules",
              options: [
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific object fields",
                  args: { name: "fields" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each schedule",
                  args: { name: "field" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "options",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "ids" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "test",
          description:
            "Tests the WP Cron spawning system and reports back its status",
        },
      ],
    },
    {
      name: "db",
      description:
        "Performs basic database operations using credentials stored in wp-config.php",
      options: [...globalParameters],
      subcommands: [
        {
          name: "check",
          description: "Checks the current status of the database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description:
                "Username to pass to mysqlcheck. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description:
                "Password to pass to mysqlcheck. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysqlcheck. Refer to mysqlcheck docs",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "clean",
          description:
            "Removes all tables with `$table_prefix` from the database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description:
                "Username to pass to mysqlcheck. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description:
                "Password to pass to mysqlcheck. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            {
              name: "--yes",
              description: "Answer yes to the confirmation message",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: ["cli", "connect"],
          description:
            "Opens a MySQL console using credentials from wp-config.php",
          options: [
            {
              name: "--database",
              requiresSeparator: true,
              description: "Use a specific database. Defaults to DB_NAME",
              args: { name: "database" },
            },
            {
              name: "--default-character-set",
              requiresSeparator: true,
              description:
                "Use a specific character set. Defaults to DB_CHARSET when defined",
              args: { name: "character-set" },
            },
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysql. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description: "Password to pass to mysql. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysql. Refer to mysql docs",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "columns",
          description: "Displays information about a given table",
          args: {
            name: "table",
            description: "Name of the database table",
          },
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "create",
          description: "Creates a new database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysql. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description: "Password to pass to mysql. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "drop",
          description: "Deletes the existing database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysql. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description: "Password to pass to mysql. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            {
              name: "--yes",
              description: "Answer yes to the confirmation message",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: ["export", "dump"],
          description: "Exports the database to a file or to STDOUT",
          args: {
            name: "file",
            isOptional: true,
            description:
              "The name of the SQL file to export. If ‘-‘, then outputs to STDOUT. If omitted, it will be ‘{dbname}-{Y-m-d}-{random-hash}.sql’",
          },
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysqldump. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description:
                "Password to pass to mysqldump. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysqldump. Refer to mysqldump docs",
            },
            {
              name: "--tables",
              requiresSeparator: true,
              description:
                "The comma separated list of specific tables to export. Excluding this parameter will export all tables in the database",
              args: { name: "tables" },
            },
            {
              name: "--exclude_tables",
              requiresSeparator: true,
              description:
                "The comma separated list of specific tables that should be skipped from exporting. Excluding this parameter will export all tables in the database",
              args: { name: "tables" },
            },
            {
              name: "--exclude_tables_data",
              requiresSeparator: true,
              description:
                "The comma separated list of specific tables for which only the structure will be exported. Excluding this parameter will export data for all tables in the export. Requires a dump client that supports --ignore-table-data (mariadb-dump from MariaDB 10.1.45, 10.2.32, 10.3.23, 10.4.13, 10.5.3 or later); MySQL's mysqldump does not. Cannot be combined with --tables",
              args: { name: "tables" },
            },
            {
              name: "--include-tablespaces",
              description:
                "Skips adding the default --no-tablespaces option to mysqldump",
            },
            {
              name: "--porcelain",
              description: "Output filename for the exported database",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "import",
          description: "Imports a database from a file or from STDIN",
          args: {
            name: "file",
            isOptional: true,
            description:
              "The name of the SQL file to import. If ‘-‘, then reads from STDIN. If omitted, it will look for ‘{dbname}.sql’",
          },
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysql. Defaults to DB_USER",
              args: {
                name: "value",
                suggestions: [{ name: "DB_USER" }],
              },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description: "Password to pass to mysql. Defaults to DB_PASSWORD",
              args: {
                name: "value",
                suggestions: [{ name: "DB_PASSWORD" }],
              },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysql. Refer to mysql binary docs",
            },
            {
              name: "--skip-optimization",
              description:
                "Do not disable unique checks and foreign key checks during import",
            },
            {
              name: "--skip-sql-mode-compat",
              description:
                "Do not adapt the session SQL mode for WordPress compatibility. By default, `wp db import` strips the SQL modes that WordPress Core disables (such as `STRICT_TRANS_TABLES` and `NO_ZERO_DATE`) so that dumps containing legacy values like `0000-00-00` import cleanly. Pass this flag to import under the server's own SQL modes instead",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "optimize",
          description: "Optimizes the database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description:
                "Username to pass to mysqlcheck. Defaults to DB_USER",
              args: {
                name: "value",
                suggestions: [{ name: "DB_USER" }],
              },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description:
                "Password to pass to mysqlcheck. Defaults to DB_PASSWORD",
              args: {
                name: "value",
                suggestions: [{ name: "DB_PASSWORD" }],
              },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysqldump. Refer to mysqldump docs",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "prefix",
          description: "Displays the database table prefix",
        },
        {
          name: "query",
          description: "Executes a SQL query against the database",
          args: {
            name: "sql",
            isOptional: true,
            description:
              "A SQL query. If not passed, will try to read from STDIN",
          },
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysql. Defaults to DB_USER",
              args: {
                name: "value",
                suggestions: [{ name: "DB_USER" }],
              },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description: "Password to pass to mysql. Defaults to DB_PASSWORD",
              args: {
                name: "value",
                suggestions: [{ name: "DB_PASSWORD" }],
              },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysql. Refer to mysql docs",
            },
            dbDefaultsOption,
            {
              name: "--skip-sql-mode-compat",
              description:
                "Run the query under the server's own SQL modes instead of adapting them to be WordPress-compatible. By default, the incompatible modes that WordPress disables in `wpdb` (such as `NO_ZERO_DATE` and `STRICT_TRANS_TABLES`) are stripped for the session, so statements against WordPress's zero-date schema behave the same as they do in WordPress itself",
            },
          ],
        },
        {
          name: "repair",
          description: "Repairs the database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description:
                "Username to pass to mysqlcheck. Defaults to DB_USER",
              args: {
                name: "value",
                suggestions: [{ name: "DB_USER" }],
              },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description:
                "Password to pass to mysqlcheck. Defaults to DB_PASSWORD",
              args: {
                name: "value",
                suggestions: [{ name: "DB_PASSWORD" }],
              },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Extra arguments to pass to mysqlcheck. Refer to mysqlcheck docs",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "reset",
          description: "Removes all tables from the database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description: "Username to pass to mysql. Defaults to DB_USER",
              args: {
                name: "value",
                suggestions: [{ name: "DB_USER" }],
              },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description: "Password to pass to mysql. Defaults to DB_PASSWORD",
              args: {
                name: "value",
                suggestions: [{ name: "DB_PASSWORD" }],
              },
            },
            {
              name: "--yes",
              description: "Answer yes to the confirmation message",
            },
            dbDefaultsOption,
          ],
        },
        {
          name: "search",
          description: "Finds a string in the database",
          args: [
            {
              name: "search",
              description:
                "String to search for. The search is case-insensitive by default",
            },
            {
              name: "tables",
              isOptional: true,
              isVariadic: true,
              description:
                "One or more tables to search through for the string",
            },
          ],
          options: [
            {
              name: "--network",
              description:
                "Search through all the tables registered to $wpdb in a multisite install",
            },
            {
              name: "--all-tables-with-prefix",
              description:
                "Search through all tables that match the registered table prefix, even if not registered on $wpdb. On one hand, sometimes plugins use tables without registering them to $wpdb. On another hand, this could return tables you don’t expect. Overrides --network",
            },
            {
              name: "--all-tables",
              description:
                "Search through ALL tables in the database, regardless of the prefix, and even if not registered on $wpdb. Overrides --network and --all-tables-with-prefix",
            },
            {
              name: "--before_context",
              requiresSeparator: true,
              description: "Number of characters to display before the match",
              args: {
                name: "num",
                suggestions: [{ name: "40" }],
              },
            },
            {
              name: "--after_context",
              requiresSeparator: true,
              description: "Number of characters to display after the match",
              args: {
                name: "num",
                suggestions: [{ name: "40" }],
              },
            },
            {
              name: "--regex",
              description:
                "Runs the search as a regular expression (without delimiters). The search becomes case-sensitive (i.e. no PCRE flags are added). Delimiters must be escaped if they occur in the expression. Because the search is run on individual columns, you can use the ^ and $ tokens to mark the start and end of a match, respectively",
            },
            {
              name: "--regex-flags",
              requiresSeparator: true,
              description:
                "Pass PCRE modifiers to the regex search (e.g. ‘i’ for case-insensitivity)",
              args: { name: "regex-flags" },
            },
            {
              name: "--regex-delimiter",
              requiresSeparator: true,
              description:
                "The delimiter to use for the regex. It must be escaped if it appears in the search string. The default value is the result of chr(1)",
              args: { name: "regex-delimiter" },
            },
            {
              name: "--table_column_once",
              description:
                "Output the ‘table:column’ line once before all matching row lines in the table column rather than before each matching row",
            },
            {
              name: "--one_line",
              description:
                "Place the ‘table:column’ output on the same line as the row id and match (‘table:column:id:match’). Overrides --table_column_once",
            },
            {
              name: "--matches_only",
              description:
                "Only output the string matches (including context). No ‘table:column’s or row ids are outputted",
            },
            {
              name: "--stats",
              description:
                "Output stats on the number of matches found, time taken, tables/columns/rows searched, tables skipped",
            },
            {
              name: "--table_column_color",
              requiresSeparator: true,
              description:
                "Percent color code to use for the ‘table:column’ output. For a list of available percent color codes, see below. Default ‘%G’ (bright green)",
              args: { name: "table_column_color" },
            },
            {
              name: "--id_color",
              requiresSeparator: true,
              description:
                "Percent color code to use for the row id output. For a list of available percent color codes, see below. Default ‘%Y’ (bright yellow)",
              args: { name: "id_color" },
            },
            {
              name: "--match_color",
              requiresSeparator: true,
              description:
                "Percent color code to use for the match (unless both before and after context are 0, when no color code is used). For a list of available percent color codes, see below. Default ‘%3%k’ (black on a mustard background)",
              args: { name: "match_color" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Get a specific subset of the fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml", "ids", "count"]),
          ],
        },
        {
          name: "size",
          description: "Displays the database name and size",
          options: [
            {
              name: "--size_format",
              requiresSeparator: true,
              description: "Display the database size only, as a bare number",
              args: {
                name: "format",
                suggestions: [
                  { name: "b" },
                  { name: "kb" },
                  { name: "mb" },
                  { name: "gb" },
                  { name: "tb" },
                  { name: "B" },
                  { name: "KB" },
                  { name: "KiB" },
                  { name: "MB" },
                  { name: "MiB" },
                  { name: "GB" },
                  { name: "GiB" },
                  { name: "TB" },
                  { name: "TiB" },
                ],
              },
            },
            {
              name: "--tables",
              description:
                "Display each table name and size instead of the database size",
            },
            {
              name: "--human-readable",
              description: "Display database sizes in human readable formats",
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Get a specific subset of the fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--scope",
              requiresSeparator: true,
              description:
                "Can be all, global, ms_global, blog, or old tables. Defaults to all",
              args: {
                name: "scope",
                suggestions: ["all", "global", "ms_global", "blog", "old"],
                default: "all",
              },
            },
            {
              name: "--network",
              description: "List all the tables in a multisite install",
            },
            {
              name: "--all-tables-with-prefix",
              description:
                "List all tables that match the table prefix even if not registered on $wpdb. Overrides --network",
            },
            {
              name: "--all-tables",
              description:
                "List all tables in the database, regardless of the prefix, and even if not registered on $wpdb. Overrides --all-tables-with-prefix",
            },
            {
              name: "--decimals",
              requiresSeparator: true,
              description:
                "Number of digits after decimal point. Defaults to 0, or 2 when using --human-readable",
              args: { name: "decimals" },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Ascending or Descending order",
              args: { name: "order", suggestions: ["asc", "desc"] },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Order by fields",
              args: { name: "orderby", suggestions: ["name", "size"] },
            },
          ],
        },
        {
          name: "status",
          description: "Displays an overview of the database",
          options: [
            {
              name: "--dbuser",
              requiresSeparator: true,
              description:
                "Username to pass to mysql and mysqlcheck. Defaults to DB_USER",
              args: { name: "value" },
            },
            {
              name: "--dbpass",
              requiresSeparator: true,
              description:
                "Password to pass to mysql and mysqlcheck. Defaults to DB_PASSWORD",
              args: { name: "value" },
            },
            {
              name: "--skip-check",
              description:
                "Don't run `mysqlcheck`, which reads every table and can take a while on large databases",
            },
            {
              name: "--format",
              requiresSeparator: true,
              description:
                "Render output in a particular format. The JSON output lists the total size in bytes",
              args: {
                name: "format",
                suggestions: ["list", "json"],
                default: "list",
              },
            },
            {
              name: "--defaults",
              description:
                "Loads the environment's MySQL option files. Default behavior is to skip loading them to avoid failures due to misconfiguration",
            },
          ],
        },
        {
          name: "tables",
          description: "Lists the database tables",
          args: {
            name: "table",
            isOptional: true,
            isVariadic: true,
            description:
              "List tables based on wildcard search, e.g. ‘wp_*_options’ or ‘wp_post?’",
          },
          options: [
            {
              name: "--scope",
              requiresSeparator: true,
              description: "List tables based on the scope",
              args: {
                name: "scope",
                suggestions: ["all", "blog", "global", "ms_global", "old"],
                default: "all",
              },
            },
            {
              name: "--network",
              description: "List all the tables in a multisite install",
            },
            {
              name: "--all-tables-with-prefix",
              description:
                "List all tables that match the table prefix even if not registered on $wpdb. Overrides --network",
            },
            {
              name: "--all-tables",
              description:
                "List all tables in the database, regardless of the prefix, and even if not registered on $wpdb. Overrides --all-tables-with-prefix",
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "options",
                suggestions: [{ name: "list" }, { name: "csv" }],
              },
            },
          ],
        },
        {
          name: "users",
          description: "Manages MySQL and MariaDB user accounts",
          subcommands: [
            {
              name: "create",
              description: "Creates a database user",
              args: [
                { name: "username", description: "Name of the user to create" },
                {
                  name: "host",
                  description:
                    "Host the user is allowed to connect from. Use `%` for any host",
                  isOptional: true,
                },
              ],
              options: [
                {
                  name: "--password",
                  requiresSeparator: true,
                  description:
                    "Password for the new user. If omitted, it is read from STDIN when input is piped, and prompted for otherwise. Avoid passing it here on shared systems, as it ends up in the shell history",
                  args: { name: "password" },
                },
                {
                  name: "--grant-privileges",
                  description:
                    "Grant the new user all privileges on the WordPress database (DB_NAME)",
                },
                {
                  name: "--dbuser",
                  requiresSeparator: true,
                  description:
                    "Username to connect as. Needs the `CREATE USER` privilege. Defaults to DB_USER",
                  args: { name: "value" },
                },
                {
                  name: "--dbpass",
                  requiresSeparator: true,
                  description:
                    "Password to connect with. Defaults to DB_PASSWORD",
                  args: { name: "value" },
                },
                {
                  name: "--defaults",
                  description:
                    "Loads the environment's MySQL option files. Default behavior is to skip loading them to avoid failures due to misconfiguration",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "dist-archive",
      description:
        "Create a distribution archive based on a project’s .distignore file",
      args: [
        {
          name: "path",
          description: "Path to the project that includes a .distignore file",
          template: "folders",
        },
        {
          name: "target",
          isOptional: true,
          template: "filepaths",
          description:
            "Path and file name for the distribution archive. Defaults to project directory name plus version, if discoverable",
        },
      ],
      options: [
        {
          name: "--create-target-dir",
          description: "Automatically create the target directory as needed",
        },
        {
          name: "--format",
          requiresSeparator: true,
          description: "Choose the format for the archive",
          args: {
            name: "options",
            suggestions: [{ name: "zip" }, { name: "targz" }],
          },
        },
        {
          name: "--force",
          description:
            "Forces overwriting of the archive file if it already exists",
        },
        {
          name: "--plugin-dirname",
          requiresSeparator: true,
          description:
            "Set the archive extract directory name. Defaults to project directory name",
          args: { name: "plugin-slug" },
        },
        {
          name: "--filename-format",
          requiresSeparator: true,
          description:
            "Use a custom format for archive filename. Available substitutions: {name}, {version}. Ignored if <target> is provided or the version cannot be determined",
          args: { name: "filename-format", default: "{name}.{version}" },
        },
        ...globalParameters,
      ],
    },
    {
      name: "embed",
      description: "Inspects oEmbed providers, clears embed cache, and more",
      options: [...globalParameters],
      subcommands: [
        {
          name: "cache",
          description: "Finds, triggers, and deletes oEmbed caches",
          subcommands: [
            {
              name: "clear",
              description: "Deletes all oEmbed caches for a given post",
              args: {
                name: "post_id",
                description: "ID of the post to clear the cache for",
              },
            },
            {
              name: "find",
              description: "Finds an oEmbed cache post ID for a given URL",
              args: {
                name: "url",
                description: "URL to retrieve oEmbed data for",
              },
              options: [
                {
                  name: "--width",
                  requiresSeparator: true,
                  description:
                    "Width of the embed in pixels. Part of cache key so must match. Defaults to content_width if set else 500px, so is theme and context dependent",
                  args: { name: "width" },
                },
                {
                  name: "--height",
                  requiresSeparator: true,
                  description:
                    "Height of the embed in pixels. Part of cache key so must match. Defaults to 1.5 * default width (content_width or 500px), to a maximum of 1000px",
                  args: { name: "height" },
                },
                {
                  name: "--discover",
                  description:
                    "Whether to search with the discover attribute set or not. Part of cache key so must match. If not given, will search with attribute: unset, ‘1’, ‘0’, returning first",
                },
              ],
            },
            {
              name: "trigger",
              description:
                "Triggers the caching of all oEmbed results for a given post",
              args: {
                name: "post_id",
                description: "ID of the post to do the caching for",
              },
            },
          ],
        },
        {
          name: "fetch",
          description: "Attempts to convert a URL into embed HTML",
          args: {
            name: "url",
            description: "URL to retrieve oEmbed data for",
          },
          options: [
            {
              name: "--width",
              requiresSeparator: true,
              description: "Width of the embed in pixels",
              args: { name: "width" },
            },
            {
              name: "--height",
              requiresSeparator: true,
              description: "Height of the embed in pixels",
              args: { name: "height" },
            },
            {
              name: "--post-id",
              requiresSeparator: true,
              description: "Cache oEmbed response for a given post",
              args: { name: "id" },
            },
            {
              name: "--discover",
              description: "Enable oEmbed discovery. Defaults to true",
            },
            {
              name: "--skip-cache",
              description:
                "Ignore already cached oEmbed responses. Has no effect if using the ‘raw’ option, which doesn’t use the cache",
            },
            {
              name: "--skip-sanitization",
              description:
                "Remove the filter that WordPress from 4.4 onwards uses to sanitize oEmbed responses. Has no effect if using the ‘raw’ option, which by-passes sanitization",
            },
            {
              name: "--do-shortcode",
              description:
                "If the URL is handled by a registered embed handler and returns a shortcode, do shortcode and return result. Has no effect if using the ‘raw’ option, which by-passes handlers",
            },
            {
              name: "--limit-response-size",
              requiresSeparator: true,
              description:
                "Limit the size of the resulting HTML when using discovery. Default 150 KB (the standard WordPress limit). Not compatible with ‘no-discover’",
              args: { name: "size" },
            },
            {
              name: "--raw",
              description:
                "Return the raw oEmbed response instead of the resulting HTML. Ignores the cache and does not sanitize responses or use registered embed handlers",
            },
            {
              name: "--raw-format",
              requiresSeparator: true,
              description:
                "Render raw oEmbed data in a particular format. Defaults to json. Can only be specified in conjunction with the ‘raw’ option",
              args: {
                name: "json|xml",
                suggestions: [{ name: "json" }, { name: "xml" }],
              },
            },
          ],
        },
        {
          name: "handler",
          description: "Retrieves embed handlers",
          subcommands: [
            {
              name: "list",
              description: "Lists all available embed handlers",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Display the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "provider",
          description: "Retrieves oEmbed providers",
          subcommands: [
            {
              name: "list",
              description: "Lists all available oEmbed providers",
              options: [
                {
                  name: "--force-regex",
                  description:
                    "Turn the asterisk-type provider URLs into regexes",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Display the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                    ],
                  },
                },
              ],
            },
            {
              name: "match",
              description: "Gets the matching provider for a given URL",
              args: {
                name: "url",
                description: "URL to retrieve provider for",
              },
              options: [
                {
                  name: "--discover",
                  description:
                    "Whether to use oEmbed discovery or not. Defaults to true",
                },
                {
                  name: "--limit-response-size",
                  requiresSeparator: true,
                  description:
                    "Limit the size of the resulting HTML when using discovery. Default 150 KB (the standard WordPress limit). Not compatible with ‘no-discover’",
                  args: { name: "size" },
                },
                {
                  name: "--link-type",
                  requiresSeparator: true,
                  description:
                    "Whether to accept only a certain link type when using discovery. Defaults to any (json or xml), preferring json. Not compatible with ‘no-discover’",
                  args: {
                    name: "json|xml",
                    suggestions: [{ name: "json" }, { name: "xml" }],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "eval",
      description: "Executes arbitrary PHP code",
      args: {
        name: "php-code",
        description: "The code to execute, as a string",
      },
      options: [
        {
          name: "--skip-wordpress",
          description: "Execute code without loading WordPress",
        },
        {
          name: "--hook",
          requiresSeparator: true,
          description: "Execute code after a specific WordPress hook has fired",
          args: { name: "hook" },
        },
        ...globalParameters,
      ],
    },
    {
      name: "eval-file",
      description: "Loads and executes a PHP file",
      args: [
        {
          name: "file",
          description:
            "The path to the PHP file to execute. Use ‘-‘ to run code from STDIN",
        },
        {
          name: "arg",
          isOptional: true,
          isVariadic: true,
          description:
            "One or more positional arguments to pass to the file. They are placed in the $args variable",
        },
      ],
      options: [
        {
          name: "--skip-wordpress",
          description: "Load and execute file without loading WordPress",
        },
        {
          name: "--use-include",
          description:
            "Process the provided file via include instead of evaluating its contents",
        },
        {
          name: "--hook",
          requiresSeparator: true,
          description: "Execute file after a specific WordPress hook has fired",
          args: { name: "hook" },
        },
        ...globalParameters,
      ],
    },
    {
      name: "export",
      description: "Exports WordPress content to a WXR file",
      options: [
        {
          name: "--dir",
          requiresSeparator: true,
          description:
            "Full path to directory where WXR export files should be stored. Defaults to current working directory",
          args: { name: "dirname", template: "folders" },
        },
        {
          name: "--stdout",
          description:
            "Output the whole XML using standard output (incompatible with --dir=)",
        },
        {
          name: "--skip_comments",
          description: "Don’t include comments in the WXR export file",
        },
        {
          name: "--skip_authors",
          description: "Don't include authors in the WXR export file",
        },
        {
          name: "--skip_terms",
          description:
            "Don't include terms (categories, tags, custom taxonomy terms and nav menu terms) in the WXR export file",
        },
        {
          name: "--include_once",
          requiresSeparator: true,
          description:
            "Include specified export section only in the first export file. Separate multiple sections with a comma",
          args: {
            name: "before_posts",
            suggestions: [
              "categories",
              "tags",
              "nav_menu_items",
              "custom_taxonomies_terms",
            ],
          },
        },
        {
          name: "--allow_orphan_terms",
          description:
            "Export orphaned terms with `parent=0`, instead of throwing an exception",
        },
        {
          name: "--max_file_size",
          requiresSeparator: true,
          description:
            "A single export file should have this many megabytes. -1 for unlimited",
          args: {
            name: "MB",
            suggestions: [{ name: "15" }],
          },
        },
        {
          name: "--start_date",
          requiresSeparator: true,
          description:
            "Export only posts published after this date, in format YYYY-MM-DD",
          args: { name: "date" },
        },
        {
          name: "--end_date",
          requiresSeparator: true,
          description:
            "Export only posts published before this date, in format YYYY-MM-DD",
          args: { name: "date" },
        },
        {
          name: "--post_type",
          requiresSeparator: true,
          description:
            "Export only posts with this post_type. Separate multiple post types with a comma",
          args: {
            name: "post-type",
            suggestions: [{ name: "any" }],
          },
        },
        {
          name: "--post_type__not_in",
          requiresSeparator: true,
          description:
            "Export all post types except those identified. Separate multiple post types with a comma. Defaults to none",
          args: { name: "post-type" },
        },
        {
          name: "--post__in",
          requiresSeparator: true,
          description:
            "Export all posts specified as a comma- or space-separated list of IDs. Post’s attachments won’t be exported unless --with_attachments is specified",
          args: { name: "pid" },
        },
        {
          name: "--with_attachments",
          description:
            "Force including attachments in case --post__in has been specified",
        },
        {
          name: "--start_id",
          requiresSeparator: true,
          description:
            "Export only posts with IDs greater than or equal to this post ID",
          args: { name: "pid" },
        },
        {
          name: "--max_num_posts",
          requiresSeparator: true,
          description:
            "Export no more than <num> posts (excluding attachments)",
          args: { name: "num" },
        },
        {
          name: "--author",
          requiresSeparator: true,
          description:
            "Export only posts by this author. Can be either user login or user ID",
          args: { name: "author" },
        },
        {
          name: "--category",
          requiresSeparator: true,
          description: "Export only posts in this category",
          args: { name: "category" },
        },
        {
          name: "--post_status",
          requiresSeparator: true,
          description: "Export only posts with this status",
          args: { name: "status" },
        },
        {
          name: "--filename_format",
          requiresSeparator: true,
          description:
            "Use a custom format for export filenames. Defaults to ‘{site}.wordpress.{date}.{n}.xml’",
          args: { name: "format" },
        },
        ...globalParameters,
      ],
    },
    {
      name: "find",
      description: "Find WordPress installations on the filesystem",
      args: {
        name: "path",
        template: "folders",
        description: "Path to search the subdirectories of",
      },
      options: [
        {
          name: "--skip-ignored-paths",
          description: "Skip the paths that are ignored by default",
        },
        {
          name: "--include_ignored_paths",
          requiresSeparator: true,
          description:
            "Include additional ignored paths as CSV (e.g. ‘/sys-backup/,/temp/’)",
          args: { name: "paths" },
        },
        {
          name: "--max_depth",
          requiresSeparator: true,
          description: "Only recurse to a specified depth, inclusive",
          args: { name: "max-depth" },
        },
        {
          name: "--fields",
          requiresSeparator: true,
          description: "Limit the output to specific row fields",
          args: { name: "fields" },
        },
        {
          name: "--field",
          requiresSeparator: true,
          description: "Output a specific field for each row",
          args: { name: "field" },
        },
        {
          name: "--format",
          requiresSeparator: true,
          description: "Render output in a particular format",
          args: {
            name: "options",
            suggestions: [
              { name: "table" },
              { name: "json" },
              { name: "csv" },
              { name: "yaml" },
              { name: "count" },
            ],
          },
        },
        {
          name: "--verbose",
          description: "Log useful information to STDOUT",
        },
        ...globalParameters,
      ],
    },
    {
      name: "font",
      description: "Manages WordPress fonts",
      options: [...globalParameters],
      subcommands: [
        {
          name: "collection",
          description: "Manages font collections",
          subcommands: [
            {
              name: "get",
              description: "Gets details about a registered font collection",
              args: { name: "slug", description: "Font collection slug" },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole collection, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "is-registered",
              description: "Checks if a font collection is registered",
              args: { name: "slug", description: "Font collection slug" },
            },
            {
              name: "list",
              description: "Lists registered font collections",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each collection",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific collection fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml"],
                  "table"
                ),
              ],
            },
            {
              name: "list-categories",
              description: "Lists categories in a collection",
              args: { name: "slug", description: "Font collection slug" },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each category",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific category fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml"],
                  "table"
                ),
              ],
            },
            {
              name: "list-families",
              description: "Lists font families in a collection",
              args: { name: "slug", description: "Font collection slug" },
              options: [
                {
                  name: "--category",
                  requiresSeparator: true,
                  description: "Filter by category slug",
                  args: { name: "slug" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each family",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific family fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "face",
          description: "Manages font faces",
          subcommands: [
            {
              name: "install",
              description: "Installs a font face",
              args: { name: "family-id", description: "Font family ID" },
              options: [
                {
                  name: "--src",
                  requiresSeparator: true,
                  description: "Font face source URL or file path",
                  isRequired: true,
                  args: { name: "src" },
                },
                {
                  name: "--font-family",
                  requiresSeparator: true,
                  description: "CSS font-family value",
                  args: { name: "family" },
                },
                {
                  name: "--font-style",
                  requiresSeparator: true,
                  description: "CSS font-style value (e.g., normal, italic)",
                  args: { name: "style", default: "normal" },
                },
                {
                  name: "--font-weight",
                  requiresSeparator: true,
                  description: "CSS font-weight value (e.g., 400, 700)",
                  args: { name: "weight", default: "400" },
                },
                {
                  name: "--font-display",
                  requiresSeparator: true,
                  description: "CSS font-display value",
                  args: { name: "display" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new font face ID",
                },
              ],
            },
          ],
        },
        {
          name: "family",
          description: "Manages font families",
          subcommands: [
            {
              name: "install",
              description: "Installs a font family from a collection",
              args: [
                { name: "collection", description: "Font collection slug" },
                {
                  name: "family",
                  description: "Font family slug from the collection",
                },
              ],
              options: [
                {
                  name: "--porcelain",
                  description: "Output just the new font family ID",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "help",
      description: "Gets help on WP-CLI, or on a specific command",
      args: {
        name: "command",
        isOptional: true,
        isVariadic: true,
        description: "Get help on a specific command",
      },
      options: [
        ...globalParameters,
        {
          name: "--full",
          description: "Show the full help, including help for all subcommands",
        },
      ],
    },
    {
      name: "i18n",
      description: "Provides internationalization tools for WordPress projects",
      options: [...globalParameters],
      subcommands: [
        {
          name: "audit",
          description: "Audit strings in a project",
          args: {
            name: "source",
            description: "Directory to scan for string extraction",
          },
          options: [
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Plugin or theme slug. Defaults to the source directory's basename",
              args: { name: "slug" },
            },
            {
              name: "--domain",
              requiresSeparator: true,
              description:
                'Text domain to look for in the source code, unless the `--ignore-domain` option is used. By default, the "Text Domain" header of the plugin or theme is used. If none is provided, it falls back to the project slug',
              args: { name: "domain" },
            },
            {
              name: "--ignore-domain",
              description:
                "Ignore the text domain completely and extract strings with any text domain",
            },
            {
              name: "--include",
              requiresSeparator: true,
              description:
                "Comma-separated list of files and paths that should be used for string extraction. If provided, only these files and folders will be taken into account",
              args: { name: "paths" },
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                'Comma-separated list of files and paths that should be ignored for string extraction. For example, `--exclude=.github,myfile.php` would ignore any strings found within `myfile.php` or the `.github` folder. Simple glob patterns can be used, i.e. `--exclude="foo-*.php"` excludes any PHP file with the `foo-` prefix. Leading and trailing slashes are ignored, i.e. `/my/directory/` is the same as `my/directory`. The following files and folders are always excluded: node_modules, .git, .svn, .CVS, .hg, vendor, *.min.js, test, tests',
              args: { name: "paths" },
            },
            {
              name: "--skip-js",
              description: "Skips JavaScript string extraction",
            },
            { name: "--skip-php", description: "Skips PHP string extraction" },
            {
              name: "--skip-blade",
              description: "Skips Blade-PHP string extraction",
            },
            {
              name: "--skip-block-json",
              description: "Skips string extraction from block.json files",
            },
            {
              name: "--skip-theme-json",
              description: "Skips string extraction from theme.json files",
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Output format for the audit results",
              args: {
                name: "format",
                suggestions: ["plaintext", "json", "github-actions"],
                default: "plaintext",
              },
            },
          ],
        },
        {
          name: "make-json",
          description:
            "Extract JavaScript strings from PO files and add them to individual JSON files",
          args: [
            {
              name: "source",
              template: "filepaths",
              description:
                "Path to an existing PO file or a directory containing multiple PO files",
            },
            {
              name: "destination",
              isOptional: true,
              template: "folders",
              description:
                "Path to the destination directory for the resulting JSON files. Defaults to the source directory",
            },
          ],
          options: [
            {
              name: "--domain",
              requiresSeparator: true,
              description:
                "Text domain to use for the JSON file name. Overrides the default one extracted from the PO file",
              args: { name: "domain" },
            },
            {
              name: "--extensions",
              requiresSeparator: true,
              description:
                "Additional custom JS extensions, comma separated list. By default searches for .min.js and .js extensions",
              args: { name: "extensions" },
            },
            {
              name: "--pretty-print",
              description: "Pretty-print resulting JSON files",
            },
            {
              name: "--use-map",
              requiresSeparator: true,
              description:
                "Whether to use a mapping file for the strings, as a JSON value, array to specify multiple",
              args: { name: "paths_or_maps", template: "filepaths" },
            },
          ],
        },
        {
          name: "make-mo",
          description: "Create MO files from PO files",
          args: [
            {
              name: "source",
              template: "filepaths",
              description:
                "Path to an existing PO file or a directory containing multiple PO files",
            },
            {
              name: "destination",
              isOptional: true,
              template: "filepaths",
              description:
                "Path to the destination file or directory for the resulting MO files. Defaults to the source directory",
            },
          ],
        },
        {
          name: "make-php",
          description: "Create PHP files from PO files",
          args: [
            {
              name: "source",
              template: "filepaths",
              description:
                "Path to an existing PO file or a directory containing multiple PO files",
            },
            {
              name: "destination",
              template: "folders",
              description:
                "Path to the destination directory for the resulting PHP files. Defaults to the source directory",
              isOptional: true,
            },
          ],
          options: [
            {
              name: "--pretty-print",
              description: "Pretty-print resulting PHP files",
            },
          ],
        },
        {
          name: "make-pot",
          description: "Create a POT file for a WordPress project",
          args: [
            {
              name: "source",
              description: "Directory to scan for string extraction",
            },
            {
              name: "destination",
              isOptional: true,
              description: "Name of the resulting POT file",
            },
          ],
          options: [
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Plugin or theme slug. Defaults to the source directory’s basename",
              args: { name: "slug" },
            },
            {
              name: "--domain",
              requiresSeparator: true,
              description:
                "Text domain to look for in the source code, unless the --ignore-domain option is used. By default, the “Text Domain” header of the plugin or theme is used. If none is provided, it falls back to the project slug",
              args: { name: "domain" },
            },
            {
              name: "--ignore-domain",
              description:
                "Ignore the text domain completely and extract strings with any text domain",
            },
            {
              name: "--merge",
              requiresSeparator: true,
              description:
                "Comma-separated list of POT files whose contents should be merged with the extracted strings. If left empty, defaults to the destination POT file. POT file headers will be ignored",
              args: { name: "paths", isOptional: true },
            },
            {
              name: "--subtract",
              requiresSeparator: true,
              description:
                "Comma-separated list of POT files whose contents should act as some sort of blacklist for string extraction. Any string which is found on that blacklist will not be extracted. This can be useful when you want to create multiple POT files from the same source directory with slightly different content and no duplicate strings between them",
              args: { name: "paths" },
            },
            {
              name: "--subtract-and-merge",
              description:
                "Add source code references and comments from the generated POT file to the POT file used for subtraction instead. Warning: this modifies the files passed to --subtract",
            },
            {
              name: "--include",
              requiresSeparator: true,
              description:
                "Comma-separated list of files and paths that should be used for string extraction. If provided, only these files and folders will be taken into account for string extraction. For example, --include='src,my-file.php will ignore anything besides my-file.php and files in the src directory. Simple glob patterns can be used, i.e. --include=foo-*.php includes any PHP file with the foo- prefix. Leading and trailing slashes are ignored, i.e. /my/directory/ is the same as my/directory",
              args: { name: "paths" },
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                "Comma-separated list of files and paths that should be skipped for string extraction. For example, --exclude='.github,myfile.php would ignore any strings found within myfile.php or the .github folder. Simple glob patterns can be used, i.e. --exclude=foo-*.php excludes any PHP file with the foo- prefix. Leading and trailing slashes are ignored, i.e. /my/directory/ is the same as my/directory. The following files and folders are always excluded: node_modules, .git, .svn, .CVS, .hg, vendor, *.min.js",
              args: { name: "paths" },
            },
            {
              name: "--headers",
              requiresSeparator: true,
              description:
                "Array in JSON format of custom headers which will be added to the POT file. Defaults to empty array",
              args: { name: "headers" },
            },
            {
              name: "--location",
              description:
                "Whether to write `#: filename:line` lines. Defaults to true",
            },
            {
              name: "--no-location",
              description: "Skip writing `#: filename:line` lines",
            },
            {
              name: "--skip-js",
              description:
                "Skips JavaScript string extraction. Useful when this is done in another build step, e.g. through Babel",
            },
            {
              name: "--skip-php",
              description: "Skips PHP string extraction",
            },
            {
              name: "--skip-blade",
              description: "Skips Blade-PHP string extraction",
            },
            {
              name: "--skip-block-json",
              description: "Skips string extraction from block.json files",
            },
            {
              name: "--skip-theme-json",
              description: "Skips string extraction from theme.json files",
            },
            {
              name: "--skip-audit",
              description:
                "Skips string audit where it tries to find possible mistakes in translatable strings. Useful when running in an automated environment",
            },
            {
              name: "--file-comment",
              requiresSeparator: true,
              description:
                "String that should be added as a comment to the top of the resulting POT file. By default, a copyright comment is added for WordPress plugins and themes in the following manner: Copyright (C) 2018 Example Plugin Author. This file is distributed under the same license as the Example Plugin package. If a plugin or theme specifies a license in their main plugin file or stylesheet, the comment looks like this: Copyright (C) 2018 Example Plugin Author. This file is distributed under the GPLv2",
              args: { name: "file-comment" },
            },
            {
              name: "--package-name",
              requiresSeparator: true,
              description:
                "Name to use for package name in the resulting POT file’s Project-Id-Version header. Overrides plugin or theme name, if applicable",
              args: { name: "name" },
            },
          ],
        },
        {
          name: "update-po",
          description: "Update PO files from a POT file",
          args: [
            {
              name: "source",
              template: "filepaths",
              description: "Path to an existing POT file to use for updating",
            },
            {
              name: "destination",
              template: "filepaths",
              description:
                "PO file to update or a directory containing multiple PO files. Defaults to all PO files in the source directory",
              isOptional: true,
            },
          ],
          options: [
            {
              name: "--purge",
              description:
                "Remove obsolete strings and replace translator comments. Defaults to true. By default, strings not found in the POT file are removed, and translator comments are replaced with those from the POT file. Use `--no-purge` to preserve obsolete translations (marked with #~) and existing translator comments like copyright notices",
            },
          ],
        },
      ],
    },
    {
      name: "icon",
      description: "Manages registered SVG icons",
      options: [...globalParameters],
      subcommands: [
        {
          name: "collection",
          description: "Manages icon collections",
          subcommands: [
            {
              name: "get",
              description: "Gets details about a registered icon collection",
              args: { name: "slug", description: "Icon collection slug" },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole collection, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "is-registered",
              description: "Checks if an icon collection is registered",
              args: { name: "slug", description: "Icon collection slug" },
            },
            {
              name: "list",
              description: "Lists registered icon collections",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each collection",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific collection fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "get",
          description: "Gets details about a registered icon",
          args: {
            name: "name",
            description:
              'Namespaced icon name, in the form "collection/icon-name"',
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole icon, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: "is-registered",
          description: "Checks if an icon is registered",
          args: {
            name: "name",
            description:
              'Namespaced icon name, in the form "collection/icon-name"',
          },
        },
        {
          name: "list",
          description: "Lists registered icons",
          options: [
            {
              name: "--collection",
              requiresSeparator: true,
              description: "Only list icons belonging to the given collection",
              args: { name: "slug" },
            },
            {
              name: "--search",
              requiresSeparator: true,
              description:
                "Only list icons whose name or label matches the given term",
              args: { name: "term" },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each icon",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific icon fields",
              args: { name: "fields" },
            },
            formatOption(
              ["table", "csv", "json", "count", "yaml", "ids"],
              "table"
            ),
          ],
        },
        {
          name: "render",
          description: "Renders the SVG markup of a registered icon",
          args: {
            name: "name",
            description:
              'Namespaced icon name, in the form "collection/icon-name"',
          },
          options: [
            {
              name: "--size",
              requiresSeparator: true,
              description:
                'Width and height of the icon in pixels. Pass "none" to leave the intrinsic dimensions of the SVG untouched',
              args: { name: "size", default: "24" },
            },
            {
              name: "--class",
              requiresSeparator: true,
              description: "Additional CSS class names, separated by spaces",
              args: { name: "class" },
            },
            {
              name: "--label",
              requiresSeparator: true,
              description:
                "Accessible label for the icon. Without it, the icon is rendered as decorative and hidden from assistive technology",
              args: { name: "label" },
            },
          ],
        },
      ],
    },
    {
      name: "import",
      description: "Imports content from a given WXR file",
      args: {
        name: "file",
        isVariadic: true,
        template: "filepaths",
        description:
          "Path to one or more valid WXR files for importing. Directories are also accepted. A URL to a WXR file is also accepted. Use '-' to import from STDIN",
      },
      options: [
        {
          name: "--authors",
          isRequired: true,
          requiresSeparator: true,
          description:
            "How the author mapping should be handled. Options are ‘create’, ‘mapping.csv’, or ‘skip’. The first will create any non-existent users from the WXR file. The second will read author mapping associations from a CSV, or create a CSV for editing if the file path doesn’t exist. The CSV requires two columns, and a header row like “old_user_login,new_user_login”. The last option will skip any author mapping",
          args: { name: "authors" },
        },
        {
          name: "--skip",
          requiresSeparator: true,
          description:
            "Skip importing specific data. Supported options are: ‘attachment’ and ‘image_resize’ (skip time-consuming thumbnail generation)",
          args: { name: "data-type" },
        },
        {
          name: "--rewrite_urls",
          description:
            "Change all imported URLs that currently link to the previous site so that they now link to this site Requires WordPress Importer version 0.9.1 or newer",
        },
        {
          name: "--importer",
          requiresSeparator: true,
          description:
            "Use a custom importer class instead of the default WP_Import. The class must exist and be a subclass of WP_Import",
          args: { name: "importer" },
        },
        {
          name: "--source-dir",
          requiresSeparator: true,
          description:
            "A local directory to search for attachment files before downloading them from their original URLs. When specified, the importer matches attachment filenames (by basename only) against files in this directory, and uses any local match instead of fetching the file over the network. Useful when attachment files are already available locally, e.g. from a previous site's uploads directory",
          args: { name: "dir", template: "folders" },
        },
        ...globalParameters,
      ],
    },
    {
      name: "language",
      description: "Installs, activates, and manages language packs",
      options: [...globalParameters],
      subcommands: [
        {
          name: "core",
          description: "Installs, activates, and manages core language packs",
          subcommands: [
            {
              name: "activate",
              description: "Activates a given language",
              args: {
                name: "language",
                description: "Language code to activate",
              },
            },
            {
              name: "install",
              description: "Installs a given language",
              args: {
                name: "language",
                isVariadic: true,
                description: "Language code to install",
              },
              options: [
                {
                  name: "--activate",
                  description:
                    "If set, the language will be activated immediately after install",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "Render output in a particular format (for one or more languages)",
                  args: {
                    name: "format",
                    suggestions: ["table", "csv", "json", "summary"],
                  },
                },
              ],
            },
            {
              name: "is-installed",
              description: "Checks if a given language is installed",
              args: {
                name: "language",
                description: "Language code to check",
              },
            },
            {
              name: "list",
              description: "Lists all available languages",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Display the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--field=value",
                  insertValue: "--",
                  description: "Filter results by key=value pairs",
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                    ],
                  },
                },
              ],
            },
            {
              name: "uninstall",
              description: "Uninstalls a given language",
              args: {
                name: "language",
                isVariadic: true,
                description: "Language code to uninstall",
              },
            },
            {
              name: "update",
              description: "Updates installed languages for core",
              options: [
                {
                  name: "--dry-run",
                  description: "Preview which translations would be updated",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "Render output in a particular format. When not specified, updates show progress messages and success/warning/error messages. When specified, the output format changes based on the selected format",
                  args: {
                    name: "format",
                    suggestions: ["table", "csv", "json", "summary"],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "plugin",
          description: "Installs, activates, and manages plugin language packs",
          subcommands: [
            {
              name: "install",
              description: "Installs a given language for a plugin",
              args: [
                {
                  name: "plugin",
                  isOptional: true,
                  description: "Plugin to install language for",
                },
                {
                  name: "language",
                  isVariadic: true,
                  description: "Language code to install",
                },
              ],
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all plugins will be installed",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "Render output in a particular format. Used when installing languages for all plugins",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "summary" },
                    ],
                  },
                },
              ],
            },
            {
              name: "is-installed",
              description: "Checks if a given language is installed",
              args: [
                {
                  name: "plugin",
                  description: "Plugin to check for",
                },
                {
                  name: "language",
                  isVariadic: true,
                  description: "Language code to check",
                },
              ],
            },
            {
              name: "list",
              description:
                "Lists all available languages for one or more plugins",
              args: {
                name: "plugin",
                isOptional: true,
                isVariadic: true,
                description: "One or more plugins to list languages for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all plugins will be listed",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Display the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--field=value",
                  insertValue: "--",
                  description: "Filter results by key=value pairs",
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                    ],
                  },
                },
              ],
            },
            {
              name: "uninstall",
              description: "Uninstalls a given language for a plugin",
              args: [
                {
                  name: "plugin",
                  description: "Plugin to uninstall language for",
                  isOptional: true,
                },
                {
                  name: "language",
                  description: "Language code to uninstall",
                  isVariadic: true,
                },
              ],
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all plugins will be uninstalled",
                },
                formatOption(["table", "csv", "json", "summary"]),
              ],
            },
            {
              name: "update",
              description:
                "Updates installed languages for one or more plugins",
              args: {
                name: "plugin",
                isOptional: true,
                isVariadic: true,
                description: "One or more plugins to update languages for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all plugins will be updated",
                },
                {
                  name: "--dry-run",
                  description: "Preview which translations would be updated",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "Render output in a particular format. When not specified, updates show progress messages and success/warning/error messages. When specified, the output format changes based on the selected format",
                  args: {
                    name: "format",
                    suggestions: ["table", "csv", "json", "summary"],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "theme",
          description: "Installs, activates, and manages theme language packs",
          subcommands: [
            {
              name: "install",
              description: "Installs a given language for a theme",
              args: [
                {
                  name: "theme",
                  isOptional: true,
                  description: "Theme to install language for",
                },
                {
                  name: "language",
                  isVariadic: true,
                  description: "Language code to install",
                },
              ],
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all themes will be installed",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "Render output in a particular format. Used when installing languages for all themes",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "summary" },
                    ],
                  },
                },
              ],
            },
            {
              name: "is-installed",
              description: "Checks if a given language is installed",
              args: [
                {
                  name: "theme",
                  description: "Theme to check for",
                },
                {
                  name: "language",
                  isVariadic: true,
                  description: "The language code to check",
                },
              ],
            },
            {
              name: "list",
              description:
                "Lists all available languages for one or more themes",
              args: {
                name: "theme",
                isOptional: true,
                isVariadic: true,
                description: "One or more themes to list languages for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, available languages for all themes will be listed",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Display the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--field=value",
                  insertValue: "--",
                  description: "Filter results by key=value pairs",
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                    ],
                  },
                },
              ],
            },
            {
              name: "uninstall",
              description: "Uninstalls a given language for a theme",
              args: [
                {
                  name: "theme",
                  description: "Theme to uninstall language for",
                  isOptional: true,
                },
                {
                  name: "language",
                  description: "Language code to uninstall",
                  isVariadic: true,
                },
              ],
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all themes will be uninstalled",
                },
                formatOption(["table", "csv", "json", "summary"]),
              ],
            },
            {
              name: "update",
              description: "Updates installed languages for one or more themes",
              args: {
                name: "theme",
                isOptional: true,
                isVariadic: true,
                description: "One or more themes to update languages for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, languages for all themes will be updated",
                },
                {
                  name: "--dry-run",
                  description: "Preview which translations would be updated",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "Render output in a particular format. When not specified, updates show progress messages and success/warning/error messages. When specified, the output format changes based on the selected format",
                  args: {
                    name: "format",
                    suggestions: ["table", "csv", "json", "summary"],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "maintenance-mode",
      description:
        "Activates, deactivates or checks the status of the maintenance mode of a site",
      options: [...globalParameters],
      subcommands: [
        {
          name: "activate",
          description: "Activates maintenance mode",
          options: [
            {
              name: "--force",
              description: "Force maintenance mode activation operation",
            },
          ],
        },
        {
          name: "deactivate",
          description: "Deactivates maintenance mode",
        },
        {
          name: "is-active",
          description: "Detects maintenance mode status",
        },
        {
          name: "status",
          description: "Displays maintenance mode status",
        },
      ],
    },
    {
      name: "media",
      description:
        "Imports files as attachments, regenerates thumbnails, replaces existing attachment files, or lists registered image sizes",
      options: [...globalParameters],
      subcommands: [
        {
          name: "fix-orientation",
          description: "Fix image orientation for one or more attachments",
          args: {
            name: "attachment-id",
            isOptional: true,
            isVariadic: true,
            description: "One or more IDs of the attachments to regenerate",
          },
          options: [
            {
              name: "--dry-run",
              description:
                "Check images needing orientation without performing the operation",
            },
          ],
        },
        {
          name: "image-size",
          description: "Lists image sizes registered with WordPress",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "csv" },
                  { name: "yaml" },
                  { name: "count" },
                ],
              },
            },
          ],
        },
        {
          name: "import",
          description: "Creates attachments from local files or URLs",
          args: {
            name: "file",
            isVariadic: true,
            template: "filepaths",
            description:
              "Path to file or files to be imported. Supports the glob(3) capabilities of the current shell. If file is recognized as a URL (for example, with a scheme of http or ftp), the file will be downloaded to a temp file before being sideloaded. Use '-' to read file data from STDIN",
          },
          options: [
            {
              name: "--post_id",
              requiresSeparator: true,
              description: "ID of the post to attach the imported files to",
              args: { name: "post_id" },
            },
            {
              name: "--post_name",
              requiresSeparator: true,
              description: "Name of the post to attach the imported files to",
              args: { name: "post_name" },
            },
            {
              name: "--file_name",
              requiresSeparator: true,
              description: "Attachment name (post_name field)",
              args: { name: "name" },
            },
            {
              name: "--title",
              requiresSeparator: true,
              description: "Attachment title (post title field)",
              args: { name: "title" },
            },
            {
              name: "--caption",
              requiresSeparator: true,
              description: "Caption for attachent (post excerpt field)",
              args: { name: "caption" },
            },
            {
              name: "--alt",
              requiresSeparator: true,
              description: "Alt text for image (saved as post meta)",
              args: { name: "alt_text" },
            },
            {
              name: "--desc",
              requiresSeparator: true,
              description:
                "'Description' field (post content) of attachment post",
              args: { name: "description" },
            },
            {
              name: "--skip-copy",
              description:
                "If set, media files (local only) are imported to the library but not moved on disk. File names will not be run through wp_unique_filename() with this set. When used, files will remain at their current location and will not be copied into any destination directory",
            },
            {
              name: "--destination-dir",
              requiresSeparator: true,
              description:
                "Path to the destination directory for uploaded imported files. Can be absolute or relative to ABSPATH. Ignored when used together with --skip-copy, as files are not moved on disk in that case",
              args: { name: "destination-dir", template: "folders" },
            },
            {
              name: "--preserve-filetime",
              description:
                "Use the file modified time as the post published & modified dates. Remote files will always use the current time",
            },
            {
              name: "--featured_image",
              description:
                "If set, set the imported image as the Featured Image of the post its attached to",
            },
            {
              name: "--skip-duplicates",
              description:
                "If set, media files that have already been imported will be skipped",
            },
            {
              name: "--porcelain",
              description:
                "Output a single field for each imported image. Defaults to attachment ID when used as flag",
              args: { name: "field", isOptional: true, suggestions: ["url"] },
            },
          ],
        },
        {
          name: "prune",
          description:
            "Removes all generated image files for one or more attachments",
          args: {
            name: "attachment-id",
            description: "One or more IDs of the attachments to prune",
            isOptional: true,
            isVariadic: true,
          },
          options: [
            {
              name: "--image_size",
              requiresSeparator: true,
              description:
                "Name of the image size to remove. Repeat the flag to specify multiple. Only thumbnails of specified image size(s) will be removed, thumbnails of other image sizes will not",
              isRepeatable: true,
              args: { name: "image_size" },
            },
            {
              name: "--remove-abandoned",
              description:
                "Also remove thumbnails for image sizes that are no longer registered",
            },
            {
              name: "--yes",
              description:
                "Answer yes to the confirmation message. Confirmation only shows when no IDs passed as arguments",
            },
          ],
        },
        {
          name: "regenerate",
          description: "Regenerates thumbnails for one or more attachments",
          args: {
            name: "attachment-id",
            isOptional: true,
            isVariadic: true,
            description: "One or more IDs of the attachments to regenerate",
          },
          options: [
            {
              name: "--image_size",
              requiresSeparator: true,
              description:
                "Name of the image size to regenerate. Repeat the flag to specify multiple. Only thumbnails of specified image size(s) will be regenerated, thumbnails of other image sizes will not",
              isRepeatable: true,
              args: { name: "image_size" },
            },
            {
              name: "--skip-delete",
              description:
                "Skip deletion of the original thumbnails. If your thumbnails are linked from sources outside your control, it’s likely best to leave them around. Defaults to false",
            },
            {
              name: "--only-missing",
              description:
                "Only generate thumbnails for images missing image sizes",
            },
            {
              name: "--delete-unknown",
              description:
                "Only delete thumbnails for old unregistered image sizes",
            },
            {
              name: "--update-attachment-refs",
              description:
                "Update references to regenerated thumbnails in post content",
            },
            {
              name: "--yes",
              description:
                "Answer yes to the confirmation message. Confirmation only shows when no IDs passed as arguments",
            },
          ],
        },
        {
          name: "replace",
          description:
            "Replaces the file for an existing attachment while preserving its identity",
          args: [
            {
              name: "attachment-id",
              description: "ID of the attachment whose file is to be replaced",
            },
            {
              name: "file",
              description:
                "Path to the replacement file. Supports local paths and URLs",
              template: "filepaths",
            },
          ],
          options: [
            {
              name: "--skip-delete",
              description:
                "Skip deletion of old thumbnail files after replacement",
            },
            {
              name: "--porcelain",
              description: "Output just the attachment ID after replacement",
            },
          ],
        },
      ],
    },
    {
      name: "menu",
      description:
        "Lists, creates, assigns, and deletes the active theme’s navigation menus",
      options: [...globalParameters],
      subcommands: [
        {
          name: "create",
          description: "Creates a new menu",
          args: {
            name: "menu-name",
            description: "A descriptive name for the menu",
          },
          options: [
            {
              name: "--porcelain",
              description: "Output just the new menu ID",
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes one or more menus",
          args: {
            name: "menu",
            isVariadic: true,
            description: "The name, slug, or term ID for the menu(s)",
          },
        },
        {
          name: "item",
          description: "List, add, and delete items associated with a menu",
          subcommands: [
            {
              name: "add-custom",
              description: "Adds a custom menu item",
              args: [
                {
                  name: "menu",
                  description: "The name, slug, or term ID for the menu",
                },
                {
                  name: "title",
                  description: "Title for the link",
                },
                {
                  name: "link",
                  description: "Target URL for the link",
                },
              ],
              options: [
                {
                  name: "--description",
                  requiresSeparator: true,
                  description: "Set a custom description for the menu item",
                  args: { name: "description" },
                },
                {
                  name: "--attr-title",
                  requiresSeparator: true,
                  description: "Set a custom title attribute for the menu item",
                  args: { name: "attr-title" },
                },
                {
                  name: "--target",
                  requiresSeparator: true,
                  description: "Set a custom link target for the menu item",
                  args: { name: "target" },
                },
                {
                  name: "--classes",
                  requiresSeparator: true,
                  description: "Set a custom link classes for the menu item",
                  args: { name: "classes" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description: "Specify the position of this menu item",
                  args: { name: "position" },
                },
                {
                  name: "--parent-id",
                  requiresSeparator: true,
                  description:
                    "Make this menu item a child of another menu item",
                  args: { name: "parent-id" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new menu item ID",
                },
              ],
            },
            {
              name: "add-post",
              description: "Adds a post as a menu item",
              args: [
                {
                  name: "menu",
                  description: "The name, slug, or term ID for the menu",
                },
                {
                  name: "post-id",
                  description: "Post ID to add to the menu",
                },
              ],
              options: [
                {
                  name: "--title",
                  requiresSeparator: true,
                  description: "Set a custom title for the menu item",
                  args: { name: "title" },
                },
                {
                  name: "--link",
                  requiresSeparator: true,
                  description: "Set a custom url for the menu item",
                  args: { name: "link" },
                },
                {
                  name: "--description",
                  requiresSeparator: true,
                  description: "Set a custom description for the menu item",
                  args: { name: "description" },
                },
                {
                  name: "--attr-title",
                  requiresSeparator: true,
                  description: "Set a custom title attribute for the menu item",
                  args: { name: "attr-title" },
                },
                {
                  name: "--target",
                  requiresSeparator: true,
                  description: "Set a custom link target for the menu item",
                  args: { name: "target" },
                },
                {
                  name: "--classes",
                  requiresSeparator: true,
                  description: "Set a custom link classes for the menu item",
                  args: { name: "classes" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description: "Specify the position of this menu item",
                  args: { name: "position" },
                },
                {
                  name: "--parent-id",
                  requiresSeparator: true,
                  description:
                    "Make this menu item a child of another menu item",
                  args: { name: "parent-id" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new menu item id",
                },
              ],
            },
            {
              name: "add-post-type-archive",
              description: "Adds a post type archive as a menu item",
              args: [
                {
                  name: "menu",
                  description: "The name, slug, or term ID for the menu",
                },
                { name: "post-type", description: "Post type slug" },
              ],
              options: [
                {
                  name: "--title",
                  requiresSeparator: true,
                  description: "Set a custom title for the menu item",
                  args: { name: "title" },
                },
                {
                  name: "--link",
                  requiresSeparator: true,
                  description: "Set a custom url for the menu item",
                  args: { name: "link" },
                },
                {
                  name: "--description",
                  requiresSeparator: true,
                  description: "Set a custom description for the menu item",
                  args: { name: "description" },
                },
                {
                  name: "--attr-title",
                  requiresSeparator: true,
                  description: "Set a custom title attribute for the menu item",
                  args: { name: "attr-title" },
                },
                {
                  name: "--target",
                  requiresSeparator: true,
                  description: "Set a custom link target for the menu item",
                  args: { name: "target" },
                },
                {
                  name: "--classes",
                  requiresSeparator: true,
                  description: "Set a custom link classes for the menu item",
                  args: { name: "classes" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description: "Specify the position of this menu item",
                  args: { name: "position" },
                },
                {
                  name: "--parent-id",
                  requiresSeparator: true,
                  description:
                    "Make this menu item a child of another menu item",
                  args: { name: "parent-id" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new menu item id",
                },
              ],
            },
            {
              name: "add-term",
              description: "Adds a taxonomy term as a menu item",
              args: [
                {
                  name: "menu",
                  description: "The name, slug, or term ID for the menu",
                },
                {
                  name: "taxonomy",
                  description: "Taxonomy of the term to be added",
                },
                {
                  name: "term-id",
                  description: "Term ID of the term to be added",
                },
              ],
              options: [
                {
                  name: "--title",
                  requiresSeparator: true,
                  description: "Set a custom title for the menu item",
                  args: { name: "title" },
                },
                {
                  name: "--link",
                  requiresSeparator: true,
                  description: "Set a custom url for the menu item",
                  args: { name: "link" },
                },
                {
                  name: "--description",
                  requiresSeparator: true,
                  description: "Set a custom description for the menu item",
                  args: { name: "description" },
                },
                {
                  name: "--attr-title",
                  requiresSeparator: true,
                  description: "Set a custom title attribute for the menu item",
                  args: { name: "attr-title" },
                },
                {
                  name: "--target",
                  requiresSeparator: true,
                  description: "Set a custom link target for the menu item",
                  args: { name: "target" },
                },
                {
                  name: "--classes",
                  requiresSeparator: true,
                  description: "Set a custom link classes for the menu item",
                  args: { name: "classes" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description: "Specify the position of this menu item",
                  args: { name: "position" },
                },
                {
                  name: "--parent-id",
                  requiresSeparator: true,
                  description:
                    "Make this menu item a child of another menu item",
                  args: { name: "parent-id" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new menu item id",
                },
              ],
            },
            {
              name: "delete",
              description: "Deletes one or more items from a menu",
              args: {
                name: "db-id",
                isVariadic: true,
                description: "Database ID for the menu item(s)",
              },
            },
            {
              name: "get",
              description: "Gets details about a menu item",
              args: {
                name: "db-id",
                description: "Database ID for the menu item",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole menu item, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to db_id, type, title, link, position",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Gets a list of items associated with a menu",
              args: {
                name: "menu",
                description: "The name, slug, or term ID for the menu",
              },
              options: [
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific object fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                      { name: "ids" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "update",
              description: "Updates a menu item",
              args: {
                name: "db-id",
                description: "Database ID for the menu item",
              },
              options: [
                {
                  name: "--title",
                  requiresSeparator: true,
                  description: "Set a custom title for the menu item",
                  args: { name: "title" },
                },
                {
                  name: "--link",
                  requiresSeparator: true,
                  description: "Set a custom url for the menu item",
                  args: { name: "link" },
                },
                {
                  name: "--description",
                  requiresSeparator: true,
                  description: "Set a custom description for the menu item",
                  args: { name: "description" },
                },
                {
                  name: "--attr-title",
                  requiresSeparator: true,
                  description: "Set a custom title attribute for the menu item",
                  args: { name: "attr-title" },
                },
                {
                  name: "--target",
                  requiresSeparator: true,
                  description: "Set a custom link target for the menu item",
                  args: { name: "target" },
                },
                {
                  name: "--classes",
                  requiresSeparator: true,
                  description: "Set a custom link classes for the menu item",
                  args: { name: "classes" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description: "Specify the position of this menu item",
                  args: { name: "position" },
                },
                {
                  name: "--parent-id",
                  requiresSeparator: true,
                  description:
                    "Make this menu item a child of another menu item",
                  args: { name: "parent-id" },
                },
              ],
            },
          ],
        },
        {
          name: "list",
          description: "Gets a list of menus",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "ids" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "location",
          description: "Assigns, removes, and lists a menu’s locations",
          subcommands: [
            {
              name: "assign",
              description: "Assigns a location to a menu",
              args: [
                {
                  name: "menu",
                  description: "The name, slug, or term ID for the menu",
                },
                {
                  name: "location",
                  description: "Location’s slug",
                },
              ],
            },
            {
              name: "list",
              description: "Lists locations for the current theme",
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                      { name: "yaml" },
                      { name: "ids" },
                    ],
                  },
                },
              ],
            },
            {
              name: "remove",
              description: "Removes a location from a menu",
              args: [
                {
                  name: "menu",
                  description: "The name, slug, or term ID for the menu",
                },
                {
                  name: "location",
                  description: "Location’s slug",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "network",
      description: "Perform network-wide operations",
      options: [...globalParameters],
      subcommands: [
        {
          name: "meta",
          description:
            "Gets, adds, updates, deletes, and lists network custom fields",
          subcommands: [
            {
              name: "add",
              description: "Add a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to create",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value of the meta field. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Delete a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  isOptional: true,
                  description: "The name of the meta field to delete",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value to delete. If omitted, all rows with key will deleted",
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Delete all meta for the object",
                },
              ],
            },
            {
              name: "get",
              description: "Get meta field value",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
              ],
              options: [
                singleOption,
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Get value in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "var_export" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all metadata associated with an object",
              args: {
                name: "id",
                description: "ID for the object",
              },
              options: [
                {
                  name: "--keys",
                  requiresSeparator: true,
                  description: "Limit output to metadata of specific keys",
                  args: { name: "keys" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific row fields. Defaults to id,meta_key,meta_value",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                      { name: "count" },
                    ],
                  },
                },
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "fields",
                    suggestions: [
                      { name: "id" },
                      { name: "meta_key" },
                      { name: "meta_value" },
                    ],
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "order",
                    suggestions: [{ name: "asc" }, { name: "desc" }],
                  },
                },
                {
                  name: "--unserialize",
                  description: "Unserialize meta_value output",
                },
              ],
            },
            {
              name: "patch",
              description: "Update a nested value for a meta field",
              args: [
                {
                  name: "action",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Get a nested value from a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Update a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "option",
      description:
        "Retrieves and sets site options, including plugin and WordPress settings",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add",
          description: "Adds a new option value",
          args: [
            {
              name: "key",
              description: "The name of the option to add",
            },
            {
              name: "value",
              isOptional: true,
              description:
                "The value of the option to add. If omitted, the value is read from STDIN",
            },
          ],
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "The serialization format for the value",
              args: {
                name: "format",
                suggestions: [{ name: "plaintext" }, { name: "json" }],
              },
            },
            {
              name: "--autoload",
              requiresSeparator: true,
              description: "Should this option be automatically loaded",
              args: {
                name: "autoload",
                suggestions: ["on", "off", "yes", "no"],
              },
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes an option",
          args: {
            name: "key",
            isVariadic: true,
            description: "Key for the option",
          },
        },
        {
          name: "get",
          description: "Gets the value for an option",
          args: {
            name: "key",
            description: "Key for the option",
          },
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Get value in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "var_export" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "get-autoload",
          description: "Gets the 'autoload' value for an option",
          args: {
            name: "key",
            description: "The name of the option to get 'autoload' of",
          },
        },
        {
          name: "list",
          description: "Lists options and their values",
          options: [
            {
              name: "--search",
              requiresSeparator: true,
              description: "Use wildcards ( * and ? ) to match option name",
              args: { name: "search" },
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                "Pattern to exclude. Use wildcards ( * and ? ) to match option name",
              args: { name: "exclude" },
            },
            {
              name: "--autoload",
              requiresSeparator: true,
              description:
                "Match only autoload options when value is on, and only not-autoload option when off. On WordPress 6.6 and later, options with the `auto` and `auto-on` values count as autoload options",
              args: { name: "autoload" },
            },
            {
              name: "--transients",
              description:
                "List only transients. Use --no-transients to ignore all transients",
            },
            {
              name: "--no-transients",
              description:
                "List only transients. Use --no-transients to ignore all transients",
            },
            {
              name: "--unserialize",
              description: "Unserialize option values in output",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description:
                "The serialization format for the value. total_bytes displays the total size of matching options in bytes",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "csv" },
                  { name: "count" },
                  { name: "yaml" },
                  { name: "total_bytes" },
                ],
              },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Set orderby which field",
              args: {
                name: "fields",
                suggestions: [
                  { name: "option_id" },
                  { name: "option_name" },
                  { name: "option_value" },
                ],
              },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Set ascending or descending order",
              args: {
                name: "order",
                suggestions: [{ name: "asc" }, { name: "desc" }],
              },
            },
          ],
        },
        {
          name: "patch",
          description: "Updates a nested value in an option",
          args: [
            {
              name: "action",
              description: "Patch action to perform",
              suggestions: [
                { name: "insert" },
                { name: "update" },
                { name: "delete" },
              ],
            },
            {
              name: "key",
              description: "The option name",
            },
            {
              name: "key-path",
              isVariadic: true,
              description:
                "The name(s) of the keys within the value to locate the value to patch",
            },
            {
              name: "value",
              isOptional: true,
              description:
                "The new value. If omitted, the value is read from STDIN",
            },
          ],
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "The serialization format for the value",
              args: {
                name: "format",
                suggestions: [{ name: "plaintext" }, { name: "json" }],
              },
            },
          ],
        },
        {
          name: "pluck",
          description: "Gets a nested value from an option",
          args: [
            {
              name: "key",
              description: "The option name",
            },
            {
              name: "key-path",
              isVariadic: true,
              description:
                "The name(s) of the keys within the value to locate the value to pluck",
            },
          ],
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "The output format for the value",
              args: {
                name: "format",
                suggestions: [
                  { name: "plaintext" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "set-autoload",
          description: "Sets the 'autoload' value for an option",
          args: [
            {
              name: "key",
              description: "The name of the option to set 'autoload' for",
            },
            {
              name: "autoload",
              description: "Should this option be automatically loaded",
              suggestions: ["on", "off", "yes", "no"],
            },
          ],
        },
        {
          name: ["update", "set"],
          description: "Updates an option value",
          args: [
            {
              name: "key",
              description: "The name of the option to update",
            },
            {
              name: "value",
              isOptional: true,
              description:
                "The new value. If omitted, the value is read from STDIN",
            },
          ],
          options: [
            {
              name: "--autoload",
              requiresSeparator: true,
              description: "Should this option be automatically loaded",
              args: {
                name: "autoload",
                suggestions: ["on", "off", "yes", "no"],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "The serialization format for the value",
              args: {
                name: "format",
                suggestions: [{ name: "plaintext" }, { name: "json" }],
              },
            },
          ],
        },
      ],
    },
    {
      name: "package",
      description: "Lists, installs, and removes WP-CLI packages",
      options: [...globalParameters],
      subcommands: [
        {
          name: "browse",
          description: "Browses WP-CLI packages available for installation",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "get",
          description: "Gets information about an installed WP-CLI package",
          args: {
            name: "name",
            description: "Name of the package to get information for",
          },
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
            {
              name: "--skip-update-check",
              description:
                "Skip checking for updates. This is faster and avoids authentication issues with GitHub or Composer repositories",
            },
          ],
        },
        {
          name: "install",
          description: "Installs a WP-CLI package",
          args: {
            name: "name|git|path|zip",
            description:
              "Name, git URL, directory path, or .zip file for the package to install. Names can optionally include a version constraint (e.g. wp-cli/server-command:@stable)",
          },
          options: [
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--interaction",
              description:
                "Control interactive mode. Use `--no-interaction` to disable prompts (interactive by default). Useful for scripting",
            },
          ],
        },
        {
          name: "is-installed",
          description: "Checks if a given package is installed",
          args: { name: "name", description: "The package to check" },
        },
        {
          name: "list",
          description: "Lists installed WP-CLI packages",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--skip-update-check",
              description:
                "Skip checking for updates. This is faster and avoids authentication issues with GitHub or Composer repositories",
            },
          ],
        },
        {
          name: "path",
          description:
            "Gets the path to an installed WP-CLI package, or the package directory",
          args: {
            name: "name",
            isOptional: true,
            template: "folders",
            description: "Name of the package to get the directory for",
          },
        },
        {
          name: "uninstall",
          description: "Uninstalls a WP-CLI package",
          args: {
            name: "name",
            description: "Name of the package to uninstall",
          },
          options: [
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--interaction",
              description:
                "Control interactive prompts. Use `--no-interaction` to disable interactive questions (useful for scripting)",
            },
          ],
        },
        {
          name: "update",
          description:
            "Updates installed WP-CLI packages to their latest version",
          args: {
            name: "package-name",
            isOptional: true,
            isVariadic: true,
            description:
              "One or more package names to update. If not specified, all packages will be updated",
          },
          options: [
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--interaction",
              description:
                "Control interactive mode. Use `--no-interaction` to disable prompts (interactive by default). Useful for scripting",
            },
          ],
        },
      ],
    },
    {
      name: "plugin",
      description:
        "Manages plugins, including installs, activations, and updates",
      options: [...globalParameters],
      subcommands: [
        {
          name: "activate",
          description: "Activates one or more plugins",
          args: {
            name: "plugin",
            isOptional: true,
            isVariadic: true,
            description: "One or more plugins to activate",
          },
          options: [
            {
              name: "--all",
              description: "If set, all plugins will be activated",
            },
            excludeOption("plugin slugs"),
            {
              name: "--network",
              description:
                "If set, the plugin will be activated for the entire multisite network",
            },
            {
              name: "--force",
              description:
                "If set, deactivates and reactivates the plugin to re-run activation hooks, even if already active",
            },
          ],
        },
        {
          name: "auto-updates",
          description: "Manages plugin auto-updates",
          subcommands: [
            {
              name: "disable",
              description: "Disables the auto-updates for a plugin",
              args: {
                name: "plugin",
                isOptional: true,
                isVariadic: true,
                description: "One or more plugins to disable auto-updates for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, auto-updates will be disabled for all plugins",
                },
                {
                  name: "--enabled-only",
                  description:
                    "If set, filters list of plugins to only include the ones that have auto-updates enabled",
                },
              ],
            },
            {
              name: "enable",
              description: "Enables the auto-updates for a plugin",
              args: {
                name: "plugin",
                isOptional: true,
                isVariadic: true,
                description: "One or more plugins to enable auto-updates for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, auto-updates will be enabled for all plugins",
                },
                {
                  name: "--disabled-only",
                  description:
                    "If set, filters list of plugins to only include the ones that have auto-updates disabled",
                },
              ],
            },
            {
              name: "status",
              description: "Shows the status of auto-updates for a plugin",
              args: {
                name: "plugin",
                isOptional: true,
                isVariadic: true,
                description:
                  "One or more plugins to show the status of the auto-updates of",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, the status of auto-updates for all plugins will be shown",
                },
                {
                  name: "--enabled-only",
                  description:
                    "If set, filters list of plugins to only include the ones that have auto-updates enabled",
                },
                {
                  name: "--disabled-only",
                  description:
                    "If set, filters list of plugins to only include the ones that have auto-updates disabled",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Only show the provided field",
                  args: { name: "field" },
                },
                formatOption(
                  ["table", "csv", "json", "yaml", "count"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "check-update",
          description: "Checks for plugin updates without performing them",
          args: {
            name: "plugin",
            description: "One or more plugins to check for updates",
            isOptional: true,
            isVariadic: true,
          },
          options: [
            {
              name: "--all",
              description: "If set, all plugins will be checked for updates",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each update",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific object fields. Defaults to name,status,version,update_version",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: "deactivate",
          description: "Deactivates one or more plugins",
          args: {
            name: "plugin",
            isOptional: true,
            isVariadic: true,
            description: "One or more plugins to deactivate",
          },
          options: [
            {
              name: "--uninstall",
              description: "Uninstall the plugin after deactivation",
            },
            {
              name: "--all",
              description: "If set, all plugins will be deactivated",
            },
            excludeOption("plugin slugs"),
            {
              name: "--network",
              description:
                "If set, the plugin will be deactivated for the entire multisite network",
            },
          ],
        },
        {
          name: "delete",
          description:
            "Deletes plugin files without deactivating or uninstalling",
          args: {
            name: "plugin",
            isOptional: true,
            isVariadic: true,
            description: "One or more plugins to delete",
          },
          options: [
            {
              name: "--all",
              description: "If set, all plugins will be deleted",
            },
            excludeOption("plugin slugs"),
          ],
        },
        {
          name: "download",
          description:
            "Downloads a plugin zip package without loading WordPress",
          args: { name: "slug", description: "Slug of the plugin to download" },
          options: [
            {
              name: "--target-path",
              requiresSeparator: true,
              description:
                "Directory to store the downloaded zip file. Defaults to the current directory",
              args: { name: "path", template: "folders" },
            },
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "Version to download. Accepts a version number or `dev`",
              args: { name: "version" },
            },
            {
              name: "--force",
              description: "Overwrite destination file if it already exists",
            },
            {
              name: "--insecure",
              description:
                "Retry download without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
          ],
        },
        {
          name: "get",
          description: "Gets details about an installed plugin",
          args: {
            name: "plugin",
            description: "The plugin to get",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole plugin, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "install",
          description: "Installs one or more plugins",
          args: {
            name: "plugin|zip|url",
            isVariadic: true,
            description:
              "One or more plugins to install. Accepts a plugin slug, the path to a local zip file, a URL to a remote zip file or PHP file, or a URL to a WordPress.org plugin directory",
          },
          options: [
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "If set, get that particular version from wordpress.org, instead of the stable version",
              args: { name: "version" },
            },
            {
              name: "--force",
              description:
                "If set, the command will overwrite any installed version of the plugin, without prompting for confirmation",
            },
            {
              name: "--ignore-requirements",
              description:
                "If set, the command will install the plugin while ignoring any WordPress or PHP version requirements specified by the plugin authors",
            },
            {
              name: "--activate",
              description:
                "If set, the plugin will be activated immediately after install",
            },
            {
              name: "--activate-network",
              description:
                "If set, the plugin will be network activated immediately after installl",
            },
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--with-dependencies",
              description:
                "If set, the command will also install all required dependencies of the plugin as specified in the 'Requires Plugins' header",
            },
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Use this as the target directory name when installing from a zip file. Cannot be used when installing multiple plugins",
              args: { name: "slug" },
            },
          ],
        },
        {
          name: "install-dependencies",
          description: "Installs all dependencies of an installed plugin",
          args: {
            name: "plugin",
            description: "The installed plugin to get dependencies for",
          },
          options: [
            {
              name: "--activate",
              description:
                "If set, dependencies will be activated immediately after install",
            },
            {
              name: "--activate-network",
              description:
                "If set, dependencies will be network activated immediately after install",
            },
            {
              name: "--force",
              description:
                "If set, the command will overwrite any installed version of the plugin, without prompting for confirmation",
            },
          ],
        },
        {
          name: "is-active",
          description: "Checks if a given plugin is active",
          args: {
            name: "plugin",
            description: "The plugin to check",
          },
          options: [
            {
              name: "--network",
              description: "If set, check if plugin is network-activated",
            },
          ],
        },
        {
          name: "is-installed",
          description: "Checks if a given plugin is installed",
          args: {
            name: "plugin",
            description: "The plugin to check",
          },
        },
        {
          name: "list",
          description: "Gets a list of plugins",
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description: "Filter results based on the value of a field",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each plugin",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "count" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--status",
              requiresSeparator: true,
              description: "Filter the output by plugin status",
              isRepeatable: true,
              args: {
                name: "status",
                suggestions: [
                  { name: "active" },
                  { name: "active-network" },
                  { name: "dropin" },
                  { name: "inactive" },
                  { name: "must-use" },
                ],
              },
            },
            {
              name: "--skip-update-check",
              description: "If set, the plugin update check will be skipped",
            },
            {
              name: "--recently-active",
              description:
                "If set, only recently active plugins will be shown and the status filter will be ignored",
            },
          ],
        },
        {
          name: "path",
          description: "Gets the path to a plugin or to the plugin directory",
          args: {
            name: "plugin",
            isOptional: true,
            description:
              "The plugin to get the path to. If not set, will return the path to the plugins directory",
          },
          options: [
            {
              name: "--dir",
              description:
                "If set, get the path to the closest parent directory, instead of the plugin file",
            },
          ],
        },
        {
          name: "search",
          description: "Searches the WordPress.org plugin directory",
          args: {
            name: "search",
            description: "The string to search for",
          },
          options: [
            {
              name: "--page",
              requiresSeparator: true,
              description: "Optional page to display",
              args: {
                name: "page",
                suggestions: [{ name: "1" }],
              },
            },
            {
              name: "--per-page",
              requiresSeparator: true,
              description: "Optional number of results to display",
              args: {
                name: "per-page",
                suggestions: [{ name: "10" }],
              },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each plugin",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Ask for specific fields from the API. Defaults to name,slug,author_profile,rating. Acceptable values:",
              args: {
                name: "fields",
                suggestions: [
                  { name: "name" },
                  { name: "slug" },
                  { name: "version" },
                  { name: "author" },
                  { name: "author_profile" },
                  { name: "contributors" },
                  { name: "requires" },
                  { name: "tested" },
                  { name: "compatibility" },
                  { name: "rating" },
                  { name: "ratings" },
                  { name: "num_ratings" },
                  { name: "homepage" },
                  { name: "description" },
                  { name: "short_description" },
                  { name: "sections" },
                  { name: "downloaded" },
                  { name: "last_updated" },
                  { name: "added" },
                  { name: "tags" },
                  { name: "versions" },
                  { name: "donate_link" },
                  { name: "banners" },
                  { name: "icons" },
                  { name: "active_installs" },
                  { name: "contributors" },
                  { name: "url" },
                ],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "count" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "status",
          description: "Reveals the status of one or all plugins",
          args: {
            name: "plugin",
            isOptional: true,
            description: "A particular plugin to show the status for",
          },
        },
        {
          name: "toggle",
          description: "Toggles a plugin’s activation state",
          args: {
            name: "plugin",
            isVariadic: true,
            description: "One or more plugins to toggle",
          },
          options: [
            {
              name: "--network",
              description:
                "If set, the plugin will be toggled for the entire multisite network",
            },
          ],
        },
        {
          name: "uninstall",
          description: "Uninstalls one or more plugins",
          args: {
            name: "plugin",
            isOptional: true,
            isVariadic: true,
            description: "One or more plugins to uninstall",
          },
          options: [
            {
              name: "--deactivate",
              description:
                "Deactivate the plugin before uninstalling. Default behavior is to warn and skip if the plugin is active",
            },
            {
              name: "--skip-delete",
              description:
                "If set, the plugin files will not be deleted. Only the uninstall procedure will be run",
            },
            {
              name: "--all",
              description: "If set, all plugins will be uninstalled",
            },
            excludeOption("plugin slugs"),
          ],
        },
        {
          name: ["update", "upgrade"],
          description: "Updates one or more plugins",
          args: {
            name: "plugin",
            isOptional: true,
            isVariadic: true,
            description: "One or more plugins to update",
          },
          options: [
            {
              name: "--all",
              description:
                "If set, all plugins that have updates will be updated",
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                "Comma separated list of plugin names that should be excluded from updating",
              args: { name: "name" },
            },
            {
              name: "--minor",
              description:
                "Only perform updates for minor releases (e.g. from 1.3 to 1.4 instead of 2.0)",
            },
            {
              name: "--patch",
              description:
                "Only perform updates for patch releases (e.g. from 1.3 to 1.3.3 instead of 1.4)",
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "summary" },
                ],
              },
            },
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "If set, the plugin will be updated to the specified version",
              args: { name: "version" },
            },
            {
              name: "--dry-run",
              description: "Preview which plugins would be updated",
            },
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--auto-update-indicated",
              description:
                "Only update plugins where the server response indicates an automatic update. Updates to the version indicated by the server, not necessarily the latest version. Cannot be used with `--version`, `--minor`, or `--patch`",
            },
            {
              name: "--include-vcs",
              description:
                "Include plugins that are version-controlled with a VCS (e.g. git, svn, hg). Skipped by default",
            },
          ],
        },
        {
          name: "verify-checksums",
          description:
            "Verifies plugin files against WordPress.org’s checksums",
          args: {
            name: "plugin",
            isOptional: true,
            isVariadic: true,
            description: "One or more plugins to verify",
          },
          options: [
            {
              name: "--all",
              description: "If set, all plugins will be verified",
            },
            {
              name: "--strict",
              description:
                "If set, even “soft changes” like readme.txt changes will trigger checksum errors",
            },
            {
              name: "--version",
              requiresSeparator: true,
              description: "Verify checksums against a specific plugin version",
              args: { name: "version" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "csv" },
                  { name: "yaml" },
                  { name: "count" },
                ],
              },
            },
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            excludeOption("plugin names"),
            {
              name: "--exclude-mu-plugins",
              description: "Exclude must-use plugins from verification",
            },
          ],
        },
      ],
    },
    {
      name: "post",
      description: "Manages posts, content, and meta",
      options: [...globalParameters],
      subcommands: [
        {
          name: "block",
          description: "Manages blocks within post content",
          subcommands: [
            {
              name: "clone",
              description: "Clones a block within a post",
              args: [
                { name: "id", description: "The ID of the post" },
                {
                  name: "source-index",
                  description: "Index of the block to clone (0-indexed)",
                },
              ],
              options: [
                {
                  name: "--position",
                  requiresSeparator: true,
                  description:
                    "Where to insert the cloned block. Accepts 'after', 'before', 'start', 'end', or a numeric index",
                  args: { name: "position", default: "after" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new block index",
                },
              ],
            },
            {
              name: "count",
              description: "Counts blocks across multiple posts",
              args: {
                name: "id",
                description:
                  "Optional post IDs. If not specified, queries all posts",
                isOptional: true,
                isVariadic: true,
              },
              options: [
                {
                  name: "--block",
                  requiresSeparator: true,
                  description: "Only count specific block type",
                  args: { name: "block-name" },
                },
                {
                  name: "--post-type",
                  requiresSeparator: true,
                  description:
                    "Limit to specific post type(s). Comma-separated",
                  args: { name: "type", default: "post,page" },
                },
                {
                  name: "--post-status",
                  requiresSeparator: true,
                  description: "Post status to include",
                  args: { name: "status", default: "publish" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Output format",
                  args: {
                    name: "format",
                    suggestions: ["table", "json", "csv", "yaml", "count"],
                    default: "table",
                  },
                },
              ],
            },
            {
              name: "export",
              description: "Exports block content to a file",
              args: {
                name: "id",
                description: "The ID of the post to export blocks from",
              },
              options: [
                {
                  name: "--file",
                  requiresSeparator: true,
                  description:
                    "Output file path. If not specified, outputs to STDOUT",
                  args: { name: "file", template: "filepaths" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Export format",
                  args: {
                    name: "format",
                    suggestions: ["json", "yaml", "html"],
                    default: "json",
                  },
                },
                {
                  name: "--raw",
                  description: "Include innerHTML in JSON/YAML output",
                },
              ],
            },
            {
              name: "extract",
              description: "Extracts data from blocks",
              args: { name: "id", description: "The ID of the post" },
              options: [
                {
                  name: "--block",
                  requiresSeparator: true,
                  description: "Filter by block type",
                  args: { name: "block-name" },
                },
                {
                  name: "--index",
                  requiresSeparator: true,
                  description: "Get from specific block index",
                  args: { name: "index" },
                },
                {
                  name: "--attr",
                  requiresSeparator: true,
                  description: "Extract specific attribute value",
                  args: { name: "attr" },
                },
                { name: "--content", description: "Extract innerHTML content" },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Output format",
                  args: {
                    name: "format",
                    suggestions: ["json", "yaml", "csv", "ids"],
                    default: "json",
                  },
                },
              ],
            },
            {
              name: "get",
              description: "Gets a single block by index",
              args: [
                { name: "id", description: "The ID of the post" },
                { name: "index", description: "The block index (0-indexed)" },
              ],
              options: [
                { name: "--raw", description: "Include innerHTML in output" },
                formatOption(["json", "yaml"], "json"),
              ],
            },
            {
              name: "import",
              description: "Imports blocks from a file into a post",
              args: {
                name: "id",
                description: "The ID of the post to import blocks into",
              },
              options: [
                {
                  name: "--file",
                  requiresSeparator: true,
                  description:
                    "Input file path. If not specified, reads from STDIN",
                  args: { name: "file", template: "filepaths" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description:
                    "Where to insert imported blocks. Accepts 'start', 'end', or a numeric index",
                  args: { name: "position", default: "end" },
                },
                {
                  name: "--replace",
                  description:
                    "Replace all existing blocks instead of appending",
                },
                {
                  name: "--porcelain",
                  description: "Output just the number of blocks imported",
                },
              ],
            },
            {
              name: "insert",
              description:
                "Inserts a block into a post at a specified position",
              args: [
                { name: "id", description: "The ID of the post to modify" },
                {
                  name: "block-name",
                  description: "The block type name (e.g., 'core/paragraph')",
                },
              ],
              options: [
                {
                  name: "--content",
                  requiresSeparator: true,
                  description: "The inner content/HTML for the block",
                  args: { name: "content" },
                },
                {
                  name: "--attrs",
                  requiresSeparator: true,
                  description: "Block attributes as JSON",
                  args: { name: "attrs" },
                },
                {
                  name: "--position",
                  requiresSeparator: true,
                  description:
                    "Position to insert the block (0-indexed). Use 'start' or 'end'",
                  args: { name: "position", default: "end" },
                },
                { name: "--porcelain", description: "Output just the post ID" },
              ],
            },
            {
              name: "list",
              description: "Lists blocks in a post with counts",
              args: {
                name: "id",
                description: "The ID of the post to analyze",
              },
              options: [
                {
                  name: "--nested",
                  description: "Include nested/inner blocks in the list",
                },
                formatOption(
                  ["table", "csv", "json", "yaml", "count"],
                  "table"
                ),
              ],
            },
            {
              name: "move",
              description: "Moves a block from one position to another",
              args: [
                { name: "id", description: "The ID of the post" },
                {
                  name: "from-index",
                  description: "Current block index (0-indexed)",
                },
                {
                  name: "to-index",
                  description: "Target position index (0-indexed)",
                },
              ],
              options: [
                { name: "--porcelain", description: "Output just the post ID" },
              ],
            },
            {
              name: "parse",
              description: "Parses and displays the block structure of a post",
              args: { name: "id", description: "The ID of the post to parse" },
              options: [
                {
                  name: "--raw",
                  description: "Include raw innerHTML in output",
                },
                formatOption(["json", "yaml"], "json"),
              ],
            },
            {
              name: "remove",
              description: "Removes blocks from a post by name or index",
              args: [
                { name: "id", description: "The ID of the post to modify" },
                {
                  name: "block-name",
                  description:
                    "The block type name to remove (e.g., 'core/paragraph')",
                  isOptional: true,
                },
              ],
              options: [
                {
                  name: "--index",
                  requiresSeparator: true,
                  description:
                    "Remove block at specific index (0-indexed). Can be comma-separated for multiple indices",
                  args: { name: "index" },
                },
                {
                  name: "--all",
                  description: "Remove all blocks of the specified type",
                },
                {
                  name: "--porcelain",
                  description: "Output just the number of blocks removed",
                },
              ],
            },
            {
              name: "render",
              description: "Renders blocks from a post to HTML",
              args: { name: "id", description: "The ID of the post to render" },
              options: [
                {
                  name: "--block",
                  requiresSeparator: true,
                  description: "Only render blocks of this type",
                  args: { name: "block-name" },
                },
              ],
            },
            {
              name: "replace",
              description: "Replaces blocks in a post",
              args: [
                { name: "id", description: "The ID of the post to modify" },
                {
                  name: "old-block-name",
                  description: "The block type name to replace",
                },
                {
                  name: "new-block-name",
                  description: "The new block type name",
                },
              ],
              options: [
                {
                  name: "--attrs",
                  requiresSeparator: true,
                  description: "New block attributes as JSON",
                  args: { name: "attrs" },
                },
                {
                  name: "--content",
                  requiresSeparator: true,
                  description:
                    "New block content. Use '{content}' to preserve original content",
                  args: { name: "content" },
                },
                {
                  name: "--all",
                  description:
                    "Replace all matching blocks. By default, only the first match is replaced",
                },
                {
                  name: "--porcelain",
                  description: "Output just the number of blocks replaced",
                },
              ],
            },
            {
              name: "update",
              description: "Updates a block's attributes or content by index",
              args: [
                { name: "id", description: "The ID of the post" },
                {
                  name: "index",
                  description: "The block index to update (0-indexed)",
                },
              ],
              options: [
                {
                  name: "--attrs",
                  requiresSeparator: true,
                  description:
                    "Block attributes as JSON. Merges with existing attributes by default",
                  args: { name: "attrs" },
                },
                {
                  name: "--content",
                  requiresSeparator: true,
                  description: "New innerHTML content for the block",
                  args: { name: "content" },
                },
                {
                  name: "--replace-attrs",
                  description: "Replace all attributes instead of merging",
                },
                { name: "--porcelain", description: "Output just the post ID" },
              ],
            },
          ],
        },
        {
          name: "create",
          description: "Creates a new post",
          args: {
            name: "file",
            isOptional: true,
            description:
              "Read post content from <file>. If this value is present, the --post_content argument will be ignored. Passing - as the filename will cause post content to be read from STDIN",
          },
          options: [
            {
              name: "--post_author",
              requiresSeparator: true,
              description:
                "The ID of the user who added the post. Default is the current user ID",
              args: { name: "post_author" },
            },
            {
              name: "--post_date",
              requiresSeparator: true,
              description: "The date of the post. Default is the current time",
              args: { name: "post_date" },
            },
            {
              name: "--post_date_gmt",
              requiresSeparator: true,
              description:
                "The date of the post in the GMT timezone. Default is the value of $post_date",
              args: { name: "post_date_gmt" },
            },
            {
              name: "--post_content",
              requiresSeparator: true,
              description: "The post content. Default empty",
              args: { name: "post_content" },
            },
            {
              name: "--post_content_filtered",
              requiresSeparator: true,
              description: "The filtered post content. Default empty",
              args: { name: "post_content_filtered" },
            },
            {
              name: "--post_title",
              requiresSeparator: true,
              description: "The post title. Default empty",
              args: { name: "post_title" },
            },
            {
              name: "--post_excerpt",
              requiresSeparator: true,
              description: "The post excerpt. Default empty",
              args: { name: "post_excerpt" },
            },
            {
              name: "--post_status",
              requiresSeparator: true,
              description: "The post status. Default ‘draft’",
              args: { name: "post_status" },
            },
            {
              name: "--post_type",
              requiresSeparator: true,
              description: "The post type. Default ‘post’",
              args: { name: "post_type" },
            },
            {
              name: "--comment_status",
              requiresSeparator: true,
              description:
                "Whether the post can accept comments. Accepts ‘open’ or ‘closed’. Default is the value of ‘default_comment_status’ option",
              args: {
                name: "comment_status",
                suggestions: [{ name: "open" }, { name: "closed" }],
              },
            },
            {
              name: "--ping_status",
              requiresSeparator: true,
              description:
                "Whether the post can accept pings. Accepts ‘open’ or ‘closed’. Default is the value of ‘default_ping_status’ option",
              args: {
                name: "ping_status",
                suggestions: [{ name: "open" }, { name: "closed" }],
              },
            },
            {
              name: "--post_password",
              requiresSeparator: true,
              description: "The password to access the post. Default empty",
              args: { name: "post_password" },
            },
            {
              name: "--post_name",
              requiresSeparator: true,
              description:
                "The post name. Default is the sanitized post title when creating a new post",
              args: { name: "post_name" },
            },
            {
              name: "--from-post",
              requiresSeparator: true,
              description: "Post id of a post to be duplicated",
              args: { name: "post_id" },
            },
            {
              name: "--to_ping",
              requiresSeparator: true,
              description:
                "Space or carriage return-separated list of URLs to ping. Default empty",
              args: { name: "to_ping" },
            },
            {
              name: "--pinged",
              requiresSeparator: true,
              description:
                "Space or carriage return-separated list of URLs that have been pinged. Default empty",
              args: { name: "pinged" },
            },
            {
              name: "--post_modified",
              requiresSeparator: true,
              description:
                "The date when the post was last modified. Default is the current time",
              args: { name: "post_modified" },
            },
            {
              name: "--post_modified_gmt",
              requiresSeparator: true,
              description:
                "The date when the post was last modified in the GMT timezone. Default is the current time",
              args: { name: "post_modified_gmt" },
            },
            {
              name: "--post_parent",
              requiresSeparator: true,
              description:
                "Set this for the post it belongs to, if any. Default 0",
              args: {
                name: "post_parent",
                suggestions: [{ name: "0" }],
              },
            },
            {
              name: "--menu_order",
              requiresSeparator: true,
              description:
                "The order the post should be displayed in. Default 0",
              args: {
                name: "menu_order",
                suggestions: [{ name: "0" }],
              },
            },
            {
              name: "--post_mime_type",
              requiresSeparator: true,
              description: "The mime type of the post. Default empty",
              args: { name: "post_mime_type" },
            },
            {
              name: "--guid",
              requiresSeparator: true,
              description:
                "Global Unique ID for referencing the post. Default empty",
              args: { name: "guid" },
            },
            {
              name: "--post_category",
              requiresSeparator: true,
              description:
                "Array of category names, slugs, or IDs. Defaults to value of the ‘default_category’ option",
              args: { name: "post_category" },
            },
            {
              name: "--tags_input",
              requiresSeparator: true,
              description: "Array of tag names, slugs, or IDs. Default empty",
              args: { name: "tags_input" },
            },
            {
              name: "--tax_input",
              requiresSeparator: true,
              description:
                "Array of taxonomy terms keyed by their taxonomy name. Default empty",
              args: { name: "tax_input" },
            },
            {
              name: "--meta_input",
              requiresSeparator: true,
              description:
                "Array in JSON format of post meta values keyed by their post meta key. Default empty",
              args: { name: "meta_input" },
            },
            {
              name: "--page_template",
              requiresSeparator: true,
              description: "Page template to use",
              args: { name: "page_template" },
            },
            {
              name: "--import_id",
              requiresSeparator: true,
              description:
                "The post ID to be used when inserting a new post. If specified, must not match any existing post ID",
              args: { name: "import_id" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Associative args for the new post. See wp_insert_post()",
            },
            {
              name: "--edit",
              description:
                "Immediately open system’s editor to write or edit post content. If content is read from a file, from STDIN, or from the --post_content argument, that text will be loaded into the editor",
            },
            {
              name: "--porcelain",
              description: "Output just the new post id",
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes an existing post",
          args: {
            name: "id",
            isVariadic: true,
            description: "One or more IDs of posts to delete",
          },
          options: [
            {
              name: "--force",
              description: "Skip the trash bin",
            },
            {
              name: "--defer-term-counting",
              description:
                "Recalculate term count in batch, for a performance boost",
            },
          ],
        },
        {
          name: "edit",
          description: "Launches system editor to edit post content",
          args: {
            name: "id",
            description: "The ID of the post to edit",
          },
        },
        {
          name: "exists",
          description: "Verifies whether a post exists",
          args: {
            name: "id",
            description: "The ID of the post to check",
          },
        },
        {
          name: "generate",
          description: "Generates some posts",
          options: [
            {
              name: "--count",
              requiresSeparator: true,
              description: "How many posts to generate?",
              args: {
                name: "number",
                suggestions: [{ name: "100" }],
              },
            },
            {
              name: "--post_type",
              requiresSeparator: true,
              description: "The type of the generated posts",
              args: {
                name: "type",
                suggestions: [{ name: "post" }],
              },
            },
            {
              name: "--post_status",
              requiresSeparator: true,
              description: "The status of the generated posts",
              args: {
                name: "status",
                suggestions: [{ name: "publish" }],
              },
            },
            {
              name: "--post_title",
              requiresSeparator: true,
              description: "The post title",
              args: { name: "post_title" },
            },
            {
              name: "--post_author",
              requiresSeparator: true,
              description: "The author of the generated posts",
              args: { name: "login" },
            },
            {
              name: "--post_date",
              requiresSeparator: true,
              description:
                "The date of the generated posts. Default: current date",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--post_date_gmt",
              requiresSeparator: true,
              description:
                "The GMT date of the generated posts. Default: value of post_date (or current date if it’s not set)",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--post_content",
              description:
                "If set, the command reads the post_content from STDIN",
            },
            {
              name: "--max_depth",
              requiresSeparator: true,
              description:
                "For hierarchical post types, generate child posts down to a certain depth",
              args: {
                name: "number",
                suggestions: [{ name: "1" }],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [{ name: "progress" }, { name: "ids" }],
              },
            },
          ],
        },
        {
          name: "get",
          description: "Gets details about a post",
          args: {
            name: "id",
            description: "The ID of the post to get",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole post, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "has-block",
          description: "Checks if a post contains a specific block type",
          args: [
            { name: "id", description: "The ID of the post to check" },
            {
              name: "block-name",
              description:
                "The block type name to check for (e.g., 'core/paragraph')",
            },
          ],
        },
        {
          name: "has-blocks",
          description: "Checks if a post contains any blocks",
          args: { name: "id", description: "The ID of the post to check" },
        },
        {
          name: "list",
          description: "Gets a list of posts",
          options: [
            {
              name: ["--p", "--ID"],
              requiresSeparator: true,
              description:
                "Filter by post ID. `--ID` is the name of the column this filters and is accepted as an alias",
              args: { name: "id" },
            },
            {
              name: ["--title", "--post_title"],
              requiresSeparator: true,
              description:
                "Filter by post title, matched in full. `--post_title` is the name of the column this filters and is accepted as an alias",
              args: { name: "title" },
            },
            {
              name: ["--name", "--post_name"],
              requiresSeparator: true,
              description:
                "Filter by post slug. `--post_name` is the name of the column this filters and is accepted as an alias",
              args: { name: "slug" },
            },
            {
              name: ["--author", "--post_author"],
              requiresSeparator: true,
              description:
                "Filter by the ID of the post's author. `--post_author` is the name of the column this filters and is accepted as an alias",
              args: { name: "author" },
            },
            {
              name: "--author_name",
              requiresSeparator: true,
              description: "Filter by the 'user_nicename' of the post's author",
              args: { name: "author_name" },
            },
            {
              name: "--cat",
              requiresSeparator: true,
              description:
                "Filter by category ID. Accepts a comma-separated list to match any of them, and a negative ID excludes that category instead",
              args: { name: "cat" },
            },
            {
              name: "--category_name",
              requiresSeparator: true,
              description: "Filter by category slug",
              args: { name: "category_name" },
            },
            {
              name: "--tag",
              requiresSeparator: true,
              description:
                "Filter by tag slug. Accepts a comma-separated list to match any of them, or a '+'-separated list to require all of them",
              args: { name: "tag" },
            },
            {
              name: "--post_type",
              requiresSeparator: true,
              description:
                "Filter by post type. Defaults to 'post'. Accepts a comma-separated list, or 'any' for every type registered without 'exclude_from_search'",
              args: { name: "post_type" },
            },
            {
              name: "--post_status",
              requiresSeparator: true,
              description:
                "Filter by post status. Defaults to 'any', which is every status registered without 'exclude_from_search' - so trashed and auto-draft posts are left out until asked for by name, e.g. `--post_status=trash`",
              args: { name: "post_status" },
            },
            {
              name: "--post_parent",
              requiresSeparator: true,
              description: "Filter by the ID of the parent post",
              args: { name: "post_parent" },
            },
            {
              name: "--post_mime_type",
              requiresSeparator: true,
              description: "Filter by MIME type. Only attachments carry one",
              args: { name: "post_mime_type" },
            },
            {
              name: "--menu_order",
              requiresSeparator: true,
              description: "Filter by menu order",
              args: { name: "menu_order" },
            },
            {
              name: "--comment_status",
              requiresSeparator: true,
              description:
                "Filter by comment status. Accepts 'open' or 'closed'",
              args: { name: "comment_status" },
            },
            {
              name: "--ping_status",
              requiresSeparator: true,
              description: "Filter by ping status. Accepts 'open' or 'closed'",
              args: { name: "ping_status" },
            },
            {
              name: "--comment_count",
              requiresSeparator: true,
              description: "Filter by number of comments",
              args: { name: "comment_count" },
            },
            {
              name: "--s",
              requiresSeparator: true,
              description: "Only list the posts matching this search term",
              args: { name: "string" },
            },
            {
              name: "--year",
              requiresSeparator: true,
              description: "Filter by four-digit year, e.g. 2024",
              args: { name: "year" },
            },
            {
              name: "--monthnum",
              requiresSeparator: true,
              description: "Filter by month number, 1 to 12",
              args: { name: "monthnum" },
            },
            {
              name: "--day",
              requiresSeparator: true,
              description: "Filter by day of the month, 1 to 31",
              args: { name: "day" },
            },
            {
              name: "--hour",
              requiresSeparator: true,
              description: "Filter by hour, 0 to 23",
              args: { name: "hour" },
            },
            {
              name: "--minute",
              requiresSeparator: true,
              description: "Filter by minute, 0 to 59",
              args: { name: "minute" },
            },
            {
              name: "--second",
              requiresSeparator: true,
              description: "Filter by second, 0 to 59",
              args: { name: "second" },
            },
            {
              name: "--m",
              requiresSeparator: true,
              description: "Filter by year and month together, e.g. 202401",
              args: { name: "yearmonth" },
            },
            {
              name: "--w",
              requiresSeparator: true,
              description: "Filter by week of the year, 0 to 53",
              args: { name: "week" },
            },
            {
              name: "--meta_key",
              requiresSeparator: true,
              description:
                "Filter by posts having this meta key. Pair it with `--meta_value` to filter on the value as well",
              args: { name: "meta_key" },
            },
            {
              name: "--meta_value",
              requiresSeparator: true,
              description:
                "Filter by this meta value. Needs `--meta_key` to say which key it belongs to",
              args: { name: "meta_value" },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description:
                "Order the results by this field. Accepts what WP_Query accepts, e.g. 'date', 'title', 'ID', 'menu_order', 'rand', or 'meta_value' alongside `--meta_key`",
              args: { name: "orderby" },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Direction to order by. Accepts 'ASC' or 'DESC'",
              args: { name: "order" },
            },
            {
              name: "--post__in",
              requiresSeparator: true,
              description:
                "Only list the posts with these IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--post__not_in",
              requiresSeparator: true,
              description: "Exclude the posts with these IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--post_name__in",
              requiresSeparator: true,
              description:
                "Only list the posts with these slugs (comma-separated). Unlike `--name` this is not a single-post query, so it reaches drafts as well",
              args: { name: "slugs" },
            },
            {
              name: "--post_parent__in",
              requiresSeparator: true,
              description:
                "Only list the posts whose parent is one of these IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--post_parent__not_in",
              requiresSeparator: true,
              description:
                "Exclude the posts whose parent is one of these IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--author__in",
              requiresSeparator: true,
              description:
                "Only list the posts by these author IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--author__not_in",
              requiresSeparator: true,
              description:
                "Exclude the posts by these author IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--category__in",
              requiresSeparator: true,
              description:
                "Only list the posts in these category IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--category__and",
              requiresSeparator: true,
              description:
                "Only list the posts in all of these category IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--category__not_in",
              requiresSeparator: true,
              description:
                "Exclude the posts in these category IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--tag_id",
              requiresSeparator: true,
              description: "Filter by tag ID",
              args: { name: "tag_id" },
            },
            {
              name: "--tag__in",
              requiresSeparator: true,
              description:
                "Only list the posts with these tag IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--tag__and",
              requiresSeparator: true,
              description:
                "Only list the posts with all of these tag IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--tag__not_in",
              requiresSeparator: true,
              description:
                "Exclude the posts with these tag IDs (comma-separated)",
              args: { name: "ids" },
            },
            {
              name: "--tag_slug__in",
              requiresSeparator: true,
              description:
                "Only list the posts with these tag slugs (comma-separated)",
              args: { name: "slugs" },
            },
            {
              name: "--tag_slug__and",
              requiresSeparator: true,
              description:
                "Only list the posts with all of these tag slugs (comma-separated)",
              args: { name: "slugs" },
            },
            {
              name: "--page_id",
              requiresSeparator: true,
              description:
                "Filter by page ID. Needs `--post_type=page` to match anything",
              args: { name: "page_id" },
            },
            {
              name: "--pagename",
              requiresSeparator: true,
              description:
                "Filter by page slug. Needs `--post_type=page` to match anything",
              args: { name: "pagename" },
            },
            {
              name: "--attachment_id",
              requiresSeparator: true,
              description:
                "Filter by attachment ID. Needs `--post_type=attachment` to match anything",
              args: { name: "attachment_id" },
            },
            {
              name: "--date_query",
              requiresSeparator: true,
              description:
                "Filter by a date query, given as JSON. See WP_Date_Query",
              args: { name: "json" },
            },
            {
              name: "--meta_query",
              requiresSeparator: true,
              description:
                "Filter by a meta query, given as JSON. See WP_Meta_Query",
              args: { name: "json" },
            },
            {
              name: "--tax_query",
              requiresSeparator: true,
              description:
                "Filter by a taxonomy query, given as JSON. See WP_Tax_Query",
              args: { name: "json" },
            },
            {
              name: "--meta_compare",
              requiresSeparator: true,
              description:
                "Operator to test `--meta_value` with, e.g. '=', '!=', '>' or 'LIKE'",
              args: { name: "meta_compare" },
            },
            {
              name: "--sentence",
              requiresSeparator: true,
              description:
                "Match `--s` as one phrase rather than as separate words. Accepts 1 or 0",
              args: { name: "sentence" },
            },
            {
              name: "--exact",
              requiresSeparator: true,
              description:
                "Match `--s` against the whole column rather than part of it. Accepts 1 or 0",
              args: { name: "exact" },
            },
            {
              name: "--search_columns",
              requiresSeparator: true,
              description:
                "Comma-separated list of columns `--s` looks in. Accepts 'post_title', 'post_excerpt' and 'post_content'. Needs WordPress 6.2 or later",
              args: { name: "columns" },
            },
            {
              name: "--perm",
              requiresSeparator: true,
              description:
                "Filter by what the current user may do with the post. Accepts 'readable' or 'editable'; pair it with the global `--user` argument, since WP-CLI is no user by default",
              args: { name: "perm" },
            },
            {
              name: "--posts_per_page",
              requiresSeparator: true,
              description:
                "How many posts to return. Defaults to -1, meaning every post",
              args: { name: "number" },
            },
            {
              name: "--paged",
              requiresSeparator: true,
              description:
                "Which page of results to return, counted in `--posts_per_page` steps",
              args: { name: "paged" },
            },
            {
              name: "--offset",
              requiresSeparator: true,
              description:
                "How many posts to skip. Needs `--posts_per_page` set to something other than -1, which otherwise takes precedence",
              args: { name: "offset" },
            },
            {
              name: "--nopaging",
              requiresSeparator: true,
              description:
                "Return every post, ignoring `--posts_per_page`. Accepts 1 or 0",
              args: { name: "nopaging" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description: "One or more args to pass to WP_Query",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each post",
              args: {
                name: "fields",
                suggestions: [
                  { name: "ID" },
                  { name: "post_title" },
                  { name: "post_name" },
                  { name: "post_date" },
                  { name: "post_status" },
                  { name: "post_author" },
                  { name: "post_date_gmt" },
                  { name: "post_content" },
                  { name: "post_excerpt" },
                  { name: "comment_status" },
                  { name: "ping_status" },
                  { name: "post_password" },
                  { name: "to_ping" },
                  { name: "pinged" },
                  { name: "post_modified" },
                  { name: "post_modified_gmt" },
                  { name: "post_content_filtered" },
                  { name: "post_parent" },
                  { name: "guid" },
                  { name: "menu_order" },
                  { name: "post_type" },
                  { name: "post_mime_type" },
                  { name: "comment_count" },
                  { name: "filter" },
                  { name: "url" },
                ],
              },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: {
                name: "fields",
                suggestions: [
                  { name: "ID" },
                  { name: "post_title" },
                  { name: "post_name" },
                  { name: "post_date" },
                  { name: "post_status" },
                  { name: "post_author" },
                  { name: "post_date_gmt" },
                  { name: "post_content" },
                  { name: "post_excerpt" },
                  { name: "comment_status" },
                  { name: "ping_status" },
                  { name: "post_password" },
                  { name: "to_ping" },
                  { name: "pinged" },
                  { name: "post_modified" },
                  { name: "post_modified_gmt" },
                  { name: "post_content_filtered" },
                  { name: "post_parent" },
                  { name: "guid" },
                  { name: "menu_order" },
                  { name: "post_type" },
                  { name: "post_mime_type" },
                  { name: "comment_count" },
                  { name: "filter" },
                  { name: "url" },
                ],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "meta",
          description: "Adds, updates, deletes, and lists post custom fields",
          subcommands: [
            {
              name: "clean-duplicates",
              description: "Cleans up duplicate post meta values on a post",
              args: [
                {
                  name: "id",
                  description: "ID of the post to clean",
                },
                {
                  name: "key",
                  description: "Meta key to clean up",
                },
              ],
            },
            {
              name: "add",
              description: "Add a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to create",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value of the meta field. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Delete a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  isOptional: true,
                  description: "The name of the meta field to delete",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value to delete. If omitted, all rows with key will deleted",
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Delete all meta for the object",
                },
              ],
            },
            {
              name: "get",
              description: "Get meta field value",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
              ],
              options: [
                singleOption,
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Get value in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "var_export" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all metadata associated with an object",
              args: {
                name: "id",
                description: "ID for the object",
              },
              options: [
                {
                  name: "--keys",
                  requiresSeparator: true,
                  description: "Limit output to metadata of specific keys",
                  args: { name: "keys" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific row fields. Defaults to id,meta_key,meta_value",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                      { name: "count" },
                    ],
                  },
                },
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "fields",
                    suggestions: [
                      { name: "id" },
                      { name: "meta_key" },
                      { name: "meta_value" },
                    ],
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "order",
                    suggestions: [{ name: "asc" }, { name: "desc" }],
                  },
                },
                {
                  name: "--unserialize",
                  description: "Unserialize meta_value output",
                },
              ],
            },
            {
              name: "patch",
              description: "Update a nested value for a meta field",
              args: [
                {
                  name: "action",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Get a nested value from a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Update a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "revision",
          description: "Manages post revisions",
          subcommands: [
            {
              name: "diff",
              description: "Shows the difference between two revisions",
              args: [
                {
                  name: "from",
                  description: "The 'from' revision ID or post ID",
                },
                {
                  name: "to",
                  description:
                    "The 'to' revision ID or post ID. If not provided, compares with the current post",
                  isOptional: true,
                },
              ],
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Compare specific field(s). Default: post_content",
                  args: { name: "field" },
                },
              ],
            },
            {
              name: "prune",
              description: "Deletes old post revisions",
              args: {
                name: "post-id",
                description:
                  "One or more post IDs to prune revisions for. If not provided, prunes revisions for all posts",
                isOptional: true,
                isVariadic: true,
              },
              options: [
                {
                  name: "--latest",
                  requiresSeparator: true,
                  description:
                    "Keep only the latest N revisions per post. Older revisions will be deleted",
                  args: { name: "limit" },
                },
                {
                  name: "--earliest",
                  requiresSeparator: true,
                  description:
                    "Keep only the earliest N revisions per post. Newer revisions will be deleted",
                  args: { name: "limit" },
                },
                { name: "--yes", description: "Skip confirmation prompt" },
              ],
            },
            {
              name: "restore",
              description: "Restores a post revision",
              args: {
                name: "revision_id",
                description: "The revision ID to restore",
              },
            },
          ],
        },
        {
          name: "term",
          description: "Adds, updates, removes, and lists post terms",
          subcommands: [
            {
              name: "add",
              description: "Add a term to an object",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  description: "The name of the taxonomy type to be added",
                },
                {
                  name: "term",
                  isVariadic: true,
                  description: "The slug of the term or terms to be added",
                },
              ],
              options: [
                {
                  name: "--by",
                  requiresSeparator: true,
                  description:
                    "Explicitly handle the term value as a slug or id",
                  args: {
                    name: "field",
                    suggestions: [{ name: "slug" }, { name: "id" }],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all terms associated with an object",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  isVariadic: true,
                  description: "One or more taxonomies to list",
                },
              ],
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each term",
                  args: {
                    name: "field",
                    suggestions: [
                      { name: "term_id" },
                      { name: "name" },
                      { name: "slug" },
                      { name: "taxonomy" },
                      { name: "term_taxonomy_id" },
                      { name: "description" },
                      { name: "term_group" },
                      { name: "parent" },
                      { name: "count" },
                    ],
                  },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific row fields",
                  args: {
                    name: "fields",
                    suggestions: [
                      { name: "term_id" },
                      { name: "name" },
                      { name: "slug" },
                      { name: "taxonomy" },
                      { name: "term_taxonomy_id" },
                      { name: "description" },
                      { name: "term_group" },
                      { name: "parent" },
                      { name: "count" },
                    ],
                  },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                      { name: "count" },
                      { name: "ids" },
                    ],
                  },
                },
              ],
            },
            {
              name: "remove",
              description: "Remove a term from an object",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  description: "The name of the term’s taxonomy",
                },
                {
                  name: "term",
                  isOptional: true,
                  isVariadic: true,
                  description:
                    "The slug of the term or terms to be removed from the object",
                },
              ],
              options: [
                {
                  name: "--by",
                  requiresSeparator: true,
                  description:
                    "Explicitly handle the term value as a slug or id",
                  args: {
                    name: "field",
                    suggestions: [{ name: "slug" }, { name: "id" }],
                  },
                },
                {
                  name: "--all",
                  description: "Remove all terms from the object",
                },
              ],
            },
            {
              name: "set",
              description: "Set object terms",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  description: "The name of the taxonomy type to be updated",
                },
                {
                  name: "term",
                  isVariadic: true,
                  description: "The slug of the term or terms to be updated",
                },
              ],
              options: [
                {
                  name: "--by",
                  requiresSeparator: true,
                  description:
                    "Explicitly handle the term value as a slug or id",
                  args: {
                    name: "field",
                    suggestions: [{ name: "slug" }, { name: "id" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "update",
          description: "Updates one or more existing posts",
          args: [
            {
              name: "id",
              isVariadic: true,
              description: "One or more IDs of posts to update",
            },
            {
              name: "file",
              isOptional: true,
              description: "One or more fields to update. See wp_insert_post()",
            },
          ],
          options: [
            {
              name: "--post_author",
              requiresSeparator: true,
              description:
                "The ID of the user who added the post. Default is the current user ID",
              args: { name: "post_author" },
            },
            {
              name: "--post_date",
              requiresSeparator: true,
              description: "The date of the post. Default is the current time",
              args: { name: "post_date" },
            },
            {
              name: "--post_date_gmt",
              requiresSeparator: true,
              description:
                "The date of the post in the GMT timezone. Default is the value of $post_date",
              args: { name: "post_date_gmt" },
            },
            {
              name: "--post_content",
              requiresSeparator: true,
              description: "The post content. Default empty",
              args: { name: "post_content" },
            },
            {
              name: "--post_content_filtered",
              requiresSeparator: true,
              description: "The filtered post content. Default empty",
              args: { name: "post_content_filtered" },
            },
            {
              name: "--post_title",
              requiresSeparator: true,
              description: "The post title. Default empty",
              args: { name: "post_title" },
            },
            {
              name: "--post_excerpt",
              requiresSeparator: true,
              description: "The post excerpt. Default empty",
              args: { name: "post_excerpt" },
            },
            {
              name: "--post_status",
              requiresSeparator: true,
              description: "The post status. Default ‘draft’",
              args: { name: "post_status" },
            },
            {
              name: "--post_type",
              requiresSeparator: true,
              description: "The post type. Default ‘post’",
              args: { name: "post_type" },
            },
            {
              name: "--comment_status",
              requiresSeparator: true,
              description:
                "Whether the post can accept comments. Accepts ‘open’ or ‘closed’. Default is the value of ‘default_comment_status’ option",
              args: {
                name: "comment_status",
                suggestions: [{ name: "open" }, { name: "closed" }],
              },
            },
            {
              name: "--ping_status",
              requiresSeparator: true,
              description:
                "Whether the post can accept pings. Accepts ‘open’ or ‘closed’. Default is the value of ‘default_ping_status’ option",
              args: {
                name: "ping_status",
                suggestions: [{ name: "open" }, { name: "closed" }],
              },
            },
            {
              name: "--post_password",
              requiresSeparator: true,
              description: "The password to access the post. Default empty",
              args: { name: "post_password" },
            },
            {
              name: "--post_name",
              requiresSeparator: true,
              description:
                "The post name. Default is the sanitized post title when creating a new post",
              args: { name: "post_name" },
            },
            {
              name: "--to_ping",
              requiresSeparator: true,
              description:
                "Space or carriage return-separated list of URLs to ping. Default empty",
              args: { name: "to_ping" },
            },
            {
              name: "--pinged",
              requiresSeparator: true,
              description:
                "Space or carriage return-separated list of URLs that have been pinged. Default empty",
              args: { name: "pinged" },
            },
            {
              name: "--post_modified",
              requiresSeparator: true,
              description:
                "The date when the post was last modified. Default is the current time",
              args: { name: "post_modified" },
            },
            {
              name: "--post_modified_gmt",
              requiresSeparator: true,
              description:
                "The date when the post was last modified in the GMT timezone. Default is the current time",
              args: { name: "post_modified_gmt" },
            },
            {
              name: "--post_parent",
              requiresSeparator: true,
              description:
                "Set this for the post it belongs to, if any. Default 0",
              args: {
                name: "post_parent",
                suggestions: [{ name: "0" }],
              },
            },
            {
              name: "--menu_order",
              requiresSeparator: true,
              description:
                "The order the post should be displayed in. Default 0",
              args: {
                name: "menu_order",
                suggestions: [{ name: "0" }],
              },
            },
            {
              name: "--post_mime_type",
              requiresSeparator: true,
              description: "The mime type of the post. Default empty",
              args: { name: "post_mime_type" },
            },
            {
              name: "--guid",
              requiresSeparator: true,
              description:
                "Global Unique ID for referencing the post. Default empty",
              args: { name: "guid" },
            },
            {
              name: "--post_category",
              requiresSeparator: true,
              description:
                "Array of category names, slugs, or IDs. Defaults to value of the ‘default_category’ option",
              args: { name: "post_category" },
            },
            {
              name: "--tags_input",
              requiresSeparator: true,
              description: "Array of tag names, slugs, or IDs. Default empty",
              args: { name: "tags_input" },
            },
            {
              name: "--tax_input",
              requiresSeparator: true,
              description:
                "Array of taxonomy terms keyed by their taxonomy name. Default empty",
              args: { name: "tax_input" },
            },
            {
              name: "--meta_input",
              requiresSeparator: true,
              description:
                "Array in JSON format of post meta values keyed by their post meta key. Default empty",
              args: { name: "meta_input" },
            },
            {
              name: "--page_template",
              requiresSeparator: true,
              description: "Page template to use",
              args: { name: "page_template" },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "One or more fields to update. See wp_insert_post()",
            },
            {
              name: "--defer-term-counting",
              description:
                "Recalculate term count in batch, for a performance boost",
            },
          ],
        },
        {
          name: "url-to-id",
          description: "Gets the post ID for a given URL",
          args: {
            name: "url",
            description: "The URL of the post to get",
          },
        },
      ],
    },
    {
      name: "post-type",
      description: "Retrieves details on the site’s registered post types",
      options: [...globalParameters],
      subcommands: [
        {
          name: "get",
          description: "Gets details about a registered post type",
          args: {
            name: "post-type",
            description: "Post type slug",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole taxonomy, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "list",
          description: "Lists registered post types",
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Filter by one or more fields (see get_post_types() first parameter for a list of available fields)",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Prints the value of a single field for each post type",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific post type fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: "profile",
      description: "Quickly identify what's slow with WordPress",
      options: [...globalParameters],
      subcommands: [
        {
          name: "eval",
          description: "Profile arbitrary code execution",
          args: {
            name: "php-code",
            description: "The code to execute, as a string",
          },
          options: [
            {
              name: "--hook",
              requiresSeparator: true,
              description:
                "Focus on key metrics for all hooks, or callbacks on a specific hook",
              args: { name: "hook", isOptional: true },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Display one or more fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "yaml" },
                  { name: "csv" },
                ],
              },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Ascending or descending order",
              args: {
                name: "order",
                suggestions: [{ name: "ASC" }, { name: "DESC" }],
              },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Order by fields",
              args: { name: "orderby" },
            },
          ],
        },
        {
          name: "eval-file",
          description: "Profile execution of an arbitrary file",
          args: {
            name: "file",
            template: "filepaths",
            description: "The path to the PHP file to execute and profile",
          },
          options: [
            {
              name: "--hook",
              requiresSeparator: true,
              description:
                "Focus on key metrics for all hooks, or callbacks on a specific hook",
              args: { name: "hook", isOptional: true },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Display one or more fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "yaml" },
                  { name: "csv" },
                ],
              },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Ascending or descending order",
              args: {
                name: "order",
                suggestions: [{ name: "ASC" }, { name: "DESC" }],
              },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Order by fields",
              args: { name: "orderby" },
            },
          ],
        },
        {
          name: "hook",
          description:
            "Profile key metrics for WordPress hooks (actions and filters)",
          args: {
            name: "hook",
            isOptional: true,
            description:
              "Drill into key metrics of callbacks on a specific WordPress hook",
          },
          options: [
            {
              name: "--all",
              description: "Profile callbacks for all WordPress hooks",
            },
            {
              name: "--spotlight",
              description: "Filter out logs with zero-ish values from the set",
            },
            {
              name: "--url",
              requiresSeparator: true,
              description:
                "Execute a request against a specified URL. Defaults to the home URL",
              args: { name: "url" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Display one or more fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "yaml" },
                  { name: "csv" },
                ],
              },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Ascending or descending order",
              args: {
                name: "order",
                suggestions: [{ name: "ASC" }, { name: "DESC" }],
              },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Order by fields",
              args: { name: "orderby" },
            },
            {
              name: "--search",
              requiresSeparator: true,
              description:
                "Filter callbacks to those matching the given search pattern (case-insensitive)",
              args: { name: "pattern" },
            },
          ],
        },
        {
          name: "queries",
          description: "Profile database queries and their execution time",
          options: [
            {
              name: "--url",
              requiresSeparator: true,
              description:
                "Execute a request against a specified URL. Defaults to the home URL",
              args: { name: "url" },
            },
            {
              name: "--hook",
              requiresSeparator: true,
              description:
                "Filter queries to only show those executed during a specific hook",
              args: { name: "hook" },
            },
            {
              name: "--callback",
              requiresSeparator: true,
              description:
                "Filter queries to only show those executed by a specific callback",
              args: { name: "callback" },
            },
            {
              name: "--time_threshold",
              requiresSeparator: true,
              description:
                "Filter queries to only show those that took longer than or equal to a certain number of seconds",
              args: { name: "seconds" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific fields",
              args: { name: "fields" },
            },
            formatOption(["table", "json", "yaml", "csv"], "table"),
            {
              name: "--order",
              requiresSeparator: true,
              description: "Ascending or Descending order",
              args: {
                name: "order",
                suggestions: ["ASC", "DESC"],
                default: "ASC",
              },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Set orderby which field",
              args: { name: "fields" },
            },
          ],
        },
        {
          name: "stage",
          description:
            "Profile each stage of the WordPress load process (bootstrap, main_query, template)",
          args: {
            name: "stage",
            isOptional: true,
            description: "Drill down into a specific stage",
          },
          options: [
            {
              name: "--all",
              description: "Expand upon all stages",
            },
            {
              name: "--spotlight",
              description: "Filter out logs with zero-ish values from the set",
            },
            {
              name: "--url",
              requiresSeparator: true,
              description:
                "Execute a request against a specified URL. Defaults to the home URL",
              args: { name: "url" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Default is all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "yaml" },
                  { name: "csv" },
                ],
              },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description: "Ascending or descending order",
              args: {
                name: "order",
                suggestions: [{ name: "ASC" }, { name: "DESC" }],
              },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description: "Order by fields",
              args: { name: "orderby" },
            },
          ],
        },
      ],
    },
    {
      name: "rewrite",
      description:
        "Lists or flushes the site’s rewrite rules, updates the permalink structure",
      options: [...globalParameters],
      subcommands: [
        {
          name: "flush",
          description: "Flushes rewrite rules",
          options: [
            {
              name: "--hard",
              description:
                "Perform a hard flush – update .htaccess rules as well as rewrite rules in database. Works only on single site installs",
            },
          ],
        },
        {
          name: "list",
          description: "Gets a list of the current rewrite rules",
          options: [
            {
              name: "--match",
              requiresSeparator: true,
              description: "Show rewrite rules matching a particular URL",
              args: { name: "url" },
            },
            {
              name: "--source",
              requiresSeparator: true,
              description: "Show rewrite rules from a particular source",
              args: { name: "source" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to match,query,source",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "structure",
          description: "Updates the permalink structure",
          args: {
            name: "permastruct",
            description: "The new permalink structure to apply",
          },
          options: [
            {
              name: "--category-base",
              requiresSeparator: true,
              description:
                "Set the base for category permalinks, i.e. ‘/category/’",
              args: { name: "base" },
            },
            {
              name: "--tag-base",
              requiresSeparator: true,
              description: "Set the base for tag permalinks, i.e. ‘/tag/’",
              args: { name: "base" },
            },
            {
              name: "--hard",
              description:
                "Perform a hard flush – update .htaccess rules as well as rewrite rules in database. Works only on single site installs",
            },
          ],
        },
      ],
    },
    {
      name: "role",
      description:
        "Manages user roles, including creating new roles and resetting to defaults",
      options: [...globalParameters],
      subcommands: [
        {
          name: "create",
          description: "Creates a new role",
          args: [
            {
              name: "role-key",
              description: "The internal name of the role",
            },
            {
              name: "role-name",
              description: "The publicly visible name of the role",
            },
          ],
          options: [
            {
              name: "--clone",
              requiresSeparator: true,
              description: "Clone capabilities from an existing role",
              args: { name: "role" },
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes an existing role",
          args: {
            name: "role-key",
            description: "The internal name of the role",
          },
        },
        {
          name: "exists",
          description: "Checks if a role exists",
          args: {
            name: "role-key",
            description: "The internal name of the role",
          },
        },
        {
          name: "list",
          description: "Lists all roles",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific row fields",
              args: { name: "fields" },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "reset",
          description: "Resets any default role to default capabilities",
          args: {
            name: "role-key",
            isOptional: true,
            isVariadic: true,
            description: "The internal name of one or more roles to reset",
          },
          options: [
            {
              name: "--all",
              description: "If set, all default roles will be reset",
            },
          ],
        },
      ],
    },
    {
      name: "scaffold",
      description:
        "Generates code for post types, taxonomies, plugins, child themes, etc",
      options: [...globalParameters],
      subcommands: [
        {
          name: "block",
          description:
            "Generates PHP, JS and CSS code for registering a Gutenberg block for a plugin or theme",
          args: {
            name: "slug",
            description: "The internal name of the block",
          },
          options: [
            {
              name: "--title",
              requiresSeparator: true,
              description: "The display title for your block",
              args: { name: "title" },
            },
            {
              name: "--dashicon",
              requiresSeparator: true,
              description:
                "The dashicon to make it easier to identify your block",
              args: { name: "dashicon" },
            },
            {
              name: "--category",
              requiresSeparator: true,
              description:
                "The category name to help users browse and discover your block",
              args: {
                name: "category",
                suggestions: [
                  { name: "common" },
                  { name: "embed" },
                  { name: "formatting" },
                  { name: "layout" },
                  { name: "widgets" },
                ],
              },
            },
            {
              name: "--theme",
              description:
                "Create files in the active theme directory. Specify a theme with --theme=<theme> to have the file placed in that theme",
            },
            {
              name: "--plugin",
              requiresSeparator: true,
              description: "Create files in the given plugin’s directory",
              args: { name: "plugin" },
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: "child-theme",
          description: "Generates child theme based on an existing theme",
          args: {
            name: "slug",
            description: "The slug for the new child theme",
          },
          options: [
            {
              name: "--parent_theme",
              isRequired: true,
              requiresSeparator: true,
              description:
                "What to put in the ‘Template:’ header in ‘style.css’",
              args: { name: "slug" },
            },
            {
              name: "--theme_name",
              requiresSeparator: true,
              description:
                "What to put in the ‘Theme Name:’ header in ‘style.css’",
              args: { name: "title" },
            },
            {
              name: "--author",
              requiresSeparator: true,
              description: "What to put in the ‘Author:’ header in ‘style.css’",
              args: { name: "full-name" },
            },
            {
              name: "--author_uri",
              requiresSeparator: true,
              description:
                "What to put in the ‘Author URI:’ header in ‘style.css’",
              args: { name: "uri" },
            },
            {
              name: "--theme_uri",
              requiresSeparator: true,
              description:
                "What to put in the ‘Theme URI:’ header in ‘style.css’",
              args: { name: "uri" },
            },
            {
              name: "--activate",
              description: "Activate the newly created child theme",
            },
            {
              name: "--enable-network",
              description:
                "Enable the newly created child theme for the entire network",
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: "plugin",
          description: "Generates starter code for a plugin",
          args: {
            name: "slug",
            description: "The internal name of the plugin",
          },
          options: [
            {
              name: "--dir",
              requiresSeparator: true,
              description:
                "Put the new plugin in some arbitrary directory path. Plugin directory will be path plus supplied slug",
              args: { name: "dirname", template: "folders" },
            },
            {
              name: "--plugin_name",
              requiresSeparator: true,
              description: "What to put in the ‘Plugin Name:’ header",
              args: { name: "title" },
            },
            {
              name: "--plugin_description",
              requiresSeparator: true,
              description: "What to put in the ‘Description:’ header",
              args: { name: "description" },
            },
            {
              name: "--plugin_author",
              requiresSeparator: true,
              description: "What to put in the ‘Author:’ header",
              args: { name: "author" },
            },
            {
              name: "--plugin_author_uri",
              requiresSeparator: true,
              description: "What to put in the ‘Author URI:’ header",
              args: { name: "uri" },
            },
            {
              name: "--plugin_uri",
              requiresSeparator: true,
              description: "What to put in the ‘Plugin URI:’ header",
              args: { name: "uri" },
            },
            {
              name: "--skip-tests",
              description: "Don’t generate files for unit testing",
            },
            {
              name: "--ci",
              requiresSeparator: true,
              description:
                "Choose a configuration file for a continuous integration provider",
              args: {
                name: "provider",
                suggestions: [
                  { name: "circle" },
                  { name: "gitlab", icon: "fig://icon?type=gitlab" },
                  { name: "bitbucket" },
                  { name: "github", icon: "fig://icon?type=github" },
                ],
              },
            },
            {
              name: "--activate",
              description: "Activate the newly created plugin",
            },
            {
              name: "--activate-network",
              description: "Network activate the newly generated plugin",
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: "plugin-tests",
          description:
            "Generates files needed for running PHPUnit tests in a plugin",
          args: {
            name: "plugin",
            isOptional: true,
            description: "The name of the plugin to generate test files for",
          },
          options: [
            {
              name: "--dir",
              requiresSeparator: true,
              description:
                "Generate test files for a non-standard plugin path. If no plugin slug is specified, the directory name is used",
              args: { name: "dirname", template: "folders" },
            },
            {
              name: "--ci",
              requiresSeparator: true,
              description:
                "Choose a configuration file for a continuous integration provider",
              args: {
                name: "provider",
                suggestions: [
                  { name: "circle" },
                  { name: "gitlab", icon: "fig://icon?type=gitlab" },
                  { name: "bitbucket" },
                  { name: "github", icon: "fig://icon?type=github" },
                ],
              },
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: ["post-type", "cpt"],
          description: "Generates PHP code for registering a custom post type",
          args: {
            name: "slug",
            description: "The internal name of the post type",
          },
          options: [
            {
              name: "--label",
              requiresSeparator: true,
              description: "The text used to translate the update messages",
              args: { name: "label" },
            },
            {
              name: "--textdomain",
              requiresSeparator: true,
              description: "The textdomain to use for the labels",
              args: { name: "textdomain" },
            },
            {
              name: "--dashicon",
              requiresSeparator: true,
              description: "The dashicon to use in the menu",
              args: { name: "dashicon" },
            },
            {
              name: "--theme",
              description:
                "Create a file in the active theme directory, instead of sending to STDOUT. Specify a theme with --theme=<theme> to have the file placed in that theme",
            },
            {
              name: "--plugin",
              requiresSeparator: true,
              description:
                "Create a file in the given plugin’s directory, instead of sending to STDOUT",
              args: { name: "plugin" },
            },
            {
              name: "--raw",
              description:
                "Just generate the register_post_type() call and nothing else",
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: ["taxonomy", "tax"],
          description: "Generates PHP code for registering a custom taxonomy",
          args: {
            name: "slug",
            description: "The internal name of the taxonomy",
          },
          options: [
            {
              name: "--post_types",
              requiresSeparator: true,
              description: "Post types to register for use with the taxonomy",
              args: { name: "post_types" },
            },
            {
              name: "--label",
              requiresSeparator: true,
              description: "The text used to translate the update messages",
              args: { name: "label" },
            },
            {
              name: "--textdomain",
              requiresSeparator: true,
              description: "The textdomain to use for the labels",
              args: { name: "textdomain" },
            },
            {
              name: "--theme",
              description:
                "Create a file in the active theme directory, instead of sending to STDOUT. Specify a theme with --theme=<theme> to have the file placed in that theme",
            },
            {
              name: "--plugin",
              requiresSeparator: true,
              description:
                "Create a file in the given plugin’s directory, instead of sending to STDOUT",
              args: { name: "plugin" },
            },
            {
              name: "--raw",
              description:
                "Just generate the register_taxonomy() call and nothing else",
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: "theme-tests",
          description:
            "Generates files needed for running PHPUnit tests in a theme",
          args: {
            name: "theme",
            isOptional: true,
            description: "The name of the theme to generate test files for",
          },
          options: [
            {
              name: "--dir",
              requiresSeparator: true,
              description:
                "Generate test files for a non-standard theme path. If no theme slug is specified, the directory name is used",
              args: { name: "dirname", template: "folders" },
            },
            {
              name: "--ci",
              requiresSeparator: true,
              description:
                "Choose a configuration file for a continuous integration provider",
              args: {
                name: "provider",
                suggestions: [
                  { name: "circle" },
                  { name: "gitlab", icon: "fig://icon?type=gitlab" },
                  { name: "bitbucket" },
                  { name: "github", icon: "fig://icon?type=github" },
                ],
              },
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
        {
          name: ["underscores", "_s"],
          description: "Generates starter code for a theme based on _s",
          args: {
            name: "slug",
            description:
              "The slug for the new theme, used for prefixing functions",
          },
          options: [
            {
              name: "--activate",
              description: "Activate the newly downloaded theme",
            },
            {
              name: "--enable-network",
              description:
                "Enable the newly downloaded theme for the entire network",
            },
            {
              name: "--theme_name",
              requiresSeparator: true,
              description:
                "What to put in the ‘Theme Name:’ header in ‘style.css’",
              args: { name: "title" },
            },
            {
              name: "--author",
              requiresSeparator: true,
              description: "What to put in the ‘Author:’ header in ‘style.css’",
              args: { name: "full-name" },
            },
            {
              name: "--author_uri",
              requiresSeparator: true,
              description:
                "What to put in the ‘Author URI:’ header in ‘style.css’",
              args: { name: "uri" },
            },
            {
              name: "--sassify",
              description: "Include stylesheets as SASS",
            },
            {
              name: "--woocommerce",
              description: "Include WooCommerce boilerplate files",
            },
            {
              name: "--force",
              description: "Overwrite files that already exist",
            },
          ],
        },
      ],
    },
    {
      name: "search-replace",
      description: "Searches/replaces strings in the database",
      args: [
        {
          name: "old",
          isOptional: true,
          description: "A string to search for within the database",
        },
        {
          name: "new",
          isOptional: true,
          description:
            "Replace instances of the first string with this new string",
        },
        {
          name: "table",
          isOptional: true,
          isVariadic: true,
          description:
            "List of database tables to restrict the replacement to. Wildcards are supported, e.g. 'wp_*options' or 'wp_post*'",
        },
      ],
      options: [
        {
          name: "--dry-run",
          description:
            "Run the entire search/replace operation and show report, but don’t save changes to the database",
        },
        {
          name: "--network",
          description:
            "Search/replace through all the tables registered to $wpdb in a multisite install",
        },
        {
          name: "--all-tables-with-prefix",
          description:
            "Enable replacement on any tables that match the table prefix even if not registered on $wpdb",
        },
        {
          name: "--all-tables",
          description:
            "Enable replacement on ALL tables in the database, regardless of the prefix, and even if not registered on $wpdb. Overrides --network and --all-tables-with-prefix",
        },
        {
          name: "--export",
          requiresSeparator: true,
          description:
            "Write transformed data as SQL file instead of saving replacements to the database. If <file> is not supplied, will output to STDOUT",
          args: { name: "file", isOptional: true, template: "filepaths" },
        },
        {
          name: "--export_insert_size",
          requiresSeparator: true,
          description:
            "Define number of rows in single INSERT statement when doing SQL export. You might want to change this depending on your database configuration (e.g. if you need to do fewer queries). Default: 50",
          args: {
            name: "rows",
            suggestions: [{ name: "50" }],
          },
        },
        {
          name: "--skip-tables",
          requiresSeparator: true,
          description:
            "Do not perform the replacement on specific tables. Use commas to specify multiple tables. Wildcards are supported, e.g. 'wp_*options' or 'wp_post*'",
          args: { name: "tables" },
        },
        {
          name: "--skip-columns",
          requiresSeparator: true,
          description:
            'Do not perform the replacement on specific columns. Use commas to specify multiple columns. Table-qualified column names ("table.column") are supported to apply the skip to a specific table only',
          args: { name: "columns" },
        },
        {
          name: "--include-columns",
          requiresSeparator: true,
          description:
            'Perform the replacement on specific columns. Use commas to specify multiple columns. Table-qualified column names ("table.column") are supported to apply the inclusion to a specific table only',
          args: { name: "columns" },
        },
        {
          name: "--precise",
          description:
            "Force the use of PHP (instead of SQL) for all columns. By default, the command uses fast SQL queries, but automatically switches to PHP for columns containing serialized data. Use this flag to ensure PHP processes all columns, which is slower but handles complex serialized data structures more reliably",
        },
        {
          name: "--recurse-objects",
          description:
            "Enable recursing into objects to replace strings. Defaults to true; pass --no-recurse-objects to disable",
        },
        {
          name: "--no-recurse-objects",
          description:
            "Enable recursing into objects to replace strings. Defaults to true; pass --no-recurse-objects to disable",
        },
        {
          name: "--verbose",
          description: "Prints rows to the console as they’re updated",
        },
        {
          name: "--regex",
          description:
            "Runs the search using a regular expression (without delimiters). Warning: search-replace will take about 15-20x longer when using --regex",
        },
        {
          name: "--regex-flags",
          requiresSeparator: true,
          description:
            "Pass PCRE modifiers to regex search-replace (e.g. ‘i’ for case-insensitivity)",
          args: { name: "regex-flags" },
        },
        {
          name: "--regex-delimiter",
          requiresSeparator: true,
          description:
            "The delimiter to use for the regex. It must be escaped if it appears in the search string. The default value is the result of chr(1)",
          args: { name: "regex-delimiter" },
        },
        {
          name: "--regex-limit",
          requiresSeparator: true,
          description:
            "The maximum possible replacements for the regex per row (or per unserialized data bit per row). Defaults to -1 (no limit)",
          args: { name: "regex-limit" },
        },
        {
          name: "--format",
          requiresSeparator: true,
          description: "Render output in a particular format",
          args: {
            name: "format",
            suggestions: [{ name: "table" }, { name: "count" }],
          },
        },
        {
          name: "--report",
          description: "Produce report. Defaults to true",
        },
        {
          name: "--report-changed-only",
          description:
            "Report changed fields only. Defaults to false, unless logging, when it defaults to true",
        },
        {
          name: "--log",
          displayName: "--log=",
          requiresSeparator: true,

          description:
            "Log the items changed. If <file> is not supplied or is “-“, will output to STDOUT. Warning: causes a significant slow down, similar or worse to enabling --precise or --regex",
          args: { name: "file", isOptional: true },
        },
        {
          name: "--before_context",
          requiresSeparator: true,
          description:
            "For logging, number of characters to display before the old match and the new replacement. Default 40. Ignored if not logging",
          args: { name: "num" },
        },
        {
          name: "--after_context",
          requiresSeparator: true,
          description:
            "For logging, number of characters to display after the old match and the new replacement. Default 40. Ignored if not logging",
          args: { name: "num" },
        },
        ...globalParameters,
        {
          name: "--old",
          requiresSeparator: true,
          description:
            "An alternative way to specify the search string. Use this when the search string starts with '--' (e.g., --old='--some-text')",
          args: { name: "value" },
        },
        {
          name: "--new",
          requiresSeparator: true,
          description:
            "An alternative way to specify the replacement string. Use this when the replacement string starts with '--' (e.g., --new='--other-text') or is empty",
          args: { name: "value" },
        },
      ],
    },
    {
      name: "server",
      description:
        "Launches PHP’s built-in web server for a specific WordPress installation",
      args: {
        name: "passthrough",
        isOptional: true,
        isVariadic: true,
        description:
          "Optional arguments to pass to the PHP binary. Any arguments after `--` will be passed through to the `php` command",
      },
      options: [
        {
          name: "--host",
          requiresSeparator: true,
          description: "The hostname to bind the server to",
          args: {
            name: "host",
            suggestions: [{ name: "localhost" }],
          },
        },
        {
          name: "--port",
          requiresSeparator: true,
          description: "The port number to bind the server to",
          args: {
            name: "port",
            suggestions: [{ name: "8080" }],
          },
        },
        {
          name: "--docroot",
          requiresSeparator: true,
          description:
            "The path to use as the document root. If the path global parameter is set, the default value is it",
          args: { name: "path", template: "folders" },
        },
        {
          name: "--config",
          requiresSeparator: true,
          description: "Config the server with a specific .ini file",
          args: { name: "file" },
        },
        {
          name: "--adapt-scheme",
          description:
            "Replace HTTPS URLs matching the original site URL with HTTP in server responses. Useful when the site is configured with HTTPS but the development server runs on HTTP",
        },
        ...globalParameters,
      ],
    },
    {
      name: "shell",
      description:
        "Opens an interactive PHP console for running and testing PHP code",
      options: [
        {
          name: "--basic",
          description:
            "Force the use of WP-CLI’s built-in PHP REPL, even if the Boris or PsySH PHP REPLs are available",
        },
        {
          name: "--watch",
          requiresSeparator: true,
          description:
            "Watch a file or directory for changes and automatically restart the shell. Only works with the built-in REPL (--basic)",
          args: { name: "path" },
        },
        {
          name: "--hook",
          requiresSeparator: true,
          description:
            "Ensure that a specific WordPress action hook has fired before starting the shell. This validates that the preconditions associated with that hook are met. Only hooks that have already been triggered can be used (e.g., init, plugins_loaded, wp_loaded)",
          args: { name: "hook" },
        },
        ...globalParameters,
      ],
    },
    {
      name: "sidebar",
      description: "Lists registered sidebars",
      options: [...globalParameters],
      subcommands: [
        {
          name: "exists",
          description: "Check if a sidebar exists",
          args: { name: "id", description: "The sidebar ID" },
        },
        {
          name: "get",
          description: "Get details about a specific sidebar",
          args: { name: "id", description: "The sidebar ID" },
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            formatOption(
              ["table", "csv", "json", "ids", "count", "yaml"],
              "table"
            ),
          ],
        },
        {
          name: "list",
          description: "Lists registered sidebars",
          options: [
            {
              name: "--inactive",
              description: "If set, only inactive sidebars will be listed",
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific row fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "ids" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: "site",
      description:
        "Creates, deletes, empties, moderates, and lists one or more sites on a multisite installation",
      options: [...globalParameters],
      subcommands: [
        {
          name: "activate",
          description: "Activates one or more sites",
          args: {
            name: "id",
            description: "One or more IDs of sites to activate",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "archive",
          description: "Archives one or more sites",
          args: {
            name: "id",
            description: "One or more IDs of sites to archive",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "create",
          description: "Creates a site in a multisite installation",
          options: [
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Path for the new site. Subdomain on subdomain installs, directory on subdirectory installs. Required if --site-url is not provided",
              args: { name: "slug" },
            },
            {
              name: "--site-url",
              requiresSeparator: true,
              description:
                "Full URL for the new site. Use this to specify a custom domain instead of the auto-generated one. For subdomain installs, this allows you to use a different base domain (e.g., 'http://site.example.com' instead of 'http://site.main.example.com'). For subdirectory installs, this allows you to use a different path. If provided, --slug is optional and will be derived from the URL. If both --slug and --site-url are provided, --slug will be used as the base for internal operations (like user creation), while the domain/path from --site-url will be used for the actual site URL",
              args: { name: "url" },
            },
            {
              name: "--title",
              requiresSeparator: true,
              description: "Title of the new site. Default: prettified slug",
              args: { name: "title" },
            },
            {
              name: "--email",
              requiresSeparator: true,
              description:
                "Email for Admin user. User will be created if none exists. Assignment to Super Admin if not included",
              args: { name: "email" },
            },
            {
              name: "--network_id",
              requiresSeparator: true,
              description:
                "Network to associate new site with. Defaults to current network (typically 1)",
              args: { name: "network-id" },
            },
            {
              name: "--private",
              description:
                "If set, the new site will be non-public (not indexed)",
            },
            {
              name: "--porcelain",
              description: "If set, only the site id will be output on success",
            },
          ],
        },
        {
          name: "deactivate",
          description: "Deactivates one or more sites",
          args: {
            name: "id",
            description: "One or more IDs of sites to deactivate",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "delete",
          description: "Deletes a site in a multisite installation",
          args: {
            name: "site-id",
            isOptional: true,
            description:
              "The id of the site to delete. If not provided, you must set the --slug parameter",
          },
          options: [
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Path of the blog to be deleted. Subdomain on subdomain installs, directory on subdirectory installs",
              args: { name: "slug" },
            },
            {
              name: "--yes",
              description: "Answer yes to the confirmation message",
            },
            {
              name: "--keep-tables",
              description:
                "Delete the blog from the list, but don’t drop it’s tables",
            },
            {
              name: "--delete-tables-with-prefix",
              description:
                "Delete all tables with the site's database table prefix after deleting the site",
            },
          ],
        },
        {
          name: "empty",
          description:
            "Empties a site of its content (posts, comments, terms, links, and meta)",
          options: [
            {
              name: "--uploads",
              description:
                "Also delete all files in the site’s uploads directory",
            },
            {
              name: "--yes",
              description:
                "Proceed to empty the site without a confirmation prompt",
            },
          ],
        },
        {
          name: "generate",
          description: "Generate some sites",
          options: [
            {
              name: "--count",
              requiresSeparator: true,
              description: "How many sites to generate",
              args: { name: "number", default: "100" },
            },
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Path for the new site. Subdomain on subdomain installs, directory on subdirectory installs",
              args: { name: "slug" },
            },
            {
              name: "--email",
              requiresSeparator: true,
              description:
                "Email for admin user. User will be created if none exists. Assignment to super admin if not included",
              args: { name: "email" },
            },
            {
              name: "--network_id",
              requiresSeparator: true,
              description:
                "Network to associate new site with. Defaults to current network (typically 1)",
              args: { name: "network-id" },
            },
            {
              name: "--private",
              description:
                "If set, the new site will be non-public (not indexed)",
            },
            formatOption(["progress", "ids"], "progress"),
          ],
        },
        {
          name: "get",
          description: "Gets details about a site in a multisite installation",
          args: {
            name: "site",
            description:
              "Site ID or URL of the site to get. For subdirectory sites, use the full URL (e.g., http://example.com/subdir/)",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole site, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: "list",
          description: "Lists all sites in a multisite installation",
          options: [
            {
              name: ["--network", "--site_id", "--network_id"],
              requiresSeparator: true,
              description:
                "The network to which the sites belong. `--site_id` is the name of the column this filters, `--network_id` is WP_Site_Query's name for it, and both are accepted as aliases. `--network` wins when more than one is given",
              args: { name: "id" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Filter by one or more fields (see 'Available Fields' section), or pass any other argument accepted by WP_Site_Query",
            },
            {
              name: "--site__in",
              requiresSeparator: true,
              description:
                "Only list the sites with these blog_id values (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--site__not_in",
              requiresSeparator: true,
              description:
                "Exclude the sites with these blog_id values (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--site_user",
              requiresSeparator: true,
              description: "Only list the sites with this user",
              args: { name: "value" },
            },
            {
              name: "--site-path",
              requiresSeparator: true,
              description:
                "Filter by path. Avoids conflict with the global `--path` parameter",
              args: { name: "path" },
            },
            {
              name: "--path__in",
              requiresSeparator: true,
              description:
                "Only list the sites with these paths (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--path__not_in",
              requiresSeparator: true,
              description:
                "Exclude the sites with these paths (comma-separated)",
              args: { name: "value" },
            },
            {
              name: ["--blog_id", "--ID"],
              requiresSeparator: true,
              description:
                "Filter by site ID. `--ID` is WP_Site_Query's name for the same filter and is accepted as an alias",
              args: { name: "blog_id" },
            },
            {
              name: "--network__in",
              requiresSeparator: true,
              description:
                "Only list the sites belonging to these network IDs (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--network__not_in",
              requiresSeparator: true,
              description:
                "Exclude the sites belonging to these network IDs (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--domain",
              requiresSeparator: true,
              description: "Filter by domain",
              args: { name: "domain" },
            },
            {
              name: "--domain__in",
              requiresSeparator: true,
              description:
                "Only list the sites with these domains (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--domain__not_in",
              requiresSeparator: true,
              description:
                "Exclude the sites with these domains (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--registered",
              requiresSeparator: true,
              description:
                "Filter by the date the site was registered. Accepts a timestamp or a date; a value carrying no time of day matches that whole day",
              args: { name: "date" },
            },
            {
              name: "--last_updated",
              requiresSeparator: true,
              description:
                "Filter by the date the site was last updated. Accepts a timestamp or a date; a value carrying no time of day matches that whole day",
              args: { name: "date" },
            },
            {
              name: "--public",
              requiresSeparator: true,
              description:
                "Filter by whether the site is public. Accepts 1 or 0",
              args: { name: "public" },
            },
            {
              name: "--archived",
              requiresSeparator: true,
              description:
                "Filter by whether the site is archived. Accepts 1 or 0",
              args: { name: "archived" },
            },
            {
              name: "--mature",
              requiresSeparator: true,
              description:
                "Filter by whether the site is flagged as mature. Accepts 1 or 0",
              args: { name: "mature" },
            },
            {
              name: "--spam",
              requiresSeparator: true,
              description:
                "Filter by whether the site is flagged as spam. Accepts 1 or 0",
              args: { name: "spam" },
            },
            {
              name: "--deleted",
              requiresSeparator: true,
              description:
                "Filter by whether the site is flagged as deleted. Accepts 1 or 0",
              args: { name: "deleted" },
            },
            {
              name: "--lang_id",
              requiresSeparator: true,
              description: "Filter by language ID",
              args: { name: "lang_id" },
            },
            {
              name: "--lang__in",
              requiresSeparator: true,
              description:
                "Only list the sites with these language IDs (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--lang__not_in",
              requiresSeparator: true,
              description:
                "Exclude the sites with these language IDs (comma-separated)",
              args: { name: "value" },
            },
            {
              name: "--search",
              requiresSeparator: true,
              description:
                "Only list the sites matching this search term. Searches the domain and path columns unless `--search_columns` narrows it",
              args: { name: "string" },
            },
            {
              name: "--search_columns",
              requiresSeparator: true,
              description:
                "Comma-separated list of columns `--search` looks in. Accepts 'domain' and 'path'",
              args: { name: "columns" },
            },
            {
              name: "--meta_key",
              requiresSeparator: true,
              description:
                "Filter by this site meta key. The site meta arguments need WordPress 5.1 or later, which is where multisite gained the table they read",
              args: { name: "meta_key" },
            },
            {
              name: "--meta_value",
              requiresSeparator: true,
              description:
                "Filter by this site meta value. Used together with `--meta_key`",
              args: { name: "meta_value" },
            },
            {
              name: "--meta_compare",
              requiresSeparator: true,
              description:
                "Operator to test the meta value against. Accepts the operators WP_Meta_Query supports, such as '=', '!=', 'LIKE' or 'IN'",
              args: { name: "meta_compare" },
            },
            {
              name: "--meta_type",
              requiresSeparator: true,
              description:
                "Cast the meta value to this type, such as 'NUMERIC' or 'DATE'",
              args: { name: "meta_type" },
            },
            {
              name: "--meta_query",
              requiresSeparator: true,
              description:
                "A WP_Meta_Query clause list, as JSON, for conditions the meta_* arguments above cannot express",
              args: { name: "meta_query" },
            },
            {
              name: "--date_query",
              requiresSeparator: true,
              description:
                "A WP_Date_Query clause list, as JSON, for ranges `--registered` and `--last_updated` cannot express. Giving those as well narrows this further rather than replacing it",
              args: { name: "date_query" },
            },
            {
              name: "--number",
              requiresSeparator: true,
              description: "Limit the number of sites returned",
              args: { name: "number" },
            },
            {
              name: "--offset",
              requiresSeparator: true,
              description:
                "Number of sites to skip. Used together with `--number`",
              args: { name: "offset" },
            },
            {
              name: "--no_found_rows",
              requiresSeparator: true,
              description:
                "Whether to skip counting the total rows the query matches. Accepts 1 or 0",
              args: { name: "no_found_rows" },
            },
            {
              name: "--update_site_cache",
              requiresSeparator: true,
              description:
                "Whether to prime the object cache with the sites found. Accepts 1 or 0. Turning it off saves work when listing a large network once",
              args: { name: "update_site_cache" },
            },
            {
              name: "--update_site_meta_cache",
              requiresSeparator: true,
              description:
                "Whether to prime the object cache with the site meta of the sites found. Accepts 1 or 0",
              args: { name: "update_site_meta_cache" },
            },
            {
              name: "--orderby",
              requiresSeparator: true,
              description:
                "Order the results by this field, such as 'blog_id', 'domain', 'path', 'registered', 'last_updated' or 'site__in'",
              args: { name: "field" },
            },
            {
              name: "--order",
              requiresSeparator: true,
              description:
                "Whether to order the results ascending or descending",
              args: { name: "order", suggestions: ["asc", "desc"] },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each site",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Comma-separated list of fields to show",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "count" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "mature",
          description: "Sets one or more sites as mature",
          args: {
            name: "id",
            description: "One or more IDs of sites to set as mature",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "meta",
          description: "Adds, updates, deletes, and lists site custom fields",
          subcommands: [
            {
              name: "add",
              description: "Add a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to create",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value of the meta field. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Delete a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  isOptional: true,
                  description: "The name of the meta field to delete",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value to delete. If omitted, all rows with key will deleted",
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Delete all meta for the object",
                },
              ],
            },
            {
              name: "get",
              description: "Get meta field value",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
              ],
              options: [
                singleOption,
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Get value in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "var_export" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all metadata associated with an object",
              args: {
                name: "id",
                description: "ID for the object",
              },
              options: [
                {
                  name: "--keys",
                  requiresSeparator: true,
                  description: "Limit output to metadata of specific keys",
                  args: { name: "keys" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific row fields. Defaults to id,meta_key,meta_value",
                  args: {
                    name: "fields",
                    suggestions: [{ name: "id,meta_key,meta_value" }],
                  },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                      { name: "yaml" },
                    ],
                  },
                },
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "fields",
                    suggestions: [
                      { name: "id" },
                      { name: "meta_key" },
                      { name: "meta_value" },
                    ],
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "order",
                    suggestions: [{ name: "asc" }, { name: "desc" }],
                  },
                },
                {
                  name: "--unserialize",
                  description: "Unserialize meta_value output",
                },
              ],
            },
            {
              name: "patch",
              description: "Update a nested value for a meta field",
              args: [
                {
                  name: "action",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Get a nested value from a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Update a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "option",
          description:
            "Adds, updates, deletes, and lists site options in a multisite installation",
          subcommands: [
            {
              name: "add",
              description: "Adds a site option",
              args: [
                {
                  name: "key",
                  description: "The name of the site option to add",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value of the site option to add. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Deletes a site option",
              args: {
                name: "key",
                description: "Key for the site option",
              },
            },
            {
              name: "get",
              description: "Gets a site option",
              args: {
                name: "key",
                description: "Key for the site option",
              },
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Get value in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "var_export" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "Lists site options",
              options: [
                {
                  name: "--search",
                  requiresSeparator: true,
                  description: "Use wildcards ( * and ? ) to match option name",
                  args: { name: "pattern" },
                },
                {
                  name: "--site_id",
                  requiresSeparator: true,
                  description: "Limit options to those of a particular site id",
                  args: { name: "id" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Prints the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific object fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description:
                    "The serialization format for the value. total_bytes displays the total size of matching options in bytes",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "json" },
                      { name: "csv" },
                      { name: "count" },
                      { name: "yaml" },
                      { name: "total_bytes" },
                    ],
                  },
                },
              ],
            },
            {
              name: "patch",
              description: "Updates a nested value in an option",
              args: [
                {
                  name: "action",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "key",
                  description: "The option name",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Gets a nested value from an option",
              args: [
                {
                  name: "key",
                  description: "The option name",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Updates a site option",
              args: [
                {
                  name: "key",
                  description: "The name of the site option to update",
                },
                {
                  name: "key-path",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "private",
          description: "Sets one or more sites as private",
          args: {
            name: "id",
            description: "One or more IDs of sites to set as private",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "public",
          description: "Sets one or more sites as public",
          args: {
            name: "id",
            description: "One or more IDs of sites to set as public",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "spam",
          description: "Marks one or more sites as spam",
          args: {
            name: "id",
            description:
              "One or more IDs of sites to be marked as spam. If not provided, you must set the --slug parameter",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "switch-language",
          description: "Activates a given language",
          args: {
            name: "language",
            description: "Language code to activate",
          },
        },
        {
          name: "unarchive",
          description: "Unarchives one or more sites",
          args: {
            name: "id",
            description: "One or more IDs of sites to unarchive",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "unmature",
          description: "Sets one or more sites as immature",
          args: {
            name: "id",
            description: "One or more IDs of sites to set as unmature",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
        {
          name: "unspam",
          description: "Removes one or more sites from spam",
          args: {
            name: "id",
            description: "One or more IDs of sites to remove from spam",
            isOptional: true,
            isVariadic: true,
          },
          options: [siteSlugOption],
        },
      ],
    },
    {
      name: "site-health",
      description: "Manage Site Health",
      options: [...globalParameters],
      subcommands: [
        {
          name: "check",
          description: "Run site health checks",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: "info",
          description: "Displays site health info",
          args: {
            name: "section",
            description: "Section slug",
            isOptional: true,
          },
          options: [
            { name: "--all", description: "Displays info for all sections" },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
            {
              name: "--private",
              description: "Display private fields. Disabled by default",
            },
          ],
        },
        {
          name: "list-info-sections",
          description: "List site health info sections",
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific fields",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        { name: "status", description: "Check site health status" },
      ],
    },
    {
      name: "super-admin",
      description:
        "Lists, adds, or removes super admin users on a multisite installation",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add",
          description: "Grants super admin privileges to one or more users",
          args: {
            name: "user",
            isVariadic: true,
            description: "One or more user IDs, user emails, or user logins",
          },
        },
        {
          name: "list",
          description: "Lists users with super admin capabilities",
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "list" },
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "ids" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "remove",
          description: "Removes super admin privileges from one or more users",
          args: {
            name: "user",
            isVariadic: true,
            description: "One or more user IDs, user emails, or user logins",
          },
        },
      ],
    },
    {
      name: "taxonomy",
      description: "Retrieves information about registered taxonomies",
      options: [...globalParameters],
      subcommands: [
        {
          name: "get",
          description: "Gets details about a registered taxonomy",
          args: {
            name: "taxonomy",
            description: "Taxonomy slug",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole taxonomy, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "list",
          description: "Lists registered taxonomies",
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Filter by one or more fields (see get_taxonomies() first parameter for a list of available fields)",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Prints the value of a single field for each taxonomy",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific taxonomy fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: "term",
      description:
        "Manages taxonomy terms and term meta, with create, delete, and list commands",
      options: [...globalParameters],
      subcommands: [
        {
          name: "create",
          description: "Creates a new term",
          args: [
            {
              name: "taxonomy",
              description: "Taxonomy for the new term",
            },
            {
              name: "term",
              description: "A name for the new term",
            },
          ],
          options: [
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "A unique slug for the new term. Defaults to sanitized version of name",
              args: { name: "slug" },
            },
            {
              name: "--description",
              requiresSeparator: true,
              description: "A description for the new term",
              args: { name: "description" },
            },
            {
              name: "--parent",
              requiresSeparator: true,
              description: "A parent for the new term",
              args: { name: "term-id" },
            },
            {
              name: "--porcelain",
              description: "Output just the new term id",
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes an existing term",
          args: [
            {
              name: "taxonomy",
              description: "Taxonomy of the term to delete",
            },
            {
              name: "term",
              isVariadic: true,
              description: "One or more IDs or slugs of terms to delete",
            },
          ],
          options: [
            {
              name: "--by",
              requiresSeparator: true,
              description: "Explicitly handle the term value as a slug or id",
              args: {
                name: "field",
                suggestions: [{ name: "slug" }, { name: "id" }],
              },
            },
          ],
        },
        {
          name: "generate",
          description: "Generates some terms",
          args: {
            name: "taxonomy",
            description: "The taxonomy for the generated terms",
          },
          options: [
            {
              name: "--count",
              requiresSeparator: true,
              description: "How many terms to generate?",
              args: {
                name: "number",
                suggestions: [{ name: "100" }],
              },
            },
            {
              name: "--max_depth",
              requiresSeparator: true,
              description: "Generate child terms down to a certain depth",
              args: {
                name: "number",
                suggestions: [{ name: "1" }],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [{ name: "progress" }, { name: "ids" }],
              },
            },
          ],
        },
        {
          name: "get",
          description: "Gets details about a term",
          args: [
            {
              name: "taxonomy",
              description: "Taxonomy of the term to get",
            },
            {
              name: "term",
              description: "ID or slug of the term to get",
            },
          ],
          options: [
            {
              name: "--by",
              requiresSeparator: true,
              description: "Explicitly handle the term value as a slug or id",
              args: {
                name: "field",
                suggestions: [{ name: "slug" }, { name: "id" }],
              },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole term, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Get value in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "list",
          description: "Lists terms in a taxonomy",
          args: {
            name: "taxonomy",
            isVariadic: true,
            description: "List terms of one or more taxonomies",
          },
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Filter by one or more fields (see get_terms() $args parameter for a list of fields)",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each term",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "meta",
          description: "Adds, updates, deletes, and lists term custom fields",
          subcommands: [
            {
              name: "add",
              description: "Add a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to create",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value of the meta field. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Delete a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  isOptional: true,
                  description: "The name of the meta field to delete",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value to delete. If omitted, all rows with key will deleted",
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Delete all meta for the object",
                },
              ],
            },
            {
              name: "get",
              description: "Get meta field value",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
              ],
              options: [
                singleOption,
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Get value in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "var_export" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all metadata associated with an object",
              args: {
                name: "id",
                description: "ID for the object",
              },
              options: [
                {
                  name: "--keys",
                  requiresSeparator: true,
                  description: "Limit output to metadata of specific keys",
                  args: { name: "keys" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific row fields. Defaults to id,meta_key,meta_value",
                  args: {
                    name: "fields",
                    suggestions: [{ name: "id,meta_key,meta_value" }],
                  },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                      { name: "yaml" },
                    ],
                  },
                },
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "fields",
                    suggestions: [
                      { name: "id" },
                      { name: "meta_key" },
                      { name: "meta_value" },
                    ],
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "order",
                    suggestions: [{ name: "asc" }, { name: "desc" }],
                  },
                },
                {
                  name: "--unserialize",
                  description: "Unserialize meta_value output",
                },
              ],
            },
            {
              name: "patch",
              description: "Update a nested value for a meta field",
              args: [
                {
                  name: "action",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Get a nested value from a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Update a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "migrate",
          description: "Migrate a term of a taxonomy to another taxonomy",
          args: {
            name: "term",
            description: "Slug or ID of the term to migrate",
          },
          options: [
            {
              name: "--by",
              requiresSeparator: true,
              description: "Explicitly handle the term value as a slug or id",
              args: {
                name: "field",
                suggestions: [{ name: "slug" }, { name: "id" }],
              },
            },
            {
              name: "--from",
              requiresSeparator: true,
              description: "Taxonomy slug of the term to migrate",
              args: { name: "taxonomy" },
            },
            {
              name: "--to",
              requiresSeparator: true,
              description: "Taxonomy slug to migrate to",
              args: { name: "taxonomy" },
            },
          ],
        },
        {
          name: "prune",
          description:
            "Removes terms with 0 or 1 published posts from one or more taxonomies",
          args: {
            name: "taxonomy",
            description: "One or more taxonomies to prune",
            isVariadic: true,
          },
          options: [
            {
              name: "--dry-run",
              description:
                "Preview the terms to be pruned, without actually deleting them",
            },
          ],
        },
        {
          name: "recount",
          description: "Recalculates number of posts assigned to each term",
          args: {
            name: "taxonomy",
            isVariadic: true,
            description: "One or more taxonomies to recalculate",
          },
        },
        {
          name: "update",
          description: "Updates an existing term",
          args: [
            {
              name: "taxonomy",
              description: "Taxonomy of the term to update",
            },
            {
              name: "term",
              description: "ID or slug for the term to update",
            },
          ],
          options: [
            {
              name: "--by",
              requiresSeparator: true,
              description: "Explicitly handle the term value as a slug or id",
              args: {
                name: "field",
                suggestions: [{ name: "slug" }, { name: "id" }],
              },
            },
            {
              name: "--name",
              requiresSeparator: true,
              description: "A new name for the term",
              args: { name: "name" },
            },
            {
              name: "--slug",
              requiresSeparator: true,
              description: "A new slug for the term",
              args: { name: "slug" },
            },
            {
              name: "--description",
              requiresSeparator: true,
              description: "A new description for the term",
              args: { name: "description" },
            },
            {
              name: "--parent",
              requiresSeparator: true,
              description: "A new parent for the term",
              args: { name: "term-id" },
            },
          ],
        },
      ],
    },
    {
      name: "theme",
      description:
        "Manages themes, including installs, activations, and updates",
      options: [...globalParameters],
      subcommands: [
        {
          name: "activate",
          description: "Activates a theme",
          args: {
            name: "theme",
            description: "The theme to activate",
          },
        },
        {
          name: "auto-updates",
          description: "Manages theme auto-updates",
          subcommands: [
            {
              name: "disable",
              description: "Disables the auto-updates for a theme",
              args: {
                name: "theme",
                isOptional: true,
                isVariadic: true,
                description: "One or more themes to disable auto-updates for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, auto-updates will be disabled for all themes",
                },
                {
                  name: "--enabled-only",
                  description:
                    "If set, filters list of themes to only include the ones that have auto-updates enabled",
                },
              ],
            },
            {
              name: "enable",
              description: "Enables the auto-updates for a theme",
              args: {
                name: "theme",
                isOptional: true,
                isVariadic: true,
                description: "One or more themes to enable auto-updates for",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, auto-updates will be enabled for all themes",
                },
                {
                  name: "--disabled-only",
                  description:
                    "If set, filters list of themes to only include the ones that have auto-updates disabled",
                },
              ],
            },
            {
              name: "status",
              description: "Shows the status of auto-updates for a theme",
              args: {
                name: "theme",
                isOptional: true,
                isVariadic: true,
                description:
                  "One or more themes to show the status of the auto-updates of",
              },
              options: [
                {
                  name: "--all",
                  description:
                    "If set, the status of auto-updates for all themes will be shown",
                },
                {
                  name: "--enabled-only",
                  description:
                    "If set, filters list of themes to only include the ones that have auto-updates enabled",
                },
                {
                  name: "--disabled-only",
                  description:
                    "If set, filters list of themes to only include the ones that have auto-updates disabled",
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Only show the provided field",
                  args: { name: "field" },
                },
                formatOption(
                  ["table", "csv", "json", "yaml", "count"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "check-update",
          description: "Checks for theme updates without performing them",
          args: {
            name: "theme",
            description: "One or more themes to check for updates",
            isOptional: true,
            isVariadic: true,
          },
          options: [
            {
              name: "--all",
              description: "If set, all themes will be checked for updates",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each update",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific object fields. Defaults to name,status,version,update_version",
              args: { name: "fields" },
            },
            formatOption(["table", "csv", "json", "yaml"], "table"),
          ],
        },
        {
          name: ["delete", "uninstall"],
          description: "Deletes one or more themes",
          args: {
            name: "theme",
            isOptional: true,
            isVariadic: true,
            description: "One or more themes to delete",
          },
          options: [
            {
              name: "--all",
              description:
                "If set, all themes will be deleted except active theme",
            },
            {
              name: "--force",
              description: "To delete active theme use this",
            },
          ],
        },
        {
          name: "disable",
          description: "Disables a theme on a WordPress multisite install",
          args: {
            name: "theme",
            description: "The theme to disable",
          },
          options: [
            {
              name: "--network",
              description:
                "If set, the theme is disabled on the network level. Note that individual sites may still have this theme enabled if it was enabled for them independently",
            },
          ],
        },
        {
          name: "download",
          description:
            "Downloads a theme zip package without loading WordPress",
          args: { name: "slug", description: "Slug of the theme to download" },
          options: [
            {
              name: "--target-path",
              requiresSeparator: true,
              description:
                "Directory to store the downloaded zip file. Defaults to the current directory",
              args: { name: "path", template: "folders" },
            },
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "Version to download. Accepts a version number or `dev`",
              args: { name: "version" },
            },
            {
              name: "--force",
              description: "Overwrite destination file if it already exists",
            },
            {
              name: "--insecure",
              description:
                "Retry download without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
          ],
        },
        {
          name: "enable",
          description: "Enables a theme on a WordPress multisite install",
          args: {
            name: "theme",
            description: "The theme to enable",
          },
          options: [
            {
              name: "--network",
              description:
                "If set, the theme is enabled for the entire network",
            },
            {
              name: "--activate",
              description:
                "If set, the theme is activated for the current site. Note that the “network” flag has no influence on this",
            },
          ],
        },
        {
          name: "get",
          description: "Gets details about a theme",
          args: {
            name: "theme",
            description: "The theme to get",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole theme, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Limit the output to specific fields. Defaults to all fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "install",
          description: "Installs one or more themes",
          args: {
            name: "theme|zip|url",
            isVariadic: true,
            description:
              "One or more themes to install. Accepts a theme slug, the path to a local zip file, a URL to a remote zip file, or a URL to a WordPress.org theme directory",
          },
          options: [
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "If set, get that particular version from wordpress.org, instead of the stable version",
              args: { name: "version" },
            },
            {
              name: "--force",
              description:
                "If set, the command will overwrite any installed version of the theme, without prompting for confirmation",
            },
            {
              name: "--ignore-requirements",
              description:
                "If set, the command will install the theme while ignoring any WordPress or PHP version requirements specified by the theme authors",
            },
            {
              name: "--activate",
              description:
                "If set, the theme is activated for the current site. Note that the “network” flag has no influence on this",
            },
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--slug",
              requiresSeparator: true,
              description:
                "Use this as the target directory name when installing from a zip file. Cannot be used when installing multiple themes",
              args: { name: "slug" },
            },
          ],
        },
        {
          name: "is-active",
          description: "Checks if a given theme is active",
          args: {
            name: "theme",
            description: "The theme to check",
          },
        },
        {
          name: "is-installed",
          description: "Checks if a given theme is installed",
          args: {
            name: "theme",
            description: "The theme to check",
          },
        },
        {
          name: "list",
          description: "Gets a list of themes",
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description: "Filter results based on the value of a field",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each theme",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--status",
              requiresSeparator: true,
              description: "Filter the output by theme status",
              isRepeatable: true,
              args: {
                name: "status",
                suggestions: [
                  { name: "active" },
                  { name: "parent" },
                  { name: "inactive" },
                ],
              },
            },
            {
              name: "--skip-update-check",
              description: "If set, the theme update check will be skipped",
            },
          ],
        },
        {
          name: "mod",
          description: "Sets, gets, and removes theme mods",
          subcommands: [
            {
              name: "get",
              description: "Gets one or more theme mods",
              args: {
                name: "mod",
                isOptional: true,
                isVariadic: true,
                description: "One or more mods to get",
              },
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--all",
                  description: "List all theme mods",
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "json" },
                      { name: "csv" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "Gets a list of theme mods",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description: "Returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "json" },
                      { name: "csv" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "remove",
              description: "Removes one or more theme mods",
              args: {
                name: "mod",
                isOptional: true,
                isVariadic: true,
                description: "One or more mods to remove",
              },
              options: [
                {
                  name: "--all",
                  description: "Remove all theme mods",
                },
              ],
            },
            {
              name: "set",
              description: "Sets the value of a theme mod",
              args: [
                {
                  name: "mod",
                  description: "The name of the theme mod to set or update",
                },
                {
                  name: "value",
                  description: "The new value",
                },
              ],
            },
          ],
        },
        {
          name: "path",
          description: "Gets the path to a theme or to the theme directory",
          args: {
            name: "theme",
            isOptional: true,
            description:
              "The theme to get the path to. Path includes “style.css” file. If not set, will return the path to the themes directory",
          },
          options: [
            {
              name: "--dir",
              description:
                "If set, get the path to the closest parent directory, instead of the theme’s “style.css” file",
            },
          ],
        },
        {
          name: "search",
          description: "Searches the WordPress.org theme directory",
          args: {
            name: "search",
            description: "The string to search for",
          },
          options: [
            {
              name: "--page",
              requiresSeparator: true,
              description: "Optional page to display",
              args: {
                name: "page",
                suggestions: [{ name: "1" }],
              },
            },
            {
              name: "--per-page",
              requiresSeparator: true,
              description:
                "Optional number of results to display. Defaults to 10",
              args: {
                name: "per-page",
                suggestions: [{ name: "10" }],
              },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each theme",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description:
                "Ask for specific fields from the API. Defaults to name,slug,author,rating",
              args: {
                name: "fields",
                suggestions: [
                  {
                    name: "name",
                  },
                  {
                    name: "slug",
                  },
                  {
                    name: "version",
                  },
                  {
                    name: "author",
                  },
                  {
                    name: "preview_url",
                  },
                  {
                    name: "screenshot_url",
                  },
                  {
                    name: "rating",
                  },
                  {
                    name: "num_ratings",
                  },
                  {
                    name: "homepage",
                  },
                  {
                    name: "description",
                  },
                  {
                    name: "url",
                  },
                ],
              },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "status",
          description: "Reveals the status of one or all themes",
          args: {
            name: "theme",
            isOptional: true,
            description: "A particular theme to show the status for",
          },
        },
        {
          name: ["update", "upgrade"],
          description: "Updates one or more themes",
          args: {
            name: "theme",
            isOptional: true,
            isVariadic: true,
            description: "One or more themes to update",
          },
          options: [
            {
              name: "--all",
              description:
                "If set, all themes that have updates will be updated",
            },
            {
              name: "--minor",
              description:
                "Only perform updates for minor releases (e.g. from 1.3 to 1.4 instead of 2.0)",
            },
            {
              name: "--patch",
              description:
                "Only perform updates for patch releases (e.g. from 1.3 to 1.3.3 instead of 1.4)",
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                "Comma separated list of theme names that should be excluded from updating",
              args: { name: "theme-names" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "summary" },
                ],
              },
            },
            {
              name: "--version",
              requiresSeparator: true,
              description:
                "If set, the theme will be updated to the specified version",
              args: { name: "version" },
            },
            {
              name: "--dry-run",
              description: "Preview which themes would be updated",
            },
            {
              name: "--insecure",
              description:
                "Retry downloads without certificate validation if TLS handshake fails. Note: This makes the request vulnerable to a MITM attack",
            },
            {
              name: "--auto-update-indicated",
              description:
                "Only update themes where the server response indicates an automatic update. Updates to the version indicated by the server, not necessarily the latest version. Cannot be used with `--version`, `--minor`, or `--patch`",
            },
            {
              name: "--include-vcs",
              description:
                "Include themes that are version-controlled with a VCS (e.g. git, svn, hg). Skipped by default",
            },
          ],
        },
      ],
    },
    {
      name: "transient",
      description:
        "Adds, gets, and deletes entries in the WordPress Transient Cache",
      options: [...globalParameters],
      subcommands: [
        {
          name: "delete",
          description: "Deletes a transient value",
          args: {
            name: "key",
            isOptional: true,
            description: "Key for the transient",
          },
          options: [
            {
              name: "--network",
              description:
                "Delete the value of a network|site transient. On single site, this is a specially-named cache key. On multisite, this is a global cache (instead of local to the site)",
            },
            {
              name: "--all",
              description: "Delete all transients",
            },
            {
              name: "--expired",
              description: "Delete all expired transients",
            },
          ],
        },
        {
          name: "get",
          description: "Gets a transient value",
          args: {
            name: "key",
            description: "Key for the transient",
          },
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--network",
              description:
                "Get the value of a network|site transient. On single site, this is a specially-named cache key. On multisite, this is a global cache (instead of local to the site)",
            },
          ],
        },
        {
          name: "list",
          description: "Lists transients and their values",
          options: [
            {
              name: "--search",
              requiresSeparator: true,
              description: "Use wildcards ( * and ? ) to match transient name",
              args: { name: "pattern" },
            },
            {
              name: "--exclude",
              requiresSeparator: true,
              description:
                "Pattern to exclude. Use wildcards ( * and ? ) to match transient name",
              args: { name: "pattern" },
            },
            {
              name: "--network",
              description:
                "Get the values of network|site transients. On single site, this is a specially-named cache key. On multisite, this is a global cache (instead of local to the site)",
            },
            {
              name: "--unserialize",
              description: "Unserialize transient values in output",
            },
            {
              name: "--human-readable",
              description: "Human-readable output for expirations",
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "json" },
                  { name: "csv" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "patch",
          description: "Updates a nested value from a transient",
          args: [
            {
              name: "action",
              description: "Patch action to perform",
              suggestions: ["insert", "update", "delete"],
            },
            {
              name: "key",
              description: "Key for the transient",
            },
            {
              name: "key-path",
              description:
                "The name(s) of the keys within the value to locate the value to patch",
              isVariadic: true,
            },
            {
              name: "value",
              description:
                "The new value. If omitted, the value is read from STDIN",
              isOptional: true,
            },
          ],
          options: [
            formatOption(["plaintext", "json"], "plaintext"),
            {
              name: "--expiration",
              requiresSeparator: true,
              description: "Time until expiration, in seconds",
              args: { name: "expiration" },
            },
            transientNetworkOption,
          ],
        },
        {
          name: "pluck",
          description: "Gets a nested value from a transient",
          args: [
            {
              name: "key",
              description: "Key for the transient",
            },
            {
              name: "key-path",
              description:
                "The name(s) of the keys within the value to locate the value to pluck",
              isVariadic: true,
            },
          ],
          options: [
            formatOption(["plaintext", "json", "yaml"], "plaintext"),
            transientNetworkOption,
          ],
        },
        {
          name: "set",
          description: "Sets a transient value",
          args: [
            {
              name: "key",
              description: "Key for the transient",
            },
            {
              name: "value",
              description: "Value to be set for the transient",
            },
            {
              name: "expiration",
              isOptional: true,
              description: "Time until expiration, in seconds",
            },
          ],
          options: [
            {
              name: "--network",
              description:
                "Set the value of a network|site transient. On single site, this is a specially-named cache key. On multisite, this is a global cache (instead of local to the site)",
            },
          ],
        },
        {
          name: "type",
          description: "Determines the type of transients implementation",
        },
      ],
    },
    {
      name: "user",
      description:
        "Manages users, along with their roles, capabilities, and meta",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add-cap",
          description: "Adds a capability to a user",
          args: [
            {
              name: "user",
              description: "User ID, user email, or user login",
            },
            {
              name: "cap",
              description: "The capability to add",
            },
          ],
        },
        {
          name: "add-role",
          description: "Adds a role for a user",
          args: [
            {
              name: "user",
              description: "User ID, user email, or user login",
            },
            {
              name: "role",
              description: "Add the specified role(s) to the user",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
        {
          name: "application-password",
          description:
            "Creates, updates, deletes, lists and retrieves application passwords",
          subcommands: [
            {
              name: "create",
              description: "Creates a new application password",
              args: [
                appPasswordUserArg,
                {
                  name: "app-name",
                  description:
                    "Unique name of the application to create an application password for",
                },
              ],
              options: [
                {
                  name: "--app-id",
                  requiresSeparator: true,
                  description:
                    "Application ID to attribute to the application password",
                  args: { name: "app-id" },
                },
                {
                  name: "--porcelain",
                  description: "Output just the new password",
                },
              ],
            },
            {
              name: "delete",
              description: "Delete an existing application password",
              args: [
                appPasswordUserArg,
                {
                  name: "uuid",
                  description: "UUIDs of the application passwords to delete",
                  isOptional: true,
                  isVariadic: true,
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Delete all of the user's application passwords",
                },
              ],
            },
            {
              name: "exists",
              description:
                "Checks whether an application password for a given application exists",
              args: [
                appPasswordUserArg,
                {
                  name: "app-name",
                  description:
                    "Name of the application to check the existence of an application password for",
                },
              ],
            },
            {
              name: "get",
              description: "Gets a specific application password",
              args: [appPasswordUserArg, appPasswordUuidArg],
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for the application password",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description:
                "Lists all application passwords associated with a user",
              args: appPasswordUserArg,
              options: [
                {
                  name: "--uuid",
                  requiresSeparator: true,
                  description:
                    "Filter by the universally unique ID of the application password",
                  args: { name: "uuid" },
                },
                {
                  name: ["--app_id", "--app-id"],
                  requiresSeparator: true,
                  description:
                    "Filter by the application ID. `--app-id` is accepted as an alias",
                  args: { name: "app_id" },
                },
                {
                  name: "--name",
                  requiresSeparator: true,
                  description: "Filter by the name of the application password",
                  args: { name: "name" },
                },
                {
                  name: "--password",
                  requiresSeparator: true,
                  description: "Filter by the hashed password",
                  args: { name: "password" },
                },
                {
                  name: "--created",
                  requiresSeparator: true,
                  description:
                    "Filter by the Unix timestamp the application password was created at",
                  args: { name: "created" },
                },
                {
                  name: ["--last_used", "--last-used"],
                  requiresSeparator: true,
                  description:
                    "Filter by the Unix timestamp the application password was last used at. `--last-used` is accepted as an alias",
                  args: { name: "last_used" },
                },
                {
                  name: ["--last_ip", "--last-ip"],
                  requiresSeparator: true,
                  description:
                    "Filter by the IP address the application password was last used from. `--last-ip` is accepted as an alias",
                  args: { name: "last_ip" },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each application password",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "json", "count", "yaml", "ids"],
                  "table"
                ),
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "fields",
                    suggestions: [
                      "uuid",
                      "app_id",
                      "name",
                      "password",
                      "created",
                      "last_used",
                      "last_ip",
                    ],
                    default: "created",
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "order",
                    suggestions: ["asc", "desc"],
                    default: "desc",
                  },
                },
              ],
            },
            {
              name: "record-usage",
              description: "Record usage of an application password",
              args: [appPasswordUserArg, appPasswordUuidArg],
            },
            {
              name: "update",
              description: "Updates an existing application password",
              args: [appPasswordUserArg, appPasswordUuidArg],
              options: [
                {
                  name: "--name",
                  requiresSeparator: true,
                  description: "New name of the application password",
                  args: { name: "name" },
                },
              ],
            },
          ],
        },
        {
          name: "check-password",
          description: "Checks if a user’s password is valid or not",
          args: [
            {
              name: "user",
              description:
                "The user login, user email or user ID of the user to check credentials for",
            },
            {
              name: "user_pass",
              description:
                "A string that contains the plain text password for the user",
            },
          ],
          options: [
            {
              name: "--escape-chars",
              description:
                "Escape password with wp_slash() to mimic the same behavior as wp-login.php",
            },
          ],
        },
        {
          name: "create",
          description: "Creates a new user",
          args: [
            {
              name: "user-login",
              description: "The login of the user to create",
            },
            {
              name: "user-email",
              description: "The email address of the user to create",
            },
          ],
          options: [
            {
              name: "--role",
              requiresSeparator: true,
              description:
                "The role of the user to create. Default: default role. Possible values include ‘administrator’, ‘editor’, ‘author’, ‘contributor’, ‘subscriber’",
              args: {
                name: "role",
                suggestions: [
                  { name: "administrator" },
                  { name: "editor" },
                  { name: "author" },
                  { name: "contributor" },
                  { name: "subscriber" },
                ],
              },
            },
            {
              name: "--user_pass",
              requiresSeparator: true,
              description: "The user password. Default: randomly generated",
              args: { name: "password" },
            },
            {
              name: "--user_registered",
              requiresSeparator: true,
              description:
                "The date the user registered. Default: current date",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--display_name",
              requiresSeparator: true,
              description: "The display name",
              args: { name: "name" },
            },
            {
              name: "--user_nicename",
              requiresSeparator: true,
              description:
                "A string that contains a URL-friendly name for the user. The default is the user’s username",
              args: { name: "nice_name" },
            },
            {
              name: "--user_url",
              requiresSeparator: true,
              description:
                "A string containing the user’s URL for the user’s web site",
              args: { name: "url" },
            },
            {
              name: "--nickname",
              requiresSeparator: true,
              description:
                "The user’s nickname, defaults to the user’s username",
              args: { name: "nickname" },
            },
            {
              name: "--first_name",
              requiresSeparator: true,
              description: "The user’s first name",
              args: { name: "first_name" },
            },
            {
              name: "--last_name",
              requiresSeparator: true,
              description: "The user’s last name",
              args: { name: "last_name" },
            },
            {
              name: "--description",
              requiresSeparator: true,
              description: "A string containing content about the user",
              args: { name: "description" },
            },
            {
              name: "--rich_editing",
              requiresSeparator: true,
              description:
                "Whether to enable the rich editor for the user. Accepts 'true' or 'false', or their numeric forms 1 and 0. Default: true",
              args: { name: "rich_editing" },
            },
            {
              name: "--syntax_highlighting",
              requiresSeparator: true,
              description:
                "Whether to enable the rich code editor for the user. Accepts 'true' or 'false', or their numeric forms 1 and 0. Default: true",
              args: { name: "syntax_highlighting" },
            },
            {
              name: "--send-email",
              description:
                "Send an email to the user with their new account details",
            },
            {
              name: "--porcelain",
              description: "Output just the new user id",
            },
          ],
        },
        {
          name: "delete",
          description: "Deletes one or more users from the current site",
          args: {
            name: "user",
            isVariadic: true,
            description:
              "The user login, user email, or user ID of the user(s) to delete",
          },
          options: [
            {
              name: "--network",
              description:
                "On multisite, delete the user from the entire network",
            },
            {
              name: "--reassign",
              requiresSeparator: true,
              description: "User ID to reassign the posts to",
              args: { name: "user-id" },
            },
            {
              name: "--yes",
              description: "Answer yes to any confirmation prompts",
            },
          ],
        },
        {
          name: "exists",
          description: "Verifies whether a user exists",
          args: {
            name: "id",
            description: "The ID of the user to check",
          },
        },
        {
          name: "generate",
          description: "Generates some users",
          options: [
            {
              name: "--count",
              requiresSeparator: true,
              description: "How many users to generate?",
              args: {
                name: "number",
                suggestions: [{ name: "100" }],
              },
            },
            {
              name: "--role",
              requiresSeparator: true,
              description:
                "The role of the generated users. Default: default role from WP",
              args: { name: "role" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [{ name: "progress" }, { name: "ids" }],
              },
            },
          ],
        },
        {
          name: "get",
          description: "Gets details about a user",
          args: {
            name: "user",
            description: "User ID, user email, or user login",
          },
          options: [
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "Instead of returning the whole user, returns the value of a single field",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Get a specific subset of the user’s fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "import-csv",
          description: "Imports users from a CSV file",
          args: {
            name: "file",
            description:
              "The local or remote CSV file of users to import. If ‘-‘, then reads from STDIN",
          },
          options: [
            {
              name: "--send-email",
              description:
                "Send an email to new users with their account details",
            },
            {
              name: "--skip-update",
              description: "Don’t update users that already exist",
            },
          ],
        },
        {
          name: "list",
          description: "Lists users",
          options: [
            {
              name: "--role",
              requiresSeparator: true,
              description: "Only display users with a certain role",
              args: { name: "role" },
            },
            {
              name: "--field=value",
              insertValue: "--",
              description:
                "Control output by one or more arguments of WP_User_Query()",
            },
            {
              name: "--network",
              description:
                "List all users in the network for multisite. Roles are not included when using this flag, as users can have different roles on different sites in a multisite network",
            },
            {
              name: "--field",
              requiresSeparator: true,
              description: "Prints the value of a single field for each user",
              args: { name: "field" },
            },
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific object fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "list-caps",
          description: "Lists all capabilities for a user",
          args: {
            name: "user",
            description: "User ID, user email, or login",
          },
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "list" },
                  { name: "table" },
                  { name: "csv" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
            {
              name: "--origin",
              requiresSeparator: true,
              description: "Origin of the capabilities to list",
              args: {
                name: "origin",
                suggestions: ["all", "user", "role"],
                default: "all",
              },
            },
            {
              name: "--exclude-role-names",
              description:
                "Exclude capabilities that match role names from output",
            },
          ],
        },
        {
          name: "meta",
          description: "Adds, updates, deletes, and lists user custom fields",
          subcommands: [
            {
              name: "add",
              description: "Adds a meta field",
              args: [
                {
                  name: "user",
                  description:
                    "The user login, user email, or user ID of the user to add metadata for",
                },
                {
                  name: "key",
                  description: "The metadata key",
                },
                {
                  name: "value",
                  description: "The new metadata value",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "delete",
              description: "Deletes a meta field",
              args: [
                {
                  name: "user",
                  description:
                    "The user login, user email, or user ID of the user to delete metadata from",
                },
                {
                  name: "key",
                  description: "The metadata key",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The value to delete. If omitted, all rows with key will deleted",
                },
              ],
            },
            {
              name: "get",
              description: "Gets meta field value",
              args: [
                {
                  name: "user",
                  description:
                    "The user login, user email, or user ID of the user to get metadata for",
                },
                {
                  name: "key",
                  description: "The metadata key",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "Lists all metadata associated with a user",
              args: {
                name: "user",
                description:
                  "The user login, user email, or user ID of the user to get metadata for",
              },
              options: [
                {
                  name: "--keys",
                  requiresSeparator: true,
                  description: "Limit output to metadata of specific keys",
                  args: { name: "keys" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific row fields. Defaults to id,meta_key,meta_value",
                  args: {
                    name: "fields",
                    suggestions: [{ name: "id,meta_key,meta_value" }],
                  },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "count" },
                      { name: "yaml" },
                    ],
                  },
                },
                {
                  name: "--orderby",
                  requiresSeparator: true,
                  description: "Set orderby which field",
                  args: {
                    name: "fields",
                    suggestions: [
                      { name: "id" },
                      { name: "meta_key" },
                      { name: "meta_value" },
                    ],
                  },
                },
                {
                  name: "--order",
                  requiresSeparator: true,
                  description: "Set ascending or descending order",
                  args: {
                    name: "order",
                    suggestions: [{ name: "asc" }, { name: "desc" }],
                  },
                },
                {
                  name: "--unserialize",
                  description: "Unserialize meta_value output",
                },
              ],
            },
            {
              name: "patch",
              description: "Update a nested value for a meta field",
              args: [
                {
                  name: "action",
                  description: "Patch action to perform",
                  suggestions: [
                    { name: "insert" },
                    { name: "update" },
                    { name: "delete" },
                  ],
                },
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to update",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to patch",
                },
                {
                  name: "value",
                  isOptional: true,
                  description:
                    "The new value. If omitted, the value is read from STDIN",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
            {
              name: "pluck",
              description: "Get a nested value from a meta field",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "key",
                  description: "The name of the meta field to get",
                },
                {
                  name: "key-path",
                  isVariadic: true,
                  description:
                    "The name(s) of the keys within the value to locate the value to pluck",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The output format of the value",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "plaintext" },
                      { name: "json" },
                      { name: "yaml" },
                    ],
                  },
                },
              ],
            },
            {
              name: ["update", "set"],
              description: "Updates a meta field",
              args: [
                {
                  name: "user",
                  description:
                    "The user login, user email, or user ID of the user to update metadata for",
                },
                {
                  name: "key",
                  description: "The metadata key",
                },
                {
                  name: "value",
                  description: "The new metadata value",
                },
              ],
              options: [
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "The serialization format for the value",
                  args: {
                    name: "format",
                    suggestions: [{ name: "plaintext" }, { name: "json" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "privacy-request",
          description:
            "Manages user privacy requests (GDPR personal data export and erasure)",
          subcommands: [
            {
              name: "complete",
              description: "Marks one or more privacy requests as completed",
              args: {
                name: "request-id",
                description:
                  "One or more IDs of the privacy requests to complete",
                isVariadic: true,
              },
            },
            {
              name: "create",
              description: "Creates a privacy request for a user",
              args: [
                {
                  name: "email",
                  description:
                    "The email address of the user to create the request for",
                },
                {
                  name: "action-type",
                  description: "The type of personal data request",
                  suggestions: ["export_personal_data", "remove_personal_data"],
                },
              ],
              options: [
                {
                  name: "--status",
                  requiresSeparator: true,
                  description: "The initial status of the request",
                  args: {
                    name: "status",
                    suggestions: ["pending", "confirmed"],
                    default: "pending",
                  },
                },
                {
                  name: "--send-email",
                  description: "If set, sends a confirmation email to the user",
                },
                {
                  name: "--porcelain",
                  description: "Output just the new request ID",
                },
              ],
            },
            {
              name: "delete",
              description: "Deletes one or more privacy requests",
              args: {
                name: "request-id",
                description:
                  "One or more IDs of the privacy requests to delete",
                isVariadic: true,
              },
            },
            {
              name: "erase",
              description: "Erases personal data for a given privacy request",
              args: {
                name: "request-id",
                description:
                  "The ID of the remove_personal_data privacy request to process",
              },
            },
            {
              name: "export",
              description: "Exports personal data for a given privacy request",
              args: {
                name: "request-id",
                description:
                  "The ID of the export_personal_data privacy request to process",
              },
            },
            {
              name: "list",
              description: "Lists privacy requests",
              options: [
                {
                  name: "--action-type",
                  requiresSeparator: true,
                  description: "Filter the list by action type",
                  args: {
                    name: "action-type",
                    suggestions: [
                      "export_personal_data",
                      "remove_personal_data",
                    ],
                  },
                },
                {
                  name: "--status",
                  requiresSeparator: true,
                  description: "Filter the list by request status",
                  args: {
                    name: "status",
                    suggestions: [
                      "request-pending",
                      "request-confirmed",
                      "request-failed",
                      "request-completed",
                    ],
                  },
                },
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each request",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific object fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "ids", "json", "count", "yaml"],
                  "table"
                ),
              ],
            },
          ],
        },
        {
          name: "remove-cap",
          description: "Removes a user’s capability",
          args: [
            {
              name: "user",
              description: "User ID, user email, or user login",
            },
            {
              name: "cap",
              description: "The capability to be removed",
            },
          ],
          options: [
            {
              name: "--force",
              description: "Forcefully remove a capability",
            },
          ],
        },
        {
          name: "remove-role",
          description: "Removes a user’s role",
          args: [
            {
              name: "user",
              description: "User ID, user email, or user login",
            },
            {
              name: "role",
              description:
                "Remove the specified role(s) from the user. If not passed, all roles are removed from the user",
              isOptional: true,
              isVariadic: true,
            },
          ],
        },
        {
          name: "reset-password",
          description: "Resets the password for one or more users",
          args: {
            name: "user",
            isVariadic: true,
            description: "One or more user logins or IDs",
          },
          options: [
            {
              name: "--skip-email",
              description:
                "Don’t send an email notification to the affected user(s)",
            },
            {
              name: "--show-password",
              description: "Show the new password(s)",
            },
            {
              name: "--porcelain",
              description: "Output only the new password(s)",
            },
          ],
        },
        {
          name: "session",
          description: "Destroys and lists a user’s sessions",
          subcommands: [
            {
              name: "destroy",
              description: "Destroy a session for the given user",
              args: [
                {
                  name: "user",
                  description: "User ID, user email, or user login",
                },
                {
                  name: "token",
                  isOptional: true,
                  description:
                    "The token of the session to destroy. Defaults to the most recently created session",
                },
              ],
              options: [
                {
                  name: "--all",
                  description: "Destroy all of the user’s sessions",
                },
              ],
            },
            {
              name: "list",
              description: "List sessions for the given user",
              args: {
                name: "user",
                description: "User ID, user email, or user login",
              },
              options: [
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                      { name: "count" },
                      { name: "ids" },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "set-role",
          description: "Sets the user role",
          args: [
            {
              name: "user",
              description: "User ID, user email, or user login",
            },
            {
              name: "role",
              isOptional: true,
              description:
                "Make the user have the specified role. If not passed, the default role is used",
            },
          ],
        },
        {
          name: "signup",
          description: "Manages signups on a multisite installation",
          subcommands: [
            {
              name: "activate",
              description: "Activates one or more signups",
              args: { ...signupArg, isVariadic: true },
            },
            {
              name: "delete",
              description: "Deletes one or more signups",
              args: { ...signupArg, isOptional: true, isVariadic: true },
              options: [
                {
                  name: "--all",
                  description: "If set, all signups will be deleted",
                },
              ],
            },
            {
              name: "get",
              description: "Gets details about a signup",
              args: signupArg,
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Instead of returning the whole signup, returns the value of a single field",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description:
                    "Limit the output to specific fields. Defaults to all fields",
                  args: { name: "fields" },
                },
                formatOption(["table", "csv", "json", "yaml"], "table"),
              ],
            },
            {
              name: "list",
              description: "Lists signups",
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each signup",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific object fields",
                  args: { name: "fields" },
                },
                formatOption(
                  ["table", "csv", "ids", "json", "count", "yaml"],
                  "table"
                ),
                {
                  name: "--per_page",
                  requiresSeparator: true,
                  description:
                    "Limits the signups to the given number. Defaults to none",
                  args: { name: "per_page" },
                },
              ],
            },
          ],
        },
        {
          name: "spam",
          description: "Marks one or more users as spam on multisite",
          args: {
            name: "user",
            description:
              "One or more user IDs, user emails, or user logins to mark as spam",
            isVariadic: true,
          },
        },
        {
          name: "term",
          description: "Adds, updates, removes, and lists user terms",
          subcommands: [
            {
              name: "add",
              description: "Add a term to an object",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  description: "The name of the taxonomy type to be added",
                },
                {
                  name: "term",
                  isVariadic: true,
                  description: "The slug of the term or terms to be added",
                },
              ],
              options: [
                {
                  name: "--by",
                  requiresSeparator: true,
                  description:
                    "Explicitly handle the term value as a slug or id",
                  args: {
                    name: "field",
                    suggestions: [{ name: "slug" }, { name: "id" }],
                  },
                },
              ],
            },
            {
              name: "list",
              description: "List all terms associated with an object",
              args: [
                {
                  name: "id",
                  description: "ID for the object",
                },
                {
                  name: "taxonomy",
                  isVariadic: true,
                  description: "One or more taxonomies to list",
                },
              ],
              options: [
                {
                  name: "--field",
                  requiresSeparator: true,
                  description:
                    "Prints the value of a single field for each term",
                  args: { name: "field" },
                },
                {
                  name: "--fields",
                  requiresSeparator: true,
                  description: "Limit the output to specific row fields",
                  args: { name: "fields" },
                },
                {
                  name: "--format",
                  requiresSeparator: true,
                  description: "Render output in a particular format",
                  args: {
                    name: "format",
                    suggestions: [
                      { name: "table" },
                      { name: "csv" },
                      { name: "json" },
                      { name: "yaml" },
                      { name: "count" },
                      { name: "ids" },
                    ],
                  },
                },
              ],
            },
            {
              name: "remove",
              description: "Remove a term from an object",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  description: "The name of the term’s taxonomy",
                },
                {
                  name: "term",
                  isOptional: true,
                  isVariadic: true,
                  description:
                    "The slug of the term or terms to be removed from the object",
                },
              ],
              options: [
                {
                  name: "--by",
                  requiresSeparator: true,
                  description:
                    "Explicitly handle the term value as a slug or id",
                  args: {
                    name: "field",
                    suggestions: [{ name: "slug" }, { name: "id" }],
                  },
                },
                {
                  name: "--all",
                  description: "Remove all terms from the object",
                },
              ],
            },
            {
              name: "set",
              description: "Set object terms",
              args: [
                {
                  name: "id",
                  description: "The ID of the object",
                },
                {
                  name: "taxonomy",
                  description: "The name of the taxonomy type to be updated",
                },
                {
                  name: "term",
                  isVariadic: true,
                  description: "The slug of the term or terms to be updated",
                },
              ],
              options: [
                {
                  name: "--by",
                  requiresSeparator: true,
                  description:
                    "Explicitly handle the term value as a slug or id",
                  args: {
                    name: "field",
                    suggestions: [{ name: "slug" }, { name: "id" }],
                  },
                },
              ],
            },
          ],
        },
        {
          name: "unspam",
          description: "Removes one or more users from spam on multisite",
          args: {
            name: "user",
            description:
              "One or more user IDs, user emails, or user logins to remove from spam",
            isVariadic: true,
          },
        },
        {
          name: "update",
          description: "Updates an existing user",
          args: {
            name: "user",
            isVariadic: true,
            description:
              "The user login, user email or user ID of the user(s) to update",
          },
          options: [
            {
              name: "--user_pass",
              requiresSeparator: true,
              description:
                "A string that contains the plain text password for the user",
              args: { name: "password" },
            },
            {
              name: "--user_nicename",
              requiresSeparator: true,
              description:
                "A string that contains a URL-friendly name for the user. The default is the user’s username",
              args: { name: "nice_name" },
            },
            {
              name: "--user_url",
              requiresSeparator: true,
              description:
                "A string containing the user’s URL for the user’s web site",
              args: { name: "url" },
            },
            {
              name: "--user_email",
              requiresSeparator: true,
              description: "A string containing the user’s email address",
              args: { name: "email" },
            },
            {
              name: "--display_name",
              requiresSeparator: true,
              description: "The display name",
              args: { name: "display_name" },
            },
            {
              name: "--nickname",
              requiresSeparator: true,
              description:
                "The user’s nickname, defaults to the user’s username",
              args: { name: "nickname" },
            },
            {
              name: "--first_name",
              requiresSeparator: true,
              description: "The user’s first name",
              args: { name: "first_name" },
            },
            {
              name: "--last_name",
              requiresSeparator: true,
              description: "The user’s last name",
              args: { name: "last_name" },
            },
            {
              name: "--description",
              requiresSeparator: true,
              description: "A string containing content about the user",
              args: { name: "description" },
            },
            {
              name: "--rich_editing",
              requiresSeparator: true,
              description:
                "Whether to enable the rich editor for the user. Accepts 'true' or 'false', or their numeric forms 1 and 0",
              args: { name: "rich_editing" },
            },
            {
              name: "--syntax_highlighting",
              requiresSeparator: true,
              description:
                "Whether to enable the rich code editor for the user. Accepts 'true' or 'false', or their numeric forms 1 and 0",
              args: { name: "syntax_highlighting" },
            },
            {
              name: "--comment_shortcuts",
              requiresSeparator: true,
              description:
                "Whether to enable comment moderation keyboard shortcuts for the user. Accepts 'true' or 'false' as a string literal, not boolean",
              args: { name: "comment_shortcuts" },
            },
            {
              name: "--admin_color",
              requiresSeparator: true,
              description: "Admin color scheme for the user",
              args: { name: "admin_color" },
            },
            {
              name: "--use_ssl",
              requiresSeparator: true,
              description:
                "Whether the user should always access the admin over https",
              args: { name: "use_ssl" },
            },
            {
              name: "--user_registered",
              requiresSeparator: true,
              description:
                "The date the user registered. Default: current date",
              args: { name: "yyyy-mm-dd-hh-ii-ss" },
            },
            {
              name: "--user_activation_key",
              requiresSeparator: true,
              description: "Password reset key",
              args: { name: "user_activation_key" },
            },
            {
              name: "--spam",
              requiresSeparator: true,
              description: "Multisite only. Whether the user is marked as spam",
              args: { name: "spam" },
            },
            {
              name: "--show_admin_bar_front",
              requiresSeparator: true,
              description:
                "Whether to display the admin bar for the user on the site's front end. Accepts 'true' or 'false' as a string literal, not boolean",
              args: { name: "show_admin_bar_front" },
            },
            {
              name: "--role",
              requiresSeparator: true,
              description: "A string used to set the user’s role",
              args: { name: "role" },
            },
            {
              name: "--locale",
              requiresSeparator: true,
              description: "The user's locale",
              args: { name: "locale" },
            },
            {
              name: "--meta_input",
              requiresSeparator: true,
              description:
                "Array in JSON format of user meta values keyed by their user meta key",
              args: { name: "meta_input" },
            },
            {
              name: "--field",
              requiresSeparator: true,
              description:
                "One or more fields to update. For accepted fields, see wp_update_user()",
              args: { name: "field" },
            },
            {
              name: "--skip-email",
              description: "Don’t send an email notification to the user",
            },
          ],
        },
      ],
    },
    {
      name: "widget",
      description:
        "Manages widgets, including adding and moving them within sidebars",
      options: [...globalParameters],
      subcommands: [
        {
          name: "add",
          description: "Adds a widget to a sidebar",
          args: [
            {
              name: "name",
              description: "Widget name",
            },
            {
              name: "sidebar-id",
              description: "ID for the corresponding sidebar",
            },
            {
              name: "position",
              isOptional: true,
              description:
                "Widget’s current position within the sidebar. Defaults to last",
            },
          ],
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description: "Widget option to add, with its new value",
            },
          ],
        },
        {
          name: "deactivate",
          description: "Deactivates one or more widgets from an active sidebar",
          args: {
            name: "widget-id",
            isVariadic: true,
            description: "Unique ID for the widget(s)",
          },
        },
        {
          name: "delete",
          description: "Deletes one or more widgets from a sidebar",
          args: {
            name: "widget-id",
            isVariadic: true,
            description: "Unique ID for the widget(s)",
          },
        },
        {
          name: "list",
          description: "Lists widgets associated with a sidebar",
          args: {
            name: "sidebar-id",
            description: "ID for the corresponding sidebar",
          },
          options: [
            {
              name: "--fields",
              requiresSeparator: true,
              description: "Limit the output to specific row fields",
              args: { name: "fields" },
            },
            {
              name: "--format",
              requiresSeparator: true,
              description: "Render output in a particular format",
              args: {
                name: "format",
                suggestions: [
                  { name: "table" },
                  { name: "csv" },
                  { name: "ids" },
                  { name: "json" },
                  { name: "count" },
                  { name: "yaml" },
                ],
              },
            },
          ],
        },
        {
          name: "move",
          description: "Moves the position of a widget",
          args: {
            name: "widget-id",
            description: "Unique ID for the widget",
          },
          options: [
            {
              name: "--position",
              requiresSeparator: true,
              description: "Assign the widget to a new position",
              args: { name: "position" },
            },
            {
              name: "--sidebar-id",
              requiresSeparator: true,
              description: "Assign the widget to a new sidebars",
              args: { name: "sidebar-id" },
            },
          ],
        },
        {
          name: "patch",
          description: "Updates a nested value in a widget's options",
          args: [
            {
              name: "action",
              description: "Patch action to perform",
              suggestions: ["insert", "update", "delete"],
            },
            { name: "widget-id", description: "Unique ID for the widget" },
            {
              name: "key-path",
              description:
                "The name(s) of the keys within the value to locate the value to patch",
              isVariadic: true,
            },
            {
              name: "value",
              description:
                "The new value. If omitted, the value is read from STDIN",
              isOptional: true,
            },
          ],
          options: [
            {
              name: "--format",
              requiresSeparator: true,
              description: "The serialization format for the value",
              args: {
                name: "format",
                suggestions: ["plaintext", "json"],
                default: "plaintext",
              },
            },
          ],
        },
        {
          name: "reset",
          description: "Resets sidebar",
          args: {
            name: "sidebar-id",
            isOptional: true,
            isVariadic: true,
            description: "One or more sidebars to reset",
          },
          options: [
            {
              name: "--all",
              description: "If set, all sidebars will be reset",
            },
            {
              name: "--inactive",
              description:
                "If set, all inactive sidebars will also be reset, in addition to any sidebars specified via <sidebar-id>... or selected with --all",
            },
          ],
        },
        {
          name: "update",
          description: "Updates options for an existing widget",
          args: {
            name: "widget-id",
            description: "Unique ID for the widget",
          },
          options: [
            {
              name: "--field=value",
              insertValue: "--",
              description: "Field to update, with its new value",
            },
          ],
        },
      ],
    },
  ],
};

export default completionSpec;
