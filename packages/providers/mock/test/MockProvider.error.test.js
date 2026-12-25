import assert from "node:assert";
import { describe, it } from "node:test";
import { callProp, get, identity, pipe, pluck, tryCatch } from "riocuru";
import { checkSuccess } from "./commands.js";
import { MockProvider } from "../MockProvider.js";
import { MockCloud } from "../MockCloud.js";
import { createMockHttpClient } from "../MockHttpClient.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

describe("MockProvider errors", function () {
  const mockCloud = MockCloud();
  const config = () => ({ mockCloud, createHttpClient: createMockHttpClient });

  it(
    "create 2 resources with the same name",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          stacks: [
            {
              provider: createProvider(MockProvider, {
                name: "mock",
                config,
                createResources: () => [
                  { type: "Ip", group: "Compute", name: "myip" },
                  { type: "Ip", group: "Compute", name: "myip" },
                ],
              }),
            },
          ],
        }),
      }),
      Cli,
      callProp("planQuery", {}),
      checkSuccess
    )
  );
  it(
    "the error of a dependency is reported",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          provider: createProvider(MockProvider, {
            name: "mock",
            config,
            createResources: () => [
              {
                type: "Volume",
                group: "Compute",
                name: "volume1",
                properties: pipe(
                  () => "no size for volume1",
                  Error,
                  (error) => Promise.reject(error)
                ),
              },
              {
                type: "Server",
                group: "Compute",
                name: "web-server",
                dependencies: () => ({ volume: "volume1" }),
                properties: () => ({ diskSizeGb: "20" }),
              },
            ],
          }),
        }),
      }),
      Cli,
      tryCatch(callProp("planQuery", {}), identity),
      get("error.resultQuery.results[0].resultCreate"),
      pluck("error.message"),
      (messages) =>
        assert.deepStrictEqual(messages, [
          "no size for volume1",
          "no size for volume1",
        ])
    )
  );
  it(
    "create 2 providers with the same resource name",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          stacks: [
            {
              provider: createProvider(MockProvider, {
                name: "mock1",
                createResources: () => [
                  { type: "Ip", group: "Compute", name: "myip" },
                ],
                config,
              }),
            },
            {
              provider: createProvider(MockProvider, {
                name: "mock2",
                createResources: () => [
                  { type: "Ip", group: "Compute", name: "myip" },
                ],
                config,
              }),
            },
          ],
        }),
      }),
      Cli,
      callProp("planQuery", {}),
      checkSuccess
    )
  );

  it(
    "empty create plan, non empty destroy plan",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          stacks: [
            {
              provider: createProvider(MockProvider, {
                name: "mock1",
                config,
                mockCloud,
                createResources: () => [
                  {
                    type: "Volume",
                    group: "Compute",
                    name: "volume1",
                    properties: () => ({
                      size: 20_000_000_000,
                    }),
                  },
                  {
                    type: "Server",
                    group: "Compute",
                    name: "web-server",
                    properties: () => ({
                      diskSizeGb: "20",
                      machineType: "e2-micro",
                    }),
                  },
                  { type: "Ip", group: "Compute", name: "myip" },
                ],
              }),
            },
            {
              provider: createProvider(MockProvider, {
                name: "mock2",
                config,
                mockCloud,
                createResources: () => [],
              }),
            },
          ],
        }),
      }),
      Cli,
      callProp("planQuery", {}),
      checkSuccess
    )
  );
});
