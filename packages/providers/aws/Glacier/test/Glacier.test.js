import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Glacier", async function () {
  it("Vault", () =>
    pipe(
      () => ({
        groupType: "Glacier::Vault",
        livesNotFound: ({ config }) => [{ accountId: "-", vaultName: "123" }],
      }),
      awsResourceTest
    )());
  it.skip("VaultLock", () =>
    pipe(
      () => ({
        groupType: "Glacier::VaultLock",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )());
});
