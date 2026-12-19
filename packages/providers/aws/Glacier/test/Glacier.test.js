import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Glacier", async function () {
  it("Vault", () =>
    pipe([
      () => ({
        groupType: "Glacier::Vault",
        livesNotFound: ({ config }) => [{ accountId: "-", vaultName: "123" }],
      }),
      awsResourceTest,
    ])());
  it.skip("VaultLock", () =>
    pipe([
      () => ({
        groupType: "Glacier::VaultLock",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest,
    ])());
});
