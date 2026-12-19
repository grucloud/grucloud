import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["TimestreamWrite"] });

describe("TimestreamWrite", async function () {
  it("Database", () =>
    pipe([
      () => ({
        config,
        groupType: "TimestreamWrite::Database",
        livesNotFound: ({ config }) => [{ DatabaseName: "d123" }],
      }),
      awsResourceTest,
    ])());
  it("Table", () =>
    pipe([
      () => ({
        config,
        groupType: "TimestreamWrite::Table",
        livesNotFound: ({ config }) => [
          { DatabaseName: "d123", TableName: "t123" },
        ],
      }),
      awsResourceTest,
    ])());
});
