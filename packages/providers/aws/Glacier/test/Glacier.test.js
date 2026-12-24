import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Glacier", function () {
  it(
    "Vault",
    pipe(
      () => ({
        groupType: "Glacier::Vault",
        livesNotFound: ({ config }) => [{ accountId: "-", vaultName: "123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "VaultLock",
    pipe(
      () => ({
        groupType: "Glacier::VaultLock",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});
