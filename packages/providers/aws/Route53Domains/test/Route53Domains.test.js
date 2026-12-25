import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Route53Domains", function () {
  it(
    "Domain",
    pipe(
      () => ({
        groupType: "Route53Domains::Domain",
        //livesNotFound: ({ config }) => [{}],
        skipGetByName: true,
        skipDelete: true,
        skipGetById: true,
      }),
      awsResourceTest
    )
  );
});
