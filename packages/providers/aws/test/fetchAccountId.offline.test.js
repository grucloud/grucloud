import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { describe, it } from "node:test";
import {
  all,
  assign,
  callProp,
  get,
  gte,
  identity,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { fetchAccountId } from "../fetchAccountId.js";

const ANSWER = `<GetCallerIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<GetCallerIdentityResult><Account>123456789012</Account></GetCallerIdentityResult>
</GetCallerIdentityResponse>`;

const DENIED = `<ErrorResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<Error><Code>InvalidClientTokenId</Code><Message>invalid</Message></Error>
</ErrorResponse>`;

const waitForListening = (server) => once(server, "listening");

const toResponse = switchCase(
  get("isDenied"),
  { status: 403, body: DENIED },
  { status: 200, body: ANSWER }
);

const reset = ({ request }) => request.socket.resetAndDestroy();

const answer = ({ state, response }) =>
  pipe(state, toResponse, ({ status, body }) =>
    response.writeHead(status).end(body)
  );

const isDropped = ({ state: { resets, requests } }) => gte(resets, requests)();

// Drops the first connections, then answers
const createSts = (state) =>
  createServer((...[request, response]) =>
    pipe(
      { state, request, response },
      tap(() => {
        state.requests += 1;
      }),
      switchCase(isDropped, reset, answer)
    )
  );

const toConfig = ({ server }) => ({
  region: "us-east-1",
  endpoint: `http://127.0.0.1:${server.address().port}`,
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
});

const createState = (options) => ({ requests: 0, resets: 0, ...options });

const run = pipe(
  createState,
  all({ state: identity, server: createSts }),
  tap(
    pipe(get("server"), callProp("listen", 0, "127.0.0.1"), waitForListening)
  ),
  assign({
    result: tryCatch(
      pipe(toConfig, fetchAccountId({ name: "aws" })),
      get("name")
    ),
  }),
  tap(({ server }) => server.close()),
  all({ result: get("result"), requests: get("state.requests") })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("fetchAccountId", () => {
  // The AWS SDK gives up after 4 requests
  it("tries again when the connections are dropped", () =>
    pipe(
      { resets: 6 },
      run,
      assertEqual({ result: "123456789012", requests: 7 })
    ));

  it("fails at once with invalid credentials", () =>
    pipe(
      { isDenied: true },
      run,
      assertEqual({ result: "InvalidClientTokenId", requests: 1 })
    ));
});
