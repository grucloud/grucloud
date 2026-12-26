import { NodeHttpHandler } from "@aws-sdk/node-http-handler";
import { eq, first, get, pipe, tap, tryCatch, when } from "riocuru";
import Logger from "@grucloud/core/logger.js";

const logger = Logger({ prefix: "AwsRequest" });

// To open a connection, not to get the response: some operations are slow.
// Without it, an address which does not answer blocks gc for minutes.
const CONNECTION_TIMEOUT = 30e3;

const logTimeout = ({ hostname }) =>
  when(
    eq(get("name"), "TimeoutError"),
    tap(({ message }) => {
      logger.info(`no connection to ${hostname}: ${message}`);
    })
  );

// The AWS SDK tries again after a TimeoutError, then retryCall does.
// options: the ones of NodeHttpHandler
export const createRequestHandler = (options) =>
  pipe(
    { connectionTimeout: CONNECTION_TIMEOUT, ...options },
    (options) => new NodeHttpHandler(options),
    (handler) => ({
      metadata: handler.metadata,
      destroy: () => handler.destroy(),
      handle: (...args) =>
        tryCatch(
          () => handler.handle(...args),
          pipe(logTimeout(first(args)), (error) => Promise.reject(error))
        )(),
    })
  );
