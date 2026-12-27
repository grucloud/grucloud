import {
  assign,
  eq,
  get,
  isIn,
  or,
  pipe,
  reject,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { fromNodeProviderChain } from "@grucloud/credential-providers";
import { retryCall } from "@grucloud/core/Retry.js";

// The errors that the AWS SDK tries again, in addition to the ones of createClientProxy
const isTemporary = or(
  pipe(get("$metadata.httpStatusCode"), isIn([500, 502, 503, 504])),
  pipe(
    get("name"),
    isIn([
      "IDPCommunicationError",
      "RequestTimeout",
      "SlowDown",
      "Throttling",
      "TimeoutError",
    ])
  ),
  eq(get("code"), "ECONNRESET")
);

const RETRY = { retryCount: 3, retryDelay: 200 };

// fetch hides the reason of a network error in its cause.
const networkErrors = {
  UND_ERR_CONNECT_TIMEOUT: { name: "TimeoutError" },
  UND_ERR_SOCKET: { code: "ECONNRESET" },
};

const toNetworkError = ({ message, cause }) =>
  Object.assign(new Error(`${message}: ${cause.message}`, { cause }), {
    code: cause.code,
    ...networkErrors[cause.code],
  });

const explainError = pipe(when(get("cause.code"), toNetworkError), reject);

// Without credentials in the config: the variables, the profile, the role of the container…
export const withCredentials = unless(
  get("credentials"),
  assign({ credentials: () => fromNodeProviderChain() })
);

// client: one of aws-client. 3 tries, as with the AWS SDK
export const callAwsClient =
  ({ name, client, action }) =>
  (input) =>
    retryCall({
      name: `${name}.${action}`,
      fn: tryCatch(() => client(action, input), explainError),
      isExpectedResult: () => true,
      shouldRetryOnException: pipe(get("error"), isTemporary),
      config: RETRY,
    });
