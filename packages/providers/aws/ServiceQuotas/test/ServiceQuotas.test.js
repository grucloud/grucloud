import assert from "node:assert";
import { describe } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ServiceQuotas", function () {
  // it.skip("ServiceQuota", () =>
  //   pipe([
  //     () => ({
  //       groupType: "ServiceQuotas::ServiceQuota",
  //       livesNotFound: ({ config }) => [{}],
  //     }),
  //     awsResourceTest,
  //   ])());
});
