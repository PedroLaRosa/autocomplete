const completionSpec: Fig.Spec = {
  name: "agent-registry",
  description:
    "Agent Registry lets callers discover, list, and retrieve approved records published to a registry",
  subcommands: [
    {
      name: "batch-get-discoverable-registry-record",
      description:
        "Retrieves multiple discoverable registry records by ID from a single registry. Records that cannot be retrieved are reported individually in the errors list rather than failing the entire request. For each skill record that has a skill package, the operation also returns artifact. It contains a short-lived download URL and a SHA-256 checksum for the package of the record's latest approved revision. If the registry can't create a download URL for a package, the whole request fails",
      options: [
        {
          name: "--entries",
          description:
            "The registry-scoped groups of record IDs to retrieve. Currently, you can specify exactly one entry",
          args: {
            name: "list",
          },
        },
        {
          name: "--cli-input-json",
          description:
            "Reads arguments from the JSON string provided. The JSON string follows the format provided by ``--generate-cli-skeleton``. If other arguments are provided on the command line, those values will override the JSON-provided values. It is not possible to pass arbitrary binary values using a JSON-provided value as the string will be taken literally. This may not be specified along with ``--cli-input-yaml``",
          args: {
            name: "string",
          },
        },
        {
          name: "--cli-input-yaml",
          description:
            "Reads arguments from the YAML string provided. The YAML string follows the format provided by ``--generate-cli-skeleton yaml-input``. If other arguments are provided on the command line, those values will override the YAML-provided values. This may not be specified along with ``--cli-input-json``",
          args: {
            name: "string",
          },
        },
        {
          name: "--generate-cli-skeleton",
          description:
            "Prints a JSON skeleton to standard output without sending an API request. If provided with no value or the value ``input``, prints a sample input JSON that can be used as an argument for ``--cli-input-json``. Similarly, if provided ``yaml-input`` it will print a sample input YAML that can be used with ``--cli-input-yaml``. If provided with the value ``output``, it validates the command inputs and returns a sample output JSON for that command. The generated JSON skeleton is not stable between versions of the AWS CLI and there are no backwards compatibility guarantees in the JSON skeleton generated",
          args: {
            name: "string",
            suggestions: ["input", "output", "yaml-input"],
          },
        },
      ],
    },
    {
      name: "list-discoverable-registry-records",
      description:
        "Lists the discoverable registry records in a registry. You can optionally filter and paginate the results",
      options: [
        {
          name: "--registry-id",
          description:
            "The identifier of the registry whose discoverable records are listed. You can provide either the full Amazon Resource Name (ARN) or the registry ID",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of records to return in a single page. Valid values are 1 through 100",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The pagination token returned by a previous request. Use this value to retrieve the next page of results",
          args: {
            name: "string",
          },
        },
        {
          name: "--filters",
          description:
            "The filters to apply to the discoverable registry record list",
          args: {
            name: "list",
          },
        },
        {
          name: "--cli-input-json",
          description:
            "Reads arguments from the JSON string provided. The JSON string follows the format provided by ``--generate-cli-skeleton``. If other arguments are provided on the command line, those values will override the JSON-provided values. It is not possible to pass arbitrary binary values using a JSON-provided value as the string will be taken literally. This may not be specified along with ``--cli-input-yaml``",
          args: {
            name: "string",
          },
        },
        {
          name: "--cli-input-yaml",
          description:
            "Reads arguments from the YAML string provided. The YAML string follows the format provided by ``--generate-cli-skeleton yaml-input``. If other arguments are provided on the command line, those values will override the YAML-provided values. This may not be specified along with ``--cli-input-json``",
          args: {
            name: "string",
          },
        },
        {
          name: "--starting-token",
          description:
            "A token to specify where to start paginating.  This is the\nNextToken from a previously truncated response.\nFor usage examples, see Pagination in the AWS Command Line Interface User\nGuide",
          args: {
            name: "string",
          },
        },
        {
          name: "--page-size",
          description:
            "The size of each page to get in the AWS service call.  This\ndoes not affect the number of items returned in the command's\noutput.  Setting a smaller page size results in more calls to\nthe AWS service, retrieving fewer items in each call.  This can\nhelp prevent the AWS service calls from timing out.\nFor usage examples, see Pagination in the AWS Command Line Interface User\nGuide",
          args: {
            name: "integer",
          },
        },
        {
          name: "--max-items",
          description:
            "The total number of items to return in the command's output.\nIf the total number of items available is more than the value\nspecified, a NextToken is provided in the command's\noutput.  To resume pagination, provide the\nNextToken value in the starting-token\nargument of a subsequent command.  Do not use the\nNextToken response element directly outside of the\nAWS CLI.\nFor usage examples, see Pagination in the AWS Command Line Interface User\nGuide",
          args: {
            name: "integer",
          },
        },
        {
          name: "--generate-cli-skeleton",
          description:
            "Prints a JSON skeleton to standard output without sending an API request. If provided with no value or the value ``input``, prints a sample input JSON that can be used as an argument for ``--cli-input-json``. Similarly, if provided ``yaml-input`` it will print a sample input YAML that can be used with ``--cli-input-yaml``. If provided with the value ``output``, it validates the command inputs and returns a sample output JSON for that command. The generated JSON skeleton is not stable between versions of the AWS CLI and there are no backwards compatibility guarantees in the JSON skeleton generated",
          args: {
            name: "string",
            suggestions: ["input", "output", "yaml-input"],
          },
        },
      ],
    },
    {
      name: "search-discoverable-registry-records",
      description:
        "Searches the discoverable registry records in a registry using a natural language query. Returns metadata for the matching records ordered by relevance.  Returns at most 1000 results across all pages when searchType is KEYWORD, and at most 20 results when it is HYBRID or SEMANTIC. To retrieve more records, refine the query or filters, or use ListDiscoverableRegistryRecords to list every record",
      options: [
        {
          name: "--search-query",
          description:
            "The natural language query to search for matching registry records. If you specify an empty string, the operation returns the records that match the filters, most recently updated first, up to the result limit for the searchType",
          args: {
            name: "string",
          },
        },
        {
          name: "--registry-ids",
          description:
            "The registry identifiers to search within. Currently, you must specify exactly one registry identifier. You can provide either the full Amazon Web Services Resource Name (ARN) or the registry ID",
          args: {
            name: "list",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. Valid values are 1 through 50 when searchType is KEYWORD, and 1 through 20 when it is HYBRID or SEMANTIC. The default value is 10",
          args: {
            name: "integer",
          },
        },
        {
          name: "--filters",
          description:
            'An optional structured JSON metadata filter that narrows the search results. Supports the field-level operators $eq, $ne, and $in, and the logical operators $and and $or on filterable fields.  Specifies additional filtering on custom metadata fields using the customMetadata.{key} prefix. For example, to filter by a custom metadata field: {"customMetadata.environment": {"$eq": "production"}}. For a Boolean field, you can also use a native JSON boolean value, for example: {"customMetadata.requiresApproval": {"$eq": true}}',
          args: {
            name: "structure",
          },
        },
        {
          name: "--search-type",
          description:
            "Specifies how the service ranks registry records against the search query. If you omit this parameter, the service uses HYBRID in Amazon Web Services Regions that support semantic search and KEYWORD in Regions that do not. The response reports the search type that the service used. Valid values are the following:    KEYWORD – Ranks records by keyword match between the query terms and the record name, description, descriptors, and custom metadata text values. Available in every Amazon Web Services Region.    SEMANTIC – Ranks records by semantic similarity to the query and returns the most similar records, up to maxResults, even when none of them closely matches the query.    HYBRID – Combines keyword ranking and semantic ranking.    HYBRID and SEMANTIC are available in a limited number of Regions. If you specify either one in a Region that does not support semantic search, the request fails with a ValidationException that has the reason UnsupportedInRegion",
          args: {
            name: "string",
            suggestions: ["HYBRID", "SEMANTIC", "KEYWORD"],
          },
        },
        {
          name: "--next-token",
          description:
            "The pagination token from a previous response. Use it to retrieve the next page of results, and send the same searchQuery, registryIds, filters, and searchType that you used for the first page. If any of them differ, the request fails with a ValidationException. A pagination token expires 15 minutes after the service returns the first page",
          args: {
            name: "string",
          },
        },
        {
          name: "--cli-input-json",
          description:
            "Reads arguments from the JSON string provided. The JSON string follows the format provided by ``--generate-cli-skeleton``. If other arguments are provided on the command line, those values will override the JSON-provided values. It is not possible to pass arbitrary binary values using a JSON-provided value as the string will be taken literally. This may not be specified along with ``--cli-input-yaml``",
          args: {
            name: "string",
          },
        },
        {
          name: "--cli-input-yaml",
          description:
            "Reads arguments from the YAML string provided. The YAML string follows the format provided by ``--generate-cli-skeleton yaml-input``. If other arguments are provided on the command line, those values will override the YAML-provided values. This may not be specified along with ``--cli-input-json``",
          args: {
            name: "string",
          },
        },
        {
          name: "--starting-token",
          description:
            "A token to specify where to start paginating.  This is the\nNextToken from a previously truncated response.\nFor usage examples, see Pagination in the AWS Command Line Interface User\nGuide",
          args: {
            name: "string",
          },
        },
        {
          name: "--page-size",
          description:
            "The size of each page to get in the AWS service call.  This\ndoes not affect the number of items returned in the command's\noutput.  Setting a smaller page size results in more calls to\nthe AWS service, retrieving fewer items in each call.  This can\nhelp prevent the AWS service calls from timing out.\nFor usage examples, see Pagination in the AWS Command Line Interface User\nGuide",
          args: {
            name: "integer",
          },
        },
        {
          name: "--max-items",
          description:
            "The total number of items to return in the command's output.\nIf the total number of items available is more than the value\nspecified, a NextToken is provided in the command's\noutput.  To resume pagination, provide the\nNextToken value in the starting-token\nargument of a subsequent command.  Do not use the\nNextToken response element directly outside of the\nAWS CLI.\nFor usage examples, see Pagination in the AWS Command Line Interface User\nGuide",
          args: {
            name: "integer",
          },
        },
        {
          name: "--generate-cli-skeleton",
          description:
            "Prints a JSON skeleton to standard output without sending an API request. If provided with no value or the value ``input``, prints a sample input JSON that can be used as an argument for ``--cli-input-json``. Similarly, if provided ``yaml-input`` it will print a sample input YAML that can be used with ``--cli-input-yaml``. If provided with the value ``output``, it validates the command inputs and returns a sample output JSON for that command. The generated JSON skeleton is not stable between versions of the AWS CLI and there are no backwards compatibility guarantees in the JSON skeleton generated",
          args: {
            name: "string",
            suggestions: ["input", "output", "yaml-input"],
          },
        },
      ],
    },
    {
      name: "list-skills",
      description:
        "Lists the skills a registry offers: the name, record id, description and version of each of its ``SKILL`` records, read with ``ListDiscoverableRegistryRecords``, and in ``installedFor`` the AI coding agents it is installed for. Every page of records is read, so ``--no-paginate`` and ``--max-items`` do not apply.\n\n``skillName`` is the ``name`` in the frontmatter of the record's ``SKILL.md``, which ``install-skill`` names the skill's folder after; ``name`` is the record's own name, which can differ. The command reads it with ``BatchGetDiscoverableRegistryRecord``, up to 100 records a call, with the same credentials or sign-in as the listing. ``skillName`` is left out for a record whose ``SKILL.md`` text is missing or can't be read, and for every record, with a warning, if those calls fail. Nothing else they return is shown.\n\nEach agent in ``installedFor`` has an ``id``, the value to pass as ``--agent``, and a display ``name``. A skills folder that several agents share is listed once: ``~/.agents/skills`` as ``universal``, unless ``--agent`` names one of the agents that share it. A skill is installed for an agent when the agent's skills folder holds a copy that ``install-skill`` installed from this registry, record and endpoint, as recorded in its ``.agent-registry-skill.json``, whatever its version. The copy is found by that marker, whatever the name of its folder. A copy installed by anything else, or from another registry, record or endpoint, does not count. The folders of every detected agent are checked, or only those of the agent named by ``--agent``; with none detected, ``installedFor`` is empty. Nothing is downloaded. Install or update a skill with ``install-skill``.\n\nUse ``--authorizer JWT`` for a registry configured with a custom JWT authorizer; omit it for SigV4. With ``--authorizer JWT``, signs you in through the browser if there is no usable cached sign-in, and caches the sign-in for later commands; ``--no-browser`` prints the sign-in link instead of opening a browser. Remove a cached sign-in with ``sign-out``",
      options: [
        {
          name: "--registry-id",
          description:
            "The registry to list the skills of, given as an id or an ARN",
          args: {
            name: "string",
          },
        },
        {
          name: "--agent",
          description:
            "The agentic tool to target. If not set, the operation applies to all detected tools. Valid values: claude-code, cline, codex, cursor, devin, gemini-cli, kiro, openclaw, opencode, pi, windsurf. Only that agent's skills folder is checked for installed skills",
          args: {
            name: "string",
            suggestions: [
              "claude-code",
              "cline",
              "codex",
              "cursor",
              "devin",
              "gemini-cli",
              "kiro",
              "openclaw",
              "opencode",
              "pi",
              "windsurf",
            ],
          },
        },
        {
          name: "--authorizer",
          description:
            "Authorization mode. Omit this argument, or specify SIGV4, to sign requests with your AWS credentials. Specify JWT for a registry configured with a CUSTOM_JWT authorizer, to send a bearer token from the registry owner's identity provider instead. The token comes from AWS_BEARER_TOKEN_AGENT_REGISTRY if that is set, and is then sent as is. Otherwise it comes from the cached sign-in for this registry and endpoint, refreshed silently when possible. If there is no usable cached sign-in, you sign in through the browser and the new sign-in is cached. The CLI requests any scopes the registry advertises in its Protected Resource Metadata. Remove a cached sign-in with sign-out",
          args: {
            name: "string",
            suggestions: ["JWT", "SIGV4"],
          },
        },
        {
          name: "--client-id",
          description:
            "OAuth client id to sign in with when --authorizer JWT is used. Protected Resource Metadata does not publish the client id, so it must be supplied by the registry owner. If omitted, the CLI reuses the client id of the earlier sign-in to this registry at this endpoint, if that was with the same identity provider, or prompts for it when standard input is a terminal. A client id that differs from the cached sign-in starts a new sign-in.The registry owner sets up an app client for the CLI in the identity provider: a public client with no client secret, the callback URL http://127.0.0.1:8484/oauth/callback (with the port from AWS_AGENT_REGISTRY_CALLBACK_PORT if that is set), the authorization-code flow, the openid scope, and any scopes the registry advertises in its Protected Resource Metadata. An Amazon Cognito user pool also needs a domain",
          args: {
            name: "string",
          },
        },
        {
          name: "--no-browser",
          description:
            "Print the sign-in link instead of opening a browser, when --authorizer JWT has to sign you in, and open it in a browser yourself. The sign-in still redirects to 127.0.0.1 on the machine that runs the CLI. To sign in with a browser on another machine, connect from that machine with ssh -L 8484:127.0.0.1:8484 to the one that runs the CLI",
        },
      ],
    },
    {
      name: "install-skill",
      description:
        "Downloads a skill from a registry, verifies it against the SHA-256 digest published on the record, and extracts it into the skills folder of every detected AI coding agent, the agent named by ``--agent``, or ``--target-directory``.\n\nName the record with ``--record-id``, or with ``--record-name``: the record's own name, as ``list-skills`` shows it in ``name``, not the name in its ``SKILL.md`` (``skillName`` in ``list-skills``). That name is looked up among every page of the registry's ``SKILL`` records with ``ListDiscoverableRegistryRecords``, with the same credentials or sign-in as the rest of the command, so it also needs the ``agent-registry:ListDiscoverableRegistryRecords`` permission. It is compared exactly, case included, with each record's ``name``. The command says which record id the name resolved to. It refuses a name no skill record has, and a name more than one skill record has, listing their record ids so that you can choose one with ``--record-id``.\n\nThe archive is fetched directly from storage using the short-lived download URL in the record's ``artifact``, so the bytes do not pass through the service fleet. Installation is refused if the digest does not match, because skills carry executable content. The archive is downloaded and verified once, then installed into each folder in turn; a failure in one folder does not stop the others.\n\nA record with no downloadable package that holds the text of its ``SKILL.md`` is installed from that text, as it is: only ``SKILL.md`` is installed, nothing is downloaded, and the command says so. A ``SKILL.md`` the record only links to is never fetched, so such a record is refused, as is a record with neither. A skill installed from the record's package is kept, though, when the record offers only its ``SKILL.md`` text, because the registry can leave the package out; pass ``--force`` to replace it with the text alone.\n\nThe Agent Skills specification requires a skill's folder to have the skill's name, so the command installs the skill in a folder named after the ``name`` in the frontmatter of the package's ``SKILL.md``, whatever the record is named, and says so when the two names differ. The ``SKILL.md`` name is checked before anything is written. A valid skill name (at most 64 lowercase letters, digits and hyphens, with no hyphen at the start or end and no two hyphens in a row) is installed as it is. A name outside the specification, but still at most 64 letters, digits, dots, underscores and hyphens, beginning with a letter or digit, is installed with a warning, because some agents may not load it; any other name is refused. If the package wraps its files in a single top-level folder, the command installs them without that folder, whatever its name.\n\nEach install records its registry, endpoint, record, SHA-256 and whether it holds the package or only ``SKILL.md`` in ``.agent-registry-skill.json`` at the root of the skill. Rerunning install-skill updates a skill it installed to the package now published on the record, and leaves an up-to-date one as it is, finding it by that marker whatever its folder is named. If the skill's ``SKILL.md`` name has changed, the skill is installed under the new name, and the earlier install is reported, not removed. A folder holding a skill from another registry, endpoint or record, one this command did not install, or one a newer version of the AWS CLI installed, is never replaced. The command exits non-zero if any folder was refused or could not be installed. Find the skills a registry offers with ``list-skills``, and uninstall a skill with ``uninstall-skill``.\n\nUse ``--authorizer JWT`` for a registry configured with a custom JWT authorizer; omit it for SigV4. With ``--authorizer JWT``, signs you in through the browser if there is no usable cached sign-in, and caches the sign-in for later commands; ``--no-browser`` prints the sign-in link instead of opening a browser. Remove a cached sign-in with ``sign-out``",
      options: [
        {
          name: "--registry-id",
          description: "The registry holding the skill",
          args: {
            name: "string",
          },
        },
        {
          name: "--record-id",
          description:
            "The record to install, given as an id or an ARN. Specify either this or --record-name",
          args: {
            name: "string",
          },
        },
        {
          name: "--record-name",
          description:
            "The record's own name, as list-skills shows it in name, matched exactly, case included. The name in the record's SKILL.md, skillName in list-skills, is not matched. A name more than one skill record has is refused, with their record ids. Looking the name up also needs the agent-registry:ListDiscoverableRegistryRecords permission. Specify either this or --record-id",
          args: {
            name: "string",
          },
        },
        {
          name: "--agent",
          description:
            "The agentic tool to target. If not set, the operation applies to all detected tools. Valid values: claude-code, cline, codex, cursor, devin, gemini-cli, kiro, openclaw, opencode, pi, windsurf. Cannot be combined with --target-directory",
          args: {
            name: "string",
            suggestions: [
              "claude-code",
              "cline",
              "codex",
              "cursor",
              "devin",
              "gemini-cli",
              "kiro",
              "openclaw",
              "opencode",
              "pi",
              "windsurf",
            ],
          },
        },
        {
          name: "--target-directory",
          description:
            "Directory to install into instead of the skills folders of the detected agents. The command places the skill in a subdirectory named after the skill's name in its SKILL.md. Cannot be combined with --agent",
          args: {
            name: "string",
          },
        },
        {
          name: "--authorizer",
          description:
            "Authorization mode. Omit this argument, or specify SIGV4, to sign requests with your AWS credentials. Specify JWT for a registry configured with a CUSTOM_JWT authorizer, to send a bearer token from the registry owner's identity provider instead. The token comes from AWS_BEARER_TOKEN_AGENT_REGISTRY if that is set, and is then sent as is. Otherwise it comes from the cached sign-in for this registry and endpoint, refreshed silently when possible. If there is no usable cached sign-in, you sign in through the browser and the new sign-in is cached. The CLI requests any scopes the registry advertises in its Protected Resource Metadata. Remove a cached sign-in with sign-out",
          args: {
            name: "string",
            suggestions: ["JWT", "SIGV4"],
          },
        },
        {
          name: "--client-id",
          description:
            "OAuth client id to sign in with when --authorizer JWT is used. Protected Resource Metadata does not publish the client id, so it must be supplied by the registry owner. If omitted, the CLI reuses the client id of the earlier sign-in to this registry at this endpoint, if that was with the same identity provider, or prompts for it when standard input is a terminal. A client id that differs from the cached sign-in starts a new sign-in.The registry owner sets up an app client for the CLI in the identity provider: a public client with no client secret, the callback URL http://127.0.0.1:8484/oauth/callback (with the port from AWS_AGENT_REGISTRY_CALLBACK_PORT if that is set), the authorization-code flow, the openid scope, and any scopes the registry advertises in its Protected Resource Metadata. An Amazon Cognito user pool also needs a domain",
          args: {
            name: "string",
          },
        },
        {
          name: "--no-browser",
          description:
            "Print the sign-in link instead of opening a browser, when --authorizer JWT has to sign you in, and open it in a browser yourself. The sign-in still redirects to 127.0.0.1 on the machine that runs the CLI. To sign in with a browser on another machine, connect from that machine with ssh -L 8484:127.0.0.1:8484 to the one that runs the CLI",
        },
        {
          name: "--force",
          description:
            "Reinstall even if the installed copy is already up to date, and replace a copy of the record's package with its SKILL.md text when the record offers only the text. A skill installed from another registry, endpoint or record, or by anything other than this command, is never replaced",
        },
      ],
    },
    {
      name: "uninstall-skill",
      description:
        "Uninstalls a skill installed with ``install-skill`` from the skills folder of every detected AI coding agent, the agent named by ``--agent``, or ``--target-directory``.\n\nOnly a skill that ``install-skill`` installed is uninstalled, from any registry: the folder must be a direct child of the skills folder, must not be a symbolic link, and must have a ``SKILL.md`` and a readable ``.agent-registry-skill.json`` at its root. Any other folder is skipped. Symbolic links inside it are removed, never followed. The command asks once, listing every folder it will remove and where each came from, and exits non-zero if any folder was skipped, refused or could not be removed.\n\nThis command works on the local file system only. It makes no network calls and needs no credentials",
      options: [
        {
          name: "--name",
          description:
            "The skill to uninstall: the name of its directory in the skills folder, as printed by install-skill. The name must be a valid skill name under the Agent Skills specification (at most 64 lowercase letters, digits and hyphens, with no hyphen at the start or end and no two hyphens in a row) or, for an older skill, at most 64 letters, digits, dots, underscores and hyphens, beginning with a letter or digit. The command refuses any other name before it looks at the file system",
          args: {
            name: "string",
          },
        },
        {
          name: "--agent",
          description:
            "The agentic tool to target. If not set, the operation applies to all detected tools. Valid values: claude-code, cline, codex, cursor, devin, gemini-cli, kiro, openclaw, opencode, pi, windsurf. Cannot be combined with --target-directory",
          args: {
            name: "string",
            suggestions: [
              "claude-code",
              "cline",
              "codex",
              "cursor",
              "devin",
              "gemini-cli",
              "kiro",
              "openclaw",
              "opencode",
              "pi",
              "windsurf",
            ],
          },
        },
        {
          name: "--target-directory",
          description:
            "Directory the skill was installed into with install-skill --target-directory, instead of the skills folders of the detected agents. Cannot be combined with --agent",
          args: {
            name: "string",
          },
        },
        {
          name: "--yes",
          description:
            "Uninstall without prompting for confirmation. Required when standard input is not a terminal",
        },
      ],
    },
    {
      name: "sign-out",
      description:
        "Signs out of registries that use a custom JWT authorizer. For each cached ``--authorizer JWT`` sign-in, the command revokes the refresh token at the identity provider and then deletes the sign-in from the token cache in ``~/.aws/agent-registry/cache``.\n\nIf the sign-in has no refresh token, or the identity provider does not advertise a revocation endpoint, the command deletes the sign-in, reports why it did not revoke the refresh token, and succeeds. If a revocation request fails, the command still deletes the sign-in, so later commands sign in again, but keeps the refresh token in ``~/.aws/agent-registry/cache/pending-revocation`` and exits with status 1. The CLI never signs in or refreshes with a kept refresh token. Each later ``sign-out`` for the registry first retries the revocations kept for it, removes each refresh token it revokes, and exits with status 1 if it cannot revoke one. If the command cannot keep the refresh token, it leaves the sign-in in place so that a later ``sign-out`` can retry the revocation. With ``--all``, the command retries every kept revocation, signs out of every registry, and exits with status 1 if any revocation fails. The command never deletes a file of kept refresh tokens that it cannot read, or whose contents don't match its name, and reports it instead. Such a file makes ``--all`` exit with status 1, and makes ``--registry-id`` exit with status 1 if the file is named for that registry, at any endpoint, even with ``--endpoint-url``. For any other such file, ``--registry-id`` only warns. The command does not affect a token that you export as ``AWS_BEARER_TOKEN_AGENT_REGISTRY``.\n\nThis command sends no requests to AWS and needs no AWS credentials",
      options: [
        {
          name: "--registry-id",
          description:
            "The id or ARN of the registry to sign out of. The command retries every revocation kept for the registry and removes every cached sign-in for it, whatever the endpoint. With --endpoint-url, it acts only on the endpoint that the URL resolves to. Specify either this or --all",
          args: {
            name: "string",
          },
        },
        {
          name: "--all",
          description:
            "Retry every kept revocation, sign out of every registry, and delete any cache file that an unfinished write left behind. Specify either this or --registry-id",
        },
      ],
    },
  ],
};

export default completionSpec;
