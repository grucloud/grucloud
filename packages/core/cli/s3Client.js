import assert from "node:assert";
import { createHash, createHmac } from "node:crypto";
import {
  all,
  assign,
  callProp,
  get,
  includes,
  lte,
  map,
  pipe,
  prepend,
  reduce,
  switchCase,
  tryCatch,
} from "riocuru";
import { createHttpClient } from "@grucloud/http-client";
import { retryCall } from "../Retry.js";
import { findAwsCredentials } from "./awsCredentials.js";

// Uploads files to S3, without the AWS SDK.
// https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-header-based-auth.html

const ALGORITHM = "AWS4-HMAC-SHA256";
const UPLOAD_TIMEOUT = 5 * 60e3;

const sha256 = (data) => createHash("sha256").update(data).digest("hex");

const hmac = ({ key, text }) => createHmac("sha256", key).update(text).digest();

// 20130524T000000Z
const toAmzDate = pipe(
  callProp("toISOString"),
  callProp("replace", /[-:]|\.\d+/g, "")
);

const percentEncode = pipe(
  Buffer.from,
  callProp("toString", "hex"),
  callProp("toUpperCase"),
  prepend("%")
);

// Everything is encoded but the slashes, the letters, the digits and -._~
const encodeKey = pipe(
  encodeURIComponent,
  callProp("replaceAll", "%2F", "/"),
  callProp("replace", /[!'()*]/g, (character) => percentEncode(character))
);

const joinLines = callProp("join", "\n");

const sortHeaders = pipe(
  Object.entries,
  map(([name, value]) => [name.toLowerCase(), value]),
  callProp("sort")
);

const signedNames = pipe(
  map(([name]) => name),
  callProp("join", ";")
);

const canonicalRequest = ({ method, url, signed, payloadHash }) =>
  joinLines([
    method,
    url.pathname,
    "",
    ...signed.map(([name, value]) => `${name}:${value}`),
    "",
    signedNames(signed),
    payloadHash,
  ]);

const textToSign = (request) =>
  joinLines([
    ALGORITHM,
    request.date,
    request.scope,
    pipe(request, canonicalRequest, sha256),
  ]);

const signingKey = ({ scope, credentials: { secretAccessKey } }) =>
  pipe(
    scope,
    callProp("split", "/"),
    reduce((key, text) => hmac({ key, text }), `AWS4${secretAccessKey}`)
  );

const headersToSend = ({
  headers,
  payloadHash,
  date,
  credentials: { sessionToken },
}) => ({
  ...headers,
  "x-amz-content-sha256": payloadHash,
  "x-amz-date": date,
  ...(sessionToken && { "x-amz-security-token": sessionToken }),
});

const authorization = ({ credentials, scope, signed, signature }) =>
  `${ALGORITHM} ${[
    `Credential=${credentials.accessKeyId}/${scope}`,
    `SignedHeaders=${signedNames(signed)}`,
    `Signature=${signature}`,
  ]}`;

// The headers of a request with its signature: { method, url, headers, body, date, region, credentials } => headers
// The credentials are { accessKeyId, secretAccessKey, sessionToken }.
export const signRequest = pipe(
  assign({
    url: ({ url }) => new URL(url),
    date: ({ date = new Date() }) => toAmzDate(date),
    payloadHash: pipe(get("body"), sha256),
  }),
  assign({
    headers: headersToSend,
    scope: ({ date, region }) =>
      `${date.slice(0, 8)}/${region}/s3/aws4_request`,
  }),
  assign({
    signed: ({ headers, url: { host } }) =>
      pipe({ ...headers, host }, sortHeaders),
  }),
  assign({
    signature: pipe(
      all({ key: signingKey, text: textToSign }),
      hmac,
      callProp("toString", "hex")
    ),
  }),
  (request) => ({
    ...request.headers,
    authorization: authorization(request),
  })
);

// The certificate of S3 does not cover the buckets with a dot in their name.
const urlOf = ({ bucket, key, region }) =>
  pipe(
    bucket,
    switchCase(
      includes("."),
      `https://s3.${region}.amazonaws.com/${bucket}`,
      `https://${bucket}.s3.${region}.amazonaws.com`
    ),
    (base) => `${base}/${encodeKey(key)}`
  );

// No answer, or an error of the server
const isTemporaryError = pipe(get("error.response.status", 500), lte(500));

const regionOf = ({ S3_AWS_REGION, AWS_REGION }) =>
  S3_AWS_REGION ?? AWS_REGION ?? assert.fail("missing S3_AWS_REGION");

// S3 tells why in XML: <Error><Code>AccessDenied</Code><Message>...
const explainError = (error) =>
  pipe(
    error,
    all([get("message"), get("response.data", "")]),
    callProp("join", " "),
    (message) => Promise.reject(new Error(message, { cause: error }))
  );

const send = ({ url, body, contentType, fetch, ...target }) =>
  pipe({ method: "PUT", url, body, ...target }, signRequest, (headers) =>
    createHttpClient({ fetch, contentType, timeout: UPLOAD_TIMEOUT }).put(
      url,
      body,
      { headers }
    )
  );

const sendWithRetries = (request) =>
  retryCall({
    name: `putObject ${request.url}`,
    fn: () => send(request),
    shouldRetryOnException: isTemporaryError,
    config: { retryCount: 3, retryDelay: request.retryDelay },
  });

// Stores body at the key of the bucket: { bucket, key, body, contentType, env, fetch, retryDelay }
// The region and the credentials come from env.
export const putObject = pipe(
  assign({
    env: ({ env }) => env ?? process.env,
    retryDelay: ({ retryDelay }) => retryDelay ?? 1e3,
  }),
  assign({
    region: pipe(get("env"), regionOf),
    credentials: findAwsCredentials,
  }),
  assign({ url: urlOf }),
  tryCatch(sendWithRetries, explainError)
);
