// Cursor CLI v2026.12.04-3564be9 (Homebrew cask cursor-cli and Docker Hub
// sbx/cursor-mixin tags, 2026-12-04). Source: the same binary as
// cursor-agent, installed as `agent`; the tree lives in src/cursor-agent.ts.
import cursorAgentCompletionSpec from "./cursor-agent";

const completionSpec: Fig.Spec = {
  ...cursorAgentCompletionSpec,
  name: "agent",
};

export default completionSpec;
