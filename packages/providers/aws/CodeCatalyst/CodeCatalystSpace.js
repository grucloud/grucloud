import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, assign, map, and, or, not, filter, fork } =
  rubico;
import rubicoX from "rubico/x/index.js";
const {
  defaultsDeep,
  isIn,
  first,
  pluck,
  callProp,
  when,
  isEmpty,
  unless,
  identity,
} = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { replaceWithName } from "@grucloud/core/Common.js";

// const {
//   Tagger,
//   //assignTags,
// } = require("./CodeCatalystCommon");

// const buildArn = () =>
//   pipe([
//     get("Arn"),
//     tap((arn) => {
//       assert(arn);
//     }),
//   ]);

const pickId = pipe([
  tap(({ name }) => {
    assert(name);
  }),
  pick(["name"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCatalyst.html
export const CodeCatalystSpace = () => ({
  type: "Space",
  package: "codecatalyst",
  client: "CodeCatalyst",
  propertiesDefault: {},
  omitProperties: [],
  inferName: () =>
    pipe([
      get("name"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("name"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCatalyst.html#getSpace-property
  getById: {
    method: "getSpace",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCatalyst.html#listSpaces-property
  getList: {
    method: "listSpaces",
    getParam: "items",
    decorate: ({ getById }) => pipe([getById]),
  },
  // TODO no create and destroy API yet
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCatalyst.html#createSpace-property
  //   create: {
  //     method: "createSpace",
  //     pickCreated: ({ payload }) => pipe([get("Space")]),
  //     // pickCreated: ({ payload }) => pipe([() => payload]),
  //     // pickCreated: ({ payload }) => pipe([identity]),
  //     // isInstanceUp: pipe([get("State"), isIn(["RUNNING"])]),
  //     // isInstanceError: pipe([get("State"), isIn(["FAILED"])]),
  //     // getErrorMessage: pipe([get("StateChangeReason.Message", "FAILED")]),
  //   },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCatalyst.html#updateSpace-property
  //   update: {
  //     method: "updateSpace",
  //     filterParams: ({ payload, diff, live }) =>
  //       pipe([() => payload, defaultsDeep(pickId(live))])(),
  //   },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCatalyst.html#deleteSpace-property
  //   destroy: {
  //     method: "deleteSpace",
  //     pickId,
  //   },
  getByName: getByNameCore,
  //   tagger: ({ config }) =>
  //     Tagger({
  //       buildArn: buildArn({ config }),
  //     }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        // TODO
        // Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});
