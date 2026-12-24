import { before, describe, it } from "node:test";
import assert from "node:assert";
import HttpClient from "@grucloud/core/HttpClient.js";
import { createLives } from "@grucloud/core/Lives.js";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";

import { createStack } from "./MockStack.js";
import { callProp, forEach, get, objOf, pipe, tap } from "riocuru";

const BASE_URL = "http://localhost:8089";

const createHttpClient = pipe(
  get("url"),
  tap(assert),
  joinUrl(BASE_URL),
  objOf("baseURL"),
  HttpClient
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
    createProvider: (provider) =>
      provider({ config: () => ({ createHttpClient }) }),
  });

  before(() => provider.start());

  it("type", function () {
    assert.equal(provider.type(), "mock");
  });

  it(
    "lives follows setLives",
    pipe(
      createLives,
      tap(provider.setLives),
      tap((lives) => {
        assert.equal(provider.lives, lives);
      })
    )
  );

  it(
    "config follows makeConfig",
    pipe(
      () => ({ token: "before" }),
      (session) =>
        pipe(
          () => ({
            createProvider: (provider) =>
              provider({
                config: () => ({ createHttpClient, token: session.token }),
              }),
          }),
          createStack,
          get("provider"),
          tap(({ config }) => {
            assert.equal(config.token, "before");
            session.token = "after";
          }),
          tap(({ config }) => {
            assert.equal(config.token, "after");
          })
        )()
    )
  );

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
