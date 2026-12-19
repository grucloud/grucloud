import assert from "node:assert";
import { MockProvider } from "../MockProvider.js";
import { MockCloud } from "../MockCloud.js";
import { createAxiosMock } from "../MockAxios.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

describe("MockProvider errors", async function () {
  const mockCloud = MockCloud();
  const config = () => ({ mockCloud, createAxios: createAxiosMock });
  after(async () => {});

  it("create 2 resources with the same name", async function () {
    const cli = await Cli({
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
    });

    const result = await cli.planQuery({});
    assert(!result.error);
  });
  it("create 2 providers with the same resource name", async function () {
    const cli = await Cli({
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
    });

    const result = await cli.planQuery({});

    assert(!result.error);
  });

  it("empty create plan, non empty destroy plan", async function () {
    const cli = await Cli({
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
    });

    const result = await cli.planQuery({});

    assert(!result.error);
  });
});
