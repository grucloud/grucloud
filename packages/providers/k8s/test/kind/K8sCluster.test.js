import assert from "node:assert";
import path from "node:path";
import { describe, it } from "node:test";
import { assign, callProp, get, pipe, tap } from "riocuru";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { isEmptyPlan } from "@grucloud/core/qa.js";
import { K8sProvider } from "../../K8sProvider.js";
import { createResources } from "../../../../../examples/k8s/tuto1/resources.js";
import makeConfig from "../../../../../examples/k8s/tuto1/config.js";

// Needs a cluster: the current context of ~/.kube/config, for instance a kind cluster.
process.env.DB_URL ??= "postgres://localhost/test";

const workingDirectory = path.resolve(import.meta.dirname, "artifacts");

const createCli = (config) =>
  Cli({
    programOptions: { workingDirectory, noOpen: true },
    createStack: ({ createProvider }) => ({
      provider: createProvider(K8sProvider, { createResources, config }),
    }),
  });

const withImage = (image) =>
  pipe(
    makeConfig,
    assign({
      deployment: ({ deployment }) => ({
        ...deployment,
        container: { name: "nginx", image },
      }),
    })
  );

const force = { commandOptions: { force: true } };
const assertUpToDate = pipe(callProp("planQuery", {}), isEmptyPlan, assert);

const deploy = (config) =>
  pipe(
    () => config,
    createCli,
    tap(callProp("planApply", force)),
    tap(assertUpToDate)
  );

describe("K8s cluster", function () {
  it(
    "apply, change the image and destroy: nothing is left to do after each apply",
    pipe(
      deploy(makeConfig),
      deploy(withImage("nginx:1.27-alpine")),
      tap(callProp("planDestroy", force)),
      callProp("planQuery", {}),
      tap((result) => {
        assert.equal(isEmptyPlan(result), false);
      })
    )
  );
});
