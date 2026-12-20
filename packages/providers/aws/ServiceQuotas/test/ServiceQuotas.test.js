import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ServiceQuotas", async function () {
  // it.skip("ServiceQuota", () =>
  //   pipe([
  //     () => ({
  //       groupType: "ServiceQuotas::ServiceQuota",
  //       livesNotFound: ({ config }) => [{}],
  //     }),
  //     awsResourceTest,
  //   ])());
});
