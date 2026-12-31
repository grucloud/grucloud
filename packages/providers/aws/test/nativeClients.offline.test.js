import { CreateSecret } from "@grucloud/aws-client-secrets-manager";
import assert from "node:assert/strict";
import { it } from "node:test";
import { callProp, pipe, tap } from "riocuru";
import { createEndpoint } from "../AwsCommon.js";
import { findClientPackage } from "../ownClients.js";
import { createAwsFetch } from "../requestHandler.js";

const config = {
  region: "eu-west-2",
  credentials: { accessKeyId: "test", secretAccessKey: "test" },
};
const secrets = pipe(
  config,
  createEndpoint({
    packageName: "secrets-manager",
    entryPoint: "SecretsManager",
    regionForce: "us-east-1",
  })
);
const reply = (statusCode = 200) => ({
  response: { statusCode, body: "{}", headers: {} },
});

const connect = pipe(
  config,
  createEndpoint({
    packageName: "missing-service",
    entryPoint: "Missing",
  })
);
it(
  "loads native roots and defers SDK fallback until connection",
  tap(() => {
    assert.equal(
      findClientPackage("secrets-manager"),
      "@grucloud/aws-client-secrets-manager"
    );
    assert.equal(
      findClientPackage("missing-service"),
      "@aws-sdk/client-missing-service"
    );

    assert.throws(() => connect(), { code: "MODULE_NOT_FOUND" });
  })
);

const abortSignal = new AbortController().signal;
it(
  "dispatches a signed native operation and forwards request options",
  pipe(
    () => ({
      requestHandler: {
        handle: pipe(
          (...[request, options]) => ({ request, options }),
          tap(({ request, options }) => {
            assert.match(
              request.headers.authorization,
              /us-east-1\/secretsmanager/
            );
            assert.equal(
              request.headers["x-amz-target"],
              "secretsmanager.ListSecrets"
            );
            assert.equal(options.abortSignal, abortSignal);
            assert.equal(options.requestTimeout, 123);
          }),
          () => reply()
        ),
      },
    }),
    secrets,
    tap((client) => assert.equal(client.then, undefined)),
    callProp("listSecrets", {}, { abortSignal, requestTimeout: 123 }),
    (result) => assert.deepEqual(result, {})
  )
);

const input = Object.freeze({ Name: "test" });
const explicit = { Name: "test", ClientRequestToken: "explicit" };
it(
  "generates one token per call, reuses it on retry and preserves explicit tokens",
  { skip: !CreateSecret.token },
  pipe(
    tap((context) => {
      context.mock.method(globalThis, "setTimeout", queueMicrotask);
    }),
    () => ({ tokens: [], statuses: [503, 200, 200, 200] }),
    ({ tokens, statuses }) =>
      pipe(
        () => ({
          requestHandler: {
            handle: pipe(
              tap(({ body }) => {
                tokens.push(JSON.parse(body).ClientRequestToken);
              }),
              () => statuses.shift(),
              reply
            ),
          },
        }),
        secrets,
        tap(callProp("createSecret", input)),
        tap(callProp("createSecret", input)),
        tap(callProp("createSecret", explicit)),
        () => {
          assert.match(tokens[0], /^[a-f0-9-]{36}$/);
          assert.equal(tokens[0], tokens[1]);
          assert.notEqual(tokens[0], tokens[2]);
          assert.equal(tokens[3], "explicit");
        }
      )()
  )
);

it(
  "preserves repeated query keys and drains empty HTTP responses",
  pipe(
    (context) => context.mock.fn(),
    (resume) =>
      pipe(
        () => ({
          handle: pipe(
            tap((request) => {
              assert.deepEqual(request.query, { key: ["a b", "c"], flag: "" });
            }),
            () => ({
              response: { statusCode: 204, headers: {}, body: { resume } },
            })
          ),
        }),
        createAwsFetch,
        (fetch) =>
          fetch(new URL("https://example.com/path?key=a%20b&key=c&flag"), {
            method: "DELETE",
          }),
        (response) => {
          assert.equal(response.body, null);
          assert.equal(resume.mock.callCount(), 1);
        }
      )()
  )
);
