import http from "node:http";
import https from "node:https";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import {
  all,
  assign,
  eq,
  groupBy,
  isIn,
  map,
  pluck,
  size,
  switchCase,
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

// Preserve repeated query keys for the handler's AWS percent encoding.
const queryOf = pipe(
  get("searchParams"),
  Array.from,
  groupBy(first),
  map(pipe(pluck(1), when(eq(size, 1), first))),
  Object.fromEntries
);

const locationOf = all({
  protocol: get("protocol"),
  hostname: get("hostname"),
  port: pipe(get("port"), when(Boolean, Number)),
  path: get("pathname"),
  query: queryOf,
});

// Empty HTTP responses cannot have a Fetch body. Drain the socket for reuse.
const emptyStatus = pipe(get("statusCode"), isIn([204, 205, 304]));
const toResponse = pipe(
  get("response"),
  tap.if(emptyStatus, ({ body }) => body?.resume?.()),
  all({
    body: switchCase(emptyStatus, null, get("body")),
    status: get("statusCode"),
    headers: get("headers"),
  }),
  ({ body, ...options }) => new Response(body, options)
);

// Native clients accept fetch. Keep the shared agents, timeout and socket error codes.
export const createAwsFetch =
  (handler = createRequestHandler()) =>
  (...[url, { method, headers, body, signal, handlerOptions }]) =>
    pipe(
      url,
      locationOf,
      assign({ method, headers, body }),
      (request) =>
        handler.handle(request, { ...handlerOptions, abortSignal: signal }),
      toResponse
    );
