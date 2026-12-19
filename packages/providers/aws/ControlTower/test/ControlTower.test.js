import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ControlTower", async function () {
  it("Control", () =>
    pipe([
      () => ({
        groupType: "ControlTower::Control",
        livesNotFound: ({ config }) => [
          {
            targetIdentifier: `arn:${
              config.partition
            }:organizations::${config.accountId()}:ou/o-xs8pjirjbw/ou-941x-jjadijba`,
            controlIdentifier: `arn:${config.partition}:controltower:${config.region}::control/AWS-GR_EC2_VOLUME_INUSE_CHECK`,
          },
        ],
      }),
      awsResourceTest,
    ])());
});
