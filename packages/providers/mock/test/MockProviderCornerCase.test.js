import { describe, it } from "node:test";
import assert from "node:assert/strict";
import * as riocuru from "riocuru";
import { callProp, pipe } from "riocuru";
import { MockProvider } from "../MockProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

describe("MockProviderCornerCase", function () {
  it("injects the same provider and Riocuru into both resource factories", function (t) {
    const initial = t.mock.fn(() => []);
    const update = t.mock.fn(() => []);
    return pipe(
      () => ({
        createStack: () => ({
          providerFactory: MockProvider,
          config: () => ({}),
          createResources: initial,
        }),
        createResources: update,
      }),
      Cli,
      callProp("planQuery"),
      function () {
        assert.equal(initial.mock.callCount(), 1);
        assert.equal(update.mock.callCount(), 1);
        const [context] = initial.mock.calls[0].arguments;
        const [override] = update.mock.calls[0].arguments;
        assert.equal(context.provider.type(), "mock");
        assert.equal(override.provider, context.provider);
        assert.equal(context.riocuru, riocuru);
        assert.equal(override.riocuru, riocuru);
      }
    )();
  });

  it(
    "undefined dependencies",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          provider: createProvider(MockProvider, {
            config: () => ({}),
            createResources: () => [
              {
                type: "Server",
                group: "Compute",
                name: "web-server",
                dependencies: () => ({ volume: undefined }),
                properties: () => ({}),
              },
            ],
          }),
        }),
      }),
      Cli,
      callProp("planQuery")
    )
  );

  it(
    "same name, different type",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          provider: createProvider(MockProvider, {
            config: () => ({}),
            createResources: () => [
              {
                type: "Server",
                group: "Compute",
                name: "web-server",
                dependencies: () => ({ volume: undefined }),
                properties: () => ({}),
              },
              {
                type: "Ip",
                group: "Compute",
                name: "web-server",
                properties: () => ({}),
              },
            ],
          }),
        }),
      }),
      Cli,
      callProp("planQuery")
    )
  );
  //TODO
  it.skip(
    "dependency to itself",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          provider: createProvider(MockProvider, {
            config: () => ({}),
            createResources: () => [
              {
                type: "SecurityGroup",
                group: "Compute",
                name: "sg",
                properties: () => ({}),
                dependencies: () => ({
                  securityGroup: "sg",
                }),
              },
            ],
          }),
        }),
      }),
      Cli,
      callProp("planQuery", {})
    )
  );
});
