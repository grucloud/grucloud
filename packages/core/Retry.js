import assert from "assert";
import {
  and,
  get,
  identity,
  isIn,
  lt,
  not,
  or,
  pipe,
  switchCase,
  tap,
  tryCatch,
  lte,
} from "riocuru";
import createLogger from "./logger.js";
import { convertError } from "./Common.js";
const logger = createLogger({ prefix: "Retry" });

const sleep = (waitMs) => new Promise((resolve) => setTimeout(resolve, waitMs));

// Doubles after each retry, up to retryDelayMax
const delayOf =
  ({ retryDelay, retryDelayMax }) =>
  (index) =>
    Math.min(retryDelay * 2 ** index, retryDelayMax);

// Tries again after retryDelay, remembering the last error.
const attempt =
  (params) =>
  ({ index, lastError, repeats = 0 }) =>
    pipe(
      () => index,
      switchCase(
        lte(params.retryCount),
        () =>
          Promise.reject(
            lastError ?? {
              name: "RetryTimeout",
              code: 503,
              type: "retryCall",
              message: `${params.name}: not expected result`,
            }
          ),
        pipe(
          tryCatch(
            pipe(
              () => params.fn(),
              switchCase(
                params.isExpectedResult,
                (value) => ({ done: true, value }),
                () => ({ done: false, lastError })
              )
            ),
            (error) =>
              pipe(
                error,
                switchCase(
                  params.isExpectedException,
                  () => ({ done: true, value: undefined }),
                  pipe(
                    () => ({ error, name: params.name }),
                    params.shouldRetryOnException
                  ),
                  () => ({ done: false, lastError: error }),
                  () => Promise.reject(error)
                )
              )
          ),
          switchCase(
            // Only consecutive successes count. A retry starts over at zero.
            and(get("done"), lt(repeats, params.repeatCount)),
            pipe(
              () => params.repeatDelay,
              sleep,
              () => ({ index, repeats: repeats + 1 }),
              attempt(params)
            ),
            get("done"),
            get("value"),
            ({ lastError: nextError }) =>
              pipe(
                () => index,
                delayOf(params),
                sleep,
                () => ({ index: index + 1, lastError: nextError }),
                attempt(params)
              )()
          )
        )
      )
    )();

const retryCall = ({
  name = "",
  fn,
  isExpectedResult = identity,
  isExpectedException = () => false,
  shouldRetryOnException = pipe(
    tap(({ error, name }) => {
      logger.info(
        `shouldRetryOnException ${name}, error: ${JSON.stringify(
          convertError({ error })
        )}`
      );
    }),
    tap.if(get("error.stack"), ({ error }) => {
      logger.error(error.stack);
    }),
    not(get("error.stack"))
  ),
  config: {
    repeatCount = 0,
    repeatDelay = 1e3,
    retryCount = 12 * 10,
    retryDelay = 5e3,
    // By default, the delay is always the same
    retryDelayMax = retryDelay,
  } = {},
}) =>
  pipe(
    Promise.resolve({ index: 0, lastError: undefined }),
    attempt({
      name,
      fn,
      isExpectedResult,
      isExpectedException,
      shouldRetryOnException,
      repeatCount,
      repeatDelay,
      retryCount,
      retryDelay,
      retryDelayMax,
    })
  );

const shouldRetryOnExceptionDefault = pipe(
  get("error.code"),
  isIn([
    "ECONNABORTED",
    "ECONNRESET",
    "ENOTFOUND",
    "ENETDOWN",
    "EHOSTUNREACH",
    "ERR_BAD_RESPONSE", //"maxContentLength size of -1 exceeded "
    "ERR_SOCKET_CONNECTION_TIMEOUT",
  ])
);

export const retryCallOnError = ({
  name,
  fn,
  config,
  isExpectedException = () => false,
  shouldRetryOnException = () => false,
  isExpectedResult = pipe(
    tap((result) => {
      assert(result.status, `no status in result`);
      logger.debug(`${name} status: ${result.status}`);
    }),
    get("status"),
    isIn([200, 201, 202, 204])
  ),
}) =>
  retryCall({
    name,
    fn,
    shouldRetryOnException: or(
      shouldRetryOnException,
      shouldRetryOnExceptionDefault
    ),
    isExpectedResult,
    isExpectedException,
    config,
  });

export { retryCall };
