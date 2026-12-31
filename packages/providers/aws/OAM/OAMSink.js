import assert from "node:assert";
import { defaultsDeep, get, identity, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger } from "./OAMCommon.js";
import { updateByOperations } from "../updateFields.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Identifier }) => {
    assert(Identifier);
  }),
  pick(["Identifier"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ Id, ...other }) => ({
      Identifier: Id,
      ...other,
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html
export const OAMSink = () => ({
  type: "Sink",
  package: "oam",
  client: "OAM",
  propertiesDefault: {},
  omitProperties: ["Arn", "Identifier"],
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
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#getSink-property
  getById: {
    method: "getSink",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#listSinks-property
  getList: {
    method: "listSinks",
    getParam: "Items",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#createSink-property
  create: {
    method: "createSink",
    pickCreated: ({ payload }) => pipe(identity),
  },
  update: updateByOperations({ name: "OAM sink", operations: [] }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#deleteSink-property
  destroy: {
    method: "deleteSink",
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
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});
