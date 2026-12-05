// while shell reserved word, bash v5.3.20 / zsh v5.9.2 (Docker Hub library/bash:5.3 config _BASH_VERSION=5.3.20 and Homebrew bash.rb; zsh release tag zsh-5.9.2 and Homebrew zsh.rb, 2026-12-04).
// Source: `help while` text read with strings from the bash 5.3.20 binary in the official bash image (not executed; identical to bash 5.2.21) and zsh Doc/Zsh/grammar.yo (zshmisc(1)) at zsh-5.9.2. Syntax: while list; do list; done (zsh also accepts `while list { list }`).
const completionSpec: Fig.Spec = {
  name: "while",
  description: "Repeat a command while this is true",
  args: {
    isCommand: true,
  },
};

export default completionSpec;
