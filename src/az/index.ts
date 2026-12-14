// Azure CLI v2.94.1 (PyPI azure-cli latest, released 2026-12-08, GitHub tag azure-cli-2.94.1, 2026-12-13). Source: command table of azure-cli 2.94.0 loaded via azure.cli.core, core modules only; the 2.94.0...2.94.1 tag diff has no command or argument changes (dependency upgrades and win32 retirement only), so the tree is unchanged
// The 2.93.0 version files (used for 2.93.0 and later) hold the 2.94.0 tree (identical in 2.94.1), regenerated from the CLI's own parser and help data (hidden and expired commands/options skipped); extension groups such as az ml or az spring are not part of it.
// 2.53.0 is kept unchanged for older CLI versions (it still contains many extension groups).
import { createVersionedSpec } from "@tabsmith/autocomplete-helpers";
const versionFiles = ["2.53.0", "2.93.0"];
export const getVersionCommand: Fig.GetVersionCommand = async (
  executeShellCommand
) =>
  JSON.parse(
    (
      await executeShellCommand({
        command: "az",
        args: ["version", "-o", "json"],
      })
    ).stdout
  )["azure-cli"];
export default createVersionedSpec("az", versionFiles);
