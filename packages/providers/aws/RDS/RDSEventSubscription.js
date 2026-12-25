import assert from "node:assert";
import {
  and,
  defaultsDeep,
  eq,
  filter,
  get,
  isIn,
  map,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags, isOurMinionFactory } from "../AwsCommon.js";

import { Tagger, assignTags } from "./RDSCommon.js";

const buildArn = () =>
  pipe(
    get("EventSubscriptionArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ SubscriptionName }) => {
    assert(SubscriptionName);
  }),
  pick(["SubscriptionName"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    // Same names as the ones of createEventSubscription
    ({ CustSubscriptionId, EventCategoriesList, SourceIdsList, ...other }) => ({
      ...other,
      SubscriptionName: CustSubscriptionId,
      EventCategories: EventCategoriesList,
      SourceIds: SourceIdsList,
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// The sources are given by identifier, but the id of a DBInstance is its arn
const buildSourceDependenciesId =
  ({ SourceType, type, identifier }) =>
  ({ lives, config }) =>
  (live) =>
    pipe(
      lives.getByType({
        type,
        group: "RDS",
        providerName: config.providerName,
      }),
      filter(
        and(
          eq(() => live.SourceType, SourceType),
          pipe(get(["live", identifier]), isIn(live.SourceIds ?? []))
        )
      ),
      pluck("id")
    )();

// These sources are dependencies, the others are kept as they are
const omitSourceIdsInDependencies = when(
  pipe(get("SourceType"), isIn(["db-cluster", "db-instance"])),
  omit(["SourceIds"])
);

const getSourceIds = ({ resources, identifier }) =>
  pipe(
    resources,
    map((resource) => getField(resource, identifier))
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html
export const RDSEventSubscription = ({ compare }) => ({
  type: "EventSubscription",
  package: "rds",
  client: "RDS",
  ignoreErrorCodes: ["SubscriptionNotFoundFault"],
  propertiesDefault: { Enabled: true },
  omitProperties: [
    "CustomerAwsId",
    "SnsTopicArn",
    "Status",
    "SubscriptionCreationTime",
    "EventSubscriptionArn",
  ],
  // modifyEventSubscription does not change the sources
  omitPropertiesDiff: ["SourceIds"],
  inferName: () => get("SubscriptionName"),
  filterLive: () => omitSourceIdsInDependencies,
  isOurMinion: isOurMinionFactory({}),
  dependencies: {
    snsTopic: {
      type: "Topic",
      group: "SNS",
      dependencyId: ({ lives, config }) => pipe(get("SnsTopicArn")),
    },
    dbClusters: {
      type: "DBCluster",
      group: "RDS",
      list: true,
      dependencyIds: buildSourceDependenciesId({
        SourceType: "db-cluster",
        type: "DBCluster",
        identifier: "DBClusterIdentifier",
      }),
    },
    dbInstances: {
      type: "DBInstance",
      group: "RDS",
      list: true,
      dependencyIds: buildSourceDependenciesId({
        SourceType: "db-instance",
        type: "DBInstance",
        identifier: "DBInstanceIdentifier",
      }),
    },
    // TODO db-parameter-group | db-security-group | db-snapshot | db-cluster-snapshot
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#getEventSubscription-property
  getById: {
    method: "describeEventSubscriptions",
    getField: "EventSubscriptionsList",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#describeEventSubscriptions-property
  getList: {
    method: "describeEventSubscriptions",
    getParam: "EventSubscriptionsList",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#createEventSubscription-property
  create: {
    method: "createEventSubscription",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: pipe(eq(get("Status"), "active")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#modifyEventSubscription-property
  update: {
    method: "modifyEventSubscription",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#deleteEventSubscription-property
  destroy: {
    method: "deleteEventSubscription",
    pickId,
  },
  findName: () =>
    pipe(
      get("SubscriptionName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("SubscriptionName"),
      tap((id) => {
        assert(id);
      })
    ),
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ SubscriptionName: name }), getById({})),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { snsTopic, dbClusters, dbInstances },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(snsTopic);
      }),
      () => otherProps,
      defaultsDeep({
        SnsTopicArn: getField(snsTopic, "Attributes.TopicArn"),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => dbClusters,
        defaultsDeep({
          SourceIds: getSourceIds({
            resources: dbClusters ?? [],
            identifier: "DBClusterIdentifier",
          }),
        })
      ),
      when(
        () => dbInstances,
        defaultsDeep({
          SourceIds: getSourceIds({
            resources: dbInstances ?? [],
            identifier: "DBInstanceIdentifier",
          }),
        })
      )
    )(),
});
