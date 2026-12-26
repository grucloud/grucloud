import assert from "node:assert";
import {
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  flatMap,
  get,
  map,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import {
  imageDescriptionFromId,
  fetchImageIdFromDescription,
} from "../EC2/EC2Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ Engine, EngineVersion }) => {
    assert(Engine);
    assert(EngineVersion);
  }),
  pick(["Engine", "EngineVersion"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    when(
      get("Manifest"),
      assign({ Manifest: pipe(get("Manifest"), JSON.parse) })
    ),
    when(
      get("Image.ImageId"),
      assign({
        Image: pipe(
          get("Image"),
          assign({
            Description: pipe(imageDescriptionFromId({ config })),
          })
        ),
      })
    )
  );

const filterPayload = assign({
  Manifest: pipe(get("Manifest"), JSON.stringify),
});

const findName =
  () =>
  ({ Engine, EngineVersion }) =>
    `${Engine}::${EngineVersion}`;

// Only these engines can have custom versions. Without an engine, AWS returns its whole
// catalogue, many pages of versions.
const ENGINES = [
  "custom-oracle-ee",
  "custom-oracle-ee-cdb",
  "custom-oracle-se2",
  "custom-oracle-se2-cdb",
  "custom-sqlserver-dev",
  "custom-sqlserver-ee",
  "custom-sqlserver-se",
  "custom-sqlserver-web",
];

// What AWS answers for an engine without a custom version
const isUnrecognizedEngine = and(
  eq(get("name"), "InvalidParameterValue"),
  pipe(get("message"), callProp("startsWith", "Unrecognized engine name"))
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html
export const RDSDBEngineVersion = () => ({
  type: "DBEngineVersion",
  package: "rds",
  client: "RDS",
  ignoreErrorCodes: [
    "CustomDBEngineVersionNotFoundFault",
    "InvalidParameterValue",
    "AccessDenied",
  ],
  inferName: findName,
  findName,
  findId: findName,
  omitProperties: ["KMSKeyId", "ImageId"],
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("KMSKeyId"),
    },
    s3BucketDatabaseInstallationFiles: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        pipe(get("DatabaseInstallationFilesS3BucketName")),
    },
  },
  getById: {
    method: "describeDBEngineVersions",
    pickId,
    getField: "DBEngineVersions",
    decorate,
  },
  getList: ({ client }) =>
    pipe(
      ({ lives }) =>
        pipe(
          ENGINES,
          map((Engine) => ({ lives, params: { Engine } }))
        ),
      flatMap(
        tryCatch(
          client.getList({
            filterResource: pipe(get("Image")),
            method: "describeDBEngineVersions",
            getParam: "DBEngineVersions",
            decorate,
          }),
          switchCase(isUnrecognizedEngine, [], (error) => Promise.reject(error))
        )
      )
    ),
  create: {
    filterPayload,
    method: "createCustomDBEngineVersion",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
  },
  update: { method: "modifyCustomDBEngineVersion" },
  destroy: { method: "deleteCustomDBEngineVersion", pickId },
  getByName: getByNameCore,
  // TODO
  //   tagger: ({ config }) =>
  //     Tagger({
  //       buildArn: buildArn({ config }),
  //     }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, Image, ...otherProps },
    dependencies: { kmsKey },
    config,
    endpoint,
  }) =>
    pipe(
      () => Image,
      fetchImageIdFromDescription({ config }),
      (ImageId) =>
        pipe(
          () => otherProps,
          defaultsDeep({
            Tags: buildTags({ name, config, namespace, UserTags: Tags }),
            ImageId,
          }),
          when(
            () => kmsKey,
            defaultsDeep({
              KMSKeyId: getField(kmsKey, "Arn"),
            })
          )
        )()
    )(),
});
