// dotenvx v2.38.2 (npm "latest" for @dotenvx/dotenvx, 2026-12-04). Source: commander definitions in
// src/cli/ of the npm tarball, plus `--help` on every command via `npx -y @dotenvx/dotenvx@2.38.2`.
// The package also installs `dx`, an alias with the same entry point; there is no separate dx spec.
// Commands listed by `dotenvx hidden` (armor, native, primitives, ...) are kept visible here.
import { filepaths } from "@tabsmith/autocomplete-generators";

const envFiles = filepaths({ matches: /^\.env/ });

// `-f, --file` is the advertised spelling; src/cli/commands/fileOptions.js still accepts
// `--env-file` (hidden from help) wherever the command defines it.
const fileOptions = (
  description: string,
  more: Omit<Fig.Option, "name" | "description"> = {}
): Fig.Option[] => [
  {
    name: ["-f", "--file"],
    description,
    args: { name: "path", generators: envFiles },
    ...more,
  },
  {
    name: "--env-file",
    description: `${description}. Deprecated: use --file`,
    deprecated: true,
    args: { name: "path", generators: envFiles },
    ...more,
  },
];

const envFileOptions = fileOptions("Path(s) to your env file(s)", {
  isRepeatable: true,
});

const envKeysFileOption = (description: string): Fig.Option => ({
  name: ["-fk", "--env-keys-file"],
  description,
  args: { name: "path", generators: envFiles },
});

const envKeysFilesOption: Fig.Option = {
  ...envKeysFileOption(
    "Path(s) to your .env.keys file(s) (default: same path as your env file)"
  ),
  isRepeatable: true,
};
const singleEnvKeysFileOption = envKeysFileOption(
  "Path to your .env.keys file (default: same path as your env file)"
);

const keysOption = (
  name: string[],
  description: string,
  argName: string
): Fig.Option => ({
  name,
  description,
  args: { name: argName, isVariadic: true },
});

const profileOption: Fig.Option = {
  name: "--profile",
  description: "Select an Envfile profile",
  args: { name: "name" },
};

const tokenOption: Fig.Option = {
  name: "--token",
  description: "Set Armor token",
  args: { name: "token" },
};

const stdoutOption: Fig.Option = {
  name: "--stdout",
  description: "Send to stdout",
};

const noCreateOption: Fig.Option = {
  name: "--no-create",
  description: "Do not create .env file(s) when missing",
};

const maskOption = (description: string): Fig.Option => ({
  name: "--mask",
  description,
  args: { name: "characters", isOptional: true },
});

const prettyPrintOption: Fig.Option = {
  name: ["-pp", "--pretty-print", "--pp"],
  description: "Pretty print output",
};

const formatOption = (formats: string[]): Fig.Option => ({
  name: "--format",
  description: "Format of the output (default: json)",
  args: { name: "type", suggestions: formats },
});

const noArmorNativeOptions: Fig.Option[] = [
  { name: "--no-armor", description: "Disable Dotenvx Armor features" },
  { name: "--no-native", description: "Disable OS secret store features" },
];

const noSecretStoreOptions = (what: string): Fig.Option[] => [
  ...noArmorNativeOptions,
  { name: "--no-1password", description: `Disable 1Password ${what}` },
  { name: "--no-bitwarden", description: `Disable Bitwarden ${what}` },
];

// ponytail: the codes a load can raise (src/lib/helpers/errors.js); others still type freely
const errorCodes = [
  "MISSING_ENV_FILE",
  "MISSING_KEY",
  "MISSING_PRIVATE_KEY",
  "INVALID_PRIVATE_KEY",
  "WRONG_PRIVATE_KEY",
  "MISPAIRED_PRIVATE_KEY",
  "DECRYPTION_FAILED",
  "MALFORMED_ENCRYPTED_DATA",
  "COMMAND_SUBSTITUTION_FAILED",
  "1PASSWORD_FAILED",
  "BITWARDEN_FAILED",
  "INVALID_ENV",
];

// Shared by run, get and check (only run and get add --strict)
const loadOptions: Fig.Option[] = [
  {
    name: ["-e", "--env"],
    description:
      'Environment variable(s) set as string (example: "HELLO=World")',
    isRepeatable: true,
    args: { name: "strings", isVariadic: true },
  },
  ...envFileOptions,
  envKeysFilesOption,
  {
    name: ["-o", "--overload"],
    description:
      "Override existing env variables (by default, existing env vars take precedence over .env files)",
  },
  profileOption,
  {
    name: "--convention",
    description: "Load a .env convention",
    args: { name: "name", suggestions: ["nextjs", "flow"] },
  },
  {
    name: "--ignore",
    description: "Error code(s) to ignore (example: --ignore=MISSING_ENV_FILE)",
    args: { name: "errorCodes", isVariadic: true, suggestions: errorCodes },
  },
];

const strictOption: Fig.Option = {
  name: "--strict",
  description: "Exit with code 1 on any errors",
};

const directoryArg = (description: string): Fig.Arg => ({
  name: "directory",
  description: `${description} (default: .)`,
  isOptional: true,
  template: "folders",
});

const lsCommand: Fig.Subcommand = {
  name: "ls",
  description: "Print all .env files in a tree structure",
  args: directoryArg("Directory to list .env files from"),
  options: [
    ...fileOptions("Path(s) to your env file(s) (default: .env*)", {
      args: { name: "filenames", isVariadic: true, generators: envFiles },
    }),
    {
      name: ["-ef", "--exclude-env-file"],
      description: "Path(s) to exclude from your env file(s) (default: none)",
      args: {
        name: "excludeFilenames",
        isVariadic: true,
        generators: envFiles,
      },
    },
    {
      name: "--json",
      description: "Output a JSON array of absolute filepaths",
    },
  ],
};

const genexampleCommand: Fig.Subcommand = {
  name: "genexample",
  description: "Generate .env.example",
  args: directoryArg("Directory to generate from"),
  options: fileOptions("Path(s) to your env file(s) (default: .env)", {
    args: { name: "paths", isVariadic: true, generators: envFiles },
  }),
};

const gitignoreOptions: Fig.Option[] = [
  {
    name: "--pattern",
    description: "Pattern(s) to gitignore (default: .env*)",
    args: { name: "patterns", isVariadic: true },
  },
];

const precommitCommand = (description: string): Fig.Subcommand => ({
  name: "precommit",
  description,
  args: directoryArg("Directory to prevent committing .env files from"),
  options: [
    { name: ["-i", "--install"], description: "Install a pre-commit hook" },
    {
      name: "--uninstall",
      description: "Remove the dotenvx pre-commit hook",
    },
  ],
});

const prebuildCommand: Fig.Subcommand = {
  name: "prebuild",
  description:
    "Prevent including .env files in Docker builds. Deprecated: use protect --docker",
  deprecated: true,
  args: directoryArg("Directory to prevent including .env files from"),
};

const hostnameOption: Fig.Option = {
  name: "--hostname",
  description: "Set Armor hostname",
  args: { name: "hostname" },
};

const loginCommand = (description: string): Fig.Subcommand => ({
  name: "login",
  description,
  options: [hostnameOption],
});

const logoutCommand = (description: string): Fig.Subcommand => ({
  name: "logout",
  description,
  options: [hostnameOption],
});

// 1password, bitwarden and native share up/down/push/pull with the same options
const keyStoreCommand = (
  name: string,
  description: string,
  verbs: [string, string, string, string]
): Fig.Subcommand => ({
  name,
  description,
  subcommands: ["up", "down", "push", "pull"].map((verb, i) => ({
    name: verb,
    description: verbs[i],
    options: [
      ...fileOptions("Path to your env file"),
      envKeysFileOption("Path to your .env.keys file (default: .env.keys)"),
    ],
  })),
});

const custodyCommand = (name: string, store: string) =>
  keyStoreCommand(name, `Move private keys in/out of ${store}`, [
    `Move key from .env.keys into ${store}`,
    `Move key from ${store} to .env.keys`,
    `Copy key from .env.keys into ${store}`,
    `Copy key from ${store} into .env.keys`,
  ]);

const teamOption = (description: string): Fig.Option => ({
  name: "--team",
  description,
  args: { name: "team" },
});

const armorKeyCommand = (
  name: string,
  description: string,
  team?: string
): Fig.Subcommand => ({
  name,
  description,
  options: [
    ...fileOptions("Path to your env file"),
    tokenOption,
    ...(team ? [teamOption(team)] : []),
  ],
});

const primitivesFileOption = (description: string): Fig.Option => ({
  name: ["-f", "--file"],
  description,
  isRepeatable: true,
  args: { name: "paths", generators: envFiles },
});

const stdinOption = (description: string): Fig.Option => ({
  name: "--stdin",
  description,
});

const completionSpec: Fig.Spec = {
  name: "dotenvx",
  description: "A secure dotenv, from the creator of dotenv",
  subcommands: [
    {
      name: "run",
      description: "Inject env at runtime (dotenvx run -- yourcommand)",
      options: [
        ...loadOptions,
        strictOption,
        tokenOption,
        maskOption(
          "Inject masked values, optionally setting visible characters"
        ),
        {
          name: "--redact",
          description:
            "Redact injected values except public keys (Envfile rules take precedence)",
        },
        ...noSecretStoreOptions("secret reference resolution"),
      ],
      args: { name: "command", isCommand: true },
    },
    {
      name: "get",
      description: "Return a single environment variable",
      args: {
        name: "KEY",
        description: "Environment variable name",
        isOptional: true,
      },
      options: [
        ...loadOptions,
        strictOption,
        {
          name: ["-a", "--all"],
          description: "Include all machine envs as well",
        },
        keysOption(
          ["-ik", "--include-key"],
          "Key(s) to include in output (default: all)",
          "includeKeys"
        ),
        keysOption(
          ["-ek", "--exclude-key"],
          "Key(s) to exclude from output (default: none)",
          "excludeKeys"
        ),
        maskOption("Mask values, optionally setting visible characters"),
        prettyPrintOption,
        formatOption(["json", "shell", "colon", "eval", "eval-export"]),
        ...noSecretStoreOptions("secret reference resolution"),
      ],
    },
    {
      name: "set",
      description: "Encrypt a single environment variable",
      args: [{ name: "KEY" }, { name: "value", isOptional: true }],
      options: [
        profileOption,
        ...envFileOptions,
        singleEnvKeysFileOption,
        {
          name: ["-c", "--encrypt"],
          description: "Encrypt value (default: true)",
        },
        { name: "--plain", description: "Store value as plain text" },
        noCreateOption,
        ...noSecretStoreOptions("features"),
      ],
    },
    {
      name: "del",
      description: "Delete a single environment variable",
      args: { name: "KEY" },
      options: envFileOptions,
    },
    {
      name: ["encrypt", "enc"],
      description: "Encrypt .env file(s)",
      options: [
        {
          name: "--with",
          description:
            "Encrypt with this public key; accepts a fresh file or matching existing public key",
          args: { name: "public-key" },
        },
        profileOption,
        ...envFileOptions,
        singleEnvKeysFileOption,
        keysOption(
          ["-k", "--key"],
          "Key(s) to encrypt (default: all keys in file)",
          "keys"
        ),
        keysOption(
          ["-ek", "--exclude-key"],
          "Key(s) to exclude from encryption (default: none)",
          "excludeKeys"
        ),
        stdoutOption,
        tokenOption,
        noCreateOption,
        ...noSecretStoreOptions("features"),
      ],
    },
    {
      name: ["decrypt", "dec"],
      description: "Decrypt .env file(s)",
      options: [
        ...envFileOptions,
        envKeysFilesOption,
        keysOption(
          ["-k", "--key"],
          "Key(s) to decrypt (default: all keys in file)",
          "keys"
        ),
        keysOption(
          ["-ek", "--exclude-key"],
          "Key(s) to exclude from decryption (default: none)",
          "excludeKeys"
        ),
        ...noArmorNativeOptions,
        stdoutOption,
        maskOption("Mask stdout values, optionally setting visible characters"),
      ],
    },
    {
      name: "keypair",
      description: "Print public/private keys for .env file(s)",
      args: {
        name: "KEY",
        description: "Environment variable key name",
        isOptional: true,
      },
      options: [
        ...envFileOptions,
        envKeysFilesOption,
        ...noSecretStoreOptions("features"),
        prettyPrintOption,
        formatOption(["json", "shell", "colon"]),
      ],
    },
    {
      name: "hidden",
      description: "List hidden, beta and deprecated commands",
    },
    {
      name: "help",
      description: "Display help for command",
      args: { name: "command", isOptional: true, template: "help" },
    },
    { name: "update", description: "Update dotenvx" },
    {
      name: "feedback",
      description: "Send feedback to dotenvx",
      args: { name: "message", isOptional: true },
      options: [
        {
          name: "--hostname",
          description: "Set API hostname",
          args: { name: "hostname" },
        },
      ],
    },
    {
      name: "protect",
      description: "Protect secrets and private keys from code commits",
      args: directoryArg("Directory to check with --docker"),
      options: [
        {
          name: "--docker",
          description: "Check env files are encrypted or dockerignored",
          exclusiveOn: ["--git-file", "--git-process"],
        },
        {
          name: "--git-file",
          description: "Check stdin contents for the given Git pathname",
          hidden: true,
          args: { name: "pathname" },
        },
        {
          name: "--git-process",
          description: "Run the Git protection filter protocol",
          hidden: true,
        },
      ],
    },
    lsCommand,
    genexampleCommand,
    keyStoreCommand(
      "native",
      "Move private keys in/out of your OS secret store",
      [
        "Store key in OS secret store",
        "Move key from OS secret store to .env.keys",
        "Push key to OS secret store from .env.keys",
        "Pull key from OS secret store into .env.keys",
      ]
    ),
    custodyCommand("1password", "1Password"),
    custodyCommand("bitwarden", "Bitwarden"),
    {
      name: "armor",
      description: "Move private keys in/out of Dotenvx Armor",
      subcommands: [
        armorKeyCommand("up", "Armor key", "Team to armor private key for"),
        armorKeyCommand(
          "down",
          "Dearmor key",
          "Team to dearmor private key from"
        ),
        armorKeyCommand(
          "push",
          "Push armored key",
          "Team to push armored private key for"
        ),
        armorKeyCommand(
          "pull",
          "Pull armored key (into .env.keys)",
          "Team to pull armored private key from"
        ),
        {
          name: "open",
          description: "Open armored key (in browser)",
          options: fileOptions("Path to your env file"),
        },
        armorKeyCommand("move", "Move armored key (to other team)"),
        {
          name: "invite",
          description: "Invite a member to your team",
          options: [
            teamOption("Team to invite member to"),
            {
              name: "--email",
              description: "Email address to invite",
              args: { name: "email" },
            },
            tokenOption,
          ],
        },
        loginCommand("Log in to Dotenvx Armor"),
        logoutCommand("Log out of Dotenvx Armor"),
        { name: "status", description: "Print armor status" },
        {
          name: "settings",
          description: "Armor settings",
          subcommands: [
            { name: "username", description: "Print your username" },
            {
              name: "token",
              description: "Print your access token",
              options: [
                { name: "--unmask", description: "Unmask access token" },
              ],
            },
            {
              name: "device",
              description: "Print your device pubkey",
              options: [
                { name: "--unmask", description: "Unmask device pubkey" },
              ],
            },
            { name: "hostname", description: "Print hostname" },
            { name: "path", description: "Print path to settings file" },
            { name: "on", description: "Turn armor on" },
            { name: "off", description: "Turn armor off" },
          ],
        },
      ],
    },
    {
      name: "curl",
      description: "Call the authenticated Dotenvx Armor API",
      args: {
        name: "url",
        description: "Endpoint URL (run dotenvx curl --help for the list)",
        isOptional: true,
      },
      options: [
        {
          name: ["-X", "--request"],
          description: "HTTP request method",
          args: { name: "method", suggestions: ["GET", "POST"] },
        },
        {
          name: "--data",
          description: "JSON request body",
          args: { name: "json" },
        },
        tokenOption,
      ],
    },
    {
      name: "spec",
      description: "Create an Envfile",
      options: [
        stdoutOption,
        {
          name: "--overwrite",
          description:
            "Replace existing Envfile, including custom rules, comments, and missing-file blocks",
        },
        ...fileOptions("File to read variable names from"),
      ],
    },
    {
      name: "check",
      description: "Check Envfile rules against .env file(s)",
      options: [
        ...loadOptions,
        tokenOption,
        ...noSecretStoreOptions("secret reference resolution"),
      ],
    },
    {
      name: "primitives",
      description: "Standalone primitive operations",
      subcommands: [
        {
          name: "profile",
          description:
            "Resolve an Envfile profile to comma-separated filenames",
          options: [
            {
              name: "--profile",
              description: "Explicit profile name",
              args: { name: "name" },
            },
            primitivesFileOption(
              "Explicit comma-separated files, overriding profile selection"
            ),
          ],
        },
        {
          name: "redact",
          description: "Replace secret strings in text with [REDACTED]",
          args: { name: "text", isOptional: true },
          options: [
            {
              name: ["-s", "--secret"],
              description: "Literal secret to redact",
              isRequired: true,
              isRepeatable: true,
              args: { name: "value" },
            },
            stdinOption("Read text from stdin"),
          ],
        },
        {
          name: "policy",
          description: "Print the Envfile policy for selected files as JSON",
          options: [
            primitivesFileOption(
              "Comma-separated env files, first file wins (default: .env)"
            ),
          ],
        },
        {
          name: "check",
          description:
            "Check selected env files against Envfile and print redacted JSON",
          options: [
            primitivesFileOption(
              "Comma-separated env files, first file wins (default: .env)"
            ),
          ],
        },
        {
          name: "keypair",
          description: "Generate or restore a keypair and print JSON",
          args: {
            name: "privateKey",
            description: "Hex-encoded private key to restore",
            isOptional: true,
          },
          options: [stdinOption("Read the private key from stdin")],
        },
        {
          name: "derive",
          description: "Derive and print a public key from a private key",
          args: {
            name: "privateKey",
            description: "Hex-encoded private key",
            isOptional: true,
          },
          options: [stdinOption("Read the private key from stdin")],
        },
      ],
    },
    {
      name: "ext",
      description: "Extensions",
      subcommands: [
        lsCommand,
        genexampleCommand,
        {
          name: "gitignore",
          description: "Append to .gitignore",
          options: gitignoreOptions,
        },
        prebuildCommand,
        precommitCommand("Prevent committing .env files to code"),
        { name: "scan", description: "Scan for leaked secrets" },
      ],
    },
    {
      name: "gitignore",
      description: "Append to .gitignore. Deprecated: use protect",
      deprecated: true,
      options: gitignoreOptions,
    },
    {
      ...precommitCommand(
        "Prevent committing .env files to code. Deprecated: use protect"
      ),
      deprecated: true,
    },
    prebuildCommand,
    {
      name: "doctor",
      description: "Scan for dotenv loaders",
      hidden: true,
      args: directoryArg("Directory to scan"),
    },
    {
      ...loginCommand("Log in to Dotenvx Armor (alias of armor login)"),
      hidden: true,
    },
    {
      ...logoutCommand(
        "Log out of connected security features (alias of armor logout)"
      ),
      hidden: true,
    },
    {
      name: "_deliver-events",
      description: "Internal event delivery worker",
      hidden: true,
    },
  ],
  options: [
    {
      name: ["-l", "--log-level"],
      description: "Set log level (default: info)",
      isPersistent: true,
      args: {
        name: "level",
        suggestions: ["error", "warn", "info", "verbose", "debug", "silly"],
      },
    },
    {
      name: ["-q", "--quiet"],
      description: "Set log level to error",
      isPersistent: true,
    },
    {
      name: ["-v", "--verbose"],
      description: "Set log level to verbose",
      isPersistent: true,
    },
    {
      name: ["-d", "--debug"],
      description: "Set log level to debug",
      isPersistent: true,
    },
    {
      name: ["-V", "--version"],
      description: "Output the version number",
    },
    {
      name: ["-h", "--help"],
      description: "Display help for command",
      isPersistent: true,
    },
  ],
};

export default completionSpec;
