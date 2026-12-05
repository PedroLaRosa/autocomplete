// Clang++ v23.1.7 (latest stable release llvmorg-23.1.7 of llvm/llvm-project, per its GitHub releases page and the Homebrew llvm formula,
// 2026-12-04). Source: shares the option list of src/clang.ts (clang/include/clang/Options/Options.td at that tag); only -std differs, built
// from the C++/OpenCL C++/HLSL entries of clang/include/clang/Basic/LangStandards.def (-std=cuda and -std=hip are no longer language
// standards). Both files are byte-identical to llvmorg-23.1.6, so the option set is unchanged. The 23.1.7 binary was not run.
import {
  clangBase,
  stdCPPSuggestions,
  stdOpenCLCPPSuggestions,
  stdHLSLSuggestions,
} from "./clang";

const completionSpec: Fig.Spec = {
  ...clangBase,
  name: "clang++",
  description: "Clang LLVM compiler for C++",
  options: [
    ...(clangBase as Fig.Subcommand).options,
    {
      name: ["-std", "--std"],
      description: "Language standard to compile for",
      args: {
        name: "value",
        suggestions: [
          ...stdCPPSuggestions,
          ...stdOpenCLCPPSuggestions,
          ...stdHLSLSuggestions,
        ],
      },
      requiresSeparator: true,
    },
  ],
};
export default completionSpec;
