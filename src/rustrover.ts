// RustRover v2026.3.1.1 (Homebrew cask rustrover, build 263.7307.349, 2026-12-04). Source: shared IntelliJ-platform launcher CLI in src/idea.ts, verified against JetBrains/intellij-community
// tags idea/263.7307.200 and idea/263.8311.190 (launcher sources identical in both; this release is on platform build 263.7307); the RustRover-specific starters are closed source and were not checked.
import { generateIntelliJCompletionSpec } from "./idea";

const completionSpec = generateIntelliJCompletionSpec("rustrover", "RustRover");
export default completionSpec;
