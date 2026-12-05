// create-expo-app v5.0.0 (npm "latest", 2026-12-04). Source: `npx -y create-expo-app@5.0.0 --help`, plus the npm
// tarballs of create-expo-app 5.0.0 (index.js only re-exports create-expo) and create-expo 5.1.10 (build/index.js
// arg schema, build/536.index.js template table), read statically.
// ponytail: --example takes any folder of github.com/expo/examples; no generator, listing it needs a GitHub API call.
const completionSpec: Fig.Spec = {
  name: "create-expo-app",
  description:
    "Create a new Expo project (compatibility wrapper for create-expo)",
  icon: "https://raw.githubusercontent.com/expo/expo-cli/master/assets/fig/expo.png",
  args: {
    name: "path",
    description: "Directory to create the project in",
    isOptional: true,
  },
  options: [
    {
      name: ["-y", "--yes"],
      description: "Use the default options for creating a project",
    },
    {
      name: "--no-install",
      description: "Skip installing npm packages, CocoaPods, or Swift packages",
    },
    {
      name: "--no-agents-md",
      description: "Skip generating AGENTS.md and .claude/settings.json",
    },
    {
      name: "--swiftpm",
      description:
        "Use Swift Package Manager instead of CocoaPods for iOS (preview)",
    },
    {
      name: ["-t", "--template"],
      description:
        "NPM template to use (omit the value to choose interactively); a numeric tag like blank@54 selects that SDK",
      exclusiveOn: ["-e", "--example"],
      args: {
        name: "pkg",
        isOptional: true,
        suggestions: [
          {
            name: "default",
            description: "Includes tools recommended for most app developers",
          },
          {
            name: "blank",
            description: "A minimal app as clean as an empty canvas",
          },
          {
            name: "blank-typescript",
            description: "Blank app with TypeScript enabled",
          },
          {
            name: "tabs",
            description: "File-based routing with TypeScript enabled",
          },
          {
            name: "bare-minimum",
            description:
              "Blank app with the native code exposed (expo prebuild)",
          },
        ],
      },
    },
    {
      name: ["-e", "--example"],
      description:
        "Example name from https://github.com/expo/examples (omit the value to choose interactively)",
      exclusiveOn: ["-t", "--template"],
      args: {
        name: "name",
        isOptional: true,
      },
    },
    {
      name: ["-v", "--version"],
      description: "Version number",
    },
    {
      name: ["-h", "--help"],
      description: "Usage info",
    },
  ],
};

export default completionSpec;
