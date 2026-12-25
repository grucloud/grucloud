import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { callProp, get, pipe, tap } from "riocuru";
import HttpClient, { httpRequest } from "../../HttpClient.js";
import { httpErrorToJSON } from "../../Common.js";

const networkError = () =>
  Promise.reject(
    new TypeError("fetch failed", {
      cause: Object.assign(new Error("closed"), { code: "UND_ERR_SOCKET" }),
    })
  );

// Fails once, and then answers
const createFetch = pipe(
  get("mock"),
  callProp("fn", () => new Response("ok")),
  tap((fetch) => {
    fetch.mock.mockImplementationOnce(networkError);
  })
);

const skipDelays = pipe(
  get("mock"),
  callProp("method", globalThis, "setTimeout", (callback) =>
    setImmediate(callback)
  )
);

describe("HttpClient", function () {
  it(
    "tries again after a network error",
    pipe(
      tap(skipDelays),
      createFetch,
      tap((fetch) =>
        pipe(
          () => HttpClient({ baseURL: "http://mock", fetch }).get("/item"),
          ({ data }) => {
            assert.equal(data, "ok");
          }
        )()
      ),
      (fetch) => {
        assert.equal(fetch.mock.callCount(), 2);
      }
    )
  );

  it("keeps the code and the request in the JSON of an error", () =>
    assert.rejects(
      () => HttpClient({ fetch: networkError }).request("http://mock/item"),
      pipe(
        httpErrorToJSON,
        tap(({ code, config }) => {
          assert.equal(code, "ECONNRESET");
          assert.equal(config.url, "http://mock/item");
        }),
        () => true
      )
    ));

  it("httpRequest", () =>
    assert.rejects(() => httpRequest({ url: "http://127.0.0.1:59999" }), {
      code: "ECONNREFUSED",
    }));
});
