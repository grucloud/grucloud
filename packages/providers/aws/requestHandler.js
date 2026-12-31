import http from "node:http";
import https from "node:https";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import {
  eq,
  first,
  get,
  noop,
  pipe,
  tap,
  tryCatch,
  when,
  reject,
} from "riocuru";
import Logger from "@grucloud/core/logger.js";

const logger = Logger({ prefix: "AwsRequest" });

// To open a connection, not to get the response: some operations are slow.
// Without it, an address which does not answer blocks gc for minutes.
const CONNECTION_TIMEOUT = 30e3;

const logTimeout = ({ hostname }) =>
  when(
    eq(get("name"), "TimeoutError"),
    tap(({ message }) => {
      logger.info(`no connection to ${hostname}: ${message}`);
    })
  );

// Each type of resource has its own client. They share their connections: the 50 types of EC2
// use the same address, and would each open their own.
// maxSockets is per address, the other requests wait for a free connection.
const AGENT_OPTIONS = { keepAlive: true, maxSockets: 50 };

const AGENTS = {
  httpAgent: new http.Agent(AGENT_OPTIONS),
  httpsAgent: new https.Agent(AGENT_OPTIONS),
};

// The AWS SDK tries again after a TimeoutError, then retryCall does.
// options: the ones of NodeHttpHandler
export const createRequestHandler = (options) =>
  pipe(
    { connectionTimeout: CONNECTION_TIMEOUT, ...AGENTS, ...options },
    (options) => new NodeHttpHandler(options),
    (handler) => ({
      metadata: handler.metadata,
      // The other clients still use the connections
      destroy: noop,
      handle: (...args) =>
        tryCatch(
          () => handler.handle(...args),
          pipe(logTimeout(first(args)), reject)
        )(),
    })
  );

// Native STS sends form-encoded POST requests through a fetch transport.
// Keep the shared agents, connection timeout and socket error codes.
export const createStsFetch =
  (handler = createRequestHandler()) =>
  (...[url, { method, headers, body, signal }]) =>
    pipe(
      url,
      ({ protocol, hostname, port, pathname, search }) => ({
        protocol,
        hostname,
        port,
        path: pathname + search,
        method,
        headers,
        body,
      }),
      (request) => handler.handle(request, { abortSignal: signal }),
      ({ response }) =>
        new Response(response.body, {
          status: response.statusCode,
          headers: response.headers,
        })
    );
