import { callProp, pipe, tap } from "riocuru";
import assert from "node:assert";
import { before, describe, it } from "node:test";
import { GoogleProvider } from "../GoogleProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

import { testPlanDeploy } from "@grucloud/core/E2ETestUtils.js";

describe.skip("GcpServiceAccount", function () {
  const types = ["ServiceAccount"];
  const serviceAccountName = "sa-test";
  const serviceAccountDisplayName = "Sa Display Name";
  const state = {};

  before(function () {
    state.provider = GoogleProvider({
      name: "google",
      config: () => ({
        projectId: "grucloud-test",
      }),
      createResources: [
        () => [
          {
            type: "ServiceAccount",
            group: "iam",
            properties: () => ({
              accountId: serviceAccountName,
              serviceAccount: {
                displayName: serviceAccountDisplayName,
              },
            }),
          },
        ],
      ],
    });
  });

  it(
    "serviceAccount apply and destroy",
    pipe(
      () => ({
        provider: state.provider,
        types,
        planResult: { create: 1, destroy: 0 },
      }),
      testPlanDeploy,
      () =>
        state.provider
          .resources()
          .iam.ServiceAccount[serviceAccountName].getLive(),
      tap((serviceAccountLive) => {
        assert(serviceAccountLive);
      }),
      () => ({
        createStack: () => ({
          provider: GoogleProvider({
            config: () => ({
              projectId: "grucloud-test",
            }),
          }),
        }),
      }),
      Cli,
      callProp("planDestroy", {
        commandOptions: { force: true, types },
      }),
      tap((result) => {
        assert(!result.error, "destroyAll failed");
      }),
      () => ({
        createStack: () => ({ provider: state.provider }),
      }),
      Cli,
      callProp("planDestroy", {
        commandOptions: { force: true, types, all: false },
      }),
      tap((result) => {
        assert(!result.error, "destroyAll failed");
      })
    )
  );
});
