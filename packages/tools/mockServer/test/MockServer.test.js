import assert from "node:assert";
import { MockServer } from "../MockServer.js";
import Axios from "axios";
import { first, get, map, pipe, prepend, tap, tryCatch } from "riocuru";

import { portDefault } from "../MockServer.js";
assert(portDefault);

describe("MockServer", function () {
  const routes = ["/compute/", "/address/"];
  const mockServer = MockServer({ portDefault, routes });
  const axios = Axios.create({ baseURL: `http://localhost:${portDefault}` });

  before(() =>
    pipe(
      () => mockServer.stop(),
      () => mockServer.start()
    )()
  );

  after(() => mockServer.stop());
  it("get 404 ", () =>
    pipe(
      routes,
      map((route) =>
        tryCatch(
          pipe(
            () => `${route}/aaaaaaaaa`,
            axios.get,
            () => {
              assert(false);
            }
          ),
          (error) => {
            assert.equal(error.response.status, 404);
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
          (route) => axios.post(route, {}),
          tap((result) => {
            assert.equal(result.status, 200);
            assert(result.data.id);
          }),
          get("data.id"),
          (id) =>
            pipe(
              id,
              prepend(`${route}/`),
              axios.get,
              (result) => {
                assert.equal(result.status, 200);
                assert(result.data.id);
              },
              // Get All
              () => axios.get(route),
              tap((result) => {
                assert.equal(result.status, 200);
                assert(result.data);
              }),
              get("data"),
              first,
              get("id"),
              // Delete
              prepend(`${route}/`),
              axios.delete,
              tap((result) => {
                assert.equal(result.status, 200);
              }),
              // Delete again
              () =>
                pipe(
                  id,
                  tryCatch(
                    pipe(
                      prepend(`${route}/`),
                      axios.delete,
                      () => {
                        assert(false);
                      }
                    ),
                    (error) => {
                      assert.equal(error.response.status, 404);
                    }
                  )
                )
            )
        )
      )
    ));
});
