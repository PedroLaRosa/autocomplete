// shortcuts v27.2.1 (bundled with macOS, no --version of its own; macOS 27.2.1 26B131 is the latest stable per Apple Developer releases, 2026-12-04).
// Source: shortcuts(1) from the keith/xcode-man-pages export of Xcode 27.2 (commit 03c4382; byte-identical in Xcode 27.3 beta 2, commit 6ddd0b2;
// page dated 2021-09-08), checked against the existing spec from `shortcuts help <subcommand>` on macOS 15.5 (short aliases, sign mode default); NOT a live run on macOS 27.
// No CLI changes found: blacktop/ipsw-diffs shows /usr/bin/shortcuts with unchanged section sizes from 26.6.2 to 26.7.1 and absent from the 27.0 beta 2 to 27.2 beta 1
// change lists, and Apple's macOS 26, 27 and 27.2 release notes don't mention it. No binary diff covers macOS 15.5 to 27.0 beta 1.
import { filepaths } from "@tabsmith/autocomplete-generators";

const shortcut: Fig.Arg = {
  generators: {
    script: ["shortcuts", "list"],
    postProcess: (list) =>
      list.split("\n").map((shortcut) => ({
        name: shortcut,
        icon: "fig:///System/Applications/Shortcuts.app",
      })),
  },
};

const subcommands: Fig.Subcommand[] = [
  {
    name: "run",
    description: "Run a shortcut",
    icon: "▶️",
    args: {
      name: "shortcut-name-or-identifier",
      description: "The shortcut name or identifier to run",
      generators: shortcut.generators,
    },
    options: [
      {
        name: ["-i", "--input-path"],
        isRepeatable: true,
        args: {
          name: "input-path",
          template: "filepaths",
          suggestions: [{ name: "-", description: "Read input from stdin" }],
        },
        description: "The input to provide to the shortcut",
      },
      {
        name: ["-o", "--output-path"],
        args: {
          name: "output-path",
          template: "filepaths",
          suggestions: [{ name: "-", description: "Write output to stdout" }],
        },
        description: "Where to write the shortcut output, if applicable",
      },
      {
        name: "--output-type",
        args: {
          name: "output-type",
          suggestions: [
            {
              name: "public.json",
              description: "JavaScript Object Notation (JSON)",
            },
            {
              name: "public.plain-text",
              description: "Plain text",
            },
            {
              name: "public.html",
              description: "HTML",
            },
            {
              name: "public.xml",
              description: "XML",
            },
            {
              name: "com.adobe.pdf",
              description: "Adobe PDF",
            },
            {
              name: "public.vcard",
              description: "VCard",
            },
          ],
        },
        description:
          "What type to output data in, in Uniform Type Identifier format",
      },
    ],
  },
  {
    name: "list",
    description: "List your shortcuts",
    icon: "📂",
    options: [
      {
        name: ["--folder-name", "-f"],
        description:
          'The folder name or identifier to list shortcuts in, or "none" for shortcuts not in a folder',
        args: {
          name: "folder-name",
          suggestions: [
            { name: "none", description: "Shortcuts not in a folder" },
          ],
          generators: {
            script: ["shortcuts", "list", "--folders"],
            postProcess: (list) =>
              list.split("\n").map((folder) => ({
                name: folder,
                icon: "📂",
              })),
          },
        },
      },
      {
        name: "--folders",
        description: "List folders instead of shortcuts",
        icon: "📂",
      },
      {
        name: "--show-identifiers",
        description: "Show identifiers with each result",
      },
    ],
  },
  {
    name: "view",
    description: "View a shortcut in Shortcuts",
    icon: "🔍",
    args: {
      name: "shortcut-name",
      description: "The shortcut name to view in the Shortcuts app",
      generators: shortcut.generators,
    },
  },
  {
    name: "sign",
    description: "Sign a shortcut file",
    icon: "🔏",
    options: [
      {
        name: ["--input", "-i"],
        description: "The shortcut file to sign",
        isRequired: true,
        args: {
          name: "input",
          generators: filepaths({
            extensions: ["shortcut"],
          }),
        },
      },
      {
        name: ["--output", "-o"],
        description: "Output path for the signed shortcut file",
        isRequired: true,
        args: {
          name: "output",
          template: "filepaths",
        },
      },
      {
        name: ["--mode", "-m"],
        description: "The signing mode (default: people-who-know-me)",
        args: {
          name: "mode",
          suggestions: [
            {
              name: "people-who-know-me",
              description:
                "Sign locally; only your devices or people with your contact info can import it",
            },
            {
              name: "anyone",
              description: "Notarize via iCloud so anyone can import it",
            },
          ],
        },
      },
    ],
  },
];

const completionSpec: Fig.Spec = {
  name: "shortcuts",
  description: "Command-line utility for running shortcuts",
  subcommands: [
    ...subcommands,
    {
      name: "help",
      description: "Show help information",
      subcommands: subcommands.map(({ name, description, icon }) => ({
        name,
        description,
        icon,
      })),
    },
  ],
};
export default completionSpec;
