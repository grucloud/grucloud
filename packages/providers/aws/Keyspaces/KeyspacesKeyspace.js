import assert from "node:assert";
import {
  defaultsDeep,
  get,
  isEmpty,
  pick,
  pipe,
  tap,
  startsWith,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./KeyspacesCommon.js";

const cannotBeDeleted = () => pipe(get("keyspaceName"), startsWith("system"));

const buildArn = () =>
  pipe(
    get("resourceArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ keyspaceName }) => {
    assert(keyspaceName);
  }),
  pick(["keyspaceName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    //
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Keyspaces.html
export const KeyspacesKeyspace = ({ cost }) => ({
  type: "Keyspace",
  cost: cost.free,
  package: "keyspaces",
  client: "Keyspaces",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["replicationRegions"],
  propertiesDefault: {},
  inferName: () =>
    pipe(
      get("keyspaceName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("keyspaceName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("keyspaceName"),
      tap((id) => {
        assert(id);
      })
    ),
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Keyspaces.html#getKeyspace-property
  getById: {
    method: "getKeyspace",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Keyspaces.html#listKeyspaces-property
  getList: {
    method: "listKeyspaces",
    getParam: "keyspaces",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Keyspaces.html#createKeyspace-property
  create: {
    method: "createKeyspace",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Keyspaces.html#deleteKeyspace-property
  destroy: {
    method: "deleteKeyspace",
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
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
      })
    )(),
});
