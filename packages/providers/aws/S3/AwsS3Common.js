import {
  assign,
  eq,
  get,
  isIn,
  map,
  or,
  pipe,
  reject,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { fromNodeProviderChain } from "@grucloud/credential-providers";
import { operations, s3, s3Presigner } from "@grucloud/aws-client-s3";
import { retryCall } from "@grucloud/core/Retry.js";
import { createClientProxy, createEndpointOption } from "../AwsCommon.js";

// The errors that the AWS SDK tries again, in addition to the ones of createClientProxy
const isTemporary = or(
  pipe(get("$metadata.httpStatusCode"), isIn([500, 502, 503, 504])),
  pipe(get("name"), isIn(["RequestTimeout", "SlowDown", "TimeoutError"])),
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
const withCredentials = unless(
  get("credentials"),
  assign({ credentials: () => fromNodeProviderChain() })
);

const toMethodName = (action) => action[0].toLowerCase() + action.slice(1);

// "GetBucketAcl" => ["getBucketAcl", (input) => output]
const toMethod = (client) => (action) => [
  toMethodName(action),
  (input) =>
    retryCall({
      name: `S3.${action}`,
      fn: tryCatch(() => client(action, input), explainError),
      isExpectedResult: () => true,
      shouldRetryOnException: pipe(get("error"), isTemporary),
      config: RETRY,
    }),
];

const createClient = pipe(
  withCredentials,
  s3,
  (client) => pipe(operations, map(toMethod(client))),
  Object.fromEntries
);

export const createS3 = () =>
  createClientProxy({ name: "S3", create: createClient });

// config => ({ Bucket, Key }) => a URL to download the object, for 15 minutes
export const createSignObjectUrl = (config) => (input) =>
  pipe(createEndpointOption(config), withCredentials, s3Presigner, (presign) =>
    presign("GetObject", input)
  )();
