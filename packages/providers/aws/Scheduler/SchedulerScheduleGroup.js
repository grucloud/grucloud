import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { buildTags } from "../AwsCommon.js";

import { Tagger, assignClientToken } from "./SchedulerCommon.js";

const buildArn = () =>
  pipe([
    get("Arn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ Name }) => {
    assert(Name);
  }),
  pick(["Name"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assign({
      Tags: pipe([
        buildArn(),
        (ResourceArn) => ({
          ResourceArn,
        }),
        endpoint().listTagsForResource,
        get("Tags"),
      ]),
    }),
  ]);

const cannotBeDeleted = () => pipe([eq(get("Name"), "default")]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ScheduleGroupr.html
export const SchedulerScheduleGroup = ({ compare }) => ({
  type: "ScheduleGroup",
  package: "scheduler",
  client: "Scheduler",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  propertiesDefault: {},
  omitProperties: ["Arn", "CreationDate", "LastModificationDate", "State"],
  inferName: () => get("Name"),
  // compare: compare({
  //   filterAll: () => pipe([() => ({})]),
  // }),
  managedByOther: cannotBeDeleted,
  cannotBeDeleted,
  findName: () =>
    pipe([
      get("Name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("Name"),
      tap((id) => {
        assert(id);
      }),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ScheduleGroupr.html#getScheduleGroup-property
  getById: {
    method: "getScheduleGroup",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ScheduleGroupr.html#listScheduleGroupGroups-property
  getList: {
    method: "listScheduleGroups",
    getParam: "ScheduleGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ScheduleGroupr.html#createScheduleGroup-property
  create: {
    method: "createScheduleGroup",
    pickCreated: ({ payload }) => pipe([() => payload]),
    isInstanceUp: pipe([eq(get("State"), "ACTIVE")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ScheduleGroupr.html#deleteScheduleGroup-property
  destroy: {
    method: "deleteScheduleGroup",
    pickId: pipe([pickId, assignClientToken]),
  },
  getByName: ({ getById }) =>
    pipe([({ name }) => ({ Name: name }), getById({})]),
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});
