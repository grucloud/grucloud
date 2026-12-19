import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Keyspaces", async function () {
  it("Keyspace", () =>
    pipe([
      () => ({
        groupType: "Keyspaces::Keyspace",
        livesNotFound: ({ config }) => [
          {
            keyspaceName: "k123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Table", () =>
    pipe([
      () => ({
        groupType: "Keyspaces::Table",
        livesNotFound: ({ config }) => [
          {
            keyspaceName: "k123",
            tableName: "t123",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
