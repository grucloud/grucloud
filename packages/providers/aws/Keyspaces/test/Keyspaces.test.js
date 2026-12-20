import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Keyspaces", async function () {
  it("Keyspace", () =>
    pipe(
      () => ({
        groupType: "Keyspaces::Keyspace",
        livesNotFound: ({ config }) => [
          {
            keyspaceName: "k123",
          },
        ],
      }),
      awsResourceTest
    )());
  it("Table", () =>
    pipe(
      () => ({
        groupType: "Keyspaces::Table",
        livesNotFound: ({ config }) => [
          {
            keyspaceName: "k123",
            tableName: "t123",
          },
        ],
      }),
      awsResourceTest
    )());
});
