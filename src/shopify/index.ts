// Shopify CLI v5.2.1 (npm @shopify/cli "latest" dist-tag, 2026-12-04). Source: oclif.manifest.json shipped in @shopify/cli@5.2.1
// (command tree, flags, enums, args), diffed against 5.0.2 and the changed parts of 5.0.0.ts regenerated from it, then cross-checked
// against `shopify help <command>` for all 113 visible commands. The oclif plugins:* commands and hidden/internal commands
// (kitchen-sink, docs:generate, ...) are left out. 2.0.0.ts and 3.0.0.ts are unchanged; 3.x/4.x CLIs still use 3.0.0.ts.
import { createVersionedSpec } from "@tabsmith/autocomplete-helpers";
const versionFiles = ["2.0.0", "3.0.0", "5.0.0"];
export const getVersionCommand: Fig.GetVersionCommand = async (
  executeShellCommand
) => {
  const versionRegex = /\d+\.\d+\.\d+/;
  const { stdout } = await executeShellCommand({
    command: "shopify",
    // eslint-disable-next-line @tabsmith/fig-linter/no-useless-arrays
    args: ["version"],
  });
  return stdout.match(versionRegex)?.[0] ?? "";
};
export default createVersionedSpec("shopify", versionFiles);
