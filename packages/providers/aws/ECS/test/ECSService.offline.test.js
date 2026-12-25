import assert from "node:assert";
import { describe, it } from "node:test";
import { all, defaultsDeep, eq, find, get, or, pipe } from "riocuru";
import ECSSpec from "../ECSSpec.js";

const target = {
  serviceName: "service-nginx",
  cluster: "arn:cluster",
  desiredCount: 1,
  deploymentConfiguration: {
    deploymentCircuitBreaker: { enable: false, rollback: false },
    maximumPercent: 200,
    minimumHealthyPercent: 100,
  },
  tags: [{ key: "mykey", value: "value" }],
};

// What AWS adds to a new service
const live = pipe(
  {
    clusterArn: "arn:cluster",
    healthCheckGracePeriodSeconds: 0,
    availabilityZoneRebalancing: "DISABLED",
    deploymentConfiguration: { strategy: "ROLLING", bakeTimeInMinutes: 0 },
  },
  defaultsDeep(target)
);

const spec = pipe(ECSSpec(), find(eq(get("type"), "Service")));

const compareService = pipe(
  defaultsDeep(target),
  (target) => ({ ...spec, live, target }),
  spec.compare,
  all({
    hasUpdate: pipe(or(get("hasDataDiff"), get("hasTagsDiff")), Boolean),
    liveDiff: get("liveDiff"),
  })
);

const generateCode = spec.filterLive({ lives: [], providerConfig: {} });

// What AWS returns for a service with the given deployment configuration
const createLive = ({ thresholdConfiguration, ...others }) => ({
  serviceName: "service-nginx",
  healthCheckGracePeriodSeconds: 0,
  deploymentConfiguration: {
    bakeTimeInMinutes: 0,
    deploymentCircuitBreaker: {
      enable: false,
      resetOnHealthyTask: true,
      rollback: false,
      thresholdConfiguration,
    },
    maximumPercent: 200,
    strategy: "ROLLING",
  },
  ...others,
});

const assertDeepEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("ECSService", () => {
  it("a second apply has nothing to update", () =>
    pipe({}, compareService, get("hasUpdate"), assertDeepEqual(false)));

  it("only the change of the user is updated", () =>
    pipe(
      { desiredCount: 2 },
      compareService,
      assertDeepEqual({
        hasUpdate: true,
        liveDiff: { updated: { desiredCount: 2 } },
      })
    ));

  it("the values set by AWS are not in the generated code", () =>
    pipe(
      { thresholdConfiguration: { type: "BOUNDED_PERCENT", value: 50 } },
      createLive,
      generateCode,
      assertDeepEqual({
        serviceName: "service-nginx",
        deploymentConfiguration: {
          deploymentCircuitBreaker: { enable: false, rollback: false },
          maximumPercent: 200,
        },
      })
    ));

  it("the values of the user are, with the whole threshold", () =>
    pipe(
      {
        thresholdConfiguration: { type: "BOUNDED_PERCENT", value: 30 },
        healthCheckGracePeriodSeconds: 60,
      },
      createLive,
      generateCode,
      assertDeepEqual({
        serviceName: "service-nginx",
        healthCheckGracePeriodSeconds: 60,
        deploymentConfiguration: {
          deploymentCircuitBreaker: {
            enable: false,
            rollback: false,
            thresholdConfiguration: { type: "BOUNDED_PERCENT", value: 30 },
          },
          maximumPercent: 200,
        },
      })
    ));
});
