import { before, describe, it } from "node:test";
import assert from "node:assert";
import Axios from "axios";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";

import { createStack } from "./MockStack.js";
import { callProp, forEach, get, pipe, tap } from "riocuru";

const BASE_URL = "http://localhost:8089";

const createAxios = pipe(
  get("url"),
  tap(assert),
  joinUrl(BASE_URL),
  (baseURL) => ({
    baseURL,
    headers: { "Content-Type": "application/json" },
  }),
  Axios.create
);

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

describe("MockProvider", function () {
  const { provider } = createStack({
    createProvider: (provider) => provider({ config: () => ({ createAxios }) }),
  });

  before(() => provider.start());

  it("type", function () {
    assert.equal(provider.type(), "mock");
  });

  it(
    "list config",
    pipe(() => provider, callProp("listConfig"), assert)
  );

  it(
    "list resources",
    pipe(
      () => provider,
      callProp("getTargetResources"),
      tap(assert),
      forEach((resource) => {
        displayResource({ resource });
      })
    )
  );
});
