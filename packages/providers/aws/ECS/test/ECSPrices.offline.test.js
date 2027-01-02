import { describe, it } from "node:test";
import { forEach, map, objOf, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../ECSPriceLists.js";
import createSpecs from "../ECSSpec.js";

const { FargateCpu, FargateMemory, FargateStorage, FargateWindowsLicense } =
  readPrices("ECS").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const toDependency = (properties) => ({ getProperties: () => properties });

const toDependencies = (properties) => () =>
  pipe(properties, map(toDependency));

const TASK = { cpu: "512", memory: "1024" };

const service = ({ dependencies, ...properties }) => ({
  type: "Service",
  properties: { launchType: "FARGATE", desiredCount: 2, ...properties },
  dependencies: toDependencies({
    cluster: {},
    taskDefinition: TASK,
    ...dependencies,
  }),
});

const serviceOf = (taskDefinition) =>
  service({ desiredCount: 1, dependencies: { taskDefinition } });

const strategyOf = map(objOf("capacityProvider"));

const withStrategy = (providers) =>
  service({
    launchType: undefined,
    capacityProviderStrategy: strategyOf(providers),
  });

const withClusterStrategy = (providers) =>
  service({
    launchType: undefined,
    dependencies: {
      cluster: { defaultCapacityProviderStrategy: strategyOf(providers) },
    },
  });

const twoTasks = [FargateCpu.x86_64 * 730, FargateMemory.x86_64 * 730 * 2];

const ON_FARGATE = [
  service({}),
  withStrategy(["FARGATE"]),
  withClusterStrategy(["FARGATE"]),
];

const ON_EC2 = [
  service({ launchType: "EC2" }),
  service({ launchType: undefined }),
  withStrategy(["my-provider"]),
  service({
    launchType: undefined,
    deploymentController: { type: "EXTERNAL" },
  }),
];

const WINDOWS = {
  cpu: "1024",
  memory: "2048",
  runtimePlatform: { operatingSystemFamily: "WINDOWS_SERVER_2022_CORE" },
};

const taskSet = (scale) => ({
  type: "TaskSet",
  properties: { launchType: "FARGATE", scale },
  dependencies: toDependencies({
    service: { desiredCount: 3 },
    taskDefinition: TASK,
  }),
});

const assertCost = (expected) => (input) =>
  assertPriced({ ...input, expected });

describe("ECSPrices", () => {
  it("Service, for the vCPUs and the memory of its tasks on Fargate", () =>
    pipe(ON_FARGATE, forEach(assertCost(twoTasks))));

  it("is free on EC2, and when its task sets have the tasks", () =>
    pipe(ON_EC2, forEach(assertCost([]))));

  it("does not know the price of Fargate Spot, nor of an unknown task", () => {
    assertMonthly({ ...withStrategy(["FARGATE_SPOT"]), expected: [NaN] });
    assertMonthly({
      ...withStrategy(["FARGATE", "FARGATE_SPOT"]),
      expected: [NaN],
    });
    assertMonthly({
      type: "Service",
      properties: { launchType: "FARGATE", desiredCount: 1 },
      expected: [NaN, NaN],
    });
    assertMonthly({ type: "Service", expected: [NaN] });
  });

  it("reads the units of the sizes, and the platform", () => {
    assertPriced({
      ...serviceOf({
        cpu: "1 vCPU",
        memory: "2 GB",
        runtimePlatform: { cpuArchitecture: "ARM64" },
      }),
      expected: [FargateCpu.arm64 * 730, FargateMemory.arm64 * 730 * 2],
    });
  });

  it("has the license of Windows, for 5 minutes at least", () => {
    assertPriced({
      ...serviceOf(WINDOWS),
      expected: [
        FargateCpu.windows * 730,
        FargateMemory.windows * 730 * 2,
        FargateWindowsLicense * 730,
      ],
    });
    assertMinimum({
      ...serviceOf(WINDOWS),
      expected: [
        FargateCpu.windows / 12,
        FargateMemory.windows / 6,
        FargateWindowsLicense / 12,
      ],
    });
  });

  it("has the storage above 20 GB", () => {
    assertPriced({
      ...serviceOf({
        cpu: "1024",
        memory: "1024",
        ephemeralStorage: { sizeInGiB: 50 },
      }),
      expected: [
        FargateCpu.x86_64 * 730,
        FargateMemory.x86_64 * 730,
        FargateStorage * 730 * 30,
      ],
    });
  });

  it("is billed for 1 minute at least", () => {
    assertMinimum({
      ...service({}),
      expected: [FargateCpu.x86_64 / 60, FargateMemory.x86_64 / 30],
    });
  });

  it("TaskSet, for its part of the tasks, rounded up", () => {
    assertPriced({
      ...taskSet({ unit: "PERCENT", value: 50 }),
      expected: twoTasks,
    });
    assertMonthly({ ...taskSet(undefined), expected: [NaN, NaN] });
  });

  it("Task, as if it never ended", () => {
    assertPriced({
      type: "Task",
      properties: { launchType: "FARGATE" },
      dependencies: toDependencies({ taskDefinition: TASK }),
      expected: [FargateCpu.x86_64 * 365, FargateMemory.x86_64 * 730],
    });
  });

  it("has free resources", () =>
    pipe(
      ["CapacityProvider", "Cluster", "TaskDefinition"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("keeps the prices of Fargate for each platform", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-Fargate-vCPU-Hours:perCPU", unit: "hours" },
        { usage: "EU-Fargate-ARM-GB-Hours", unit: "hours", price: 2 },
        { usage: "EU-Fargate-Windows-GB-Hours", unit: "hours", price: 3 },
        {
          usage: "EU-Fargate-Windows-OS-Hours:perCPU",
          unit: "hours",
          price: 4,
        },
        {
          usage: "EU-Fargate-EphemeralStorage-GB-Hours",
          unit: "GB-Hours",
          price: 5,
        },
      ],
      expected: [
        { path: ["hour", "FargateCpu", "x86_64"], price: 1 },
        { path: ["hour", "FargateMemory", "arm64"], price: 2 },
        { path: ["hour", "FargateMemory", "windows"], price: 3 },
        { path: ["hour", "FargateWindowsLicense"], price: 4 },
        { path: ["hour", "FargateStorage"], price: 5 },
      ],
    });
  });
});
