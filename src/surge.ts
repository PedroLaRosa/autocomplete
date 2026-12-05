// Surge v0.58.1 (npm "latest", 2026-12-04). Source: usage table in
// lib/middleware/help.js and the router in lib/surge.js of the npm package,
// diffed against v0.58.0 (only a robots.txt notice on publish, no CLI change),
// https://surge.sh/docs/cli/reference and https://surge.sh/docs/cli/domains

// ponytail: modelled verb-first (`surge teardown <domain>`), which surge keeps
// supporting. The domain-first form (`surge <domain> teardown`) puts a
// positional before the verb, which a Fig spec can't express.

const target: Fig.Arg = {
  name: "domain",
  description: "Domain or project path (default: the CNAME here)",
  isOptional: true,
};

const rev: Fig.Arg = {
  name: "rev",
  description: "Revision (default: latest)",
  isOptional: true,
};

const clear: Fig.Suggestion = {
  name: "null",
  description: "Clear the setting",
};

const force = (suggestions: Fig.Arg["suggestions"]): Fig.Option => ({
  name: "--force",
  description: "Redirect all traffic to that protocol (sticks)",
  args: { name: "protocol", suggestions },
});

const privacy: Fig.Option[] = [
  {
    name: "--private",
    description: "Lock the domain to the people who can publish it",
    exclusiveOn: ["--public"],
  },
  {
    name: "--public",
    description: "Open a private domain to everyone",
    exclusiveOn: ["--private"],
  },
];

const message = (description: string): Fig.Option => ({
  name: ["-m", "--message"],
  description,
  args: { name: "msg" },
});

const publishOptions: Fig.Option[] = [
  {
    name: ["--preview", "--stage", "-s"],
    description: "Publish a preview, production untouched",
  },
  message("Attach a message to the revision"),
  force(["https", "http"]),
  ...privacy,
  {
    name: ["-p", "--project"],
    description: "Directory to publish",
    args: { name: "path", template: "folders" },
  },
  {
    name: ["-d", "--domain"],
    description: "Domain to publish to",
    args: { name: "domain" },
  },
];

const publishArgs: Fig.Arg[] = [
  {
    name: "path",
    description: "Directory, or one .html page published as index.html",
    template: "filepaths",
    isOptional: true,
  },
  {
    name: "domain",
    description: "Domain, <org>:<domain> to claim it for an org",
    isOptional: true,
    suggestions: [
      { name: "publish", description: "Use the project's CNAME file" },
      { name: "_", description: "Generate a fresh .surge.sh name" },
    ],
  },
];

const onTarget = (
  name: string,
  description: string,
  extra: Partial<Fig.Subcommand> = {}
): Fig.Subcommand => ({ name, description, args: target, ...extra });

const debugCommands = [
  ["status", "Domain state: waiting on dns, securing, ready or live"],
  ["files", "Every file in the live revision, with its size"],
  ["audit", "Each edge's state: revision, files, size, certificate"],
  ["bust", "Purge the project from the cache on every edge"],
  ["certs", "Installed certificates: subject, issuer, names, expiry"],
  ["encrypt", "Provision the domain's managed certificate now"],
].map(([name, description]) => onTarget(name, description));

const statsCommands = [
  ["traffic", "Visits, uniques, cache hits, top pages, 404s, past two weeks"],
  ["load", "Connection volume per datacenter"],
  ["audience", "Browsers, operating systems and devices of visitors"],
  ["usage", "Bandwidth served per file, with a projected monthly total"],
].map(([name, description]) => onTarget(name, description));

const dnsAdd: Fig.Subcommand = {
  name: "add",
  description: "Add a record",
  args: [
    {
      name: "type",
      // ponytail: types aren't enumerated upstream (docs show CNAME, TXT, MX);
      // the server validates, so these only suggest
      suggestions: ["A", "AAAA", "CNAME", "MX", "TXT"],
    },
    { name: "name", description: "Host (@ for apex); for MX, priority" },
    { name: "value", description: "Value; for MX with a host, priority" },
    {
      name: "mx-value",
      description: "MX value when both host and priority are given",
      isOptional: true,
    },
  ],
};

const dnsRem: Fig.Subcommand = {
  name: "rem",
  description: "Remove a record",
  args: { name: "id" },
};

const tokenDomain: Fig.Option = {
  name: ["-d", "--domain"],
  description: "Scope to a domain or pattern like *.previews.example.com",
  isRepeatable: true,
  args: { name: "domain" },
};

const tokensAdd: Fig.Subcommand = {
  name: "add",
  description: "Add a token (shown once)",
  options: [tokenDomain, message("Label for the token")],
};

const login: Fig.Subcommand = {
  name: "login",
  description:
    "Authenticate, or create an account, storing a token in ~/.netrc",
  options: [{ name: "--browser", description: "Sign in through the browser" }],
};

const plan: Fig.Subcommand = {
  name: "plan",
  description: "Show or change the account plan",
  options: [
    {
      name: "--web",
      description: "Print a private checkout link",
      exclusiveOn: ["--manage"],
    },
    {
      name: "--manage",
      description: "Print a private billing management link",
      exclusiveOn: ["--web"],
    },
    {
      name: "--promo",
      description: "Promo code",
      hidden: true,
      args: { name: "code" },
    },
  ],
};

const accountCommands: Fig.Subcommand[] = [
  { name: "whoami", description: "Display the current session" },
  login,
  { name: "logout", description: "Remove the stored token and expire it" },
  { name: "verify", description: "Send an email verification link" },
  { name: "mfa", description: "Manage two-factor auth" },
  { name: "card", description: "Update the payment card on file" },
  plan,
  {
    name: "nuke",
    description: "Permanently delete your account (!destructive)",
  },
];

const suggest = (pairs: string[][]): Fig.Suggestion[] =>
  pairs.map(([name, description]) => ({ name, description }));

// `orgs <org> <action> ...`: what follows depends on the action.
// ponytail: counts words after the action, so an option value placed in
// between throws it off.
const orgsRest: Fig.Generator = {
  custom: async (tokens) => {
    const i = tokens.indexOf("orgs");
    const action = tokens[i + 2];
    const depth = tokens.length - 1 - (i + 2);
    if (action === "tokens" && depth === 1)
      return suggest([
        ["add", "Add an org token"],
        ["rem", "Remove an org token"],
      ]);
    if (action === "members" && depth === 2)
      return suggest([
        ["revoke", "Remove the member"],
        ["mkadmin", "Make the member an admin"],
        ["rmadmin", "Remove admin from the member"],
      ]);
    return [];
  },
};

const commands: Fig.Subcommand[] = [
  {
    name: ["publish", "deploy"],
    description: "Publish a directory to a domain",
    args: publishArgs,
    options: publishOptions,
  },
  onTarget("teardown", "Remove the project from the domain (!destructive)"),
  onTarget("transfer", "Move the domain to an org, or get a transfer code", {
    args: [
      target,
      {
        name: "to",
        description: "Org to move into, or your email to move it out",
        isOptional: true,
      },
    ],
  }),
  {
    name: "claim",
    description: "Join an org, or take a domain, with a code",
    args: { name: "code" },
    options: [{ name: "--yes", description: "Don't ask first" }],
  },
  {
    name: "scrap",
    description: "Cancel an invite or transfer code",
    args: { name: "code" },
  },
  {
    name: "list",
    description: "List your domains and your orgs', newest first",
    args: {
      name: "org: | domain",
      description: "Only an org's domains, or a domain's revisions",
      isOptional: true,
    },
    options: [{ name: "--all", description: "Show all, not the newest 50" }],
  },
  onTarget("revs", "List the project's revisions"),
  onTarget("rollback", "Serve the previous revision"),
  onTarget("rollfore", "Serve the next revision"),
  onTarget("cutover", "Serve a revision (ships a preview)", {
    args: [target, rev],
  }),
  onTarget("discard", "Remove a revision", { args: [target, rev] }),
  onTarget("pull", "Make the project match the domain", {
    args: [target, rev],
    options: [
      {
        name: "--force",
        description: "Take the domain's copy of files changed here",
      },
      {
        name: ["-p", "--project"],
        description: "Directory to pull into",
        args: { name: "dir", template: "folders" },
      },
    ],
  }),
  onTarget("config", "Show or change project configuration", {
    options: [
      force(["https", "http", clear]),
      {
        name: "--redirect",
        description: "Send every request to another domain",
        args: { name: "domain", suggestions: [clear] },
      },
      {
        name: "--cors",
        description: "Allow cross-origin requests",
        args: { name: "origin", suggestions: ["*", clear] },
      },
      {
        name: "--hsts",
        description: "Set Strict-Transport-Security max-age",
        args: { name: "seconds", suggestions: [clear] },
      },
      ...privacy,
    ],
  }),
  onTarget("dns", "Manage the domain's custom DNS records", {
    subcommands: [
      { name: "list", description: "List records" },
      dnsAdd,
      dnsRem,
    ],
  }),
  onTarget("zone", "Show or override the full BIND zone", {
    hidden: true,
    subcommands: [dnsAdd, dnsRem],
  }),
  onTarget("debug", "Diagnostics for the domain", {
    subcommands: debugCommands,
  }),
  ...debugCommands,
  onTarget("stats", "Analytics for the domain", { subcommands: statsCommands }),
  ...statsCommands,
  onTarget("invite", "Grant collaborators access", {
    args: [target, { name: "emails", isVariadic: true }],
    deprecated: {
      description:
        "Closed: orgs share domains now; use `orgs <org> create`, then `transfer <org>`",
    },
  }),
  onTarget("revoke", "Remove a collaborator granted before orgs", {
    args: [target, { name: "emails", isVariadic: true }],
  }),
  onTarget("ssl", "Upload a custom certificate as a PEM bundle", {
    options: [
      {
        name: "--pem",
        description: "Cert, intermediates and key",
        isRequired: true,
        args: { name: "file", template: "filepaths" },
      },
    ],
  }),
  ...accountCommands,
  {
    name: "tokens",
    description: "Manage tokens for CI and agents",
    subcommands: [
      { name: "list", description: "List tokens" },
      tokensAdd,
      { name: "rem", description: "Remove a token", args: { name: "id" } },
      {
        name: "transfer",
        description: "Hand a token to an org, value unchanged",
        args: [{ name: "id" }, { name: "org" }],
      },
    ],
  },
  {
    name: "token",
    description: "Print the token the CLI is authenticating with",
    hidden: true,
  },
  {
    name: "orgs",
    description: "Show your orgs, their members and tokens",
    args: [
      { name: "org", isOptional: true },
      {
        name: "action",
        isOptional: true,
        suggestions: suggest([
          ["create", "Create the org"],
          ["rename", "Rename the org to <slug>"],
          ["remove", "Remove the org"],
          ["invite", "Get an invite code"],
          ["leave", "Leave the org"],
          ["members", "List members, or change one"],
          ["tokens", "List, add or remove org tokens"],
        ]),
      },
      {
        name: "args",
        isOptional: true,
        isVariadic: true,
        generators: orgsRest,
      },
    ],
    options: [
      {
        name: "--name",
        description: "Display name (create, rename)",
        args: { name: "name" },
      },
      { name: "--admin", description: "Invite as admin (invite)" },
      tokenDomain,
      message("Label for the token (tokens add)"),
    ],
  },
  {
    name: "account",
    description: "Same as the flat account commands",
    hidden: true,
    subcommands: accountCommands,
  },
];

const completionSpec: Fig.Spec = {
  name: "surge",
  description: "Static web publishing",
  args: publishArgs,
  subcommands: [
    ...commands,
    {
      name: "help",
      description: "Show usage for one command",
      args: {
        name: "command",
        isOptional: true,
        suggestions: commands
          .filter((c) => !c.hidden)
          .map((c) => [c.name].flat()[0]),
      },
    },
  ],
  options: [
    ...publishOptions,
    {
      name: "--token",
      description: "Authenticate without logging in (or SURGE_TOKEN)",
      isPersistent: true,
      args: { name: "token" },
    },
    {
      name: ["-e", "--endpoint"],
      description: "Alternate API endpoint",
      isPersistent: true,
      args: { name: "url" },
    },
    {
      name: ["-h", "--help"],
      description: "Show help",
      isPersistent: true,
    },
    { name: ["-V", "--version"], description: "Show version" },
  ],
};

export default completionSpec;
