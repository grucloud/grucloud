import assert from "node:assert";
import { describe, it } from "node:test";
import { assign, defaultsDeep, eq, get, pipe, switchCase, tap } from "riocuru";
import { Planner } from "../../Planner.js";

const makeResource = ({ type, dependencies = [] }) => ({
  resource: {
    uri: `aws::${type}::my-${type}`,
    id: `id-${type}`,
    name: `my-${type}`,
    group: "",
    type,
    groupType: type,
    providerName: "aws",
    dependencies,
  },
  action: "DESTROY",
});

const makeSpec = pipe(
  assign({ groupType: get("type"), providerName: () => "aws" }),
  defaultsDeep({ dependsOnTypeDestroy: [] })
);

const routePlan = makeResource({ type: "Route" });
const servicePlan = makeResource({ type: "Service" });
const clusterPlan = makeResource({ type: "Cluster" });

const cannotDestroy = new Error("cannot destroy");

// Destroys the plans and returns when each resource begins and ends.
const destroy = ({ plans, specs, failingType }) =>
  pipe(
    [],
    tap((events) =>
      Planner({
        plans,
        dependsOnType: specs,
        dependsOnInstance: [],
        down: true,
        onStateChange: ({ resource, nextState }) => {
          events.push(`${resource.type} ${nextState}`);
        },
        executor: pipe(
          get("item.resource.type"),
          switchCase(
            eq(failingType),
            () => Promise.reject(cannotDestroy),
            () => new Promise((resolve) => setImmediate(resolve))
          )
        ),
      }).run()
    )
  );

const specs = [
  makeSpec({ type: "Route", destroyAfter: ["Service"] }),
  makeSpec({ type: "Service", dependsOnTypeDestroy: ["Cluster"] }),
  makeSpec({ type: "Cluster" }),
];

describe("Planner destroyAfter", () => {
  it("waits for the resources in destroyAfter", () =>
    pipe(
      { plans: [routePlan, servicePlan], specs },
      destroy,
      tap((events) => {
        assert.deepEqual(events, [
          "Service RUNNING",
          "Service DONE",
          "Route RUNNING",
          "Route DONE",
        ]);
      })
    ));

  it("goes on when a resource in destroyAfter fails", () =>
    pipe(
      {
        plans: [routePlan, servicePlan],
        specs,
        failingType: "Service",
      },
      destroy,
      tap((events) => {
        assert.deepEqual(events, [
          "Service RUNNING",
          "Service ERROR",
          "Route RUNNING",
          "Route DONE",
        ]);
      })
    ));

  it("does not wait when there is nothing to destroy before", () =>
    pipe(
      { plans: [routePlan, clusterPlan], specs },
      destroy,
      tap((events) => {
        assert.deepEqual(events.slice(0, 2), [
          "Route RUNNING",
          "Cluster RUNNING",
        ]);
      })
    ));
});
