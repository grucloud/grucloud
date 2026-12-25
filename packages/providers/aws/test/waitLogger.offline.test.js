import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assign, forEach, get, pipe, pluck, set, tap } from "riocuru";
import { createWaitLogger } from "../waitLogger.js";

const createFakeLogger = ({ t }) => ({ info: t.mock.fn(), debug: t.mock.fn() });

const createWait = pipe(
  tap(({ t }) => t.mock.timers.enable({ apis: ["Date"] })),
  assign({ logger: createFakeLogger }),
  set("title", "wait"),
  assign({ log: createWaitLogger })
);

// Checks the resource every 30 seconds
const check = ({ t, log, lives }) =>
  pipe(
    lives,
    forEach((live) => {
      t.mock.timers.tick(30e3);
      log(live);
    })
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertLines = ({ level, expected }) =>
  tap(
    pipe(
      get(["logger", level, "mock", "calls"]),
      pluck("arguments[0]"),
      assertEqual(expected)
    )
  );

describe("waitLogger", () => {
  it("logs each state, and one a minute at the info level", (t) =>
    pipe(
      {
        t,
        lives: [
          { status: "CREATING", name: "a" },
          { status: "CREATING" },
          undefined,
          { State: "available" },
        ],
      },
      createWait,
      tap(check),
      assertLines({
        level: "debug",
        expected: [
          'wait, waiting for 30s {"status":"CREATING"}',
          "wait, waiting for 90s",
        ],
      }),
      assertLines({
        level: "info",
        expected: [
          'wait, waiting for 60s {"status":"CREATING"}',
          'wait, waiting for 120s {"State":"available"}',
        ],
      })
    ));

  it("returns the resource", (t) =>
    pipe({ t }, createWait, ({ log }) =>
      assert.deepEqual(log({ status: "ACTIVE" }), { status: "ACTIVE" })
    ));
});
