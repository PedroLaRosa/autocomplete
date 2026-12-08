// Rex, Superlogical's terminal multiplexer (stable channel, docs fetched
// 2026-12-08; the reference names no version and its examples cite Rex.app
// 1.6.0). Source: the CLI Commands reference, which lists every public command
// and flag (superlogical.com/rex/docs/reference/cli), The CLI page for targets
// and globals, and the Server API reference for the JSON the generators read.
// Not walked against a binary: pkgs.superlogical.com was unreachable from here.
// `rex pair` is only mentioned in passing and has no reference entry, so it is
// left out.
import { filepaths } from "@tabsmith/autocomplete-generators";

// Original glyph: one window split into three blocks, in Rex's palette
const icon =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkZCNTQ3Ii8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iI0ZGNkE2QSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzhCNUNGNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCIgcng9IjciIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iMTMiIGhlaWdodD0iMjIiIHJ4PSIyLjUiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSIyMCIgeT0iNSIgd2lkdGg9IjciIGhlaWdodD0iMTAiIHJ4PSIyLjUiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjc4Ii8+PHJlY3QgeD0iMjAiIHk9IjE3IiB3aWR0aD0iNyIgaGVpZ2h0PSIxMCIgcng9IjIuNSIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuNzgiLz48cGF0aCBkPSJNOC41IDEyLjVsMy41IDMuNS0zLjUgMy41IiBmaWxsPSJub25lIiBzdHJva2U9IiNGRjZBNkEiIHN0cm9rZS13aWR0aD0iMi42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMTMgMjBoMi41IiBzdHJva2U9IiNGRjZBNkEiIHN0cm9rZS13aWR0aD0iMi42IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4K";

type Kind = "session" | "window" | "block" | "client";

const kindTitle: Record<Kind, string> = {
  session: "Session",
  window: "Window",
  block: "Block",
  client: "Client",
};

const SERVER = ["-S", "--server"];
const SESSION = ["-s", "--session"];
const WINDOW = ["-w", "--window"];
const CLIENT = ["-C", "--client"];

// The value of the last complete `NAME VALUE` or `NAME=VALUE` pair. The final
// token is still being typed, so it never counts as a value.
const flagValue = (tokens: string[], names: string[]) => {
  let value: string | undefined;
  const done = tokens.slice(0, -1);
  done.forEach((token, i) => {
    names.forEach((name) => {
      if (token === name && i + 1 < done.length) value = done[i + 1];
      if (token.startsWith(`${name}=`)) value = token.slice(name.length + 1);
    });
  });
  return value;
};

// Runs `rex <command>` against the server, session and window already typed.
// --autostart=false keeps completion from starting a server.
const rexScript =
  (command: string[], scopes: string[][] = []) =>
  (tokens: string[]) => [
    "rex",
    ...command,
    "--autostart=false",
    "--timeout=2s",
    ...[SERVER, ...scopes].flatMap((names) => {
      const value = flagValue(tokens, names);
      return value === undefined ? [] : [`${names[1]}=${value}`];
    }),
  ];

// The first array in a JSON reply, such as `sessions` in `rex ls --json`
const listItems = (out: string): Record<string, unknown>[] => {
  const json = JSON.parse(out);
  const list = Array.isArray(json)
    ? json
    : Object.values(json ?? {}).find(Array.isArray);
  return Array.isArray(list) ? list : [];
};

const quote = (text: string) =>
  /^[\w.@%+:,/=-]+$/.test(text) ? text : `'${text.replace(/'/g, `'\\''`)}'`;

// A short ID is the last six hex digits of an ID, as listing commands print it
const shortId = (id: string) =>
  id
    .slice(id.indexOf(":") + 1)
    .replace(/-/g, "")
    .slice(-6);

const targets =
  (kind: Kind) =>
  (out: string): Fig.Suggestion[] => {
    try {
      const found = listItems(out).flatMap((item) => {
        const id = item[`${kind}_id`] ?? item.id;
        if (typeof id !== "string") return [];
        const label = typeof item.label === "string" ? item.label : "";
        return [{ id: shortId(id), label }];
      });
      const uses: Record<string, number> = {};
      found.forEach(({ label }) => {
        const key = label.toLowerCase();
        uses[key] = (uses[key] ?? 0) + 1;
      });
      // A label two things share is ambiguous (exit 3): offer their short IDs
      return found.map(({ id, label }) => {
        const unique = label !== "" && uses[label.toLowerCase()] === 1;
        return {
          name: unique ? label : id,
          insertValue: unique ? quote(label) : id,
          description: unique
            ? `${kindTitle[kind]} …${id}`
            : [kindTitle[kind], label].filter(Boolean).join(" "),
        };
      });
    } catch (error) {
      return [];
    }
  };

const sessionsGenerator: Fig.Generator = {
  script: rexScript(["ls", "--json"]),
  postProcess: targets("session"),
};

const windowsGenerator: Fig.Generator = {
  script: rexScript(["window", "ls", "--json"], [SESSION]),
  postProcess: targets("window"),
};

const blocksGenerator: Fig.Generator = {
  script: rexScript(["block", "ls", "--json"], [SESSION, WINDOW]),
  postProcess: targets("block"),
};

// `rex client ls --json` includes command line clients, this one among them,
// so ask the API for apps only
const clientsGenerator: Fig.Generator = {
  script: rexScript(["api", "call", "client.list", '{"kinds":["app"]}']),
  postProcess: targets("client"),
};

const hostsGenerator: Fig.Generator = {
  script: ["rex", "hosts", "--json", "--autostart=false", "--timeout=2s"],
  postProcess: (out) => {
    try {
      return listItems(out).flatMap((host) => {
        if (typeof host.label !== "string") return [];
        const endpoints = Array.isArray(host.endpoints)
          ? host.endpoints.filter((e) => typeof e === "string").join(", ")
          : "";
        return [
          {
            name: host.label,
            insertValue: quote(host.label),
            description: endpoints ? `Host at ${endpoints}` : "Host",
          },
        ];
      });
    } catch (error) {
      return [];
    }
  },
};

const actionsGenerator: Fig.Generator = {
  script: rexScript(["actions", "--json"], [CLIENT]),
  postProcess: (out) => {
    try {
      return listItems(out).flatMap((action) => {
        const name = action.name ?? action.action;
        if (typeof name !== "string") return [];
        const description = [action.title, action.description].find(
          (text) => typeof text === "string" && text !== ""
        ) as string | undefined;
        return [{ name, description, icon: "fig://icon?type=commandkey" }];
      });
    } catch (error) {
      return [];
    }
  },
};

const methodsGenerator: Fig.Generator = {
  script: rexScript(["api", "list", "--quiet"]),
  splitOn: "\n",
};

const forwardsGenerator: Fig.Generator = {
  script: rexScript(["forward", "ls", "--quiet"], [SESSION]),
  splitOn: "\n",
};

const terminfoHostsGenerator: Fig.Generator = {
  script: ["rex", "terminfo", "host", "ls"],
  splitOn: "\n",
};

const directions: Fig.Suggestion[] = [
  ["right", "To the right of the anchor"],
  ["left", "To the left of the anchor"],
  ["above", "Above the anchor"],
  ["below", "Below the anchor"],
].map(([name, description]) => ({ name, description }));

const durations = ["30s", "1m", "5m", "10m", "1h"];

// Options

const json = (description: string): Fig.Option => ({
  name: "--json",
  description,
});

// A bool that defaults to true: `--flag=false` turns it off
const toggle = (name: string, description: string): Fig.Option => ({
  name,
  description,
  requiresSeparator: true,
  args: { name: "bool", isOptional: true, suggestions: ["true", "false"] },
});

const sessionOption = (description = "Use session SESSION"): Fig.Option => ({
  name: SESSION,
  description,
  args: { name: "session", generators: sessionsGenerator },
});

const windowOption: Fig.Option = {
  name: WINDOW,
  description: "Use window WINDOW",
  args: { name: "window", generators: windowsGenerator },
};

const blockOption = (description: string): Fig.Option => ({
  name: ["-b", "--block"],
  description,
  args: { name: "block", generators: blocksGenerator },
});

// -s and -w, which most commands that act on a block or window take
const placement: Fig.Option[] = [sessionOption(), windowOption];

const listing = (what: string, inEverySession = false): Fig.Option[] => [
  json(`Output ${what} as JSON`),
  { name: ["-q", "--quiet"], description: "Print IDs only, one per line" },
  toggle(
    "--short",
    "Show short IDs (--short=false shows full IDs, default true)"
  ),
  ...(inEverySession
    ? [{ name: ["-A", "--all"], description: `List ${what} in every session` }]
    : []),
];

const terminalOptions: Fig.Option[] = [
  {
    name: ["-c", "--cwd"],
    description: "Start the terminal in directory DIR",
    args: { name: "dir", template: "folders" },
  },
  {
    name: "--keep-open",
    description: "Keep the terminal open after its command exits",
  },
  {
    name: "--shell",
    description:
      "Run COMMAND through SHELL's login environment (none starts it directly)",
    args: {
      name: "shell",
      suggestions: [
        { name: "none", description: "Start COMMAND directly" },
        "bash",
        "zsh",
        "fish",
        "sh",
      ],
    },
  },
  {
    name: "--interactive",
    description:
      "Also read the shell's interactive startup files, such as ~/.zshrc",
  },
  {
    name: "--env",
    description:
      "Set NAME=VALUE, or copy NAME from this shell (saved with the terminal, not for secrets)",
    isRepeatable: true,
    args: { name: "name" },
  },
];

const commandAfterDashes = (description: string): Fig.Option => ({
  name: "--",
  description,
  args: { name: "command", isCommand: true },
});

const ratio = (description: string): Fig.Option => ({
  name: "--ratio",
  description,
  args: { name: "pct", suggestions: ["25", "30", "50", "70"] },
});

// rex run and rex split
const newBlockOptions = (splitDescription: string): Fig.Option[] => [
  {
    name: "--split",
    description: splitDescription,
    args: { name: "direction", suggestions: directions },
  },
  ratio("Give the new block PCT percent of the split (default 50)"),
  blockOption("Use BLOCK as the split anchor (defaults to focused)"),
  ...placement,
  ...terminalOptions,
  {
    name: "--label",
    description: "Set the new block label to TEXT",
    args: { name: "text" },
  },
  toggle("--focus", "Focus the new block (default true)"),
  json("Output the creation result as JSON"),
  {
    name: "--wait",
    description: "Wait and return the terminal child's exit status",
  },
];

const forFor = (description: string): Fig.Option => ({
  name: "--for",
  description,
  args: { name: "duration", suggestions: durations },
});

const bindOptions = (where: string): Fig.Option[] => [
  {
    name: ["-b", "--bind"],
    description: `Listen ${where} on ADDRESS (* means every interface, default 127.0.0.1)`,
    args: { name: "address", suggestions: ["127.0.0.1", "*"] },
  },
  {
    name: ["-p", "--port"],
    description: "Listen on PORT (0 picks a free port)",
    args: { name: "port" },
  },
  sessionOption("Keep the forward's block in session SESSION"),
];

const logFormat: Fig.Option = {
  name: "--log-format",
  description: "Write server logs as FORMAT (default text)",
  args: { name: "format", suggestions: ["text", "json"] },
};

const endpoint: Fig.Arg = {
  name: "endpoint",
  suggestions: [
    "unix://",
    "http://127.0.0.1:7297",
    "tailnet://:7297",
    "tailnet-serve://",
  ],
};

const extraListen = (kinds: string): Fig.Option => ({
  name: "--extra-listen",
  description: `Also listen on ${kinds} ENDPOINT`,
  isRepeatable: true,
  args: endpoint,
});

const allowAnonymous: Fig.Option = {
  name: "--allow-anonymous",
  description:
    "Admit anonymous callers on plain TCP listeners (every connection gets full access)",
};

const tailscaledSocket: Fig.Option = {
  name: "--tailscaled-socket",
  description:
    "Use the tailscaled LocalAPI socket at PATH (default: platform socket)",
  args: { name: "path", template: "filepaths" },
};

const stateDir = (description: string): Fig.Option => ({
  name: "--state-dir",
  description,
  args: { name: "dir", template: "folders" },
});

const limit = (
  name: string,
  description: string,
  dflt: string
): Fig.Option => ({
  name,
  description: `${description} (0 for no limit, default ${dflt})`,
  args: { name: "n" },
});

// Shared by rex server run and rex server start
const serverOptions = (stdinKey: boolean): Fig.Option[] => [
  extraListen(
    "unix, http, tailnet, tailnet-serve, or login-server (not tailnet-serve or login-server on Windows)"
  ),
  {
    name: "--socket-mode",
    description:
      "Set Unix socket permissions to MODE, owner and group bits only (default 0600, not on Windows)",
    args: { name: "mode", suggestions: ["0600", "0660"] },
  },
  allowAnonymous,
  {
    name: "--tailnet-allow-identified",
    description:
      "Admit every identified caller through the host's tailscaled (default: node owner)",
  },
  tailscaledSocket,
  {
    name: "--websocket-origin-pattern",
    description: "Allow browser WebSockets from cross-origin PATTERN",
    isRepeatable: true,
    args: { name: "pattern" },
  },
  {
    name: "--block-dir",
    description: "Discover executable block plugins in DIR",
    isRepeatable: true,
    args: { name: "dir", template: "folders" },
  },
  {
    name: "--block-plugin-reload",
    description: "Reload block plugins after source changes",
  },
  stateDir("Store persistent server state below DIR"),
  toggle(
    "--restore",
    "Restore the saved sessions (false starts without them and saves nothing, default true)"
  ),
  {
    name: "--config",
    description:
      "Read the config file at PATH (default: REX_CONFIG, else rex/init.lua in the config directory)",
    args: { name: "path", generators: filepaths({ extensions: ["lua"] }) },
  },
  limit("--max-sessions", "Refuse new sessions once the server holds N", "64"),
  limit(
    "--max-blocks",
    "Refuse new blocks once the server holds N across all sessions",
    "1024"
  ),
  limit("--max-windows", "Refuse new windows once a session holds N", "64"),
  limit("--max-panes", "Refuse new panes once a window holds N", "64"),
  {
    name: "--tailscale-allow-tailnet-members",
    description: "Allow any tailnet member permitted by ACLs to reach Rex",
  },
  {
    name: "--tailscale",
    description:
      "Also serve the API over the tailnet as an embedded tsnet node",
  },
  {
    name: "--tailscale-hostname",
    description: "Tailnet device NAME for --tailscale (default rex)",
    dependsOn: ["--tailscale"],
    args: { name: "name" },
  },
  {
    name: "--tailscale-control-url",
    description:
      "Register the tailnet node with the control server at URL, such as Headscale",
    args: { name: "url" },
  },
  {
    name: "--tailscale-auth-key-file",
    description: stdinKey
      ? "Enroll --tailscale with the one-time auth key read from FILE ('-' for stdin)"
      : "Enroll --tailscale with the one-time auth key read from FILE",
    args: {
      name: "file",
      template: "filepaths",
      suggestions: stdinKey ? ["-"] : undefined,
    },
  },
  {
    name: "--tailscale-advertise-tag",
    description:
      "Advertise ACL TAG (tag:name) when --tailscale enrolls the node",
    isRepeatable: true,
    args: { name: "tag" },
  },
  logFormat,
  {
    name: "--log-level",
    description:
      "Log at LEVEL and above (default info, or debug if -v is given without this flag)",
    args: { name: "level", suggestions: ["debug", "info", "warn", "error"] },
  },
];

const tailscaleJson = json("Output the resulting state as JSON");

const yes: Fig.Option = {
  name: "--yes",
  description: "Over ssh, answer yes to every question",
};

const sshEndpoint: Fig.Arg = {
  name: "ssh://[USER@]HOST[:PORT]",
  isOptional: true,
  suggestions: ["ssh://"],
};

const agentOption: Fig.Option = {
  name: "--agent",
  description: "Use only AGENT",
  isRepeatable: true,
  args: { name: "agent", suggestions: ["claude", "codex", "opencode", "pi"] },
};

const dryRun: Fig.Option = {
  name: "--dry-run",
  description: "Report what would change without changing anything",
};

// Commands that exist both at the top level and under session or block

const newSession: Fig.Subcommand = {
  name: "new",
  description:
    "Create a session with one window that holds one terminal, and print the session's ID",
  args: { name: "label", isOptional: true },
  options: [
    ...terminalOptions,
    {
      name: "--window",
      description: "Label the first window LABEL",
      args: { name: "label" },
    },
    json("Output the created session as JSON"),
    commandAfterDashes("Run COMMAND in the terminal instead of your shell"),
  ],
};

const listSessions: Fig.Subcommand = {
  name: "ls",
  description: "List sessions",
  options: listing("sessions"),
};

const killSessions: Fig.Subcommand = {
  name: "kill",
  description: "End sessions and every program running in them",
  isDangerous: true,
  args: {
    name: "session",
    isVariadic: true,
    generators: sessionsGenerator,
  },
};

const send: Fig.Subcommand = {
  name: "send",
  description: "Send input to a terminal (TEXT, or stdin when omitted)",
  args: { name: "text", isOptional: true },
  options: [
    blockOption("Send to block BLOCK"),
    { name: "--submit", description: "Paste TEXT, then press Enter" },
    ...placement,
  ],
};

const keys = [
  "enter",
  "escape",
  "tab",
  "space",
  "backspace",
  "delete",
  "up",
  "down",
  "left",
  "right",
  "home",
  "end",
  "pageup",
  "pagedown",
  "ctrl+c",
  "ctrl+d",
  "ctrl+z",
  "ctrl+l",
  "shift+left",
  "shift+right",
];

const sendKey: Fig.Subcommand = {
  name: "send-key",
  description: "Send key presses to a terminal, such as ctrl+c or shift+left",
  args: { name: "key", isVariadic: true, suggestions: keys },
  options: [
    blockOption("Send to block BLOCK"),
    ...placement,
    {
      name: "--action",
      description:
        "Send one ACTION for each key instead of a press and release",
      args: { name: "action", suggestions: ["press", "release", "repeat"] },
    },
  ],
};

const capture: Fig.Subcommand = {
  name: "capture",
  description: "Print a terminal's screen and scrollback",
  options: [
    blockOption("Select block BLOCK"),
    ...placement,
    {
      name: "--format",
      description: "Output FORMAT (default text)",
      args: {
        name: "format",
        suggestions: [
          { name: "text", description: "Plain text" },
          { name: "html", description: "Keep the rendered styling" },
          { name: "vt", description: "Keep terminal control sequences" },
        ],
      },
    },
    { name: "--trim", description: "Remove trailing blank lines" },
    { name: "--unwrap", description: "Join soft-wrapped lines" },
  ],
};

const zoom: Fig.Subcommand = {
  name: "zoom",
  description:
    "Zoom a block to fill its window (toggles without --on or --off)",
  args: { name: "block", isOptional: true, generators: blocksGenerator },
  options: [
    blockOption("Select block BLOCK"),
    ...placement,
    { name: "--on", description: "Enable zoom", exclusiveOn: ["--off"] },
    { name: "--off", description: "Disable zoom", exclusiveOn: ["--on"] },
  ],
};

// BLOCK is optional and comes first, so each slot offers blocks and directions
const move: Fig.Subcommand = {
  name: "move",
  description: "Move a block next to another",
  args: [
    {
      name: "block or direction",
      suggestions: directions,
      generators: blocksGenerator,
    },
    {
      name: "direction or anchor",
      suggestions: directions,
      generators: blocksGenerator,
    },
    { name: "anchor", isOptional: true, generators: blocksGenerator },
  ],
  options: [
    ratio(
      "Give the moved block PCT percent of the split, 1 to 99 (default 50)"
    ),
    ...placement,
  ],
};

const swap: Fig.Subcommand = {
  name: "swap",
  description: "Swap the layout positions of two visible blocks",
  args: [
    { name: "block", generators: blocksGenerator },
    { name: "other", generators: blocksGenerator },
  ],
  options: placement,
};

const commands: Fig.Subcommand[] = [
  // Common commands
  newSession,
  listSessions,
  {
    name: "run",
    description:
      "Run a command in a new terminal block, in a new window by default",
    options: [
      ...newBlockOptions(
        "Place the new block in DIRECTION relative to the anchor instead of a new window"
      ),
      commandAfterDashes("The command to run"),
    ],
  },
  {
    name: "split",
    description:
      "Split the focused block with a terminal for a shell or command",
    options: [
      ...newBlockOptions(
        "Place the new block in DIRECTION relative to the anchor (default right)"
      ),
      commandAfterDashes("Run COMMAND in the terminal instead of your shell"),
    ],
  },
  {
    name: "do",
    description: "Perform an action or run a Lua script",
    args: [
      {
        name: "action or script",
        description: "An action name, a Lua script, or - for stdin",
        isOptional: true,
        suggestions: [{ name: "-", description: "Read the script from stdin" }],
        generators: [actionsGenerator, filepaths({ extensions: ["lua"] })],
      },
      { name: "KEY=VALUE", isOptional: true, isVariadic: true },
    ],
    options: [
      {
        name: "--args",
        description:
          "Pass the arguments as a JSON object (@FILE, or - for stdin)",
        args: { name: "json", suggestions: ["-", "@"] },
      },
      sessionOption(),
      blockOption("Apply the action to BLOCK (default: the focused block)"),
      {
        name: "--origin",
        description: "Report the origin as ORIGIN (default cli)",
        args: { name: "origin", suggestions: ["key", "palette", "api", "cli"] },
      },
      {
        name: ["-e", "--eval"],
        description: "Run CODE as a Lua script",
        args: { name: "code" },
      },
      {
        name: ["-a", "--action"],
        description: "Run the action NAME that the script defines",
        args: { name: "name" },
      },
      { name: "--all", description: "Listen for events from every session" },
      forFor("Stop listening for events after DURATION"),
      {
        name: "--fail-fast",
        description: "Exit at the first rex.on handler that fails",
      },
      json("Print the result as JSON"),
    ],
  },
  send,
  sendKey,
  capture,
  killSessions,
  {
    name: "open",
    description:
      "Open URLs and files on the computer where the Rex client is running",
    args: { name: "url or file", isVariadic: true, template: "filepaths" },
  },
  {
    name: "cp",
    description:
      "Copy files to or from a server (a path on the server starts with a colon)",
    args: { name: "source... dest", isVariadic: true, template: "filepaths" },
    options: [
      {
        name: ["-r", "--recursive"],
        description: "Copy directories and everything in them",
      },
      {
        name: "--progress",
        description: "Show how far the copy has got, on standard error",
      },
      sessionOption("Keep the copy's block in session SESSION"),
    ],
  },
  {
    name: "forward",
    description: "Forward TCP ports and Unix sockets",
    subcommands: [
      {
        name: "new",
        description:
          "Forward ports and sockets through the server until interrupted, like ssh -L and -R",
        options: [
          {
            name: ["-L", "--local"],
            description:
              "Listen here on port or socket and connect to host:hostport or socket from the server",
            isRepeatable: true,
            args: { name: "[bind_address:]port:host:hostport" },
          },
          {
            name: ["-R", "--remote"],
            description:
              "Listen on the server on port or socket and connect to host:hostport or socket from here",
            isRepeatable: true,
            args: { name: "[bind_address:]port:host:hostport" },
          },
          sessionOption("Keep the forwards' blocks in session SESSION"),
        ],
      },
      {
        name: "open",
        description: "Forward a local port to a server-side target and open it",
        args: {
          name: "URL, [host:]port or block",
          generators: blocksGenerator,
        },
        options: [
          ...bindOptions("here"),
          {
            name: "--url-only",
            description: "Print the URL without opening it",
          },
        ],
      },
      {
        name: "share",
        description: "Forward a server port to a target on this machine's side",
        args: { name: "URL or [host:]port" },
        options: bindOptions("on the server"),
      },
      {
        name: "ssh-agent",
        description:
          "Forward this machine's SSH agent to a session's terminals",
        options: [
          {
            name: "--agent",
            description:
              "Forward the agent listening on socket PATH instead of the one SSH_AUTH_SOCK names",
            args: { name: "path", template: "filepaths" },
          },
          sessionOption(
            "Forward the agent to the terminals in session SESSION"
          ),
        ],
      },
      {
        name: "ls",
        description: "List the forwards in a session",
        options: [sessionOption(), ...listing("forwards", true)],
      },
      {
        name: "close",
        description: "Close forwards",
        args: {
          name: "forward",
          isOptional: true,
          isVariadic: true,
          generators: forwardsGenerator,
        },
        options: [
          sessionOption(),
          {
            name: "--orphaned",
            description: "Close every orphaned forward in the session",
          },
          { name: "--all", description: "Close every forward in the session" },
        ],
      },
    ],
  },

  // Layout
  {
    name: "focus",
    description: "Focus a block or window, or move focus in a direction",
    args: {
      name: "target or direction",
      suggestions: [
        ...[
          ["left", "Move to the block on the left"],
          ["right", "Move to the block on the right"],
          ["up", "Move to the block above"],
          ["down", "Move to the block below"],
        ].map(([name, description]) => ({ name, description })),
        { name: "next", description: "Move to the next block in layout order" },
        {
          name: "prev",
          description: "Move to the previous block in layout order",
        },
      ],
      generators: [windowsGenerator, blocksGenerator],
    },
    options: [
      ...placement,
      {
        name: "--wrap",
        description: "Continue from the other side at the edge",
      },
    ],
  },
  zoom,
  move,
  swap,
  {
    name: "resize",
    description: "Resize a block",
    args: { name: "block", isOptional: true, generators: blocksGenerator },
  },

  // Resources
  {
    name: "session",
    description: "Manage sessions",
    subcommands: [
      newSession,
      listSessions,
      {
        name: "inspect",
        description: "Show a session and the clients attached to it",
        args: {
          name: "session",
          isOptional: true,
          generators: sessionsGenerator,
        },
        options: [json("Output session information as JSON")],
      },
      {
        name: "rename",
        description: "Change a session's label to LABEL",
        args: [
          { name: "session", isOptional: true, generators: sessionsGenerator },
          { name: "label" },
        ],
      },
      {
        name: "move",
        description: "Move a session to a new place in the session order",
        args: {
          name: "session",
          isOptional: true,
          generators: sessionsGenerator,
        },
        options: [
          {
            name: "--before",
            description: "Move immediately before session S",
            exclusiveOn: ["--after", "--index"],
            args: { name: "session", generators: sessionsGenerator },
          },
          {
            name: "--after",
            description: "Move immediately after session S",
            exclusiveOn: ["--before", "--index"],
            args: { name: "session", generators: sessionsGenerator },
          },
          {
            name: "--index",
            description: "Move to one-based position N",
            exclusiveOn: ["--before", "--after"],
            args: { name: "n" },
          },
        ],
      },
      killSessions,
    ],
  },
  {
    name: "window",
    description: "Manage windows",
    subcommands: [
      {
        name: "new",
        description:
          "Create a window in the selected session and make it active",
        args: { name: "label", isOptional: true },
        options: [
          sessionOption(),
          ...terminalOptions,
          toggle(
            "--focus",
            "Make the new window active (--focus=false leaves the current window active, default true)"
          ),
          json("Output the created window as JSON"),
          commandAfterDashes(
            "Run COMMAND in the terminal instead of your shell"
          ),
        ],
      },
      {
        name: "ls",
        description: "List windows",
        options: [sessionOption(), ...listing("windows", true)],
      },
      {
        name: "inspect",
        description: "Show the details of a window",
        args: {
          name: "window",
          isOptional: true,
          generators: windowsGenerator,
        },
        options: [sessionOption(), json("Output window information as JSON")],
      },
      {
        name: "focus",
        description: "Focus a window by ID, label, position, or ID suffix",
        args: {
          name: "window",
          isOptional: true,
          suggestions: [
            { name: "next", description: "Focus the next window" },
            { name: "prev", description: "Focus the previous window" },
          ],
          generators: windowsGenerator,
        },
        options: [
          sessionOption(),
          { name: "--wrap", description: "Wrap next and prev at the ends" },
        ],
      },
      {
        name: "move",
        description:
          "Move a window within its session's window order, or to another session",
        args: {
          name: "window",
          isOptional: true,
          generators: windowsGenerator,
        },
        options: [
          {
            name: "--before",
            description: "Move immediately before window W",
            exclusiveOn: ["--after", "--index"],
            args: { name: "window", generators: windowsGenerator },
          },
          {
            name: "--after",
            description: "Move immediately after window W",
            exclusiveOn: ["--before", "--index"],
            args: { name: "window", generators: windowsGenerator },
          },
          {
            name: "--index",
            description: "Move to one-based position N",
            exclusiveOn: ["--before", "--after"],
            args: { name: "n" },
          },
          {
            name: "--to",
            description: "Move to SESSION, keeping the window's blocks running",
            args: { name: "session", generators: sessionsGenerator },
          },
          {
            name: "--focus",
            description: "Make the window active in its new session",
            dependsOn: ["--to"],
          },
          sessionOption(),
        ],
      },
      {
        name: "rename",
        description: "Change a window's label to LABEL",
        args: [
          { name: "window", isOptional: true, generators: windowsGenerator },
          { name: "label" },
        ],
        options: [sessionOption()],
      },
      {
        name: "close",
        description: "Close windows",
        isDangerous: true,
        args: {
          name: "window",
          isVariadic: true,
          generators: windowsGenerator,
        },
        options: [sessionOption()],
      },
    ],
  },
  {
    name: "block",
    description: "Manage blocks",
    subcommands: [
      {
        name: "new",
        description: "Create a block",
        args: {
          name: "flavor",
          suggestions: [
            {
              name: "com.superlogical.terminal.shell",
              description: "A terminal running your shell",
            },
          ],
        },
      },
      {
        name: "ls",
        description: "List blocks",
        options: [...placement, ...listing("blocks", true)],
      },
      {
        name: "inspect",
        description:
          "Show the details of a block, including the methods it has",
        args: { name: "block", isOptional: true, generators: blocksGenerator },
        options: [...placement, json("Output block information as JSON")],
      },
      {
        name: "focus",
        description: "Focus a block by ID, label, or ID suffix",
        args: { name: "block", isOptional: true, generators: blocksGenerator },
        options: placement,
      },
      {
        name: "types",
        description: "List block types",
        options: [json("Output block types as JSON")],
      },
      send,
      sendKey,
      capture,
      zoom,
      move,
      swap,
      {
        name: "stream",
        description: "Stream block data",
        args: [
          { name: "block", generators: blocksGenerator },
          { name: "data_ref", isOptional: true },
        ],
      },
      {
        name: "call",
        description: "Call a method exposed by a block",
        args: [
          {
            name: "method",
            suggestions: ["format", "process", "pwd", "title", "write"],
          },
          {
            name: "args",
            description: "A JSON object, @path to read one, or - for stdin",
            isOptional: true,
            suggestions: ["-", "@"],
          },
        ],
        options: [blockOption("Select block BLOCK"), ...placement],
      },
      {
        name: "rename",
        description: "Change a block's label to LABEL",
        args: [
          { name: "block", isOptional: true, generators: blocksGenerator },
          { name: "label" },
        ],
        options: placement,
      },
      {
        name: "close",
        description: "Close blocks",
        isDangerous: true,
        args: { name: "block", isVariadic: true, generators: blocksGenerator },
        options: placement,
      },
    ],
  },
  {
    name: "client",
    description: "Inspect the clients connected to the server",
    subcommands: [
      {
        name: "ls",
        description: "List the clients connected to the server",
        options: [
          sessionOption("List only the clients attached to session SESSION"),
          { name: "--all", description: "Include command line clients" },
          ...listing("clients"),
        ],
      },
      {
        name: "inspect",
        description: "Show one client and the actions it offers",
        args: {
          name: "client",
          isOptional: true,
          generators: clientsGenerator,
        },
        options: [json("Output the client and its actions as JSON")],
      },
    ],
  },

  // Automation
  {
    name: "events",
    description: "Stream server events as they occur",
    options: [
      sessionOption(
        "Follow session SESSION, including its blocks' custom events"
      ),
      {
        name: "--all",
        description:
          "Follow every server event, including clients joining, leaving, and changing",
      },
      json("Output events as newline-delimited JSON"),
    ],
  },
  {
    name: "wait",
    description: "Wait for a block, window, or session to end",
    args: {
      name: "target",
      generators: [blocksGenerator, windowsGenerator, sessionsGenerator],
    },
    options: [
      ...placement,
      forFor("Give up after DURATION"),
      json("Output the terminating payload as JSON"),
    ],
  },
  {
    name: "api",
    description: "Inspect and call the server API",
    subcommands: [
      {
        name: "call",
        description: "Call a server API method",
        args: [
          { name: "method", generators: methodsGenerator },
          {
            name: "args",
            description: "A JSON object, @path to read one, or - for stdin",
            isOptional: true,
            suggestions: ["-", "@"],
          },
        ],
        options: [
          sessionOption("Attach to session SESSION before the request"),
        ],
      },
      {
        name: "list",
        description: "List methods exposed by the connected server",
        options: [
          { name: ["-q", "--quiet"], description: "Print method names only" },
          json("Output the API help document as JSON"),
        ],
      },
      {
        name: "describe",
        description: "Describe a server API method",
        args: { name: "method", generators: methodsGenerator },
        options: [json("Output the method description as JSON")],
      },
    ],
  },
  {
    name: "actions",
    description: "List the actions a client (with -C) or the server offers",
    options: [json("Output actions as JSON")],
  },

  // Server
  {
    name: "server",
    description: "Manage the Rex server",
    subcommands: [
      {
        name: "run",
        description: "Run a Rex server in the foreground until it is stopped",
        options: [
          {
            name: "--listen",
            description:
              "Listen on ENDPOINT (default: the local Rex Unix socket, or the Rex named pipe on Windows)",
            args: endpoint,
          },
          ...serverOptions(true),
          {
            name: "--exit-empty",
            description: "Stop when no sessions or control connections remain",
          },
          {
            name: "--no-fs",
            description:
              "Leave out the fs block, so clients cannot rex cp to or from this machine",
          },
          {
            name: "--log-max-size",
            description:
              "Empty the log file on stderr before it grows past SIZE, such as 50MiB (0 disables)",
            args: { name: "size", suggestions: ["50MiB", "0"] },
          },
        ],
      },
      {
        name: "start",
        description:
          "Start a persistent server, or leave a running one as it is",
        options: [
          ...serverOptions(false),
          {
            name: "--log-max-size",
            description:
              "Limit the active detached log to SIZE by clearing old contents (0 disables, default 50MiB)",
            args: { name: "size", suggestions: ["50MiB", "0"] },
          },
          {
            name: "--env",
            description:
              "Pass environment variable NAME or NAME=VALUE to a new server",
            isRepeatable: true,
            args: { name: "name" },
          },
          {
            name: "--elevated",
            description:
              "Keep the administrator rights of a terminal opened with Run as administrator (Windows only)",
          },
          json("Output server information as JSON"),
        ],
      },
      {
        name: "status",
        description: "Show server status",
        options: [json("Output server information as JSON")],
      },
      {
        name: "device-policy",
        description: "Show the device policy on this machine",
        options: [json("Output the policy as JSON")],
      },
      {
        name: "logs",
        description:
          "Show logs captured for a server launched by rex server start",
        options: [
          {
            name: "--follow",
            description: "Follow appended log output until the server stops",
          },
          stateDir("Read server logs below DIR"),
          {
            name: ["-n", "--lines"],
            description: "Show the newest N log lines (default 200)",
            args: { name: "n" },
          },
          {
            name: "--all",
            description: "Show the entire available detached log",
          },
        ],
      },
      {
        name: "tailscale",
        description: "Manage the server's Tailscale node",
        subcommands: [
          {
            name: "on",
            description: "Serve the API over the tailnet",
            options: [
              {
                name: "--hostname",
                description:
                  "Tailnet device NAME when this call starts the node (defaults to the server's configured name)",
                args: { name: "name" },
              },
              {
                name: "--allow-tailnet-members",
                description:
                  "Allow any caller admitted by the tailnet instead of only this node's owner",
              },
              {
                name: "--auth-key-file",
                description:
                  "Enroll a new node with the one-time Tailscale auth key read from FILE ('-' for stdin)",
                args: {
                  name: "file",
                  template: "filepaths",
                  suggestions: ["-"],
                },
              },
              {
                name: "--advertise-tag",
                description:
                  "Advertise ACL TAG (tag:name) when this call enrolls a new node",
                isRepeatable: true,
                args: { name: "tag" },
              },
              {
                name: "--control-url",
                description:
                  "Register a node this call starts with the control server at URL, such as Headscale",
                args: { name: "url" },
              },
              {
                name: "--outbound",
                description:
                  "Also let commands and apps on this machine reach tailnet hosts through the node",
              },
              tailscaleJson,
            ],
          },
          {
            name: "off",
            description: "Stop serving the API over the tailnet",
            options: [tailscaleJson],
          },
          {
            name: "logout",
            description: "Sign out of Tailscale and stop tailnet serving",
            options: [tailscaleJson],
          },
          {
            name: "login",
            description: "Request a Tailscale sign-in link",
            options: [tailscaleJson],
          },
          {
            name: "rename",
            description:
              "Rename the enabled Tailscale node without restarting or signing in again",
            args: { name: "name" },
            options: [tailscaleJson],
          },
          {
            name: "pair",
            description: "Show a QR code to pair another device",
            options: [json("Output the address as JSON")],
          },
        ],
      },
      {
        name: "stop",
        description:
          "Stop the server, ending every program running in its sessions",
        isDangerous: true,
        options: [
          {
            name: "--discard",
            description:
              "Delete the saved sessions once the server has stopped",
            isDangerous: true,
          },
          {
            name: "--if-idle",
            description:
              "Stop only if the server has no sessions and no other connected clients",
          },
          stateDir("Find the saved sessions for --discard below DIR"),
        ],
      },
      {
        name: "install",
        description:
          "Start your server at boot and keep it running, locally or over ssh",
        args: sshEndpoint,
        options: [
          {
            name: "--user",
            description:
              "Start the server when you sign in and stop it when you sign out, instead of at boot",
          },
          json("Output what the command did as JSON"),
          {
            name: "--package",
            description:
              "Over ssh, install the Rex package for the whole machine through sudo",
          },
          {
            name: "--label",
            description:
              "Over ssh, add the machine to your hosts as LABEL (default its host name)",
            args: { name: "label" },
          },
          {
            name: "--channel",
            description: "Over ssh, install from the release channel NAME",
            args: {
              name: "name",
              suggestions: ["stable", "preview", "snapshot"],
            },
          },
          yes,
          {
            name: "--",
            description: "Pass the rest to the server, as rex server run flags",
            args: { name: "server-flag", isVariadic: true },
          },
        ],
      },
      {
        name: "uninstall",
        description: "Undo rex server install",
        isDangerous: true,
        args: sshEndpoint,
        options: [
          { name: "--user", description: "Undo a rex server install --user" },
          json("Output what the command did as JSON"),
          yes,
        ],
      },
    ],
  },
  {
    name: "config",
    description: "Work with Rex's config file, init.lua",
    subcommands: [
      {
        name: "check",
        description: "Load the config file and report what it found",
        args: {
          name: "path",
          isOptional: true,
          generators: filepaths({ extensions: ["lua"] }),
        },
        options: [json("Output the result as JSON")],
      },
      {
        name: "reload",
        description: "Make the server read the config file again",
        options: [json("Output the result as JSON")],
      },
    ],
  },
  {
    name: "keymap",
    description: "Show what each key does, as the server resolves it",
    options: [
      {
        name: "--request",
        description: 'Send the client.keymap request in FILE ("-" reads stdin)',
        args: {
          name: "file",
          suggestions: ["-"],
          generators: filepaths({ extensions: ["json"] }),
        },
      },
      json("Output the response as JSON"),
    ],
  },
  {
    name: "login-server",
    description: "Run the multi-account login server",
    options: [
      {
        name: "--listen",
        description:
          "Listen on the root-only Unix ENDPOINT (default: unix://RUNTIME-ROOT/login-server.sock)",
        args: { name: "endpoint", suggestions: ["unix://"] },
      },
      extraListen("unix, http, tailnet, or tailnet-serve"),
      allowAnonymous,
      tailscaledSocket,
      {
        name: "--accounts",
        description:
          "Map callers to accounts with the HuJSON FILE (default /etc/rex/accounts.jsonc)",
        args: { name: "file", template: "filepaths" },
      },
      {
        name: "--runtime-root",
        description:
          "Keep the socket and accounts/ below DIR (default: $REX_RUNTIME_DIR, else /run/rex)",
        args: { name: "dir", template: "folders" },
      },
      toggle(
        "--pam",
        "Open PAM sessions and run PAM account checks (default true, false uses shadow-based checks)"
      ),
      {
        name: "--pam-service",
        description:
          "Use the PAM policy for service NAME (default rex-login-server)",
        args: { name: "name" },
      },
      logFormat,
    ],
  },
  {
    name: "hosts",
    description: "List and change the hosts you connect to",
    options: [json("Output the hosts as JSON")],
    subcommands: [
      {
        name: "list",
        description: "List your hosts",
        options: [json("Output the hosts as JSON")],
      },
      {
        name: "add",
        description:
          "Add a host called LABEL, reached at each ENDPOINT in turn",
        args: [{ name: "label" }, { name: "endpoint", isVariadic: true }],
        options: [
          {
            name: "--icon",
            description: "Show the icon NAME next to the host",
            args: { name: "name" },
          },
        ],
      },
      {
        name: "edit",
        description: "Change a host",
        args: { name: "label", generators: hostsGenerator },
        options: [
          {
            name: "--label",
            description: "Rename the host to NEW",
            args: { name: "new" },
          },
          {
            name: "--endpoint",
            description: "Reach the host at ENDPOINT (replaces all endpoints)",
            isRepeatable: true,
            args: { name: "endpoint" },
          },
          {
            name: "--icon",
            description:
              "Show the icon NAME next to the host (empty removes it)",
            args: { name: "name" },
          },
        ],
      },
      {
        name: "remove",
        description: "Remove a host",
        args: { name: "label", generators: hostsGenerator },
      },
      {
        name: "check",
        description: "Check which hosts can be reached from here",
        args: {
          name: "label",
          isOptional: true,
          isVariadic: true,
          generators: hostsGenerator,
        },
        options: [json("Output the results as JSON")],
      },
    ],
  },
  {
    name: "whoami",
    description: "Show your identity, server, and Rex location",
    options: [json("Output identity, server, and location as JSON")],
  },

  // Other
  {
    name: "completion",
    description: "Generate shell completion scripts for Rex",
    subcommands: [
      ["bash", "Bash"],
      ["zsh", "Zsh"],
      ["fish", "Fish"],
      ["powershell", "PowerShell"],
      ["nu", "Nushell"],
    ].map(([name, shell]) => ({
      name,
      description: `Generate ${shell} completion`,
    })),
  },
  {
    name: "terminfo",
    description: "Set up and report Rex's terminal type, xterm-rex",
    subcommands: [
      {
        name: "status",
        description: "Report the TERM a new terminal would be given, and why",
        options: [json("Output the report as JSON")],
      },
      {
        name: "setup",
        description: "Install Rex's terminfo entry and ssh guard",
        options: [
          {
            name: "--entry-only",
            description:
              "Install the entry alone, for a program that adds the guard later",
          },
          dryRun,
          {
            name: "--system",
            description:
              "Install the entry and the guard for every account on this machine",
          },
          json("Output what the run did as JSON"),
        ],
      },
      {
        name: "remove",
        description:
          "Remove the ssh guard, leaving the terminfo entry installed",
        options: [
          dryRun,
          {
            name: "--system",
            description:
              "Remove the guard that every account on this machine shares",
          },
          json("Output what the run did as JSON"),
        ],
      },
      { name: "show", description: "Print the terminfo source" },
      {
        name: "host",
        description: "Install Rex's terminfo entry on other machines",
        subcommands: [
          {
            name: "install",
            description:
              "Install Rex's terminfo entry on a remote host over ssh",
            args: { name: "destination" },
            options: [
              {
                name: "--",
                description: "Pass the rest to ssh",
                args: { name: "ssh-option", isVariadic: true },
              },
            ],
          },
          {
            name: "forget",
            description: "Forget that a host has Rex's terminfo entry",
            args: { name: "host", generators: terminfoHostsGenerator },
          },
          {
            name: "ls",
            description:
              "List the hosts recorded as having Rex's terminfo entry",
            options: [json("Output the list as JSON")],
          },
        ],
      },
    ],
  },
  {
    name: "skill",
    description: "Set up agents such as Claude Code and Codex to use Rex",
    subcommands: [
      {
        name: "status",
        description: "Report whether Rex's skill and hooks are installed",
        options: [
          {
            name: "--project",
            description:
              "Report on the current repository instead of your account",
          },
          json("Print the report as JSON"),
        ],
      },
      {
        name: "setup",
        description: "Install Rex's skill and hooks into agents",
        options: [
          agentOption,
          {
            name: "--project",
            description:
              "Set up the current repository instead of your account",
          },
          dryRun,
          {
            name: "--force",
            description: "Replace a skill named rex that Rex did not install",
          },
          toggle(
            "--session-naming",
            "Tell agents to name the session after their task (omit to keep the installed choice)"
          ),
          json("Print the result as JSON"),
        ],
      },
      {
        name: "remove",
        description: "Remove Rex's skill and hooks from agents",
        options: [
          agentOption,
          {
            name: "--project",
            description:
              "Remove from the current repository instead of your account",
          },
          dryRun,
          json("Print the result as JSON"),
        ],
      },
      {
        name: "show",
        description: "Print the guide that Rex's skill gives agents",
      },
    ],
  },
  {
    name: "version",
    description: "Print the Rex version and the API versions it speaks",
    options: [json("Output version information as JSON")],
  },
];

// Put the glyph on every command, at every depth
const withIcon = (command: Fig.Subcommand): Fig.Subcommand => ({
  ...command,
  icon,
  subcommands: command.subcommands?.map(withIcon),
});

const completionSpec: Fig.Spec = withIcon({
  name: "rex",
  description:
    "Rex, a terminal with a built-in multiplexer: sessions, windows and blocks that live on a Rex server",
  subcommands: [
    ...commands,
    {
      name: "help",
      description: "Help about any command",
      args: {
        name: "command",
        isOptional: true,
        suggestions: commands.map(({ name }) => name as string),
      },
    },
  ],
  options: [
    toggle("--autostart", "Start a missing local server (default true)"),
    {
      name: CLIENT,
      description: "Act on client CLIENT, given as a label or ID",
      args: { name: "client", generators: clientsGenerator },
    },
    {
      name: "--color",
      description: "Set color WHEN (default auto)",
      args: { name: "when", suggestions: ["auto", "always", "never"] },
    },
    {
      name: SERVER,
      description:
        "Connect to SERVER, a host's label or a server address (a value with a port is always an address)",
      args: { name: "server", generators: hostsGenerator },
    },
    {
      name: "--timeout",
      description:
        "Limit each connection and nonstreaming request to DURATION (default 10s)",
      args: { name: "duration", suggestions: ["5s", "10s", "30s", "1m"] },
    },
    {
      name: ["-v", "--verbose"],
      description: "Increase diagnostic verbosity",
      isRepeatable: true,
    },
    { name: ["-h", "--help"], description: "Help for rex" },
  ].map((option) => ({ ...option, isPersistent: true })),
});

export default completionSpec;
