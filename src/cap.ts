// Capacitor CLI v9.1.0 (npm @capacitor/cli dist-tag latest, 2026-12-04). Source: re-exports src/capacitor.ts, which was
// synced from the statically read @capacitor/cli@9.1.0 package (commander definitions) and the capacitor-docs CLI pages;
// the CLI was not executed. `cap` is the second bin alias of @capacitor/cli (package.json bin: capacitor, cap).
import capacitor from "./capacitor";

const completionSpec: Fig.Spec = {
  ...capacitor,
  name: "cap",
};

export default completionSpec;
