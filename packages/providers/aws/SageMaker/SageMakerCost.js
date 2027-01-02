// What the endpoints, the notebooks, the apps and the online stores cost
// https://aws.amazon.com/sagemaker/ai/pricing
import {
  all,
  assign,
  flatten,
  eq,
  flatMap,
  get,
  isIn,
  isNotEmpty,
  or,
  pipe,
  sortBy,
  switchCase,
} from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

// The gp2 volume which comes with a notebook without VolumeSizeInGB, and the gp3 one of a space
const DEFAULT_VOLUME = 5;

// cost: cost.costOf(notebookItems)
export const notebookItems = ({
  InstanceType,
  VolumeSizeInGB = DEFAULT_VOLUME,
}) => [
  { name: "instance", hour: ["Notebook", InstanceType] },
  { name: "volume", month: ["NotebookVolume"], quantity: VolumeSizeInGB },
];

// SageMaker takes the first pool as long as AWS has its instances.
const toInstanceType = switchCase(
  pipe(get("InstancePools"), isNotEmpty),
  pipe(get("InstancePools"), sortBy(get("Priority")), get("[0].InstanceType")),
  get("InstanceType")
);

const instanceItem = ({ host, InitialInstanceCount = NaN, ...variant }) => ({
  name: "instances",
  hour: [host, toInstanceType(variant)],
  quantity: InitialInstanceCount,
});

const volumeItem = ({ InitialInstanceCount = NaN, VolumeSizeInGB }) => ({
  name: "volumes",
  month: ["HostVolume"],
  quantity: VolumeSizeInGB * InitialInstanceCount,
});

const instanceItems = switchCase(
  get("VolumeSizeInGB"),
  all([instanceItem, volumeItem]),
  all([instanceItem])
);

const concurrencyItem = ({
  ServerlessConfig: { MemorySizeInMB, ProvisionedConcurrency },
}) => ({
  name: "provisioned concurrency",
  second: ["ProvisionedConcurrency", MemorySizeInMB / 1024],
  quantity: ProvisionedConcurrency,
});

// Without provisioned concurrency, AWS only bills the requests of a serverless variant.
const variantItems = switchCase(
  get("ServerlessConfig.ProvisionedConcurrency"),
  all([concurrencyItem]),
  get("ServerlessConfig"),
  [],
  instanceItems
);

const toHost = switchCase(get("AsyncInferenceConfig"), "AsyncHost", "Host");

const toVariants = ({
  ProductionVariants = [],
  ShadowProductionVariants = [],
}) => pipe([ProductionVariants, ShadowProductionVariants], flatten);

const configItems = (config) =>
  pipe(
    config,
    toVariants,
    flatMap(pipe(assign({ host: () => toHost(config) }), variantItems))
  );

// The endpoint pays for the variants of its configuration.
// cost: cost.costWith(endpointItems)
export const endpointItems = (context) => () =>
  pipe(
    context,
    dependencyProperties("endpointConfig"),
    switchCase(get("ProductionVariants"), configItems, [instanceItem({})])
  );

// What SageMaker starts for the instance type "system"
const SYSTEM_INSTANCES = {
  KernelGateway: "ml.t3.medium",
  RStudioServerPro: "ml.t3.medium",
  TensorBoard: "ml.r5.large",
};

// Without type, the user profile or the domain gives it.
const toAppInstance = pipe(
  all({ AppType: get("AppType"), type: get("ResourceSpec.InstanceType") }),
  switchCase(
    eq(get("type"), "system"),
    ({ AppType }) => pipe(SYSTEM_INSTANCES, get([AppType])),
    get("type")
  )
);

const appItem = (app) => ({
  name: "instance",
  hour: ["App", app.AppType, toAppInstance(app)],
});

// cost: cost.costOf(appItems)
export const appItems = switchCase(
  eq(get("AppType"), "JupyterServer"),
  [],
  eq(get("AppType"), "Canvas"),
  [{ name: "session", hour: ["CanvasSession"] }],
  all([appItem])
);

const toSpaceVolume = get(
  "SpaceSettings.SpaceStorageSettings.EbsStorageSettings.EbsVolumeSizeInGb"
);

const hasVolume = or(
  toSpaceVolume,
  pipe(get("SpaceSettings.AppType"), isIn(["JupyterLab", "CodeEditor"]))
);

// The spaces of the other apps are on the file system of the domain.
// cost: cost.costOf(spaceItems)
export const spaceItems = switchCase(
  hasVolume,
  (space) => [
    {
      name: "volume",
      month: ["SpaceVolume"],
      quantity: toSpaceVolume(space) ?? DEFAULT_VOLUME,
    },
  ],
  []
);

const unitItems = ({
  ThroughputConfig: {
    ProvisionedReadCapacityUnits = NaN,
    ProvisionedWriteCapacityUnits = NaN,
  },
}) => [
  {
    name: "read units",
    hour: ["FeatureReadUnit"],
    quantity: ProvisionedReadCapacityUnits,
  },
  {
    name: "write units",
    hour: ["FeatureWriteUnit"],
    quantity: ProvisionedWriteCapacityUnits,
  },
];

// An in-memory store is billed for 5 GiB at least, and the price is per GB.
const MEMORY_GB = 5.37;

const memoryItem = {
  name: "memory",
  hour: ["FeatureMemory"],
  quantity: MEMORY_GB,
};

// cost: cost.costOf(featureGroupItems)
export const featureGroupItems = switchCase(
  eq(get("ThroughputConfig.ThroughputMode"), "Provisioned"),
  unitItems,
  eq(get("OnlineStoreConfig.StorageType"), "InMemory"),
  [memoryItem],
  []
);
