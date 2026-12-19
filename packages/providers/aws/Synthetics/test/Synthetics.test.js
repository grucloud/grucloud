import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Synthetics", async function () {
  it("Canary", () =>
    pipe([
      () => ({
        groupType: "Synthetics::Canary",
        livesNotFound: ({ config }) => [
          {
            Name: "c123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Group", () =>
    pipe([
      () => ({
        groupType: "Synthetics::Group",
        livesNotFound: ({ config }) => [
          {
            Id: "22",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
