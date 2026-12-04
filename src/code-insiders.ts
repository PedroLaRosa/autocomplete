// Visual Studio Code Insiders v1.150.0-insider (Homebrew cask visual-studio-code@insiders, build commit 0c61294 package.json, 2026-12-04).
// Source: reuses the stable `code` spec (v1.149.0); src/vs/platform/environment/node/argv.ts, cli/src/commands/args.rs and
// src/vs/code/node/cli.ts at commit 0c61294 were diffed against tag 1.149.0 and are identical, so there are no insiders-only options. Read statically, not run.
import code from "./code";

const completionSpec: Fig.Spec = {
  ...code,
  name: "code-insiders",
};

export default completionSpec;
