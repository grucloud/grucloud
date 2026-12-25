import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { pipe, tap } from "riocuru";
import { getListHof } from "../getListHof.js";

const clearVariable = () =>
  Reflect.deleteProperty(process.env, "AWS_ENDPOINT_URL");

const useEmulator = tap(() => {
  process.env.AWS_ENDPOINT_URL = "https://127.0.0.1:9297";
});

const listWith = (getList) =>
  getListHof({ getList, spec: { groupType: "EC2::VerifiedAccessGroup" } })({});

const failWith = (name) => () => Promise.reject({ name, message: name });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertRejects = (name) => (getList) =>
  assert.rejects(() => listWith(getList), { name });

describe("getList", () => {
  beforeEach(clearVariable);
  afterEach(clearVariable);

  it("lists the resources", () =>
    pipe(
      [{ id: "1" }, {}],
      (items) => listWith(() => items),
      assertEqual({ items: [{ id: "1" }], total: 1 })
    ));

  it("is empty when the emulator does not implement the operation", () =>
    pipe(
      "NotImplemented",
      useEmulator,
      failWith,
      listWith,
      assertEqual({ items: [], total: 0 })
    ));

  it("reports the other errors of the emulator", () =>
    pipe("AccessDenied", useEmulator, failWith, assertRejects("AccessDenied")));

  // An empty list would create the resources again
  it("reports NotImplemented on AWS", () =>
    pipe("NotImplemented", failWith, assertRejects("NotImplemented")));
});
