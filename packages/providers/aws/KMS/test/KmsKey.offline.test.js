import path from "node:path";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assign, get, identity, pipe, tap } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { KmsKey } from "../KmsKey.js";
import { findName } from "../KMSCommon.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const { getByName } = KmsKey({ compare: identity, cost });

const XRAY = "alias/aws/xray";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// Finds a key by name, resolves to the key and the ids asked to describeKey
const findKey = ({ keys = [], created, ...params }) =>
  pipe(
    { calls: [] },
    assign({
      key: ({ calls }) =>
        pipe(
          { lives: {}, config: {}, ...params },
          getByName({
            findName,
            getList: () => keys,
            getById: () =>
              pipe(
                tap((id) => {
                  calls.push(id);
                }),
                () => created
              ),
          })
        ),
    })
  );

describe("KMS::Key", () => {
  // The key of a service does not exist in a new account.
  // AWS creates it when its alias is described.
  it("creates the missing key of an AWS service", () =>
    pipe(
      { name: XRAY, isDefault: true, created: { KeyId: "key-1" } },
      findKey,
      assertEqual({
        key: { KeyId: "key-1", Alias: XRAY },
        calls: [{ KeyId: XRAY }],
      })
    ));

  it("uses the key of an AWS service that exists", () =>
    pipe(
      {
        name: XRAY,
        isDefault: true,
        keys: [{ KeyId: "key-1", Alias: XRAY }],
      },
      findKey,
      assertEqual({ key: { KeyId: "key-1", Alias: XRAY }, calls: [] })
    ));

  it("finds nothing when AWS does not know the alias", () =>
    pipe(
      { name: XRAY, isDefault: true },
      findKey,
      get("key"),
      assertEqual(undefined)
    ));

  it("does not create the missing key of a user", () =>
    pipe(
      { name: "my-key" },
      findKey,
      assertEqual({ key: undefined, calls: [] })
    ));
});
