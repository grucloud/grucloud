import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("KMS", async function () {
  it.skip("CustomKeyStore", () =>
    pipe(
      () => ({
        groupType: "KMS::CustomKeyStore",
        livesNotFound: ({ config }) => [
          {
            KeyId: "12345",
          },
        ],
      }),
      awsResourceTest
    )());
  it("Key", () =>
    pipe(
      () => ({
        groupType: "KMS::Key",
        livesNotFound: ({ config }) => [
          {
            KeyId: "12345",
          },
        ],
      }),
      awsResourceTest
    )());
  it("ReplicaKey", () =>
    pipe(
      () => ({
        groupType: "KMS::ReplicaKey",
        livesNotFound: ({ config }) => [
          {
            KeyId: "12345",
          },
        ],
      }),
      awsResourceTest
    )());
});
