import { describe, it } from "node:test";
import { callProp, pipe } from "riocuru";
import { MockProvider } from "../MockProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

describe("MockProviderCornerCase", function () {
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
