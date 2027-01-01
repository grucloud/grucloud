import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, has, pipe } from "riocuru";
import { GlacierVault } from "../GlacierVault.js";

const { getById } = GlacierVault();

const readVault = (notifications) =>
  pipe(
    { VaultName: "my-vault" },
    getById.decorate({
      endpoint: () => ({
        listTagsForVault: () => ({ Tags: {} }),
        getVaultNotifications: () => notifications,
        getVaultAccessPolicy: () => ({}),
      }),
      config: {},
    })
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("Glacier::Vault notifications", () => {
  it("have sorted events", () =>
    pipe(
      { vaultNotificationConfig: { SNSTopic: "topic", Events: ["b", "a"] } },
      readVault,
      get("vaultNotificationConfig"),
      assertEqual({ SNSTopic: "topic", Events: ["a", "b"] })
    ));

  it("keep the topic without events", () =>
    pipe(
      { vaultNotificationConfig: { SNSTopic: "topic" } },
      readVault,
      get("vaultNotificationConfig"),
      assertEqual({ SNSTopic: "topic" })
    ));

  it("may be missing", () =>
    pipe({}, readVault, has("vaultNotificationConfig"), assertEqual(false)));
});
