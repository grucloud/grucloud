import assert from "node:assert";

import { MockClient } from "../MockClient.js";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { createAxiosMock } from "../MockAxios.js";
import { MockCloud } from "../MockCloud.js";

describe("MockClient", function () {
  const BASE_URL = "http://localhost:8089";
  const url = `/server`;
  const config = { mockCloud: MockCloud(), createAxios: createAxiosMock };

  const spec = createSpec({ config })({
    type: "Server",
  });
  const mockClient = MockClient({ spec, url, config });

  it("regex", async function () {
    const r = new RegExp(/^\/.+/);
    assert(!r.test("http://ggg/"));
    assert(r.test("/123"));
  });
  it("list", async function () {
    const items = await mockClient.getList();
    assert(items);
  });
  it("get by id", async function () {
    const result = await mockClient.getById({ id: "asdfg" });
    assert(!result);
  });
  it("create", async function () {
    const { id } = await mockClient.create({
      name: "ciccio",
      payload: { name: "ciccio" },
    });

    {
      const items = await mockClient.getList();
      assert.equal(items.length, 2);
    }
    {
      const data = await mockClient.getById({ id });
      assert(data.id);
      assert.equal(data.id, id);
    }
    {
      await mockClient.destroy({ id });
    }
  });
});
