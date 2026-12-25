import {
  all,
  and,
  callProp,
  eq,
  find,
  get,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";
import { idFromUrl } from "../../MockHttpClient.js";

const BASE_URL = "http://localhost:8089";

// The id of a request without any: list and create
export const NO_ID = /^$/;
export const ANY = /.*/;

export const reply = (status, data) => () =>
  Response.json(data ?? {}, { status });

// The same errors as fetch
export const networkError = () =>
  Promise.reject(
    new TypeError("fetch failed", { cause: new Error("Network Error") })
  );

export const timeout = () =>
  Promise.reject(new DOMException("The operation timed out", "TimeoutError"));

const isMatching = ({ method, id }) =>
  and(eq(get("method"), method), pipe(get("id"), callProp("test", id)));

const removeOnce = (rules) =>
  tap.if(get("once"), (rule) => rules.splice(rules.indexOf(rule), 1));

// Answers with the first rule for the request, or else sends it to the mock server.
const createFetch =
  (rules) =>
  (...[url, init]) =>
    pipe(
      rules,
      find(isMatching({ method: init.method, id: idFromUrl(url) })),
      switchCase(
        Boolean,
        pipe(tap(removeOnce(rules)), callProp("answer")),
        () => fetch(url, init)
      )
    );

// rules: [{ method, id: regex, answer, once }]
export const mockConfig = (rules) => () => ({
  createHttpClient: pipe(
    all({
      baseURL: pipe(get("url"), joinUrl(BASE_URL)),
      fetch: pipe(() => [...rules], createFetch),
    }),
    HttpClient
  ),
});
