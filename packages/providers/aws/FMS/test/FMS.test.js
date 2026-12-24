import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("FMS", function () {
  it(
    "AdminAccount",
    pipe(
      () => ({
        groupType: "FMS::AdminAccount",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it(
    "NotificationChannel",
    pipe(
      () => ({
        groupType: "FMS::NotificationChannel",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it(
    "Policy",
    pipe(
      () => ({
        groupType: "FMS::Policy",
        livesNotFound: ({ config }) => [
          { PolicyId: "p12311111111111111111111111111111111" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ProtocolsList",
    pipe(
      () => ({
        groupType: "FMS::ProtocolsList",
        livesNotFound: ({ config }) => [
          { ListId: "l12345678901234567890123456789123456" },
        ],
      }),
      awsResourceTest
    )
  );
});
