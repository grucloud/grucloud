import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { callProp, get, pipe, prepend, tap } from "riocuru";
import { MockServer } from "../MockServer.js";

const server = MockServer({
  port: 0,
  routes: ["/items", "/other/"],
  seeds: [{ route: "/items", objects: [{ name: "seed" }] }],
  delay: { min: 15, max: 15 },
});
const state = {};
const request = (options) => (path) =>
  fetch(`http://127.0.0.1:${state.port}${path}`, options);
const read = request();
const remove = request({ method: "DELETE" });
const post = (body) =>
  pipe(
    "/other",
    request({
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
    })
  );
const expectStatus = (expected) =>
  tap(({ status }) => {
    assert.equal(status, expected);
  });
const json = pipe(expectStatus(200), callProp("json"));

describe("native HTTP mock", function () {
  before(
    pipe(
      () => server.start(),
      (port) => {
        state.port = port;
      }
    )
  );
  after(server.stop);

  it(
    "lists seeds and reads an item with a query and trailing slash",
    pipe(
      () => "/items/?limit=10",
      read,
      json,
      tap((items) => {
        assert.equal(items.length, 1);
        assert.equal(items[0].name, "seed");
      }),
      get("0.id"),
      prepend("/items/"),
      read,
      json,
      ({ id, data }) => {
        assert.ok(id);
        assert.deepEqual(data, { id, name: "seed" });
      }
    )
  );

  it(
    "round-trips JSON, isolates routes and deletes only once",
    pipe(
      () => ({ name: "café", nested: { value: 1 } }),
      JSON.stringify,
      post,
      json,
      tap(({ id, data }) => {
        assert.deepEqual(data, { id, name: "café", nested: { value: 1 } });
      }),
      get("id"),
      tap(pipe(prepend("/items/"), read, expectStatus(404))),
      prepend("/other/"),
      tap(
        pipe(read, json, ({ data }) => {
          assert.equal(data.name, "café");
        })
      ),
      tap(
        pipe(remove, json, ({ data }) => {
          assert.equal(data.nested.value, 1);
        })
      ),
      remove,
      expectStatus(404)
    )
  );

  it(
    "rejects invalid and oversized bodies without creating resources",
    pipe(
      () => "{",
      post,
      expectStatus(400),
      () => "null",
      post,
      expectStatus(400),
      () => "x".repeat(1024 * 1024 + 1),
      post,
      expectStatus(413),
      () => "/other",
      read,
      json,
      (items) => {
        assert.deepEqual(items, []);
      }
    )
  );

  it(
    "returns 404 for unknown paths and unsupported methods",
    pipe(
      () => "/unknown",
      read,
      expectStatus(404),
      () => "/items",
      request({ method: "PUT" }),
      expectStatus(404)
    )
  );

  it("delays HEAD responses and omits the body", function () {
    const start = performance.now();
    return pipe(
      "/items",
      request({ method: "HEAD" }),
      expectStatus(200),
      callProp("text"),
      (body) => {
        assert.equal(body, "");
        assert.ok(performance.now() - start >= 10);
      }
    );
  });

  it("rejects a second listener on the same port", function () {
    const other = MockServer({ port: state.port, routes: [] });
    return assert.rejects(other.start(), { code: "EADDRINUSE" });
  });
});
