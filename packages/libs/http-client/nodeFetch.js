import http from "node:http";
import https from "node:https";
import { PassThrough, Readable } from "node:stream";
import {
  all,
  callProp,
  flatMap,
  get,
  isIn,
  map,
  pipe,
  switchCase,
  tap,
} from "riocuru";

// Like fetch, with the options of a connection that fetch does not have: the certificates and the unix sockets

// An unused connection is closed after this time, in milliseconds. A request that is waiting is not affected.
const IDLE_TIMEOUT = 4e3;

const MODULES = { "http:": http, "https:": https };

const createAgents = (options) =>
  pipe(
    MODULES,
    map(
      ({ Agent }) =>
        new Agent({ keepAlive: true, timeout: IDLE_TIMEOUT, ...options })
    )
  );

// The same errors as fetch: the reason of the signal, or a TypeError with the cause
const toFetchError = ({ error, signal }) =>
  pipe(
    signal,
    switchCase(
      get("aborted"),
      get("reason"),
      () => new TypeError("fetch failed", { cause: error })
    )
  );

const toHeaders = pipe(
  Object.entries,
  flatMap(([name, values]) =>
    pipe(
      values,
      map((value) => [name, value])
    )
  ),
  (entries) => new Headers(entries)
);

// The errors of the answer do not go through pipe.
const readBody = ({ answer, signal }) =>
  pipe(
    () => new PassThrough(),
    tap((body) => {
      answer.on("error", (error) =>
        body.destroy(toFetchError({ error, signal }))
      );
      body.on("close", () => answer.destroy());
      answer.pipe(body);
    }),
    Readable.toWeb
  )();

const hasNoBody = pipe(get("answer.statusCode"), isIn([204, 205, 304]));

const skipBody = pipe(get("answer"), callProp("resume"), () => null);

const toResponse = pipe(
  all({
    body: switchCase(hasNoBody, skipBody, readBody),
    status: get("answer.statusCode"),
    statusText: get("answer.statusMessage"),
    headers: pipe(get("answer.headersDistinct"), toHeaders),
  }),
  ({ body, ...init }) => new Response(body, init)
);

const sendRequest = ({ agents, url, method, headers, body, signal }) =>
  new Promise((resolve, reject) => {
    MODULES[url.protocol]
      .request(url, {
        agent: agents[url.protocol],
        method,
        headers: Object.fromEntries(headers),
        signal,
      })
      .on("response", (answer) => resolve(toResponse({ answer, signal })))
      .on("error", (error) => reject(toFetchError({ error, signal })))
      .end(body);
  });

// createNodeFetch({ ca, cert, key, rejectUnauthorized, socketPath }) => fetch
// The body is a string or a buffer. The redirections are not followed.
export const createNodeFetch = pipe(
  createAgents,
  (agents) =>
    (...[url, { method = "GET", headers = [], body, signal } = {}]) =>
      sendRequest({
        agents,
        url: new URL(url),
        method,
        headers: new Headers(headers),
        body,
        signal,
      })
);
