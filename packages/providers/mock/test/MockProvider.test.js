import assert from "node:assert";
import Axios from "axios";
import urljoin from "url-join";

import { createStack } from "./MockStack.js";
import { forEach, get, pipe, tap } from "riocuru";

const BASE_URL = "http://localhost:8089";

const createAxios = ({ url }) => {
  assert(url);
  return Axios.create({
    baseURL: urljoin(BASE_URL, url),
    headers: { "Content-Type": "application/json" },
  });
};

const displayResource = ({ resource, depth = 0 }) =>
  pipe(
    resource,
    tap((resource) => {
      console.log("  ".repeat(depth), resource.toJSON?.());
    }),
    get("dependencies", []),
    forEach((dependency) => {
      displayResource({ resource: dependency, depth: depth + 1 });
    })
  );

describe("MockProvider", async function () {
  const { provider } = createStack({
    createProvider: (provider) => provider({ config: () => ({ createAxios }) }),
  });

  before(() => provider.start());

  it("type", async function () {
    assert.equal(provider.type(), "mock");
  });

  it("list config", async function () {
    const configs = provider.listConfig();
    assert(configs);
  });

  it("list resources", async function () {
    const resources = provider.getTargetResources();
    assert(resources);
    pipe(
      resources,
      forEach((resource) => {
        displayResource({ resource });
      })
    );
  });
});
