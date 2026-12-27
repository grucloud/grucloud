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
import { putObject } from "../../s3Client.js";

const KEYS = { S3_AWSAccessKeyId: "s3", S3_AWSSecretKey: "secret" };
const ROLE = { AWS_CONTAINER_CREDENTIALS_RELATIVE_URI: "/v2/credentials/1" };
const PROJECT_KEYS = {
  AWS_ACCESS_KEY_ID: "project",
  AWS_SECRET_ACCESS_KEY: "secret",
};
const REGION = { S3_AWS_REGION: "eu-west-2" };

const isRoleRequest = pipe(
  String,
  callProp("startsWith", "http://169.254.170.2/")
);

const readRole = () =>
  Response.json({ AccessKeyId: "role", SecretAccessKey: "s", Token: "token" });

const toAnswer = switchCase(
  eq("cut"),
  () => Promise.reject(new TypeError("fetch failed")),
  eq(200),
  () => new Response(""),
  (status) =>
    new Response(
      "<Error><Code>AccessDenied</Code><Message>Access Denied</Message></Error>",
      { status }
    )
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
    url: String(url),
    method,
    body,
    ...pipe(
      headers,
      (headers) => new Headers(headers),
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
          url: "https://bucket.s3.eu-west-2.amazonaws.com/a/b.json?x-id=PutObject",
          method: "PUT",
          body: new TextEncoder().encode("{}"),
          "content-type": "application/json",
        },
      ])
    ));

  pipe(
    [
      [
        "a bucket with a dot",
        { bucket: "a.b", key: "c" },
        "https://s3.eu-west-2.amazonaws.com/a.b/c?x-id=PutObject",
      ],
      [
        "a key with other characters",
        { key: "a b/é+(1)&'~.txt" },
        "https://bucket.s3.eu-west-2.amazonaws.com/a%20b/%C3%A9%2B%281%29%26%27~.txt?x-id=PutObject",
      ],
      [
        "the usual region",
        { env: { AWS_REGION: "us-east-1", ...KEYS } },
        "https://bucket.s3.us-east-1.amazonaws.com/a/b.json?x-id=PutObject",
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
      /AccessDenied/
    ));

  it("does not try again when S3 refuses, and tells why", (t) =>
    assert.rejects(
      () => upload({ t, answers: [403, 200] }),
      /AccessDenied Access Denied/
    ));
});
