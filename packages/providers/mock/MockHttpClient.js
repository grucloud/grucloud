import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  get,
  last,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";
import Logger from "@grucloud/core/logger.js";
import { tos } from "@grucloud/core/tos.js";

const logger = Logger({ prefix: "MockHttpClient" });
const BASE_URL = "http://localhost:8089";

// http://localhost:8089/server/123 => 123, http://localhost:8089/server/ => ""
export const idFromUrl = pipe(callProp("split", "/"), last);

const ok = (data = {}) => Response.json(data);

const failWith = (status) =>
  pipe(
    tap((error) => {
      logger.debug(`mock ${status}: ${tos(error)}`);
    }),
    () => new Response(null, { status })
  );

const createHandlers = ({ onGet, onList, onCreate, onDestroy }) => ({
  GET: switchCase(
    get("id"),
    tryCatch(pipe(onGet, ok), failWith(404)),
    pipe(onList, ok)
  ),
  POST: tryCatch(
    pipe(assign({ payload: pipe(get("body"), JSON.parse) }), onCreate, ok),
    failWith(500)
  ),
  PATCH: () => ok(),
  DELETE: pipe(onDestroy, ok),
});

// Same as fetch, but the answers come from the mock cloud.
const createFetch =
  ({ type, handlers }) =>
  (...[url, { method, body }]) =>
    pipe(
      url,
      all({ type: () => type, id: idFromUrl, body: () => body }),
      tap((request) => {
        logger.debug(`mock ${method} ${tos(request)}`);
      }),
      handlers[method]
    );

export const createMockHttpClient = pipe(
  tap(({ config: { mockCloud }, url, spec: { type } }) => {
    assert(type);
    assert(url);
    assert(mockCloud);
  }),
  all({
    baseURL: pipe(get("url"), joinUrl(BASE_URL)),
    fetch: pipe(
      all({
        type: get("spec.type"),
        handlers: pipe(get("config.mockCloud"), createHandlers),
      }),
      createFetch
    ),
  }),
  HttpClient
);
