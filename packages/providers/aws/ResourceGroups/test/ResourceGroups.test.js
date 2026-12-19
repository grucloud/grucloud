import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ResourceGroups", async function () {
  it("Group", () =>
    pipe([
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
      awsResourceTest,
    ])());
});
