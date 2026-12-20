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
  let config;
  let provider;
  let iamPolicy;
  let serviceAccount;
  const types = ["Policy", "ServiceAccount"];

  const bindingEditor = {
    role: "roles/editor",
    members: ["serviceAccount:grucloud@grucloud-test.iam.gserviceaccount.com"],
  };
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
        serviceAccount: {
          displayName: saName,
        },
      }),
    });
    iamPolicy = provider.iam.makePolicy({
      name: "iam-policy",
      dependencies: { serviceAccount },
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

    return provider.start();
  });

  it.skip("plan", function () {
    const plan = provider.planQuery();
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
  it("iamPolicy apply and destroy", () =>
    pipe(
      () => testPlanDeploy({ provider, types }),
      () => iamPolicy.getLive(),
      tap((live) => {
        assert(
          pipe(
            live,
            get("bindings"),
            find((binding) => isDeepEqual(binding)(bindingEditor))
          )
        );
      }),
      () => testPlanDestroy({ provider, types })
    )());
});
