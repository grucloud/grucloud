import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CloudFormation", async function () {
  it("Stack", () =>
    pipe([
      () => ({
        groupType: "CloudFormation::Stack",
        livesNotFound: ({ config }) => [
          {
            StackName: "b123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("StackSet", () =>
    pipe([
      () => ({
        groupType: "CloudFormation::StackSet",
        livesNotFound: ({ config }) => [
          {
            StackSetName: "b123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("StackSetInstance", () =>
    pipe([
      () => ({
        groupType: "CloudFormation::StackSetInstance",
        livesNotFound: ({ config }) => [
          {
            StackSetName: "b123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Type", () =>
    pipe([
      () => ({
        groupType: "CloudFormation::Type",
        livesNotFound: ({ config }) => [
          {
            TypeName: "GC::MyService::MyResource",
            Type: "RESOURCE",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
