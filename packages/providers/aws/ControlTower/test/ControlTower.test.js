import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ControlTower", function () {
  it(
    "Control",
    pipe(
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
      awsResourceTest
    )
  );
});
