import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("S3", async function () {
  // it("XXX", () =>
  //   pipe([
  //     () => ({
  //       groupType: "S3::XXX",
  //       livesNotFound: ({ config }) => [{}],
  //     }),
  //     awsResourceTest,
  //   ])());
});
