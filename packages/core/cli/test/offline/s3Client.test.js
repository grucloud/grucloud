import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  callProp,
  eq,
  forEach,
  get,
  last,
  map,
  omit,
  pick,
  pipe,
  pluck,
  size,
  switchCase,
} from "riocuru";
import { putObject, signRequest } from "../../s3Client.js";

const KEYS = { S3_AWSAccessKeyId: "s3", S3_AWSSecretKey: "secret" };
const ROLE = { AWS_CONTAINER_CREDENTIALS_RELATIVE_URI: "/v2/credentials/1" };
const PROJECT_KEYS = {
  AWS_ACCESS_KEY_ID: "project",
  AWS_SECRET_ACCESS_KEY: "secret",
};
const REGION = { S3_AWS_REGION: "eu-west-2" };

const isRoleRequest = callProp("startsWith", "http://169.254.170.2/");

const readRole = () =>
  Response.json({ AccessKeyId: "role", SecretAccessKey: "s", Token: "token" });

const toAnswer = switchCase(
  eq("cut"),
  () => Promise.reject(new TypeError("fetch failed")),
  eq(200),
  () => new Response(""),
  (status) => new Response("<Code>Reason</Code>", { status })
);

// Answers like ECS and S3. The answers are the statuses of the uploads, in order.
const createServer = ({ t, answers = [200] }) =>
  t.mock.fn(
    switchCase(
      isRoleRequest,
      readRole,
      pipe(() => answers.shift(), toAnswer)
    )
  );

const requestsOf = pipe(
  get("mock.calls"),
  map(({ arguments: [url, { method, headers, body }] }) => ({
    url,
    method,
    body,
    ...pipe(
      headers,
      Object.fromEntries,
      pick(["authorization", "content-type", "x-amz-security-token"])
    ),
  }))
);

const FILE = {
  bucket: "bucket",
  key: "a/b.json",
  body: Buffer.from("{}"),
  contentType: "application/json",
  env: { ...REGION, ...KEYS },
  retryDelay: 1,
};

// Uploads a file, and gives the requests received by the server.
const upload = ({ t, answers, ...file }) =>
  pipe({ t, answers }, createServer, (fetch) =>
    pipe({ ...FILE, ...file, fetch }, putObject, () => requestsOf(fetch))
  );

const equalTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const matches = (regex) => (text) => assert.match(text, regex);

// The example "PUT Object" of the documentation of AWS
const AWS_EXAMPLE = {
  method: "PUT",
  url: "https://examplebucket.s3.amazonaws.com/test%24file.text",
  headers: {
    date: "Fri, 24 May 2013 00:00:00 GMT",
    "x-amz-storage-class": "REDUCED_REDUNDANCY",
  },
  body: "Welcome to Amazon S3.",
  date: new Date("2013-05-24T00:00:00Z"),
  region: "us-east-1",
  credentials: {
    accessKeyId: "AKIAIOSFODNN7EXAMPLE",
    secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
  },
};

describe("signRequest", () => {
  it("the example of AWS", () =>
    pipe(
      AWS_EXAMPLE,
      signRequest,
      get("authorization"),
      equalTo(
        "AWS4-HMAC-SHA256 Credential=AKIAIOSFODNN7EXAMPLE/20130524/us-east-1/s3/aws4_request,SignedHeaders=date;host;x-amz-content-sha256;x-amz-date;x-amz-storage-class,Signature=98ad721746da40c64f1a55b78f14c238d841ea1380cd77a1b5971af0ece108bd"
      )
    ));
});

const uses = (accessKeyId) =>
  pipe(
    last,
    get("authorization"),
    matches(new RegExp(`Credential=${accessKeyId}/\\d+/eu-west-2/s3/`))
  );

describe("putObject, the credentials", () => {
  pipe(
    [
      ["the keys of S3 come first", { ...KEYS, ...ROLE }, "s3"],
      [
        "the role of the container, before the keys of the project",
        { ...ROLE, ...PROJECT_KEYS },
        "role",
      ],
      ["the usual keys", PROJECT_KEYS, "project"],
    ],
    forEach(([name, env, accessKeyId]) =>
      it(name, (t) =>
        pipe({ t, env: { ...REGION, ...env } }, upload, uses(accessKeyId))
      )
    )
  );

  it("the role of the container has a token", (t) =>
    pipe(
      { t, env: { ...REGION, ...ROLE } },
      upload,
      pluck("x-amz-security-token"),
      equalTo([undefined, "token"])
    ));

  it("none", (t) =>
    assert.rejects(
      () => upload({ t, env: REGION }),
      /no AWS credentials to upload to S3/
    ));
});

describe("putObject, the request", () => {
  it("sends the file", (t) =>
    pipe(
      { t },
      upload,
      map(omit(["authorization"])),
      equalTo([
        {
          url: "https://bucket.s3.eu-west-2.amazonaws.com/a/b.json",
          method: "PUT",
          body: Buffer.from("{}"),
          "content-type": "application/json",
        },
      ])
    ));

  pipe(
    [
      [
        "a bucket with a dot",
        { bucket: "a.b", key: "c" },
        "https://s3.eu-west-2.amazonaws.com/a.b/c",
      ],
      [
        "a key with other characters",
        { key: "a b/é+(1)&'~.txt" },
        "https://bucket.s3.eu-west-2.amazonaws.com/a%20b/%C3%A9%2B%281%29%26%27~.txt",
      ],
      [
        "the usual region",
        { env: { AWS_REGION: "us-east-1", ...KEYS } },
        "https://bucket.s3.us-east-1.amazonaws.com/a/b.json",
      ],
    ],
    forEach(([name, file, url]) =>
      it(name, (t) =>
        pipe({ t, ...file }, upload, pluck("url"), equalTo([url]))
      )
    )
  );

  it("needs a region", (t) =>
    assert.throws(() => upload({ t, env: KEYS }), /S3_AWS_REGION/));
});

describe("putObject, the errors", () => {
  it("tries again when the server fails", (t) =>
    pipe({ t, answers: ["cut", 503, 200] }, upload, size, equalTo(3)));

  it("gives up after 3 times", (t) =>
    assert.rejects(
      () => upload({ t, answers: [500, 500, 503, 200] }),
      /status code 503/
    ));

  it("does not try again when S3 refuses, and tells why", (t) =>
    assert.rejects(
      () => upload({ t, answers: [403, 200] }),
      /status code 403 <Code>Reason<\/Code>/
    ));
});
