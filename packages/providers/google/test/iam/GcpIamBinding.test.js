import { callProp, pipe, prepend, tap, tryCatch } from "riocuru";
import assert from "node:assert";
import { GoogleProvider } from "../../GoogleProvider.js";
import { randomUUID } from "node:crypto";
import { before, describe, it } from "node:test";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

import { testPlanDestroy } from "@grucloud/core/E2ETestUtils.js";

describe.skip("GcpIamBinding", function () {
  const state = {};
  const types = ["Binding"];
  const roleEditor = "roles/editor";

  const createSaName = pipe(
    randomUUID,
    callProp("slice", 0, 15),
    prepend("sa-")
  );

  const createResourcesOf = (saName) => () =>
    [
      {
        type: "ServiceAccount",
        group: "iam",
        properties: () => ({ accountId: saName }),
      },
      {
        type: "Binding",
        group: "iam",
        properties: () => ({ role: roleEditor }),
        dependencies: () => ({ serviceAccounts: [saName] }),
      },
    ];

  // Each provider has its own service account, with the same role.
  const createProvider = pipe(
    createSaName,
    createResourcesOf,
    (createResources) => ({
      config: () => ({
        projectId: "grucloud-test",
      }),
      createResources: [createResources],
    }),
    GoogleProvider
  );

  before(
    pipe(
      createProvider,
      tap((provider) => {
        state.provider = provider;
      }),
      callProp("start")
    )
  );

  it(
    "iamBinding apply and destroy",
    pipe(
      () => ({
        createStack: () => ({ provider: state.provider }),
      }),
      Cli,
      callProp("planApply", {
        commandOptions: { force: true },
      }),
      () => state.provider.resources().iam.Binding[roleEditor].getLive(),
      tap((live) => {
        assert(live.members);
        assert(live.role);
      }),
      // A new provider with the same binding plans an update.
      pipe(createProvider, (provider) =>
        pipe(
          () => ({
            createStack: () => ({ provider }),
          }),
          Cli,
          callProp("planQuery", {
            commandOptions: { force: true },
          })
        )()
      ),
      tap(({ error, resultQuery }) => {
        assert(!error, "planQuery failed");
        assert.equal(resultQuery.results[0].resultDestroy.length, 0);
        assert.equal(resultQuery.results[0].resultCreate.length, 2);
        assert.equal(resultQuery.results[0].resultCreate[0].action, "UPDATE");
      }),
      () => ({ provider: state.provider, types }),
      testPlanDestroy
    )
  );

  it("iamBindingEmail", function () {
    const email = "user:joe@gmail.com";
    const provider = GoogleProvider({
      config: () => ({
        projectId: "grucloud-test",
      }),
      createResources: [
        () => [
          {
            type: "Binding",
            group: "iam",
            properties: () => ({ role: roleEditor, members: [email] }),
          },
        ],
      ],
    });
    return pipe(
      () => ({
        createStack: () => ({ provider }),
      }),
      Cli,
      tryCatch(
        callProp("planApply", {
          commandOptions: { force: true },
        }),
        (error) => {
          assert.equal(
            error.error.resultDeploy.results[0].resultCreate.results[0].error
              .Status,
            400
          );
          assert.equal(
            error.error.resultDeploy.results[0].resultCreate.results[0].error
              .Output.error.status,
            "INVALID_ARGUMENT"
          );
        }
      )
    )();
  });
});
