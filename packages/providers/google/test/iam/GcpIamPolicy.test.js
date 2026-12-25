import assert from "node:assert";
import { GoogleProvider } from "../../GoogleProvider.js";
import {
  callProp,
  find,
  get,
  isDeepEqual,
  last,
  pipe,
  prepend,
  tap,
} from "riocuru";
import { randomUUID } from "node:crypto";
import { before, describe, it } from "node:test";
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
    const saName = pipe(randomUUID, callProp("slice", 0, 15), prepend("sa-"))();
    state.provider = GoogleProvider({
      config: () => ({
        projectId: "grucloud-test",
      }),
      createResources: [
        () => [
          {
            type: "ServiceAccount",
            group: "iam",
            properties: () => ({
              accountId: saName,
              serviceAccount: {
                displayName: saName,
              },
            }),
          },
          {
            type: "Policy",
            group: "iam",
            name: "iam-policy",
            properties: () => ({
              policy: {
                bindings: [
                  {
                    role: "roles/editor",
                    members: [
                      `serviceAccount:${saName}@grucloud-test.iam.gserviceaccount.com`,
                    ],
                  },
                ],
              },
            }),
          },
        ],
      ],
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
      () => state.provider.getTargetResources(),
      last,
      callProp("getLive"),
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
