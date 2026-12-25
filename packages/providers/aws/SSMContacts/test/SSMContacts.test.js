import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SSMContacts", function () {
  it(
    "Contact",
    pipe(
      () => ({
        groupType: "SSMContacts::Contact",
        livesNotFound: ({ config }) => [
          {
            ContactId: `arn:${config.partition}:ssm-contacts:${
              config.region
            }:${config.accountId()}:contacts/q1234`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ContactChannel",
    pipe(
      () => ({
        groupType: "SSMContacts::ContactChannel",
        livesNotFound: ({ config }) => [
          {
            ContactChannelArn: `arn:${config.partition}:ssm-contacts:${
              config.region
            }:${config.accountId()}:c/dd`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Plan",
    pipe(
      () => ({
        groupType: "SSMContacts::Plan",
        livesNotFound: ({ config }) => [
          {
            ContactId: `arn:${config.partition}:ssm-contacts:${
              config.region
            }:${config.accountId()}:contact/sq1234`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
