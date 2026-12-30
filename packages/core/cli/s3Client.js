import assert from "node:assert";
import { all, assign, get, lte, pipe, tryCatch, join } from "riocuru";
import { retryCall } from "../Retry.js";
import { findAwsCredentials } from "./awsCredentials.js";

// Uploads files to S3.

const UPLOAD_TIMEOUT = 5 * 60e3;

// No answer, or an error of the server
const isTemporaryError = pipe(
  get("error.$metadata.httpStatusCode", 500),
  lte(500)
);

const regionOf = ({ S3_AWS_REGION, AWS_REGION }) =>
  S3_AWS_REGION ?? AWS_REGION ?? assert.fail("missing S3_AWS_REGION");

// The code and the message of S3: AccessDenied Access Denied
const explainError = (error) =>
  pipe(
    error,
    all([get("name"), get("message")]),
    join(" "),
    (message) => Promise.reject(new Error(message, { cause: error }))
  );

// Loaded on demand: most of the commands do not upload anything.
const loadS3 = ({ region, credentials, fetch }) =>
  pipe(
    () => import("@grucloud/aws-client-s3"),
    ({ s3, PutObject }) => ({
      client: s3({ region, credentials, fetch }),
      PutObject,
    })
  )();

const send = ({ s3: { client, PutObject }, bucket, key, body, contentType }) =>
  client(
    PutObject,
    { Bucket: bucket, Key: key, Body: body, ContentType: contentType },
    { abortSignal: AbortSignal.timeout(UPLOAD_TIMEOUT) }
  );

const sendWithRetries = (request) =>
  retryCall({
    name: `putObject ${request.bucket} ${request.key}`,
    fn: () => send(request),
    shouldRetryOnException: isTemporaryError,
    config: { retryCount: 3, retryDelay: request.retryDelay },
  });

// Stores body at the key of the bucket: { bucket, key, body, contentType, env, fetch, retryDelay }
// The region and the credentials come from env.
export const putObject = pipe(
  assign({
    env: get("env", () => process.env),
    retryDelay: get("retryDelay", 1e3),
  }),
  assign({
    region: pipe(get("env"), regionOf),
    credentials: findAwsCredentials,
  }),
  assign({ s3: loadS3 }),
  tryCatch(sendWithRetries, explainError)
);
