import assert from "assert";
import { eq, get, identity, pipe, switchCase, tap, tryCatch } from "riocuru";
import { retryCall } from "../Retry.js";
const retryDelay = 50;

const createMock = ({ seq }) => {
  const steps = [...seq];
  return () =>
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
    )();
};

describe("Retry", function () {
  it("retryCall expect true success", () => {
    const seq = [
      { return: true },
      { return: false },
      { return: true },
      { return: true },
    ];

    const fn = createMock({ seq });
    return pipe(
      {
        name: "retryCall expect true success",
        fn,
        config: { retryCount: 2, retryDelay },
      },
      retryCall,
      tap((result) => {
        assert(result);
      })
    );
  });
  it("retryCall expect true fails", () => {
    const seq = [{ return: false }, { return: false }];
    const fn = createMock({ seq });

    return pipe(
      {
        name: "retryCall expect true fails",
        fn,
        config: { retryCount: 1, retryDelay },
      },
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
    );
  });
  it("retryCall expect 42 success", () => {
    const seq = [{ return: 42 }, { return: 1 }, { return: 42 }, { return: 42 }];

    const fn = createMock({ seq });
    return pipe(
      {
        name: "retryCall expect 42 success",
        fn,
        isExpectedResult: eq(identity, 42),
        config: { retryCount: 2, retryDelay },
      },
      retryCall,
      tap((result) => {
        assert.equal(result, 42);
      })
    );
  });

  it("retryCall throw error", () => {
    const seq = [{ throwError: { code: 1 } }];
    const fn = createMock({ seq });

    return pipe(
      {
        name: "retryCall expect 42 success",
        fn,
        shouldRetryOnException: () => false,
        isExpectedResult: eq(identity, 42),
        config: { retryCount: 1, retryDelay },
      },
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
    );
  });
  it("retryCall timeout", () => {
    const seq = [{ return: 1 }, { return: 1 }, { return: 1 }];

    const fn = createMock({ seq });

    return pipe(
      {
        name: "retryCall timeout",
        fn,
        shouldRetryOnException: () => false,
        isExpectedResult: eq(identity, 42),
        config: { retryCount: 1, retryDelay },
      },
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
    );
  });
});
