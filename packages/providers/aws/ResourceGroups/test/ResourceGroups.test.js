import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ResourceGroups", async function () {
  it("Group", () =>
    pipe(
      () => ({
        groupType: "ResourceGroups::Group",
        livesNotFound: ({ config }) => [
          {
            GroupArn: `arn:${config.partition}:resource-groups:${
              config.region
            }:${config.accountId()}:group/g123`,
          },
        ],
      }),
      awsResourceTest
    )());
});
