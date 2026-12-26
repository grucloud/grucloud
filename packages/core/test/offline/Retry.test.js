import { describe, it } from "node:test";
import assert from "assert";
import {
  assign,
  eq,
  get,
  objOf,
  pipe,
  pluck,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { retryCall } from "../../Retry.js";
const retryDelay = 50;

const createMock = ({ seq }) =>
  pipe(
    () => [...seq],
    (steps) =>
      pipe(
        () => steps.shift(),
        tap((step) => {
          assert(step);
        }),
        switchCase(
          get("throwError"),
          pipe(get("throwError"), (error) => Promise.reject(error)),
          pipe(get("return"), (value) => Promise.resolve(value))
        )
      )
  )();

const mockTimer = (t) =>
  t.mock.method(globalThis, "setTimeout", queueMicrotask);

describe("Retry", function () {
  it("confirms SQS readiness after 60 seconds without consuming a retry", function (t) {
    const timer = mockTimer(t);
    return pipe(
      {
        seq: [{ return: "created" }, { return: "confirmed" }],
      },
      createMock,
      (fn) => ({
        fn,
        config: { retryCount: 1, repeatCount: 1, repeatDelay: 60000 },
      }),
      retryCall,
      tap((result) => {
        assert.equal(result, "confirmed");
        assert.equal(timer.mock.callCount(), 1);
        assert.equal(timer.mock.calls[0].arguments[1], 60000);
      })
    );
  });

  it("restarts consecutive confirmations after an unexpected result", function (t) {
    const timer = mockTimer(t);
    return pipe(
      {
        seq: [
          { return: 1 },
          { return: false },
          { return: 2 },
          { return: 3 },
          { return: 4 },
        ],
      },
      createMock,
      (fn) => ({
        fn,
        config: {
          retryCount: 2,
          retryDelay: 10,
          repeatCount: 2,
          repeatDelay: 25,
        },
      }),
      retryCall,
      tap((result) => {
        assert.equal(result, 4);
        assert.deepEqual(
          timer.mock.calls.map((call) => call.arguments[1]),
          [25, 10, 25, 25]
        );
      })
    );
  });

  it("waits longer after each retry, up to retryDelayMax", (t) =>
    pipe(
      { seq: [...Array(4).fill({ return: false }), { return: true }] },
      assign({ fn: createMock, timer: () => mockTimer(t) }),
      assign({ config: () => ({ retryDelay: 10, retryDelayMax: 35 }) }),
      tap(retryCall),
      get("timer.mock.calls"),
      pluck("arguments[1]"),
      (delays) => assert.deepEqual(delays, [10, 20, 35, 35])
    ));

  it("rejects when a confirmation exhausts the retry budget", function () {
    const error = new Error("queue missing");
    return assert.rejects(
      retryCall({
        fn: createMock({ seq: [{ return: true }, { throwError: error }] }),
        shouldRetryOnException: () => true,
        config: {
          retryCount: 1,
          repeatCount: 1,
          repeatDelay: 0,
          retryDelay: 0,
        },
      }),
      error
    );
  });

  it("retryCall expect true success", () =>
    pipe(
      [{ return: true }, { return: false }, { return: true }, { return: true }],
      objOf("seq"),
      createMock,
      (fn) => ({
        name: "retryCall expect true success",
        fn,
        config: { retryCount: 2, retryDelay },
      }),
      retryCall,
      tap((result) => {
        assert(result);
      })
    ));
  it("retryCall expect true fails", () =>
    pipe(
      [{ return: false }, { return: false }],
      objOf("seq"),
      createMock,
      (fn) => ({
        name: "retryCall expect true fails",
        fn,
        config: { retryCount: 1, retryDelay },
      }),
      tryCatch(
        pipe(
          retryCall,
          tap(() => {
            assert(false, "should not be here");
          })
        ),
        (error) => {
          assert.equal(error.code, 503);
        }
      )
    ));
  it("retryCall expect 42 success", () =>
    pipe(
      [{ return: 42 }, { return: 1 }, { return: 42 }, { return: 42 }],
      objOf("seq"),
      createMock,
      (fn) => ({
        name: "retryCall expect 42 success",
        fn,
        isExpectedResult: eq(42),
        config: { retryCount: 2, retryDelay },
      }),
      retryCall,
      tap((result) => {
        assert.equal(result, 42);
      })
    ));

  it("retryCall throw error", () =>
    pipe(
      [{ throwError: { code: 1 } }],
      objOf("seq"),
      createMock,
      (fn) => ({
        name: "retryCall expect 42 success",
        fn,
        shouldRetryOnException: () => false,
        isExpectedResult: eq(42),
        config: { retryCount: 1, retryDelay },
      }),
      tryCatch(
        pipe(
          retryCall,
          tap(() => {
            assert(false);
          })
        ),
        (error) => {
          assert.equal(error.code, 1);
        }
      )
    ));
  it("retryCall timeout", () =>
    pipe(
      [{ return: 1 }, { return: 1 }, { return: 1 }],
      objOf("seq"),
      createMock,
      (fn) => ({
        name: "retryCall timeout",
        fn,
        shouldRetryOnException: () => false,
        isExpectedResult: eq(42),
        config: { retryCount: 1, retryDelay },
      }),
      tryCatch(
        pipe(
          retryCall,
          tap(() => {
            assert(false, "should not be here");
          })
        ),
        (error) => {
          assert.equal(error.name, "RetryTimeout");
          assert.equal(error.message, "retryCall timeout: not expected result");
          assert.equal(error.code, 503);
        }
      )
    ));
});
