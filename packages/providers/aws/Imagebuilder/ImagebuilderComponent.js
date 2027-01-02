import assert from "node:assert";
import { all, defaultsDeep, get, objOf, pipe, tap, when } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { assignOptional } from "../AwsCommon.js";
import { Tagger } from "./ImagebuilderCommon.js";

const buildArn = () =>
  pipe(
    get("arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ arn }) => {
    assert(arn);
  }),
  ({ arn }) => ({ componentBuildVersionArn: arn })
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignOptional({
      title: "Imagebuilder::Component policy",
      toInput: ({ arn }) => ({ componentArn: arn }),
      method: endpoint().getComponentPolicy,
      field: "policy",
      notFoundCode: "ResourceNotFoundException",
      toFields: pipe(JSON.parse, objOf("policy")),
    })
  );

const putComponentPolicy = ({ endpoint, config }) =>
  pipe(
    all({ componentArn: get("arn"), policy: get("policy") }),
    endpoint().putComponentPolicy
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html
export const ImagebuilderComponent = ({ cost }) => ({
  type: "Component",
  cost: cost.free,
  package: "imagebuilder",
  client: "Imagebuilder",
  propertiesDefault: {},
  inferName: () =>
    pipe(
      get("name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("arn"),
      tap((id) => {
        assert(id);
      })
    ),
  omitProperties: ["kmsKeyId"],
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("kmsKeyId"),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#getComponent-property
  getById: {
    method: "getComponent",
    getField: "component",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#listComponents-property
  getList: {
    method: "listComponents",
    getParam: "componentVersionList",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#createComponent-property
  create: {
    method: "createComponent",
    pickCreated: ({ payload }) =>
      pipe(({ componentBuildVersionArn }) => ({
        arn: componentBuildVersionArn,
      })),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => payload,
          tap.if(get("policy"), pipe(putComponentPolicy({ endpoint, live })))
        )(),
  },
  // No Update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#deleteComponent-property
  destroy: {
    method: "deleteComponent",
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
    properties: { tags, ...otherProps },
    dependencies: { kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          kmsKeyId: getField(kmsKey, "Arn"),
        })
      )
    )(),
});
