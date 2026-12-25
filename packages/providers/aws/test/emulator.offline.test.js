import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { createServer } from "node:http";
import { once } from "node:events";
import {
  applyTo,
  assign,
  callProp,
  forEach,
  get,
  pick,
  pipe,
  tap,
} from "riocuru";
import { createEndpoint, createEndpointOption } from "../AwsCommon.js";

const VARIABLES = ["AWS_ENDPOINT_URL", "LOCALSTACK"];

const clearVariables = () =>
  pipe(
    VARIABLES,
    forEach((name) => Reflect.deleteProperty(process.env, name))
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const config = {
  region: "us-east-1",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const endpointOptions = (config) =>
  pipe(
    createEndpointOption(config),
    pick(["endpoint", "forcePathStyle", "disableHostPrefix"])
  )();

const useEmulator = tap((url) => {
  process.env.AWS_ENDPOINT_URL = url;
});

const emulatorOptions = (endpoint) => ({
  endpoint,
  forcePathStyle: true,
  disableHostPrefix: true,
});

const EMULATOR = "https://127.0.0.1:9297";

const waitForListening = (server) => once(server, "listening");

// Listens on a free port, and pushes the host of each request into hosts
const startServer = (hosts) =>
  pipe(
    () =>
      createServer((request, response) =>
        pipe(
          response,
          tap(() => {
            hosts.push(`http://${request.headers.host}`);
          }),
          callProp("setHeader", "content-type", "application/x-amz-json-1.0"),
          callProp("end", '{"status":"SUCCEEDED"}')
        )
      ),
    callProp("listen", 0, "127.0.0.1"),
    tap(waitForListening)
  )();

const toUrl = (server) => `http://127.0.0.1:${server.address().port}`;

const startSyncExecution = pipe(
  () => config,
  createEndpoint({ packageName: "sfn", entryPoint: "SFN" }),
  applyTo(),
  callProp("startSyncExecution", {
    stateMachineArn: "arn:aws:states:us-east-1:000000000000:m",
  })
);

describe("AWS_ENDPOINT_URL", () => {
  beforeEach(clearVariables);
  afterEach(clearVariables);

  it("uses AWS without the variable", () =>
    pipe(config, endpointOptions, assertEqual({})));

  it("sends the requests to the emulator", () =>
    pipe(
      EMULATOR,
      useEmulator,
      () => config,
      endpointOptions,
      assertEqual(emulatorOptions(EMULATOR))
    ));

  it("takes precedence over the endpoint of the config", () =>
    pipe(
      EMULATOR,
      useEmulator,
      () => config,
      assign({ endpoint: "https://example.com" }),
      endpointOptions,
      get("endpoint"),
      assertEqual(EMULATOR)
    ));

  // The SDK would call sync-127.0.0.1, which does not exist
  it("does not add a prefix to the host", () =>
    pipe(
      { hosts: [] },
      assign({ server: pipe(get("hosts"), startServer) }),
      assign({ url: pipe(get("server"), toUrl) }),
      tap(pipe(get("url"), useEmulator)),
      tap(startSyncExecution),
      tap(({ server }) => server.close()),
      ({ hosts, url }) => assertEqual([url])(hosts)
    ));
});
