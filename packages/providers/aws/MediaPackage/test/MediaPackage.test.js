import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaPackage"] });

describe("MediaPackage", function () {
  it(
    "Channel",
    pipe(
      () => ({
        config,
        groupType: "MediaPackage::Channel",
        livesNotFound: ({ config }) => [{ Id: "n123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "OriginEndpoint",
    pipe(
      () => ({
        config,
        groupType: "MediaPackage::OriginEndpoint",
        livesNotFound: ({ config }) => [{ Id: "n123" }],
      }),
      awsResourceTest
    )
  );
});
