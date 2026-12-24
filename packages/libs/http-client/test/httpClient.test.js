import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { text } from "node:stream/consumers";
import {
  all,
  assign,
  callProp,
  eq,
  get,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { createHttpClient, createNodeFetch } from "../httpClient.js";

const readBody = (req) =>
  pipe(
    () => [],
    (chunks) =>
      new Promise((resolve) => {
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      })
  )();

const sendJson = ({ res, status = 200, headers = {}, body }) => {
  res.writeHead(status, { "content-type": "application/json", ...headers });
  res.end(JSON.stringify(body));
};

const handleRequest = ({ req, res }) =>
  pipe(req, readBody, (body) =>
    pipe(
      req,
      get("url"),
      switchCase(
        eq("/fail"),
        pipe(
          () => ({
            res,
            status: 400,
            body: { error: { message: "bad input" } },
          }),
          sendJson
        ),
        eq("/empty"),
        () => {
          res.writeHead(204);
          res.end();
        },
        eq("/binary"),
        () => {
          res.writeHead(200, { "content-type": "application/octet-stream" });
          res.end(Buffer.from([0, 128, 255, 13, 10]));
        },
        eq("/text"),
        () => {
          res.writeHead(200, { "content-type": "text/plain" });
          res.end("plain-ok");
        },
        eq("/reset"),
        () => res.destroy(),
        eq("/cut"),
        () => {
          res.writeHead(200, { "content-length": 100 });
          res.write("the start", () => res.destroy());
        },
        eq("/slow"),
        () => setTimeout(() => sendJson({ res, body: { slow: true } }), 200),
        pipe(
          () => ({
            res,
            headers: { "x-custom": "yes", location: "/created/1" },
            body: {
              method: req.method,
              url: req.url,
              auth: req.headers.authorization,
              contentType: req.headers["content-type"],
              body,
            },
          }),
          sendJson
        )
      )
    )
  );

const addTo = (messages) => (line) => messages.push(line);

const createLogger = (messages) => ({
  debug: pipe(prepend("debug: "), addTo(messages)),
  info: pipe(prepend("info: "), addTo(messages)),
});

const testClient = ({ name, fetch }) =>
  describe(name, function () {
    const server = http.createServer((req, res) => handleRequest({ req, res }));
    const state = {};

    before(
      () =>
        new Promise((resolve) =>
          server.listen(0, "127.0.0.1", () => {
            state.origin = `http://127.0.0.1:${server.address().port}`;
            state.client = createHttpClient({
              baseURL: `${state.origin}/api`,
              fetch,
              onHeaders: () => ({ Authorization: "Bearer tok" }),
            });
            resolve();
          })
        )
    );

    after(() => new Promise((resolve) => server.close(resolve)));

    it(
      "returns raw bytes for arraybuffer responses",
      pipe(
        () =>
          state.client.get("/binary", {
            baseURL: state.origin,
            responseType: "arraybuffer",
          }),
        tap(({ data }) => {
          assert.deepEqual(data, Buffer.from([0, 128, 255, 13, 10]));
        })
      )
    );

    it(
      "returns a stream",
      pipe(
        () =>
          state.client.get("/text", {
            baseURL: state.origin,
            responseType: "stream",
          }),
        get("data"),
        text,
        (content) => {
          assert.equal(content, "plain-ok");
        }
      )
    );

    it(
      "get joins baseURL, applies onHeaders, and returns lowercase headers",
      pipe(
        () => state.client.get("/items"),
        tap(({ status, headers, data }) => {
          assert.equal(status, 200);
          assert.equal(headers["x-custom"], "yes");
          assert.equal(headers.location, "/created/1");
          assert.equal(data.method, "GET");
          assert.equal(data.url, "/api/items");
          assert.equal(data.auth, "Bearer tok");
        })
      )
    );

    it(
      "post appends :action suffix and serializes JSON body",
      pipe(
        () => state.client.post(":setIamPolicy", { a: 1 }),
        tap(({ data }) => {
          assert.equal(data.method, "POST");
          assert.equal(data.url, "/api:setIamPolicy");
          assert.equal(data.contentType, "application/json");
          assert.equal(data.body, JSON.stringify({ a: 1 }));
        })
      )
    );

    it(
      "put, patch, and delete send raw/JSON bodies and methods",
      pipe(
        () => state.client.put("/upload", Buffer.from("raw-bytes")),
        tap(({ data }) => {
          assert.equal(data.method, "PUT");
          assert.equal(data.url, "/api/upload");
          assert.equal(data.body, "raw-bytes");
        }),
        () => state.client.patch("/item", { b: 2 }),
        tap(({ data }) => {
          assert.equal(data.method, "PATCH");
          assert.equal(data.body, JSON.stringify({ b: 2 }));
        }),
        () => state.client.delete("/item/1"),
        tap(({ data }) => {
          assert.equal(data.method, "DELETE");
          assert.equal(data.url, "/api/item/1");
        })
      )
    );

    it(
      "request supports single config object, absolute URL, and baseURL override",
      pipe(
        () =>
          state.client.request({
            url: `${state.origin}/abs`,
            method: "PUT",
            data: "raw-text",
          }),
        tap(({ data }) => {
          assert.equal(data.url, "/abs");
          assert.equal(data.method, "PUT");
          assert.equal(data.body, "raw-text");
        }),
        () =>
          state.client.request("/other", {
            baseURL: `${state.origin}/v2`,
            method: "GET",
          }),
        tap(({ data }) => {
          assert.equal(data.url, "/v2/other");
        })
      )
    );

    it(
      "handles URLSearchParams without duplicating content-type",
      pipe(
        () => ({
          url: `${state.origin}/oauth/token`,
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          data: new URLSearchParams({ grant_type: "client_credentials" }),
        }),
        (options) => createHttpClient().request(options),
        tap(({ data }) => {
          assert.equal(data.method, "POST");
          assert.equal(data.contentType, "application/x-www-form-urlencoded");
          assert.equal(data.body, "grant_type=client_credentials");
        })
      )
    );

    it(
      "handles plain text and empty 204 responses",
      pipe(
        () => state.client.request(`${state.origin}/text`),
        tap(({ status, data }) => {
          assert.equal(status, 200);
          assert.equal(data, "plain-ok");
        }),
        () => state.client.request(`${state.origin}/empty`),
        tap(({ status, data }) => {
          assert.equal(status, 204);
          assert.equal(data, "");
        })
      )
    );

    it("rejects non-2xx with http error shape", () =>
      tryCatch(
        pipe(
          () => state.client.request(`${state.origin}/fail`),
          () => {
            assert.fail("expected request to reject");
          }
        ),
        (error) => {
          assert.equal(error.isHttpError, true);
          assert.equal(error.response.status, 400);
          assert.equal(error.response.data.error.message, "bad input");
          assert.equal(error.config.url, `${state.origin}/fail`);
        }
      )());

    it(
      "uses the given fetch",
      pipe(
        () => ({
          baseURL: "http://mock",
          fetch: () => new Response("from the given fetch"),
        }),
        createHttpClient,
        callProp("request", "/item/1", { method: "DELETE" }),
        tap(({ status, data }) => {
          assert.equal(status, 200);
          assert.equal(data, "from the given fetch");
        })
      )
    );

    it(
      "calls fetch with the base URL",
      pipe(
        () => ({
          baseURL: "http://mock/item",
          fetch: (url) => new Response(url),
        }),
        createHttpClient,
        callProp("get"),
        ({ data }) => {
          assert.equal(data, "http://mock/item");
        }
      )
    );

    it("aborts when timeout is exceeded", () =>
      tryCatch(
        pipe(
          () =>
            state.client.request(`${state.origin}/slow`, {
              timeout: 30,
            }),
          () => {
            assert.fail("expected request to time out");
          }
        ),
        (error) => {
          assert.equal(error.name, "TimeoutError");
          assert.equal(error.code, "ECONNABORTED");
          assert.equal(error.config.url, `${state.origin}/slow`);
        }
      )());

    it("gives the code of a connection cut by the server", () =>
      assert.rejects(() => state.client.request(`${state.origin}/reset`), {
        code: "ECONNRESET",
      }));

    it("gives the code of an answer cut by the server", () =>
      assert.rejects(() => state.client.request(`${state.origin}/cut`), {
        code: "ECONNRESET",
      }));

    it("gives the reason of a refused connection", () =>
      assert.rejects(() => createHttpClient().get("http://127.0.0.1:59999"), {
        code: "ECONNREFUSED",
        message: /ECONNREFUSED/,
      }));

    it(
      "calls get and post with the given retry",
      pipe(
        () => ({
          baseURL: state.origin,
          retry: ({ name, fn }) =>
            pipe(fn, get("data.method"), (method) => [name, method])(),
        }),
        createHttpClient,
        all([callProp("get", "/a"), callProp("post", "/b", {})]),
        (results) => {
          assert.deepEqual(results, [
            ["get url /a", "GET"],
            ["post url /b", "POST"],
          ]);
        }
      )
    );

    it(
      "logs the requests, the answers and the errors",
      pipe(
        () => ({ baseURL: state.origin, messages: [] }),
        assign({ logger: pipe(get("messages"), createLogger) }),
        assign({ client: createHttpClient }),
        tap(({ client }) => client.get("/text")),
        tap(({ client }) => assert.rejects(client.get("/fail"))),
        tap(({ client }) => assert.rejects(client.get("/reset"))),
        ({ messages }) => {
          assert.deepEqual(messages, [
            `debug: fetch request GET ${state.origin}/text`,
            `debug: fetch response 200, GET ${state.origin}/text`,
            `debug: fetch request GET ${state.origin}/fail`,
            `info: fetch response 400, GET ${state.origin}/fail`,
            `debug: fetch request GET ${state.origin}/reset`,
            `info: fetch error ECONNRESET other side closed, GET ${state.origin}/reset`,
          ]);
        }
      )
    );
  });

testClient({ name: "httpClient" });
testClient({
  name: "httpClient with createNodeFetch",
  fetch: createNodeFetch(),
});
