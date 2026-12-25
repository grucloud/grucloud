import { describe, it } from "node:test";
import assert from "node:assert";
import { get, objOf, pipe, tap } from "riocuru";
import { MockClient } from "../MockClient.js";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { createMockHttpClient } from "../MockHttpClient.js";
import { MockCloud } from "../MockCloud.js";

describe("MockClient", function () {
  const config = {
    mockCloud: MockCloud(),
    createHttpClient: createMockHttpClient,
  };
  const spec = createSpec({ config })({ type: "Server" });
  const mockClient = MockClient({ spec, url: "/server", config });

  it("regex", () => {
    assert(!/^\/.+/.test("http://ggg/"));
    assert(/^\/.+/.test("/123"));
  });
  it(
    "list",
    pipe(() => mockClient.getList(), assert)
  );
  it(
    "get by id",
    pipe(
      () => ({ id: "asdfg" }),
      mockClient.getById,
      (result) => {
        assert(!result);
      }
    )
  );
  it(
    "create",
    pipe(
      () => ({ name: "ciccio", payload: { name: "ciccio" } }),
      mockClient.create,
      get("id"),
      tap(
        pipe(
          () => mockClient.getList(),
          (items) => {
            assert.equal(items.length, 2);
          }
        )
      ),
      tap((id) =>
        pipe({ id }, mockClient.getById, (data) => {
          assert(data.id);
          assert.equal(data.id, id);
        })
      ),
      objOf("id"),
      mockClient.destroy
    )
  );
});
