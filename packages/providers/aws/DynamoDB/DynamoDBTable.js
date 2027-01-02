import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  find,
  get,
  map,
  objOf,
  omit,
  pick,
  pipe,
  set,
  tap,
  when,
} from "riocuru";

import { buildTags, replaceAccountAndRegion } from "../AwsCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { Tagger, assignTags } from "./DynamoDBCommon.js";
import { updateTable } from "./DynamoDBTableUpdate.js";
import { omitIfEmpty } from "@grucloud/core/Common.js";
import { tableItems } from "./DynamoDBCost.js";

const isInstanceUp = eq(get("TableStatus"), "ACTIVE");

const findName = () =>
  pipe(
    get("TableName"),
    tap((TableName) => {
      assert(TableName);
    })
  );

const pickId = pick(["TableName"]);

const buildArn = () =>
  pipe(
    get("TableArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    assignTags({ buildArn: buildArn(config), endpoint }),
    when(
      eq(get("BillingModeSummary.BillingMode"), "PAY_PER_REQUEST"),
      pipe(
        set("BillingMode", "PAY_PER_REQUEST"),
        omit(["ProvisionedThroughput", "BillingModeSummary"])
      )
    ),
    omitIfEmpty(["Replicas"])
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html
export const DynamoDBTable = ({ cost }) => ({
  type: "Table",
  cost: cost.costOf(tableItems),
  package: "dynamodb",
  client: "DynamoDB",
  omitProperties: [
    "BillingModeSummary",
    "GlobalTableWitnesses",
    "Replicas",
    "SSEDescription",
    "TableClassSummary",
  ],
  propertiesDefault: { DeletionProtectionEnabled: false },
  inferName: findName,
  findName,
  findId: () =>
    pipe(
      get("TableArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      //TODO remove pick
      pick([
        "TableName",
        "AttributeDefinitions",
        "KeySchema",
        "ProvisionedThroughput",
        "BillingMode",
        "DeletionProtectionEnabled",
        "GlobalSecondaryIndexes",
        "LocalSecondaryIndexes",
        "StreamSpecification",
      ])
    ),
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId:
        ({ lives, config }) =>
        ({ SSEDescription = {} }) =>
          pipe(
            lives.getByType({
              type: "Key",
              group: "KMS",
              providerName: config.providerName,
            }),
            find(eq(get("live.KeyId"), SSEDescription.KmsMasterKeyId)),
            get("id")
          )(),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html#describeTable-property
  getById: {
    method: "describeTable",
    getField: "Table",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html#listTables-property
  getList: {
    method: "listTables",
    getParam: "TableNames",
    decorate: ({ getById }) => pipe(objOf("TableName"), getById),
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html#createTable-property
  create: {
    method: "createTable",
    isInstanceUp,
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html#updateTable-property
  update: updateTable({ isInstanceUp }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html#deleteTable-property
  destroy: {
    method: "deleteTable",
    pickId,
  },
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ TableName: name }), getById({})),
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
    dependencies: { kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          SSEDescription: { KMSMasterKeyId: getField(kmsKey, "KeyId") },
        })
      )
    )(),
});
