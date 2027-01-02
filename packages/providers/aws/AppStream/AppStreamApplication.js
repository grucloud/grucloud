import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger } from "./AppStreamCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Name }) => {
    assert(Name);
  }),
  pick(["Name"])
);

const decorate =
  ({ endpoint, config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(endpoint);
      }),
      () => live
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html
export const AppStreamApplication = ({ cost }) => ({
  type: "Application",
  cost: cost.free,
  package: "appstream",
  client: "AppStream",
  propertiesDefault: { Enabled: true },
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
      get("Arn"),
      tap((id) => {
        assert(id);
      })
    ),
  omitProperties: ["AppBlockArn"],
  dependencies: {
    appBlock: {
      type: "AppBlock",
      group: "AppStream",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("AppBlockArn"),
          tap((AppBlockArn) => {
            assert(AppBlockArn);
          })
        ),
    },
    s3BucketIcon: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) => get("IconS3Location.S3Bucket"),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#describeApplications-property
  getById: {
    method: "describeApplications",
    getField: "Applications",
    pickId: pipe(
      tap(({ Arn }) => {
        assert(Arn);
      }),
      ({ Arn }) => ({ Arns: [Arn] })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#describeApplications-property
  getList: {
    method: "describeApplications",
    getParam: "Applications",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#createApplication-property
  create: {
    method: "createApplication",
    pickCreated: ({ payload }) => pipe(get("Application")),
  },
  // No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#deleteApplication-property
  destroy: {
    method: "deleteApplication",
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
    dependencies: { appBlock },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
        AppBlockArn: getField(appBlock, "Arn"),
      })
    )(),
});
