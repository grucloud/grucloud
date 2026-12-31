import { describe, it } from "node:test";
import assert from "assert";
import {
  all,
  assign,
  eq,
  get,
  objOf,
  pipe,
  pluck,
  switchCase,
  tap,
  tryCatch,
  reject,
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
          pipe(get("throwError"), reject),
          pipe(get("return"), (value) => Promise.resolve(value))
        )
      )
  )();

const mockTimer = (t) =>
  t.mock.method(globalThis, "setTimeout", queueMicrotask);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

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

  const testDelays = ({ title, config, expected }) =>
    it(title, (t) =>
      pipe(
        { seq: [...Array(5).fill({ return: false }), { return: true }] },
        assign({ fn: createMock, timer: () => mockTimer(t) }),
        assign({ config: () => config }),
        tap(retryCall),
        get("timer.mock.calls"),
        pluck("arguments[1]"),
        assertEqual(expected)
      )
    );

  testDelays({
    title: "checks again after 1 second, then longer, up to 5 seconds",
    config: {},
    expected: [1e3, 2e3, 4e3, 5e3, 5e3],
  });

  testDelays({
    title: "grows up to retryDelay",
    config: { retryDelay: 10e3 },
    expected: [1e3, 2e3, 4e3, 8e3, 10e3],
  });

  testDelays({
    title: "keeps a delay of less than 1 second",
    config: { retryDelay: 50 },
    expected: [50, 50, 50, 50, 50],
  });

  // Otherwise a resource would have less time to be ready
  it(
    "does not count the short delays in retryCount",
    pipe(
      all({ timer: mockTimer }),
      tap(() =>
        assert.rejects(() =>
          retryCall({
            fn: () => false,
            config: { retryCount: 2, retryDelay: 5e3 },
          })
        )
      ),
      get("timer.mock.calls"),
      pluck("arguments[1]"),
      assertEqual([1e3, 2e3, 4e3, 5e3, 5e3])
    )
  );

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

const restoreEmulatorEnv = (previous) =>
  pipe(
    tap(() => {
      delete process.env.AWS_ENDPOINT_URL;
    }),
    () => previous,
    tap.if(Boolean, (value) => {
      process.env.AWS_ENDPOINT_URL = value;
    })
  );

describe("Retry on emulator", () => {
  it("waits for a resource that is ready after 5 seconds, with a small retryCount", (t) =>
    pipe(
      () => process.env.AWS_ENDPOINT_URL,
      (previous) =>
        tryCatch(
          pipe(
            tap(() => {
              process.env.AWS_ENDPOINT_URL = "https://127.0.0.1:9297";
            }),
            () => ({
              seq: [...Array(50).fill({ return: false }), { return: "ready" }],
            }),
            assign({ fn: createMock, timer: () => mockTimer(t) }),
            assign({ config: () => ({ retryCount: 2, retryDelay: 5e3 }) }),
            retryCall,
            assertEqual("ready")
          ),
          reject,
          restoreEmulatorEnv(previous)
        )()
    )());

  it("skips repeatCount and caps retryDelay at 100ms when AWS_ENDPOINT_URL is set", (t) =>
    pipe(
      () => process.env.AWS_ENDPOINT_URL,
      (previous) =>
        tryCatch(
          pipe(
            tap(() => {
              process.env.AWS_ENDPOINT_URL = "https://127.0.0.1:9297";
            }),
            () => ({ seq: [{ return: false }, { return: "ready" }] }),
            assign({ fn: createMock, timer: () => mockTimer(t) }),
            assign({
              config: () => ({
                retryCount: 2,
                retryDelay: 5e3,
                repeatCount: 2,
                repeatDelay: 3e3,
              }),
            }),
            tap(retryCall),
            get("timer.mock.calls"),
            pluck("arguments[1]"),
            assertEqual([100])
          ),
          reject,
          restoreEmulatorEnv(previous)
        )()
    )());
});
