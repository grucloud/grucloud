import assert from "node:assert";
import { pipe, tryCatch } from "riocuru";
import { AzureProvider } from "../AzureProvider.js";
import { ConfigLoader } from "@grucloud/core/cli/ConfigLoader.js";

import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe("AzResourceGroup", function () {
  let config;
  const rgName = "dev-resource-group";
  let provider;
  let rg;
  before(function () {
    config = tryCatch(
      () => ConfigLoader({ path: "examples/azure" }),
      () => this.skip()
    )();
    provider = AzureProvider({
      name: "azure",
      config,
    });
    rg = provider.makeResourceGroup({ name: rgName });
  });
  it.skip("az rg apply and destroy", () =>
    pipe(
      () => testPlanDeploy({ provider }),
      () => testPlanDestroy({ provider })
    )());
});
