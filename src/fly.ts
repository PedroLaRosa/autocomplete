// fly v0.5.27 (alias of flyctl; GitHub release superfly/flyctl v0.5.27, marked Latest, the Homebrew formula is still at 0.5.26; 2026-12-04). Source: re-exports the flyctl completion spec in ./flyctl.ts (itself regenerated for v0.5.27 from a dump of the cobra command tree) under the name "fly".
// Nothing in this file besides the header changed.

// Completion spec for fly, alias to the flyctl CLI.
// See completion spec in the ./flyctl.ts file

// Note: Most installations of flyctl also alias flyctl to fly as a command
// name and this will become the default name in the future. During the
// transition, note that where you see flyctl as a command it can be replaced
// with fly.

import completionSpec from "./flyctl";

export default {
  ...completionSpec,
  name: "fly",
};
