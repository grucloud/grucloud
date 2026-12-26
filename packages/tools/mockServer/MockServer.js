import assert from "node:assert";
import { randomBytes, randomInt } from "node:crypto";
import { once } from "node:events";
import { createServer, STATUS_CODES } from "node:http";
import { setTimeout as delay } from "node:timers/promises";
import {
  all,
  and,
  callProp,
  eq,
  find,
  forEach,
  get,
  gt,
  isIn,
  identity,
  isEmpty,
  isPlainObject,
  map,
  not,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import Logger from "./logger.js";

const logger = Logger({ prefix: "MockServer" });
export const portDefault = 7089;
const maxBody = 1024 * 1024;
const createId = pipe(() => 9, randomBytes, callProp("toString", "base64url"));

const save = (resources) => (body) =>
  pipe(
    createId,
    (id) => ({ ...body, id }),
    tap((data) => {
      resources.set(data.id, data);
    }),
    all({ id: get("id"), data: identity })
  )();

const normalize = callProp("replace", /\/+$/, "");

const createRoute = (route) =>
  pipe(route, normalize, (path) => ({
    route,
    pattern: new URLPattern({ pathname: `${path}/:id?{/}?` }),
    resources: new Map(),
  }));

const seed =
  (routes) =>
  ({ route, objects }) =>
    pipe(
      routes,
      find(eq(get("route"), route)),
      tap((match) => {
        assert(match, `no route ${route}`);
      }),
      get("resources"),
      (resources) => pipe(objects, forEach(save(resources)))
    );

const failure = (status) => ({ status, body: STATUS_CODES[status] });
const ok = (body) => ({ status: 200, body });

// Limit streamed bodies too, including requests without Content-Length.
const readBody = (request) =>
  new Promise(function (resolve, reject) {
    const chunks = [];
    const state = { bytes: 0 };
    const receive = pipe(
      tap((chunk) => {
        state.bytes += chunk.length;
      }),
      switchCase(
        gt(() => state.bytes, maxBody),
        () => {
          request.off("data", receive);
          request.resume();
          reject(failure(413));
        },
        (chunk) => chunks.push(chunk)
      )
    );
    request.on("data", receive);
    request.once("error", reject);
    request.once("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
  });

const parseBody = switchCase(
  isEmpty,
  () => ({}),
  tryCatch(JSON.parse, () => undefined)
);

const post = (resources) =>
  pipe(
    readBody,
    parseBody,
    switchCase(isPlainObject, pipe(save(resources), ok), failure(400))
  );

const readItem = ({ resources, id, method }) =>
  pipe(
    resources,
    callProp("get", id),
    switchCase(
      Boolean,
      pipe(
        tap.if(eq(method, "DELETE"), () => resources.delete(id)),
        (data) => ({ id, data }),
        ok
      ),
      failure(404)
    )
  );

const dispatch =
  (request) =>
  ({ resources, id }) =>
    pipe(
      request,
      switchCase(
        and(eq(get("method"), "POST"), not(id)),
        post(resources),
        and(() => id, pipe(get("method"), isIn(["GET", "HEAD", "DELETE"]))),
        pipe(({ method }) => ({ resources, id, method }), readItem),
        and(not(id), pipe(get("method"), isIn(["GET", "HEAD"]))),
        pipe(() => resources, callProp("values"), Array.from, ok),
        failure(404)
      )
    );

const routeRequest = (routes) => (request) =>
  pipe(
    request,
    get("url"),
    (url) => new URL(url, "http://localhost"),
    get("pathname"),
    callProp("replace", /\/{2,}/g, "/"),
    (pathname) =>
      pipe(
        routes,
        map(({ pattern, resources }) => ({
          resources,
          match: pattern.exec({ pathname }),
        })),
        find(get("match")),
        switchCase(
          Boolean,
          pipe(
            all({
              resources: get("resources"),
              id: get("match.pathname.groups.id"),
            }),
            dispatch(request)
          ),
          failure(404)
        )
      )
  );

const end = (response) => (body) => response.end(body);
const send = (response) =>
  pipe(
    tap(({ status }) => {
      response.statusCode = status;
    }),
    switchCase(
      eq(get("status"), 200),
      pipe(
        tap(() => {
          response.setHeader("Content-Type", "application/json; charset=utf-8");
        }),
        get("body"),
        JSON.stringify
      ),
      pipe(
        tap(() => {
          response.setHeader("Content-Type", "text/plain; charset=utf-8");
        }),
        get("body")
      )
    ),
    end(response)
  );

const randomDelay = ({ min, max }) => randomInt(min, max + 1);

const listener =
  ({ routes, latency }) =>
  (...[request, response]) =>
    pipe(
      request,
      tryCatch(routeRequest(routes), (error) => failure(error.status ?? 500)),
      tap.if(
        () => latency,
        pipe(() => latency, randomDelay, delay)
      ),
      tap(({ status }) => {
        logger.debug(`${request.method} ${request.url} ${status}`);
      }),
      send(response)
    );

const listening = (handle) => once(handle, "listening");

const listen = (port) => (server) =>
  pipe(
    server,
    callProp("listen", port),
    listening,
    () => server.address().port
  );

const close = (server) => new Promise((resolve) => server.close(resolve));

export const MockServer = ({
  routes,
  port = portDefault,
  seeds = [],
  delay: latency,
}) =>
  pipe(
    routes,
    map(createRoute),
    tap((routes) => pipe(seeds, forEach(seed(routes)))),
    (routes) => ({ routes, latency }),
    listener,
    createServer,
    (server) => ({
      start: () => pipe(server, listen(port)),
      stop: () => pipe(server, when(get("listening"), close)),
    })
  );
