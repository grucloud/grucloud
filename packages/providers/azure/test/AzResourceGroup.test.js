import assert from "node:assert";
import { AzureProvider } from "../AzureProvider.js";
import { ConfigLoader } from "@grucloud/core/cli/ConfigLoader.js";

import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe("AzResourceGroup", async function () {
  let config;
  const rgName = "dev-resource-group";
  let provider;
  let rg;
  before(async function () {
    try {
      config = ConfigLoader({ path: "examples/azure" });
    } catch (error) {
      this.skip();
    }
    provider = AzureProvider({
      name: "azure",
      config,
    });
    rg = provider.makeResourceGroup({ name: rgName });
  });
  after(async () => {});
  it.skip("az rg apply and destroy", async function () {
    await testPlanDeploy({ provider });
    await testPlanDestroy({ provider });
  });
});
