const completionSpec: Fig.Spec = {
  name: "amplifygen3",
  description:
    "Build, deploy, and manage web apps on Amplify.\n\nTo get started, run ``aws amplifygen3 create`` in your app directory. It creates the app and its IAM roles, and writes an amplify.jsonc file with the app settings. Then run ``aws amplifygen3 deploy`` to deploy the app, by default the app gets deployed to the preview environment",
  subcommands: [
    {
      name: "local",
      description:
        "Run and manage an Amplify app on a local development stack -- a single all-in-one {runtime} container (gateway, Postgres, auth) plus a Mailpit mail-catcher, requiring no cloud endpoint.\n\n- ``aws amplifygen3 local init`` sets up an app.\n- ``aws amplifygen3 local run`` boots the stack.\n- ``aws amplifygen3 local migration`` creates, applies and lists migrations.\n- ``aws amplifygen3 local backend`` adds a backend, seeds it and manages its users.\n- ``aws amplifygen3 local db`` and ``aws amplifygen3 local gen-types`` work with the database.\n- ``aws amplifygen3 local reset`` drops all local data and replays the migrations.\n- ``aws amplifygen3 local status`` and ``aws amplifygen3 local logs`` observe the stack.\n- ``aws amplifygen3 local stop`` and ``aws amplifygen3 local destroy`` shut it down",
      subcommands: [
        {
          name: "init",
          description:
            "Initialize a new Amplify app in the current directory: write an amplify.jsonc configuration file and, when the backend is active (fullstack), scaffold the local backend (migrations/ and .secrets/ directories, an amplify.local.json app file, and a gitignored local database password). When the backend is active and the directory has a package.json, also installs the backend client SDK (@aws-amplifygen3/backend-client-js, auth-js, postgrest-js and db-js) with the package manager the lock file names; pass --skip-install to leave package.json alone. amplify.jsonc always carries the full config; --type only selects which blocks are commented out. No cloud resources are created; use ``aws amplifygen3 create`` or ``aws amplifygen3 deploy`` for that",
          options: [
            {
              name: "--app",
              description:
                "App name. If you leave it out, ``aws amplifygen3 local init`` keeps the name already in amplify.jsonc. If there is none, it uses the name of the folder that holds the config file, which is the current directory unless --config points elsewhere",
              args: {
                name: "string",
              },
            },
            {
              name: "--type",
              description:
                'Which config blocks are active in amplify.jsonc (the file always contains both). "frontend-only" (default, also on a re-run of an existing app): deploy active, backend commented out. "fullstack": both active, local backend scaffolded',
              args: {
                name: "string",
              },
            },
            {
              name: "--config",
              description:
                "Path to the configuration file. Defaults to amplify.jsonc in the current directory",
              args: {
                name: "string",
              },
            },
            {
              name: "--force",
              description:
                "Write amplify.jsonc again from scratch (and amplify.local.json, for a fullstack app). This discards your edits to amplify.jsonc, including backend.auth, and resets the name to --app or the folder name. Without --force, a re-run keeps the name and the env, deploy and backend settings you wrote",
            },
            {
              name: "--skip-install",
              description:
                "Do not install the backend client SDK packages into package.json. Applies only with --type fullstack",
            },
          ],
        },
        {
          name: "run",
          description:
            "Start your app locally. What starts depends on which blocks are active in amplify.jsonc:\n\n- ``backend``: the local backend (gateway, Postgres database and auth) in a container, plus a Mailpit container that catches the email the backend sends.\n- ``deploy``: your frontend dev server (the ``dev`` script in package.json), in the foreground, given the local backend URL and publishable key as AMPLIFY_BACKEND_URL and AMPLIFY_BACKEND_PUBLISHABLE_KEY.\n\nWith both, the backend starts first. With no amplify.jsonc, ``aws amplifygen3 local run`` fails: ``aws amplifygen3 local init`` writes it. Ctrl+C stops the dev server; ``aws amplifygen3 local stop`` stops the backend and the dev server too, with everything the dev server started, even from another terminal or after this command has gone.\n\n**What the command does**\n\n1. Checks ``backend.auth`` in amplify.jsonc against the auth config schema, before anything starts.\n2. Pulls the local backend image, verifies its signature and runs it by digest. The image comes from public.ecr.aws/k2e6k2x7/local, with no login. --image-version pins a release. Offline, the command starts the image it last verified, for up to 7 days.\n3. Starts the backend and waits until it is healthy. A backend that is already running is kept as it is, unless amplify.jsonc (any part of it), .secrets/client_secrets.env, email-templates/ or the dev server's origin changed since it started: then it is recreated, once the new config is shown to boot.\n\n   Email templates in email-templates/ apply only when backend.auth names a real SMTP server reachable over TLS (STARTTLS, or implicit TLS on 465); the local Mailpit can't serve as that server.\n4. Applies pending ``migrations/*.sql`` (--skip-migrations only reports them). A migration that fails fails the command and leaves the backend running.\n5. Starts the frontend dev server and prints the app, backend, database, local console and mail URLs.\n\n**Files the command reads and writes**\n\nIn the project directory:\n\n- ``amplify.jsonc`` (read): which blocks to start, the app name and ``backend.auth``. The command never changes it.\n- ``amplify.local.json`` (read and written, gitignored): this machine's local state for the project. The command records the URLs and ports the backend got, the image it runs and the dev server's port in its ``local`` section; the other ``aws amplifygen3 local`` commands read them to reach the backend. When the file is missing, the command creates it and adds it to .gitignore.\n- ``.secrets/db_password`` (read; created when missing, gitignored): the local database password.\n- ``.secrets/client_secrets.env`` (read): the values of the ``${env:NAME}`` secrets ``backend.auth`` names.\n- ``migrations/*.sql`` (read): applied to the local database.\n\nIn your home directory, per user:\n\n- ``~/.aws/amplifygen3/verified-image-tags.json``: the image digests the command last verified, so it can start offline.\n\n**Ports**\n\n- The backend URL is http://localhost:3001, the database listens on localhost:5432 and the local console (a browser UI, on localhost only) is http://localhost:54323; each moves to the next free port when taken.\n- A port recorded in amplify.local.json is reused, and moves only when another process holds it.\n- The mail catcher's (Mailpit's) web UI and API are on http://localhost:8025, and move and are recorded the same way; ``aws amplifygen3 local status`` shows where.\n- A port set with --port, --db-port, --gui-port or --mail-port never moves: the command fails when it is busy.\n- The dev server keeps its port between runs; PORT, or a port your dev script or dev server config sets, wins. The command fails before starting anything when the dev server and the backend would share a port.\n\n**Notes**\n\n- Each checkout gets a local backend of its own (a clone or a worktree included), named after amplify.jsonc's ``name`` and a hash of the checkout's path. ``aws amplifygen3 local destroy`` in a checkout removes its backend.\n- A branch switch in one checkout keeps its backend and database: for data per branch, use one worktree per branch. The command warns when the backend was started from another checkout, and when the database holds migrations no file in migrations/ has.\n- The backend trusts the dev server's origin, and the command warns when it does not.\n- Next.js and Create React App dev servers are given localhost as their host, so other devices cannot reach them, unless you set a host (the command warns when yours is not a loopback address).\n- When Mailpit does not start, the command warns and goes on; it warns again when ``backend.auth`` sends sign-up or sign-in email and sets no ``platform.customEmail.smtp`` server",
          options: [
            {
              name: "--port",
              description:
                "Backend gateway port. Defaults to 3001, or the next free port",
              args: {
                name: "integer",
              },
            },
            {
              name: "--db-port",
              description:
                "Backend Postgres port. Defaults to 5432, or the next free port",
              args: {
                name: "integer",
              },
            },
            {
              name: "--gui-port",
              description:
                "Local console port. Defaults to 54323, or the next free port",
              args: {
                name: "integer",
              },
            },
            {
              name: "--mail-port",
              description:
                "Mail catcher (Mailpit) web UI and API port. Defaults to 8025, or the next free port",
              args: {
                name: "integer",
              },
            },
            {
              name: "--rebuild",
              description: "Force re-pull of the backend runtime image",
            },
            {
              name: "--image-version",
              description:
                "Run this release of the local backend image (for example 1.1.0) instead of the current one, also set by AWS_AMPLIFY_LOCAL_IMAGE_VERSION. Online it runs only once AWS Signer confirms it is not revoked, so it needs AWS credentials; when the registry cannot be read it runs, like the current release, the digest it named when last verified, for up to 7 days. The command warns on every start that it is pinned. A running stack keeps its image until ``aws amplifygen3 local stop``",
              args: {
                name: "string",
              },
            },
            {
              name: "--verify-image-signature",
              description:
                "Verify the local backend image's signature before running it. Always on: kept so existing scripts still work",
            },
            {
              name: "--no-verify-image-signature",
              description:
                "Run the local backend image without verifying its signature. It applies only to an image named by AWS_AMPLIFY_LOCAL_IMAGE: the released image always runs verified",
            },
            {
              name: "--skip-migrations",
              description:
                "Do not apply pending ``migrations/*.sql`` after the backend boots; just report how many are pending (``aws amplifygen3 local migration apply`` applies them)",
            },
          ],
        },
        {
          name: "migration",
          description:
            "Author, apply, and inspect SQL migrations for the local development stack. ``aws amplifygen3 local migration create`` scaffolds an empty timestamped migration file under migrations/. ``aws amplifygen3 local migration apply`` runs pending migrations against the running local stack. ``aws amplifygen3 local migration list`` shows applied vs. pending migrations. Replay migrations from scratch with ``aws amplifygen3 local reset``",
          subcommands: [
            {
              name: "create",
              description:
                "Scaffold an empty, timestamped SQL migration file under migrations/. The filename is migrations/_.sql, where the slug is derived from the description. The timestamp is the current UTC time, or one second past the latest migration file's when that is not earlier, so the new file sorts after every existing one. Local-only (writes a file; no cloud call). Apply it with ``aws amplifygen3 local migration apply``",
              options: [
                {
                  name: "--description",
                  description:
                    'Short description of the migration; used to build the migration filename slug. Quote multi-word values, for example: --description "add orders table"',
                  args: {
                    name: "string",
                  },
                },
              ],
            },
            {
              name: "apply",
              description:
                "Apply pending SQL migrations from the migrations/ directory to the local development stack started by ``aws amplifygen3 local run``. This command is local-only; to change a cloud database, use ``aws amplifygen3 deploy``. With --sql, a new migration file is generated (--migration-name required) and then applied along with any other pending migrations. After applying, it runs the security checks of ``aws amplifygen3 local db lint`` and prints their findings (warning and above) as warnings",
              options: [
                {
                  name: "--sql",
                  description:
                    "Inline SQL to apply. A timestamped migration file is generated from it (requires --migration-name) before the apply runs",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--migration-name",
                  description:
                    "Description used to name the generated migration file when --sql is provided",
                  args: {
                    name: "string",
                  },
                },
              ],
            },
            {
              name: "list",
              description:
                "Show applied vs. pending migrations for the local development stack: compares the ``migrations/*.sql`` files against the migrations the running local stack has applied (via its /mgmt/migrations endpoint). Requires the local stack running. For a cloud environment, use ``aws amplifygen3 migration list``",
            },
          ],
        },
        {
          name: "backend",
          description:
            "Work with the local stack's backend. ``aws amplifygen3 local backend add`` gives the app in this directory a backend. ``aws amplifygen3 local backend seed`` runs seed (data) SQL against it. ``aws amplifygen3 local backend user`` manages its sign-in users. For a cloud environment, use ``aws amplifygen3 backend``",
          subcommands: [
            {
              name: "add",
              description:
                "Add a backend to the app in the current directory: activate the backend block in amplify.jsonc and scaffold the local backend beside it (the migrations/ and .secrets/ directories, an amplify.local.json app file, and a gitignored local database password), then install the backend client SDK when the directory has a package.json.\n\nThis is the same thing ``aws amplifygen3 local init --type fullstack`` does, under the name that says what it is for. An app that already has a backend keeps the block it has, so running this twice is safe.\n\nThe app has to exist first: with no amplify.jsonc in the directory this fails and points at ``aws amplifygen3 local init``, rather than creating an app as a side effect of adding a backend. Like ``aws amplifygen3 local init``, it rewrites amplify.jsonc, so comments you added outside the deploy and backend blocks are not kept. No cloud resources are created; use ``aws amplifygen3 deploy`` for that",
              options: [
                {
                  name: "--config",
                  description:
                    "Path to the configuration file. Defaults to amplify.jsonc in the current directory",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--skip-install",
                  description:
                    "Do not install the backend client SDK packages into package.json",
                },
              ],
            },
            {
              name: "seed",
              description:
                "Run seed (data) SQL against the local development stack started by ``aws amplifygen3 local run``. Unlike migrations, seeds are data, not schema history: they are NOT recorded in the migration history and are re-runnable. Reads seed.sql from the current directory by default (override with --file) and applies it via POST /mgmt/seed. This command is local-only; to seed a cloud environment, use ``aws amplifygen3 backend seed``",
              options: [
                {
                  name: "--file",
                  description:
                    "Seed SQL file to apply, relative to the current directory. Defaults to seed.sql",
                  args: {
                    name: "string",
                  },
                },
              ],
            },
            {
              name: "user",
              description:
                "Manage the sign-in users of the local stack: ``create`` one with a password, ``list`` them, ``get``, ``edit`` or ``delete`` one by id or email. The commands call the local backend's auth admin API, signed with placeholder credentials (the local stack checks only that a request is signed), so they need no AWS credentials. For a cloud environment, use ``aws amplifygen3 backend user``",
              subcommands: [
                {
                  name: "create",
                  description: "Describe the command",
                  options: [
                    {
                      name: "--email",
                      description:
                        "Email of the new user. It must not be taken. If omitted, the command prompts for it; in CI (CI=true) you must pass it",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--name",
                      description:
                        "Display name of the new user (default: the part of the email before the @)",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--email-verified",
                      description: "Mark the email verified",
                    },
                  ],
                },
                {
                  name: "delete",
                  description: "Describe the command",
                  options: [
                    {
                      name: "--id",
                      description:
                        "Id of the user to delete, from ``aws amplifygen3 local backend user list``",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--email",
                      description:
                        "Email of the user to delete, matched case-insensitively. Pass --id or --email, not both. With neither, the command lists the users to pick from; in CI (CI=true) you must pass one",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: ["--yes", "-y"],
                      description:
                        "Skip the confirmation prompt and delete the user immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
                    },
                  ],
                },
                {
                  name: "edit",
                  description: "Describe the command",
                  options: [
                    {
                      name: "--id",
                      description:
                        "Id of the user to change, from ``aws amplifygen3 local backend user list``",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--email",
                      description:
                        "Email of the user to change, matched case-insensitively. Pass --id or --email, not both. With neither, the command lists the users to pick from; in CI (CI=true) you must pass one",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--name",
                      description: "New display name",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--new-email",
                      description:
                        "New email. No other user may have it. It is unverified unless --email-verified is also passed",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--email-verified",
                      description: "Mark the email verified",
                    },
                    {
                      name: "--password",
                      description:
                        "Set a new password, read from a hidden prompt or from standard input",
                    },
                  ],
                },
                {
                  name: "get",
                  description: "Describe the command",
                  options: [
                    {
                      name: "--id",
                      description:
                        "Id of the user to show, from ``aws amplifygen3 local backend user list``",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--email",
                      description:
                        "Email of the user to show, matched case-insensitively. Pass --id or --email, not both. With neither, the command lists the users to pick from; in CI (CI=true) you must pass one",
                      args: {
                        name: "string",
                      },
                    },
                  ],
                },
                {
                  name: "list",
                  description: "Describe the command",
                  options: [
                    {
                      name: "--email",
                      description:
                        "List only users whose email contains this text",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--name",
                      description:
                        "List only users whose name contains this text",
                      args: {
                        name: "string",
                      },
                    },
                    {
                      name: "--max-results",
                      description:
                        "Number of users to fetch per request, from 1 to 100. All matching users are listed either way",
                      args: {
                        name: "integer",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: "reset",
          description:
            "Drop ALL local data and replay the migrations from scratch against the local development stack: drops every object in the public schema and clears migration tracking, then replays every ``migrations/*.sql``. It also clears the auth users (with their sessions) and pending verifications. This is destructive: on a terminal it asks first, and answering no changes nothing and exits 0. Where it cannot ask (not a terminal, or CI mode) it requires --yes; without it, it changes nothing and fails with confirmation_required (exit 252). With --seed, seed.sql is re-applied after the replay",
          options: [
            {
              name: "--seed",
              description:
                "After replaying migrations, re-apply seed.sql from the current directory (if present)",
            },
            {
              name: "--yes",
              description:
                "Skip the confirmation prompt and reset the local data immediately. Required when the command runs without a terminal, where there is no prompt to answer",
            },
          ],
        },
        {
          name: "gen-types",
          description:
            "Emit the TypeScript \"Database\" type for the backend client SDK by introspecting the local development stack's Postgres schema. Reads the running stack's DB connection from amplify.local.json and runs the pg_catalog introspection with psql in the running stack's container ({runtime} required), then emits the Tables/Views/Functions/Enums/CompositeTypes shape the SDK's PostgREST query engine consumes. Writes them to types.ts in the current directory, or to --output-file, replacing a file already there. For a cloud environment's backend, use ``aws amplifygen3 backend gen-types``",
          options: [
            {
              name: "--schema",
              description:
                'Comma-separated list of Postgres schemas to generate types for. Defaults to "public"',
              args: {
                name: "string",
              },
            },
            {
              name: "--default-schema",
              description:
                'The schema that the tail helper generics, such as Tables and Enums, default to. Defaults to "public" when present, else the first requested schema',
              args: {
                name: "string",
              },
            },
            {
              name: "--postgrest-version",
              description:
                "When set, stamps the PostgrestVersion marker into the generated Database type",
              args: {
                name: "string",
              },
            },
            {
              name: "--output-file",
              description:
                "Path to write the generated TypeScript to. Defaults to types.ts in the current directory. A file already there is replaced",
              args: {
                name: "string",
              },
            },
            {
              name: "--language",
              description:
                'Output language. Only "typescript" is supported (the default)',
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "db",
          description:
            "Connect to and inspect the local development stack's Postgres database.\n\n- ``aws amplifygen3 local db token`` prints the connection string (with password) for your own psql/GUI client.\n- ``aws amplifygen3 local db connect`` opens an interactive psql shell.\n- ``aws amplifygen3 local db query`` runs a SQL statement and renders the rows.\n- ``aws amplifygen3 local db lint`` type-checks the schema's plpgsql functions (falling back to catalog smell checks).\n- ``aws amplifygen3 local db dump`` runs pg_dump.\n- ``aws amplifygen3 local db inspect`` runs one read-only diagnostic, such as pg_stat_*, locks or bloat.\n- ``aws amplifygen3 local db report`` runs every diagnostic and writes one CSV per command.\n\nAll but ``aws amplifygen3 local db token`` require the stack running and {runtime} installed (the psql/pg_dump client runs in the stack's container). These commands are local-only",
          subcommands: [
            {
              name: "token",
              description:
                "Print the connection string for the local development stack's Postgres database so you can connect with your own psql or GUI client. It logs in as amplify_admin, the login a deployed app uses, which the running stack hands out, so the stack must be running. Unlike a cloud backend, the local stack uses a static password (generated in .secrets/db_password), so there is no short-lived token to mint and nothing expires. On a terminal it prints a ready-to-run psql command; with --output or --query, or when the output is piped, the connection record (--output text --query data.uri prints the connection URL alone). It runs no client, so it does not need {runtime}",
            },
            {
              name: "connect",
              description:
                "Open an interactive psql shell against the local development stack's Postgres database. Runs psql in the stack's {runtime} container ({runtime} required; no host psql needed) and inherits your terminal, so you get a real psql prompt. Requires the stack running. Interactive only -- to run SQL from a script use ``aws amplifygen3 local db query``, and for scriptable connection info ``aws amplifygen3 local db token``. It logs in as amplify_admin, the login a deployed backend's database uses, so what a deployed backend refuses is refused here too: creating a schema with a reserved name, creating an extension not on the allowed list, switching role, and reading the auth schema beyond the id, name, email, emailVerified and createdAt columns of auth.\"user\". It can create schemas of its own and extensions on the allowed list",
            },
            {
              name: "query",
              description:
                "Run a SQL statement against the local development stack's Postgres database and render the result set. Provide the SQL as a positional argument or read it from a file with --file. Runs psql in the running stack's container ({runtime} required). Prints a table on a terminal; with --output or --query, or when the output is piped, prints the rows in the --output format (JSON by default), filtered by --query. It logs in as amplify_admin, the login a deployed backend's database uses, so what a deployed backend refuses is refused here too: creating a schema with a reserved name, creating an extension not on the allowed list, switching role, and reading the auth schema beyond the id, name, email, emailVerified and createdAt columns of auth.\"user\". It can create schemas of its own and extensions on the allowed list",
              options: [
                {
                  name: "--file",
                  description:
                    "Path to a .sql file to run when no inline SQL is given. It runs as inline SQL does",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--all-results",
                  description:
                    'Print every result of SQL that holds several statements. With --output or --query (and for a local command, when the output is piped), prints one entry per result in order: {"result", "columns", "rows", "rowCount"} for a result set, {"result", "command"} (plus "rowCount" when the command reports one) for a statement that returns no rows, such as BEGIN or INSERT. Without it, that output holds the rows of the one result set the SQL returned, and the command fails when it returned more than one. The table printed on a terminal always shows every result',
                },
              ],
              args: {
                name: "sql",
                description:
                  "The SQL statement to run. If omitted, provide the SQL with --file",
                isOptional: true,
              },
            },
            {
              name: "lint",
              description:
                "Type-check the local development stack's Postgres schema. Uses the plpgsql_check extension when installed to lint every plpgsql function; otherwise falls back to catalog smell checks (tables with no primary key, foreign keys with no covering index). Always runs row level security checks: RLS disabled on a table, policies on a table with RLS off, RLS on with no policy, tables and views anon and authenticated have no grant on, views that bypass RLS, functions with a mutable search_path, always-true write policies, and slow policy patterns. Runs psql in the running stack's container ({runtime} required). Use --level to set the minimum severity reported and --fail-on to exit non-zero when a finding at that severity is present (useful in CI)",
              options: [
                {
                  name: "--schema",
                  description:
                    'Schema to check. Repeatable, and accepts a comma-separated list. Defaults to "public"',
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--level",
                  description:
                    'Minimum severity to report (error, warning, performance, notice, info). Defaults to "warning"',
                  args: {
                    name: "string",
                    suggestions: [
                      "error",
                      "warning",
                      "performance",
                      "notice",
                      "info",
                    ],
                  },
                },
                {
                  name: "--fail-on",
                  description:
                    "Exit non-zero when a reported finding is at or above this severity. Omitted by default (always exit 0 on a clean run)",
                  args: {
                    name: "string",
                    suggestions: [
                      "error",
                      "warning",
                      "performance",
                      "notice",
                      "info",
                    ],
                  },
                },
              ],
            },
            {
              name: "dump",
              description:
                "Run pg_dump against the local development stack's Postgres database. Writes the dump to --output-file or prints it to stdout. With --schema the named schemas are dumped verbatim; without it, the schemas the backend manages itself (auth, the one recording applied migrations, and storage and realtime, which it reserves) are excluded so the dump captures your own data. Runs pg_dump in the running stack's container ({runtime} required)",
              options: [
                {
                  name: "--output-file",
                  description:
                    "Path to write the dump to. When omitted, the dump is printed to stdout",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--data-only",
                  description:
                    "Dump only the data, not the schema (pg_dump --data-only)",
                },
                {
                  name: "--schema",
                  description:
                    "Restrict the dump to this schema. Repeatable, and accepts a comma-separated list. When omitted, the backend's internal schemas are excluded. Not with --table: qualify the table instead (--table shop.orders)",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--table",
                  description:
                    "Dump only this table (pg_dump --table), for example public.slots. Repeatable, and accepts a comma-separated list. Each one must match a table, or the dump fails. The backend's internal schemas stay excluded. With --data-only, the dump holds just those rows, ready to load into another environment with psql",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--exclude",
                  description:
                    "Exclude a table from the dump (pg_dump --exclude-table). Repeatable, and accepts a comma-separated list",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--use-copy",
                  description:
                    "Dump data as COPY statements. This is already the default, so the flag is accepted for compatibility and has no effect",
                },
                {
                  name: "--keep-comments",
                  description:
                    "Keep object comments (COMMENT ON) in the dump. This is already the default, so the flag is accepted for compatibility and has no effect",
                },
              ],
            },
            {
              name: "inspect",
              description:
                "Run one read-only Postgres diagnostic against the local development stack and render its rows. Choose the diagnostic with the positional name (db-stats, bloat, blocking, calls, index-stats, locks, long-running-queries, outliers, replication-slots, role-stats, table-stats, vacuum-stats, traffic-profile). Runs psql in the running stack's container ({runtime} required). Some diagnostics (calls, outliers) require the pg_stat_statements extension. Use ``aws amplifygen3 local db report`` to run every diagnostic at once",
              args: {
                name: "name",
                description: "The diagnostic to run",
              },
            },
            {
              name: "report",
              description:
                'Run every read-only Postgres diagnostic against the local development stack and write one .csv per diagnostic into --output-dir (default: current directory). Runs psql in the running stack\'s container ({runtime} required). On a database without the pg_stat_statements extension, calls and outliers are skipped with a warning (listed under "skipped" in JSON) and the report still succeeds. Any other failed diagnostic fails the report before it writes a CSV. Use "db inspect " to run a single diagnostic',
              options: [
                {
                  name: "--output-dir",
                  description:
                    "Directory to write the CSV files into. Created if missing. Defaults to the current directory",
                  args: {
                    name: "string",
                  },
                },
              ],
            },
          ],
        },
        {
          name: "stop",
          description:
            "Stop the local development stack and the frontend dev server that ``aws amplifygen3 local run`` started, with everything the dev server spawned. It says which it stopped, the dev server by its process ID and port. Data persists in the named {runtime} volumes -- use ``aws amplifygen3 local run`` to restart, or ``aws amplifygen3 local destroy`` to wipe it",
        },
        {
          name: "status",
          description:
            "Show the current local app state: the local backend's name (the app's name and a hash of this checkout's path), the local container status, the recorded endpoint, database URL and local console URL, and a per-subsystem health report (gateway, db, auth) when the container is running, plus whether the Mailpit mail catcher that captures local auth email is running: its web UI URL when it is, and when it is not, the backend.auth settings that sign-up or sign-in needs it for",
        },
        {
          name: "logs",
          description:
            "Tail the local backend container's logs via \"{runtime_cli} logs\". Use --follow to stream new lines (Ctrl-C to stop) and --tail to control how many lines of history to show. Use --log-type backend-access or database to read the backend's request log or Postgres log instead, the same records the deployed backend delivers to CloudWatch",
          options: [
            {
              name: "--log-type",
              description:
                "Which log to read: ``container`` (the container's own output), ``backend-access`` (one JSON line per request), or ``database`` (one JSON line per Postgres log line). Default: container",
              args: {
                name: "string",
                suggestions: ["container", "backend-access", "database"],
              },
            },
            {
              name: "--tail",
              description:
                "Number of lines to show from the end (default: 100). For ``backend-access`` and ``database``, continues into the rotated files when the current file has fewer lines; local history is limited to the few rotated files the backend keeps",
              args: {
                name: "string",
              },
            },
            {
              name: "--follow",
              description: "Follow log output (stream new lines)",
            },
            {
              name: "--request-id",
              description:
                "Show only the lines of the request with this ID. Requires ``--log-type backend-access``; searches the current file and its rotated files. With --follow, then streams the request's new lines",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "destroy",
          description:
            "Stop the local development stack and permanently delete ALL local data: the local backend container and its data volume (the database), the Mailpit mail-catcher container with every email it caught, the network the two containers share, and any configuration-check container and network an interrupted ``aws amplifygen3 local run`` left behind. Project files (amplify.jsonc, amplify.local.json, migrations/, .secrets/) and downloaded images are kept. This is destructive: on a terminal it asks first, and answering no deletes nothing and exits 0. Where it cannot ask (not a terminal, or CI mode) it requires --yes; without it, it deletes nothing and fails with confirmation_required (exit 252), listing what would be removed",
          options: [
            {
              name: "--yes",
              description:
                "Skip the confirmation prompt and destroy the local stack immediately. Required when the command runs without a terminal, where there is no prompt to answer",
            },
          ],
        },
      ],
    },
    {
      name: "create",
      description:
        "Initialize a new Amplify app by resolving an app name, validating AWS credentials, provisioning cloud resources (IAM roles, app creation), and writing an amplify.jsonc configuration file",
      options: [
        {
          name: "--name",
          description:
            "Custom app name. Takes precedence over the name in amplify.jsonc, package.json, and the current directory name",
          args: {
            name: "string",
          },
        },
        {
          name: "--git",
          description:
            'Use a git repository as the asset source. Pass "." to infer the URL from the local git remotes, or pass an explicit URL. SSH URLs are normalized to HTTPS automatically',
          args: {
            name: "string",
          },
        },
        {
          name: "--git-owner",
          description:
            "GitLab account that owns the repository passed to --git. Needed only when multiple GitLab accounts are connected and the command can't prompt (e.g., CI=true); otherwise Amplify asks interactively. Ignored for GitHub repositories",
          args: {
            name: "string",
          },
        },
        {
          name: "--git-branch",
          description:
            "Production branch of the repository passed to --git. Pushes to this branch deploy to the production environment, and pushes to other branches deploy to the preview environment. A single branch name, not a pattern. Defaults to the repository's default branch, or main if it can't be read",
          args: {
            name: "string",
          },
        },
        {
          name: "--config",
          description:
            "Path to the configuration file. Defaults to amplify.jsonc in the current directory",
          args: {
            name: "string",
          },
        },
        {
          name: "--filter",
          description:
            "Create the app from a subdirectory of a monorepo. Later builds and deploys run from that subdirectory, while npm/yarn still resolve dependencies from the workspace root",
          args: {
            name: "string",
          },
        },
        {
          name: "--role-permissions-mode",
          description:
            "How much of its IAM role your app can use: 'scoped' (the default) or 'full'. 'scoped' limits the role to what the app's integrations need. 'full' gives the app every permission attached to the role; use it for custom integrations, or when the scoped policy would be longer than the 2,048-character limit AWS sets for it",
          args: {
            name: "string",
          },
        },
        {
          name: ["--yes", "-y"],
          description:
            "Install the framework adapter without asking. Nuxt, Astro and SvelteKit need an adapter package before the build can write its output directory, and create offers to install it. Pass this to accept up front, which is the only way to accept in a headless (CI=true) session, where there is no prompt to answer; without it a headless run prints the steps instead. Setting the adapter in the framework config is printed either way, to do by hand. No effect for Next.js, whose adapter is the build command. Shorthand: -y",
        },
      ],
    },
    {
      name: "deploy",
      description:
        "Deploy your app to an Amplify environment (preview by default). Use --prebuilt to upload output you have already built instead.\n\nIf no app with the resolved name exists, the command creates it, along with its IAM roles, before deploying.\n\nThe first line of output names the app being deployed to. When there is no config file (amplify.jsonc by default) and no --app, the name comes from package.json or the directory name, so the command says which and asks you to confirm it before deploying. --yes confirms it without asking. In a headless (CI=true) session, where there is nobody to ask, the deploy fails unless --app or --yes is passed.\n\nA source deploy is built in Amplify, so node_modules and the build output directory (deploy.output_directory) are left out of the upload even when .gitignore does not list them. Add a .amplifyignore file (same syntax as .gitignore) to exclude anything else.\n\nFor an app with a backend, the deployment runs against one branch of the environment's backend, and each branch has its own database. Amplify picks the branch: production in the production environment, and source-upload in any other environment. It creates the branch, with a new database, the first time a deploy needs it, including after the branch was deleted with ``aws amplifygen3 branch delete``. To deploy against another branch of the environment that already exists, pass --branch-arn. Only that deployment uses it: the next deploy without --branch-arn goes back to the branch Amplify picks.\n\nSymbolic links that point outside the upload directory are left out with a warning unless you pass --follow-symlinks. A link to a file the upload excludes (for example under .git or node_modules) is always left out. A link to a directory inside the upload directory is uploaded as a copy of that directory; a link to a directory outside it is always left out with a warning.\n\nOnce the deployment succeeds, the command reports whether the app's backend is READY, the branch the deployment ran against and which migrations it applied, then checks for up to a minute that the URL it printed (and the backend's /health) answers. A 401 or 403 counts as an answer: access control or a firewall rule refuses the check. The check only reports: the exit code is the deployment's, and it covers only the edge location this machine reaches. Ctrl-C stops the check, not the command.\n\nOn an environment with a gradual rollout, a deployment that succeeded does not serve all traffic yet. The output then ends with the ``aws amplifygen3 deployment get --watch`` command that follows the rollout, and says whether traffic moves to the new deployment in stages or waits for another deployment that is still rolling out.\n\nWith --output or --query, the progress goes to stderr and stdout carries one document: the deployment as ``aws amplifygen3 deployment get --id  --output json`` shows it, plus Readiness (the backend status and each URL checked, with its Status of SERVING, REFUSED or NOT_SERVING). With --no-wait, it is the created deployment",
      options: [
        {
          name: ["--app", "-a"],
          description:
            "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json, then the directory name. Both are looked up in the current directory, or in the --filter directory when --filter is set. Shorthand: -a",
          args: {
            name: "string",
          },
        },
        {
          name: ["--env", "-e"],
          description:
            "Environment to deploy to. Defaults to preview. Shorthand: -e",
          args: {
            name: "string",
          },
        },
        {
          name: "--branch-arn",
          description:
            "Deploy against this branch of the backend instead of the one Amplify picks. Pass the branch ARN that ``aws amplifygen3 branch get`` shows, such as arn:aws:amplifygen3:us-east-1:123456789012:app/my-app/environment/preview/branch/feature-x. The branch must belong to the app and the --env environment, and must already exist: Amplify never creates a branch for it. In the production environment only the production branch is accepted. Requires an existing app with a backend, and cannot be combined with --allow-destroy",
          args: {
            name: "string",
          },
        },
        {
          name: ["--config", "-c"],
          description:
            "Path to the configuration file to read the app name and build settings from. Defaults to amplify.jsonc. The path is relative to the current directory, or to the --filter directory when --filter is set. The file is uploaded as amplify.jsonc, in place of any amplify.jsonc in the uploaded files, so the build uses it too; local files are not changed. Shorthand: -c",
          args: {
            name: "string",
          },
        },
        {
          name: "--filter",
          description:
            "Deploy an app that lives in a subdirectory of a monorepo (e.g., apps/web). Files are still uploaded from the current directory (the workspace root), and the build runs from the subdirectory. For an existing app, a subdirectory other than the root directory already stored on the app is refused before anything is uploaded (a deploy can't change it); change it with ``aws amplifygen3 app edit --root-dir``. Cannot be combined with --prebuilt",
          args: {
            name: "string",
          },
        },
        {
          name: "--logs",
          description:
            "Stream the deployment log to the terminal while the deployment runs. Has no effect with --no-wait",
        },
        {
          name: "--prebuilt",
          description:
            "Deploy build output you already built locally, instead of uploading the source and building it in Amplify. Pass a directory (zipped for you) or a zip file, as a path or file:// URI. With no value, uses the directory set in deploy.output_directory in the config file. A node_modules folder inside the directory is always uploaded, even if .gitignore or .amplifyignore excludes it, because dependencies are not reinstalled for a prebuilt deploy. For an app with a backend, a directory upload also carries the migrations folder next to the config file, since build output does not contain it, unless the directory has a migrations folder of its own. A zip file is uploaded as it is, so it needs its own migrations folder at its root",
          args: {
            name: "string",
            isOptional: true,
          },
        },
        {
          name: "--no-wait",
          description:
            "Exit as soon as the deployment is created instead of waiting for it to finish. The deployment ID, a console link to monitor it, and the ``aws amplifygen3 deployment get --watch`` command that waits for its result are still printed",
        },
        {
          name: "--allow-destroy",
          description:
            "Allow the deploy to delete the app's backend when the cloud app has one but amplify.jsonc no longer declares a backend block. Deleting the backend deletes the database and sign-in users of every environment, production included, whatever --env says, and cannot be undone. The deploy lists what it would delete and asks for confirmation first (pass --yes to skip the prompt). In every other case the flag has no effect and the deploy says so. Without this flag the deploy proceeds normally and the backend is left in place",
        },
        {
          name: ["--yes", "-y"],
          description:
            "Confirm without being asked. With no config file (amplify.jsonc by default) and no --app, it confirms the app name taken from package.json or the directory name. With --allow-destroy, it skips the confirmation prompt and deletes the backend immediately. Required for either in a headless (CI=true) session, where there is no prompt to answer: without it the deploy fails before anything is created or uploaded. Shorthand: -y",
        },
        {
          name: "--allow-install",
          description:
            "Install the framework adapter without asking. Nuxt, Astro and SvelteKit need an adapter package before the build can write its output directory, and deploy offers to install it when the app does not have it yet. Pass this to accept up front, which is the only way to accept in a headless (CI=true) session, where there is no prompt to answer; without it a headless run prints the steps and the deploy continues. Setting the adapter in the framework config is printed either way, to do by hand. No effect with --prebuilt, which runs no build, or for Next.js, whose adapter is the build command. Named apart from --yes, which confirms the app name and backend deletion",
        },
        {
          name: "--create-publishable-key",
          description:
            "Mint a new publishable key for the backend branch and inject it into this deployment instead of reusing the branch's current key. This is the first half of a key rotation: the new key is what this deployment and every later one carry, while the old key keeps working until you revoke it with ``aws amplifygen3 backend publishable-key revoke``. Revoking first instead would break the running app. Anything holding the old key -- a client you ship separately, another service -- has to be moved over before you revoke it. An app without a backend has no keys, and passing this flag there makes the service refuse the whole deploy, so only use it on an app with a backend",
        },
        {
          name: "--follow-symlinks",
          description:
            "Upload files that symbolic links point to outside the upload directory (the current directory, or the --prebuilt directory), under the name of the link. Without this flag those links are left out with a warning. The files are published at your deployment URL, so use this only for links you trust; each one is listed after the upload. Links to directories outside the upload directory, links whose target is missing, and links to files the upload excludes are always left out. Has no effect when --prebuilt is a zip file",
        },
      ],
    },
    {
      name: "deployment",
      description:
        "Manage the deployments of an Amplify app. Every deploy creates a new deployment, which you can list, inspect, and switch between",
      subcommands: [
        {
          name: "create",
          description:
            "Deploy your app to an Amplify environment (preview by default). Use --prebuilt to upload output you have already built instead.\n\nIf no app with the resolved name exists, the command creates it, along with its IAM roles, before deploying.\n\nThe first line of output names the app being deployed to. When there is no config file (amplify.jsonc by default) and no --app, the name comes from package.json or the directory name, so the command says which and asks you to confirm it before deploying. --yes confirms it without asking. In a headless (CI=true) session, where there is nobody to ask, the deploy fails unless --app or --yes is passed.\n\nA source deploy is built in Amplify, so node_modules and the build output directory (deploy.output_directory) are left out of the upload even when .gitignore does not list them. Add a .amplifyignore file (same syntax as .gitignore) to exclude anything else.\n\nFor an app with a backend, the deployment runs against one branch of the environment's backend, and each branch has its own database. Amplify picks the branch: production in the production environment, and source-upload in any other environment. It creates the branch, with a new database, the first time a deploy needs it, including after the branch was deleted with ``aws amplifygen3 branch delete``. To deploy against another branch of the environment that already exists, pass --branch-arn. Only that deployment uses it: the next deploy without --branch-arn goes back to the branch Amplify picks.\n\nSymbolic links that point outside the upload directory are left out with a warning unless you pass --follow-symlinks. A link to a file the upload excludes (for example under .git or node_modules) is always left out. A link to a directory inside the upload directory is uploaded as a copy of that directory; a link to a directory outside it is always left out with a warning.\n\nOnce the deployment succeeds, the command reports whether the app's backend is READY, the branch the deployment ran against and which migrations it applied, then checks for up to a minute that the URL it printed (and the backend's /health) answers. A 401 or 403 counts as an answer: access control or a firewall rule refuses the check. The check only reports: the exit code is the deployment's, and it covers only the edge location this machine reaches. Ctrl-C stops the check, not the command.\n\nOn an environment with a gradual rollout, a deployment that succeeded does not serve all traffic yet. The output then ends with the ``aws amplifygen3 deployment get --watch`` command that follows the rollout, and says whether traffic moves to the new deployment in stages or waits for another deployment that is still rolling out.\n\nWith --output or --query, the progress goes to stderr and stdout carries one document: the deployment as ``aws amplifygen3 deployment get --id  --output json`` shows it, plus Readiness (the backend status and each URL checked, with its Status of SERVING, REFUSED or NOT_SERVING). With --no-wait, it is the created deployment",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json, then the directory name. Both are looked up in the current directory, or in the --filter directory when --filter is set. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to deploy to. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Deploy against this branch of the backend instead of the one Amplify picks. Pass the branch ARN that ``aws amplifygen3 branch get`` shows, such as arn:aws:amplifygen3:us-east-1:123456789012:app/my-app/environment/preview/branch/feature-x. The branch must belong to the app and the --env environment, and must already exist: Amplify never creates a branch for it. In the production environment only the production branch is accepted. Requires an existing app with a backend, and cannot be combined with --allow-destroy",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name and build settings from. Defaults to amplify.jsonc. The path is relative to the current directory, or to the --filter directory when --filter is set. The file is uploaded as amplify.jsonc, in place of any amplify.jsonc in the uploaded files, so the build uses it too; local files are not changed. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: "--filter",
              description:
                "Deploy an app that lives in a subdirectory of a monorepo (e.g., apps/web). Files are still uploaded from the current directory (the workspace root), and the build runs from the subdirectory. For an existing app, a subdirectory other than the root directory already stored on the app is refused before anything is uploaded (a deploy can't change it); change it with ``aws amplifygen3 app edit --root-dir``. Cannot be combined with --prebuilt",
              args: {
                name: "string",
              },
            },
            {
              name: "--logs",
              description:
                "Stream the deployment log to the terminal while the deployment runs. Has no effect with --no-wait",
            },
            {
              name: "--prebuilt",
              description:
                "Deploy build output you already built locally, instead of uploading the source and building it in Amplify. Pass a directory (zipped for you) or a zip file, as a path or file:// URI. With no value, uses the directory set in deploy.output_directory in the config file. A node_modules folder inside the directory is always uploaded, even if .gitignore or .amplifyignore excludes it, because dependencies are not reinstalled for a prebuilt deploy. For an app with a backend, a directory upload also carries the migrations folder next to the config file, since build output does not contain it, unless the directory has a migrations folder of its own. A zip file is uploaded as it is, so it needs its own migrations folder at its root",
              args: {
                name: "string",
                isOptional: true,
              },
            },
            {
              name: "--no-wait",
              description:
                "Exit as soon as the deployment is created instead of waiting for it to finish. The deployment ID, a console link to monitor it, and the ``aws amplifygen3 deployment get --watch`` command that waits for its result are still printed",
            },
            {
              name: "--allow-destroy",
              description:
                "Allow the deploy to delete the app's backend when the cloud app has one but amplify.jsonc no longer declares a backend block. Deleting the backend deletes the database and sign-in users of every environment, production included, whatever --env says, and cannot be undone. The deploy lists what it would delete and asks for confirmation first (pass --yes to skip the prompt). In every other case the flag has no effect and the deploy says so. Without this flag the deploy proceeds normally and the backend is left in place",
            },
            {
              name: ["--yes", "-y"],
              description:
                "Confirm without being asked. With no config file (amplify.jsonc by default) and no --app, it confirms the app name taken from package.json or the directory name. With --allow-destroy, it skips the confirmation prompt and deletes the backend immediately. Required for either in a headless (CI=true) session, where there is no prompt to answer: without it the deploy fails before anything is created or uploaded. Shorthand: -y",
            },
            {
              name: "--allow-install",
              description:
                "Install the framework adapter without asking. Nuxt, Astro and SvelteKit need an adapter package before the build can write its output directory, and deploy offers to install it when the app does not have it yet. Pass this to accept up front, which is the only way to accept in a headless (CI=true) session, where there is no prompt to answer; without it a headless run prints the steps and the deploy continues. Setting the adapter in the framework config is printed either way, to do by hand. No effect with --prebuilt, which runs no build, or for Next.js, whose adapter is the build command. Named apart from --yes, which confirms the app name and backend deletion",
            },
            {
              name: "--create-publishable-key",
              description:
                "Mint a new publishable key for the backend branch and inject it into this deployment instead of reusing the branch's current key. This is the first half of a key rotation: the new key is what this deployment and every later one carry, while the old key keeps working until you revoke it with ``aws amplifygen3 backend publishable-key revoke``. Revoking first instead would break the running app. Anything holding the old key -- a client you ship separately, another service -- has to be moved over before you revoke it. An app without a backend has no keys, and passing this flag there makes the service refuse the whole deploy, so only use it on an app with a backend",
            },
            {
              name: "--follow-symlinks",
              description:
                "Upload files that symbolic links point to outside the upload directory (the current directory, or the --prebuilt directory), under the name of the link. Without this flag those links are left out with a warning. The files are published at your deployment URL, so use this only for links you trust; each one is listed after the upload. Links to directories outside the upload directory, links whose target is missing, and links to files the upload excludes are always left out. Has no effect when --prebuilt is a zip file",
            },
          ],
        },
        {
          name: "list",
          description:
            "List the deployments of an Amplify app, across all environments or for one environment with --env. Shows each deployment's ID, environment, status, creation time, and URL (the deployment's own address, which serves that deployment whichever one is active). Each environment's active deployment, the one its environment URL serves, is marked (ACTIVE) after its ID, so a rollback shows as the mark moving",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Only list deployments for this environment (e.g., preview, production). If omitted, deployments for all environments are listed. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "get",
          description:
            "Show details for one deployment: its ID, status, the status reason code and reason when there is one, creation time, commit (for git deployments), the backend branch it ran against (for an app with a backend), the migrations it applied and skipped, environment variables (sensitive values masked), and a deployment URL that reaches this deployment directly, bypassing any traffic split. By default the command shows the environment's active deployment, or its newest one when no deployment is routed (before a first deployment succeeds); pass --id to pick another.\n\nFor a failed deployment, the output ends with the ``aws amplifygen3 logs get`` command that shows its full build and migration log.\n\nIf a gradual rollout is shifting traffic to a new deployment, the output also shows its progress: strategy, the canary deployment it moves traffic to and the stable one it moves it from, current stage, traffic split, status, elapsed time, and when it next advances. A deployment that succeeded during another deployment's rollout is marked Queued: it gets no traffic until that rollout ends, and then starts its own. These values are a snapshot of when the command ran. Pass --watch to keep the view updating until the rollout and the deployment finish; for a queued deployment, until its own rollout ends",
          options: [
            {
              name: "--id",
              description:
                "ID of the deployment to show. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. If omitted, shows the active deployment of the environment set by --env, or its newest deployment when none is routed. Fails if that environment has no deployment yet. During a gradual rollout, the active deployment is the stable one, which served before the rollout started. It stays the default until the rollout completes, even after the canary gets most of the traffic. Pass the canary's ID to show it",
              args: {
                name: "string",
              },
            },
            {
              name: "--watch",
              description:
                "Keep the view updating until the rollout and the deployment finish (for a queued deployment, its own rollout), instead of printing it once. Exits non-zero if the deployment fails, the rollout is cancelled, or either is still running after 2 hours (for a queued deployment, 2 hours from the start of its own rollout). Press Ctrl-C to stop watching early",
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment the deployment belongs to. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "abort",
          description:
            "Stop a gradual rollout that is in progress in an environment and send all traffic back to the previous deployment. The new deployment is kept in history, not deleted. The rollout is picked by --env, not by a deployment ID.\n\nOnly a rollout that is in progress can be stopped. If the environment's rollout has already finished, was already stopped, or already sends all traffic to the new deployment, the command changes nothing and fails with exit 251. To go back to the previous deployment after a rollout has completed, run ``aws amplifygen3 rollback``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment whose rollout to stop. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "promote",
          description:
            "Make an earlier deployment the environment's active deployment, the one its environment URL serves. Use this to roll back, or forward, to a specific deployment. Nothing is rebuilt, and the change reaches all visitors in about 5 to 10 seconds. The previously active deployment stays in history and can be promoted again later. The deployment you promote must have succeeded.\n\nTo go back to the previous deployment without looking up its ID, use ``aws amplifygen3 rollback``.\n\nWhile a gradual rollout is in progress the command fails (exit 251): stop the rollout first with ``aws amplifygen3 deployment abort``, or wait for it to finish",
          options: [
            {
              name: "--id",
              description:
                "ID of the deployment to promote. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Find IDs with ``aws amplifygen3 deployment list``",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment the deployment belongs to. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "disable",
          description:
            "Remove the branch and pull-request preview URLs that point at a deployment, so they stop serving it. Only those URLs (routing aliases) are deleted. The deployment stays in history, and the deployment's own URL, the DomainName shown by ``aws amplifygen3 deployment get``, is not affected at all and keeps working. This command does not take a deployment offline. If no preview URL points at the deployment, the command does nothing.\n\nYou cannot disable the environment's active deployment, because the environment's own URL points at it and removing that would take the environment offline. Switch the environment to another deployment first with ``aws amplifygen3 deployment promote`` or ``aws amplifygen3 rollback``",
          options: [
            {
              name: "--id",
              description:
                "ID of the deployment whose preview URLs to remove. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Find IDs with ``aws amplifygen3 deployment list``",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment the deployment belongs to. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "authorize",
          description:
            "Authorize a pull request from a forked repository so its preview deployment can build. Amplify does not build fork pull requests on its own, because they contain code from outside your repository: the build is held and no deployment is created until you authorize the commit with this command. The deployment then builds and appears in ``aws amplifygen3 deployment list``.\n\nAuthorization covers one commit, so each new push to the pull request must be authorized again. Authorizing the same commit twice is safe: a waiting event is sent once. Fork pull-request previews must be turned on for the environment with ``aws amplifygen3 env edit --deploy-on-fork-pull-request enable``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to deploy the pull request to. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "commit-hash",
            description:
              "Full 40-character hash of the pull request's latest commit (not a merge commit). Get it from the authorization link in the pull-request comment, or with ``gh pr view PR-NUMBER --json headRefOid --jq .headRefOid``",
          },
        },
      ],
    },
    {
      name: "rollback",
      description:
        "Switch an environment back to its previous successful deployment. The environment URL moves from the active deployment to the newest successful deployment created before it. Newer deployments are skipped, such as a cancelled canary, so a rollback never moves forward. Nothing is rebuilt, and the change reaches all visitors in about 5 to 10 seconds. Each deployment's own URL is not affected.\n\nPass --id to roll back only if that deployment is still the active one, which is useful in scripts. If the environment has no active deployment, or --id names a deployment that is not the active one, the command makes no change and exits 0. If --id names no deployment of the environment, the command fails with a not-found error. If no successful deployment is older than the active one, it fails. To switch to a specific deployment instead, use ``aws amplifygen3 deployment promote``.\n\nWhile a gradual rollout is in progress the command fails (exit 251): run ``aws amplifygen3 deployment abort`` instead, which stops the rollout and sends all traffic back to the previous deployment",
      options: [
        {
          name: ["--env", "-e"],
          description:
            "Environment to roll back. Defaults to preview. Shorthand: -e",
          args: {
            name: "string",
          },
        },
        {
          name: "--id",
          description:
            "Roll back only if this deployment is the environment's active deployment; otherwise the command makes no change. The ID must name a deployment of the environment, or the command fails with a not-found error. Find IDs with ``aws amplifygen3 deployment list``",
          args: {
            name: "string",
          },
        },
        {
          name: ["--app", "-a"],
          description:
            "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
          args: {
            name: "string",
          },
        },
        {
          name: ["--config", "-c"],
          description:
            "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
          args: {
            name: "string",
          },
        },
      ],
    },
    {
      name: "app",
      description: "Commands for managing Amplify apps",
      subcommands: [
        {
          name: "create",
          description:
            "Initialize a new Amplify app by resolving an app name, validating AWS credentials, provisioning cloud resources (IAM roles, app creation), and writing an amplify.jsonc configuration file",
          options: [
            {
              name: "--name",
              description:
                "Custom app name. Takes precedence over the name in amplify.jsonc, package.json, and the current directory name",
              args: {
                name: "string",
              },
            },
            {
              name: "--git",
              description:
                'Use a git repository as the asset source. Pass "." to infer the URL from the local git remotes, or pass an explicit URL. SSH URLs are normalized to HTTPS automatically',
              args: {
                name: "string",
              },
            },
            {
              name: "--git-owner",
              description:
                "GitLab account that owns the repository passed to --git. Needed only when multiple GitLab accounts are connected and the command can't prompt (e.g., CI=true); otherwise Amplify asks interactively. Ignored for GitHub repositories",
              args: {
                name: "string",
              },
            },
            {
              name: "--git-branch",
              description:
                "Production branch of the repository passed to --git. Pushes to this branch deploy to the production environment, and pushes to other branches deploy to the preview environment. A single branch name, not a pattern. Defaults to the repository's default branch, or main if it can't be read",
              args: {
                name: "string",
              },
            },
            {
              name: "--config",
              description:
                "Path to the configuration file. Defaults to amplify.jsonc in the current directory",
              args: {
                name: "string",
              },
            },
            {
              name: "--filter",
              description:
                "Create the app from a subdirectory of a monorepo. Later builds and deploys run from that subdirectory, while npm/yarn still resolve dependencies from the workspace root",
              args: {
                name: "string",
              },
            },
            {
              name: "--role-permissions-mode",
              description:
                "How much of its IAM role your app can use: 'scoped' (the default) or 'full'. 'scoped' limits the role to what the app's integrations need. 'full' gives the app every permission attached to the role; use it for custom integrations, or when the scoped policy would be longer than the 2,048-character limit AWS sets for it",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Install the framework adapter without asking. Nuxt, Astro and SvelteKit need an adapter package before the build can write its output directory, and create offers to install it. Pass this to accept up front, which is the only way to accept in a headless (CI=true) session, where there is no prompt to answer; without it a headless run prints the steps instead. Setting the adapter in the framework config is printed either way, to do by hand. No effect for Next.js, whose adapter is the build command. Shorthand: -y",
            },
          ],
        },
        {
          name: "edit",
          description:
            "Display or update app-level settings for an Amplify app. The app name is resolved the same way as ``aws amplifygen3 app create``: --app, then amplify.jsonc, then package.json, then the current directory name. The first non-empty source wins.\n\nWith no settable flags, starts an interactive prompt to pick and change settings. In CI (CI=true), where that prompt can't run, the command fails instead of silently doing nothing; pass a setting flag, or run ``aws amplifygen3 app get`` to view current settings. With one or more settable flags, applies them all in a single update and prints a confirmation. This command never modifies amplify.jsonc.\n\nBuild-setting flags (--install-command, --build-command, --output-dir, --root-dir) apply to the whole app, not a single environment, and a value in amplify.jsonc overrides them at deploy time.\n\nGit flags (--git, --git-branch, --git-owner) connect the app to a git repository, change an existing connection, or remove it. Connecting or changing it also sets the branches the production and preview environments deploy from: production deploys the production branch, and preview deploys every other branch. Removing it reverts the app to local-asset deploys, pushes no longer deploy, and the environments stop tracking branches.\n\n--backend adds a backend to the app or (with --allow-destroy) removes it. It changes only the cloud app: run ``aws amplifygen3 local init --type fullstack`` to add the backend block to amplify.jsonc and create the placeholder files",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--config",
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory",
              args: {
                name: "string",
              },
            },
            {
              name: "--install-command",
              description:
                "App-level install command (e.g., npm ci), used for every environment unless overridden by amplify.jsonc at deploy time",
              args: {
                name: "string",
              },
            },
            {
              name: "--build-command",
              description:
                "App-level build command (e.g., npm run build), used for every environment unless overridden by amplify.jsonc at deploy time",
              args: {
                name: "string",
              },
            },
            {
              name: "--output-dir",
              description:
                "App-level build output directory (e.g., .amplify), used for every environment unless overridden by amplify.jsonc at deploy time",
              args: {
                name: "string",
              },
            },
            {
              name: "--root-dir",
              description:
                'App root directory inside a monorepo (e.g., apps/web). Pass "" to clear it back to the framework default',
              args: {
                name: "string",
              },
            },
            {
              name: "--git",
              description:
                'Connect the app to a git repository, switch an already-connected app to a different one, or pass "" to disconnect it. Pass "." to infer the URL from the local git remotes, or pass an explicit URL. SSH URLs are normalized to HTTPS automatically. Connecting or switching also sets the production environment to deploy the production branch and the preview environment to deploy every other branch, replacing the branches they tracked before. Without --git-branch, the production branch is the stored one for the same repository, and the repository\'s default branch for a different one (main if it can\'t be read). To track other branches afterwards, use ``amplifygen3 env edit --git-branch``. Disconnecting stops pushes from deploying, and every environment stops tracking branches',
              args: {
                name: "string",
              },
            },
            {
              name: "--git-branch",
              description:
                "The app's production branch (e.g., main). Requires the app to already be connected, or connected via --git in the same command. Also sets the production environment to deploy this branch and the preview environment to deploy every other branch. A single branch name, not a pattern. To track other branches, use ``amplifygen3 env edit --git-branch``",
              args: {
                name: "string",
              },
            },
            {
              name: "--git-owner",
              description:
                "GitLab account that owns the repository passed to --git. The account must be connected to Amplify and able to access the repository; if it is not, the command says how to connect one that is. Requires --git, so to switch to another account, pass the repository again with it. Without this flag, Amplify asks which account to use, which it can't do when several GitLab accounts are connected and CI=true. Ignored for GitHub repositories",
              args: {
                name: "string",
              },
            },
            {
              name: "--backend",
              description:
                "'add' or 'remove'. 'add' gives the app a backend: a database and sign-in for every environment, created in a few minutes. 'remove' deletes the backend, with the database and sign-in users of every environment, production included, and cannot be undone. It needs --allow-destroy and cannot be combined with other settings. Local files, amplify.jsonc included, are not changed: run ``aws amplifygen3 local init --type fullstack`` to add the backend block, and remove the block after removing the backend, or the next deploy adds one again",
              args: {
                name: "string",
                suggestions: ["add", "remove"],
              },
            },
            {
              name: "--allow-destroy",
              description:
                "Confirm that --backend remove may delete the app's backend, with the database and sign-in users of every environment. Required for --backend remove, and rejected without it. There is no prompt, so this flag is the confirmation",
            },
            {
              name: "--firewall-web-acl",
              description:
                'ARN of the AWS WAF web ACL to use as the app\'s firewall. Must be a global (CloudFront-scope) web ACL. Pass "" to remove it. Applied separately from the other settings here, so it can succeed or fail on its own. Calls AWS WAF, which calls Amplify with your credentials. To attach a web ACL, the caller needs ``wafv2:AssociateWebACL``, ``wafv2:GetPermissionPolicy``, and ``wafv2:PutPermissionPolicy`` on the web ACL, and ``amplifygen3:AssociateWebACL`` on the app. To remove it, the caller needs ``wafv2:DisassociateWebACL``, ``wafv2:GetPermissionPolicy``, and ``wafv2:PutPermissionPolicy`` on the web ACL, and ``amplifygen3:DisassociateWebACL`` on the app. These are in addition to the Amplify permissions the other settings use',
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "delete",
          description:
            "Delete an Amplify app after asking for confirmation. The app name is resolved the same way as ``aws amplifygen3 app create``: --app, then amplify.jsonc, then package.json, then the current directory name. The first non-empty source wins.\n\nThe command asks y/N before deleting. Pass --yes to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer.\n\nAmplify deletes the app's environments and deployments server-side along with the app, and every environment's backend database, including all of its tables, rows and auth users. No final snapshot is taken, and the data cannot be recovered. The databases are deleted in the background, which can take a few minutes after the command returns. Before that, the command removes the IAM roles created for each environment. Role cleanup is best-effort: a failure is reported as a warning and does not stop the app from being deleted. Running the command again for an app that no longer exists exits 0 with a \"nothing was deleted\" message.\n\nIntegrations are not deleted; remove them with ``aws amplifygen3 integration delete``. The app's log groups, under /aws/amplifygen3// in CloudWatch Logs, are kept. Local files such as amplify.jsonc and package.json are preserved",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--config",
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Skip the confirmation prompt and delete the app immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
            },
          ],
        },
        {
          name: "get",
          description:
            "Show an app: its name and ARN, its Git repository and production branch if one is connected, its build settings, its firewall, when it was created and last updated, and each environment with its URL.\n\nFor an app with a backend, it also shows the backend status and, for each environment, the settings the backend of its active deployment's branch runs: the database capacity and backup retention applied to its database, and whether an auth config is set (``env get`` prints it). A setting the service has not reported shows ``-``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "list",
          description:
            "List the Amplify apps in your account, with the time each one was last updated. To see the details of one, run ``aws amplifygen3 app get --app NAME``",
        },
      ],
    },
    {
      name: ["integration", "integ"],
      description:
        "Manage integrations. An integration gives your app the details it needs to use a resource, such as an S3 bucket, an Aurora DSQL cluster, or Amazon Bedrock models, by passing them to the app as environment variables when it is deployed. For s3, dsql, and bedrock integrations, the app's IAM role is also allowed to use the resource. Integrations belong to your AWS account and Region, so one integration can be connected to environments in several apps.\n\nStart with ``aws amplifygen3 integration connect``: pass a type, such as s3, to register a resource that already exists and connect it to an environment. Run ``aws amplifygen3 integration connect TYPE help`` to see the flags for a type. Run ``aws amplifygen3 integration get --name NAME`` to see the environment variables an integration passes to your app.\n\nAlso available as ``aws amplifygen3 integ``",
      subcommands: [
        {
          name: "list",
          description:
            'List the integrations in your AWS account and Region. Shows each integration\'s name, type, when it was last updated, and the apps it is connected to ("-" if none). The type is shown as its full ID, for example aws:s3:bucket for an s3 integration. To see which environments of each app use an integration, run ``aws amplifygen3 integration get --name NAME``',
        },
        {
          name: "get",
          description:
            "Show one integration: its type, when it was created, the resource it points to, the environment variables it passes to your app (with the deployed name when a prefix renames one), and the environments of each app it is connected to",
          options: [
            {
              name: ["--name", "-n"],
              description: "Name of the integration to show. Shorthand: -n",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "edit",
          description:
            "Change an existing integration. Use --prefix or --no-prefix to rename the environment variables it passes to your app; this is the only change for s3, dsql, and bedrock integrations. For custom integrations you can also add, change, or remove the variables themselves; variables you do not mention stay as they are. The app gets the changes the next time each connected environment is deployed.\n\nWith no change flags, the command lets you pick what to change interactively; in CI (CI=true), where it cannot prompt, it fails instead. The interactive prompt changes the prefix and plaintext variables only. To set a secret, pass --integ-secret-env-var with --integ-secret-env-file.\n\nThe resource an integration points to and its tags cannot be changed. To use a different resource, delete the integration and connect a new one",
          options: [
            {
              name: ["--name", "-n"],
              description: "Name of the integration to edit. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: "--id",
              description:
                "Not editable: an integration always points to the resource it was created with. To use a different resource, delete the integration and connect a new one",
              args: {
                name: "string",
              },
            },
            {
              name: "--arn",
              description:
                "Not editable: an integration always points to the resource it was created with. To use a different resource, delete the integration and connect a new one",
              args: {
                name: "string",
              },
            },
            {
              name: "--prefix",
              description:
                "Prefix added to the name of every environment variable the integration passes to your app, so KEY is deployed as PREFIX_KEY. Start with an uppercase letter, then use uppercase letters, digits, and underscores. Values are not changed. Cannot be combined with --no-prefix",
              args: {
                name: "string",
              },
            },
            {
              name: "--no-prefix",
              description:
                "Remove the prefix, so every environment variable goes back to its original name. Cannot be combined with --prefix",
            },
            {
              name: "--integ-env-var",
              description:
                "Add or change a plaintext environment variable, as KEY=VALUE. VALUE cannot be empty. Repeat the flag for more. Custom integrations only",
              args: {
                name: "string",
              },
            },
            {
              name: "--integ-secret-env-var",
              description:
                "Add or change a secret environment variable, by name. Repeat the flag for more. The value is read from the file given with --integ-secret-env-file, so it never appears in your shell history. Custom integrations only",
              args: {
                name: "string",
              },
            },
            {
              name: "--integ-secret-env-file",
              description:
                "Path to a dotenv file, one KEY=VALUE per line (the same format as ``aws amplifygen3 var upload``). Only the keys named with --integ-secret-env-var are read; other keys are ignored. Custom integrations only",
              args: {
                name: "string",
              },
            },
            {
              name: "--integ-env-var-unset",
              description:
                "Remove an environment variable, by name. Repeat the flag for more. A variable cannot be set and removed in the same command. Custom integrations only",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "delete",
          description:
            "Delete an integration, after asking for confirmation. The AWS resource it points to, such as an S3 bucket, is not deleted.\n\nAn integration that is still connected to an environment cannot be deleted. Run ``aws amplifygen3 integration get --name NAME`` to see where it is connected, and remove each connection with ``aws amplifygen3 integration disconnect``. Deleting an integration that does not exist does nothing and exits 0.\n\nThe command asks y/N before deleting. Pass --yes (-y) to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer",
          options: [
            {
              name: ["--name", "-n"],
              description: "Name of the integration to delete. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Skip the confirmation prompt and delete the integration immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
            },
          ],
        },
        {
          name: "connect",
          description:
            "Connect an integration to one or more environments of an app. To register a resource as a new integration, pass its type first, for example ``aws amplifygen3 integration connect s3 --name assets --id my-bucket``. Run ``aws amplifygen3 integration connect TYPE help`` for the flags of a type. The resource must already exist; this command never creates it.\n\nWithout a type, the command connects an integration that already exists. Passing a type with the name of an existing integration also connects that integration rather than creating a second one, but it fails if the type or the resource is different, or if you pass --prefix, --tags, or an environment-variable flag. Change an existing integration with ``aws amplifygen3 integration edit``. Connecting to an environment that is already connected does nothing.\n\nIf the integration is registered but connecting it fails, the integration is kept; fix the problem and run the command again, or change the integration with ``aws amplifygen3 integration edit`` if the fix is to the integration itself. The app gets the integration's environment variables and access the next time the environment is deployed",
          options: [
            {
              name: ["--name", "-n"],
              description: "Name of the integration. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to connect the integration to. Repeat the flag for several environments, for example -e preview -e production. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "disconnect",
          description:
            "Disconnect an integration from an app's environment. The integration itself is kept and stays connected to any other environments. The app keeps the integration's environment variables until the environment is deployed again. If the integration is not connected to the environment, the command does nothing",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the integration to disconnect. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to disconnect the integration from, such as preview or production. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: ["access-control", "ac"],
      description:
        "Control who can open the deployments of an Amplify app. When an environment has access control on, visitors must sign in through the app's identity provider, either IAM Identity Center or an OIDC provider, before they can see the site.\n\nFirst set up the identity provider with ``aws amplifygen3 access-control edit --type ``. Then turn access control on or off for each environment with ``aws amplifygen3 access-control enable`` and ``aws amplifygen3 access-control disable``, and change who is allowed in with ``aws amplifygen3 access-control edit --scope`` or ``--rule``. enable and edit act on the preview environment unless you pass -e; disable needs -e.\n\nAlso available as ``aws amplifygen3 ac``",
      subcommands: [
        {
          name: "enable",
          description:
            "Turn on access control for one or more environments, so visitors must sign in before they can open a deployment. The app needs an identity provider first; set one up with ``aws amplifygen3 access-control edit``. By default every deployment requires sign-in and anyone who signs in is allowed; change this with --scope and --rule.\n\nTurning access control on takes a moment. The command waits briefly to confirm it; pass --watch to keep waiting until each environment is ready. Repeat -e for several environments",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to turn access control on for. Defaults to preview. Repeat the flag for several environments, for example -e preview -e production. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--scope",
              description:
                "Which deployments require sign-in: 'all' (the default) for every deployment, or 'non-active' for every deployment except the active deployment, the one the environment URL serves, which stays public",
              args: {
                name: "string",
                suggestions: ["all", "non-active"],
              },
            },
            {
              name: "--rule",
              description:
                "Who is allowed in after signing in: 'any-authenticated-user' (the default) for anyone who signs in, or 'user-claims' for only users whose token claims match --rule-conditions",
              args: {
                name: "string",
                suggestions: ["any-authenticated-user", "user-claims"],
              },
            },
            {
              name: "--rule-conditions",
              description:
                'Conditions for --rule user-claims, as a JSON array of objects with key, operator, and value, for example ``[{"key": "email", "operator": "ends-with", "value": "@example.com"}]``. The operator is equals, contains, begins-with, or ends-with. Up to 25 conditions. Required with --rule user-claims',
              args: {
                name: "string",
              },
            },
            {
              name: "--client-token",
              description:
                "A unique string that makes retries safe: running the command again with the same token does not repeat the change",
              args: {
                name: "string",
              },
            },
            {
              name: "--watch",
              description:
                "Wait until each environment's access control is active or fails, instead of only checking briefly. In CI or when run by an agent, the wait stops after 60 seconds unless you pass --timeout; the command then exits non-zero and reports that the change is still in progress",
            },
            {
              name: "--timeout",
              description:
                "How long --watch waits before it stops, for example 30s, 5m, or 1h. Defaults to 10m in a terminal and 60s in CI or when run by an agent. Has no effect without --watch",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "disable",
          description:
            "Turn off access control for one or more environments, so their deployments are public again and no sign-in is needed. The app's identity provider stays set up, so you can turn access control back on later with ``aws amplifygen3 access-control enable``.\n\nThe command runs right away, without a confirmation prompt. An environment that already has access control off is not an error. Turning access control off takes a moment; pass --watch to wait until each environment is off, or check later with ``aws amplifygen3 access-control list``. Repeat -e for several environments",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to turn access control off for. Repeat the flag for several environments, for example -e preview -e production. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--watch",
              description:
                "Wait until each environment's access control is turned off (or the removal fails), instead of returning right away. In CI or when run by an agent, the wait stops after 60 seconds unless you pass --timeout; the command then exits non-zero and reports that the change is still in progress",
            },
            {
              name: "--timeout",
              description:
                "How long --watch waits before it stops, for example 30s, 5m, or 1h. Defaults to 10m in a terminal and 60s in CI or when run by an agent. Has no effect without --watch",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "edit",
          description:
            "Set up the app's identity provider, or change who can open an environment.\n\nWith --scope, --rule, or --rule-conditions, the command changes who can open an environment that already has access control on (turn it on with ``aws amplifygen3 access-control enable``): the preview environment, or the ones you name with -e. It waits briefly to confirm the change; pass --watch to keep waiting until it is applied. Repeat -e for several environments.\n\nWith --type, the command configures the identity provider that all environments sign in with: --type team uses IAM Identity Center, and --type oidc uses an OpenID Connect provider and needs --issuer, --client-id, and either --client-secret or --client-secret-arn. The OIDC and Identity Center flags imply their --type (team when none is given). Running it again replaces the provider; the replacement takes a moment, and --watch waits for it. --clear removes the provider, which works only once no environment has access control on. These flags cannot be combined with -e",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to change. Defaults to preview. Repeat the flag for several environments. Not used with the identity provider flags (--type, --clear, and the OIDC and Identity Center flags). Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--watch",
              description:
                "Wait until the identity provider, or with -e the access control of each environment, has finished updating or fails. In CI or when run by an agent, the wait stops after 60 seconds unless you pass --timeout; the command then exits non-zero and reports that the change is still in progress",
            },
            {
              name: "--timeout",
              description:
                "How long --watch waits before it stops, for example 30s, 5m, or 1h. Defaults to 10m in a terminal and 60s in CI or when run by an agent. Has no effect without --watch",
              args: {
                name: "string",
              },
            },
            {
              name: "--type",
              description:
                "Identity provider to use: 'team' (the default) for IAM Identity Center, or 'oidc' for an OpenID Connect provider. The OIDC flags, such as --issuer, work only with --type oidc, and --instance-arn and --group-id only with --type team",
              args: {
                name: "string",
                suggestions: ["oidc", "team"],
              },
            },
            {
              name: "--clear",
              description:
                "Remove the app's identity provider. This fails while any environment still has access control on; turn it off first with ``aws amplifygen3 access-control disable``",
            },
            {
              name: "--issuer",
              description:
                "Issuer URL of the OIDC provider, starting with https://. Required with --type oidc",
              args: {
                name: "string",
              },
            },
            {
              name: "--client-id",
              description:
                "Client ID of the app you registered with the OIDC provider. Required with --type oidc",
              args: {
                name: "string",
              },
            },
            {
              name: "--client-secret",
              description:
                "Prompt for the OIDC client secret without showing it, or read it from stdin when piped, so it never appears on the command line. Use this or --client-secret-arn",
            },
            {
              name: "--client-secret-arn",
              description:
                "ARN of a Secrets Manager secret that holds the OIDC client secret. The CLI reads the secret with your credentials, so you need secretsmanager:GetSecretValue on it. Use this or --client-secret",
              args: {
                name: "string",
              },
            },
            {
              name: "--token-type",
              description:
                "Which token from the provider to check: 'id' (the default) for the ID token, or 'access' for the access token",
              args: {
                name: "string",
                suggestions: ["id", "access"],
              },
            },
            {
              name: "--token-validation",
              description:
                "Audience (aud) value the token must carry to be accepted. Repeat the flag for several values, up to 10",
              args: {
                name: "string",
              },
            },
            {
              name: "--authorization-endpoint",
              description:
                "URL of the provider's sign-in (authorization) endpoint, starting with https://. Set it only to use a different endpoint than the one in the provider's discovery document",
              args: {
                name: "string",
              },
            },
            {
              name: "--token-endpoint",
              description:
                "URL of the provider's token endpoint, starting with https://. Set it only to use a different endpoint than the one in the provider's discovery document",
              args: {
                name: "string",
              },
            },
            {
              name: "--grant-type",
              description:
                "OAuth grant used at sign-in: 'code-with-pkce' (the default) or 'code'. Use 'code' only if the provider does not support PKCE",
              args: {
                name: "string",
                suggestions: ["code", "code-with-pkce"],
              },
            },
            {
              name: "--refresh-token-strategy",
              description:
                "How sign-in asks the provider for a refresh token, which keeps users signed in: 'no-scope' (the default) does not request the ``offline_access`` scope, and 'offline-access-scope' does. Pass 'offline-access-scope' for providers that only issue refresh tokens for that scope (for example Okta, Auth0 or Entra), otherwise users are signed out when the ID token expires",
              args: {
                name: "string",
                suggestions: ["offline-access-scope", "no-scope"],
              },
            },
            {
              name: "--authorize-request-param",
              description:
                "Extra parameter to add to the sign-in request sent to the provider, as key=value, for example prompt=select_account. Repeat the flag for several, up to 20",
              args: {
                name: "string",
              },
            },
            {
              name: "--token-request-param",
              description:
                "Extra parameter to send when exchanging the sign-in code for tokens, as key=value. Repeat the flag for several, up to 20",
              args: {
                name: "string",
              },
            },
            {
              name: "--instance-arn",
              description:
                "ARN of the IAM Identity Center instance to use with --type team. Defaults to the account's instance",
              args: {
                name: "string",
              },
            },
            {
              name: "--group-id",
              description:
                "ID of an IAM Identity Center group whose members are allowed in. Use with --type team",
              args: {
                name: "string",
              },
            },
            {
              name: "--scope",
              description:
                "Which deployments require sign-in: 'all' for every deployment, or 'non-active' for every deployment except the active deployment, the one the environment URL serves, which stays public. Use with -e",
              args: {
                name: "string",
                suggestions: ["all", "non-active"],
              },
            },
            {
              name: "--rule",
              description:
                "Who is allowed in after signing in: 'any-authenticated-user' for anyone who signs in, or 'user-claims' for only users whose token claims match --rule-conditions, which is then required. Use with -e",
              args: {
                name: "string",
                suggestions: ["any-authenticated-user", "user-claims"],
              },
            },
            {
              name: "--rule-conditions",
              description:
                'New conditions for the user-claims rule, as a JSON array of objects with key, operator, and value, for example ``[{"key": "email", "operator": "ends-with", "value": "@example.com"}]``. The operator is equals, contains, begins-with, or ends-with. A caller matching any one condition is admitted; conditions are OR-combined, not AND, so adding one widens access. Up to 25 conditions. Replaces the environment\'s current conditions. Use with -e',
              args: {
                name: "string",
              },
            },
            {
              name: "--client-token",
              description:
                "A unique string that makes retries safe: running the command again with the same token does not repeat the change. Use with -e",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "get",
          description:
            "Show the access control setup of an app or of one environment.\n\nWithout -e, shows the app's identity provider and every environment that has access control on. With -e, shows the environment's scope, rule, rule conditions, and status, and fails if access control is not on for it. The OIDC client secret is never shown",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to show. If omitted, the command shows the identity provider and the environments that have access control on. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "list",
          description:
            "List the environments of an app that have access control on, with the identity provider, rule, scope, and status of each. Rule conditions are not shown; see them with ``aws amplifygen3 access-control get -e NAME``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--max-results",
              description:
                "Number of environments to fetch per request, from 1 to 100. All environments are listed either way",
              args: {
                name: "integer",
              },
            },
          ],
        },
      ],
    },
    {
      name: "var",
      description:
        "Manage the environment variables of an Amplify app environment, including secrets. Secret values are never displayed; they show as ``******``. Use ``aws amplifygen3 var upload`` and ``aws amplifygen3 var download`` to copy variables between an environment and a local .env file.\n\nVariables that come from integrations are managed with ``aws amplifygen3 integration`` and cannot be changed here",
      subcommands: [
        {
          name: "download",
          description:
            "Save the variables of an environment to a local dotenv file, replacing the file if it already exists. Variables provided by integrations are included, with the values they have at deploy time.\n\nSecrets are written with an empty value, so no secret is saved on disk. Fill in their values before uploading the file again with ``aws amplifygen3 var upload``, which rejects empty values",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--env",
              description:
                "Environment to download the variables of. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "file",
            description:
              "Path of the dotenv file to write. Defaults to .env in the current directory",
            isOptional: true,
          },
        },
        {
          name: "get",
          description:
            "Show the value of one environment variable. A secret is shown as ``******``; its value cannot be revealed, including with --output. --output also shows the type and scope. The command fails if the variable does not exist",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--env",
              description:
                "Environment to read the variable from. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "key",
            description: "Name of the variable to show",
          },
        },
        {
          name: "list",
          description:
            "List the environment variables of an environment, sorted by name. Secrets are shown as ``******``; their values cannot be revealed, including with --output. A variable scoped to the build, the runtime or the backend shows its scope after the value. Variables provided by integrations are left out unless you pass --all, which also names the integration each one comes from",
          options: [
            {
              name: "--all",
              description:
                "Also list the variables provided by integrations connected to the environment. If one has the same name as a variable you set, your variable is shown",
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--env",
              description:
                "Environment to list the variables of. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "set",
          description:
            "Set one environment variable, replacing it if it already exists. Pass --secret to store it as a secret: the value is then read from a hidden prompt, or from standard input when piped, so it never appears in your shell history. Repeat -e to set the variable in several environments at once.\n\nA variable with the same name as one provided by an integration cannot be set, because its value comes from the integration.\n\nWhen the backend settings in amplify.jsonc reference the variable as ${env:NAME} (a secret in backend.auth, for example) and it ends up with scope ALL, the command warns that the build and the runtime receive it too, and shows the command that sends it to the backend only",
          options: [
            {
              name: "--secret",
              description:
                "Store the variable as a secret. Its value is read from a hidden prompt, or from standard input when piped, and is never displayed after it is stored. Same as --type SENSITIVE",
            },
            {
              name: "--type",
              description:
                "'PLAINTEXT' (the default) or 'SENSITIVE'. 'SENSITIVE' is the same as --secret",
              args: {
                name: "string",
                suggestions: ["PLAINTEXT", "SENSITIVE"],
              },
            },
            {
              name: "--comment",
              description:
                "Note to store with the variable, up to 1024 characters",
              args: {
                name: "string",
              },
            },
            {
              name: "--scope",
              description:
                "Where the variable is delivered. A new variable defaults to 'ALL' (the build and the runtime). 'BACKEND' sends it only to the app's backend, never to the build or the runtime, which is what an auth config needs to reference it as ${env:NAME} (with --secret). Left out, an existing variable keeps the scope it already has",
              args: {
                name: "string",
                suggestions: ["ALL", "BACKEND"],
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to set the variable in. Defaults to preview. Repeat the flag for several environments, for example -e preview -e production. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
          args: [
            {
              name: "key",
              description:
                "Name of the variable. Starts with a letter and contains only letters, digits, and underscores, up to 128 characters",
            },
            {
              name: "value",
              description:
                "Value of the variable, up to 4096 characters. Leave it out with --secret; the value is then read from a hidden prompt or from standard input",
              isOptional: true,
            },
          ],
        },
        {
          name: "unset",
          description:
            "Remove one environment variable from one or more environments. If the variable does not exist in an environment, the command fails for that environment and changes nothing there",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to remove the variable from. Defaults to preview. Repeat the flag for several environments, for example -e preview -e production. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "key",
            description: "Name of the variable to remove",
          },
        },
        {
          name: "upload",
          description:
            "Upload the variables in a local dotenv file to an environment. Variables in the file are added, or replace ones with the same name; variables in the environment that are not in the file are kept. Variables with the same name as one provided by an integration are skipped, and the command lists them. Every variable needs a value; the command fails on an empty one.\n\nYou choose which variables to store as secrets, either in a prompt or with --secrets. In CI (CI=true), where it cannot prompt, you must pass --secrets.\n\nWith several environments, every environment is read before any is written, so one that cannot be read stops the command before anything changes. One secret selection applies to all of them, and each environment gets its own result line",
          options: [
            {
              name: "--secrets",
              description:
                'Comma-separated names of the variables to store as secrets, for example API_KEY,DB_PASSWORD. Skips the prompt. Pass "" to store none of them as secrets',
              args: {
                name: "string",
              },
            },
            {
              name: "--scope",
              description:
                "Where the uploaded variables are delivered, applied to every variable in the file: a dotenv file has no syntax for a per-variable scope. A new variable defaults to 'ALL'. Left out, an existing variable keeps the scope it already has. To scope one variable on its own, use ``aws amplifygen3 var set --scope``",
              args: {
                name: "string",
                suggestions: ["ALL", "BUILD", "RUNTIME", "BACKEND"],
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to upload the variables to. Defaults to preview. Repeat the flag for several environments, for example -e preview -e production. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "file",
            description:
              "Path of the dotenv file to upload, one KEY=VALUE per line (a shell-style export prefix, export KEY=VALUE, is accepted). Defaults to .env in the current directory",
            isOptional: true,
          },
        },
      ],
    },
    {
      name: "env",
      description: "Manage the named environments attached to an Amplify app",
      subcommands: [
        {
          name: "create",
          description:
            "Add an environment, such as staging or qa, to an Amplify app. Every app already has preview and production environments, created by ``aws amplifygen3 app create``. The command also creates an IAM role for the new environment. Deploy to it with ``aws amplifygen3 deploy -e NAME``. With --git-branch, a push to a matching branch also deploys to it",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the new environment. Up to 63 letters, digits, and hyphens, not starting or ending with a hyphen. Cannot be preview or production. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: "--role-permissions-mode",
              description:
                "How much of its IAM role your app can use: 'scoped' (the default) or 'full'. 'scoped' limits the role to what the app's integrations need. 'full' gives the app every permission attached to the role; use it for custom integrations, or when the scoped policy would be longer than the 2,048-character limit AWS sets for it",
              args: {
                name: "string",
              },
            },
            {
              name: "--auth-config",
              description:
                "Path to the new environment's auth config file, a JSONC file holding the same object as ``backend.auth`` in ``amplify.jsonc``. It is checked against the auth config schema before anything is created. A secret is referenced as ``${env:NAME}``, which must name a backend secret variable, and a new environment has none yet, so set a config that names secrets with ``env edit`` after ``var set``",
              args: {
                name: "string",
              },
            },
            {
              name: "--backup-retention-days",
              description:
                "The backend database's backup retention days, 1 to 35. Omitted, the plan's default",
              args: {
                name: "string",
              },
            },
            {
              name: "--max-backend-capacity-units",
              description:
                "The backend database's capacity ceiling, in backend capacity units (BCUs), 1 to 256. Omitted, the plan's default",
              args: {
                name: "string",
              },
            },
            {
              name: "--git-branch",
              description:
                "Branch the new environment deploys from, or a pattern that matches several branches, such as ``release/*``. Start a pattern with ! to exclude branches. Repeat the flag for more (up to 50). A push to a matching branch deploys to the environment. To also build pull-request previews, run ``aws amplifygen3 env edit --deploy-on-pull-request enable`` afterwards. The app must be connected to a git repository. Without this flag, the environment tracks no branches",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "delete",
          description:
            "Delete an environment from an Amplify app, after asking for confirmation. This deletes the environment and its backend database, if it has one, including all of its tables, rows and auth users. No final snapshot is taken, and the data cannot be recovered. The database is deleted in the background, which can take a few minutes after the command returns. The output lists the backend branch being deleted.\n\nThe IAM role Amplify created for the environment is deleted too; a role you supplied yourself is left in place. The environment's log groups, under /aws/amplifygen3/// in CloudWatch Logs, are kept. The preview and production environments cannot be deleted.\n\nThe command asks y/N before deleting. Pass --yes to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to delete. Defaults to preview, which cannot be deleted, so always pass this flag. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Skip the confirmation prompt and delete the environment immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
            },
          ],
        },
        {
          name: "edit",
          description:
            "Change the settings of one environment: its IAM role and permissions, how new deployments roll out, log sampling, its backend auth settings, database size and backup retention, and which Git branches it deploys from. Pass one or more setting flags to change them in a single update. With no setting flags, the command shows the current settings and lets you pick which to change; in CI (CI=true), where it cannot prompt, it fails instead.\n\nLogs delivered to Amazon S3 need a bucket: name your own with --access-log-s3-bucket, --firewall-log-s3-bucket or --database-log-s3-bucket, or pass --managed-bucket to use the app's managed bucket for each log type: the one its other environments deliver to, or a new one when none has it yet. Once an environment has a bucket, it is kept until you name another.\n\nThe Git flags (--git-branch, --deploy-on-push, --deploy-on-pull-request, --deploy-on-fork-pull-request) need the app to be connected to a Git repository; connect one with ``aws amplifygen3 app edit --git``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to edit. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--role-arn",
              description:
                "ARN of the IAM role your app runs as in this environment",
              args: {
                name: "string",
              },
            },
            {
              name: "--skew-protection",
              description:
                "'enable' or 'disable'. When enabled, a visitor keeps being served by the deployment their page was loaded from, so a new deployment does not break pages that are already open",
              args: {
                name: "string",
                suggestions: ["enable", "disable"],
              },
            },
            {
              name: "--auto-promote",
              description:
                "'enable' or 'disable'. When enabled, each new deployment becomes the active deployment once it succeeds. When disabled, a new deployment becomes active only after you run ``aws amplifygen3 deployment promote``",
              args: {
                name: "string",
                suggestions: ["enable", "disable"],
              },
            },
            {
              name: "--access-log-cwl-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the access logs sent to CloudWatch Logs. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-s3-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the access logs sent to Amazon S3. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-cwl-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the firewall (AWS WAF) logs sent to CloudWatch Logs. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-s3-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the firewall (AWS WAF) logs sent to Amazon S3. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-scope",
              description:
                "Which requests the firewall logs record: 'all-requests' or 'blocked-only'. The environment must have a firewall log sampling rate, set in this command or earlier",
              args: {
                name: "string",
                suggestions: ["all-requests", "blocked-only"],
              },
            },
            {
              name: "--database-log-cwl-sampling-rate",
              description:
                "Percentage of the backend's database (Postgres) log lines (0 to 100) delivered to CloudWatch Logs. 0 turns these logs off. Database log delivery is available only in some AWS Regions; where it is not available, the service rejects the change and explains why",
              args: {
                name: "string",
              },
            },
            {
              name: "--database-log-s3-sampling-rate",
              description:
                "Percentage of the backend's database (Postgres) log lines (0 to 100) delivered to Amazon S3. 0 turns these logs off. Database log delivery is available only in some AWS Regions; where it is not available, the service rejects the change and explains why",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-s3-bucket",
              description:
                "Amazon S3 bucket the access logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --access-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-s3-bucket",
              description:
                "Amazon S3 bucket the firewall (AWS WAF) logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --firewall-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--database-log-s3-bucket",
              description:
                "Amazon S3 bucket the database (Postgres) logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --database-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--managed-bucket",
              description:
                "Deliver each log type this command sends to Amazon S3 without a bucket flag to the app's managed bucket for that log type. There is one per log type, shared by the app's environments: when another environment of the app already delivers these logs to its managed bucket, that bucket is reused. Otherwise the command creates one in your account regional namespace, where only your account can create buckets, named ag3-<type>-logs-<app>-<account>-<region>-an (for example ag3-firewall-logs-my-app-111122223333-us-east-1-an). When the app name does not fit the 63 characters of a bucket name, it is shortened and followed by an 8-character hash of the full app name. A new bucket blocks public access, uses SSE-S3 encryption, and lets only CloudWatch Logs deliveries from your account write to it",
            },
            {
              name: "--skew-cookie-max-age",
              description:
                "How long, in seconds (0 to 604800), a visitor keeps being served by the deployment their page was loaded from. Only meaningful with skew protection on. Supply it together with --skew-protection enable the first time you turn protection on for an environment that has no stored value, which the service rejects otherwise",
              args: {
                name: "string",
              },
            },
            {
              name: "--auth-config",
              description:
                "Path to this environment's auth config file, the same JSONC object as ``backend.auth`` in ``amplify.jsonc``. The file is checked against the auth config schema before anything is sent, and its comments are stripped on the way. An empty file resets the environment to the backend's default auth settings. The setting is stored now and applied by the environment's next deployment.\n\nA secret belongs in a backend environment variable, referenced from the file as ``${env:NAME}``, never written in it. The variable has to exist in this environment already, and be both backend-scoped and secret, or the service rejects the config: create it first with ``aws amplifygen3 var set NAME --secret --scope BACKEND``",
              args: {
                name: "string",
              },
            },
            {
              name: "--backup-retention-days",
              description:
                "How many days of backups the backend database keeps in this environment, 1 to 35. Your plan may allow fewer than 35. Stored now and applied by the environment's next deployment, which is also when it starts widening what ``backend restore-window`` reports",
              args: {
                name: "string",
              },
            },
            {
              name: "--max-backend-capacity-units",
              description:
                "Ceiling the backend database may scale up to in this environment, in backend capacity units (BCUs), 1 to 256. The database's usage is reported in BCU-hours. Your plan may allow fewer than 256. Stored now and applied by the environment's next deployment",
              args: {
                name: "string",
              },
            },
            {
              name: "--rollout",
              description:
                "How new deployments take over traffic in this environment. 'instant' moves all traffic at once. 'canary-10pct-5m', 'canary-10pct-15m', and 'canary-10pct-30m' send 10% of traffic to the new deployment for 5, 15, or 30 minutes, then the rest. 'linear-10pct-1m', 'linear-10pct-3m', and 'linear-10pct-10m' add 10% of traffic every 1, 3, or 10 minutes. Only 'instant' is allowed on the preview environment",
              args: {
                name: "string",
                suggestions: [
                  "instant",
                  "canary-10pct-5m",
                  "canary-10pct-15m",
                  "canary-10pct-30m",
                  "linear-10pct-1m",
                  "linear-10pct-3m",
                  "linear-10pct-10m",
                ],
              },
            },
            {
              name: "--role-permissions-mode",
              description:
                "How much of its IAM role your app can use: 'scoped' (the default) or 'full'. 'scoped' limits the role to what the app's integrations need. 'full' gives the app every permission attached to the role; use it for custom integrations, or when the scoped policy would be longer than the 2,048-character limit AWS sets for it",
              args: {
                name: "string",
              },
            },
            {
              name: "--git-branch",
              description:
                'Branch this environment deploys from, or a pattern that matches several branches. Repeat the flag for more (up to 50); the values replace the current list rather than adding to it. Pass "" to stop tracking branches',
              args: {
                name: "string",
              },
            },
            {
              name: "--deploy-on-push",
              description:
                "'enable' or 'disable'. Deploy automatically when commits are pushed to a tracked branch. To enable it, the environment must track a branch (--git-branch, in this command or earlier)",
              args: {
                name: "string",
                suggestions: ["enable", "disable"],
              },
            },
            {
              name: "--deploy-on-pull-request",
              description:
                "'enable' or 'disable'. Build a preview for each pull request from the same repository that targets a tracked branch. To enable it, the environment must track a branch (--git-branch, in this command or earlier)",
              args: {
                name: "string",
                suggestions: ["enable", "disable"],
              },
            },
            {
              name: "--deploy-on-fork-pull-request",
              description:
                "'enable' or 'disable'. Build a preview for each pull request from a forked repository that targets a tracked branch. Because the code comes from outside your repository, each commit builds only after you run ``aws amplifygen3 deployment authorize``. To enable it, the environment must track a branch (--git-branch, in this command or earlier). An app with a backend can't enable it, because a fork's code would run against the backend's databases",
              args: {
                name: "string",
                suggestions: ["enable", "disable"],
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "get",
          description:
            'Show one environment: its URL, its active deployment and that deployment\'s status, its rollout strategy, its permission mode, the git branches it tracks and which git events deploy it, its firewall log rates, and its backend config.\n\nThe backend config is shown twice when both are known. "Applied" is what the backend of the active deployment\'s branch runs: the database capacity and backup retention applied to its database, and the auth config the active deployment sent. "Stored" is what ``env edit`` or ``env create`` set on the environment. A setting the service has not reported shows ``(not reported)``',
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to show. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "list",
          description:
            "List the environments of an Amplify app. Shows each environment's name, type (preview, production, or custom), URL, and firewall log rates",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: "domain",
      description:
        "Manage the custom domains of an Amplify app. A custom domain, such as www.example.com, either serves one of the app's environments or redirects to another domain of the app.\n\nAdd a domain with ``aws amplifygen3 domain add`` and set up the DNS records it prints, unless Route 53 creates them for you. Then check that the domain is active with ``aws amplifygen3 domain verify``",
      subcommands: [
        {
          name: "add",
          description:
            "Add a custom domain to an app. The domain either serves an environment (preview by default) or, with --redirect-to, redirects to another domain of the app.\n\nThe command then prints the DNS records to set up. If the domain's hosted zone is in Route 53 in your account, Amplify creates the records for you; otherwise add them at your DNS provider. Check when the domain is ready with ``aws amplifygen3 domain verify``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment the domain serves. Defaults to preview. Cannot be combined with --redirect-to. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--dns-type",
              description:
                "How the domain's DNS records are managed: 'route53' (Amplify creates them in your Route 53 hosted zone), 'manual' (you add them at your DNS provider), or 'ns-delegation' (you point the domain to Amplify's nameservers at your registrar). If omitted, 'route53' is used when a matching Route 53 hosted zone is in your account, otherwise 'manual'",
              args: {
                name: "string",
                suggestions: ["route53", "manual", "ns-delegation"],
              },
            },
            {
              name: "--redirect-to",
              description:
                "Redirect the domain to this domain instead of serving an environment. The target must be an active domain of the same app. Uses status code 301 unless you pass --status-code",
              args: {
                name: "string",
              },
            },
            {
              name: "--status-code",
              description:
                "HTTP status code of the redirect: 301, 302, 307, or 308. Requires --redirect-to. Defaults to 301",
              args: {
                name: "string",
                suggestions: ["301", "302", "307", "308"],
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "domain",
            description: "Domain to add, for example www.example.com",
          },
        },
        {
          name: "edit",
          description:
            "Change where a custom domain points. Use -e to make it serve an environment (this also ends a redirect), --redirect-to to redirect it to another domain, or --status-code to change the status code of its redirect. The domain name cannot be changed.\n\nWith none of these flags, the command shows the current setting and lets you pick a change; in CI (CI=true), where it cannot prompt, it fails instead",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment the domain should serve. If the domain redirects, the redirect is removed. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--redirect-to",
              description:
                "Redirect the domain to this domain. The target must be an active domain of the same app. A redirect that already exists keeps its status code; a domain that was serving an environment gets status code 301",
              args: {
                name: "string",
              },
            },
            {
              name: "--no-redirect",
              description:
                "Stop redirecting, and serve the environment given with -e instead. Cannot be combined with --redirect-to",
            },
            {
              name: "--status-code",
              description:
                "HTTP status code of the redirect: 301, 302, 307, or 308. With --redirect-to, sets that redirect's status code. On its own, changes the status code of the domain's current redirect and keeps its target. Cannot be combined with -e or --no-redirect",
              args: {
                name: "string",
                suggestions: ["301", "302", "307", "308"],
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "domain",
            description: "Domain to change, for example www.example.com",
          },
        },
        {
          name: "get",
          description:
            "Show one custom domain: its status, the environment it serves or the domain it redirects to, how its DNS is managed, the state of its ownership check and certificate, and the DNS records to set up",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "domain",
            description: "Domain to show, for example www.example.com",
          },
        },
        {
          name: "list",
          description:
            "List the domains of an app: its custom domains and the default URL Amplify gives each environment. Shows each domain's environment, status, type (Custom or Default), and what it points to. With --all-apps, lists the custom domains of every app in your account instead",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: "--all-apps",
              description:
                "List the custom domains of every app in your account, with an extra column for the app. Default domains are not included",
            },
          ],
        },
        {
          name: "remove",
          description:
            "Remove a custom domain from an app, after asking for confirmation. Any other domain of the app that redirects to this one is removed first, so no redirect is left pointing at a missing domain; the prompt names those domains. If you set up the DNS records yourself, the command reminds you to remove them.\n\nPass --yes to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Skip the confirmation prompt and delete the domain immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
            },
          ],
          args: {
            name: "domain",
            description: "Domain to remove, for example www.example.com",
          },
        },
        {
          name: "verify",
          description:
            "Check whether a custom domain is active, meaning it is set up and serving. The command prints the domain's status (active, verifying, deleting, or error) and exits 0 only when it is active, so a script can rely on it. Pass --watch to keep checking until the domain is active or fails",
          options: [
            {
              name: "--watch",
              description:
                "Keep checking until the domain is active or fails, instead of checking once. In CI or when run by an agent, the wait stops after 60 seconds unless you pass --timeout; the command then exits non-zero and reports that the domain is still being verified",
            },
            {
              name: "--timeout",
              description:
                "How long --watch waits before it stops, for example 30s, 5m, or 1h. Defaults to 10m in a terminal and 60s in CI or when run by an agent. Has no effect without --watch",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
          args: {
            name: "domain",
            description: "Domain to check, for example www.example.com",
          },
        },
      ],
    },
    {
      name: "cache",
      description:
        "Clear or refresh a deployment's server-side data cache, the cache behind incremental static regeneration (ISR). Both commands pick entries by the cache tags your app assigns to them, for example with Next.js cacheTag.\n\n``aws amplifygen3 cache purge`` drops the entries, so the next request rebuilds them and waits for the result. ``aws amplifygen3 cache revalidate`` marks them stale, so visitors keep getting the stored content while a fresh copy is built in the background",
      subcommands: [
        {
          name: "purge",
          description:
            "Drop the cache entries that have any of the given tags, so the next request for each one rebuilds it from scratch and waits for the result. Use it when outdated content must stop being served right away; to keep serving the stored content while it rebuilds, use ``aws amplifygen3 cache revalidate``.\n\nBy default, the command targets the active deployment of the --env environment (preview by default). It submits the request and returns without waiting for the entries to be dropped",
          options: [
            {
              name: ["--deployment-id", "-d"],
              description:
                "Deployment to target instead of the active deployment. A deployment ID is 10 lowercase letters and digits, and the deployment must belong to the --env environment. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose deployment is targeted. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--tag",
              description:
                "Cache tag to match, as assigned in your app. Entries with any of the given tags are affected. Repeat the flag for several tags, up to 128. Each tag is up to 256 characters and case-sensitive",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "revalidate",
          description:
            "Mark the cache entries that have any of the given tags as stale. The next request for each one still gets the stored content while a fresh copy is built in the background, like Next.js revalidateTag. Limit how long stale content can be served with --expiration-period; to stop serving it right away, use ``aws amplifygen3 cache purge``.\n\nBy default, the command targets the active deployment of the --env environment (preview by default). It submits the request and returns; each entry is rebuilt when it is next requested",
          options: [
            {
              name: ["--deployment-id", "-d"],
              description:
                "Deployment to target instead of the active deployment. A deployment ID is 10 lowercase letters and digits, and the deployment must belong to the --env environment. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose deployment is targeted. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--tag",
              description:
                "Cache tag to match, as assigned in your app. Entries with any of the given tags are affected. Repeat the flag for several tags, up to 128. Each tag is up to 256 characters and case-sensitive",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--expiration-period",
              description:
                "How long, in seconds, the stale content can still be served while it rebuilds, from 0 to 31536000 (one year). After that, a request waits for the fresh copy. With 0, stale content is never served",
              args: {
                name: "integer",
              },
            },
          ],
        },
      ],
    },
    {
      name: "backend",
      description:
        "Manage the app's cloud backend. Use ``info`` to print an environment's backend URL and publishable key, ``publishable-key`` to list, read or revoke the client-safe anonymous-role keys of an environment's backend branch, ``user`` to create, list, get, edit or delete its sign-in users, ``seed`` to run seed (data) SQL against the backend database, and ``gen-types`` to emit TypeScript types from its schema.\n\nFor recovery, ``resume`` brings a paused backend back, and ``restore-window`` and ``restore`` recover the production branch's data to a point in time, into a new branch. To work with the database directly use ``aws amplifygen3 db``; to list migrations use ``aws amplifygen3 migration``",
      subcommands: [
        {
          name: "info",
          description:
            "Print an environment's backend URL and publishable key: the two values a deployed app receives as AMPLIFY_BACKEND_URL and AMPLIFY_BACKEND_PUBLISHABLE_KEY. Use it to call the backend from a script or a test, for example to check row level security, without reading them out of a built bundle.\n\nBoth come from the environment's active deployment. The URL is the AMPLIFY_BACKEND_URL it injected, which can be another host than the branch's own URL that ``branch get`` shows. Before the first deployment, or when the active deployment does not say, the branch's own URL is printed with a note that says so, and --output json gives BackendUrlSource BRANCH instead of DEPLOYMENT.\n\nThe key is the one ``publishable-key list`` marks [deployed]. Before the first deployment it is the branch's only active key. If it cannot be told which key that is, the URL is still printed and the key is shown as unknown, with the reason. A publishable key grants the anonymous role and is safe to ship to a client. For one script, use --output json or --query, for example ``--query BackendUrl --output text``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend branch holds the key. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "publishable-key",
          description:
            "Read and revoke the publishable keys of an environment's backend branch. A publishable key grants the anonymous role and is safe to ship to a client.\n\nUse ``publishable-key list`` to see the keys, ``publishable-key get --id `` to print one, and ``publishable-key revoke --id `` to turn one off. There is no create leaf: the service mints a branch key when it provisions the backend branch.\n\n``list`` marks the key the environment's active deployment injects, and ``revoke`` refuses that key without --allow-deployed-key: revoking it refuses the deployed app's requests",
          subcommands: [
            {
              name: "list",
              description:
                "List the keys of an environment's backend branch: id, status and last update time. Every key the service creates is a publishable key, so in practice these are the publishable keys; a key of an older kind on a development branch would be listed here too, and cannot be told apart. Key values are never listed; use ``publishable-key get --id `` to read one.\n\nThe key the environment's active deployment injects as AMPLIFY_BACKEND_PUBLISHABLE_KEY is marked [deployed] (\"Deployed\": true in --output json; null when it could not be checked): revoking it breaks the deployed app. To find it, the command reads the environment's alias and its active deployment, which names the key by id. Only a deployment that reports no id makes the command read key values (GetApiKey, at most 10); it never prints a value, and a read it is not allowed only warns",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the key. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--status",
                  description: "List only ACTIVE or INACTIVE (revoked) keys",
                  args: {
                    name: "string",
                    suggestions: ["ACTIVE", "INACTIVE"],
                  },
                },
              ],
            },
            {
              name: "get",
              description:
                "Print one key of a backend branch: its value, status and auth scheme. This also reads the key a deployment injected as AMPLIFY_BACKEND_PUBLISHABLE_KEY; find its id with ``publishable-key list``",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the key. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--id",
                  description:
                    "Id of the key to print (from ``publishable-key list``). If omitted, the command lists the keys to pick from; in CI (CI=true) you must pass it",
                  args: {
                    name: "string",
                  },
                },
              ],
            },
            {
              name: "revoke",
              description:
                "Revoke a key of a backend branch, after asking for confirmation. The key stops working and is listed as INACTIVE; it cannot be re-activated.\n\nThe key the environment's active deployment injects as AMPLIFY_BACKEND_PUBLISHABLE_KEY is refused unless --allow-deployed-key is given, even with --yes: if it is revoked, the deployed app's requests are refused until the next successful deployment, which injects a new key. When that cannot be checked (a read fails, or the --branch-arn value names no environment) revoke warns and goes ahead.\n\nPass --yes to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the key. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--id",
                  description:
                    "Id of the key to revoke (from ``publishable-key list``). If omitted, the command lists the keys to pick from; in CI (CI=true) you must pass it",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--yes", "-y"],
                  description:
                    "Skip the confirmation prompt and revoke the key immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
                },
                {
                  name: "--allow-deployed-key",
                  description:
                    "Revoke the key even if it is the one the environment's active deployment injects; then the deployed app's requests are refused until the next successful deployment, which injects a new key. --yes does not imply it",
                },
              ],
            },
          ],
        },
        {
          name: "user",
          description:
            "Manage the sign-in users of an environment's backend branch: ``create`` one with a password, ``list`` them, ``get``, ``edit`` or ``delete`` one by id or email. The commands call the backend's auth admin API, signed with your AWS credentials, which must belong to the account that owns the app. For the local stack, use ``aws amplifygen3 local backend user``",
          subcommands: [
            {
              name: "create",
              description: "Describe the command",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the users. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email",
                  description:
                    "Email of the new user. It must not be taken. If omitted, the command prompts for it; in CI (CI=true) you must pass it",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--name",
                  description:
                    "Display name of the new user (default: the part of the email before the @)",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email-verified",
                  description: "Mark the email verified",
                },
              ],
            },
            {
              name: "delete",
              description: "Describe the command",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the users. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--id",
                  description:
                    "Id of the user to delete, from ``aws amplifygen3 backend user list``",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email",
                  description:
                    "Email of the user to delete, matched case-insensitively. Pass --id or --email, not both. With neither, the command lists the users to pick from; in CI (CI=true) you must pass one",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--yes", "-y"],
                  description:
                    "Skip the confirmation prompt and delete the user immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
                },
              ],
            },
            {
              name: "edit",
              description: "Describe the command",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the users. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--id",
                  description:
                    "Id of the user to change, from ``aws amplifygen3 backend user list``",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email",
                  description:
                    "Email of the user to change, matched case-insensitively. Pass --id or --email, not both. With neither, the command lists the users to pick from; in CI (CI=true) you must pass one",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--name",
                  description: "New display name",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--new-email",
                  description:
                    "New email. No other user may have it. It is unverified unless --email-verified is also passed",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email-verified",
                  description: "Mark the email verified",
                },
                {
                  name: "--password",
                  description:
                    "Set a new password, read from a hidden prompt or from standard input",
                },
              ],
            },
            {
              name: "get",
              description: "Describe the command",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the users. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--id",
                  description:
                    "Id of the user to show, from ``aws amplifygen3 backend user list``",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email",
                  description:
                    "Email of the user to show, matched case-insensitively. Pass --id or --email, not both. With neither, the command lists the users to pick from; in CI (CI=true) you must pass one",
                  args: {
                    name: "string",
                  },
                },
              ],
            },
            {
              name: "list",
              description: "Describe the command",
              options: [
                {
                  name: ["--app", "-a"],
                  description:
                    "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: ["--env", "-e"],
                  description:
                    "Environment whose backend branch holds the users. Defaults to preview. Shorthand: -e",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--branch-arn",
                  description:
                    "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--email",
                  description: "List only users whose email contains this text",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--name",
                  description: "List only users whose name contains this text",
                  args: {
                    name: "string",
                  },
                },
                {
                  name: "--max-results",
                  description:
                    "Number of users to fetch per request, from 1 to 100. All matching users are listed either way",
                  args: {
                    name: "integer",
                  },
                },
              ],
            },
          ],
        },
        {
          name: "seed",
          description:
            "Run seed (data) SQL against the backend database of a cloud environment. Seeds are data, not schema history: they are not recorded in the migration history and are re-runnable. Reads seed.sql from the current directory by default (override with --file) and runs the whole file in one transaction, connecting through the branch's Postgres relay with an AWS Sign-In token as the password. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine. To seed the local stack, use ``aws amplifygen3 local backend seed``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend to seed. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--file",
              description:
                "Seed SQL file to apply, relative to the current directory. Defaults to seed.sql",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
          ],
        },
        {
          name: "gen-types",
          description:
            "Emit the TypeScript \"Database\" type for the backend client SDK by introspecting the backend database's pg_catalog: the Tables/Views/Functions/Enums/CompositeTypes shape the SDK's PostgREST query engine consumes. Writes them to types.ts in the current directory, or to --output-file, replacing a file already there. Objects the connecting role cannot access are omitted. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine. For the local stack, use ``aws amplifygen3 local gen-types``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
            {
              name: "--schema",
              description:
                'Comma-separated list of Postgres schemas to generate types for. Defaults to "public"',
              args: {
                name: "string",
              },
            },
            {
              name: "--default-schema",
              description:
                'The schema that the tail helper generics, such as Tables and Enums, default to. Defaults to "public" when present, else the first requested schema',
              args: {
                name: "string",
              },
            },
            {
              name: "--postgrest-version",
              description:
                "When set, stamps the PostgrestVersion marker into the generated Database type",
              args: {
                name: "string",
              },
            },
            {
              name: "--output-file",
              description:
                "Path to write the generated TypeScript to. Defaults to types.ts in the current directory. A file already there is replaced",
              args: {
                name: "string",
              },
            },
            {
              name: "--language",
              description:
                'Output language. Only "typescript" is supported (the default)',
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "resume",
          description:
            "Resume the app's paused backend. The service pauses a backend on its own -- when it goes idle, or when its database reaches its storage limit -- so this is the only lifecycle action you take; there is no pause command.\n\nOnly a paused backend can be resumed. Resuming one that is already running, or already resuming, is an error rather than a no-op. A backend paused because its database hit the storage limit cannot be resumed at all.\n\nThe resume runs in the background. Check ``aws amplifygen3 app get`` for the backend to reach READY",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "restore-window",
          description:
            "Show the time range the production branch can be restored to: the earliest and latest points a ``backend restore`` may target.\n\nThe latest bound advances continuously as backups accrue, so the window is read fresh on every call. A backend too new to have continuous backups, or a production branch with no completed deployment, has no window yet; that is reported as such rather than as an error.\n\nHow far back the window reaches depends on the retention set on the production environment's database configuration (``env edit --backup-retention-days``). A change there is applied by the next deployment, so the window does not move until the environment deploys again",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "ARN of the production branch to restore from, as reported by ``aws amplifygen3 branch get --env production --name production``. Skips the lookup --app would do. Any branch other than production is refused by the service",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "restore",
          description:
            "Restore the production branch to a point in time, into a new branch. Production itself is left untouched, and no deployment is repointed: the restored branch is there for you to connect to and reconcile data by hand.\n\nOnly the production branch can be restored; preview and custom environments have no restore. Check the targetable range first with ``backend restore-window``.\n\nThe new branch is named production- and counts against your branch limit. It shows up in ``branch list``, and ``branch delete`` removes it. Connect to it with ``aws amplifygen3 db``; publishable keys are not supported on a restored branch.\n\nRestoring the same point twice returns the same branch rather than making a second. The restore runs in the background, so a successful call means it started",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "ARN of the production branch to restore from, as reported by ``aws amplifygen3 branch get --env production --name production``. Skips the lookup --app would do. Any branch other than production is refused by the service",
              args: {
                name: "string",
              },
            },
            {
              name: "--restore-to-time",
              description:
                "Point in time to restore to, in ISO 8601 (for example 2026-11-03T14:30:00Z). Must fall inside the range ``backend restore-window`` reports. A value with no timezone is read as UTC. If omitted, the command shows the restore window and prompts for it; in CI (CI=true) you must pass it",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: "branch",
      description:
        "Inspect and delete the branches of an app environment's backend. A branch holds its own copy of the backend data.\n\nAmplify names and creates branches, so there is no ``create``. A deployment runs against the branch Amplify picks for it, and Amplify creates that branch the first time a deployment needs it: ``production`` in the production environment, and in any other environment ``source-upload`` for a source upload (every ``deploy`` from this CLI) and, for a git push, the sanitized git branch name of the push. ``deploy --branch-arn`` deploys against a branch that already exists instead. Use ``list`` to see them, ``get`` for one branch's detail and backend URL, and ``delete`` to remove a branch and its data",
      subcommands: [
        {
          name: "delete",
          description:
            "Delete a branch of an environment's backend, after asking for confirmation. The branch's data is deleted with it, and the deletion cannot be undone. A branch can be deleted even while deployments still reference it.\n\nThe production branch cannot be deleted.\n\nDeletion is asynchronous: a successful call means Amplify accepted the request, not that the branch is already gone.\n\nA deployment that would run against a deleted branch creates it again, with a new, empty database: for example, the next ``deploy`` to an environment other than production recreates ``source-upload``.\n\nThe command asks y/N before deleting. Pass --yes to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment whose branches are targeted. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: ["--name", "-n"],
              description:
                "Name of the branch to delete, as reported by ``branch list``. If omitted, the command lists the branches to pick from; in CI (CI=true) you must pass it. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Skip the confirmation prompt and delete the branch immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
            },
            {
              name: "--allow-deployed-branch",
              description:
                "Delete the branch even if it is the one the environment's active deployment runs against; then the active deployment loses its backend data, and the app's requests against it fail. --yes does not imply it",
            },
          ],
        },
        {
          name: "get",
          description:
            "Show one branch of an environment's backend: its ARN, the git branch it was created for, its creation time, its backend URL, its status (``CREATING`` while a ``backend restore`` copies the data in, ``READY`` once it serves; ``FAILED_TO_CREATE``, ``PAUSING``, ``PAUSED``, ``RESUMING`` or ``DELETING`` otherwise), the database capacity and backup retention applied to its database, and its database usage (BCU-hours this month, storage, connections, last use, and when the service sampled them). A setting the service has not reported shows ``(not reported)``.\n\nFind the branch name with ``branch list``. Amplify names branches: the production environment uses ``production``, and in any other environment a source upload uses ``source-upload`` and a git push uses the sanitized git branch name of the push. The ARN shown is the one ``deploy --branch-arn`` takes",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment whose branches are targeted. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
            {
              name: ["--name", "-n"],
              description:
                "Name of the branch to show, as reported by ``branch list``. If omitted, the command lists the branches to pick from; in CI (CI=true) you must pass it. Shorthand: -n",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "list",
          description:
            "List the branches of an environment's backend. Shows each branch name, the git branch it was created for (if any), and its creation time.\n\nPass --all to list every branch in the account instead, with the app and environment each one belongs to. That walks every app and environment, so it makes one call per environment rather than the single call this makes by default.\n\nAmplify names and creates branches; there is no command to create one. Use ``branch get --name `` for a single branch's detail, including its backend URL",
          options: [
            {
              name: "--all",
              description:
                "List every branch in the account, from every environment of every app, with an APP and ENVIRONMENT column. Cannot be combined with --app or --env, which name a single environment",
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose branches are targeted. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: "db",
      description:
        "Connect to and inspect a cloud environment's backend database through the branch's Postgres relay, signed in with an AWS Sign-In token.\n\n- ``aws amplifygen3 db token`` prints the connection details.\n- ``aws amplifygen3 db connect`` opens an interactive psql shell.\n- ``aws amplifygen3 db query`` runs a SQL statement and renders the rows.\n- ``aws amplifygen3 db lint`` type-checks the schema.\n- ``aws amplifygen3 db dump`` runs pg_dump.\n- ``aws amplifygen3 db inspect`` runs one read-only diagnostic.\n- ``aws amplifygen3 db report`` runs every diagnostic to CSV files.\n\nAll but ``aws amplifygen3 db token`` run psql (or pg_dump) in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so they need {runtime} running and no PostgreSQL client on this machine. To run one installed here instead, pass --psql (psql 16+) or --pg-dump (pg_dump 17+). For the local stack, use ``aws amplifygen3 local db``",
      subcommands: [
        {
          name: "token",
          description:
            "Generate a short-lived password for the backend database and print the connection details so you can connect with your own psql or GUI client: an AWS Sign-In token, the password the branch's Postgres relay takes. The token authenticates new connections until it expires; re-run for a fresh one. Prints a ready-to-run psql command, or with --output or --query the connection record (--output text --query uri prints the connection URL alone). The URL ends sslrootcert=system (the OS trust store), which needs libpq 16+; a client that reads sslrootcert as a file path, such as Node's pg, fails on it, so give that client the record's host, port, user, database and token, with TLS on. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
          ],
        },
        {
          name: "connect",
          description:
            "Open an interactive psql shell against the backend database. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password. The relay checks amplifygen3:Connect on the branch. A missing or expired AWS sign-in fails when connect looks up the branch: run ``aws login`` (``aws sso login`` for a profile that signs in through IAM Identity Center), then retry. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine. Nothing on this machine is mounted into the container, so file commands (\\\\i, \\\\o, \\\\copy with a file) and ~/.psqlrc act inside it; pass --psql to use a psql here for them. --print and --service NAME show or save the connection instead. To run SQL from a script use ``aws amplifygen3 db query``, and for scriptable connection info ``aws amplifygen3 db token``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
            {
              name: "--remote",
              description:
                'If a sign-in is needed, show the sign-in URL and read the authorization code you paste from it, instead of opening a local browser (as "aws login --remote"). For hosts reached over SSH',
            },
            {
              name: "--service",
              description:
                "Write this connection as a pg_service.conf entry with this name (in $PGSERVICEFILE, else ~/.pg_service.conf) instead of running psql, so any libpq tool connects with service=NAME",
              args: {
                name: "string",
              },
            },
            {
              name: "--print",
              description:
                "Print the psql command, with the command that mints its password, instead of running it",
            },
          ],
        },
        {
          name: "query",
          description:
            "Run a SQL statement against the backend database and render the result set. Provide the SQL as a positional argument or read it from a file with --file. Prints a table; with --output or --query, prints the rows in the --output format (JSON by default), filtered by --query. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine. Nothing on this machine is mounted into the container, so a \\\\copy, \\\\i, \\\\o or \\\\g naming a file is refused: read a file through COPY table_name FROM STDIN (or \\\\copy table_name from stdin) and a redirect, or pass --psql. Standard input reaches psql only for SQL that can read it: SQL that names stdin (COPY ... FROM STDIN) or a psql meta-command such as \\\\copy. Other SQL leaves it unread, so a script fed by a heredoc or a shell loop keeps its remaining lines. With neither SQL nor --file, the command prompts for the SQL when standard input is a terminal and CI is not set",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
            {
              name: "--file",
              description:
                "Path to a .sql file to run when no inline SQL is given. It runs as inline SQL does",
              args: {
                name: "string",
              },
            },
            {
              name: "--all-results",
              description:
                'Print every result of SQL that holds several statements. With --output or --query (and for a local command, when the output is piped), prints one entry per result in order: {"result", "columns", "rows", "rowCount"} for a result set, {"result", "command"} (plus "rowCount" when the command reports one) for a statement that returns no rows, such as BEGIN or INSERT. Without it, that output holds the rows of the one result set the SQL returned, and the command fails when it returned more than one. The table printed on a terminal always shows every result',
            },
          ],
          args: {
            name: "sql",
            description:
              "The SQL statement to run. If omitted, provide the SQL with --file",
            isOptional: true,
          },
        },
        {
          name: "lint",
          description:
            "Type-check the backend database's schema. Uses the plpgsql_check extension when installed to lint every plpgsql function; otherwise falls back to catalog smell checks (tables with no primary key, foreign keys with no covering index). Always runs row level security checks: RLS disabled on a table, policies on a table with RLS off, RLS on with no policy, tables and views anon and authenticated have no grant on, views that bypass RLS, functions with a mutable search_path, always-true write policies, and slow policy patterns. Use --level to set the minimum severity reported and --fail-on to exit non-zero when a finding at that severity is present (useful in CI). Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
            {
              name: "--schema",
              description:
                'Schema to check. Repeatable, and accepts a comma-separated list. Defaults to "public"',
              args: {
                name: "string",
              },
            },
            {
              name: "--level",
              description:
                'Minimum severity to report (error, warning, performance, notice, info). Defaults to "warning"',
              args: {
                name: "string",
                suggestions: [
                  "error",
                  "warning",
                  "performance",
                  "notice",
                  "info",
                ],
              },
            },
            {
              name: "--fail-on",
              description:
                "Exit non-zero when a reported finding is at or above this severity. Omitted by default (always exit 0 on a clean run)",
              args: {
                name: "string",
                suggestions: [
                  "error",
                  "warning",
                  "performance",
                  "notice",
                  "info",
                ],
              },
            },
          ],
        },
        {
          name: "dump",
          description:
            "Run pg_dump against the backend database. Writes the dump to --output-file or prints it to stdout. With --schema the named schemas are dumped verbatim; without it, the schemas the backend manages itself (auth, the one recording applied migrations, and storage and realtime, which it reserves) are excluded so the dump captures your own data. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password. Runs pg_dump in a container from the local backend image, as ``aws amplifygen3 local db dump`` does, so it needs {runtime} running and no PostgreSQL client on this machine",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--pg-dump",
              description:
                "Run this pg_dump 17+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PG_DUMP_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
            {
              name: "--output-file",
              description:
                "Path to write the dump to. When omitted, the dump is printed to stdout",
              args: {
                name: "string",
              },
            },
            {
              name: "--data-only",
              description:
                "Dump only the data, not the schema (pg_dump --data-only)",
            },
            {
              name: "--schema",
              description:
                "Restrict the dump to this schema. Repeatable, and accepts a comma-separated list. When omitted, the backend's internal schemas are excluded. Not with --table: qualify the table instead (--table shop.orders)",
              args: {
                name: "string",
              },
            },
            {
              name: "--table",
              description:
                "Dump only this table (pg_dump --table), for example public.slots. Repeatable, and accepts a comma-separated list. Each one must match a table, or the dump fails. The backend's internal schemas stay excluded. With --data-only, the dump holds just those rows, ready to load into another environment with psql",
              args: {
                name: "string",
              },
            },
            {
              name: "--exclude",
              description:
                "Exclude a table from the dump (pg_dump --exclude-table). Repeatable, and accepts a comma-separated list",
              args: {
                name: "string",
              },
            },
            {
              name: "--use-copy",
              description:
                "Dump data as COPY statements. This is already the default, so the flag is accepted for compatibility and has no effect",
            },
            {
              name: "--keep-comments",
              description:
                "Keep object comments (COMMENT ON) in the dump. This is already the default, so the flag is accepted for compatibility and has no effect",
            },
          ],
        },
        {
          name: "inspect",
          description:
            "Run one read-only Postgres diagnostic against the backend database and render its rows. Choose the diagnostic with the positional name (db-stats, bloat, blocking, calls, index-stats, locks, long-running-queries, outliers, replication-slots, role-stats, table-stats, vacuum-stats, traffic-profile). Some diagnostics (calls, outliers) require the pg_stat_statements extension. Use ``aws amplifygen3 db report`` to run every diagnostic at once. Without a name, the command lists the diagnostics to pick from; in CI (CI=true) you must pass one. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch's Postgres relay with an AWS Sign-In token as the password. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
          ],
          args: {
            name: "name",
            description:
              "The diagnostic to run. If omitted, the command lists the diagnostics to pick from; in CI (CI=true) you must pass it",
            isOptional: true,
          },
        },
        {
          name: "report",
          description:
            'Run every read-only Postgres diagnostic against the backend database and write one .csv per diagnostic into --output-dir (default: current directory). On a database without the pg_stat_statements extension, calls and outliers are skipped with a warning (listed under "skipped" in JSON) and the report still succeeds. Any other failed diagnostic fails the report before it writes a CSV. Targets the branch of --env (preview by default), --deployment-id or --branch-arn. Connects through the branch\'s Postgres relay with an AWS Sign-In token as the password. Runs psql in a container from the local backend image, as the ``aws amplifygen3 local db`` commands do, so it needs {runtime} running and no PostgreSQL client on this machine',
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend database to use. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Target this branch ARN directly (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``), skipping --app/--env resolution. ``aws amplifygen3 branch get`` shows a branch ARN",
              args: {
                name: "string",
              },
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Target the branch this deployment ran against, rather than the environment's branch. Useful once an environment holds more than one branch, which ``backend restore`` creates. It must be a deployment of the --env environment; an ID of another environment fails with a not-found error. Shorthand: -d",
              args: {
                name: "string",
              },
            },
            {
              name: "--psql",
              description:
                "Run this psql 16+ on this machine instead of the one in the local backend image (also AWS_AMPLIFY_PSQL_BIN)",
              args: {
                name: "string",
              },
            },
            {
              name: "--aws-signin",
            },
            {
              name: "--output-dir",
              description:
                "Directory to write the CSV files into. Created if missing. Defaults to the current directory",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: "migration",
      description:
        "Inspect a cloud environment's backend migrations. ``aws amplifygen3 migration list`` shows applied vs. pending migrations. Migrations are applied to the cloud by ``aws amplifygen3 deploy``; to author and apply them locally, use ``aws amplifygen3 local migration``",
      subcommands: [
        {
          name: "list",
          description:
            "Show applied vs. pending migrations for the backend of a cloud environment: compares the ``migrations/*.sql`` files against the migrations the environment's deployments report applied (the newest deployment with a completed migration run). Each applied migration shows the end time and id of the deployment that applied it. Pending migrations are applied by ``aws amplifygen3 deploy``. For the local stack, use ``aws amplifygen3 local migration list``",
          options: [
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment whose backend to list migrations for. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: ["network", "net"],
      description:
        "Manage network connectors. A network connector sends an Amplify app's outbound traffic through your own VPC, so the app can reach private resources such as a database. Connectors belong to your AWS account and Region; attach one to an app environment with ``aws amplifygen3 network connect``.\n\nThe connector name and VPC are immutable -- delete the connector and recreate it to change either; ``aws amplifygen3 network edit`` changes only its subnets and security groups. Changes apply on the next deploy of each affected environment; deployments already running are unaffected",
      subcommands: [
        {
          name: "create",
          description:
            "Create a network connector for one of your VPCs. You give the subnets and security groups to use, all in the same VPC, and an IAM role that Amplify assumes to set up network interfaces in those subnets. Any of these you leave out are prompted for; in CI (CI=true) the command fails instead.\n\nCreation takes a while: the connector starts in CREATING. Pass --watch to wait until it is ACTIVE or CREATE_FAILED. The connector name and VPC are immutable -- delete the connector and recreate it to change either. Attach the connector to an environment with ``aws amplifygen3 network connect``; it applies on the next deploy of that environment, and deployments already running are unaffected",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the new connector, unique in your account and Region. 1 to 64 letters, digits, hyphens, and underscores, starting and ending with a letter or digit. Cannot be changed later. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: "--subnet",
              description:
                "ID of a subnet in the VPC to send traffic through, for example subnet-0abc1234. Repeat the flag for more subnets (up to 16), all in the same VPC",
              args: {
                name: "string",
              },
            },
            {
              name: "--security-group",
              description:
                "ID of a security group in the same VPC as the subnets, for example sg-0abc1234. Repeat the flag for more groups (up to 5)",
              args: {
                name: "string",
              },
            },
            {
              name: "--operator-role-arn",
              description:
                "ARN of an IAM role in your account that Amplify assumes to create network interfaces in the subnets, for example arn:aws:iam::123456789012:role/MyOperatorRole. The role's trust policy must let network-connectors.amplifygen3.amazonaws.com call sts:AssumeRole",
              args: {
                name: "string",
              },
            },
            {
              name: "--watch",
              description:
                "Wait until the connector is ACTIVE or CREATE_FAILED, instead of returning while it is still CREATING. In CI or when run by an agent, the wait stops after 60 seconds unless you pass --timeout; the command then reports that the connector is still being created",
            },
            {
              name: "--timeout",
              description:
                "How long --watch waits before it stops, for example 30s, 5m, or 1h. Defaults to 10m in a terminal and 60s in CI or when run by an agent. Has no effect without --watch",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "edit",
          description:
            "Change the subnets, security groups or operator role of a network connector. --subnet and --security-group each replace the whole current list for that field; a flag you leave out keeps its current value. With none of them, the command lets you pick what to change interactively; in CI (CI=true) it fails instead.\n\nThe update takes a while: the connector enters UPDATING. Pass --watch to wait until it is ACTIVE or UPDATE_FAILED; if the update fails, the connector keeps its previous settings. The connector name and VPC are immutable -- delete the connector and recreate it to change either. The change applies on the next deploy of each affected environment; deployments already running are unaffected",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the connector to edit. If omitted, the command prompts for it; in CI you must pass it. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: "--subnet",
              description:
                "ID of a subnet in the connector's VPC, for example subnet-0abc1234. Repeat the flag for more subnets (up to 16). The subnets you pass replace all of the connector's current subnets",
              args: {
                name: "string",
              },
            },
            {
              name: "--security-group",
              description:
                "ID of a security group in the connector's VPC, for example sg-0abc1234. Repeat the flag for more groups (up to 5). The groups you pass replace all of the connector's current security groups",
              args: {
                name: "string",
              },
            },
            {
              name: "--operator-role-arn",
              description:
                "ARN of an IAM role in your account that Amplify assumes to manage the connector's network interfaces, for example arn:aws:iam::123456789012:role/MyOperatorRole. Replaces the connector's current role. The role's trust policy must let network-connectors.amplifygen3.amazonaws.com call sts:AssumeRole",
              args: {
                name: "string",
              },
            },
            {
              name: "--watch",
              description:
                "Wait until the connector is ACTIVE or UPDATE_FAILED, instead of returning while it is still UPDATING. In CI or when run by an agent, the wait stops after 60 seconds unless you pass --timeout; the command then reports that the update is still in progress",
            },
            {
              name: "--timeout",
              description:
                "How long --watch waits before it stops, for example 30s, 5m, or 1h. Defaults to 10m in a terminal and 60s in CI or when run by an agent. Has no effect without --watch",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "connect",
          description:
            "Attach a network connector to an app environment, so the app can reach private resources in the connector's VPC. An environment has at most one connector per deployment stage: build (while your app is built) and runtime (while it serves requests). Omit --stage to attach both the build and the runtime stage, which is the default; attaching replaces the connector already attached to each requested stage and leaves the stages it did not request unchanged.\n\nThe attachment is saved on the environment, not in amplify.jsonc, and takes effect on the next deploy; deployments already running are unaffected. To go back to the public internet, run ``aws amplifygen3 network disconnect``",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the connector to attach. It must already exist (see ``aws amplifygen3 network create``). If omitted, the command prompts for it; in CI you must pass it. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--env", "-e"],
              description:
                "Environment to attach the connector to, such as preview or production. The connector replaces any connector already attached to each requested stage, starting with the next deploy. If omitted, the command prompts for it; in CI you must pass it. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--stage",
              description:
                "Stage to attach the connector to: build (while your app is built, for example to run a database migration) or runtime (while it serves requests). Repeatable: pass --stage once per stage. Omit --stage to attach both stages. The order the stages are supplied in does not matter. The connector named by --name is attached to every requested stage; a stage that is not requested keeps whatever it is attached to now",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "disconnect",
          description:
            "Detach the network connector from an app environment, so the app goes back to sending traffic over the public internet. No connector name is needed: an environment has at most one connector per deployment stage (build or runtime), so --env plus the requested stages identify what to remove. Omit --stage to clear both the build and the runtime stage, which is the default; a stage that is not requested keeps whatever it is attached to now.\n\nThe connector itself is not deleted and stays available to other environments; to remove it, run ``aws amplifygen3 network delete``. The change is saved on the environment, not in amplify.jsonc, and takes effect on the next deploy; deployments already running are unaffected. Detaching a stage that has no connector does nothing",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to detach the connector from, such as preview or production. No connector name is needed: whatever connector is attached to each requested stage is removed, starting with the next deploy. If omitted, the command prompts for it; in CI you must pass it. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--stage",
              description:
                "Stage to detach the connector from: build or runtime. Repeatable: pass --stage once per stage. Omit --stage to clear both stages. The order the stages are supplied in does not matter. No connector name is needed: --env plus the requested stages identify what to remove. A stage that is not requested keeps whatever it is attached to now",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "delete",
          description:
            "Delete a network connector, after asking for confirmation. Deletion takes a while: the connector enters DELETING. Deleting a connector that does not exist does nothing. A connector that is still attached to environments cannot be deleted; the command lists those environments, and you detach it from each with ``aws amplifygen3 network disconnect``.\n\nThe command asks y/N before deleting. Pass --yes to skip the prompt; it is required in a headless session such as CI (CI=true), where there is no prompt to answer",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the connector to delete. If omitted, the command prompts for it; in CI you must pass it. Shorthand: -n",
              args: {
                name: "string",
              },
            },
            {
              name: ["--yes", "-y"],
              description:
                "Skip the confirmation prompt and delete the network connector immediately. Required in a headless CI (CI=true) session, where there is no prompt to answer",
            },
          ],
        },
        {
          name: "get",
          description:
            "Show one network connector: its name, status (with the reason, when there is one), subnets, security groups, and operator role, followed by the environments it is attached to. Each environment is listed with its app and the stage the connector serves: build, runtime, or both.\n\nThe connector name and VPC are immutable -- delete the connector and recreate it to change either; use ``aws amplifygen3 network edit`` to change subnets or security groups",
          options: [
            {
              name: ["--name", "-n"],
              description:
                "Name of the connector to show. If omitted, the command prompts for it; in CI you must pass it. Shorthand: -n",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "list",
          description:
            "List the network connectors in your AWS account and Region, with each connector's name and status. Pass --show-attachments to also show how many environments use each connector. For one connector's full details, run ``aws amplifygen3 network get``",
          options: [
            {
              name: "--show-attachments",
              description:
                "Add a column with the number of environments each connector is attached to. Off by default because it makes one extra request per connector, which is slower when you have many connectors",
            },
          ],
        },
      ],
    },
    {
      name: "logs",
      description:
        "Read the logs of an Amplify app: runtime, access, firewall, and deployment logs. Running ``aws amplifygen3 logs`` without a subcommand is the same as ``aws amplifygen3 logs get``, so flags such as -e work directly.\n\nTo change how much traffic is logged, use ``aws amplifygen3 logs edit``; to see the current rates, ``aws amplifygen3 logs-config get``",
      subcommands: [
        {
          name: "get",
          description:
            "Print the logs of an environment, or the deployment log of one deployment. Choose which logs with --log-type; runtime logs are the default.\n\nRuntime, access, firewall and database logs cover the whole environment, from the last hour by default. The deployment log covers one deployment, the newest by default, even if its build failed; pick another with --active or --deployment-id. It holds the deployment's build output and, for an app with a backend, its migration lines, prefixed [migrate]. The whole log is shown by default. With --deployment-id, database logs show only that deployment's migration lines, from when it started until 2 minutes after it ended. Database logs can be narrowed to one branch with --branch-arn. Pass --follow to keep printing new lines as they arrive; for the deployment log, it stops when the deployment ends, and for database logs with --deployment-id, 2 minutes after it ends. In CI or when run by an agent, --follow stops after 1 minute (2 minutes for database logs) unless you pass --timeout.\n\nA new environment has no runtime, access, or firewall logs until it serves its first request; the command says so and exits successfully. A static site never has runtime logs, since only server code writes them, and an app with no backend has no database logs. Access logs include the backend's requests. Access and firewall logs can be sampled, so they may not include every request; check the rates with ``aws amplifygen3 logs-config get``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to read logs from. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from amplify.jsonc in the current directory, then package.json, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: "--log-type",
              description:
                "Which logs to show: 'runtime' (the default) for what your app writes while it runs, 'access' for the requests the environment served, the backend's included (sampled), 'firewall' for the requests checked by the firewall (AWS WAF), 'deployment' (alias 'build') for one deployment's migration lines and build output, or ``database`` for the backend database's Postgres logs",
              args: {
                name: "string",
                suggestions: [
                  "runtime",
                  "access",
                  "deployment",
                  "build",
                  "firewall",
                  "database",
                ],
              },
            },
            {
              name: "--start-time",
              description:
                'Start of the time range, for example "3 hours ago", "yesterday" (midnight UTC), or 2026-04-30T12:00:00Z. Defaults to 1 hour ago, or to the start of the build with --log-type deployment. Cannot be used with --since',
              args: {
                name: "string",
              },
            },
            {
              name: "--since",
              description:
                "Start the time range this long ago, for example 30m, 3h, or 7d. Units are s, m, h, d, and w. Cannot be used with --start-time",
              args: {
                name: "string",
              },
            },
            {
              name: "--end-time",
              description:
                "End of the time range, in the same formats as --start-time. Defaults to now",
              args: {
                name: "string",
              },
            },
            {
              name: "--filter",
              description:
                "Only show lines that match this CloudWatch Logs filter pattern, for example ERROR",
              args: {
                name: "string",
              },
            },
            {
              name: "--branch-arn",
              description:
                "Show only the lines of this branch (``arn:aws:amplifygen3:<region>:<account>:app/<app>/environment/<env>/branch/<name>``). Requires ``--log-type database``. The app and environment are read from the ARN, and --env is ignored. ``aws amplifygen3 branch get --name <branch> --env <env>`` shows a branch's ARN, and ``aws amplifygen3 branch list --env <env> --output json`` lists them",
              args: {
                name: "string",
              },
            },
            {
              name: ["--follow", "-f"],
              description:
                "Keep running and print new lines as they arrive, until you press Ctrl+C. With --log-type deployment, it stops when the deployment ends; with --deployment-id and --log-type database, 2 minutes after the deployment ends. In CI or when run by an agent, it stops after 60 seconds (2 minutes with --log-type database) unless you pass --timeout. Shorthand: -f",
            },
            {
              name: "--timeout",
              description:
                "How long --follow runs before it stops, for example 30s, 5m, or 1h. Defaults to no limit in a terminal (30m with --log-type deployment, and with --log-type database and --deployment-id) and, in CI or when run by an agent, 60s (2m with --log-type database). Has no effect without --follow",
              args: {
                name: "string",
              },
            },
            {
              name: "--latest",
              description:
                "Use the newest deployment, even if it is still building or failed. This is the default. Use only one of --latest, --active, and --deployment-id",
            },
            {
              name: "--active",
              description:
                "Use the environment's active deployment. This picks which deployment log --log-type deployment shows. Runtime, access, firewall, and database logs cover the whole environment, so --active does not narrow them, and each line is shown once even when traffic is split between deployments",
            },
            {
              name: ["--deployment-id", "-d"],
              description:
                "Use this deployment. If it belongs to a different environment than --env, the command warns and uses that environment. With --log-type database, shows only this deployment's migration lines. Shorthand: -d",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "edit",
          description:
            "Change the log sampling settings of an environment: the percentage of requests recorded in access logs and firewall (AWS WAF) logs, set separately for CloudWatch Logs and Amazon S3, and which requests the firewall logs record. It also sets the sampling rates of the backend's database (Postgres) logs for CloudWatch Logs and Amazon S3. For every log type, a rate of 0 turns that delivery off. Settings you do not pass are kept, except that the CloudWatch access-log rate is set to 5 if the environment has none yet.\n\nLogs delivered to Amazon S3 need a bucket: name your own with --access-log-s3-bucket, --firewall-log-s3-bucket or --database-log-s3-bucket, or pass --managed-bucket to use the app's managed bucket for each log type: the one its other environments deliver to, or a new one when none has it yet. Once an environment has a bucket, it is kept until you name another.\n\nWith no flags, the command shows the current settings and lets you pick which to change; in CI (CI=true), where it cannot prompt, it fails instead. To change other environment settings, use ``aws amplifygen3 env edit``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to change. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-cwl-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the access logs sent to CloudWatch Logs. 0 turns these logs off. If omitted and the environment has no rate yet, 5 is used",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-s3-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the access logs sent to Amazon S3. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-cwl-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the firewall (AWS WAF) logs sent to CloudWatch Logs. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-s3-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the firewall (AWS WAF) logs sent to Amazon S3. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-scope",
              description:
                "Which requests the firewall logs record: 'all-requests' or 'blocked-only'. The environment must have a firewall log sampling rate, set in this command or earlier",
              args: {
                name: "string",
                suggestions: ["all-requests", "blocked-only"],
              },
            },
            {
              name: "--database-log-cwl-sampling-rate",
              description:
                "Percentage of the backend's database (Postgres) log lines (0 to 100) delivered to CloudWatch Logs. 0 turns these logs off. Database log delivery is available only in some AWS Regions; where it is not available, the service rejects the change and explains why",
              args: {
                name: "string",
              },
            },
            {
              name: "--database-log-s3-sampling-rate",
              description:
                "Percentage of the backend's database (Postgres) log lines (0 to 100) delivered to Amazon S3. 0 turns these logs off. Database log delivery is available only in some AWS Regions; where it is not available, the service rejects the change and explains why",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-s3-bucket",
              description:
                "Amazon S3 bucket the access logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --access-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-s3-bucket",
              description:
                "Amazon S3 bucket the firewall (AWS WAF) logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --firewall-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--database-log-s3-bucket",
              description:
                "Amazon S3 bucket the database (Postgres) logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --database-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--managed-bucket",
              description:
                "Deliver each log type this command sends to Amazon S3 without a bucket flag to the app's managed bucket for that log type. There is one per log type, shared by the app's environments: when another environment of the app already delivers these logs to its managed bucket, that bucket is reused. Otherwise the command creates one in your account regional namespace, where only your account can create buckets, named ag3-<type>-logs-<app>-<account>-<region>-an (for example ag3-firewall-logs-my-app-111122223333-us-east-1-an). When the app name does not fit the 63 characters of a bucket name, it is shortened and followed by an 8-character hash of the full app name. A new bucket blocks public access, uses SSE-S3 encryption, and lets only CloudWatch Logs deliveries from your account write to it",
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: "logs-config",
      description:
        "See or change how much of an environment's traffic is logged. Access logs and firewall (AWS WAF) logs record a percentage of requests, with a separate rate for CloudWatch Logs and for Amazon S3.\n\nTo read the logs, use ``aws amplifygen3 logs``",
      subcommands: [
        {
          name: "get",
          description:
            "Show the log sampling settings of an environment. For access logs and firewall (AWS WAF) logs, it shows whether delivery to CloudWatch Logs and to Amazon S3 is on and the percentage of requests recorded, for firewall logs, which requests are recorded, and for database logs, whether delivery to CloudWatch Logs and to Amazon S3 is on, the percentage recorded, and the S3 bucket. Change these settings with ``aws amplifygen3 logs-config edit``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to show. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
        {
          name: "edit",
          description:
            "Change the log sampling settings of an environment: the percentage of requests recorded in access logs and firewall (AWS WAF) logs, set separately for CloudWatch Logs and Amazon S3, and which requests the firewall logs record. It also sets the sampling rates of the backend's database (Postgres) logs for CloudWatch Logs and Amazon S3. For every log type, a rate of 0 turns that delivery off. Settings you do not pass are kept, except that the CloudWatch access-log rate is set to 5 if the environment has none yet.\n\nLogs delivered to Amazon S3 need a bucket: name your own with --access-log-s3-bucket, --firewall-log-s3-bucket or --database-log-s3-bucket, or pass --managed-bucket to use the app's managed bucket for each log type: the one its other environments deliver to, or a new one when none has it yet. Once an environment has a bucket, it is kept until you name another.\n\nWith no flags, the command shows the current settings and lets you pick which to change; in CI (CI=true), where it cannot prompt, it fails instead. To change other environment settings, use ``aws amplifygen3 env edit``",
          options: [
            {
              name: ["--env", "-e"],
              description:
                "Environment to change. Defaults to preview. Shorthand: -e",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-cwl-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the access logs sent to CloudWatch Logs. 0 turns these logs off. If omitted and the environment has no rate yet, 5 is used",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-s3-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the access logs sent to Amazon S3. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-cwl-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the firewall (AWS WAF) logs sent to CloudWatch Logs. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-s3-sampling-rate",
              description:
                "Percentage of requests (0 to 100) recorded in the firewall (AWS WAF) logs sent to Amazon S3. 0 turns these logs off",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-scope",
              description:
                "Which requests the firewall logs record: 'all-requests' or 'blocked-only'. The environment must have a firewall log sampling rate, set in this command or earlier",
              args: {
                name: "string",
                suggestions: ["all-requests", "blocked-only"],
              },
            },
            {
              name: "--database-log-cwl-sampling-rate",
              description:
                "Percentage of the backend's database (Postgres) log lines (0 to 100) delivered to CloudWatch Logs. 0 turns these logs off. Database log delivery is available only in some AWS Regions; where it is not available, the service rejects the change and explains why",
              args: {
                name: "string",
              },
            },
            {
              name: "--database-log-s3-sampling-rate",
              description:
                "Percentage of the backend's database (Postgres) log lines (0 to 100) delivered to Amazon S3. 0 turns these logs off. Database log delivery is available only in some AWS Regions; where it is not available, the service rejects the change and explains why",
              args: {
                name: "string",
              },
            },
            {
              name: "--access-log-s3-bucket",
              description:
                "Amazon S3 bucket the access logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --access-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--firewall-log-s3-bucket",
              description:
                "Amazon S3 bucket the firewall (AWS WAF) logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --firewall-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--database-log-s3-bucket",
              description:
                "Amazon S3 bucket the database (Postgres) logs are delivered to, as a bucket name or an ARN (arn:aws:s3:::my-bucket). Pass it together with --database-log-s3-sampling-rate with a rate above 0, or with another change that keeps S3 delivery of these logs on. If omitted, the bucket the environment already uses is kept; an environment with none needs this flag or --managed-bucket. The bucket policy must let CloudWatch Logs (delivery.logs.amazonaws.com) write to the bucket",
              args: {
                name: "string",
              },
            },
            {
              name: "--managed-bucket",
              description:
                "Deliver each log type this command sends to Amazon S3 without a bucket flag to the app's managed bucket for that log type. There is one per log type, shared by the app's environments: when another environment of the app already delivers these logs to its managed bucket, that bucket is reused. Otherwise the command creates one in your account regional namespace, where only your account can create buckets, named ag3-<type>-logs-<app>-<account>-<region>-an (for example ag3-firewall-logs-my-app-111122223333-us-east-1-an). When the app name does not fit the 63 characters of a bucket name, it is shortened and followed by an 8-character hash of the full app name. A new bucket blocks public access, uses SSE-S3 encryption, and lets only CloudWatch Logs deliveries from your account write to it",
            },
            {
              name: ["--app", "-a"],
              description:
                "App name. If omitted, the name is read from the config file (amplify.jsonc by default, see --config), then package.json in the current directory, then the current directory name. Shorthand: -a",
              args: {
                name: "string",
              },
            },
            {
              name: ["--config", "-c"],
              description:
                "Path to the configuration file to read the app name from when --app is not passed. Defaults to amplify.jsonc in the current directory. Shorthand: -c",
              args: {
                name: "string",
              },
            },
          ],
        },
      ],
    },
    {
      name: "templates",
      description:
        "Scaffold and validate the HTML templates that override the built-in auth emails, one file per flow at email-templates/.html. The service applies them only when backend.auth sets platform.customEmail.smtp, the app's own SMTP server; without it, the built-in emails are sent. Locally, templates apply only when backend.auth names a real SMTP server reachable over TLS (STARTTLS, or implicit TLS on 465); the local Mailpit can't serve as that server. Use ``scaffold`` to write starter templates and ``validate`` to check them against each flow's allowed variables. Both are local file operations and need no credentials",
      subcommands: [
        {
          name: "scaffold",
          description:
            "Write the built-in auth email for each flow to email-templates/.html in the current directory: the English email the service sends when the app has no template for that flow (the one-time-code email in one wording for every purpose), so you edit the email your users get today. Flows: verification, resetPassword, magicLink, emailOtp, changeEmail, deleteUser. Each file starts with a {{!subject: ...}} line that sets the email subject. Templates apply only when backend.auth sets platform.customEmail.smtp; without it, the built-in emails are sent. Keep only the files you change: a flow with no file keeps its built-in email. To send a flow in another language, copy its file to email-templates/..html (for example verification.fr.html) and translate it, subject line included; locale is one of ar, bn, de, en, es, fa, fr, hi, id, it, ja, ko, nl, pl, pt, ru, sv, th, tr, uk, vi, zh. An email uses the template in the request's first language (a Traditional Chinese request does not use the zh file), else the flow's .html, else the built-in email (in that language when the service has one, else English). Existing files are left untouched unless --force is given",
          options: [
            {
              name: "--flow",
              description:
                "Scaffold only this flow: verification, resetPassword, magicLink, emailOtp, changeEmail, deleteUser. Default: all six flows",
              args: {
                name: "string",
              },
            },
            {
              name: "--force",
              description: "Overwrite existing template files",
            },
          ],
        },
        {
          name: "validate",
          description:
            "Validate every email-templates/.html and email-templates/..html in the current directory against its flow's variable allowlist: each template must reference the flow's required variables (for example {{resetUrl}}) and no unknown {{placeholder}}, in the body or the {{!subject: ...}} line. Every .html file in the folder must be named after a flow, with an optional locale (ar, bn, de, en, es, fa, fr, hi, id, it, ja, ko, nl, pl, pt, ru, sv, th, tr, uk, vi, zh). These are the same rules the service applies. Exits non-zero on any problem. Warns when amplify.jsonc does not set backend.auth.platform.customEmail.smtp at the root, which covers every environment, or in an environment's own env. block: the service uses the templates only then. If only some environments set it, the warning names the others",
        },
      ],
    },
    {
      name: "telemetry",
      description:
        "``aws amplifygen3`` commands collect anonymous usage data (command name, duration, exit status, Amplify API operations called, CLI and Python versions, OS platform, AWS region, and the location in the CLI's code (module, function, line) where an error occurred) to help improve the product. It does not collect customer data, like project files, command arguments, or credentials. Use these commands to turn the collection on or off",
      subcommands: [
        {
          name: "enable",
          description:
            "Turn on collection of anonymous usage data for ``aws amplifygen3`` commands. The setting is stored in ~/.aws/amplify/telemetry.json. The AWS_AMPLIFY_TELEMETRY environment variable, when set, takes precedence over it",
        },
        {
          name: "disable",
          description:
            "Turn off collection of anonymous usage data for ``aws amplifygen3`` commands. The setting is stored in ~/.aws/amplify/telemetry.json. Setting the AWS_AMPLIFY_TELEMETRY environment variable to 0 also turns telemetry off",
        },
      ],
    },
  ],
};

export default completionSpec;
