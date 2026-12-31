import assert from "node:assert";
import {
  defaultsDeep,
  get,
  identity,
  map,
  not,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./QuickSightCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ DataSetId, AwsAccountId }) => {
    assert(DataSetId);
    assert(AwsAccountId);
  }),
  pick(["DataSetId", "AwsAccountId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    defaultsDeep({ AwsAccountId: config.accountId() }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html
export const QuickSightDataSet = () => ({
  type: "DataSet",
  package: "quicksight",
  client: "QuickSight",
  propertiesDefault: {},
  omitProperties: [
    "DataSetId",
    "Arn",
    "ConsumedSpiceCapacityInBytes",
    "OutputColumns",
    "CreatedTime",
    "LastUpdatedTime",
    "AwsAccountId",
  ],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("DataSetId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    // s3Buckets: {
    //   type: "Bucket",
    //   group: "S3",
    //   list: true,
    //   dependencyIds: ({ lives, config }) =>
    //     pipe([
    //       get("Credentials.CredentialPair.AlternateDataSetParameters"),
    //       map(get("S3Parameters.ManifestFileLocation.Bucket")),
    //     ]),
    // },
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#describeDataSet-property
  getById: {
    method: "describeDataSet",
    getField: "DataSet",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#listDataSets-property
  getList: {
    enhanceParams:
      ({ config }) =>
      () => ({ AwsAccountId: config.accountId() }),
    method: "listDataSets",
    getParam: "DataSetSummaries",
    decorate: ({ getById, config }) =>
      pipe(defaultsDeep({ AwsAccountId: config.accountId() }), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#createDataSet-property
  create: {
    method: "createDataSet",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#updateDataSet-property
  update: {
    method: "updateDataSet",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#deleteDataSet-property
  destroy: {
    method: "deleteDataSet",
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
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        AwsAccountId: config.accountId(),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
