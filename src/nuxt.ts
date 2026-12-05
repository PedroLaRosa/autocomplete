// Nuxt v4.7.1 (npm "latest" since 2026-11-30, 2026-12-04). The nuxt package's
// `nuxt` binary is the same CLI as nuxi (@nuxt/cli 4.1.1, published 2026-11-29),
// so this spec reuses ./nuxi. Source: command and argument definitions in the
// published @nuxt/cli 4.1.1 npm package, read statically; the binary was not run.
// Unlike the standalone nuxi package, @nuxt/cli's `init` only points at
// create-nuxt, so it stays hidden here.
// The old Nuxt 2 commands (webpack, nuxt start as a production server, ...) were
// removed: Nuxt 2 is end-of-life and no longer what `nuxt` installs.
import nuxiSpec from "./nuxi";

const nuxi = nuxiSpec as Fig.Subcommand;

const movedInitSubcommand: Fig.Subcommand = {
  name: "init",
  description: "Moved to create-nuxt, run npm create nuxt@latest instead",
  deprecated: true,
  hidden: true,
};

const completionSpec: Fig.Spec = {
  ...nuxi,
  name: "nuxt",
  subcommands: nuxi.subcommands?.map((subcommand) =>
    subcommand.name === "init" ? movedInitSubcommand : subcommand
  ),
};

export default completionSpec;
