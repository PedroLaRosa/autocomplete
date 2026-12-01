// Auggie v1.2.3 (npm "latest" of @augmentcode/auggie, 2026-12-01). Source: `--help` on every
// subcommand (the commander tree under `cloud` walked recursively), plus the bundled parser in
// auggie-v2.mjs for `daemon`, `plugin`, hidden root flags and aliases (cosmos, models, tokens).
// Hidden cloud commands (pool, analytics, <resource> access, secret rename) walked with `cloud ... help <cmd>`.
// Not listed: removed top-level `login`/`logout` (now `auth login`/`auth logout`).
// No model suggestions: `auggie model list --json` needs auth and a full boot, too slow for a generator.

const tools = ["read", "bash", "edit", "write", "grep", "find", "ls"];
const logLevels = ["error", "warn", "info", "debug"];

const help: Fig.Option = {
  name: ["-h", "--help"],
  description: "Show help",
  isPersistent: true,
};

const discoverWorkspaces: Fig.Option = {
  name: "--discover-workspaces",
  description:
    "Force git-repo discovery under a non-git workspace root; optional depth 1-5 (default 1)",
  requiresEquals: true,
  args: {
    name: "depth",
    isOptional: true,
    suggestions: ["1", "2", "3", "4", "5"],
  },
};

const noDiscoverWorkspaces: Fig.Option = {
  name: "--no-discover-workspaces",
  description: "Disable git-repo auto-discovery entirely",
};

const addWorkspace: Fig.Option = {
  name: "--add-workspace",
  description: "Additional workspace folder to index",
  isRepeatable: true,
  args: { name: "path", template: "folders" },
};

const allowIndexing: Fig.Option = {
  name: "--allow-indexing",
  description:
    "Allow indexing for the workspace and skip the confirmation prompt (persisted to the allowlist)",
};

const sessionDir: Fig.Option = {
  name: "--session-dir",
  description: "Directory to look up sessions in",
  args: { name: "dir", template: "folders" },
};

const settingsScope = (verb: string): Fig.Option[] => [
  {
    name: "--project",
    description: `${verb} project settings (.augment/settings.json)`,
    exclusiveOn: ["--local"],
  },
  {
    name: "--local",
    description: `${verb} local settings (.augment/settings.local.json)`,
    exclusiveOn: ["--project"],
  },
];

const replace: Fig.Option = {
  name: ["-r", "--replace"],
  description: "Overwrite an existing entry without prompting",
};

const packageSource: Fig.Arg = {
  name: "source",
  description: "Package source: npm:<pkg>, git:<repo>, a URL or a local path",
  template: "folders",
};

const filesystems: Fig.Suggestion[] = [
  { name: "user", description: "Personal filesystem" },
  { name: "org", description: "Organization filesystem" },
  { name: "space", description: "Space filesystem (needs --space-id)" },
];

const json: Fig.Option = { name: "--json", description: "Output as JSON" };
const bundleFile = (what: string): Fig.Option => ({
  name: ["-f", "--file"],
  description: `Path to the ${what} file`,
  args: { name: "file", template: "filepaths" },
});
const filesystemId: Fig.Option = {
  name: "--filesystem-id",
  description:
    'Filesystem short name: "user", "org", or "space" (default: "user")',
  args: { name: "id", suggestions: filesystems },
};
const vfsSpaceId: Fig.Option = {
  name: "--space-id",
  description:
    'Cosmos Space ID (required when --filesystem-id=space; "default" for implicit Default space)',
  args: { name: "id" },
};
const force: Fig.Option = {
  name: "--force",
  description: "Skip confirmation prompt",
};
const overwrite: Fig.Option = {
  name: "--force",
  description: "Overwrite the output file if it already exists",
};
const yes: Fig.Option = {
  name: ["-y", "--yes"],
  description: "Skip the confirmation prompt",
};
const expectedVersion: Fig.Option = {
  name: "--expected-version",
  description: "Expected current version (optimistic concurrency)",
  args: { name: "version" },
};
const defaultScope: Fig.Option = {
  name: "--scope",
  description: 'Target scope: personal (default) or team (default: "personal")',
  args: { name: "scope", suggestions: ["personal", "team"] },
};
const templateOutput: Fig.Option = {
  name: ["-o", "--output"],
  description: "Write the bundle template to a file",
  args: { name: "file", template: "filepaths" },
};
const resourceVersion: Fig.Option = {
  name: "--resource-version",
  description: "Export a specific historical version",
  args: { name: "n" },
};
const fileId: Fig.Option = {
  name: "--file-id",
  description: "Durable VFS file ID or /files URL (instead of path)",
  args: { name: "id-or-url" },
};
const syncDir: Fig.Option = {
  name: "--dir",
  description:
    "Local sync directory (local use only; cloud sessions use $AUGMENT_VFS_DIR/<filesystem-id>)",
  args: { name: "path", template: "folders" },
};
const reconcileForce: Fig.Option = {
  name: "--force",
  description:
    "Required: acknowledge that reconciliation may delete local or remote files",
};
const userTenant = ["user", "tenant"];
const scopeFilter: Fig.Option = {
  name: "--scope",
  description: 'Filter by scope: user, tenant, or all (default: "all")',
  args: { name: "scope", suggestions: [...userTenant, "all"] },
};
const scopeQuery: Fig.Option = {
  name: "--scope",
  description:
    "Scope to query (user or tenant); required if the name exists in both",
  args: { name: "scope", suggestions: userTenant },
};
const scopeLookup: Fig.Option = {
  name: "--scope",
  description: "Restrict lookup to a specific scope: user or tenant",
  args: { name: "scope", suggestions: userTenant },
};
const scopeTarget: Fig.Option = {
  name: "--scope",
  description: "Target scope: user (default) or tenant",
  args: { name: "scope", suggestions: userTenant },
};
const includeShared: Fig.Option = {
  name: "--include-shared",
  description:
    "Include sessions shared with you via OLAC. Default: only your own sessions",
};
const versionsLimit: Fig.Option = {
  name: "--limit",
  description: 'Maximum number of versions to return (default: "50")',
  args: { name: "n" },
};
const tunnelAgent: Fig.Option = {
  name: "--agent",
  description: "Parent agent id (defaults to AUGMENT_SOURCE_AGENT_ID)",
  args: { name: "id" },
};

// Not persistent: cloud, session, mcp and install/remove/update/list reject these
// as unknown options; daemon re-declares the three it accepts
const augmentCacheDir: Fig.Option = {
  name: "--augment-cache-dir",
  description:
    "Root config/cache directory (default: ~/.augment); relocates the whole config root",
  args: { name: "dir", template: "folders" },
};
const logFile: Fig.Option = {
  name: "--log-file",
  description: "Path to log file (defaults to a temp file)",
  args: { name: "path", template: "filepaths" },
};
const logLevel: Fig.Option = {
  name: "--log-level",
  description: "Log level (default: info)",
  args: { name: "level", suggestions: logLevels },
};

const requestJson = (description: string): Fig.Option => ({
  name: "--request-json",
  description,
  args: { name: "json" },
});
const tagList: Fig.Subcommand = {
  name: "list",
  description:
    "List observed cost or outcome analytics tags (JSON response on stdout)",
  options: [
    requestJson("Inline JSON body for ListTagsRequest (see examples below)"),
  ],
};
const usageSessions: Fig.Subcommand = {
  name: "sessions",
  description:
    "List sessions behind an outcome analytics cohort (JSON response on stdout)",
  options: [
    requestJson(
      'Inline JSON body for GetSessionAnalyticsRequest. Supports filters, include_cost_metrics, page_size, and page_token. Example: \'{"date_range":{"start_date":"2026-06-01T00:00:00Z","end_date":"2026-06-14T00:00:00Z"},"filters":{"names":["merged_pr"]},"include_cost_metrics":true}\''
    ),
  ],
};
const usageSession: Fig.Subcommand = {
  name: "session",
  description:
    "Show outcomes and attributed usage for one session (JSON response on stdout)",
  options: [
    requestJson(
      "Inline JSON body for GetSessionAnalyticsRequest. The positional session id is used as agent_id if omitted"
    ),
  ],
  args: { name: "session-id" },
};

// Hidden `access` group that the CLI registers under several resources
const principal = (verb: string, prep: string): Fig.Option[] => [
  {
    name: "--email",
    description: `Email address to ${verb.toLowerCase()} access ${prep}`,
    args: { name: "email" },
  },
  {
    name: "--user-id",
    description: `User ID to ${verb.toLowerCase()} access ${prep}`,
    args: { name: "user-id" },
  },
  {
    name: "--tenant",
    description: `${verb} access ${prep} all users in the current tenant`,
  },
  {
    name: "--group",
    description: `Group name or ID to ${verb.toLowerCase()} access ${prep} (names require tenant admin)`,
    args: { name: "name-or-id" },
  },
  {
    name: "--service-account",
    description: `Service account name or ID to ${verb.toLowerCase()} access ${prep} (names require tenant admin)`,
    args: { name: "name-or-id" },
  },
];
const accessJson: Fig.Option = { name: "--json", description: "Output JSON" };
const grantRole: Fig.Option = {
  name: "--role",
  description: "Role to grant (validated server-side)",
  args: { name: "role" },
};
const access = (
  label: string,
  id: string,
  extra: Fig.Option[] = [],
  role = grantRole
): Fig.Subcommand => ({
  name: "access",
  description: `Manage ${label} access bindings`,
  hidden: true,
  subcommands: [
    {
      name: "list",
      description: `List ${label} access bindings`,
      options: [accessJson, ...extra],
      args: { name: id },
    },
    {
      name: "grant",
      description: `Grant or change ${label} access for a user, group, service account, or the current tenant`,
      options: [...principal("Grant", "to"), role, accessJson, ...extra],
      args: { name: id },
    },
    {
      name: "revoke",
      description: `Revoke ${label} access for a user, group, service account, or the current tenant`,
      options: [...principal("Revoke", "from"), accessJson, ...extra],
      args: { name: id },
    },
  ],
});

const pool: Fig.Subcommand = {
  name: "pool",
  description: "Inspect and manage daemon pools",
  hidden: true,
  subcommands: [
    { name: "list", description: "List daemon pools visible to you" },
    {
      name: "status",
      description: "Show daemon-level status for a daemon pool",
      args: { name: "pool-id" },
    },
    {
      name: "create",
      description: "Create a new daemon pool",
      options: [
        {
          name: "--name",
          description: "Display name for the pool",
          args: { name: "name" },
        },
        {
          name: "--description",
          description: "Optional description",
          args: { name: "text" },
        },
        {
          name: "--visibility",
          description: "Pool visibility (tenant|user). Defaults to user",
          args: { name: "visibility", suggestions: ["tenant", "user"] },
        },
        {
          name: "--connector-user-id",
          description:
            "Advanced: user ID allowed to attach daemon capacity to the pool",
          args: { name: "user-id" },
        },
        {
          name: "--connector-service-account",
          description:
            "Service account name allowed to attach daemon capacity to the pool",
          args: { name: "name" },
        },
      ],
    },
    {
      name: "delete",
      description: "Soft-delete a daemon pool",
      options: [{ name: "--yes", description: "Skip confirmation prompt" }],
      args: { name: "pool-id" },
    },
    {
      name: "init",
      description:
        "Create a new daemon pool bundle template with shared workspace isolation",
      options: [
        {
          name: "--name",
          description: "Display name for the pool",
          args: { name: "name" },
        },
        templateOutput,
        overwrite,
      ],
    },
    {
      name: "export",
      description: "Export a daemon pool to a local bundle file",
      options: [
        {
          name: ["-o", "--output"],
          description: "Write the daemon pool bundle to a file",
          args: { name: "file", template: "filepaths" },
        },
        overwrite,
      ],
      args: { name: "pool-id" },
    },
    {
      name: "apply",
      description: "Create or update a daemon pool from a local bundle file",
      options: [
        bundleFile("daemon pool bundle"),
        {
          name: "--dry-run",
          description: "Preview changes without mutating remote or local state",
        },
        {
          name: "--force",
          description:
            "Apply a destructive change to shared isolation without prompting",
        },
      ],
    },
    access("daemon-pool", "pool-id"),
  ],
};

const analytics: Fig.Subcommand = {
  name: "analytics",
  description: "Poseidon analytics commands (experimental)",
  hidden: true,
  subcommands: [
    {
      name: "record",
      description:
        "Record a Poseidon analytics event (one PoseidonAnalyticsEvent per invocation)",
      options: [
        {
          name: "--event-json",
          description: "Inline JSON body for a single PoseidonAnalyticsEvent",
          args: { name: "json" },
        },
        {
          name: "--file",
          description: "Read the PoseidonAnalyticsEvent JSON body from a file",
          args: { name: "path", template: "filepaths" },
        },
      ],
    },
    {
      name: "cost",
      description:
        "Fetch cost analytics for the authenticated user (JSON response on stdout)",
      options: [
        requestJson(
          "Inline JSON body for GetCostAnalyticsRequest (V1) or GetCostAnalyticsV2Request (V2, via --version 2)"
        ),
        {
          name: "--version",
          description:
            'API version to call: "1" (default) or "2" (session-tag grouping model)',
          args: { name: "n", suggestions: ["1", "2"] },
          hidden: true,
        },
      ],
    },
    { ...tagList, name: "tags" },
    usageSessions,
    usageSession,
    {
      name: "outcome",
      description:
        "Fetch outcome analytics for the authenticated tenant (JSON response on stdout)",
      options: [requestJson("Inline JSON body for GetOutcomeAnalyticsRequest")],
    },
  ],
};

const cloud: Fig.Subcommand = {
  name: "cloud",
  description:
    "Manage Augment cloud agents, environments, sandbox providers, secrets, and related resources",
  subcommands: [
    {
      name: "secret",
      description: "Manage cloud agent secrets",
      subcommands: [
        {
          name: "list",
          description: "List secrets accessible in this tenant (metadata only)",
          options: [
            scopeFilter,
            {
              name: "--tag",
              description: "Filter by tag (repeatable; all tags must match)",
              args: { name: "key=value" },
              isRepeatable: true,
            },
            json,
            {
              name: "--space",
              description:
                "Filter user secrets by applicability in this active Space; use 'default' for Default",
              args: { name: "name-or-id" },
            },
          ],
        },
        {
          name: "get",
          description: "Get secret metadata (values are write-only)",
          options: [
            scopeQuery,
            {
              name: "--json",
              description: "Output as JSON (value is always null)",
            },
          ],
          args: { name: "name" },
        },
        {
          name: "set",
          description: "Create or update a secret",
          options: [
            {
              name: "--scope",
              description:
                "Target scope: user or tenant (default: tenant for space/org applicability, otherwise user)",
              args: { name: "scope", suggestions: ["user", "tenant"] },
            },
            {
              name: "--value",
              description:
                "Secret value (avoid; leaves value in shell history)",
              args: { name: "value" },
            },
            {
              name: "--from-file",
              description: "Read secret value from a file (verbatim)",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--from-stdin",
              description: "Read secret value from stdin",
            },
            {
              name: "--description",
              description: "Human-readable description",
              args: { name: "text" },
            },
            {
              name: "--tag",
              description: "Tag to attach (repeatable)",
              args: { name: "key=value" },
              isRepeatable: true,
            },
            expectedVersion,
            {
              name: "--space",
              description:
                "Target a Space by name or verified ID (repeatable; replaces membership; 'default' selects Default; omit the value source to update membership only)",
              args: { name: "name-or-id" },
              isRepeatable: true,
            },
            {
              name: "--applicability",
              description:
                "Where agents can use the secret: personal, space, or org",
              args: {
                name: "applicability",
                suggestions: ["personal", "space", "org"],
              },
            },
          ],
          args: { name: "name" },
        },
        {
          name: "delete",
          description: "Delete a secret",
          options: [scopeLookup, yes, expectedVersion],
          args: { name: "name" },
        },
        {
          name: "migrate",
          description: "Copy or move a secret between user and tenant scopes",
          options: [
            {
              name: "--from",
              description: "Source scope: user or tenant",
              args: { name: "scope", suggestions: ["user", "tenant"] },
            },
            {
              name: "--to",
              description: "Destination scope: user or tenant",
              args: { name: "scope", suggestions: ["user", "tenant"] },
            },
            {
              name: "--move",
              description: "Delete the source after a successful copy",
            },
            {
              name: ["-y", "--yes"],
              description:
                "Skip the confirmation prompt (required for --move on non-TTY)",
            },
          ],
          args: { name: "name" },
        },
        {
          name: "import",
          description: "Bulk-import secrets from a .env, JSON, or CSV file",
          options: [
            {
              name: "--format",
              description:
                "File format: env, json, csv (auto-detected from extension if omitted)",
              args: { name: "format", suggestions: ["env", "json", "csv"] },
            },
            scopeTarget,
            {
              name: "--tag",
              description: "Tag to apply to all imported secrets (repeatable)",
              args: { name: "key=value" },
              isRepeatable: true,
            },
            {
              name: "--dry-run",
              description: "Parse and validate without creating secrets",
            },
            {
              name: "--continue-on-error",
              description: "Continue importing even if individual secrets fail",
            },
          ],
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "rename",
          description:
            "Rename a secret by its stable identity (grants follow the secret)",
          hidden: true,
          options: [scopeLookup],
          args: [{ name: "name" }, { name: "new-name" }],
        },
        access("secret", "name", [scopeLookup]),
      ],
    },
    {
      name: "trigger",
      description: "Manage cloud triggers",
      subcommands: [
        {
          name: "list",
          description: "List cloud triggers",
          options: [
            {
              name: "--expert-id",
              description: "Only list triggers attached to this expert",
              args: { name: "expert-id" },
            },
            { name: "--json", description: "Output triggers as JSON" },
          ],
        },
        {
          name: "get",
          description: "Get a cloud trigger by ID",
          options: [
            { name: "--json", description: "Output the trigger as JSON" },
          ],
          args: { name: "trigger-id" },
        },
        {
          name: "delete",
          description: "Delete a cloud trigger",
          options: [force],
          args: { name: "trigger-id" },
        },
        {
          name: "enable",
          description:
            "Enable a cloud trigger (resume firing without recreating it)",
          args: { name: "trigger-id" },
        },
        {
          name: "disable",
          description:
            "Disable a cloud trigger (pause firing without deleting it)",
          args: { name: "trigger-id" },
        },
      ],
    },
    {
      name: "space",
      description: "Manage tenant spaces for experts",
      subcommands: [
        { name: "list", description: "List tenant spaces", options: [json] },
        {
          name: "create",
          description: "Create a new tenant space",
          options: [json],
          args: { name: "name" },
        },
        {
          name: "delete",
          description:
            "Delete a tenant space (fails when any resource still references it)",
          options: [yes],
          args: { name: "name-or-id" },
        },
        {
          name: "rename",
          description: "Rename a tenant space (same id, new display name)",
          options: [json],
          args: [{ name: "name-or-id" }, { name: "new-name" }],
        },
        access("space", "space-id"),
      ],
    },
    {
      name: "project",
      description: "Manage projects",
      subcommands: [
        { name: "list", description: "List projects", options: [json] },
        {
          name: "get",
          description: "Get a project by ID",
          options: [json],
          args: { name: "project-id" },
        },
        {
          name: "create",
          description: "Create a new project",
          options: [
            {
              name: "--description",
              description: "Project description",
              args: { name: "description" },
            },
            json,
          ],
          args: { name: "name" },
        },
        {
          name: "delete",
          description:
            "Delete a project (removes membership records, not the agents)",
          options: [yes],
          args: { name: "project-id" },
        },
        {
          name: "add-agent",
          description: "Add an agent to a project",
          options: [json],
          args: [{ name: "project-id" }, { name: "agent-id" }],
        },
        {
          name: "remove-agent",
          description: "Remove an agent from a project",
          options: [json],
          args: [{ name: "project-id" }, { name: "agent-id" }],
        },
      ],
    },
    {
      name: "event",
      description: "Inspect captured cloud event history",
      subcommands: [
        {
          name: "list",
          description: "List captured cloud event history",
          options: [
            {
              name: "--limit",
              description: "Maximum number of events to list (default: 20)",
              args: { name: "number" },
            },
            {
              name: "--source",
              description:
                'Filter by event source (case-insensitive): github, linear, slack, teams, pagerduty, gitlab, azuredevops, jira, confluence, scheduled, custom (or "webhook" alias)',
              args: {
                name: "source",
                suggestions: [
                  "github",
                  "linear",
                  "slack",
                  "teams",
                  "pagerduty",
                  "gitlab",
                  "azuredevops",
                  "jira",
                  "confluence",
                  "scheduled",
                  "custom",
                  "webhook",
                ],
              },
            },
            {
              name: "--event-type",
              description: "Filter by event type",
              args: { name: "type" },
            },
            {
              name: "--payload-filter",
              description: "Filter by JSONLogic payload expression",
              args: { name: "jsonlogic" },
            },
            {
              name: "--page-token",
              description:
                "Opaque page token returned from a previous list call",
              args: { name: "token" },
            },
            {
              name: "--format",
              description: "Output format: text, json, or yaml (default: text)",
              args: { name: "format", suggestions: ["text", "json", "yaml"] },
            },
            {
              name: "--json",
              description: "Output raw JSON (shorthand for --format json)",
            },
            {
              name: "--since",
              description: "Show events received after this ISO-8601 date/time",
              args: { name: "date" },
            },
            {
              name: "--until",
              description:
                "Show events received before this ISO-8601 date/time",
              args: { name: "date" },
            },
            {
              name: ["-v", "--verbose"],
              description:
                "Include payload, tenantId, and userId in text output",
            },
          ],
        },
      ],
    },
    {
      name: "tag",
      description: "Manage outcome analytics tag dimensions",
      subcommands: [tagList],
    },
    {
      name: "usage",
      description: "Query outcome-attributed usage analytics",
      subcommands: [usageSessions, usageSession],
    },
    {
      name: "artifact",
      description: "Upload and manage hosted artifacts",
      subcommands: [
        {
          name: "upload",
          description: "Upload a file as a hosted artifact and print its URL",
          options: [
            {
              name: "--visibility",
              description:
                'Visibility scope: secret-url (default) or tenant (default: "secret-url")',
              args: {
                name: "visibility",
                suggestions: ["secret-url", "tenant"],
              },
            },
            {
              name: "--label",
              description: "Optional human-readable label",
              args: { name: "text" },
            },
            {
              name: "--media-type",
              description:
                "RFC 6838 media type (auto-detected from extension if omitted)",
              args: { name: "type" },
            },
          ],
          args: { name: "path", template: "filepaths" },
        },
        {
          name: "delete",
          description: "Delete a hosted artifact by canonical URL",
          options: [
            {
              name: "--from-stdin",
              description: "Read the canonical URL from stdin",
            },
          ],
          args: { name: "canonical_url", isOptional: true },
        },
      ],
    },
    {
      name: "session",
      description: "Manage cloud agent sessions",
      subcommands: [
        {
          name: "list",
          description: "List your cloud agents",
          options: [
            includeShared,
            {
              name: "--limit",
              description:
                "Maximum number of agents to list (default: 100, max: 500)",
              args: { name: "number" },
            },
            {
              name: "--space-id",
              description:
                "Filter sessions to a single Cosmos Space (default: all spaces)",
              args: { name: "spaceId" },
            },
            {
              name: "--search-query",
              description:
                "Filter sessions whose name matches this search query",
              args: { name: "text" },
            },
            {
              name: "--include-archived",
              description: "Include archived sessions in the results",
            },
            { name: "--json", description: "Output the session list as JSON" },
            {
              name: "--expert-id",
              description: "Only list sessions created from this expert ID",
              args: { name: "expertId" },
            },
            {
              name: "--expert",
              description:
                "Only list sessions created from this expert ID or name",
              args: { name: "id-or-name" },
            },
            {
              name: "--created-after",
              description:
                "Only list sessions created after this ISO-8601 date/datetime",
              args: { name: "date" },
            },
            {
              name: "--created-before",
              description:
                "Only list sessions created before this ISO-8601 date/datetime",
              args: { name: "date" },
            },
            {
              name: "--include-tenant-shared",
              description:
                "Include tenant-shared sessions visible to you (distinct from --include-shared, which covers OLAC-shared sessions)",
            },
            {
              name: "--default-space-only",
              description:
                'Only list sessions with no Space assignment (the tenant-wide "Default" space). Ignored when --space-id is set',
            },
          ],
        },
        {
          name: "get",
          description:
            "Show a cloud agent session's details and its worker (sub-agent) sessions",
          options: [
            {
              name: "--json",
              description: "Output the session and its workers as JSON",
            },
          ],
          args: { name: "agent-id" },
        },
        {
          name: "cost",
          description: "Show the cost and usage of a cloud agent session",
          options: [
            { name: "--json", description: "Output the usage as JSON" },
          ],
          args: { name: "agent-id" },
        },
        {
          name: "connect",
          description: "Attach to an existing cloud agent session by ID",
          options: [
            {
              name: "--workspace",
              description:
                "Workspace path (defaults to the git root or current directory)",
              args: { name: "path", template: "folders" },
            },
            {
              name: "--headless",
              description: "Run a long-lived non-interactive session",
            },
          ],
          args: [
            { name: "agent-id" },
            { name: "instruction", isOptional: true },
          ],
        },
        {
          name: "create",
          description: "Create a cloud agent session from an expert",
          options: [
            {
              name: "--expert",
              description: "Expert ID to create the agent from",
              args: { name: "expert-id" },
            },
            {
              name: "--name",
              description: "Optional name for the new agent",
              args: { name: "name" },
            },
            {
              name: "--message",
              description:
                "Optional initial user message to send to the agent after creation",
              args: { name: "text" },
            },
            {
              name: "--space-id",
              description:
                "Optional Cosmos Space ID to pin the new session to. The expert's own pinned space takes precedence server-side, so this is ignored when the target expert already has a pinned space. When omitted, the server falls back to the expert's pinned space",
              args: { name: "spaceId" },
            },
            {
              name: "--environment-type",
              description:
                "Route the new session to a connected daemon ('daemon') or a daemon pool ('pool') instead of the expert's default base-image environment. Requires --environment-id",
              args: { name: "daemon|pool", suggestions: ["daemon", "pool"] },
              dependsOn: ["--environment-id"],
            },
            {
              name: "--environment-id",
              description:
                "Target ID for --environment-type: the daemon VM id (for 'daemon') or the daemon pool id (for 'pool'). Requires --environment-type",
              args: { name: "id" },
              dependsOn: ["--environment-type"],
            },
          ],
        },
        {
          name: "delete",
          description: "Delete a cloud agent",
          options: [force],
          args: { name: "agent-id" },
        },
        {
          name: "rename",
          description: "Rename a cloud agent session",
          args: [{ name: "agent-id" }, { name: "new-name" }],
        },
        {
          name: "tag",
          description:
            "Upsert or delete a customer-defined analytics session tag on a cloud agent session (other existing tags are preserved)",
          options: [
            { name: "--key", description: "Tag key", args: { name: "key" } },
            {
              name: "--value",
              description: "Tag value (required unless --delete is set)",
              args: { name: "value" },
            },
            {
              name: "--delete",
              description:
                "Delete the tag with the given --key instead of setting it",
            },
          ],
          args: { name: "agent-id" },
        },
        {
          name: "archive",
          description: "Archive a cloud agent",
          args: { name: "agent-id" },
        },
        {
          name: "unarchive",
          description: "Unarchive a cloud agent",
          args: { name: "agent-id" },
        },
        {
          name: "pin",
          description: "Pin a cloud agent session to the sidebar",
          args: { name: "session-id" },
        },
        {
          name: "unpin",
          description: "Unpin a cloud agent session from the sidebar",
          args: { name: "session-id" },
        },
        {
          name: "list-pinned",
          description: "List your pinned cloud agent sessions",
        },
        {
          name: "sync",
          description:
            "Sync cloud agent sessions to local, resumable session files",
          options: [
            {
              name: "--since",
              description:
                "Only sync sessions created after this date (e.g. 2026-01-01)",
              args: { name: "date" },
            },
            {
              name: "--until",
              description: "Only sync sessions created before this date",
              args: { name: "date" },
            },
            {
              name: "--expert",
              description: "Only sync sessions from this expert (ID or name)",
              args: { name: "id-or-name" },
            },
            {
              name: "--agent-id",
              description: "Only sync specific agent(s) by ID (repeatable)",
              args: { name: "id", isVariadic: true },
              isRepeatable: true,
            },
            {
              name: "--force",
              description: "Re-sync even if a local session already exists",
            },
            {
              name: "--dry-run",
              description: "Show what would be synced without writing anything",
            },
            {
              name: "--include-archived",
              description: "Include archived sessions",
            },
            includeShared,
          ],
        },
      ],
    },
    {
      name: "environment",
      description: "Inspect and manage cloud environments",
      subcommands: [
        {
          name: "list",
          description: "List cloud environments",
          options: [
            {
              name: "--include-deleted",
              description: "Include soft-deleted environments",
            },
            {
              name: "--search-query",
              description:
                "Case-insensitive substring search over name and description",
              args: { name: "text" },
            },
            {
              name: "--owned-only",
              description: "Only list environments you own",
            },
            {
              name: "--order-by",
              description:
                "Sort order: name-asc|name-desc|created-by-asc|created-by-desc|size-asc|size-desc|repos-asc|repos-desc|updated-asc|updated-desc|created-asc|created-desc",
              args: {
                name: "field",
                suggestions: [
                  "name-asc",
                  "name-desc",
                  "created-by-asc",
                  "created-by-desc",
                  "size-asc",
                  "size-desc",
                  "repos-asc",
                  "repos-desc",
                  "updated-asc",
                  "updated-desc",
                  "created-asc",
                  "created-desc",
                ],
              },
            },
            {
              name: "--scope",
              description:
                "Visibility scope filter: personal|shared (default: all visible)",
              args: { name: "scope", suggestions: ["personal", "shared"] },
            },
            {
              name: "--space-id",
              description:
                "Only list environments assigned to this Cosmos Space (default: all spaces)",
              args: { name: "id" },
            },
            {
              name: "--default-space-only",
              description:
                'Only list environments with no Space assignment (the tenant-wide "Default" space). Ignored when --space-id is set',
            },
            {
              name: "--resolve-user-names",
              description:
                "Resolve and display the creator's user name on each row",
            },
          ],
        },
        {
          name: "get",
          description:
            "Get full details for a base image, daemon, or daemon pool",
          options: [
            {
              name: "--environment-type",
              description:
                "Environment type: base_image, daemon, or pool (default: base_image)",
              args: {
                name: "type",
                suggestions: ["base_image", "daemon", "pool"],
              },
            },
            json,
          ],
          args: { name: "environment-id" },
        },
        {
          name: "delete",
          description: "Delete a cloud environment",
          options: [force],
          args: { name: "environment-id" },
        },
        {
          name: "duplicate",
          description: "Duplicate a cloud environment",
          options: [
            {
              name: "--name",
              description: "Display name for the new environment",
              args: { name: "name" },
            },
            {
              name: "--visibility",
              description: "Visibility for the new environment (tenant|user)",
              args: { name: "visibility", suggestions: ["tenant", "user"] },
            },
          ],
          args: { name: "environment-id" },
        },
        {
          name: "refresh",
          description: "Refresh a cloud environment",
          args: { name: "environment-id" },
        },
        {
          name: "restore",
          description: "Restore a soft-deleted cloud environment",
          args: { name: "environment-id" },
        },
        {
          name: "rebuild",
          description: "Rebuild a cloud environment image",
          options: [
            {
              name: "--provision-script",
              description: "Path to pre-snapshot provisioning script file",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--vm-startup-script",
              description: "Path to VM startup script file",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--base-image-ref",
              description:
                "Source container image reference (internal short name, legacy internal tagged alias, tagged Docker Hub official image, or full URL)",
              args: { name: "ref" },
            },
            {
              name: "--registry-credential",
              description:
                "Registry credential used to pull a private base image (see 'auggie cloud registry-credential list')",
              args: { name: "name" },
            },
            {
              name: "--use-default-scripts",
              description: "Use server default provisioning/startup scripts",
            },
            {
              name: "--detach",
              description:
                "Start the rebuild and return without waiting for completion",
            },
          ],
          args: { name: "environment-id" },
        },
        {
          name: "update",
          description:
            "Run a POSIX sh script on the current environment snapshot",
          options: [
            {
              name: "--script",
              description:
                "Path to a script (max 64 KiB; successful scripts are retained in build history)",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--idempotency-key",
              description: "Reuse a prior update operation ID",
              args: { name: "uuid" },
            },
          ],
          args: { name: "environment-id" },
        },
        {
          name: "versions",
          description: "List version history for a cloud environment",
          options: [json, versionsLimit],
          args: { name: "environment-id" },
        },
        {
          name: "builds",
          description: "List build history for a cloud environment",
          options: [
            json,
            {
              name: "--show-script",
              description: "Show the script used for incremental updates",
            },
          ],
          args: { name: "environment-id" },
        },
        {
          name: "set-default",
          description:
            "Set the default cloud environment, daemon, or daemon pool",
          options: [defaultScope],
          args: { name: "target-id" },
        },
        {
          name: "unset-default",
          description: "Clear the default cloud environment",
          options: [defaultScope],
        },
        {
          name: "get-default",
          description: "Get the current default cloud environment",
          options: [
            defaultScope,
            { name: "--json", description: "Output in JSON format" },
          ],
        },
        {
          name: "init",
          description: "Create a new environment bundle template",
          options: [
            {
              name: "--name",
              description: "Display name for the environment",
              args: { name: "name" },
            },
            templateOutput,
            overwrite,
          ],
        },
        {
          name: "export",
          description: "Export a cloud environment to a local bundle file",
          options: [
            {
              name: ["-o", "--output"],
              description: "Write the environment bundle to a file",
              args: { name: "file", template: "filepaths" },
            },
            overwrite,
            resourceVersion,
          ],
          args: { name: "environment-id" },
        },
        {
          name: "validate",
          description: "Validate a local environment bundle file",
          options: [bundleFile("environment bundle")],
        },
        {
          name: "diff",
          description:
            "Compare a local environment bundle file against the remote environment",
          options: [bundleFile("environment bundle")],
        },
        {
          name: "apply",
          description: "Update a cloud environment from a local bundle file",
          options: [
            bundleFile("environment bundle"),
            {
              name: "--dry-run",
              description: "Preview changes without applying them",
            },
            {
              name: "--detach",
              description:
                "Start creation and return without waiting for completion",
            },
            {
              name: "--registry-credential",
              description:
                "Registry credential used to pull a private base image (see 'auggie cloud registry-credential list') (new environments only)",
              args: { name: "name" },
            },
          ],
        },
        {
          name: "operation",
          description: "Inspect and manage asynchronous environment operations",
          subcommands: [
            {
              name: "list",
              description: "List all active environment operations",
              options: [json],
            },
            {
              name: "status",
              description: "Show the current operation status",
              options: [json],
              args: { name: "operation-id" },
            },
            {
              name: "follow",
              description: "Follow an operation until it finishes",
              options: [json],
              args: { name: "operation-id" },
            },
            {
              name: "cancel",
              description: "Request operation cancellation",
              options: [json],
              args: { name: "operation-id" },
            },
          ],
        },
        access("environment", "environment-id"),
      ],
    },
    {
      name: "webhook",
      description: "Manage custom cloud webhooks",
      subcommands: [
        {
          name: "create",
          description: "Create a custom webhook",
          options: [
            {
              name: "--type",
              description:
                "Webhook provider type. See the accepted types listed below",
              args: {
                name: "type",
                suggestions: [
                  "bearer",
                  "gitlab",
                  "jira",
                  "github",
                  "harness-code",
                  "harness-pipeline-notification",
                  "stripe",
                  "sentry",
                  "datadog",
                  "buildkite",
                  "launchdarkly",
                  "circleci",
                  "snyk",
                  "sonarqube",
                  "semgrep",
                  "argocd",
                  "terraform-cloud",
                  "opsgenie",
                  "pagerduty",
                  "azure-devops",
                  "bitbucket",
                  "auth0",
                  "okta",
                  "zendesk",
                  "intercom",
                  "posthog",
                  "resend",
                  "chargebee",
                  "workos",
                  "hubspot",
                  "notion",
                  "jsm-operations",
                  "incident-io",
                  "sendgrid",
                  "mailgun",
                  "twilio",
                  "customer-io",
                  "new-relic",
                  "grafana",
                  "jfrog-xray",
                  "vercel",
                  "cloudflare",
                  "pulumi",
                  "harbor",
                  "aws-eventbridge",
                  "clerk",
                  "replicate",
                  "daytona",
                  "netlify",
                  "azure-event-grid",
                  "rootly",
                  "firehydrant",
                  "statuspage",
                  "devrev",
                  "plain",
                ],
              },
            },
            {
              name: "--description",
              description:
                "Webhook description. The first line acts as a summary in `list`; the rest is shown verbatim by `show`",
              args: { name: "text" },
            },
            {
              name: "--description-file",
              description:
                "Read the description from a file (or '-' for stdin). Mutually exclusive with --description",
              args: { name: "path", template: "filepaths" },
              exclusiveOn: ["--description"],
            },
            {
              name: "--captured-header",
              description:
                "Bearer only. Header name (e.g. x-event-name) or trailing-'*' prefix (e.g. x-custom-*) to capture for event matching. Repeatable. Capture is default-deny: omit to capture no headers",
              args: { name: "pattern" },
              isRepeatable: true,
            },
          ],
        },
        {
          name: "list",
          description:
            "List custom webhooks (description summarized to first line)",
        },
        {
          name: "show",
          description:
            "Show a custom webhook with its full multi-line description",
          args: { name: "webhook-id" },
        },
        {
          name: "update",
          description:
            "Update mutable fields on a webhook (description and bearer captured headers)",
          options: [
            {
              name: "--description",
              description:
                "Replace the webhook description with the given text",
              args: { name: "text" },
            },
            {
              name: "--description-file",
              description:
                "Replace the webhook description from a file (or '-' for stdin). Mutually exclusive with --description",
              args: { name: "path", template: "filepaths" },
              exclusiveOn: ["--description"],
            },
            {
              name: "--captured-header",
              description:
                "Bearer only. Replace the captured-headers allowlist with the given header name / trailing-'*' prefix. Repeatable. Mutually exclusive with --clear-captured-headers",
              args: { name: "pattern" },
              isRepeatable: true,
              exclusiveOn: ["--clear-captured-headers"],
            },
            {
              name: "--clear-captured-headers",
              description:
                "Bearer only. Clear the captured-headers allowlist (capture is default-deny, so no headers are captured)",
            },
          ],
          args: { name: "webhook-id" },
        },
        {
          name: "instructions",
          description: "Print setup instructions for a custom webhook",
          args: { name: "webhook-id" },
        },
        {
          name: "delete",
          description: "Delete a custom webhook",
          options: [force],
          args: { name: "webhook-id" },
        },
        {
          name: "set-secret",
          description:
            "Submit a service-generated signing secret to activate a webhook (e.g. Sentry's Client Secret)",
          options: [
            {
              name: "--value",
              description:
                "Signing secret value (avoid; leaves the secret in shell history)",
              args: { name: "secret" },
            },
            {
              name: "--from-file",
              description: "Read the signing secret from a file (verbatim)",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--from-stdin",
              description: "Read the signing secret from stdin",
            },
          ],
          args: { name: "webhook-id" },
        },
        access("webhook", "webhook-id"),
      ],
    },
    {
      name: "integration",
      description: "Inspect and connect cloud integrations",
      subcommands: [
        {
          name: "list",
          description: "List cloud integrations and their status",
        },
        {
          name: "status",
          description:
            "Show integration status for one integration or all integrations",
          args: { name: "integration-id", isOptional: true },
        },
        {
          name: "connect",
          description: "Start the connect flow for a cloud integration",
          args: { name: "integration-id" },
        },
        {
          name: "disconnect",
          description: "Disconnect a cloud integration",
          options: [force],
          args: { name: "integration-id" },
        },
      ],
    },
    {
      name: "resident",
      description: "Manage cloud residents — long-lived agent sessions",
      subcommands: [
        {
          name: "list",
          description: "List cloud residents",
          options: [
            {
              name: "--space-id",
              description:
                "Only list residents whose expert is assigned to this space (see 'auggie cloud space list' for IDs)",
              args: { name: "id" },
            },
            {
              name: "--include-deleted",
              description: "Include soft-deleted residents",
            },
            {
              name: "--default-space-only",
              description:
                'Only list residents whose expert has no Space assignment (the tenant-wide "Default" space). Ignored when --space-id is set',
            },
          ],
        },
        {
          name: "get",
          description: "Get a cloud resident as a bundle",
          args: { name: "resident-id" },
        },
        {
          name: "create",
          description: "Create a cloud resident bound to an expert",
          options: [
            {
              name: "--name",
              description: "Resident name",
              args: { name: "name" },
            },
            {
              name: "--expert-id",
              description: "Expert this resident embodies",
              args: { name: "expertId" },
            },
            {
              name: "--description",
              description: "Human-readable description",
              args: { name: "description" },
            },
            {
              name: "--visibility",
              description:
                'Visibility scope (default tenant) (default: "tenant")',
              args: { name: "tenant|user", suggestions: ["tenant", "user"] },
            },
            {
              name: "--message",
              description:
                "Initial message stored on the resident (required unless the bound expert defines initial messages)",
              args: { name: "message" },
            },
            {
              name: "--run-as",
              description: "Service-account user ID to run started sessions as",
              args: { name: "serviceAccountUserId" },
            },
          ],
        },
        {
          name: "start",
          description: "Start a cloud resident's session",
          options: [
            {
              name: "--message",
              description: "Initial message to send to the started session",
              args: { name: "message" },
            },
          ],
          args: { name: "resident-id" },
        },
        {
          name: "stop",
          description: "Stop a cloud resident's session",
          args: { name: "resident-id" },
        },
        {
          name: "delete",
          description: "Delete a cloud resident",
          options: [
            {
              name: "--hard",
              description:
                "Permanently delete the resident and its version history",
            },
            {
              name: "--force",
              description: "Skip the confirmation prompt for --hard",
            },
          ],
          args: { name: "resident-id" },
        },
        {
          name: "restore",
          description: "Restore a soft-deleted cloud resident",
          args: { name: "resident-id" },
        },
        {
          name: "sessions",
          description: "List a cloud resident's sessions",
          args: { name: "resident-id" },
        },
        {
          name: "versions",
          description: "List a cloud resident's version history",
          options: [
            {
              name: "--limit",
              description: "Maximum number of versions to return",
              args: { name: "n" },
            },
            json,
          ],
          args: { name: "resident-id" },
        },
        {
          name: "init",
          description: "Write a template resident bundle to a file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "export",
          description:
            "Export a cloud resident to a local bundle file or stdout",
          options: [
            {
              name: ["-o", "--output"],
              description: "Write the bundle to a file instead of stdout",
              args: { name: "file", template: "filepaths" },
            },
            resourceVersion,
          ],
          args: { name: "resident-id" },
        },
        {
          name: "validate",
          description: "Validate a local resident bundle file",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "diff",
          description:
            "Compare a local resident bundle file against the remote",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "apply",
          description:
            "Create or update a resident from a bundle and reconcile state",
          args: { name: "file", template: "filepaths" },
        },
        {
          name: "presence",
          description: "Make a resident mentionable in chat platforms",
          subcommands: [
            {
              name: "slack",
              description: "Slack presence (@mention handle)",
              subcommands: [
                {
                  name: "enable",
                  description: "Make a resident mentionable on Slack",
                  options: [
                    {
                      name: "--handle",
                      description:
                        "Usergroup handle (defaults to a slug of the resident name)",
                      args: { name: "handle" },
                    },
                  ],
                  args: { name: "resident-id" },
                },
                {
                  name: "disable",
                  description: "Make a resident no longer mentionable on Slack",
                  args: { name: "resident-id" },
                },
                {
                  name: "status",
                  description: "Show desired vs observed Slack presence",
                  args: { name: "resident-id" },
                },
                {
                  name: "sync",
                  description: "Force a Slack presence re-sync",
                  args: { name: "resident-id" },
                },
                {
                  name: "set-home-channel",
                  description: "Set or clear the resident's Slack home channel",
                  options: [
                    {
                      name: "--home-channel-id",
                      description: "Slack channel id (e.g. C012ABC)",
                      args: { name: "channel-id" },
                    },
                    {
                      name: "--clear",
                      description: "Clear the configured home channel",
                    },
                  ],
                  args: { name: "resident-id" },
                },
                {
                  name: "set-dms",
                  description: "Enable or disable Slack direct-message summons",
                  options: [
                    {
                      name: "--enable",
                      description: "Enable Slack direct messages",
                    },
                    {
                      name: "--disable",
                      description: "Disable Slack direct messages",
                    },
                  ],
                  args: { name: "resident-id" },
                },
                {
                  name: "list-channels",
                  description: "List the tenant's Slack channels",
                  options: [
                    {
                      name: "--query",
                      description: "Filter channels by name substring",
                      args: { name: "q" },
                    },
                  ],
                },
              ],
            },
          ],
        },
        access("resident", "resident-id"),
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP server registry",
      subcommands: [
        {
          name: "list",
          description: "List MCP server configs from the registry",
          options: [
            {
              name: "--scope",
              description:
                'Filter by scope (tenant, user, all) (default: "all")',
              args: { name: "scope", suggestions: ["user", "tenant", "all"] },
            },
            {
              name: "--product",
              description: "Filter by product type: cli or cloud_agent",
              args: { name: "product", suggestions: ["cli", "cloud_agent"] },
            },
            json,
          ],
        },
        {
          name: "get",
          description: "Get details of a specific MCP server configuration",
          options: [
            { name: "--json", description: "Output as JSON instead of YAML" },
            {
              name: ["-o", "--output"],
              description: "Write the configuration to a file",
              args: { name: "file", template: "filepaths" },
            },
          ],
          args: { name: "id" },
        },
        {
          name: "delete",
          description: "Delete an MCP server config from the registry",
          options: [
            {
              name: "--scope",
              description: "Restrict lookup to a specific scope (user, tenant)",
              args: { name: "scope", suggestions: ["user", "tenant"] },
            },
            force,
            { name: "--json", description: "Emit the delete result as JSON" },
          ],
          args: { name: "config-id" },
        },
        {
          name: "init",
          description: "Create a new MCP server bundle template",
          options: [
            {
              name: "--name",
              description: "Display name for the MCP server",
              args: { name: "name" },
            },
            {
              name: "--transport",
              description:
                'Transport type (stdio, sse, http) (default: "stdio")',
              args: { name: "type", suggestions: ["stdio", "sse", "http"] },
            },
            {
              name: "--scope",
              description: 'Registry scope (user, tenant) (default: "user")',
              args: { name: "scope", suggestions: ["user", "tenant"] },
            },
            templateOutput,
            overwrite,
          ],
        },
        {
          name: "export",
          description:
            "Export an MCP server config as a local YAML bundle file",
          options: [
            {
              name: ["-o", "--output"],
              description: "Path to write the bundle file",
              args: { name: "file", template: "filepaths" },
            },
            overwrite,
          ],
          args: { name: "id" },
        },
        {
          name: "validate",
          description: "Validate an MCP server bundle file",
          options: [bundleFile("MCP server bundle YAML")],
        },
        {
          name: "apply",
          description: "Apply an MCP server bundle to the registry",
          options: [
            bundleFile("MCP server bundle YAML"),
            {
              name: "--scope",
              description:
                "Override the scope declared in the bundle (user, tenant)",
              args: { name: "scope", suggestions: ["user", "tenant"] },
            },
            {
              name: "--dry-run",
              description: "Show what would be applied without making changes",
            },
            { name: "--json", description: "Emit the apply result as JSON" },
          ],
        },
        {
          name: "diff",
          description:
            "Compare a local MCP server bundle file against the remote registry",
          options: [bundleFile("MCP server bundle YAML")],
        },
      ],
    },
    {
      name: "expert",
      description: "Manage cloud experts",
      subcommands: [
        {
          name: "list",
          description: "List cloud experts",
          options: [
            { name: "--json", description: "Output experts as JSON" },
            {
              name: "--compact",
              description:
                "Output a compact JSON list (id, name, description, visibility) that avoids terminal truncation",
            },
            {
              name: "--include-deleted",
              description: "Include soft-deleted experts",
            },
            {
              name: "--all",
              description:
                "Include hidden experts (e.g. worker-only experts hidden from launcher surfaces)",
            },
            {
              name: "--space-id",
              description:
                "Only list experts assigned to this Cosmos Space (default: all spaces)",
              args: { name: "id" },
            },
            {
              name: "--default-space-only",
              description:
                'Only list experts with no Space assignment (the tenant-wide "Default" space). Ignored when --space-id is set',
            },
            {
              name: "--by-usage",
              description:
                "Group experts by usage: recently used, popular, and other",
            },
          ],
        },
        {
          name: "get",
          description: "Get a cloud expert by ID",
          options: [
            { name: "--json", description: "Output the expert as JSON" },
          ],
          args: { name: "expert-id" },
        },
        {
          name: "delete",
          description: "Delete a cloud expert",
          options: [force],
          args: { name: "expert-id" },
        },
        {
          name: "init",
          description: "Create a new expert bundle template",
          options: [
            {
              name: "--name",
              description: "Display name for the expert",
              args: { name: "name" },
            },
            templateOutput,
            overwrite,
          ],
        },
        {
          name: "export",
          description: "Export a cloud expert to a local bundle file",
          options: [
            {
              name: ["-o", "--output"],
              description: "Write the expert bundle to a file",
              args: { name: "file", template: "filepaths" },
            },
            overwrite,
            resourceVersion,
          ],
          args: { name: "expert-id" },
        },
        {
          name: "validate",
          description: "Validate an expert bundle file",
          options: [bundleFile("expert bundle")],
        },
        {
          name: "apply",
          description:
            "Create or update a cloud expert from a local bundle file",
          options: [
            bundleFile("expert bundle"),
            {
              name: "--dry-run",
              description: "Preview the apply without mutating remote state",
            },
            {
              name: "--prune",
              description:
                "Delete unmanaged remote triggers attached to the expert but absent from spec.triggers",
            },
          ],
        },
        {
          name: "diff",
          description:
            "Compare a local expert bundle file against the remote expert",
          options: [bundleFile("expert bundle")],
        },
        {
          name: "versions",
          description: "List version history for a cloud expert",
          options: [json, versionsLimit],
          args: { name: "expert-id" },
        },
        {
          name: "restore",
          description: "Restore a soft-deleted cloud expert",
          args: { name: "expert-id" },
        },
        access("expert", "expert-id"),
      ],
    },
    {
      name: "registry-credential",
      description:
        "Manage private-registry credentials for custom environments",
      subcommands: [
        {
          name: "set",
          description: "Create or update a registry credential",
          options: [
            {
              name: "--type",
              description: "Registry type: dockerhub, generic, aws, or gcp",
              args: {
                name: "type",
                suggestions: ["dockerhub", "generic", "aws", "gcp"],
              },
            },
            scopeTarget,
            {
              name: "--username",
              description: "Registry username (dockerhub, generic)",
              args: { name: "username" },
            },
            {
              name: "--access-key-id",
              description: "AWS access key id (aws)",
              args: { name: "id" },
            },
            {
              name: "--region",
              description: "AWS region (aws)",
              args: { name: "region" },
            },
            {
              name: "--secret-file",
              description: "Read the secret material from a file (verbatim)",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--secret-stdin",
              description: "Read the secret material from stdin",
            },
            {
              name: "--description",
              description: "Human-readable description",
              args: { name: "text" },
            },
            expectedVersion,
            {
              name: "--space",
              description:
                "Limit the credential to a Space by name or ID (repeatable; replaces membership; 'default' selects Default; \"\" for every Space)",
              args: { name: "name-or-id" },
              isRepeatable: true,
            },
          ],
          args: { name: "name" },
        },
        {
          name: "get",
          description:
            "Get a single registry credential (secret fields never printed)",
          options: [scopeQuery, json],
          args: { name: "name" },
        },
        {
          name: "list",
          description: "List registry credentials (metadata only)",
          options: [
            scopeFilter,
            {
              name: "--type",
              description:
                "Filter by registry type: dockerhub, generic, aws, or gcp",
              args: {
                name: "type",
                suggestions: ["dockerhub", "generic", "aws", "gcp"],
              },
            },
            json,
            {
              name: "--space",
              description:
                'Filter by tenant space display name ("" for credentials with no space)',
              args: { name: "name" },
            },
          ],
        },
        {
          name: "delete",
          description: "Delete a registry credential",
          options: [scopeLookup, yes, expectedVersion],
          args: { name: "name" },
        },
      ],
    },
    {
      name: "sandbox-provider",
      description: "Manage sandbox provider catalog entries",
      subcommands: [
        {
          name: "list",
          description: "List sandbox providers",
          options: [
            {
              name: "--include-deleted",
              description: "Include soft-deleted providers",
            },
            {
              name: "--space-id",
              description: "Filter by Space ID or name",
              args: { name: "space" },
            },
            json,
          ],
        },
        {
          name: "get",
          description: "Get a sandbox provider by slug",
          options: [
            {
              name: "--include-deleted",
              description: "Include a soft-deleted provider",
            },
            {
              name: "--space-id",
              description: "Require availability in a Space ID or name",
              args: { name: "space" },
            },
            json,
          ],
          args: { name: "slug" },
        },
        {
          name: "create",
          description: "Create a sandbox provider catalog entry",
          options: [
            {
              name: "--slug",
              description: "Stable lowercase catalog slug",
              args: { name: "slug" },
            },
            {
              name: "--name",
              description: "Display name",
              args: { name: "name" },
            },
            {
              name: "--description",
              description: "Description",
              args: { name: "text" },
            },
            {
              name: "--space-id",
              description:
                "Make available in a Space ID or name (repeatable; use 'default' for Default)",
              args: { name: "space" },
              isRepeatable: true,
            },
            {
              name: "--all-spaces",
              description: "Make available in every Space",
            },
            { name: "--disabled", description: "Create the provider disabled" },
            json,
          ],
        },
        {
          name: "update",
          description: "Update a sandbox provider",
          options: [
            {
              name: "--name",
              description: "New display name",
              args: { name: "name" },
            },
            {
              name: "--description",
              description: "New description; pass an empty value to clear",
              args: { name: "text" },
            },
            { name: "--enable", description: "Enable the provider" },
            { name: "--disable", description: "Disable the provider" },
            {
              name: "--space-id",
              description:
                "Replace availability with a Space ID or name (repeatable)",
              args: { name: "space" },
              isRepeatable: true,
            },
            {
              name: "--all-spaces",
              description: "Replace availability with every Space",
            },
            json,
          ],
          args: { name: "slug" },
        },
        {
          name: "delete",
          description: "Soft-delete a sandbox provider",
          options: [{ name: "--yes", description: "Skip confirmation" }, json],
          args: { name: "slug" },
        },
        {
          name: "restore",
          description: "Restore a soft-deleted sandbox provider by ID",
          options: [json],
          args: { name: "id" },
        },
        access("sandbox-provider", "provider-id", [], {
          ...grantRole,
          description:
            "Role to grant (viewer|user|editor|owner; user permits provider use)",
          args: {
            name: "role",
            suggestions: ["viewer", "user", "editor", "owner"],
          },
        }),
      ],
    },
    {
      name: "prompt-module",
      description: "Render composable prompt modules",
      subcommands: [
        {
          name: "render",
          description: "Render a prompt module URL",
          options: [
            {
              name: "--kb-dir",
              description: "Knowledgebase root directory",
              args: { name: "path", template: "folders" },
            },
            {
              name: "--vfs-dir",
              description: "VFS root containing user/ and org/ directories",
              args: { name: "path", template: "folders" },
            },
          ],
          args: { name: "url" },
        },
      ],
    },
    {
      name: "kb",
      description: "Manage the Augment knowledgebase",
      subcommands: [
        {
          name: "sync",
          description: "Sync the knowledgebase to ~/.augment/knowledgebase/",
          options: [
            {
              name: "--force",
              description: "Force re-download even if up to date",
            },
          ],
        },
        { name: "path", description: "Print the local knowledgebase path" },
      ],
    },
    {
      name: "vfs",
      description: "Manage VFS file versions",
      subcommands: [
        {
          name: "history",
          description: "List versions of a specific file",
          options: [filesystemId, vfsSpaceId],
          args: { name: "path" },
        },
        {
          name: "checkout",
          description: "Restore a specific file version to a local file",
          options: [
            {
              name: "--output",
              description: "Local file path to write the version content to",
              args: { name: "dest", template: "filepaths" },
            },
            {
              name: "--seq",
              description:
                'Exact write_seq for disambiguation (from vfs history output) (default: "0")',
              args: { name: "seq" },
            },
            filesystemId,
            vfsSpaceId,
          ],
          args: [{ name: "path" }, { name: "timestamp" }],
        },
        {
          name: "files",
          description: "List all files with version history",
          options: [
            {
              name: "--all",
              description: "Include deleted (tombstoned) files",
            },
            filesystemId,
            vfsSpaceId,
          ],
        },
        {
          name: "put",
          description: "Upload a local file to the remote VFS",
          options: [
            filesystemId,
            vfsSpaceId,
            {
              name: "--base-seq",
              description:
                "Reject the update if the VFS file is newer than this sequence",
              args: { name: "seq" },
            },
            {
              name: "--overwrite",
              description: "Overwrite the VFS file if it already exists",
            },
          ],
          args: [
            { name: "local-path", template: "filepaths" },
            { name: "vfs-path", isOptional: true },
          ],
        },
        {
          name: "get",
          description:
            "Download a VFS file by durable link, legacy VFS link, or file ID",
          options: [
            {
              name: "--output",
              description: "Write content to a local file instead of stdout",
              args: { name: "path", template: "filepaths" },
            },
          ],
          args: { name: "url-or-file-id" },
        },
        {
          name: "get-url",
          description: "Sync a mounted VFS file and print its web URL",
          args: { name: "absolute-path", template: "filepaths" },
        },
        {
          name: "resolve-url",
          description:
            "Print the filesystem path for a VFS web URL without downloading it",
          args: { name: "remote-url" },
        },
        {
          name: "comment",
          description: "Add, reply to, and list comments on VFS files",
          subcommands: [
            {
              name: "add",
              description:
                "Add (or, with --comment-id, edit) an anchored comment on a VFS file",
              options: [
                {
                  name: "--body",
                  description: "Comment body text",
                  args: { name: "text" },
                },
                {
                  name: "--quote",
                  description: "Quoted text to anchor the comment",
                  args: { name: "text" },
                },
                {
                  name: "--line",
                  description: "Line number hint for the anchor",
                  args: { name: "n" },
                },
                {
                  name: "--version-seq",
                  description: "File write_seq the anchor was computed against",
                  args: { name: "n" },
                },
                {
                  name: "--comment-id",
                  description:
                    "Existing thread id to append an edit to (omit to start a new thread)",
                  args: { name: "id" },
                },
                filesystemId,
                vfsSpaceId,
                fileId,
              ],
              args: { name: "path", isOptional: true },
            },
            {
              name: "reply",
              description:
                "Reply by path and comment ID, or by comment ID with --file-id",
              options: [
                {
                  name: "--body",
                  description: "Reply body text",
                  args: { name: "text" },
                },
                filesystemId,
                vfsSpaceId,
                fileId,
              ],
              args: [
                { name: "path-or-comment-id" },
                { name: "comment-id", isOptional: true },
              ],
            },
            {
              name: "list",
              description:
                "List the comment log, optionally filtered to a single file",
              options: [
                { name: "--json", description: "Output raw JSON events" },
                filesystemId,
                vfsSpaceId,
                fileId,
              ],
              args: { name: "path", isOptional: true },
            },
          ],
        },
        {
          name: "rm",
          description: "Delete a single VFS file by committing a tombstone",
          options: [filesystemId, vfsSpaceId],
          args: { name: "vfs-path" },
        },
        {
          name: "grep",
          description: "Search current VFS content",
          options: [
            {
              name: "--ignore-case",
              description: "Match without case sensitivity",
            },
            {
              name: "--max-matches",
              description:
                'Maximum matching lines to print (1-1000) (default: "100")',
              args: { name: "n" },
            },
            filesystemId,
          ],
          args: { name: "pattern" },
        },
        {
          name: "sync",
          description: "Bidirectional sync between local and remote VFS",
          options: [filesystemId, vfsSpaceId, syncDir, reconcileForce],
        },
        {
          name: "pull",
          description:
            "Pull remote VFS changes to the local directory (requires --force)",
          options: [
            filesystemId,
            vfsSpaceId,
            syncDir,
            {
              name: "--force",
              description:
                "Required: acknowledge that pull may delete local files",
            },
          ],
        },
        {
          name: "push",
          description: "Push local VFS changes to the remote",
          options: [filesystemId, vfsSpaceId, syncDir, reconcileForce],
        },
      ],
    },
    {
      name: "tunnel",
      description: "Manage agent tunnels",
      subcommands: [
        {
          name: "open",
          description: "Open a tunnel to a local port on the agent's VM",
          options: [
            {
              name: "--port",
              description: "Local port to expose",
              args: { name: "port" },
            },
            {
              name: "--host",
              description:
                'Local host to expose (loopback only) (default: "127.0.0.1")',
              args: { name: "host" },
            },
            {
              name: "--label",
              description: "Non-secret display label, e.g. 'vite'",
              args: { name: "label" },
            },
            tunnelAgent,
            {
              name: "--no-activate",
              description: "Create the tunnel without activating it",
            },
          ],
        },
        {
          name: "close",
          description: "Close (revoke) a tunnel",
          options: [
            {
              name: "--reason",
              description: "Optional revocation reason",
              args: { name: "reason" },
            },
          ],
          args: { name: "tunnel-id" },
        },
        {
          name: "list",
          description: "List tunnels for an agent",
          options: [tunnelAgent, json],
        },
      ],
    },
    {
      name: "group",
      description: "Manage tenant user groups (enterprise, tenant admins only)",
      subcommands: [
        { name: "list", description: "List tenant groups", options: [json] },
        {
          name: "create",
          description: "Create a new tenant group",
          options: [
            {
              name: ["-d", "--description"],
              description: "Group description",
              args: { name: "text" },
            },
            json,
          ],
          args: { name: "name" },
        },
        {
          name: "update",
          description: "Update a tenant group's name and/or description",
          options: [
            {
              name: ["-n", "--name"],
              description: "New group name",
              args: { name: "name" },
            },
            {
              name: ["-d", "--description"],
              description: "New group description",
              args: { name: "text" },
            },
            json,
          ],
          args: { name: "name-or-id" },
        },
        {
          name: "delete",
          description: "Delete a tenant group",
          options: [yes, json],
          args: { name: "name-or-id" },
        },
        {
          name: "members",
          description: "Manage group membership",
          subcommands: [
            {
              name: "list",
              description: "List members of a group",
              options: [json],
              args: { name: "name-or-id" },
            },
            {
              name: "add",
              description:
                "Add members (user ids or emails) and/or service accounts to a group",
              options: [
                {
                  name: "--service-account",
                  description:
                    "Service account to add, by name or user id (repeatable)",
                  args: { name: "name-or-id" },
                  isRepeatable: true,
                },
                json,
              ],
              args: [
                { name: "name-or-id" },
                { name: "user", isOptional: true, isVariadic: true },
              ],
            },
            {
              name: "remove",
              description:
                "Remove members (user ids or emails) and/or service accounts from a group",
              options: [
                {
                  name: "--service-account",
                  description:
                    "Service account to remove, by name or user id (repeatable)",
                  args: { name: "name-or-id" },
                  isRepeatable: true,
                },
                json,
              ],
              args: [
                { name: "name-or-id" },
                { name: "user", isOptional: true, isVariadic: true },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "desktop",
      description: "Manage the VM desktop (VNC/noVNC display stack)",
      subcommands: [
        {
          name: "ensure",
          description:
            "Install (first time only) and start the desktop display stack on this VM. Runs the installer from the bins volume; idempotent",
          options: [
            { name: "--json", description: "Output the result as JSON" },
          ],
        },
      ],
    },
    pool,
    analytics,
    {
      name: "run-as-agent",
      description:
        "Bind to an existing cloud agent (compatibility alias for --cloud-agent)",
      args: { name: "agent-id" },
      hidden: true,
    },
  ],
};

const daemon: Fig.Subcommand = {
  name: "daemon",
  description: "Run the cloud agent daemon (requires cloud-agent access)",
  options: [
    {
      name: ["-n", "--name"],
      description: "Daemon name (defaults to a generated name)",
      args: { name: "name" },
    },
    {
      name: "--max-agents",
      description: "Max concurrent child agents (positive integer)",
      args: { name: "n" },
    },
    {
      name: ["-w", "--workspace", "--workspace-root"],
      description: "Workspace root directory",
      args: { name: "path", template: "folders" },
    },
    {
      name: "--vm-id",
      description: "Attach to an existing VM id",
      args: { name: "id" },
    },
    { name: "--new-vm-id", description: "Request a new VM id" },
    {
      name: "--no-auto-upgrade",
      description: "Disable automatic npm upgrades (invocation only)",
    },
    {
      name: "--git-credential-mode",
      description: "Git credential mode",
      args: { name: "mode", suggestions: ["none", "user-oauth", "github-app"] },
    },
    {
      name: "--pool-id",
      description: "Join a pool (use --pool-id= to clear membership)",
      exclusiveOn: ["--space-id"],
      args: { name: "id" },
    },
    {
      name: "--space-id",
      description: "Join a Space (use --space-id= to clear)",
      exclusiveOn: ["--pool-id"],
      args: { name: "id" },
    },
    addWorkspace,
    {
      ...augmentCacheDir,
      description: "Root config/cache directory (also accepted before daemon)",
    },
    {
      ...allowIndexing,
      description: "Allow spawned child agents to index eligible workspaces",
    },
    {
      name: "--worktree-dir",
      description:
        "Base directory for daemon-created agent worktrees (defaults to ~/.augment/worktrees)",
      args: { name: "path", template: "folders" },
    },
    {
      name: "--worktree-pull",
      description:
        "Base fresh agent worktrees on the freshly-fetched current-branch upstream (default)",
      exclusiveOn: ["--no-worktree-pull"],
    },
    {
      name: "--no-worktree-pull",
      description:
        "Base fresh agent worktrees on the daemon workspace's local HEAD (per invocation)",
      exclusiveOn: ["--worktree-pull"],
    },
    discoverWorkspaces,
    noDiscoverWorkspaces,
    {
      ...logFile,
      description:
        "Log file path (defaults to augment-daemon.txt in the temp dir)",
    },
    logLevel,
    {
      name: "--config-print",
      description:
        "Print config JSON from explicit flags without starting the daemon",
    },
    {
      name: "--config-write",
      description: "Write config and exit (default scope: global)",
      requiresEquals: true,
      args: {
        name: "scope",
        isOptional: true,
        suggestions: ["global", "project", "local"],
      },
    },
  ],
};

const completionSpec: Fig.Spec = {
  name: "auggie",
  description: "Augment's AI coding agent for the terminal",
  args: {
    name: "prompt",
    description: "Initial message; prefix a path with @ to attach a file",
    isVariadic: true,
    isOptional: true,
  },
  subcommands: [
    {
      name: "install",
      description: "Install extension source and add to settings",
      args: packageSource,
      options: [
        {
          name: ["-l", "--local"],
          description: "Install project-locally (.augment/settings.json)",
        },
      ],
    },
    {
      name: ["remove", "uninstall"],
      description: "Remove extension source from settings",
      args: packageSource,
      options: [
        {
          name: ["-l", "--local"],
          description: "Remove from project settings (.augment/settings.json)",
        },
      ],
    },
    {
      name: "update",
      description: "Update installed extensions (skips pinned sources)",
      args: { ...packageSource, isOptional: true },
    },
    {
      name: "upgrade",
      description: "Upgrade the official npm installation",
      options: [
        {
          name: "--skip-confirmation",
          description: "Install the update without prompting",
        },
      ],
    },
    { name: "list", description: "List installed extensions from settings" },
    {
      name: "config",
      description: "Open TUI to enable/disable package resources",
    },
    {
      name: ["command", "commands"],
      description: "List, inspect, or execute saved commands",
      args: [
        { name: "name", description: "Saved command name", isOptional: true },
        { name: "args", isVariadic: true, isOptional: true },
      ],
      subcommands: [
        { name: ["list", "ls"], description: "List available saved commands" },
        {
          name: "help",
          description: "Show command help",
          args: { name: "name", isOptional: true },
        },
      ],
      options: [
        { name: ["-p", "--print"], description: "Run in print mode" },
        {
          name: "--model",
          description: "Override the saved or default model",
          args: { name: "model" },
        },
        {
          name: "--plugin-dir",
          description: "Load plugin resources",
          isRepeatable: true,
          args: { name: "path", template: "folders" },
        },
        {
          name: "--no-prompt-templates",
          description: "Disable prompt template discovery",
        },
        { name: "--no-skills", description: "Disable skill discovery" },
      ],
    },
    cloud,
    { ...cloud, name: "cosmos", hidden: true },
    daemon,
    {
      name: "session",
      description: "Inspect saved local sessions",
      subcommands: [
        {
          name: "stats",
          description: "Display session statistics including cost/credit usage",
          args: { name: "sessionId", isOptional: true },
          options: [
            { name: "--json", description: "Output in JSON format" },
            sessionDir,
          ],
        },
        {
          name: "list",
          description: "List saved sessions (newest first)",
          options: [
            {
              name: "--json",
              description: "Output in JSON format (no banners; scriptable)",
            },
            {
              name: ["-n", "--limit"],
              description: "Number of sessions to show (default 5)",
              args: { name: "number" },
            },
            {
              name: "--all",
              description:
                "Show sessions from all workspaces (default: current workspace only)",
            },
            sessionDir,
          ],
        },
      ],
    },
    {
      name: "mcp",
      description: "Manage MCP server configurations",
      subcommands: [
        {
          name: "list",
          description: "Display all configured MCP servers",
          options: [json],
        },
        {
          name: "add",
          description: "Create or update a named MCP server",
          args: { name: "name" },
          options: [
            {
              name: ["-c", "--command"],
              description: "Executable path (for stdio)",
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--args",
              description: "Arguments string for the command",
              args: { name: "args" },
            },
            {
              name: ["-e", "--env"],
              description: "Environment variable",
              isRepeatable: true,
              args: { name: "KEY=VAL" },
            },
            {
              name: ["-H", "--header"],
              description: "HTTP header for remote servers",
              isRepeatable: true,
              args: { name: "KEY:VAL" },
            },
            {
              name: ["-t", "--transport"],
              description: "Transport type (default: stdio)",
              args: { name: "type", suggestions: ["stdio", "sse", "http"] },
            },
            {
              name: ["-u", "--url"],
              description: "URL (required for --transport sse/http)",
              args: { name: "url" },
            },
            replace,
            ...settingsScope("Save to"),
          ],
        },
        {
          name: "add-json",
          description: "Create or update a server from a JSON object",
          args: [{ name: "name" }, { name: "json" }],
          options: [replace, ...settingsScope("Save to")],
        },
        {
          name: "remove",
          description: "Remove a named MCP server",
          args: { name: "name" },
          options: settingsScope("Remove from"),
        },
      ],
    },
    {
      name: "auth",
      description: "Manage the platform authentication session",
      subcommands: [
        {
          name: "login",
          description: "Authenticate the platform session in session.json",
          options: [
            {
              name: "--headless",
              description:
                "Authenticate and exit instead of starting the agent",
            },
            {
              name: "--json",
              description:
                "Paste the JSON response instead of using the browser callback",
            },
            {
              name: "--login-url",
              description: "Override the login URL",
              args: { name: "url" },
              hidden: true,
            },
          ],
        },
        {
          name: "logout",
          description:
            "Remove the local platform session without server revocation",
        },
        {
          name: "status",
          description: "Show the current platform authentication status",
        },
      ],
    },
    {
      name: ["token", "tokens"],
      description: "Print or revoke Augment authentication tokens",
      subcommands: [
        {
          name: "print",
          description:
            "Print the current authentication session for automation",
        },
        {
          name: "revoke",
          description:
            "Revoke tokens for the current user in the current tenant, then remove the CLI-owned local session",
        },
      ],
    },
    {
      name: ["model", "models"],
      description: "Inspect available models",
      subcommands: [
        {
          name: "list",
          description: "List available models (with optional fuzzy search)",
          args: { name: "search", isOptional: true },
          options: [json],
        },
      ],
    },
    {
      name: "plugin",
      description: "Manage plugins and plugin marketplaces",
      subcommands: [
        {
          name: "marketplace",
          description: "Manage plugin marketplaces",
          subcommands: [
            {
              name: "add",
              description:
                "Add a plugin marketplace from a Git repository (owner/repo, owner/repo@ref, or a Git URL)",
              args: { name: "source" },
            },
          ],
        },
      ],
    },
    {
      name: "git-credential-helper",
      description: "Git credential helper used by daemon-spawned agents",
      args: { name: "operation", suggestions: ["get", "store", "erase"] },
      hidden: true,
    },
  ],
  options: [
    {
      name: "--model",
      description:
        'Model pattern or ID (supports "provider/id" and optional ":<thinking>")',
      args: { name: "pattern" },
    },
    {
      name: "--append-system-prompt",
      description: "Append text or file contents to the system prompt",
      args: { name: "text", template: "filepaths" },
    },
    {
      name: "--system-prompt",
      description: "Replace the system prompt",
      args: { name: "text", template: "filepaths" },
      hidden: true,
    },
    {
      name: "--acp",
      description: "Start in ACP mode (Agent Client Protocol over STDIO)",
    },
    {
      name: "--mcp",
      description: "Serve codebase-retrieval over MCP on stdio",
    },
    {
      name: "--mcp-auto-workspace",
      description:
        "With --mcp, require each tool call to select its workspace using an absolute directory_path",
      dependsOn: ["--mcp"],
    },
    {
      name: "--mode",
      description: "Output mode (default: text)",
      args: {
        name: "mode",
        suggestions: ["text", "stream", "json", "rpc", "acp"],
      },
    },
    {
      name: ["-p", "--print"],
      description: "Non-interactive mode: process prompt and exit",
    },
    {
      name: ["--show-cost", "--show-credits"],
      description: "Include cost/credit usage in print-mode output",
    },
    { name: ["-c", "--continue"], description: "Continue previous session" },
    { name: ["-r", "--resume"], description: "Select a session to resume" },
    {
      name: "--session",
      description: "Use specific session file",
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--fork",
      description:
        "Fork specific session file or partial UUID into a new session",
      args: { name: "path", template: "filepaths" },
    },
    {
      ...sessionDir,
      description: "Directory for session storage and lookup",
    },
    augmentCacheDir,
    {
      name: "--augment-session-json",
      description:
        "Authenticate with inline session JSON or a session-file path",
      // Stripped from argv before any command dispatch, so every command accepts it
      isPersistent: true,
      args: { name: "json-or-path", template: "filepaths" },
    },
    {
      name: ["-w", "--workspace-root"],
      description: "Workspace root directory (auto-detects git root if absent)",
      args: { name: "path", template: "folders" },
    },
    addWorkspace,
    discoverWorkspaces,
    noDiscoverWorkspaces,
    {
      name: "--worktree",
      description:
        "Create or reuse a git worktree (auto-generates slug if omitted)",
      args: { name: "slug", isOptional: true },
    },
    { name: "--no-session", description: "Don't save session (ephemeral)" },
    {
      name: "--models",
      description: "Comma-separated model patterns for Ctrl+P cycling",
      args: { name: "patterns" },
    },
    { name: "--no-tools", description: "Disable all built-in tools" },
    {
      name: "--tools",
      description:
        "Comma-separated list of tools to enable (default: read,bash,edit,write)",
      args: { name: "tools", suggestions: tools },
    },
    {
      name: ["--remove-tool", "--remove-tools"],
      description: "Remove a tool by name",
      isRepeatable: true,
      args: { name: "tool", suggestions: tools },
    },
    {
      name: "--thinking",
      description:
        'Set a model-supported reasoning effort; use "default" to clear the override',
      args: {
        name: "effort",
        suggestions: [
          "default",
          "off",
          "minimal",
          "low",
          "medium",
          "high",
          "xhigh",
        ],
      },
    },
    {
      name: ["-e", "--extension"],
      description: "Load an extension file",
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    {
      name: "--plugin-dir",
      description: "Load and enable plugins from a local marketplace directory",
      isRepeatable: true,
      args: { name: "path", template: "folders" },
    },
    {
      name: ["-ne", "--no-extensions"],
      description: "Disable extension discovery (explicit -e paths still work)",
    },
    {
      name: "--enable-hashline",
      description:
        "Enable the hashline-edit extension (overrides read/edit) for this run",
    },
    {
      name: "--enable-otel",
      description: "Enable OpenTelemetry export for this run",
    },
    {
      name: "--enable-tool-search",
      description:
        "Hide individual MCP tools behind find-tool/execute-tool gateway tools for this run",
    },
    {
      name: "--mcp-config",
      description:
        "MCP server config as inline JSON or a JSON file path; overrides settings.json MCP servers",
      isRepeatable: true,
      args: { name: "cfg", template: "filepaths" },
    },
    {
      name: "--permission",
      description:
        "Tool-permission rule in 'tool-name:policy' format, e.g. git:deny",
      isRepeatable: true,
      args: { name: "rule" },
    },
    {
      name: "--skill",
      description: "Load a skill file or directory",
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    {
      name: ["-ns", "--no-skills"],
      description: "Disable skills discovery and loading",
    },
    {
      name: ["--rule", "--rules"],
      description: "Load a rule file or directory",
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    { name: "--no-rules", description: "Disable rule discovery and loading" },
    {
      name: "--prompt-template",
      description: "Load a prompt template file or directory",
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    {
      name: ["-np", "--no-prompt-templates"],
      description: "Disable prompt template discovery and loading",
    },
    {
      name: "--theme",
      description: "Load a theme file or directory",
      isRepeatable: true,
      args: { name: "path", template: "filepaths" },
    },
    { name: "--no-themes", description: "Disable theme discovery and loading" },
    {
      name: "--export",
      description: "Export session file to HTML and exit",
      args: [
        { name: "file", template: "filepaths" },
        { name: "output", template: "filepaths", isOptional: true },
      ],
    },
    {
      name: "--list-models",
      description: "List available models (alias: auggie model list)",
      args: { name: "search", isOptional: true },
    },
    {
      name: "--list-models-json",
      description: "List models as JSON",
      hidden: true,
    },
    {
      name: "--check-startup",
      description:
        "Boot, collect startup diagnostics, print JSON, exit (0=clean, 1=any issue)",
    },
    {
      name: "--check-indexing-worker",
      description: "Check the indexing worker and exit",
      hidden: true,
    },
    {
      name: "--disable-context-engine",
      description: "Disable the context engine",
      hidden: true,
    },
    {
      name: "--disable-subagents",
      description: "Disable subagents",
      hidden: true,
    },
    {
      name: "--verbose",
      description: "Force verbose startup (overrides quietStartup setting)",
    },
    {
      name: "--offline",
      description: "Disable startup network operations (same as PI_OFFLINE=1)",
    },
    logFile,
    logLevel,
    {
      name: "--cloud",
      description:
        "Enable cloud mode: stream this session to the Augment web UI",
      exclusiveOn: ["--no-cloud"],
    },
    {
      name: "--no-cloud",
      description:
        "Force-disable cloud mode (overrides --cloud and persisted state)",
    },
    {
      name: "--cloud-agent",
      description: "Bind to an existing cloud agent by id (implies --cloud)",
      args: { name: "agent-id" },
    },
    {
      name: "--parent-daemon-id",
      description: "Parent daemon VMID",
      args: { name: "id" },
      hidden: true,
    },
    {
      name: "--daemon-command-id",
      description: "Originating daemon command ID",
      args: { name: "id" },
      hidden: true,
    },
    {
      name: "--wait-for-indexing",
      description:
        "Block the first agent turn until workspace indexing completes",
    },
    {
      name: "--wait-for-indexing-on-retrieval",
      description:
        "Wait for primary workspace readiness before executing codebase-retrieval",
      hidden: true,
    },
    allowIndexing,
    {
      name: "--enhance-prompt",
      description: "Enhance prompt before sending (print mode only)",
      dependsOn: ["--print"],
    },
    { name: ["-v", "--version"], description: "Show version number" },
    help,
  ],
};

export default completionSpec;
