// @antfu/ni (nup) v30.6.0 (GitHub tag, 2026-09-16; npm latest, checked 2026-12-04). Source: shallow clone of
// antfu-collective/ni at v30.6.0 read statically (not run): src/parse.ts (parseNup), src/runner.ts, README,
// plus package.json `bin` of older tags. `nup` was called `nu` before ni v25.0.0 (renamed to avoid clashing
// with nushell); this spec was src/nu.ts.
const completionSpec: Fig.Spec = {
  name: "nup",
  description: "Use the right package manager - upgrade",
  options: [
    {
      name: "-i",
      description:
        "Interactively choose the packages to upgrade (not available for npm)",
    },
    {
      name: "-g",
      description:
        "Operates in 'global' mode, using the global package manager (`globalAgent`)",
    },
    {
      name: "-C",
      description: "Change directory before running the command",
      args: {
        name: "directory",
        template: "folders",
      },
    },
    {
      name: ["-v", "--version"],
      description: "Show ni, node and detected agent versions",
    },
    {
      name: "--agent",
      description: "Print the detected agent name (for scripting)",
    },
    {
      name: ["-h", "--help"],
      description: "Output usage information",
    },
  ],
  args: {
    name: "package",
    description: "Packages to upgrade, passed to the package manager",
    isVariadic: true,
    isOptional: true,
  },
  additionalSuggestions: [
    {
      name: "?",
      description: "Dry run: print the resolved command instead of running it",
      type: "shortcut",
    },
  ],
};
export default completionSpec;
