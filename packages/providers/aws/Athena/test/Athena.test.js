import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Athena", async function () {
  it("DataCatalog", () =>
    pipe([
      () => ({
        groupType: "Athena::DataCatalog",
        livesNotFound: ({ config }) => [{ Name: "d123" }],
      }),
      awsResourceTest,
    ])());
  it("Database", () =>
    pipe([
      () => ({
        groupType: "Athena::Database",
        livesNotFound: ({ config }) => [
          {
            CatalogName: "c123",
            DatabaseName: "d123",
            ResultConfiguration: {
              OutputLocation: "s3://gc-test-athena-database-output",
            },
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("NamedQuery", () =>
    pipe([
      () => ({
        groupType: "Athena::NamedQuery",
        livesNotFound: ({ config }) => [{ NamedQueryId: "n123" }],
      }),
      awsResourceTest,
    ])());
  it("PreparedStatement", () =>
    pipe([
      () => ({
        groupType: "Athena::PreparedStatement",
        livesNotFound: ({ config }) => [
          { StatementName: "d123", WorkGroup: "w123" },
        ],
      }),
      awsResourceTest,
    ])());
  // it.skip("View", () =>
  //   pipe([
  //     () => ({
  //       groupType: "Athena::View",
  //       livesNotFound: ({ config }) => [{ NamedQueryId: "n123" }],
  //     }),
  //     awsResourceTest,
  //   ])());
  it("WorkGroup", () =>
    pipe([
      () => ({
        groupType: "Athena::WorkGroup",
        livesNotFound: ({ config }) => [{ WorkGroup: "w123" }],
      }),
      awsResourceTest,
    ])());
});
