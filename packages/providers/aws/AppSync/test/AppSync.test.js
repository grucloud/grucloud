import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AppSync", function () {
  it(
    "DataSource",
    pipe(
      () => ({
        groupType: "AppSync::DataSource",
        livesNotFound: ({ config }) => [
          {
            name: "datasource-no-exist",
            apiId: "inm4iqehhjdf5hhsuqmk7bq35t",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Function",
    pipe(
      () => ({
        groupType: "AppSync::Function",
        livesNotFound: ({ config }) => [
          {
            apiId: "abcdefghijklmnopqrstuvwxyz",
            functionId: "abcdefghijklmnopqrstuvwxyz",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "GraphqlApi",
    pipe(
      () => ({
        groupType: "AppSync::GraphqlApi",
        livesNotFound: ({ config }) => [
          {
            apiId: "12345",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Resolver",
    pipe(
      () => ({
        groupType: "AppSync::Resolver",
        livesNotFound: ({ config }) => [
          {
            typeName: "typeName-no-exist",
            fieldName: "fieldName-no-exist",
            apiId: "12345",
          },
        ],
      }),
      awsResourceTest
    )
  );
});
