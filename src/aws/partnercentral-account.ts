const completionSpec: Fig.Spec = {
  name: "partnercentral-account",
  description:
    "AWS Partner Central Account service provides APIs for managing partner accounts, connections, and profiles within the AWS Partner Network. This service enables partners to create and manage their partner profiles, establish connections with other partners, and maintain their account information",
  subcommands: [
    {
      name: "accept-connection-invitation",
      description:
        "Accepts a connection invitation from another partner, establishing a formal partnership connection between the two parties",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog identifier where the connection invitation exists",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The unique identifier of the connection invitation to accept",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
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
      name: "associate-aws-training-certification-email-domain",
      description:
        "Associates an email domain with AWS training and certification for the partner account, enabling automatic verification of employee certifications",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--email",
          description:
            "The email address used to verify domain ownership for AWS training and certification association",
          args: {
            name: "string",
          },
        },
        {
          name: "--email-verification-code",
          description:
            "The verification code sent to the email address to confirm domain ownership",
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
      name: "associate-business-plan",
      description:
        "Links an item in a business plan to an opportunity or a campaign in AWS Partner Central. If the link already exists, the request succeeds without changing anything. You can link items in a plan of any status, and each item can have up to 20 associations",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-item-id",
          description: "The ID of the business plan item to link",
          args: {
            name: "string",
          },
        },
        {
          name: "--association-resource-identifier",
          description:
            "The Amazon Resource Name (ARN) of the opportunity or campaign to link to the item. Its catalog must match Catalog",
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
      name: "cancel-business-plan",
      description:
        "Cancels a business plan in DRAFT, IN_REVIEW, or ACTIVE status and returns the canceled plan. You can't undo this action. Canceling an IN_REVIEW plan also cancels its open submission task",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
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
      name: "cancel-business-plan-submission-task",
      description:
        "Cancels the open submission task of a business plan, which withdraws the plan from review. The task status changes to CANCELED, and the plan returns from IN_REVIEW to DRAFT status. You can cancel only the plan's most recent submission task, and only while its status is IN_PROGRESS",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
          args: {
            name: "string",
          },
        },
        {
          name: "--task-id",
          description:
            "The ID of the submission task to cancel. It must be the plan's most recent submission task, and its status must be IN_PROGRESS",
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
      name: "cancel-connection",
      description:
        "Cancels an existing connection between partners, terminating the partnership relationship",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier where the connection exists",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the connection to cancel",
          args: {
            name: "string",
          },
        },
        {
          name: "--connection-type",
          description:
            "The type of connection to cancel (e.g., reseller, distributor, technology partner)",
          args: {
            name: "string",
            suggestions: ["OPPORTUNITY_COLLABORATION", "SUBSIDIARY"],
          },
        },
        {
          name: "--reason",
          description:
            "The reason for canceling the connection, providing context for the termination",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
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
      name: "cancel-connection-invitation",
      description:
        "Cancels a pending connection invitation before it has been accepted or rejected",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog identifier where the connection invitation exists",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The unique identifier of the connection invitation to cancel",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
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
      name: "cancel-profile-update-task",
      description:
        "Cancels an in-progress profile update task, stopping any pending changes to the partner profile",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--task-id",
          description:
            "The unique identifier of the profile update task to cancel",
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
      name: "create-business-plan",
      description:
        "Creates a business plan in DRAFT status. The UTC calendar year of EndedAt is the plan year, and it must be the current year or the next year. Plan names must be unique in your account for each catalog. If you don't provide an AnalysisDocument, the plan starts with a narrative template. The Rate of business plans per account per year quota limits how many business plans you can create each year. For more information, see Quotas for the AWS Partner Central Account API. For more information about business plans, see Working with business plans in the AWS Partner Central Developer Guide",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog to create the business plan in. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
          args: {
            name: "string",
          },
        },
        {
          name: "--name",
          description:
            "The name of the business plan. It must be unique among your business plans in the catalog, including canceled and completed plans",
          args: {
            name: "string",
          },
        },
        {
          name: "--ended-at",
          description:
            "The end date of the business plan. You must provide this value. Its UTC calendar year is the plan year, which must be the current year or the next year",
          args: {
            name: "timestamp",
          },
        },
        {
          name: "--location",
          description:
            "The location that the business plan covers. Locations have four levels: GLOBAL, a geographic region such as NORTH_AMERICA, a sub-region such as CANADA_SUB_REGION, and a country, as an ISO 3166-1 alpha-2 code such as CA. Each level contains the levels below it",
          args: {
            name: "string",
          },
        },
        {
          name: "--analysis-document",
          description:
            "The narrative of the business plan, as Markdown text. If you don't provide it, the plan starts with a narrative template",
          args: {
            name: "string",
          },
        },
        {
          name: "--tags",
          description:
            "The tags to add to the business plan. Business plan responses don't include tags. To get a plan's tags, call ListTagsForResource",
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
      name: "create-business-plan-item",
      description:
        "Creates an item in a business plan. An item is a goal, key performance indicator (KPI), initiative, or activity. The plan must be in DRAFT or ACTIVE status. The item's Detail must follow the plan's item schema. To get the schema, call GetBusinessPlanItemSchema. The Items per business plan quota limits how many items a plan can contain. For more information, see Quotas for the AWS Partner Central Account API",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--type",
          description:
            "The type of the item. You can create items of the following types:    GOAL - A revenue objective for the plan year, with a target.    KPI - A key performance indicator (KPI) that measures one of the predefined business plan metrics.    INITIATIVE - A program that you run during the plan year.    ACTIVITY - A task in an initiative.   You can't create PARTNERSHIP_GOAL or STRATEGIC_GOAL items",
          args: {
            name: "string",
            suggestions: [
              "GOAL",
              "KPI",
              "INITIATIVE",
              "ACTIVITY",
              "PARTNERSHIP_GOAL",
              "STRATEGIC_GOAL",
            ],
          },
        },
        {
          name: "--name",
          description:
            "The name that you give the item. Required when you create or update an item of any type. When you update an item, the name that you provide replaces the current name",
          args: {
            name: "string",
          },
        },
        {
          name: "--status",
          description:
            "The progress status of the item. If you don't provide a status when you create an item, the status is NOT_STARTED. You can use the following statuses:    NOT_STARTED - Work on the item hasn't started.    ON_TRACK - The item is on track.    AT_RISK - The item is at risk.    DROPPED - You stopped working on the item. You can change the status again later.    COMPLETED - The item is complete.    MISSED - The item didn't meet its target. Applies only to GOAL, KPI, PARTNERSHIP_GOAL, and STRATEGIC_GOAL items.    NOT_COMPLETE - The item wasn't completed. Applies only to INITIATIVE and ACTIVITY items",
          args: {
            name: "string",
            suggestions: [
              "NOT_STARTED",
              "ON_TRACK",
              "AT_RISK",
              "DROPPED",
              "COMPLETED",
              "MISSED",
              "NOT_COMPLETE",
            ],
          },
        },
        {
          name: "--owner",
          description:
            "The person in your organization who owns the item. If you don't provide an owner when you create an item, the item has no owner. When you update an item, the owner doesn't change if you don't provide one",
          args: {
            name: "string",
          },
        },
        {
          name: "--location",
          description:
            "The location of the item. Locations have four levels: GLOBAL, a geographic region such as NORTH_AMERICA, a sub-region such as CANADA_SUB_REGION, and a country, as an ISO 3166-1 alpha-2 code such as CA. Each level contains the levels below it. The item's location must be the same as, or within, the location of the plan and of the item's parent initiative. For example, in a plan whose location is NORTH_AMERICA, an item can use NORTH_AMERICA, CANADA_SUB_REGION, or CA, but not GLOBAL or EUROPE_NORTH. If you don't provide a location when you create an item, the item has the plan's location",
          args: {
            name: "string",
          },
        },
        {
          name: "--stage",
          description:
            "The stage that the item belongs to: BUILD, MARKET, SELL, or ONBOARD. If an activity's stage is MARKET, its Detail must follow the MARKETING_ACTIVITY entry of the plan's item schema",
          args: {
            name: "string",
            suggestions: ["BUILD", "MARKET", "SELL", "ONBOARD"],
          },
        },
        {
          name: "--due-at",
          description:
            "The date and time when the item is due, in ISO 8601 format (UTC). Applies only to initiatives and activities. After you set a due date, you can change it but not remove it",
          args: {
            name: "timestamp",
          },
        },
        {
          name: "--parent-item-id",
          description:
            "The ID of the initiative that contains the activity. The initiative must be in the same plan. Required for activities and not allowed for other item types",
          args: {
            name: "string",
          },
        },
        {
          name: "--contributes-to-item-ids",
          description:
            "The IDs of the goals and key performance indicators (KPIs) in the same plan that the item contributes to. Applies only to initiatives and activities. You can list up to 10 goals and 10 KPIs. When you update an item, the list that you provide replaces the current list, and an empty list removes all contribution links. If you send two updates to the same item at the same time, the update that AWS Partner Central processes last takes effect",
          args: {
            name: "list",
          },
        },
        {
          name: "--keywords",
          description:
            "Keywords for the item, up to 20. When you update an item, the list that you provide replaces the current list, and an empty list removes all keywords",
          args: {
            name: "list",
          },
        },
        {
          name: "--detail",
          description:
            "The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's Type and, for an activity, its Stage. To get the schema, call GetBusinessPlanItemSchema",
          args: {
            name: "structure",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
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
      name: "create-connection-invitation",
      description:
        "Creates a new connection invitation to establish a partnership with another organization",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog identifier where the connection invitation will be created",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--connection-type",
          description:
            "The type of connection being requested (e.g., reseller, distributor, technology partner)",
          args: {
            name: "string",
            suggestions: ["OPPORTUNITY_COLLABORATION", "SUBSIDIARY"],
          },
        },
        {
          name: "--email",
          description:
            "The email address of the person to send the connection invitation to",
          args: {
            name: "string",
          },
        },
        {
          name: "--message",
          description:
            "A custom message to include with the connection invitation",
          args: {
            name: "string",
          },
        },
        {
          name: "--name",
          description:
            "The name of the person sending the connection invitation",
          args: {
            name: "string",
          },
        },
        {
          name: "--receiver-identifier",
          description:
            "The identifier of the organization or partner to invite for connection",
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
      name: "create-partner",
      description:
        "Creates a new partner account in the AWS Partner Network with the specified details and configuration",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog identifier where the partner account will be created",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--legal-name",
          description: "The legal name of the organization becoming a partner",
          args: {
            name: "string",
          },
        },
        {
          name: "--primary-solution-type",
          description:
            "The primary type of solution or service the partner provides (e.g., consulting, software, managed services)",
          args: {
            name: "string",
            suggestions: [
              "SOFTWARE_PRODUCTS",
              "CONSULTING_SERVICES",
              "PROFESSIONAL_SERVICES",
              "MANAGED_SERVICES",
              "HARDWARE_PRODUCTS",
              "COMMUNICATION_SERVICES",
              "VALUE_ADDED_RESALE_AWS_SERVICES",
              "TRAINING_SERVICES",
            ],
          },
        },
        {
          name: "--alliance-lead-contact",
          description:
            "The primary contact person for alliance and partnership matters",
          args: {
            name: "structure",
          },
        },
        {
          name: "--email-verification-code",
          description:
            "The verification code sent to the alliance lead contact's email to confirm account creation",
          args: {
            name: "string",
          },
        },
        {
          name: "--tags",
          description:
            "A list of tags to associate with the partner account for organization and billing purposes",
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
      name: "delete-business-plan-attachment",
      description:
        "Deletes an attachment from a business plan and returns the details of the deleted attachment. The plan must be in DRAFT or ACTIVE status. You can't delete an attachment while an attachment import task for it is in progress",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--file-name",
          description:
            "The file name of the attachment to delete. To find it, call ListBusinessPlanAttachments or GetBusinessPlanAttachmentImportTask",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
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
      name: "delete-business-plan-item",
      description:
        "Permanently deletes an item from a business plan. The plan must be in DRAFT status. Before you delete an item, remove its child activities, contribution links, and associations. To stop working on an item without deleting it, call UpdateBusinessPlanItem and set its Status to DROPPED",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-item-id",
          description: "The ID of the item to delete",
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
      name: "disassociate-aws-training-certification-email-domain",
      description:
        "Removes the association between an email domain and AWS training and certification for the partner account",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--domain-name",
          description:
            "The domain name to disassociate from AWS training and certification",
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
      name: "disassociate-business-plan",
      description:
        "Removes the link between an item in a business plan and an opportunity or a campaign. If the link doesn't exist, the request succeeds without changing anything",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-item-id",
          description: "The ID of the business plan item to unlink",
          args: {
            name: "string",
          },
        },
        {
          name: "--association-resource-identifier",
          description:
            "The Amazon Resource Name (ARN) of the opportunity or campaign to unlink from the item",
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
      name: "get-alliance-lead-contact",
      description:
        "Retrieves the alliance lead contact information for a partner account",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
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
      name: "get-business-plan",
      description:
        "Returns the details of a business plan. To get the plan's items, attachments, and change history, call ListBusinessPlanItems, ListBusinessPlanAttachments, and ListBusinessPlanHistory",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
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
      name: "get-business-plan-attachment",
      description:
        "Returns the details of an attachment in a business plan and a presigned URL that you can use to download the file. You can get an attachment only after its attachment import task succeeds",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--file-name",
          description:
            "The file name of the attachment. To find it, call ListBusinessPlanAttachments or GetBusinessPlanAttachmentImportTask",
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
      name: "get-business-plan-attachment-import-task",
      description:
        "Returns the details of an attachment import task. If the task status is FAILED, ErrorDetailList describes why the file wasn't attached",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--task-id",
          description:
            "The ID of the attachment import task. The task must belong to the plan in PlanIdentifier",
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
      name: "get-business-plan-item",
      description:
        "Returns the details of an item in a business plan, including its Detail. You can get the items of a plan in any status",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-item-id",
          description: "The ID of the item",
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
      name: "get-business-plan-item-schema",
      description:
        "Returns the JSON Schema (draft-07) that the items of a business plan must follow. Use the schema to build the Detail of each item. A plan keeps the schema that it was created with",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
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
      name: "get-business-plan-settings",
      description:
        "Returns your business plan settings for a catalog, including whether you allow AWS to make changes to your business plans. If you have never turned on AWS engagement in the catalog, AllowAwsEngagement is DISABLED",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog to get the settings for. Use one of the following values:    AWS - For production.    Sandbox - For testing",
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
      name: "get-business-plan-submission-task",
      description:
        "Returns the details of a submission task. When AWS approves the plan, the task status is SUCCEEDED and the plan status is ACTIVE. When AWS asks for changes, the task status is FAILED, ErrorDetailList contains the reason REWORK_NEEDED, and the plan returns to DRAFT status",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--task-id",
          description:
            "The ID of the submission task. The task must belong to the plan in PlanIdentifier",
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
      name: "get-connection",
      description:
        "Retrieves detailed information about a specific connection between partners",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier where the connection exists",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the connection to retrieve",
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
      name: "get-connection-invitation",
      description:
        "Retrieves detailed information about a specific connection invitation",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog identifier where the connection invitation exists",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The unique identifier of the connection invitation to retrieve",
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
      name: "get-connection-preferences",
      description:
        "Retrieves the connection preferences for a partner account, including access settings and exclusions",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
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
      name: "get-partner",
      description:
        "Retrieves detailed information about a specific partner account",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The unique identifier of the partner account to retrieve",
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
      name: "get-profile-update-task",
      description: "Retrieves information about a specific profile update task",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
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
      name: "get-profile-visibility",
      description:
        "Retrieves the visibility settings for a partner profile, determining who can see the profile information",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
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
      name: "get-qualifications-association-details",
      description:
        "Returns your current qualifications association status, the primary partner, and the full list of partners associated under the primary partner",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog in which to look up the qualifications association. Valid values: AWS, Sandbox",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "Your partner identifier. You can provide either a partner ID (for example, partner-abc123) or a partner ARN. You must own this identifier",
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
      name: "get-qualifications-association-task",
      description:
        "Retrieves the status and details of the most recent qualifications association task for your partner account. Use this operation to poll the progress of an association task initiated by StartQualificationsAssociationTask",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog in which to look up the qualifications association task. Valid values: AWS, Sandbox",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "Your partner identifier. You can provide either a partner ID (for example, partner-abc123) or a partner ARN. You must own this identifier",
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
      name: "get-qualifications-disassociation-task",
      description:
        "Retrieves the status and details of the most recent qualifications disassociation task for your partner account. Use this operation to poll the progress of a disassociation task initiated by StartQualificationsDisassociationTask",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog in which to look up the qualifications disassociation task. Valid values: AWS, Sandbox",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "Your partner identifier. You can provide either a partner ID (for example, partner-abc123) or a partner ARN. You must own this identifier",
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
      name: "get-verification",
      description:
        "Retrieves the current status and details of a verification process for a partner account. This operation allows partners to check the progress and results of business or registrant verification processes",
      options: [
        {
          name: "--verification-type",
          description:
            "The type of verification to retrieve information for. Valid values include business verification for company registration details and registrant verification for individual identity confirmation",
          args: {
            name: "string",
            suggestions: ["BUSINESS_VERIFICATION", "REGISTRANT_VERIFICATION"],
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
      name: "list-business-plan-associations",
      description:
        "Lists the associations between your business plan items and opportunities or campaigns, newest first. To narrow the results, filter by plan, by associated resource, or by both. Without filters, the operation lists the associations of all your plans in the catalog. If the response includes NextToken, call the operation again with that token to get the next page",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog to list associations in. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan, to list only that plan's associations. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--association-resource-identifier",
          description:
            "The Amazon Resource Name (ARN) of an opportunity or campaign, to list only its associations",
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
      name: "list-business-plan-attachment-import-tasks",
      description:
        "Lists the attachment import tasks of a business plan, newest first. If the response includes NextToken, call the operation again with that token to get the next page",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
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
      name: "list-business-plan-attachments",
      description:
        "Lists the attachments of a business plan in file name order. The list includes only attachments whose import task succeeded. A page can contain fewer results than MaxResults, or none, while more results remain. If the response includes NextToken, call the operation again with that token to get the next page. To download a file, call GetBusinessPlanAttachment",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-item-id",
          description:
            "The ID of a business plan item, to list only the attachments that relate to it",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25. If you specify a value greater than 50, a page contains at most 50 attachments",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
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
      name: "list-business-plan-history",
      description:
        "Lists the change history of a business plan and its items, newest first. Each entry lists the attributes that one change modified, and whether you or AWS made the change. If the response includes NextToken, call the operation again with that token to get the next page",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
          args: {
            name: "string",
          },
        },
        {
          name: "--scope",
          description:
            "Lists only changes to the plan (PLAN) or only changes to its items (ITEM). You can't use PLAN with PlanItemId or Type",
          args: {
            name: "string",
            suggestions: ["PLAN", "ITEM"],
          },
        },
        {
          name: "--plan-item-id",
          description:
            "The ID of an item, to list only the changes to that item. The history of a deleted item remains available",
          args: {
            name: "string",
          },
        },
        {
          name: "--type",
          description:
            "An item type, to list only the changes to items of that type",
          args: {
            name: "string",
            suggestions: [
              "GOAL",
              "KPI",
              "INITIATIVE",
              "ACTIVITY",
              "PARTNERSHIP_GOAL",
              "STRATEGIC_GOAL",
            ],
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
      name: "list-business-plan-items",
      description:
        "Lists business plan items, most recently updated first. To list the items of one plan, provide PlanIdentifier. If you don't, the operation lists the items of all your plans in the catalog. If the response includes NextToken, call the operation again with that token to get the next page. The filters match item fields such as Type and Status, not the fields in an item's Detail. Use ParentItemId to list an initiative's activities, ContributionByItemId to list the goals and key performance indicators (KPIs) that an item contributes to, and ContributionToItemId to list the items that contribute to a goal or KPI",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog to list items in. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan, to list only that plan's items. If you don't provide it, the operation lists the items of all your plans in the catalog. Required when you use ContributionByItemId or ContributionToItemId. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--type",
          description: "Lists only items of this type",
          args: {
            name: "string",
            suggestions: [
              "GOAL",
              "KPI",
              "INITIATIVE",
              "ACTIVITY",
              "PARTNERSHIP_GOAL",
              "STRATEGIC_GOAL",
            ],
          },
        },
        {
          name: "--status",
          description: "Lists only items with this status",
          args: {
            name: "string",
            suggestions: [
              "NOT_STARTED",
              "ON_TRACK",
              "AT_RISK",
              "DROPPED",
              "COMPLETED",
              "MISSED",
              "NOT_COMPLETE",
            ],
          },
        },
        {
          name: "--location",
          description:
            "Lists only items with exactly this location. A geographic region such as NORTH_AMERICA doesn't match items whose location is a sub-region or country in that region",
          args: {
            name: "string",
          },
        },
        {
          name: "--parent-item-id",
          description: "The ID of an initiative, to list its activities",
          args: {
            name: "string",
          },
        },
        {
          name: "--contribution-by-item-id",
          description:
            "The ID of an initiative or activity, to list the goals and key performance indicators (KPIs) that it contributes to. The results list the most recent contribution link first. Requires PlanIdentifier. You can't use it with ContributionToItemId",
          args: {
            name: "string",
          },
        },
        {
          name: "--contribution-to-item-id",
          description:
            "The ID of a goal or key performance indicator (KPI), to list the initiatives and activities that contribute to it. The results list the most recent contribution link first. Requires PlanIdentifier. You can't use it with ContributionByItemId",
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
      name: "list-business-plan-submission-tasks",
      description:
        "Lists the submission tasks of a business plan, newest first. The list includes every time that the plan was submitted for review. If the response includes NextToken, call the operation again with that token to get the next page",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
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
      name: "list-business-plans",
      description:
        "Lists your business plans in a catalog, most recently updated first. You can filter the results by status, name, location, and end date. If the response includes NextToken, call the operation again with that token to get the next page",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog to list business plans in. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of results to return in one page. The default is 25",
          args: {
            name: "integer",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for the next page of results, from a previous response",
          args: {
            name: "string",
          },
        },
        {
          name: "--status",
          description: "Lists only plans with this status",
          args: {
            name: "string",
            suggestions: [
              "DRAFT",
              "ACTIVE",
              "CANCELED",
              "COMPLETED",
              "IN_REVIEW",
            ],
          },
        },
        {
          name: "--name",
          description:
            "Lists only plans whose name contains this text. The match isn't case sensitive",
          args: {
            name: "string",
          },
        },
        {
          name: "--location",
          description:
            "Lists only plans with exactly this location. A geographic region such as NORTH_AMERICA doesn't match plans whose location is a sub-region or country in that region",
          args: {
            name: "string",
          },
        },
        {
          name: "--ended-after",
          description:
            "Lists only plans whose end date is on or after this date and time",
          args: {
            name: "timestamp",
          },
        },
        {
          name: "--ended-before",
          description:
            "Lists only plans whose end date is before this date and time",
          args: {
            name: "timestamp",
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
      name: "list-connection-invitations",
      description:
        "Lists connection invitations for the partner account, with optional filtering by status, type, and other criteria",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for retrieving the next page of results in paginated responses",
          args: {
            name: "string",
          },
        },
        {
          name: "--connection-type",
          description:
            "Filter results by connection type (e.g., reseller, distributor, technology partner)",
          args: {
            name: "string",
            suggestions: ["OPPORTUNITY_COLLABORATION", "SUBSIDIARY"],
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of connection invitations to return in a single response",
          args: {
            name: "integer",
          },
        },
        {
          name: "--other-participant-identifiers",
          description: "Filter results by specific participant identifiers",
          args: {
            name: "list",
          },
        },
        {
          name: "--participant-type",
          description:
            "Filter results by participant type (inviter or invitee)",
          args: {
            name: "string",
            suggestions: ["SENDER", "RECEIVER"],
          },
        },
        {
          name: "--status",
          description:
            "Filter results by invitation status (pending, accepted, rejected, canceled, expired)",
          args: {
            name: "string",
            suggestions: [
              "PENDING",
              "ACCEPTED",
              "REJECTED",
              "CANCELED",
              "EXPIRED",
            ],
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
      name: "list-connections",
      description:
        "Lists active connections for the partner account, with optional filtering by connection type and participant",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for retrieving the next page of results in paginated responses",
          args: {
            name: "string",
          },
        },
        {
          name: "--connection-type",
          description:
            "Filter results by connection type (e.g., reseller, distributor, technology partner)",
          args: {
            name: "string",
          },
        },
        {
          name: "--max-results",
          description:
            "The maximum number of connections to return in a single response",
          args: {
            name: "integer",
          },
        },
        {
          name: "--other-participant-identifiers",
          description: "Filter results by specific participant identifiers",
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
      name: "list-partners",
      description:
        "Lists partner accounts in the catalog, providing a summary view of all partners",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier to list partners from",
          args: {
            name: "string",
          },
        },
        {
          name: "--next-token",
          description:
            "The token for retrieving the next page of results in paginated responses",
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
      name: "list-tags-for-resource",
      description:
        "Lists all tags associated with a specific AWS Partner Central Account resource",
      options: [
        {
          name: "--resource-arn",
          description:
            "The Amazon Resource Name (ARN) of the resource to list tags for",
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
      name: "put-alliance-lead-contact",
      description:
        "Creates or updates the alliance lead contact information for a partner account",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--alliance-lead-contact",
          description:
            "The alliance lead contact information to set for the partner account",
          args: {
            name: "structure",
          },
        },
        {
          name: "--email-verification-code",
          description:
            "The verification code sent to the alliance lead contact's email to confirm the update",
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
      name: "put-business-plan-settings",
      description:
        "Updates your business plan settings for a catalog. To allow AWS to make changes to your business plans in the catalog, set AllowAwsEngagement to ENABLED. To stop allowing changes, set it to DISABLED. The setting doesn't affect AWS access to view your plans. AWS can make changes only when your account also has the AWSServiceRoleForPartnerCentralAccount service-linked role. This operation doesn't create the role. For more information, see Managing service-linked roles for business plans in the AWS Partner Central Getting Started Guide",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog to update the settings for. The setting applies only to this catalog. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--allow-aws-engagement",
          description:
            "Specifies whether you allow AWS to make changes to your business plans in the catalog. If you don't provide a value, the current value doesn't change",
          args: {
            name: "string",
            suggestions: ["ENABLED", "DISABLED"],
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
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
      name: "put-profile-visibility",
      description:
        "Sets the visibility level for a partner profile, controlling who can view the profile information",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--visibility",
          description: "The visibility setting to apply to the partner profile",
          args: {
            name: "string",
            suggestions: ["PRIVATE", "PUBLIC"],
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
      name: "reject-connection-invitation",
      description:
        "Rejects a connection invitation from another partner, declining the partnership request",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog identifier where the connection invitation exists",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The unique identifier of the connection invitation to reject",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--reason",
          description: "The reason for rejecting the connection invitation",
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
      name: "send-email-verification-code",
      description:
        "Sends an email verification code to the specified email address for account verification purposes",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--email",
          description: "The email address to send the verification code to",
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
      name: "start-business-plan-attachment-import-task",
      description:
        "Starts a task that attaches a file to a business plan. In FileUrl, provide an HTTPS URL for the file. The plan must be in DRAFT or ACTIVE status. The attachment's file name is the last segment of the URL path. If the plan already has an attachment with that name, the new file replaces it. To check whether the file was attached, call GetBusinessPlanAttachmentImportTask. The Attachments per business plan quota limits how many attachments a plan can contain, including imports in progress. For more information, see Quotas for the AWS Partner Central Account API",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--file-url",
          description:
            "The HTTPS URL of the file to attach. AWS Partner Central must be able to download the file from this URL without credentials, for example from a presigned Amazon S3 URL. Responses don't include this value. The file must be a PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), PNG, JPEG, or CSV file, and it can be up to 25 MB. The file's content, not its extension, determines its type. The file name of the attachment is the last segment of the URL path",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-item-id",
          description:
            "The ID of the business plan item that the attachment relates to. If you don't provide it, the attachment relates to the whole plan",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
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
      name: "start-business-plan-submission-task",
      description:
        "Submits a business plan in DRAFT status for AWS review. The plan status changes to IN_REVIEW, and the task status is IN_PROGRESS. To get the result of the review, call GetBusinessPlanSubmissionTask. The plan must contain the content that its item schema requires. A plan can have only one open submission task. For more information, see Working with business plans in the AWS Partner Central Developer Guide",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a ConflictException. If you use an AWS SDK and don't provide a token, the SDK generates one",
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
      name: "start-profile-update-task",
      description:
        "Initiates a profile update task to modify partner profile information asynchronously",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description: "The unique identifier of the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--task-details",
          description: "The details of the profile updates to be performed",
          args: {
            name: "structure",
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
      name: "start-qualifications-association-task",
      description:
        "Initiates an asynchronous task to associate your partner qualifications with a primary account. You must be a subsidiary of the primary account with an active subsidiary connection. Use GetQualificationsAssociationTask to monitor task progress",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog in which to perform the qualifications association. Valid values: AWS, Sandbox",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "Your partner identifier. You can provide either a partner ID (for example, partner-abc123) or a partner ARN. You must own this identifier",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--primary-partner",
          description:
            "The primary (acquiring) partner's profile and account identifier to associate qualifications with. You must provide at least one of ProfileId or AccountId. You cannot specify yourself as the primary partner",
          args: {
            name: "structure",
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
      name: "start-qualifications-disassociation-task",
      description:
        "Initiates an asynchronous task to disassociate your partner qualifications from a primary account. You must currently be associated and cannot disassociate if you are the primary partner. Use GetQualificationsDisassociationTask to monitor task progress",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog in which to perform the qualifications disassociation. Valid values: AWS, Sandbox",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "Your partner identifier. You can provide either a partner ID (for example, partner-abc123) or a partner ARN. You must own this identifier",
          args: {
            name: "string",
          },
        },
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request",
          args: {
            name: "string",
          },
        },
        {
          name: "--associated-partner",
          description:
            "The primary partner's profile and account identifier that you are currently associated with and will disassociate from. You must provide at least one of ProfileId or AccountId. The specified partner must match your current primary association",
          args: {
            name: "structure",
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
      name: "start-verification",
      description:
        "Initiates a new verification process for a partner account. This operation begins the verification workflow for either business registration or individual registrant identity verification as required by AWS Partner Central",
      options: [
        {
          name: "--client-token",
          description:
            "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This prevents duplicate verification processes from being started accidentally",
          args: {
            name: "string",
          },
        },
        {
          name: "--verification-details",
          description:
            "The specific details required for the verification process, including business information for business verification or personal information for registrant verification",
          args: {
            name: "structure",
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
      name: "tag-resource",
      description:
        "Adds or updates tags for a specified AWS Partner Central Account resource",
      options: [
        {
          name: "--resource-arn",
          description: "The Amazon Resource Name (ARN) of the resource to tag",
          args: {
            name: "string",
          },
        },
        {
          name: "--tags",
          description:
            "A list of tags to add or update for the specified resource",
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
      name: "untag-resource",
      description:
        "Removes specified tags from an AWS Partner Central Account resource",
      options: [
        {
          name: "--resource-arn",
          description:
            "The Amazon Resource Name (ARN) of the resource to remove tags from",
          args: {
            name: "string",
          },
        },
        {
          name: "--tag-keys",
          description:
            "A list of tag keys to remove from the specified resource",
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
      name: "update-business-plan",
      description:
        "Updates a business plan and returns the updated plan. Only the fields that you provide change. The plan must be in DRAFT or ACTIVE status. If you change EndedAt, the new end date must be in the same UTC calendar year as the current one",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--name",
          description:
            "The new name of the business plan. It must be unique among your business plans in the catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--ended-at",
          description:
            "The new end date of the business plan. It must be in the same UTC calendar year as the current end date",
          args: {
            name: "timestamp",
          },
        },
        {
          name: "--location",
          description:
            "The new location of the business plan. It must be the same as, or contain, the location of every item in the plan. For example, if an item's location is CANADA_SUB_REGION, the plan's location must be CANADA_SUB_REGION, NORTH_AMERICA, or GLOBAL",
          args: {
            name: "string",
          },
        },
        {
          name: "--analysis-document",
          description:
            "The new narrative of the business plan, as Markdown text. It replaces the current narrative",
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
      name: "update-business-plan-item",
      description:
        "Updates an item in a business plan and returns the updated item. Only the fields that you provide change. ContributesToItemIds and Keywords are exceptions: a list that you provide replaces the current list. The plan must be in DRAFT or ACTIVE status, and you can't change the item's Type. You must provide Name in every update, even one that changes only the Status. To stop working on an item without deleting it, set its Status to DROPPED",
      options: [
        {
          name: "--catalog",
          description:
            "The catalog of the business plan. Use one of the following values:    AWS - For production.    Sandbox - For testing",
          args: {
            name: "string",
          },
        },
        {
          name: "--plan-identifier",
          description:
            "The business plan. Specify one of the following:   The plan ID, for example bp-a1b2c3d4e5f6g.   The plan's Amazon Resource Name (ARN). Its catalog must match Catalog",
          args: {
            name: "string",
          },
        },
        {
          name: "--type",
          description:
            "The type of the item. You can create items of type GOAL, KPI, INITIATIVE, and ACTIVITY. PARTNERSHIP_GOAL and STRATEGIC_GOAL items come from business plans that AWS migrated to AWS Partner Central. You can't create items of these types. Required when you create an item. When you update an item, the value must match the item's current type",
          args: {
            name: "string",
            suggestions: [
              "GOAL",
              "KPI",
              "INITIATIVE",
              "ACTIVITY",
              "PARTNERSHIP_GOAL",
              "STRATEGIC_GOAL",
            ],
          },
        },
        {
          name: "--name",
          description:
            "The name that you give the item. Required when you create or update an item of any type. When you update an item, the name that you provide replaces the current name",
          args: {
            name: "string",
          },
        },
        {
          name: "--status",
          description:
            "The progress status of the item. If you don't provide a status when you create an item, the status is NOT_STARTED. You can use the following statuses:    NOT_STARTED - Work on the item hasn't started.    ON_TRACK - The item is on track.    AT_RISK - The item is at risk.    DROPPED - You stopped working on the item. You can change the status again later.    COMPLETED - The item is complete.    MISSED - The item didn't meet its target. Applies only to GOAL, KPI, PARTNERSHIP_GOAL, and STRATEGIC_GOAL items.    NOT_COMPLETE - The item wasn't completed. Applies only to INITIATIVE and ACTIVITY items",
          args: {
            name: "string",
            suggestions: [
              "NOT_STARTED",
              "ON_TRACK",
              "AT_RISK",
              "DROPPED",
              "COMPLETED",
              "MISSED",
              "NOT_COMPLETE",
            ],
          },
        },
        {
          name: "--owner",
          description:
            "The person in your organization who owns the item. If you don't provide an owner when you create an item, the item has no owner. When you update an item, the owner doesn't change if you don't provide one",
          args: {
            name: "string",
          },
        },
        {
          name: "--location",
          description:
            "The location of the item. Locations have four levels: GLOBAL, a geographic region such as NORTH_AMERICA, a sub-region such as CANADA_SUB_REGION, and a country, as an ISO 3166-1 alpha-2 code such as CA. Each level contains the levels below it. The item's location must be the same as, or within, the location of the plan and of the item's parent initiative. For example, in a plan whose location is NORTH_AMERICA, an item can use NORTH_AMERICA, CANADA_SUB_REGION, or CA, but not GLOBAL or EUROPE_NORTH. If you don't provide a location when you create an item, the item has the plan's location",
          args: {
            name: "string",
          },
        },
        {
          name: "--stage",
          description:
            "The stage that the item belongs to: BUILD, MARKET, SELL, or ONBOARD. If an activity's stage is MARKET, its Detail must follow the MARKETING_ACTIVITY entry of the plan's item schema",
          args: {
            name: "string",
            suggestions: ["BUILD", "MARKET", "SELL", "ONBOARD"],
          },
        },
        {
          name: "--due-at",
          description:
            "The date and time when the item is due, in ISO 8601 format (UTC). Applies only to initiatives and activities. After you set a due date, you can change it but not remove it",
          args: {
            name: "timestamp",
          },
        },
        {
          name: "--parent-item-id",
          description:
            "The ID of the initiative that contains the activity. The initiative must be in the same plan. Required for activities and not allowed for other item types",
          args: {
            name: "string",
          },
        },
        {
          name: "--contributes-to-item-ids",
          description:
            "The IDs of the goals and key performance indicators (KPIs) in the same plan that the item contributes to. Applies only to initiatives and activities. You can list up to 10 goals and 10 KPIs. When you update an item, the list that you provide replaces the current list, and an empty list removes all contribution links. If you send two updates to the same item at the same time, the update that AWS Partner Central processes last takes effect",
          args: {
            name: "list",
          },
        },
        {
          name: "--keywords",
          description:
            "Keywords for the item, up to 20. When you update an item, the list that you provide replaces the current list, and an empty list removes all keywords",
          args: {
            name: "list",
          },
        },
        {
          name: "--detail",
          description:
            "The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's Type and, for an activity, its Stage. To get the schema, call GetBusinessPlanItemSchema. Required when you create an item",
          args: {
            name: "structure",
          },
        },
        {
          name: "--plan-item-id",
          description: "The ID of the item to update",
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
      name: "update-connection-preferences",
      description:
        "Updates the connection preferences for a partner account, modifying access settings and exclusions",
      options: [
        {
          name: "--catalog",
          description: "The catalog identifier for the partner account",
          args: {
            name: "string",
          },
        },
        {
          name: "--revision",
          description:
            "The revision number of the connection preferences for optimistic locking",
          args: {
            name: "long",
          },
        },
        {
          name: "--access-type",
          description:
            "The access type setting for connections (e.g., open, restricted, invitation-only)",
          args: {
            name: "string",
            suggestions: [
              "ALLOW_ALL",
              "DENY_ALL",
              "ALLOW_BY_DEFAULT_DENY_SOME",
            ],
          },
        },
        {
          name: "--excluded-participant-identifiers",
          description:
            "The updated list of participant identifiers to exclude from connections",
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
  ],
};

export default completionSpec;
