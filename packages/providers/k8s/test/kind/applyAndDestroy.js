import assert from "node:assert";
import path from "node:path";
import { callProp, pipe, tap } from "riocuru";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { isEmptyPlan } from "@grucloud/core/qa.js";
import { K8sProvider } from "../../K8sProvider.js";

const programOptions = {
  workingDirectory: path.resolve(import.meta.dirname, "artifacts"),
  noOpen: true,
};

const force = { commandOptions: { force: true } };

const createCli = (createResources) =>
  Cli({
    programOptions,
    createStack: ({ createProvider }) => ({
      provider: createProvider(K8sProvider, {
        createResources,
        config: () => ({}),
      }),
    }),
  });

// Deploys the resources, checks that nothing is left to do, and destroys them.
export const applyAndDestroy = pipe(
  createCli,
  tap(callProp("planApply", force)),
  tap(pipe(callProp("planQuery", {}), isEmptyPlan, assert)),
  tap(callProp("planDestroy", force)),
  callProp("planQuery", {}),
  tap((result) => {
    assert.equal(isEmptyPlan(result), false);
  })
);
