import assert from "assert";
import { get, gte, identity, isIn, or, pipe } from "riocuru";
import createLogger from "./logger.js";
import { convertError } from "./Common.js";
const logger = createLogger({ prefix: "Retry" });

const sleep = (waitMs) => new Promise((resolve) => setTimeout(resolve, waitMs));

const retryCall = async ({
  name = "",
  fn,
  isExpectedResult = identity,
  isExpectedException = () => false,
  shouldRetryOnException = ({ error, name }) => {
    logger.info(
      `shouldRetryOnException ${name}, error: ${JSON.stringify(
        convertError({ error })
      )}`
    );
    if (error.stack) logger.error(error.stack);
    return !error.stack;
  },
  config: {
    repeatCount = 0,
    repeatDelay = 1e3,
    retryCount = 12 * 10,
    retryDelay = 5e3,
  } = {},
}) => {
  // logger.debug(
  //   `retryCall ${name}, retryCount: ${retryCount}, retryDelay: ${retryDelay}, repeatCount: ${repeatCount}, repeatDelay ${repeatDelay}`
  // );
  // Tries again after retryDelay, remembering the last error.
  const attempt = async ({ index, lastError }) => {
    if (gte(index, retryCount)()) {
      throw (
        lastError ?? {
          code: 503,
          type: "retryCall",
          message: `${name}: not expected result`,
        }
      );
    }
    try {
      const res = await fn();
      if (isExpectedResult(res)) {
        return res;
      }
    } catch (error) {
      if (isExpectedException(error)) {
        return;
      }
      if (!shouldRetryOnException({ error, name })) {
        throw error;
      }
      await sleep(retryDelay);
      return attempt({ index: index + 1, lastError: error });
    }
    await sleep(retryDelay);
    return attempt({ index: index + 1, lastError });
  };
  return attempt({ index: 0, lastError: undefined });
};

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
  isExpectedResult = (result) => {
    assert(result.status, `no status in result`);
    logger.debug(`${name} status: ${result.status}`);
    return [200, 201, 202, 204].includes(result.status);
  },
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
