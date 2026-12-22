import assert from "node:assert";
import { MockServer, portDefault } from "../MockServer.js";
import { callProp, eq, first, get, map, pipe, prepend, tap } from "riocuru";

assert(portDefault);

const baseURL = `http://localhost:${portDefault}`;

const request = (method) => (route) =>
  fetch(`${baseURL}${route}`, {
    method,
    headers: { "content-type": "application/json" },
    ...(eq(method, "POST")() && { body: JSON.stringify({}) }),
  });

describe("MockServer", function () {
  const routes = ["/compute/", "/address/"];
  const mockServer = MockServer({ portDefault, routes });

  before(
    pipe(
      () => mockServer.stop(),
      () => mockServer.start()
    )
  );

  after(() => mockServer.stop());
  it("get 404 ", () =>
    pipe(
      routes,
      map((route) =>
        pipe(
          () => `${route}/aaaaaaaaa`,
          request("GET"),
          (res) => {
            assert.equal(res.status, 404);
          }
        )()
      )
    ));
  it("e2e", () =>
    pipe(
      routes,
      map((route) =>
        pipe(
          route,
          request("POST"),
          tap((res) => {
            assert.equal(res.status, 200);
          }),
          callProp("json"),
          tap((data) => {
            assert(data.id);
          }),
          get("id"),
          (id) =>
            pipe(
              id,
              prepend(`${route}/`),
              request("GET"),
              tap((res) => {
                assert.equal(res.status, 200);
              }),
              callProp("json"),
              (data) => {
                assert(data.id);
              },
              // Get All
              () => route,
              request("GET"),
              tap((res) => {
                assert.equal(res.status, 200);
              }),
              callProp("json"),
              tap((data) => {
                assert(data);
              }),
              first,
              get("id"),
              // Delete
              prepend(`${route}/`),
              request("DELETE"),
              tap((res) => {
                assert.equal(res.status, 200);
              }),
              // Delete again
              () =>
                pipe(
                  id,
                  prepend(`${route}/`),
                  request("DELETE"),
                  (res) => {
                    assert.equal(res.status, 404);
                  }
                )
            )
        )
      )
    ));
});
