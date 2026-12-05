// pdfunite (poppler) v26.12.0 (poppler.freedesktop.org latest stable and Homebrew
// formula, 2026-12-04). Source: utils/pdfunite.cc argDesc and utils/pdfunite.1 at
// the poppler-26.12.0 tag (both unchanged since poppler-26.11.0), NEWS for 26.12.0
import { filepaths } from "@tabsmith/autocomplete-generators";

const completionSpec: Fig.Spec = {
  name: "pdfunite",
  description: "Combine multiple pdfs",
  options: [
    { name: "-v", description: "Print copyright and version info" },
    {
      name: ["-h", "-help", "--help", "-?"],
      description: "Print usage information",
    },
  ],
  args: {
    generators: filepaths({ extensions: ["pdf"] }),
    isVariadic: true,
  },
};

export default completionSpec;
