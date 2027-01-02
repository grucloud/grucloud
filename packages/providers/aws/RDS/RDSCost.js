// What the databases cost: the instances, and the storage which is provisioned
import {
  all,
  assign,
  eq,
  get,
  isIn,
  or,
  pipe,
  startsWith,
  switchCase,
} from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

const MINIMUM = { minimumSeconds: 600 };

const isNeptune = eq(get("Engine"), "neptune");

// AWS does not tell the minimum of Neptune.
const toInstanceMinimum = switchCase(isNeptune, {}, MINIMUM);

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
    ...toInstanceMinimum(properties),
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

// The storage of these engines is billed by what it contains.
const hasClusterStorage = or(
  pipe(get("Engine", ""), startsWith("aurora")),
  isNeptune
);

const isServerless = eq(get("DBInstanceClass"), "db.serverless");

const toClusterProperties = dependencyProperties("dbCluster");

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

// cost: (context) => pipe(context, cost.costOf(instanceItems(context)))
export const instanceItems = (context) =>
  switchCase(
    isServerless,
    all([serverlessItem(context)]),
    hasClusterStorage,
    all([instanceItem(INSTANCE)]),
    provisionedItems(INSTANCE)
  );

// AWS gives io1 to a Multi-AZ cluster by default, which has no gp2.
const withClusterStorageType = assign({
  StorageType: get("StorageType", "io1"),
});

// An Aurora or Neptune cluster is free, its instances are not. A Multi-AZ cluster has no instance of its own:
// its price includes the ones of its three zones.
export const clusterItems = switchCase(
  get("DBClusterInstanceClass"),
  pipe(
    withClusterStorageType,
    provisionedItems({
      classField: "DBClusterInstanceClass",
      toDeployment: () => "cluster",
    })
  ),
  []
);
