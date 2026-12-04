// HTTPie httpie v3.2.4 (latest release on PyPI/GitHub, 2026-12-04). Source: static read of httpie/manager/cli.py,
// httpie/manager/core.py and httpie/manager/tasks/plugins.py at tag 3.2.4 (binary not run). `httpie` is the
// management command; requests go through `http`/`https` (src/http.ts).
// `plugins` is reachable both as `httpie plugins` and `httpie cli plugins` (core.py dispatches both).

const pluginGenerator: Fig.Generator = {
  // Each plugin prints as "name (version)", followed by indented "  entry_point (group)" lines
  script: ["httpie", "cli", "plugins", "list"],
  postProcess: (out) =>
    out
      .split("\n")
      .filter((line) => line && !line.startsWith(" "))
      .map((line) => {
        const [name, version] = line.split(" (");
        return {
          name,
          description: version ? `Version ${version.slice(0, -1)}` : "Plugin",
        };
      }),
};

const installedPlugins: Fig.Arg = {
  name: "target",
  isVariadic: true,
  generators: pluginGenerator,
};

const plugins: Fig.Subcommand = {
  name: "plugins",
  description: "Manage HTTPie plugins",
  subcommands: [
    {
      name: "install",
      description: "Install the given targets from PyPI or from a local path",
      args: { name: "target", isVariadic: true, template: "filepaths" },
    },
    {
      name: "upgrade",
      description: "Upgrade the given plugins",
      args: installedPlugins,
    },
    {
      name: "uninstall",
      description: "Uninstall the given HTTPie plugins",
      args: installedPlugins,
    },
    { name: "list", description: "List all installed HTTPie plugins" },
  ],
};

const bindCookies: Fig.Option = {
  name: "--bind-cookies",
  description: "Bind domainless cookies to the host that session belongs",
};

const completionSpec: Fig.Spec = {
  name: "httpie",
  description:
    "Managing interface for HTTPie itself (use http/https to send requests)",
  subcommands: [
    {
      name: "cli",
      description: "Manage HTTPie for Terminal",
      subcommands: [
        {
          name: "export-args",
          description: "Export available options for the CLI",
          options: [
            {
              name: ["-f", "--format"],
              description: "Format to export in",
              args: { name: "format", suggestions: ["json"], default: "json" },
            },
          ],
        },
        { name: "check-updates", description: "Check for updates" },
        {
          name: "sessions",
          description: "Manage HTTPie sessions",
          subcommands: [
            {
              name: "upgrade",
              description:
                "Upgrade the given HTTPie session with the latest layout",
              args: [
                {
                  name: "hostname",
                  description: "The host this session belongs",
                },
                {
                  name: "session",
                  description:
                    "The name or the path for the session that will be upgraded",
                  template: "filepaths",
                },
              ],
              options: [bindCookies],
            },
            {
              name: "upgrade-all",
              description: "Upgrade all named sessions with the latest layout",
              options: [bindCookies],
            },
          ],
        },
        plugins,
      ],
    },
    plugins,
  ],
  options: [
    {
      name: ["-h", "--help"],
      description: "Show help message and exit",
      isPersistent: true,
    },
    {
      name: "--debug",
      description:
        "Print the exception traceback and other information useful for debugging HTTPie",
    },
    {
      name: "--traceback",
      description: "Print the exception traceback should one occur",
    },
    { name: "--version", description: "Show version and exit" },
  ],
};

export default completionSpec;
