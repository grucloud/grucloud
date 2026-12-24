import {
  all,
  and,
  assign,
  callProp,
  eq,
  forEach,
  get,
  identity,
  isEmpty,
  isString,
  not,
  or,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import createLogger from "./logger.js";
import { retryCallOnError } from "./Retry.js";

const logger = createLogger({ prefix: "HttpClient" });

const isAbsoluteUrl = callProp("match", /^([a-z][a-z\d+\-.]*:)?\/\//i);

const stripTrailingSlash = callProp("replace", /\/+$/, "");
const stripLeadingSlash = callProp("replace", /^\/+/, "");

const buildFullUrl = ({ baseURL = "", url = "" }) =>
  pipe(
    url,
    switchCase(
      isEmpty,
      () => baseURL,
      or(isAbsoluteUrl, () => isEmpty(baseURL)),
      () => url,
      or(callProp("startsWith", ":"), callProp("startsWith", "?")),
      () => `${stripTrailingSlash(baseURL)}${url}`,
      () => `${stripTrailingSlash(baseURL)}/${stripLeadingSlash(url)}`
    )
  );

const isRawBody = or(
  isString,
  (data) => data instanceof URLSearchParams,
  (data) => Buffer.isBuffer(data),
  (data) => data instanceof Uint8Array
);

const serializeBody = switchCase(
  or(eq(undefined), eq(null)),
  undefined,
  isRawBody,
  identity,
  JSON.stringify
);

const parseResponseData = switchCase(
  isEmpty,
  "",
  tryCatch(JSON.parse, (error, text) => text)
);

const setHeaders = (target) =>
  pipe(
    Object.entries,
    forEach(([key, value]) => {
      target.set(key, value);
    })
  );

const buildHeaders = ({ contentType, onHeaders, headers, data }) =>
  pipe(
    () => new Headers(),
    tap(
      when(
        and(
          () => Boolean(contentType),
          not(() => data instanceof URLSearchParams)
        ),
        (target) => {
          target.set("content-type", contentType);
        }
      )
    ),
    tap((target) => pipe(onHeaders, setHeaders(target))()),
    tap((target) => pipe(headers, setHeaders(target)))
  )();

const buildHttpError = ({ status, statusText, headers, data, config }) =>
  Object.assign(new Error(`Request failed with status code ${status}`), {
    isHttpError: true,
    config,
    response: { status, statusText, headers, data },
  });

// The codes that Retry.js knows, for the ones of undici, which is behind fetch
const NETWORK_CODES = {
  UND_ERR_SOCKET: "ECONNRESET",
  UND_ERR_CONNECT_TIMEOUT: "ERR_SOCKET_CONNECTION_TIMEOUT",
  UND_ERR_HEADERS_TIMEOUT: "ECONNABORTED",
  UND_ERR_BODY_TIMEOUT: "ECONNABORTED",
};

const networkCodeOf = switchCase(
  eq(get("name"), "TimeoutError"),
  "ECONNABORTED",
  pipe(get("cause.code"), (code) => NETWORK_CODES[code] ?? code)
);

// fetch fails with "fetch failed", and the reason is in the cause.
const messageOf = switchCase(
  pipe(get("cause.message"), isEmpty),
  get("message"),
  get("cause.message")
);

const buildNetworkError = ({ error, config }) =>
  Object.assign(new Error(messageOf(error), { cause: error }), {
    name: error.name,
    code: networkCodeOf(error),
    config,
  });

const normalizeArgs = ([urlOrConfig, maybeConfig = {}]) =>
  pipe(
    urlOrConfig,
    switchCase(
      isString,
      (url) => ({ ...maybeConfig, url }),
      (config) => ({ ...config })
    )
  );

export const httpRequest = (options) => HttpClient().request(options);

const buildFetchInit = ({
  method,
  contentType,
  onHeaders,
  headers,
  data,
  timeout,
  body,
  dispatcher,
}) => ({
  method,
  headers: buildHeaders({ contentType, onHeaders, headers, data }),
  signal: AbortSignal.timeout(timeout),
  ...(not(eq(body, undefined))() && { body }),
  ...(dispatcher && { dispatcher }),
});

const executeRequest =
  ({ baseURL, dispatcher, onHeaders, contentType, timeout, fetch }) =>
  ({
    url = "",
    method = "GET",
    data,
    headers = {},
    baseURL: reqBaseURL,
    responseType,
    timeout: reqTimeout,
    dispatcher: reqDispatcher,
  }) =>
    pipe(
      () => ({
        effectiveBaseURL: reqBaseURL ?? baseURL,
        effectiveDispatcher: reqDispatcher ?? dispatcher,
      }),
      assign({
        fullUrl: pipe(
          all({
            baseURL: get("effectiveBaseURL"),
            url: () => url,
          }),
          buildFullUrl
        ),
        body: () => serializeBody(data),
        requestConfig: all({
          method: () => method,
          baseURL: get("effectiveBaseURL"),
          url: () => url,
        }),
      }),
      assign({
        fetchInit: pipe(
          all({
            method: () => method,
            contentType: () => contentType,
            onHeaders: () => onHeaders,
            headers: () => headers,
            data: () => data,
            timeout: () => reqTimeout ?? timeout,
            body: get("body"),
            dispatcher: get("effectiveDispatcher"),
          }),
          buildFetchInit
        ),
      }),
      ({ fullUrl, requestConfig, fetchInit }) =>
        pipe(
          tap(() => {
            logger.debug(`fetch request ${method} ${fullUrl}`);
          }),
          tryCatch(
            pipe(
              () => fetch(fullUrl, fetchInit),
              all({
                ok: get("ok"),
                status: get("status"),
                statusText: get("statusText"),
                headers: pipe(
                  get("headers"),
                  callProp("entries"),
                  Object.fromEntries
                ),
                data: switchCase(
                  eq(responseType, "arraybuffer"),
                  pipe(callProp("arrayBuffer"), Buffer.from),
                  pipe(callProp("text"), parseResponseData)
                ),
              })
            ),
            pipe(
              (error) => ({ error, config: requestConfig }),
              buildNetworkError,
              tap(({ code, message }) => {
                logger.info(
                  `fetch error ${code} ${message}, ${method} ${fullUrl}`
                );
              }),
              (error) => Promise.reject(error)
            )
          ),
          switchCase(
            get("ok"),
            pipe(
              tap(({ status }) => {
                logger.debug(`fetch response ${status}, ${method} ${fullUrl}`);
              }),
              all({
                status: get("status"),
                statusText: get("statusText"),
                headers: get("headers"),
                data: get("data"),
                config: requestConfig,
              })
            ),
            pipe(
              tap(({ status }) => {
                logger.info(`fetch response ${status}, ${method} ${fullUrl}`);
              }),
              assign({ config: requestConfig }),
              buildHttpError,
              (err) => Promise.reject(err)
            )
          )
        )()
    )();

const makeRequest =
  (clientConfig) =>
  (...args) =>
    pipe(args, normalizeArgs, executeRequest(clientConfig));

const HttpClient = ({
  baseURL = "",
  dispatcher,
  onHeaders = () => ({}),
  contentType = "application/json",
  timeout = 30e3,
  fetch = globalThis.fetch,
} = {}) =>
  pipe(
    { baseURL, dispatcher, onHeaders, contentType, timeout, fetch },
    makeRequest,
    (request) => ({
      request,
      get: (...[url, config]) =>
        pipe(
          () => ({
            name: `get url ${url}`,
            fn: () => request(url, { ...config, method: "GET" }),
            config: { retryDelay: 10e3 },
          }),
          retryCallOnError
        )(),
      post: (...[url, data, config]) =>
        pipe(
          () => ({
            name: `post url ${url}`,
            fn: () => request(url, { ...config, method: "POST", data }),
            config: { retryDelay: 10e3 },
          }),
          retryCallOnError
        )(),
      put: (...[url, data, config]) =>
        request(url, { ...config, method: "PUT", data }),
      patch: (...[url, data, config]) =>
        request(url, { ...config, method: "PATCH", data }),
      delete: (...[url, config]) =>
        request(url, { ...config, method: "DELETE" }),
    })
  );

export default HttpClient;
