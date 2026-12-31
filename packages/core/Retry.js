import assert from "assert";
import {
  and,
  assign,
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

// Often, the resource is ready much sooner than retryDelay
const FIRST_DELAY = 1e3;
const EMULATOR_DELAY = 100;
// 10 seconds: the emulator takes 3 seconds to create an AppSync schema
const EMULATOR_RETRY_COUNT = 100;

const isEmulator = () => process.env.AWS_ENDPOINT_URL;

const firstDelay = switchCase(isEmulator, EMULATOR_DELAY, FIRST_DELAY);

// 1 second, then twice as long after each retry, up to retryDelay
const delayOf =
  ({ retryDelay }) =>
  (index) =>
    Math.min(firstDelay() * 2 ** index, retryDelay);

// The number of delays shorter than retryDelay. They come on top of retryCount,
// for a resource to have as much time to be ready as with retryDelay only.
const countShortDelays = (retryDelay) =>
  Math.max(0, Math.ceil(Math.log2(retryDelay / firstDelay())));

const forEmulator = switchCase(
  isEmulator,
  assign({
    repeatCount: 0,
    retryDelay: ({ retryDelay }) => Math.min(retryDelay, EMULATOR_DELAY),
    // The delays are shorter: keep enough of them for a slow resource
    retryCount: ({ retryCount }) => Math.max(retryCount, EMULATOR_RETRY_COUNT),
  }),
  identity
);

const toAttemptConfig = pipe(
  forEmulator,
  assign({
    retryCount: ({ retryCount, retryDelay }) =>
      retryCount + countShortDelays(retryDelay),
  })
);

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
  } = {},
}) =>
  pipe(
    {
      name,
      fn,
      isExpectedResult,
      isExpectedException,
      shouldRetryOnException,
      repeatCount,
      repeatDelay,
      retryCount,
      retryDelay,
    },
    toAttemptConfig,
    (params) =>
      pipe(Promise.resolve({ index: 0, lastError: undefined }), attempt(params))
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

export const retryCallOnError = (options) =>
  pipe(
    options,
    assign({
      isExpectedException: () => options.isExpectedException ?? (() => false),
      shouldRetryOnException: () =>
        or(
          options.shouldRetryOnException ?? (() => false),
          shouldRetryOnExceptionDefault
        ),
      isExpectedResult: () =>
        options.isExpectedResult ??
        pipe(
          tap((result) => {
            assert(result.status, `no status in result`);
            logger.debug(`${options.name} status: ${result.status}`);
          }),
          get("status"),
          isIn([200, 201, 202, 204])
        ),
    }),
    retryCall
  );

export { retryCall };
