// c++ v23.1.7 (no release of its own: generic name of the system C++ compiler; follows clang++ at the latest stable llvmorg-23.1.7 of
// llvm/llvm-project, per its GitHub releases page and the Homebrew llvm formula, 2026-12-04). Source: alias of src/clang++.ts (Options.td /
// LangStandards.def at that tag, read statically and byte-identical to 23.1.6; the binary was not run). c++ is the Apple clang driver on macOS
// and an alternatives symlink to g++ on Debian/Ubuntu (GCC options are in src/g++.ts, v16.2.0), so no option table is kept here. Left on the
// clang++ option set, as before.
import clangpp from "./clang++";
const completionSpec: Fig.Spec = {
  ...clangpp,
  name: "c++",
  description: "C++ compiler",
};
export default completionSpec;
