// What the databases cost: the instances, and the storage which is provisioned
import {
  all,
  applyTo,
  callProp,
  eq,
  get,
  isIn,
  pipe,
  startsWith,
  switchCase,
} from "riocuru";

const MINIMUM = { minimumSeconds: 600 };

const instanceItem =
  ({ toDeployment, classField }) =>
  (properties) => ({
    name: "instance",
    hour: [
      "Database",
      properties.Engine,
      toDeployment(properties),
      properties[classField],
    ],
    ...MINIMUM,
  });

const storageItem =
  ({ toDeployment }) =>
  ({ StorageType = "gp2", AllocatedStorage = NaN, ...others }) => ({
    name: "storage",
    month: ["DatabaseStorage", toDeployment(others), StorageType],
    quantity: AllocatedStorage,
    ...MINIMUM,
  });

const iopsItem =
  ({ toDeployment }) =>
  ({ StorageType, Iops = NaN, ...others }) => ({
    name: "IOPS",
    month: ["DatabaseIops", toDeployment(others), StorageType],
    quantity: Iops,
    ...MINIMUM,
  });

// gp3 includes 3000 IOPS at least.
const isBilledByIops = pipe(get("StorageType"), isIn(["io1", "io2"]));

const provisionedItems = (options) =>
  switchCase(
    isBilledByIops,
    all([instanceItem(options), storageItem(options), iopsItem(options)]),
    all([instanceItem(options), storageItem(options)])
  );

const INSTANCE = {
  classField: "DBInstanceClass",
  toDeployment: switchCase(get("MultiAZ"), "multi", "single"),
};

const isAurora = pipe(get("Engine", ""), startsWith("aurora"));

const isServerless = eq(get("DBInstanceClass"), "db.serverless");

// The cluster is a name when it is not in the infrastructure code.
const toClusterProperties = pipe(
  get("dependencies"),
  applyTo(),
  get("dbCluster"),
  switchCase(get("getProperties"), callProp("getProperties"), {})
);

// The capacity grows with the load: this is the minimum of the cluster.
const serverlessItem =
  (context) =>
  ({ Engine }) => ({
    name: "minimum capacity",
    hour: ["ServerlessCapacity", Engine],
    quantity: pipe(
      context,
      toClusterProperties,
      get("ServerlessV2ScalingConfiguration.MinCapacity", NaN)
    ),
    minimumSeconds: 1,
  });

// The storage of Aurora is billed by what it contains.
// cost: (context) => pipe(context, cost.costOf(instanceItems(context)))
export const instanceItems = (context) =>
  switchCase(
    isServerless,
    all([serverlessItem(context)]),
    isAurora,
    all([instanceItem(INSTANCE)]),
    provisionedItems(INSTANCE)
  );

// An Aurora cluster is free, its instances are not. A Multi-AZ cluster has no instance of its own:
// its price includes the ones of its three zones.
export const clusterItems = switchCase(
  get("DBClusterInstanceClass"),
  provisionedItems({
    classField: "DBClusterInstanceClass",
    toDeployment: () => "cluster",
  }),
  []
);
