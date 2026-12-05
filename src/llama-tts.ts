// llama.cpp v1.1.1 (latest GitHub release of ggml-org/llama.cpp, tag v1.1.1 = build b12977, 2026-12-04;
// Homebrew llama.cpp is still 1.1.0).
// Source: `llama-tts --help` from the official v1.1.0 release archive (llama-b12774-bin-macos-arm64),
// re-checked against the v1.1.0..v1.1.1 diff of common/, app/ and tools/ (no CLI changes).
// Options shared with the other llama-* binaries come from ./llama-cli.
import { common, optionList, outputFile, pick, sampling } from "./llama-cli";

const completionSpec: Fig.Spec = {
  name: "llama-tts",
  description: "Text-to-speech with a llama.cpp model",
  options: optionList(
    common,
    sampling,
    {
      "--repeat-last-n": {
        ...sampling["--repeat-last-n"],
        description:
          "Last n tokens to consider for penalize (default: -1, 0 = disabled)",
      },
      "--repeat-penalty": {
        ...sampling["--repeat-penalty"],
        description:
          "Penalize repeat sequence of tokens (default: 1.05, 1.0 = disabled)",
      },
    },
    pick(
      "--mmproj",
      "--mmproj-url",
      "--mmproj-offload",
      "--mmproj-device",
      "--image-min-tokens",
      "--image-max-tokens",
      "--video-fps",
      "--video-timestamp-interval",
      "--video-ffmpeg-dir",
      "--tts-lang",
      "--tts-voice"
    ),
    {
      "--output": outputFile("output.wav"),
      "--tts-speaker-file": {
        name: "--tts-speaker-file",
        description: "Speaker file path for audio generation",
        args: { name: "FNAME", template: "filepaths" },
      },
      "--tts-speaker-text": {
        name: "--tts-speaker-text",
        description:
          "Transcript of --tts-speaker-file, for models that need it to clone the voice",
        args: { name: "TEXT" },
      },
    }
  ),
};

export default completionSpec;
