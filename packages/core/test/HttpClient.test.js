import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { callProp, eq, get, pipe, switchCase, tap, tryCatch } from "riocuru";
import HttpClient, { httpRequest } from "../HttpClient.js";
import { retryCallOnError } from "../Retry.js";
import { httpErrorToJSON } from "../Common.js";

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

// The tests whose first request was cut
const resets = new Set();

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
        eq("/reset-once"),
        switchCase(
          () => resets.has(req.headers["x-test"]),
          pipe(() => ({ res, body: { method: req.method } }), sendJson),
          () => {
            resets.add(req.headers["x-test"]);
            res.destroy();
          }
        ),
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

describe("HttpClient", function () {
  const server = http.createServer((req, res) => handleRequest({ req, res }));
  const state = {};

  before(
    () =>
      new Promise((resolve) =>
        server.listen(0, "127.0.0.1", () => {
          state.origin = `http://127.0.0.1:${server.address().port}`;
          state.client = HttpClient({
            baseURL: `${state.origin}/api`,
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
    "httpRequest handles URLSearchParams without duplicating content-type",
    pipe(
      () => ({
        url: `${state.origin}/oauth/token`,
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        data: new URLSearchParams({ grant_type: "client_credentials" }),
      }),
      httpRequest,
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
        assert.equal(httpErrorToJSON(error).response.status, 400);
      }
    )());

  it(
    "uses the given fetch",
    pipe(
      () => ({
        baseURL: "http://mock",
        fetch: () => new Response("from the given fetch"),
      }),
      HttpClient,
      callProp("request", "/item/1", { method: "DELETE" }),
      tap(({ status, data }) => {
        assert.equal(status, 200);
        assert.equal(data, "from the given fetch");
      })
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
        assert.equal(httpErrorToJSON(error).code, "ECONNABORTED");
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
    assert.rejects(() => httpRequest({ url: "http://127.0.0.1:59999" }), {
      code: "ECONNREFUSED",
      message: /ECONNREFUSED/,
    }));

  it(
    "is retried after a network error",
    pipe(
      () => ({
        name: "reset-once",
        fn: () =>
          state.client.request(`${state.origin}/reset-once`, {
            headers: { "x-test": "retry" },
          }),
        config: { retryCount: 2, retryDelay: 1 },
      }),
      retryCallOnError,
      tap(({ status }) => {
        assert.equal(status, 200);
      })
    )
  );
});
