import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Route53Domains", async function () {
  it("Domain", () =>
    pipe(
      () => ({
        groupType: "Route53Domains::Domain",
        //livesNotFound: ({ config }) => [{}],
        skipGetByName: true,
        skipDelete: true,
        skipGetById: true,
      }),
      awsResourceTest
    )());
});
