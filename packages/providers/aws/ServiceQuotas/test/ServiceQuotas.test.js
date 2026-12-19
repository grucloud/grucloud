import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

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
