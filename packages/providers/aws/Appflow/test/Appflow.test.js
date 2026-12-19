import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Appflow", async function () {
  it("Flow", () =>
    pipe([
      () => ({
        groupType: "Appflow::Flow",
        livesNotFound: ({ config }) => [{ flowName: "123" }],
      }),
      awsResourceTest,
    ])());
  it("ConnectorProfile", () =>
    pipe([
      () => ({
        groupType: "Appflow::ConnectorProfile",
        livesNotFound: ({ config }) => [{ connectorProfileName: "m123" }],
      }),
      awsResourceTest,
    ])());
});
