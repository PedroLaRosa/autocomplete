// llama.cpp v1.1.0 (latest GitHub release of ggml-org/llama.cpp, 2026-12-01; binaries from its build
// b12774, the same commit as Homebrew llama.cpp 1.1.0).
// Source: `llama-mtmd-cli --help` from the official llama-b12774-bin-macos-arm64 release archive.
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, pick, sampling, shared } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-mtmd-cli",
  description: "Experimental CLI for multimodal (image, audio, video) models",
  options: optionList(
    common,
    sampling,
    {
      "--temp": {
        ...sampling["--temp"],
        description: "Temperature (default: 0.20)",
      },
    },
    pick(
      "--system-prompt",
      "--warmup",
      "--mmproj",
      "--mmproj-url",
      "--mmproj-auto",
      "--mmproj-offload",
      "--mmproj-device",
      "--image",
      "--image-min-tokens",
      "--image-max-tokens",
      "--video-fps",
      "--video-timestamp-interval",
      "--video-ffmpeg-dir",
      "--jinja",
      "--chat-template"
    ),
    {
      "--jinja": {
        ...shared["--jinja"],
        description:
          "Whether to use jinja template engine for chat (default: disabled)",
      },
    }
  ),
};

export default completionSpec;
