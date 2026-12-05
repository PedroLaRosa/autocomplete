// time shell reserved word, zsh v5.9.2 / bash v5.3.20 (zsh: release tag zsh-5.9.2, Homebrew zsh.rb stable; bash: 5.3 patch 20 from Homebrew bash.rb and Docker Hub library/bash:5.3.20, 2026-12-04).
// Source: zsh Doc/Zsh/grammar.yo (zshmisc(1)) at zsh-5.9.2; the bash `help time` text read from the bash 5.3.20 binary in library/bash:5.3.20 (unchanged since 5.2.21), plus a local bash 5.2.21 `time -p --` run. Not the external /usr/bin/time program.
const completionSpec: Fig.Spec = {
  name: "time",
  description:
    "Time how long a command takes, reporting real, user and system time",
  options: [
    {
      name: "-p",
      description:
        "Print the timing summary in the portable POSIX format (bash; zsh has no options)",
    },
  ],
  args: {
    name: "pipeline",
    description:
      "Pipeline to time (if omitted, the shell process and its children are reported)",
    isCommand: true,
    isOptional: true,
  },
};

export default completionSpec;
