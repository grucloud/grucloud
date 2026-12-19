import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DAX", async function () {
  it("Cluster", () =>
    pipe([
      () => ({
        groupType: "DAX::Cluster",
        livesNotFound: ({ config }) => [{ ClusterName: "c123" }],
      }),
      awsResourceTest,
    ])());
  it("ParameterGroup", () =>
    pipe([
      () => ({
        groupType: "DAX::ParameterGroup",
        livesNotFound: ({ config }) => [{ ParameterGroupName: "p123" }],
      }),
      awsResourceTest,
    ])());
  it("SubnetGroup", () =>
    pipe([
      () => ({
        groupType: "DAX::SubnetGroup",
        livesNotFound: ({ config }) => [{ SubnetGroupName: "s123" }],
      }),
      awsResourceTest,
    ])());
});
