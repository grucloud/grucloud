import { assign, pipe } from "riocuru";
import { createHttpClient } from "@grucloud/http-client";
import createLogger from "./logger.js";
import { retryCallOnError } from "./Retry.js";

const logger = createLogger({ prefix: "HttpClient" });

const retry = pipe(
  assign({ config: () => ({ retryDelay: 10e3 }) }),
  retryCallOnError
);

// The http client, with the logger and the retries of core
const HttpClient = (options) => createHttpClient({ logger, retry, ...options });

export const httpRequest = (options) => HttpClient().request(options);

export default HttpClient;
