import { describe } from "node:test";
import { pipe, get } from "riocuru";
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
        provider: createProvider(MockProvider, { createResources, config }),
        hooks: [() => hook],
      }),
    });
const checkHooks = (result) => {
  assert(result.error);
  assert(result.results[0].error);
};
describe("MockProviderHooks", function () {
  hookScenarios({
    createCli,
    destroyedAfterFailure: false,
    checkDeploy: pipe(get("resultDeploy.resultHooks"), checkHooks),
    checkDestroy: pipe(get("resultDestroy.results.0.resultHooks"), checkHooks),
    runOptions: { onDeployed: true },
    checkRun: (error) => {
      assert(error.results[0].error);
    },
  });
});
