import { describe } from "node:test";
import assert from "node:assert";

import { createResources } from "./MockStack.js";
import { MockProvider } from "../MockProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { hookScenarios } from "./hookScenarios.js";
const createCli =
  (config = () => ({})) =>
  (hook) =>
    Cli({
      createStack: ({ createProvider }) => ({
        provider: createProvider(MockProvider, {
          name: "mock1",
          createResources,
          config,
        }),
        hookGlobal: () => hook,
      }),
    });
const createSuccessCli = (hook) =>
  Cli({
    createStack: () => ({
      stacks: [
        { provider: MockProvider({ config: () => ({}), createResources }) },
      ],
      hookGlobal: () => hook,
    }),
  });
const checkHook = ({ resultHook }) => {
  assert(resultHook.error);
};
describe("MockProviderHooksGlobal", function () {
  hookScenarios({
    createCli,
    createSuccessCli,
    destroyedAfterFailure: true,
    checkDeploy: checkHook,
    checkDestroy: checkHook,
    runOptions: { onDeployedGlobal: true },
  });
});
