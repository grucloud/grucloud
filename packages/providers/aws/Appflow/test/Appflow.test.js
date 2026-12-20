import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Appflow", async function () {
  it("Flow", () =>
    pipe(
      () => ({
        groupType: "Appflow::Flow",
        livesNotFound: ({ config }) => [{ flowName: "123" }],
      }),
      awsResourceTest
    )());
  it("ConnectorProfile", () =>
    pipe(
      () => ({
        groupType: "Appflow::ConnectorProfile",
        livesNotFound: ({ config }) => [{ connectorProfileName: "m123" }],
      }),
      awsResourceTest
    )());
});
