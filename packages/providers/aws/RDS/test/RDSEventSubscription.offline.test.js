import assert from "node:assert";
import { describe, it } from "node:test";
import {
  all,
  forEach,
  get,
  identity,
  map,
  objOf,
  pick,
  pipe,
  set,
} from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { createLives } from "@grucloud/core/Lives.js";
import { createCost } from "../../AwsCost.js";
import { RDSEventSubscription } from "../RDSEventSubscription.js";

const {
  configDefault,
  dependencies,
  filterLive,
  findId,
  findName,
  getList,
  isOurMinion,
} = RDSEventSubscription({ compare: identity, cost: createCost() });

const config = {
  ...configProviderDefault,
  providerName: "aws",
  projectName: "test",
  stage: "dev",
};

const cluster = {
  id: "my-cluster",
  live: { DBClusterIdentifier: "my-cluster" },
};
const instance = {
  id: "arn:aws:rds:us-east-1:123456789012:db:my-instance",
  live: { DBInstanceIdentifier: "my-instance" },
};
const other = {
  id: "arn:aws:rds:us-east-1:123456789012:db:other",
  live: { DBInstanceIdentifier: "other" },
};

const withProvider = map(set("providerName", "aws"));

const lives = createLives();
lives.addResources({
  groupType: "RDS::DBCluster",
  resources: withProvider([cluster]),
});
lives.addResources({
  groupType: "RDS::DBInstance",
  resources: withProvider([instance, other]),
});

const projectTags = [
  { Key: "gc-created-by-provider", Value: "aws" },
  { Key: "gc-managed-by", Value: "grucloud" },
  { Key: "gc-project-name", Value: "test" },
  { Key: "gc-stage", Value: "dev" },
];

const endpoint = () => ({
  listTagsForResource: ({ ResourceName }) =>
    pipe(
      { "arn:subscription": projectTags },
      get([ResourceName]),
      objOf("TagList")
    ),
});

// What describeEventSubscriptions gives => the live resource
const toLive = ({ SourceType, SourceIdsList }) =>
  pipe(
    {
      CustomerAwsId: "123456789012",
      CustSubscriptionId: "my-subscription",
      SnsTopicArn: "arn:topic",
      Status: "active",
      SourceType,
      SourceIdsList,
      EventCategoriesList: ["failover"],
      Enabled: true,
      EventSubscriptionArn: "arn:subscription",
    },
    getList.decorate({ endpoint })
  );

const assertDeepEqual = (expected) => (actual) =>
  assert.deepStrictEqual(actual, expected);

const ofCluster = { SourceType: "db-cluster", SourceIdsList: ["my-cluster"] };
const ofInstance = {
  SourceType: "db-instance",
  SourceIdsList: ["my-instance"],
};
const ofSnapshot = { SourceType: "db-snapshot", SourceIdsList: ["my-cluster"] };

const links = [
  ["a cluster", ofCluster, [[cluster.id], []]],
  ["an instance", ofInstance, [[], [instance.id]]],
  ["a snapshot", ofSnapshot, [[], []]],
  ["all the sources", {}, [[], []]],
];

const toInput = (resources) =>
  configDefault({
    name: "my-subscription",
    properties: { SubscriptionName: "my-subscription" },
    dependencies: {
      snsTopic: { live: { Attributes: { TopicArn: "arn:topic" } } },
      ...resources,
    },
    config,
  });

const inputs = [
  ["a cluster", { dbClusters: [cluster] }, { SourceIds: ["my-cluster"] }],
  ["an instance", { dbInstances: [instance] }, { SourceIds: ["my-instance"] }],
  ["all the sources", {}, {}],
];

describe("RDSEventSubscription", () => {
  it("has the name of the subscription", () =>
    pipe(
      ofCluster,
      toLive,
      all({ name: findName({}), id: findId({}) }),
      assertDeepEqual({ name: "my-subscription", id: "my-subscription" })
    ));

  it("is ours thanks to its tags", () =>
    pipe(
      ofCluster,
      toLive,
      (live) => ({ live, config }),
      isOurMinion,
      assertDeepEqual(true)
    ));

  pipe(
    links,
    forEach(([title, source, expected]) =>
      it(`the dependencies on ${title}`, () =>
        pipe(
          source,
          toLive,
          all([
            dependencies.dbClusters.dependencyIds({ lives, config }),
            dependencies.dbInstances.dependencyIds({ lives, config }),
          ]),
          assertDeepEqual(expected)
        ))
    )
  );

  it("gencode keeps the sources which are not dependencies", () =>
    pipe(
      [ofCluster, ofInstance, ofSnapshot],
      map(pipe(toLive, filterLive({}), get("SourceIds"))),
      assertDeepEqual([undefined, undefined, ["my-cluster"]])
    ));

  pipe(
    inputs,
    forEach(([title, resources, expected]) =>
      it(`is created for ${title}, by identifier`, () =>
        pipe(
          resources,
          toInput,
          pick(["SourceIds"]),
          assertDeepEqual(expected)
        ))
    )
  );
});
