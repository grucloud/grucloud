import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  isIn,
  omit,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { sortFields } from "../updateFields.js";
import { Tagger } from "./RedshiftCommon.js";

// TODO CustomerAwsId managedByOther

const assignArn = ({ config }) =>
  pipe(
    tap((params) => {
      assert(config);
    }),
    assign({
      Arn: pipe(
        tap(({ SubscriptionName }) => {
          assert(SubscriptionName);
        }),
        ({ SubscriptionName }) =>
          `arn:${config.partition}:redshift:${
            config.region
          }:${config.accountId()}:eventsubscription:${SubscriptionName}`
      ),
    })
  );

const sortLists = sortFields(["SourceIds", "EventCategories"]);

const buildArn = () =>
  pipe(
    get("Arn"),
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

const toServiceIdentifier = pipe(
  tap(({ CustSubscriptionId }) => {
    assert(CustSubscriptionId);
  }),
  ({
    CustSubscriptionId,
    SourceIdsList = [],
    EventCategoriesList = [],
    ...other
  }) => ({
    SubscriptionName: CustSubscriptionId,
    ...other,
    SourceIds: SourceIdsList,
    EventCategories: EventCategoriesList,
  }),
  omitIfEmpty(["SourceIds", "EventCategories"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    toServiceIdentifier,
    assignArn({ config })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html
export const RedshiftEventSubscription = ({ compare }) => ({
  type: "EventSubscription",
  package: "redshift",
  client: "Redshift",
  propertiesDefault: {},
  omitProperties: [
    "Arn",
    "Status",
    "CustomerAwsId",
    "SubscriptionCreationTime",
  ],
  compare: compare({
    filterAll: () => sortLists,
  }),
  inferName: () =>
    pipe(
      get("SubscriptionName"),
      tap((Name) => {
        assert(Name);
      })
    ),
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
  ignoreErrorCodes: ["SubscriptionNotFoundFault"],
  dependencies: {
    cluster: {
      type: "Cluster",
      group: "Redshift",
      list: true,
      dependencyIds: ({ lives, config }) => pipe(get("SourceIds")),
    },
    snsTopic: {
      type: "Topic",
      group: "SNS",
      pathId: "SnsTopicArn",
      required: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("SnsTopicArn"),
          tap((SnsTopicArn) => {
            assert(SnsTopicArn);
          })
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#describeEventSubscriptions-property
  getById: {
    method: "describeEventSubscriptions",
    getField: "EventSubscriptionsList",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#describeEventSubscriptions-property
  getList: {
    method: "describeEventSubscriptions",
    getParam: "EventSubscriptionsList",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#createEventSubscription-property
  create: {
    method: "createEventSubscription",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: pipe(get("Status"), isIn(["active"])),
    isInstanceError: pipe(
      get("Status"),
      isIn(["no-permission", "topic-not-exist"])
    ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#modifyEventSubscription-property
  update: {
    method: "modifyEventSubscription",
    filterParams: pipe(get("payload"), omit(["Tags"])),
    isInstanceUp: eq(get("Status"), "active"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#deleteEventSubscription-property
  destroy: {
    method: "deleteEventSubscription",
    pickId,
  },
  getByName: getByNameCore,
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
    dependencies: { snsTopic },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(snsTopic);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
        SnsTopicArn: getField(snsTopic, "Attributes.TopicArn"),
      })
    )(),
});
