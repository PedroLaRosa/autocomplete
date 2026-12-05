// PyCharm v2026.3.0.2 (Homebrew cask pycharm, build 263.7307.351, 2026-12-04). Source: shared IntelliJ-platform launcher CLI in src/idea.ts, verified against JetBrains/intellij-community
// tags idea/263.7307.200 and idea/263.8311.190 (launcher sources identical in both; this release is on platform build 263.7307); the PyCharm-specific starters are closed source and were not checked.
import { generateIntelliJCompletionSpec } from "./idea";

const completionSpec = generateIntelliJCompletionSpec("pycharm", "PyCharm");
export default completionSpec;
