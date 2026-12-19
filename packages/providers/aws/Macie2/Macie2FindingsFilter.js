import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, ignoreErrorCodes } from "./Macie2Common.js";

const buildArn = () =>
  pipe([
    get("arn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);
const pickId = pipe([
  tap(({ id }) => {
    assert(id);
  }),
  pick(["id"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html
export const Macie2FindingsFilter = () => ({
  type: "FindingsFilter",
  package: "macie2",
  client: "Macie2",
  propertiesDefault: {},
  omitProperties: ["id", "arn", "createdAt", ""],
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
      get("id"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes,
  dependencies: {
    account: {
      type: "Account",
      group: "Macie2",
      dependencyId: ({ lives, config }) => pipe([() => "default"]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html#getFindingsFilter-property
  getById: {
    method: "getFindingsFilter",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html#listFindingsFilters-property
  getList: {
    method: "listFindingsFilters",
    getParam: "findingsFilterListItems",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html#createFindingsFilter-property
  create: {
    method: "createFindingsFilter",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html#updateFindingsFilter-property
  update: {
    method: "updateFindingsFilter",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html#deleteFindingsFilter-property
  destroy: {
    method: "deleteFindingsFilter",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      }),
    ])(),
});
