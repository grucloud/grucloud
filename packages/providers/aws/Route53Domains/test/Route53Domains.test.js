import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Route53Domains", async function () {
  it("Domain", () =>
    pipe([
      () => ({
        groupType: "Route53Domains::Domain",
        //livesNotFound: ({ config }) => [{}],
        skipGetByName: true,
        skipDelete: true,
        skipGetById: true,
      }),
      awsResourceTest,
    ])());
});
