import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["Ivschat"] });

describe("IvschatRoom", function () {
  it(
    "LoggingConfiguration",
    pipe(
      () => ({
        config,
        groupType: "Ivschat::LoggingConfiguration",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ivschat:${
              config.region
            }:${config.accountId()}:logging-configuration/y47bQ0MmtKmd`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Room",
    pipe(
      () => ({
        config,
        groupType: "Ivschat::Room",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ivschat:${
              config.region
            }:${config.accountId()}:room/32no4tl70Fmr`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
