import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, callProp, get, pipe, pluck, tap } from "riocuru";
import { createEndpointProxy } from "../AwsCommon.js";

const THROTTLED = Object.assign(new Error("Too many requests"), {
  name: "TooManyRequestsException",
});

const THINGS = { Things: ["thing"] };

const REFUSALS = 7;

const createReplies = () => [
  ...Array(REFUSALS).fill(() => Promise.reject(THROTTLED)),
  () => Promise.resolve(THINGS),
];

// A client of AWS which refuses the first requests
const createClient = (replies) =>
  function FakeClient() {
    return { listThings: () => replies.shift()() };
  };

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const listThings = pipe(
  createReplies,
  createClient,
  createEndpointProxy(),
  applyTo({ region: "us-east-1" }),
  applyTo(),
  callProp("listThings", {}),
  tap(assertEqual(THINGS))
);

const mockTimer = (t) =>
  t.mock.method(globalThis, "setTimeout", queueMicrotask);

describe("throttling", () => {
  it(
    "waits 1 second, then longer, up to 30 seconds",
    pipe(
      mockTimer,
      tap(listThings),
      get("mock.calls"),
      pluck("arguments[1]"),
      assertEqual([1e3, 2e3, 4e3, 8e3, 16e3, 30e3, 30e3])
    )
  );
});
