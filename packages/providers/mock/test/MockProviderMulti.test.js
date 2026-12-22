import { describe, it } from "node:test";
import { callProp } from "riocuru";
import { checkSuccess, command, force } from "./commands.js";
import assert from "node:assert";

import { Cli } from "@grucloud/core/cli/cliCommands.js";

import { MockProvider } from "../MockProvider.js";
import { get, groupBy, pipe, tap } from "riocuru";

const checkProviders = (count) =>
  pipe(
    get("lives"),
    tap(checkSuccess),
    get("results"),
    groupBy("providerName"),
    (providers) => {
      assert.equal(providers.size, count);
    }
  );

describe("MockProviderMulti", function () {
  const providerName1 = "provider1";
  const providerName2 = "provider2";

  it(
    "multi  apply",
    pipe(
      () => ({
        createStack: ({ createProvider }) => ({
          stacks: [
            {
              provider: createProvider(MockProvider, {
                name: providerName1,
                config: () => ({}),
                createResources: () => [
                  {
                    type: "Volume",
                    group: "Compute",
                    name: "volume1",
                    properties: () => ({
                      size: 10_000_000_000,
                    }),
                  },
                ],
              }),
            },
            {
              provider: createProvider(MockProvider, {
                name: providerName2,
                config: () => ({}),
                //TODO
                //dependencies: { provider1 },
                createResources: () => [
                  {
                    type: "Volume",
                    group: "Compute",
                    name: "volume2",
                    properties: () => ({
                      size: 10_000_000_000,
                    }),
                  },
                ],
              }),
            },
          ],
        }),
      }),
      Cli,
      tap(
        pipe(command("list")({ provider: [providerName2] }), checkProviders(1))
      ),
      tap(pipe(force("planQuery"), checkSuccess)),
      tap(force("planApply")),
      tap(pipe(callProp("list", {}), checkProviders(2))),
      force("planDestroy"),
      checkSuccess
    )
  );
});
