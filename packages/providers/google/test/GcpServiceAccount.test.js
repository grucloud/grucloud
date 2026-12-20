import { pipe, tap } from "riocuru";
import assert from "node:assert";
import { GoogleProvider } from "../GoogleProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe.skip("GcpServiceAccount", function () {
  const types = ["ServiceAccount"];
  const serviceAccountName = "sa-test";
  const serviceAccountDisplayName = "Sa Display Name";
  let config;
  let provider;
  let serviceAccount;

  before(function () {
    provider = GoogleProvider({
      name: "google",
      config: () => ({
        projectId: "grucloud-test",
      }),
    });

    serviceAccount = provider.iam.makeServiceAccount({
      name: serviceAccountName,
      properties: () => ({
        serviceAccount: {
          displayName: serviceAccountDisplayName,
        },
      }),
    });
  });

  it("serviceAccount apply and destroy", () =>
    pipe(
      () =>
        testPlanDeploy({
          provider,
          types,
          planResult: { create: 1, destroy: 0 },
        }),
      () => serviceAccount.getLive(),
      tap((serviceAccountLive) => {
        assert(serviceAccountLive);
      }),
      () =>
        Cli({
          createStack: () => ({
            provider: GoogleProvider({
              config: () => ({
                projectId: "grucloud-test",
              }),
            }),
          }),
        }),
      (cli) =>
        cli.planDestroy({
          commandOptions: { force: true, types },
        }),
      tap((result) => {
        assert(!result.error, "destroyAll failed");
      }),
      () =>
        Cli({
          createStack: () => ({ provider }),
        }),
      (cli) =>
        cli.planDestroy({
          commandOptions: { force: true, types, all: false },
        }),
      tap((result) => {
        assert(!result.error, "destroyAll failed");
      })
    )());
});
