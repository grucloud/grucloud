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
  let cli;
  let config;
  let provider;
  let iamBindingServiceAccount;
  let serviceAccount;
  const types = ["Binding"];
  const roleEditor = "roles/editor";

  before(function () {
    provider = GoogleProvider({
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
    serviceAccount = provider.iam.makeServiceAccount({
      name: saName,
      properties: () => ({
        accountId: saName,
      }),
    });
    iamBindingServiceAccount = provider.iam.makeBinding({
      name: roleEditor,
      dependencies: { serviceAccounts: [serviceAccount] },
      properties: ({}) => ({}),
    });

    return provider.start();
  });
  it("iamBinding apply and destroy", () =>
    pipe(
      () =>
        Cli({
          createStack: () => ({ provider }),
        }),
      callProp("planApply", {
        commandOptions: { force: true },
      }),
      () => iamBindingServiceAccount.getLive(),
      tap((live) => {
        assert(live.members);
        assert(live.role);
      }),
      // A new provider with the same binding plans an update.
      () => {
        const provider = GoogleProvider({
          config: () => ({
            projectId: "grucloud-test",
          }),
        });
        return pipe(
          () =>
            Cli({
              createStack: () => ({ provider }),
            }),
          tap(() => {
            const saName = pipe(
              chance,
              callProp("guid"),
              callProp("slice", 0, 15),
              prepend("sa-")
            );
            const serviceAccount = provider.iam.makeServiceAccount({
              name: saName,
              properties: () => ({
                accountId: saName,
              }),
            });
            provider.iam.makeBinding({
              name: roleEditor,
              dependencies: { serviceAccounts: [serviceAccount] },
              properties: ({}) => ({}),
            });
          }),
          callProp("planQuery", {
            commandOptions: { force: true },
          })
        )();
      },
      tap(({ error, resultQuery }) => {
        assert(!error, "planQuery failed");
        const plan = resultQuery.results[0];
        assert.equal(plan.resultDestroy.length, 0);
        assert.equal(plan.resultCreate.length, 2);
        const planCreate = plan.resultCreate[0];
        assert.equal(planCreate.action, "UPDATE");
      }),
      () => testPlanDestroy({ provider, types })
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
          const resultCreate = error.error.resultDeploy.results[0].resultCreate;
          assert.equal(resultCreate.results[0].error.Status, 400);
          assert.equal(
            resultCreate.results[0].error.Output.error.status,
            "INVALID_ARGUMENT"
          );
        }
      )
    )();
  });
});
