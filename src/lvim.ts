// LunarVim v1.4.0 (LunarVim/LunarVim GitHub release marked Latest, tag 1.4.0 of May 2024; no newer release, 2026-12-04). Source: utils/bin/lvim.template at tag 1.4.0 and on master (identical), read statically (not run): it is `exec -a "$NVIM_APPNAME" nvim -u "$LUNARVIM_BASE_DIR/init.lua" "$@"`, so lvim takes exactly the Neovim command line.
// Options are shared with src/nvim.ts, which is synced to Neovim v0.12.7.
import nvim from "./nvim";

const completionSpec: Fig.Spec = {
  ...nvim,
  name: "lvim",
  description: "IDE layer for Neovim with sane defaults",
};

export default completionSpec;
