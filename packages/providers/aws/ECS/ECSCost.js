// What the tasks on Fargate cost. The ones on EC2 are free, as AWS bills their instances.
// https://aws.amazon.com/fargate/pricing
import {
  all,
  assign,
  eq,
  every,
  get,
  gt,
  map,
  pipe,
  pluck,
  set,
  some,
  startsWith,
  switchCase,
} from "riocuru";
import { dependencyProperties } from "../AwsCost.js";
import { parseTaskSize } from "../AwsTaskSize.js";

// Included in each task
const FREE_STORAGE = 20;

const isWindows = pipe(
  get("runtimePlatform.operatingSystemFamily", "LINUX"),
  startsWith("WINDOWS")
);

const toPlatform = switchCase(
  isWindows,
  "windows",
  eq(get("runtimePlatform.cpuArchitecture"), "ARM64"),
  "arm64",
  "x86_64"
);

const toMinimumSeconds = switchCase(isWindows, 300, 60);

const cpuItem = ({ platform, vcpus }) => ({
  name: "vCPUs",
  hour: ["FargateCpu", platform],
  quantity: vcpus,
});

const memoryItem = ({ platform, gigabytes }) => ({
  name: "memory",
  hour: ["FargateMemory", platform],
  quantity: gigabytes,
});

const licenseItem = ({ vcpus }) => ({
  name: "Windows",
  hour: ["FargateWindowsLicense"],
  quantity: vcpus,
});

const storageItem = ({ storage }) => ({
  name: "storage",
  hour: ["FargateStorage"],
  quantity: storage - FREE_STORAGE,
});

const taskItems = switchCase(
  isWindows,
  all([cpuItem, memoryItem, licenseItem]),
  gt(get("storage"), FREE_STORAGE),
  all([cpuItem, memoryItem, storageItem]),
  all([cpuItem, memoryItem])
);

// Without task definition, its size is not known.
const fargateItems = ({ taskDefinition = {}, count }) =>
  pipe(
    taskDefinition,
    assign({
      platform: toPlatform,
      vcpus: pipe(get("cpu"), parseTaskSize),
      gigabytes: pipe(get("memory"), parseTaskSize),
      storage: get("ephemeralStorage.sizeInGiB", FREE_STORAGE),
    }),
    taskItems,
    map(
      assign({
        quantity: ({ quantity }) => quantity * count,
        minimumSeconds: () => toMinimumSeconds(taskDefinition),
      })
    )
  );

const UNKNOWN = [{ name: "tasks", hour: ["Unknown"] }];

const toProviders = pipe(get("strategy"), pluck("capacityProvider"));

// Fargate Spot has no fixed price.
const strategyItems = switchCase(
  pipe(toProviders, every(eq("FARGATE"))),
  fargateItems,
  pipe(toProviders, some(startsWith("FARGATE"))),
  UNKNOWN,
  []
);

// Without launch type nor strategy, the cluster gives its own strategy, and the tasks are on EC2 without it.
const launchItems = switchCase(
  eq(get("launchType"), "FARGATE"),
  fargateItems,
  get("launchType"),
  [],
  get("capacityProviderStrategy[0]"),
  pipe(assign({ strategy: get("capacityProviderStrategy") }), strategyItems),
  get("cluster.defaultCapacityProviderStrategy[0]"),
  pipe(
    assign({ strategy: get("cluster.defaultCapacityProviderStrategy") }),
    strategyItems
  ),
  get("cluster"),
  [],
  UNKNOWN
);

const toCluster = dependencyProperties("cluster");

const toTaskDefinition = dependencyProperties("taskDefinition");

const withDependencies = (context) =>
  assign({
    cluster: () => toCluster(context),
    taskDefinition: () => toTaskDefinition(context),
  });

// The task sets have the tasks of a service with an external controller.
// cost: cost.costWith(serviceItems)
export const serviceItems = (context) =>
  switchCase(
    eq(get("deploymentController.type"), "EXTERNAL"),
    [],
    pipe(
      assign({ count: get("desiredCount", NaN) }),
      withDependencies(context),
      launchItems
    )
  );

const toServiceCount = pipe(
  dependencyProperties("service"),
  get("desiredCount", NaN)
);

// AWS rounds the number of tasks up.
// cost: cost.costWith(taskSetItems)
export const taskSetItems = (context) =>
  pipe(
    assign({
      count: ({ scale: { value = NaN } = {} }) =>
        Math.ceil((toServiceCount(context) * value) / 100),
    }),
    withDependencies(context),
    launchItems
  );

// As if the task never ended
// cost: cost.costWith(singleTaskItems)
export const singleTaskItems = (context) =>
  pipe(set("count", 1), withDependencies(context), launchItems);
