// macOS security, macOS 26.5 (Apple's open-source Security-61901.120.67, the newest published; installed binary is macOS 15.5 24F74, no --version; 2026-11-29).
// Source: `security help` and `security help <command>` for all 57 commands plus `man security` on macOS 15.5, diffed against
// SecurityTool/macOS in Security-61901.120.67 (only public change: partition-list -k is deprecated); flags that only appear in its
// getopt strings are hidden. macOS 27.2.1 (26B131) is newer, but Apple has not published its Security source yet.
const keychainGenerator: Fig.Generator = {
  script: ["security", "list-keychains"],
  postProcess: (out) =>
    out
      .split("\n")
      .map((line) => line.trim().replace(/^"|"$/g, ""))
      .filter(Boolean)
      .map((path) => ({ name: path, description: "Keychain" })),
};

const keychain: Fig.Arg = {
  name: "keychain",
  isOptional: true,
  generators: keychainGenerator,
};
const keychains: Fig.Arg = { ...keychain, isVariadic: true };

const opt = (
  name: string,
  description: string,
  args?: string | Fig.Arg
): Fig.Option => ({
  name,
  description,
  ...(args && { args: typeof args === "string" ? { name: args } : args }),
});

const choices = (pairs: [string, string][]): Fig.Suggestion[] =>
  pairs.map(([name, description]) => ({ name, description }));

const file = (name: string): Fig.Arg => ({ name, template: "filepaths" });

const help = opt("-h", "Show usage for this command");

const keychainOption = (description: string): Fig.Option =>
  opt("-k", description, { name: "keychain", generators: keychainGenerator });

const domain = opt("-d", "Use the specified preference domain", {
  name: "domain",
  suggestions: ["user", "system", "common", "dynamic"],
});

const access = (what: string): Fig.Option[] => [
  {
    name: "-A",
    description: `Allow any application to access this ${what} without warning (insecure, not recommended!)`,
    exclusiveOn: ["-T"],
  },
  {
    name: "-T",
    description: `Application which may access this ${what} (-T "" removes the default access)`,
    isRepeatable: true,
    exclusiveOn: ["-A"],
    args: file("appPath"),
  },
];

// Item attributes as [flag, arg name, what]; add-* "Specify" them, find/delete/set-* "Match" them.
type Attr = [string, string, string];
const commonAttrs = (service: string): Attr[] => [
  ["-a", "account", "account name"],
  ["-c", "creator", "item creator (four-character code)"],
  ["-C", "type", "item type (four-character code)"],
  ["-D", "kind", "kind"],
  ["-j", "comment", "comment"],
  ["-l", "label", "label"],
  ["-s", service, `${service} name`],
];
const genericAttrs: Attr[] = [
  ...commonAttrs("service"),
  ["-G", "value", "generic attribute value"],
];
const internetAttrs: Attr[] = [
  ...commonAttrs("server"),
  ["-d", "domain", "security domain"],
  ["-p", "path", "path"],
  ["-P", "port", "port number"],
  ["-r", "protocol", 'protocol (four-character SecProtocolType, e.g. "http")'],
  ["-t", "type", "authentication type (four-character SecAuthenticationType)"],
];
const match = (attrs: Attr[]): Fig.Option[] =>
  attrs.map(([name, arg, what]) => opt(name, `Match ${what}`, arg));
const specify = (attrs: Attr[]): Fig.Option[] =>
  attrs.map(([name, arg, what]) => ({
    ...opt(name, `Specify ${what}`, arg),
    ...((name === "-a" || name === "-s") && { isRequired: true }),
  }));

const showPassword: Fig.Option[] = [
  opt("-g", "Display the password for the item found"),
  opt("-w", "Display only the password on stdout"),
];

const keyAttrs: Fig.Option[] = [
  opt("-a", 'Match "application label" string', "application-label"),
  opt("-c", "Match creator (four-character code)", "creator"),
  opt("-d", "Match keys that can decrypt"),
  opt("-D", 'Match "description" string', "description"),
  opt("-e", "Match keys that can encrypt"),
  opt("-j", "Match comment", "comment"),
  opt("-l", "Match label", "label"),
  opt("-r", "Match keys that can derive"),
  opt("-s", "Match keys that can sign"),
  opt("-t", "Type of key to find", {
    name: "type",
    suggestions: ["symmetric", "public", "private"],
  }),
  opt("-u", "Match keys that can unwrap"),
  opt("-v", "Match keys that can verify"),
  opt("-w", "Match keys that can wrap"),
];

const partitionList = (
  name: string,
  what: string,
  attrs: Fig.Option[],
  extra: Fig.Option[] = []
): Fig.Subcommand => ({
  name,
  description: `Set the partition list of ${what}`,
  options: [
    ...attrs,
    {
      ...opt(
        "-S",
        "Comma-separated list of allowed partition IDs",
        "partition-list"
      ),
      isRequired: true,
    },
    {
      ...opt(
        "-k",
        "Keychain password (insecure; omit it to be prompted)",
        "password"
      ),
      deprecated: true,
    },
    ...extra,
  ],
  args: keychain,
});

const addPassword = (
  name: string,
  description: string,
  attrs: Attr[],
  extra: Fig.Option[] = []
): Fig.Subcommand => ({
  name,
  description,
  options: [
    help,
    ...specify(attrs),
    ...extra,
    opt("-w", "Password to add (insecure; put -w last to be prompted)", {
      name: "password",
      isOptional: true,
    }),
    opt("-X", "Password data to add as a hexadecimal string", "hex"),
    ...access("item"),
    opt("-U", "Update the item if it already exists"),
  ],
  args: keychain,
});

const deleteCertificate = (
  name: string,
  description: string,
  what: string
): Fig.Subcommand => ({
  name,
  description,
  options: [
    help,
    opt("-c", "Specify the certificate by its common name", "name"),
    opt("-Z", "Specify the certificate by its SHA-256 (or SHA-1) hash", "hash"),
    opt("-t", `Also delete user trust settings for this ${what}`),
  ],
  args: keychains,
});

const preferenceCommand = (
  name: string,
  description: string,
  set: string,
  args: Fig.Arg
): Fig.Subcommand => ({
  name,
  description,
  options: [help, domain, opt("-s", set)],
  args,
});

const identityKeyUsage = opt("-u", "Key usage (add values to combine)", {
  name: "keyUsage",
  suggestions: choices([
    ["0", "All key usages (default)"],
    ["1", "Encryption only"],
    ["2", "Decryption only"],
    ["4", "Signing only"],
    ["8", "Signature verification only"],
    ["16", "Signing with message recovery only"],
    ["32", "Signature verification with message recovery only"],
    ["64", "Key wrapping only"],
    ["128", "Key unwrapping only"],
    ["256", "Key derivation only"],
  ]),
});

const formats = [
  "openssl",
  "openssh1",
  "openssh2",
  "bsafe",
  "raw",
  "pkcs7",
  "pkcs8",
  "pkcs12",
  "netscape",
  "x509",
  "pemseq",
];

const passphrase = opt(
  "-P",
  "Wrapping passphrase (insecure; default is a secure GUI prompt)",
  "passphrase"
);

const trustPolicies = [
  "ssl",
  "smime",
  "codeSign",
  "IPSec",
  "basic",
  "swUpdate",
  "pkgSign",
  "eap",
  "macappstore",
  "appleID",
  "timestamping",
];

const adminTrust = (verb: string) =>
  opt("-d", `${verb} admin trust settings (default is user)`);
const systemTrust = (verb: string) =>
  opt("-s", `${verb} system trust settings (default is user)`);

const cmsModes: [string, string][] = [
  ["-C", "Create a CMS encrypted message"],
  ["-D", "Decode a CMS message"],
  ["-E", "Create a CMS enveloped message"],
  ["-S", "Create a CMS signed message"],
];

const translocate = (name: string, description: string): Fig.Subcommand => ({
  name,
  description,
  args: file("path"),
});

const commands: Fig.Subcommand[] = [
  preferenceCommand(
    "list-keychains",
    "Display or manipulate the keychain search list",
    "Set the search list to the specified keychains",
    keychains
  ),
  { name: "list-smartcards", description: "Display available smartcards" },
  preferenceCommand(
    "default-keychain",
    "Display or set the default keychain",
    "Set the default keychain (unset it if none is given)",
    keychain
  ),
  preferenceCommand(
    "login-keychain",
    "Display or set the login keychain",
    "Set the login keychain (unset it if none is given)",
    keychain
  ),
  {
    name: "create-keychain",
    description: "Create keychains and add them to the search list",
    options: [
      help,
      opt("-p", "Password for the new keychains (insecure)", "password"),
      opt("-P", "Prompt for a password using the SecurityAgent"),
    ],
    args: { name: "keychain", isOptional: true, isVariadic: true },
  },
  {
    name: "delete-keychain",
    description: "Delete keychains and remove them from the search list",
    options: [help],
    args: keychains,
  },
  {
    name: "lock-keychain",
    description: "Lock the specified keychain (default: the default keychain)",
    options: [help, opt("-a", "Lock all keychains")],
    args: keychain,
  },
  {
    name: "unlock-keychain",
    description:
      "Unlock the specified keychain (default: the default keychain)",
    options: [
      help,
      opt("-p", "Password to unlock the keychain (insecure)", "password"),
      opt("-u", "Do not use the password"),
    ],
    args: keychain,
  },
  {
    name: "set-keychain-settings",
    description: "Set settings for a keychain",
    options: [
      help,
      opt("-l", "Lock keychain when the system sleeps"),
      opt("-u", "Lock keychain after the timeout interval"),
      opt("-t", "Timeout in seconds (omit for no timeout)", "timeout"),
    ],
    args: keychain,
  },
  {
    name: "set-keychain-password",
    description: "Set password for a keychain",
    options: [
      help,
      opt("-o", "Old keychain password (insecure; prompts if omitted)", "old"),
      opt("-p", "New keychain password (insecure; prompts if omitted)", "new"),
    ],
    args: keychain,
  },
  {
    name: "show-keychain-info",
    description: "Show the settings for keychain",
    options: [{ ...opt("-s", "Show the keychain salt"), hidden: true }],
    args: keychain,
  },
  {
    name: "dump-keychain",
    description: "Dump the contents of one or more keychains",
    options: [
      help,
      opt("-a", "Dump access control list of items"),
      opt("-d", "Dump (decrypted) data of items"),
      opt("-i", "Interactive access control list editing mode"),
      opt("-r", "Dump the raw (encrypted) data of items"),
      { ...opt("-o", "Write the dump to a file", file("file")), hidden: true },
    ],
    args: keychains,
  },
  {
    name: "create-keypair",
    description: "Create an asymmetric key pair",
    options: [
      help,
      opt("-a", "Algorithm (default rsa)", {
        name: "alg",
        suggestions: ["rsa", "dh", "dsa", "fee"],
      }),
      opt("-s", "Key size in bits (default 512)", "size"),
      opt(
        "-f",
        'Make the key valid from this date (e.g. "13/11/10 3:30pm")',
        "date"
      ),
      opt("-t", "Make the key valid to this date", "date"),
      opt("-d", "Make the key valid for this many days from today", "days"),
      keychainOption("Use this keychain rather than the default"),
      ...access("key"),
      { ...opt("-H", "Print the public key hash attribute"), hidden: true },
    ],
    args: { name: "description", isOptional: true },
  },
  addPassword(
    "add-generic-password",
    "Add a generic password item",
    genericAttrs,
    [
      {
        ...opt("-p", "Password to add (legacy, same as -w)", "password"),
        deprecated: true,
      },
    ]
  ),
  addPassword(
    "add-internet-password",
    "Add an internet password item",
    internetAttrs
  ),
  {
    name: "add-certificates",
    description: "Add certificates (DER-encoded X509 files) to a keychain",
    options: [
      help,
      keychainOption("Use this keychain rather than the default keychain"),
    ],
    args: { ...file("file"), isVariadic: true },
  },
  {
    name: "find-generic-password",
    description: "Find a generic password item",
    options: [help, ...match(genericAttrs), ...showPassword],
    args: keychains,
  },
  {
    name: "delete-generic-password",
    description: "Delete a generic password item",
    options: [help, ...match(genericAttrs)],
    args: keychains,
  },
  partitionList(
    "set-generic-password-partition-list",
    "a generic password item",
    match(genericAttrs),
    [
      {
        ...opt("-A", "Allow any application to access the item"),
        hidden: true,
      },
    ]
  ),
  {
    name: "find-internet-password",
    description: "Find an internet password item",
    options: [help, ...match(internetAttrs), ...showPassword],
    args: keychains,
  },
  {
    name: "delete-internet-password",
    description: "Delete an internet password item",
    options: [help, ...match(internetAttrs)],
    args: keychains,
  },
  partitionList(
    "set-internet-password-partition-list",
    "an internet password item",
    match(internetAttrs)
  ),
  {
    name: "find-key",
    description: "Find keys in the keychain",
    options: keyAttrs,
    args: keychains,
  },
  partitionList("set-key-partition-list", "a key", keyAttrs),
  {
    name: "find-certificate",
    description: "Find a certificate item",
    options: [
      help,
      opt("-a", "Find all matching certificates, not just the first one"),
      opt("-c", "Match on name", "name"),
      opt("-e", "Match on email address", "emailAddress"),
      opt("-m", "Show the email addresses in the certificate"),
      opt("-p", "Output certificate in PEM format"),
      opt("-Z", "Print SHA-256 (and SHA-1) hash of the certificate"),
    ],
    args: keychains,
  },
  {
    name: "find-identity",
    description: "Find an identity (certificate + private key)",
    options: [
      help,
      {
        ...opt("-p", "Policy to evaluate", {
          name: "policy",
          suggestions: [
            "basic",
            "ssl-client",
            "ssl-server",
            "smime",
            "eap",
            "ipsec",
            "ichat",
            "codesigning",
            "sys-default",
            "sys-kerberos-kdc",
            "macappstore",
            "appleID",
          ],
        }),
        isRepeatable: true,
      },
      opt(
        "-s",
        "Policy-specific string (e.g. DNS hostname for SSL, email for S/MIME)",
        "string"
      ),
      opt("-v", "Show valid identities only"),
    ],
    args: keychains,
  },
  deleteCertificate(
    "delete-certificate",
    "Delete a certificate from a keychain",
    "certificate"
  ),
  deleteCertificate(
    "delete-identity",
    "Delete an identity (certificate + private key) from a keychain",
    "identity certificate"
  ),
  {
    name: "set-identity-preference",
    description: "Set the preferred identity to use for a service",
    options: [
      help,
      opt("-n", "Specify no identity (clears the preference for the service)"),
      opt(
        "-c",
        "Specify identity by common name of the certificate",
        "identity"
      ),
      opt(
        "-s",
        "Service (URL, RFC822 email address, DNS host or other name)",
        "service"
      ),
      identityKeyUsage,
      opt(
        "-Z",
        "Specify identity by SHA-256 (or SHA-1) hash of certificate",
        "hash"
      ),
    ],
    args: keychains,
  },
  {
    name: "get-identity-preference",
    description: "Get the preferred identity to use for a service",
    options: [
      help,
      opt(
        "-s",
        "Service (URL, RFC822 email address, DNS host or other name)",
        "service"
      ),
      identityKeyUsage,
      opt("-p", "Output identity certificate in PEM format"),
      opt("-c", "Print common name of the preferred identity certificate"),
      opt(
        "-Z",
        "Print SHA-256 (and SHA-1) hash of the preferred identity certificate"
      ),
    ],
  },
  {
    name: "create-db",
    description: "Create a db using the DL",
    options: [
      help,
      opt("-a", "Turn off autocommit"),
      opt("-g", "Use the AppleDL (default) or AppleCspDL", {
        name: "guid",
        suggestions: ["dl", "cspdl"],
      }),
      opt("-m", "Set the file permissions of the created db", "mode"),
      opt("-o", "Force using openparams argument"),
      opt("-0", "Force using version 0 openparams"),
    ],
    args: { name: "name", isOptional: true },
  },
  {
    name: "export",
    description: "Export items from a keychain",
    options: [
      help,
      keychainOption("Keychain to export items from"),
      opt("-t", "Type of items to export (default: all)", {
        name: "type",
        suggestions: [
          "certs",
          "allKeys",
          "pubKeys",
          "privKeys",
          "identities",
          "all",
        ],
      }),
      opt("-f", "Format (default: pemseq for several items, openssl for one)", {
        name: "format",
        suggestions: formats,
      }),
      opt("-w", "Wrap private keys"),
      opt("-p", "PEM encode the output"),
      passphrase,
      opt("-o", "Output file (default: stdout)", file("outfile")),
    ],
  },
  {
    name: "import",
    description: "Import items into a keychain",
    args: file("inputfile"),
    options: [
      help,
      keychainOption("Target keychain to import into"),
      opt("-t", "Type of items to import", {
        name: "type",
        suggestions: ["pub", "priv", "session", "cert", "agg"],
      }),
      opt("-f", "Format of the input", {
        name: "format",
        suggestions: formats,
      }),
      opt("-w", "Private keys are wrapped and must be unwrapped on import"),
      opt("-x", "Private keys are non-extractable after being imported"),
      passphrase,
      {
        name: "-a",
        description: "Extended attribute name and value (keys only)",
        isRepeatable: true,
        args: [{ name: "attrName" }, { name: "attrValue" }],
      },
      ...access("key"),
    ],
  },
  {
    name: "export-smartcard",
    description: "Export or display items from a smartcard",
    options: [
      help,
      opt(
        "-i",
        "Smartcard ID (see list-smartcards; default: all smartcards)",
        "id"
      ),
      {
        ...opt("-t", "Type of items (default: all)", {
          name: "type",
          suggestions: ["certs", "privKeys", "identities", "all"],
        }),
        exclusiveOn: ["-e"],
      },
      {
        ...opt("-e", "Export certificates and public keys to this path", {
          name: "exportPath",
          template: "folders",
        }),
        exclusiveOn: ["-t"],
      },
    ],
  },
  {
    name: "cms",
    description: "Encode or decode CMS messages",
    options: [
      ...cmsModes.map(([name, description]) => ({
        name,
        description,
        exclusiveOn: cmsModes.map(([mode]) => mode).filter((m) => m !== name),
      })),
      { ...opt("-O", "Create a certs-only CMS message"), hidden: true },
      opt("-c", "Use this detached content file (decoding)", file("content")),
      opt(
        "-h",
        "Generate email headers with info about the CMS message (decoding)",
        "level"
      ),
      opt("-n", "Suppress output of content (decoding)"),
      opt(
        "-r",
        "Recipients: certificate nicknames or email addresses (encoding)",
        "id,..."
      ),
      opt("-G", "Include a signing time attribute"),
      opt("-H", "Hash algorithm (default: SHA1)", {
        name: "hash",
        suggestions: [
          "MD2",
          "MD4",
          "MD5",
          "SHA1",
          "SHA256",
          "SHA384",
          "SHA512",
        ],
      }),
      opt("-N", "Use the certificate with this nickname for signing", "nick"),
      opt("-P", "Include a SMIMECapabilities attribute"),
      opt("-T", "Do not include content in the CMS message"),
      opt(
        "-Y",
        'Include an EncryptionKeyPreference attribute with this certificate ("NONE" to omit)',
        "nick"
      ),
      opt("-Z", "Find a certificate by subject key ID", "hash"),
      {
        ...opt("-t", "Add a timestamp from this TSA URL when signing", "url"),
        hidden: true,
      },
      opt("-e", "Envelope file (valid with -D or -E)", file("envelope")),
      keychainOption("Keychain to use"),
      opt("-i", "Input file (default: stdin)", file("infile")),
      opt("-o", "Output file (default: stdout)", file("outfile")),
      opt("-p", "Key db password (insecure; default: prompt)", "password"),
      opt("-s", "Pass data a single byte at a time to CMS"),
      opt("-u", "Certificate usage (default: certUsageEmailSigner)", {
        name: "certusage",
        suggestions: choices([
          ["0", "certUsageSSLClient"],
          ["1", "certUsageSSLServer"],
          ["2", "certUsageSSLServerWithStepUp"],
          ["3", "certUsageSSLCA"],
          ["4", "certUsageEmailSigner"],
          ["5", "certUsageEmailRecipient"],
          ["6", "certUsageObjectSigner"],
          ["7", "certUsageUserCertImport"],
          ["8", "certUsageVerifyCA"],
          ["9", "certUsageProtectedObjectSigner"],
          ["10", "certUsageStatusResponder"],
          ["11", "certUsageAnyCA"],
        ]),
      }),
      opt("-v", "Print debugging information"),
    ],
  },
  {
    name: "install-mds",
    description: "Install (or re-install) the MDS database",
  },
  {
    name: "add-trusted-cert",
    description: "Add trusted certificate(s)",
    options: [
      help,
      opt("-d", "Add to admin cert store (default is user)"),
      opt("-r", "Result type (default: trustRoot)", {
        name: "resultType",
        suggestions: ["trustRoot", "trustAsRoot", "deny", "unspecified"],
      }),
      {
        ...opt("-p", "Policy constraint", {
          name: "policy",
          suggestions: trustPolicies,
        }),
        isRepeatable: true,
      },
      opt("-a", "Application constraint", file("appPath")),
      opt("-s", "Policy-specific string", "policyString"),
      opt("-e", "Allowed error (or an integer)", {
        name: "allowedError",
        suggestions: ["certExpired", "hostnameMismatch"],
      }),
      opt("-u", "Key usage (add values to combine, except -1)", {
        name: "keyUsage",
        suggestions: choices([
          ["-1", "Any"],
          ["1", "Sign"],
          ["2", "Encrypt/Decrypt data"],
          ["4", "Encrypt/Decrypt key"],
          ["8", "Sign certificate"],
          ["16", "Sign revocation"],
          ["32", "Key exchange"],
        ]),
      }),
      keychainOption("Keychain to which the cert is added"),
      opt(
        "-i",
        "Input trust settings file (default: user domain)",
        file("settingsFileIn")
      ),
      opt(
        "-o",
        "Output trust settings file (default: user domain)",
        file("settingsFileOut")
      ),
    ],
    args: { ...file("certFile"), isOptional: true },
  },
  {
    name: "remove-trusted-cert",
    description: "Remove trusted certificate(s)",
    options: [
      help,
      opt("-d", "Remove from admin cert store (default is user)"),
    ],
    args: file("certFile"),
  },
  {
    name: "dump-trust-settings",
    description: "Display contents of trust settings",
    options: [help, systemTrust("Display"), adminTrust("Display")],
  },
  {
    name: "user-trust-settings-enable",
    description: "Display or manipulate user-level trust settings",
    options: [
      help,
      {
        ...opt("-d", "Disable user-level trust settings"),
        exclusiveOn: ["-e"],
      },
      { ...opt("-e", "Enable user-level trust settings"), exclusiveOn: ["-d"] },
    ],
  },
  {
    name: "trust-settings-export",
    description: "Export trust settings",
    options: [help, systemTrust("Export"), adminTrust("Export")],
    args: file("settings_file"),
  },
  {
    name: "trust-settings-import",
    description: "Import trust settings",
    options: [help, adminTrust("Import")],
    args: file("settings_file"),
  },
  {
    name: "verify-cert",
    description: "Verify certificate(s)",
    options: [
      {
        ...opt("-c", "Certificate to verify, leaf first", file("certFile")),
        isRepeatable: true,
      },
      {
        ...opt("-r", "Root certificate", file("rootCertFile")),
        isRepeatable: true,
      },
      opt("-p", "Verify policy (default: basic)", {
        name: "policy",
        suggestions: trustPolicies,
      }),
      opt("-C", "Use client policy (default is server; ssl, IPSec, eap)"),
      opt(
        "-d",
        "Date to verify at, in GMT: YYYY-MM-DD-hh:mm:ss (time optional)",
        "date"
      ),
      {
        ...keychainOption("Keychain to search (default: search list)"),
        isRepeatable: true,
      },
      opt(
        "-n",
        "Name to verify (ssl, IPSec, smime); without a name, same as -N",
        {
          name: "name",
          isOptional: true,
        }
      ),
      opt("-N", "No keychain search list"),
      opt("-L", "Local certificates only (don't fetch missing CA certs)"),
      opt("-l", "Leaf cert is a CA"),
      {
        ...opt("-e", "Email address for smime policy (use -n)", "emailAddress"),
        deprecated: true,
      },
      {
        ...opt("-s", "SSL host name for ssl policy (use -n)", "sslHost"),
        deprecated: true,
      },
      opt("-q", "Quiet"),
      {
        ...opt("-R", "Revocation checking option", {
          name: "revCheckOption",
          suggestions: [
            { name: "ocsp", description: "Check revocation status using OCSP" },
            {
              name: "require",
              description:
                "Require a positive response for successful verification",
            },
            {
              name: "offline",
              description:
                "Consult cached responses only (no network requests)",
            },
            { name: "crl", description: "Use ocsp", deprecated: true },
            {
              name: "online",
              description: "Force an online revocation check",
              hidden: true,
            },
          ],
        }),
        isRepeatable: true,
      },
      opt("-P", "Output the constructed certificate chain in PEM format"),
      opt("-t", "Output certificate contents as text"),
      opt("-v", "Verbose output, including per-certificate trust results"),
    ],
    args: {
      name: "url",
      description:
        "Evaluate this server's certificate with the SSL server policy",
      isOptional: true,
    },
  },
  {
    name: "authorize",
    description: "Perform authorization operations",
    options: [
      opt("-u", "Allow user interaction"),
      opt("-c", "Use login name and prompt for password"),
      opt("-C", "Use given login name and prompt for password", "login"),
      opt("-x", "Do NOT share -c/-C explicit credentials"),
      opt("-p", "Allow returning partial rights"),
      opt("-d", "Destroy acquired rights"),
      opt("-P", "Pre-authorize rights only"),
      opt("-l", "Operate authorizations in least privileged mode"),
      opt("-i", "Internalize authref passed on stdin"),
      opt("-e", "Externalize authref to stdout"),
      opt(
        "-w",
        "Wait until stdout is closed (to read the authref from a pipe)"
      ),
      { ...opt("-E", "Don't extend rights"), hidden: true },
    ],
    args: { name: "right", isVariadic: true },
  },
  {
    name: "authorizationdb",
    description: "Make changes to the authorization policy database",
    subcommands: [
      {
        name: "read",
        description: "Print the definition of a right",
        args: { name: "right-name" },
      },
      {
        name: "remove",
        description: "Remove a right",
        args: { name: "right-name" },
      },
      {
        name: "write",
        description:
          "Set a right (reads a plist from stdin if no rule is given)",
        args: [
          { name: "right-name" },
          {
            name: "rule",
            description: "Allow, deny or a rule name",
            isOptional: true,
            suggestions: ["allow", "deny"],
          },
        ],
      },
      {
        name: "reset",
        description: "Reset the authorization database to the default state",
        args: {
          name: "data volume UUID",
          description: "Required when run from Recovery",
          isOptional: true,
        },
      },
    ],
  },
  {
    name: "execute-with-privileges",
    description: "Execute tool with privileges (forwards stdin to it)",
    args: { name: "program", isCommand: true },
  },
  {
    name: "leaks",
    description: "Run /usr/bin/leaks on this process",
    options: [
      opt("-cycles", 'Use a stricter algorithm ("man leaks" for details)'),
      opt("-nocontext", "Withhold hex dumps of the leaked memory"),
      opt("-nostacks", "Don't show stack traces of leaked memory"),
      opt("-exclude", "Ignore leaks called from this symbol", "symbol"),
    ],
  },
  {
    name: "error",
    description: "Display a descriptive message for the given error code(s)",
    args: {
      name: "error-code",
      description: "Decimal or hex, e.g. 1234 or 0x1234",
      isOptional: true,
      isVariadic: true,
    },
  },
  {
    name: "create-filevaultmaster-keychain",
    description:
      "Create a keychain containing a key pair for FileVault recovery use",
    options: [
      help,
      opt(
        "-p",
        "Password for the keychain (insecure; omit to be prompted)",
        "password"
      ),
      opt("-s", "Key size in bits (default 2048)", {
        name: "size",
        suggestions: ["1024", "2048", "4096"],
      }),
      { ...opt("-P", "Prompt for the password"), hidden: true },
    ],
    args: {
      name: "keychain name",
      description: "Created in ~/Library/Keychains/ by default",
      isOptional: true,
    },
  },
  {
    name: "smartcards",
    description: "Enable, disable or list disabled smartcard tokens",
    subcommands: [
      {
        name: "token",
        description: "Manage smartcard tokens",
        options: [
          opt("-l", "List disabled smartcard tokens"),
          opt("-e", "Enable the specified token", "token"),
          opt("-d", "Disable the specified token", "token"),
        ],
      },
    ],
  },
  translocate(
    "translocate-policy-check",
    "Check whether a path would be translocated"
  ),
  translocate(
    "translocate-status-check",
    "Check whether a path is translocated"
  ),
  translocate(
    "translocate-original-path",
    "Find the original path for a translocated path"
  ),
  {
    name: "requirement-evaluate",
    description: "Evaluate a requirement against a cert chain",
    args: [
      { name: "requirements" },
      {
        ...file("DER certificate file"),
        isOptional: true,
        isVariadic: true,
      },
    ],
  },
  {
    name: "filevault",
    description: "Handles FileVault specific settings and overrides",
    subcommands: [
      {
        name: "skip-sc-enforcement",
        description: "Skip or reset SmartCard enforcement (Apple silicon)",
        args: [
          {
            name: "data volume UUID",
            description: "From `diskutil apfs list`",
          },
          {
            name: "operation",
            suggestions: choices([
              ["set", "Skip SmartCard enforcement for the next boot"],
              ["reset", "Reset any SmartCard overrides"],
              ["status", "Show the current state of the SmartCard overrides"],
            ]),
          },
        ],
      },
    ],
  },
  {
    name: "platformsso",
    description: "Handles Platform SSO specific settings and overrides",
    subcommands: [
      {
        name: "bypass-login-policy",
        description:
          "Bypass the Platform SSO login policy (prompts for missing values)",
        options: [
          opt("-u", "User name", "user"),
          opt("-v", "APFS volume UUID (case insensitive)", "volumeUUID"),
        ],
      },
    ],
  },
];

const completionSpec: Fig.Spec = {
  name: "security",
  description: "Command line interface to keychains and Security framework",
  subcommands: [
    {
      name: "help",
      description: "Show all commands, or show usage for a command",
      args: {
        name: "command",
        isOptional: true,
        isVariadic: true,
        suggestions: commands.map(({ name }) => name as string),
      },
    },
    ...commands,
  ],
  options: [
    opt("-h", "Show all commands, or usage for the given commands"),
    opt("-i", "Run in interactive mode"),
    opt("-l", "Run /usr/bin/leaks -nocontext on itself before exiting"),
    opt(
      "-p",
      "Interactive mode with this prompt instead of security>",
      "prompt"
    ),
    opt("-q", "Be less verbose"),
    opt("-v", "Be more verbose"),
    {
      ...opt("-R", "Recovery mode: don't ask security-checksystem to run"),
      hidden: true,
    },
  ],
};

export default completionSpec;
