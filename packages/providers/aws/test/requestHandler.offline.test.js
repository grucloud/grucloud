import assert from "node:assert/strict";
import { once } from "node:events";
import { Agent, createServer } from "node:http";
import { connect, Socket } from "node:net";
import { describe, it, mock } from "node:test";
import { setImmediate, setTimeout } from "node:timers/promises";
import { NodeHttpHandler } from "@aws-sdk/node-http-handler";
import { applyTo, assign, callProp, get, pipe, tap, tryCatch } from "riocuru";
import { createEndpoint } from "../AwsCommon.js";
import { createRequestHandler } from "../requestHandler.js";

const config = {
  region: "us-east-1",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const REQUEST = {
  protocol: "http:",
  hostname: "iam.amazonaws.com",
  method: "GET",
  path: "/",
  headers: {},
};

const define = (name, value) => (object) =>
  Object.defineProperty(object, name, { value, writable: true });

// An address which does not answer: the socket never connects
const createDeadSocket = () => define("connecting", true)(new Socket());

// Only the first connection may be dead
const createAgent = ({ firstConnection }) =>
  define(
    "createConnection",
    mock.fn(connect, firstConnection, { times: 1 })
  )(new Agent());

const respondAfter =
  (delay) =>
  (...[, response]) =>
    pipe(
      response,
      tap(() => setTimeout(delay)),
      callProp("setHeader", "content-type", "application/x-amz-json-1.0"),
      callProp("end", '{"status":"SUCCEEDED"}')
    );

const waitForEvents = () => setImmediate();

const waitForListening = (server) => once(server, "listening");

const startServer = pipe(
  get("delay", 0),
  respondAfter,
  createServer,
  callProp("listen", 0, "127.0.0.1"),
  tap(waitForListening)
);

const createHandler = ({ agent }) =>
  createRequestHandler({ connectionTimeout: 50, httpAgent: agent });

const toUrl = (server) => `http://127.0.0.1:${server.address().port}`;

const startSyncExecution = ({ server, requestHandler }) =>
  pipe(
    server,
    toUrl,
    (endpoint) => ({ ...config, endpoint }),
    createEndpoint({ packageName: "sfn", entryPoint: "SFN" }),
    applyTo({ requestHandler, disableHostPrefix: true }),
    callProp("startSyncExecution", {
      stateMachineArn: "arn:aws:states:us-east-1:000000000000:m",
    }),
    get("status")
  );

// The status of a call, and how many connections it took
const run = pipe(
  assign({
    agent: createAgent,
    server: startServer,
  }),
  assign({ requestHandler: createHandler }),
  assign({ status: startSyncExecution }),
  tap(({ server }) => server.close()),
  ({ agent, status }) => ({
    status,
    connections: agent.createConnection.mock.callCount(),
  })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const startRequest = tryCatch(
  ({ httpAgent }) => createRequestHandler({ httpAgent }).handle(REQUEST),
  (error, { onError }) => onError(error)
);

const STOP = new Error("stop");

const rejectAll = () => Promise.reject(STOP);

const createListRoles = pipe(
  () => config,
  createEndpoint({ packageName: "iam", entryPoint: "IAM" }),
  applyTo(),
  (client) => () => client.listRoles({})
);

describe("the connection timeout of the AWS clients", () => {
  it("is 30 seconds by default", (t) =>
    pipe(
      { firstConnection: createDeadSocket },
      tap(() => t.mock.timers.enable({ apis: ["setTimeout"] })),
      assign({ httpAgent: createAgent, onError: () => t.mock.fn() }),
      tap((params) => {
        startRequest(params);
      }),
      tap(waitForEvents),
      tap(() => t.mock.timers.tick(29_999)),
      tap(waitForEvents),
      tap(({ onError }) => assert.equal(onError.mock.callCount(), 0)),
      tap(() => t.mock.timers.tick(1)),
      tap(waitForEvents),
      get("onError.mock.calls[0].arguments[0].name"),
      assertEqual("TimeoutError")
    ));

  it("is set on the clients", (t) =>
    pipe(
      { t },
      assign({
        handle: () =>
          t.mock.method(NodeHttpHandler.prototype, "handle", rejectAll),
      }),
      tap(() => assert.rejects(createListRoles(), STOP)),
      ({ handle }) => handle.mock.calls[0].this.configProvider,
      get("connectionTimeout"),
      assertEqual(30e3)
    ));

  it("tries again on a new connection", () =>
    pipe(
      { firstConnection: createDeadSocket },
      run,
      assertEqual({ status: "SUCCEEDED", connections: 2 })
    ));

  it("does not limit the time of the response", () =>
    pipe(
      { firstConnection: connect, delay: 200 },
      run,
      assertEqual({ status: "SUCCEEDED", connections: 1 })
    ));
});
