import assert from "node:assert";
import { defaultsDeep, eq, get, pick, pipe, tap } from "riocuru";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { Tagger } from "./IVSCommon.js";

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
  pick(["arn"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html
export const IVSPlaybackKeyPair = ({ compare }) => ({
  type: "PlaybackKeyPair",
  package: "ivs",
  client: "Ivs",
  propertiesDefault: {},
  omitProperties: ["arn", "fingerprint"],
  // Only sent to AWS, which gives the fingerprint back
  omitPropertiesDiff: ["publicKeyMaterial"],
  environmentVariables: [
    { path: "publicKeyMaterial", suffix: "PUBLIC_KEY_MATERIAL" },
  ],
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
  dependencies: {},
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html#getPlaybackKeyPair-property
  getById: {
    method: "getPlaybackKeyPair",
    getField: "keyPair",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html#listPlaybackKeyPairs-property
  getList: {
    method: "listPlaybackKeyPairs",
    getParam: "keyPairs",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html#importPlaybackKeyPair-property
  create: {
    method: "importPlaybackKeyPair",
    pickCreated: ({ payload }) => pipe(get("keyPair")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html#updatePlaybackKeyPair-property
  update: {
    method: "updatePlaybackKeyPair",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html#deletePlaybackKeyPair-property
  destroy: {
    method: "deletePlaybackKeyPair",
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
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      })
    )(),
});
