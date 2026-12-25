import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { text } from "node:stream/consumers";
import { describe, it } from "node:test";
import {
  assign,
  callProp,
  eq,
  find,
  get,
  objOf,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import KmsSpec from "../KmsSpec.js";

const XRAY = "alias/aws/xray";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// Only knows the alias of X-Ray
const toResponse = switchCase(
  eq(get("KeyId"), XRAY),
  { status: 200, body: { KeyMetadata: { KeyId: "key-1" } } },
  { status: 400, body: { __type: "NotFoundException", message: "not found" } }
);

const send =
  (response) =>
  ({ status, body }) =>
    response.writeHead(status).end(JSON.stringify(body));

const waitForListening = (server) => once(server, "listening");

// Pushes the operation and the parameters of each request into calls
const startServer = (calls) =>
  pipe(
    () =>
      createServer((request, response) =>
        pipe(
          request,
          text,
          JSON.parse,
          tap((params) => {
            calls.push([request.headers["x-amz-target"], params]);
          }),
          toResponse,
          send(response)
        )
      ),
    callProp("listen", 0, "127.0.0.1"),
    // The test ends when it fails too
    callProp("unref"),
    tap(waitForListening)
  )();

const toConfig = ({ server }) => ({
  region: "us-east-1",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
  endpoint: `http://127.0.0.1:${server.address().port}`,
});

// The client of the keys, as gc creates it
const createClient = ({ config }) =>
  pipe(KmsSpec, find(eq(get("type"), "Key")), (spec) =>
    spec.Client({
      spec: { ...spec, groupType: "KMS::Key" },
      config,
      getContext: () => ({}),
    })
  )();

// Resolves to the calls to AWS
const createReadOnly = (name) =>
  pipe(
    { calls: [] },
    assign({ server: pipe(get("calls"), startServer) }),
    assign({ config: toConfig }),
    assign({ client: createClient }),
    tap(({ client }) => pipe(name, objOf("name"), client.createReadOnly)),
    tap(({ server }) => server.close()),
    get("calls")
  );

const DESCRIBE_KEY = "TrentService.DescribeKey";

describe("KMS::Key readOnly", () => {
  // gencode writes readOnly for the key of a service: alias/aws/xray
  it("creates the missing key of an AWS service", () =>
    pipe(XRAY, createReadOnly, assertEqual([[DESCRIBE_KEY, { KeyId: XRAY }]])));

  it("goes on waiting when AWS does not know the alias", () =>
    pipe(
      "alias/aws/other",
      createReadOnly,
      assertEqual([[DESCRIBE_KEY, { KeyId: "alias/aws/other" }]])
    ));

  it("does not create the missing key of a user", () =>
    pipe("my-key", createReadOnly, assertEqual([])));
});
