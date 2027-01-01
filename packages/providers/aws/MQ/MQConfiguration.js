import assert from "node:assert";
import {
  and,
  assign,
  defaultsDeep,
  eq,
  evolve,
  get,
  identity,
  not,
  pick,
  pipe,
  some,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

const ignoreErrorMessages = ["Configuration ARN does not exist"];
const ignoreErrorCodes = ["NotFoundException"];

import { Tagger } from "./MQCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Id }) => {
    assert(Id);
  }),
  ({ Id }) => ({
    ConfigurationId: Id,
  })
);

// Without it, the configuration would be created, and then not filled
const dataToBase64 = pipe(
  tap(({ Data }) => {
    assert.notEqual(Data, undefined, "the configuration has no Data");
  }),
  evolve({ Data: (Data) => Buffer.from(Data).toString("base64") })
);

const decorate =
  ({ endpoint }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(live.Id);
      }),
      () => live,
      when(
        () => live.LatestRevision,
        assign({
          Data: pipe(
            tap((params) => {
              assert(live.LatestRevision.Revision);
            }),
            () => ({
              ConfigurationId: live.Id,
              ConfigurationRevision: live.LatestRevision.Revision,
            }),
            endpoint().describeConfigurationRevision,
            ({ Data }) => Buffer.from(Data, "base64").toString()
          ),
        })
      )
    )();

export const MQConfiguration = ({}) => ({
  type: "Configuration",
  package: "mq",
  client: "Mq",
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
      tap((Name) => {
        assert(Name);
      })
    ),
  findId: () =>
    pipe(
      get("Id"),
      tap((Id) => {
        assert(Id);
      })
    ),
  ignoreResource:
    ({ lives }) =>
    ({ live }) =>
      pipe(
        () => lives,
        not(
          some(
            and(
              eq(get("groupType"), "MQ::Broker"),
              eq(get("live.Configuration.Id"), live.Id)
            )
          )
        )
      )(),
  omitProperties: ["ConfigurationId", "State", "LatestRevision", "Revision"],
  propertiesDefault: {},
  ignoreErrorCodes,
  cannotBeDeleted: () => () => true,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#describeConfiguration-property
  getById: {
    method: "describeConfiguration",
    pickId,
    ignoreErrorMessages,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#listConfigurations-property
  getList: {
    method: "listConfigurations",
    getParam: "Configurations",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#createConfiguration-property
  create: {
    method: "createConfiguration",
    filterPayload: pipe(dataToBase64),
    pickCreated: ({ payload }) => identity,
    //isInstanceUp: eq(get("State"), "ACTIVE"),
    postCreate:
      ({ payload }) =>
      (live) =>
        pipe(
          tap(() => {
            assert(live.Id);
          }),
          () => payload,
          pick(["Data", "Description"]),
          dataToBase64,
          defaultsDeep({ ConfigurationId: live.Id })
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#updateConfiguration-property
  update: {
    method: "updateConfiguration",
    filterParams: ({ payload, live }) =>
      pipe(
        () => payload,
        pick(["Data", "Description"]),
        dataToBase64,
        defaultsDeep({ ConfigurationId: live.Id })
      )(),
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
