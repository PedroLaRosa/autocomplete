// Azure CLI v2.94.0 (PyPI azure-cli latest, released 2026-11-30, GitHub tag azure-cli-2.94.0, 2026-12-04). Source: command table of azure-cli 2.94.0 loaded via azure.cli.core, core modules only
// The 2.93.0 version files (used for 2.93.0 and later) hold the 2.94.0 tree, regenerated from the CLI's own parser and help data (hidden and expired commands/options skipped); extension groups such as az ml or az spring are not part of it.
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
