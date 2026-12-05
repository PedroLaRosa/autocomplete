// until shell reserved word, bash v5.3.20 / zsh v5.9.2 (Docker Hub library/bash:5.3.20 and Homebrew bash.rb; zsh release tag zsh-5.9.2 and Homebrew zsh.rb, 2026-12-04).
// Source: `help until` from the bash 5.3.20 binary in the official bash image and zsh Doc/Zsh/grammar.yo (zshmisc(1)) at zsh-5.9.2. Syntax: until list; do list; done (zsh also accepts `until list { list }`). zsh 5.10 is still a test build (5.9.999.3-test), not a release.
const completionSpec: Fig.Spec = {
  name: "until",
  description: "Repeat a command until this is true",
  args: {
    isCommand: true,
  },
};

export default completionSpec;
