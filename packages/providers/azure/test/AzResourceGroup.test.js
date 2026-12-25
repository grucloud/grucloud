import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { AzureProvider } from "../AzureProvider.js";

import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe("AzResourceGroup", function () {
  const createResources = () => [
    {
      group: "Resources",
      type: "ResourceGroup",
      properties: () => ({ name: "dev-resource-group" }),
    },
  ];
  const provider = AzureProvider({
    config: () => ({ location: process.env.AZURE_LOCATION }),
    createResources: [createResources],
  });

  it.skip(
    "az rg apply and destroy",
    pipe(
      () => ({ provider }),
      testPlanDeploy,
      () => ({ provider }),
      testPlanDestroy
    )
  );
});
