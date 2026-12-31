import assert from "node:assert";
import { defaultsDeep, get, identity, pick, pipe, tap } from "riocuru";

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
  tap(({ ThemeId, AwsAccountId }) => {
    assert(ThemeId);
    assert(AwsAccountId);
  }),
  pick(["ThemeId", "AwsAccountId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(config);
    }),
    defaultsDeep({ AwsAccountId: config.accountId() }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html
export const QuickSightTheme = () => ({
  type: "Theme",
  package: "quicksight",
  client: "QuickSight",
  propertiesDefault: {},
  omitProperties: [
    "AwsAccountId",
    "Arn",
    "CreatedTime",
    "LastUpdatedTime",
    "Version",
    "Type",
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
      get("ThemeId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "UnsupportedUserEditionException",
  ],
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#describeTheme-property
  getById: {
    method: "describeTheme",
    getField: "Theme",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#listThemes-property
  getList: {
    ignoreErrorCodes: ["UnsupportedUserEditionException"],
    enhanceParams:
      ({ config }) =>
      () => ({ AwsAccountId: config.accountId(), Type: "CUSTOM" }),
    method: "listThemes",
    getParam: "ThemeSummaryList",
    decorate: ({ getById, config }) =>
      pipe(defaultsDeep({ AwsAccountId: config.accountId() }), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#createTheme-property
  create: {
    method: "createTheme",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#updateTheme-property
  update: {
    method: "updateTheme",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#deleteTheme-property
  destroy: {
    method: "deleteTheme",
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
