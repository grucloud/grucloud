import { callProp, pipe, prepend, tap, tryCatch } from "riocuru";
import assert from "node:assert";
import { GoogleProvider } from "../../GoogleProvider.js";
import Chance from "chance";
const chance = Chance();
import { Cli } from "@grucloud/core/cli/cliCommands.js";

import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe.skip("GcpIamBinding", function () {
  const state = {};
  const types = ["Binding"];
  const roleEditor = "roles/editor";

  const addSaAndBinding = (provider) =>
    pipe(
      () => chance,
      callProp("guid"),
      callProp("slice", 0, 15),
      prepend("sa-"),
      (saName) =>
        provider.iam.makeServiceAccount({
          name: saName,
          properties: () => ({
            accountId: saName,
          }),
        }),
      (serviceAccount) =>
        provider.iam.makeBinding({
          name: roleEditor,
          dependencies: { serviceAccounts: [serviceAccount] },
          properties: ({}) => ({}),
        })
    )();

  before(function () {
    state.provider = GoogleProvider({
      config: () => ({
        projectId: "grucloud-test",
      }),
    });

    const saName = pipe(
      chance,
      callProp("guid"),
      callProp("slice", 0, 15),
      prepend("sa-")
    );
    state.serviceAccount = state.provider.iam.makeServiceAccount({
      name: saName,
      properties: () => ({
        accountId: saName,
      }),
    });
    state.iamBindingServiceAccount = state.provider.iam.makeBinding({
      name: roleEditor,
      dependencies: { serviceAccounts: [state.serviceAccount] },
      properties: ({}) => ({}),
    });

    return state.provider.start();
  });
  it("iamBinding apply and destroy", () =>
    pipe(
      () =>
        Cli({
          createStack: () => ({ provider: state.provider }),
        }),
      callProp("planApply", {
        commandOptions: { force: true },
      }),
      () => state.iamBindingServiceAccount.getLive(),
      tap((live) => {
        assert(live.members);
        assert(live.role);
      }),
      // A new provider with the same binding plans an update.
      () =>
        pipe(
          () =>
            GoogleProvider({
              config: () => ({
                projectId: "grucloud-test",
              }),
            }),
          (provider) =>
            pipe(
              () =>
                Cli({
                  createStack: () => ({ provider }),
                }),
              tap(() => addSaAndBinding(provider)),
              callProp("planQuery", {
                commandOptions: { force: true },
              })
            )()
        )(),
      tap(({ error, resultQuery }) => {
        assert(!error, "planQuery failed");
        assert.equal(resultQuery.results[0].resultDestroy.length, 0);
        assert.equal(resultQuery.results[0].resultCreate.length, 2);
        assert.equal(resultQuery.results[0].resultCreate[0].action, "UPDATE");
      }),
      () => testPlanDestroy({ provider: state.provider, types })
    )());

  it("iamBindingEmail", function () {
    const provider = GoogleProvider({
      config: () => ({
        projectId: "grucloud-test",
      }),
    });
    const email = "user:joe@gmail.com";
    return pipe(
      () =>
        Cli({
          createStack: () => ({ provider }),
        }),
      tap(() => {
        provider.iam.makeBinding({
          name: roleEditor,
          properties: ({}) => ({ members: [email] }),
        });
      }),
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
