import assert from "node:assert";
import { GoogleProvider } from "../../GoogleProvider.js";
import {
  callProp,
  filter,
  find,
  get,
  isDeepEqual,
  map,
  pipe,
  prepend,
  tap,
} from "riocuru";
import Chance from "chance";
const chance = Chance();
import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe.skip("GcpIamPolicy", function () {
  const state = {};
  const types = ["Policy", "ServiceAccount"];

  const bindingEditor = {
    role: "roles/editor",
    members: ["serviceAccount:grucloud@grucloud-test.iam.gserviceaccount.com"],
  };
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
        serviceAccount: {
          displayName: saName,
        },
      }),
    });
    state.iamPolicy = state.provider.iam.makePolicy({
      name: "iam-policy",
      dependencies: { serviceAccount: state.serviceAccount },
      properties: ({ dependencies: { serviceAccount } }) => ({
        policy: {
          bindings: [
            {
              role: "roles/editor",
              members: [`serviceAccount:${serviceAccount.live?.email}`],
            },
          ],
        },
      }),
    });

    return state.provider.start();
  });

  it.skip("plan", function () {
    const plan = state.provider.planQuery();
    assert.equal(plan.resultDestroy.length, 0);
    assert.equal(plan.resultCreate.length, 2);
    const planUpdate = plan.resultCreate[1];
    assert.equal(planUpdate.action, "UPDATE");
    assert(planUpdate.config);
    assert(planUpdate.config.policy.etag);
    assert(planUpdate.config.policy.bindings);

    assert(planUpdate.live);
    assert(planUpdate.live.etag);
  });
  it(
    "iamPolicy apply and destroy",
    pipe(
      () => ({ provider: state.provider, types }),
      testPlanDeploy,
      () => state.iamPolicy.getLive(),
      tap((live) => {
        assert(
          pipe(
            live,
            get("bindings"),
            find((binding) => isDeepEqual(binding)(bindingEditor))
          )
        );
      }),
      () => ({ provider: state.provider, types }),
      testPlanDestroy
    )
  );
});
