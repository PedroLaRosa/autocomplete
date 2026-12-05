// Composer v2.11.3 (latest composer/composer release on Packagist, released 2026-11-24 and matching the Homebrew formula, 2026-12-04).
// Source: the spec builds its command tree at runtime from `composer list --format=json`, so only the static parts were checked:
// Application default options and command classes read from composer/composer at tag 2.11.3 (Application.php unchanged since 2.11.2,
// bundled symfony/console 5.4.55, whose JsonDescriptor puts command aliases in `usage` and sets `hidden`), the generator run against
// a local composer 2.8.12 `composer list --format=json` (the 2.11.3 phar was not executed here; `policy` and `repository` come from
// newer releases at runtime), the packagist.org search endpoint probed live, and the Symfony Flex recipe commands from symfony/flex v2.12.0 (still latest).
const composerIcon =
  "https://getcomposer.org/img/logo-composer-transparent5.png";

interface ComposerArgument {
  name: string;
  is_required: boolean;
  is_array: boolean;
  description: string;
  default: null | string | Array<string>;
}

interface ComposerOption {
  name: string;
  shortcut: string;
  accept_value: boolean;
  is_value_required: boolean;
  is_multiple: boolean;
  description: string;
  default: null | boolean | string | Array<string>; // not supported by fig
}

interface ComposerCommandDefinition {
  arguments: Record<string, ComposerArgument>;
  options: Record<string, ComposerOption>;
}

interface ComposerCommand {
  name: string;
  usage: string[]; // synopsis, extra usages, then the bare alias names
  description: string;
  help: string;
  definition: ComposerCommandDefinition;
  hidden?: boolean;
}

interface ComposerListOutput {
  commands: ComposerCommand[];
}

const PACKAGE_REGEXP = new RegExp("^.*/.*$");

const searchGenerator: Fig.Generator = {
  script: function (context) {
    if (context[context.length - 1] === "") return undefined;
    const searchTerm = context[context.length - 1];
    return [
      "curl",
      "-s",
      "-H",
      "Accept: application/json",
      `https://packagist.org/search.json?q=${searchTerm}&per_page=20`,
    ];
  },
  postProcess: function (out) {
    try {
      return JSON.parse(out).results.map(
        (item) =>
          ({
            name: item.name,
            description: item.description,
            icon: "📦",
          }) as Fig.Suggestion
      ) as Fig.Suggestion[];
    } catch (e) {
      return [];
    }
  },
};

// generate package list from composer.json file
const packagesGenerator: Fig.Generator = {
  script: ["cat", "composer.json"],
  postProcess: function (out) {
    if (out.trim() == "") {
      return [];
    }

    try {
      const packageContent = JSON.parse(out);
      const dependencies = packageContent["require"] || {};
      const devDependencies = packageContent["require-dev"] || {};

      return filterRealDependencies(
        Object.assign(dependencies, devDependencies)
      ).map((dependencyName) => ({
        name: dependencyName,
        icon: "📦",
      }));
    } catch (e) {
      console.log(e);
    }

    return [];
  },
};

function filterRealDependencies(dependencies) {
  return Object.keys(dependencies).filter((dependency) =>
    dependency.match(PACKAGE_REGEXP)
  );
}

const completionSpec: Fig.Spec = {
  name: "composer",
  description: "Composer Command",
  generateSpec: async (tokens, executeShellCommand) => {
    const [jsonList, symfonyLock] = await Promise.all([
      executeShellCommand({
        command: "composer",
        args: ["list", "--format=json"],
      }),
      executeShellCommand({
        command: "ls",
        // eslint-disable-next-line @tabsmith/fig-linter/no-useless-arrays
        args: ["symfony.lock"],
      }),
    ]);

    const subcommands: Fig.Subcommand[] = [];

    try {
      const data: ComposerListOutput = JSON.parse(jsonList.stdout);
      const packagesGeneratorTriggersCommands = ["update", "remove"];

      for (const command of data.commands) {
        // Usage lines contain spaces; aliases (e.g. "home", "why") do not
        const aliases = (command.usage ?? []).filter(
          (usage) => !/\s/.test(usage) && usage !== command.name
        );

        subcommands.push({
          name: aliases.length > 0 ? [command.name, ...aliases] : command.name,
          description: command.description,
          icon: composerIcon,
          hidden: command.hidden || undefined,

          args: Object.keys(command.definition.arguments).map((argKey) => {
            const arg = command.definition.arguments[argKey];
            const argDefault = arg.default
              ? Array.isArray(arg.default)
                ? arg.default[0]
                : arg.default
              : undefined;

            return {
              name: arg.name,
              description: arg.description,
              isOptional: !arg.is_required,
              default: argDefault,
              isVariadic: arg.is_array,
              generators:
                command.name === "require"
                  ? searchGenerator
                  : packagesGeneratorTriggersCommands.includes(command.name)
                    ? packagesGenerator
                    : [],
            };
          }),

          options: Object.keys(command.definition.options).map((optionKey) => {
            const option = command.definition.options[optionKey];

            // Symfony joins several shortcuts with "|", e.g. "-v|-vv|-vvv"
            const names = [
              option.name,
              ...option.shortcut
                .split("|")
                .filter((shortCut) => shortCut.trim().length > 0),
            ];

            return {
              name: names,
              description: option.description,
              isRepeatable: option.is_multiple || undefined,
              args: option.accept_value
                ? { isOptional: !option.is_value_required }
                : undefined,
            };
          }),
        });
      }

      const recipesCommonOptions: Fig.Option[] = [
        { name: ["-h", "--help"], description: "Display this help message" },
        { name: ["-q", "--quiet"], description: "Do not output any message" },
        {
          name: ["-V", "--version"],
          description: "Display this application version",
        },
        {
          name: "--ansi",
          description: "Force ANSI output",
          exclusiveOn: ["--no-ansi"],
        },
        {
          name: "--no-ansi",
          description: "Disable ANSI output",
          exclusiveOn: ["--ansi"],
        },
        {
          name: ["-n", "--no-interaction"],
          description: "Do not ask any interactive question",
        },
        {
          name: "--profile",
          description: "Display timing and memory usage information",
        },
        { name: "--no-plugins", description: "Whether to disable plugins" },
        {
          name: "--no-scripts",
          description:
            "Skips the execution of all scripts defined in composer.json file",
        },
        {
          name: ["-d", "--working-dir"],
          description:
            "If specified, use the given directory as working directory",
          args: {
            name: "dir",
            template: "folders",
          },
        },
        { name: "--no-cache", description: "Prevent use of the cache" },
        {
          name: ["-v", "--verbose"],
          description: "Verbosity of messages: 1 for normal output",
        },
        {
          name: "-vv",
          description: "Verbosity of messages: 2 for more verbose output",
        },
        {
          name: "-vvv",
          description: "Verbosity of messages: 3 for debug",
        },
      ];

      const symfonyLockExists = symfonyLock.status === 0;
      if (symfonyLockExists) {
        subcommands.push({
          name: ["recipes", "symfony:recipes"],
          description: "Shows information about all available recipes",
          icon: composerIcon,
          args: {
            name: "package",
            description: "Package to inspect, if not provided all packages are",
            isOptional: true,
          },
          options: [
            {
              name: ["-o", "--outdated"],
              description: "Show only recipes that are outdated",
            },
            ...recipesCommonOptions,
          ],
        });

        subcommands.push({
          name: [
            "recipes:install",
            "symfony:recipes:install",
            "symfony:sync-recipes",
            "sync-recipes",
            "fix-recipes",
          ],
          description:
            "Installs or reinstalls recipes for already installed packages",
          icon: composerIcon,
          args: {
            name: "packages",
            description: "Recipes that should be installed",
            isVariadic: true,
          },
          options: [
            {
              name: "--force",
              description:
                "Overwrite existing files when a new version of a recipe is available",
              isDangerous: true,
            },
            {
              name: "--reset",
              description:
                "Reset all recipes back to their initial state (should be combined with --force)",
            },
            {
              name: "--yes",
              description:
                "Answer prompt questions with 'yes' for all questions",
            },
            ...recipesCommonOptions,
          ],
        });

        subcommands.push({
          name: ["recipes:update", "symfony:recipes:update"],
          description:
            "Updates an already-installed recipe to the latest version",
          icon: composerIcon,
          args: {
            name: "package",
            description: "Recipe that should be updated",
            isOptional: true,
          },
          options: [
            {
              name: "--no-changelog",
              description:
                "Do not generate the changelog after updating the recipe",
            },
            ...recipesCommonOptions,
          ],
        });

        subcommands.push({
          name: ["dump-env", "symfony:dump-env"],
          description: "Compiles .env files to .env.local.php",
          icon: composerIcon,
          args: {
            name: "env",
            description:
              'The application environment to dump .env files for - e.g. "prod"',
            isOptional: true,
          },
          options: [
            {
              name: "--empty",
              description: "Ignore the content of .env files",
            },
            ...recipesCommonOptions,
          ],
        });
      }
    } catch (err) {
      console.error(err);
    }

    return {
      name: "composer",
      subcommands,
    };
  },
};

export default completionSpec;
