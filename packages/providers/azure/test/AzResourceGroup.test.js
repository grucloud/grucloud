import assert from "node:assert";
import { pipe, tryCatch } from "riocuru";
import { AzureProvider } from "../AzureProvider.js";
import { ConfigLoader } from "@grucloud/core/cli/ConfigLoader.js";

import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe("AzResourceGroup", function () {
  const rgName = "dev-resource-group";
  const state = {};
  before(function () {
    state.config = tryCatch(
      () => ConfigLoader({ path: "examples/azure" }),
      () => this.skip()
    )();
    state.provider = AzureProvider({
      name: "azure",
      config: state.config,
    });
    state.rg = state.provider.makeResourceGroup({ name: rgName });
  });
  it.skip("az rg apply and destroy", () =>
    pipe(
      () => ({ provider: state.provider }),
      testPlanDeploy,
      () => ({ provider: state.provider }),
      testPlanDestroy
    )());
});
