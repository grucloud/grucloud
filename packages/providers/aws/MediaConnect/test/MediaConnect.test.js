import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaConnect"] });

describe("MediaConnect", function () {
  it.skip(
    "Bridge",
    pipe(
      () => ({
        config,
        groupType: "MediaConnect::Bridge",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it(
    "Flow",
    pipe(
      () => ({
        config,
        groupType: "MediaConnect::Flow",
        livesNotFound: ({ config }) => [{ FlowArn: "n123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Gateway",
    pipe(
      () => ({
        config,
        groupType: "MediaConnect::Gateway",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});
