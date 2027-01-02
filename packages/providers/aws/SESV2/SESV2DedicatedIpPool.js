import assert from "node:assert";
import { assign, defaultsDeep, get, objOf, pick, pipe, tap } from "riocuru";

import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./SESV2Common.js";
import { dedicatedIpPoolItems } from "./SESV2Cost.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ PoolName }) => {
    assert(PoolName);
  }),
  pick(["PoolName"])
);

const assignArn = ({ config }) =>
  pipe(
    tap(({ PoolName }) => {
      assert(PoolName);
    }),
    assign({
      Arn: ({ PoolName }) =>
        `arn:${config.partition}:ses:${
          config.region
        }:${config.accountId()}:dedicated-ip-pool/${PoolName}`,
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignArn({ config }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html
export const SESV2DedicatedIpPool = ({ compare, cost }) => ({
  type: "DedicatedIpPool",
  cost: cost.costOf(dedicatedIpPoolItems),
  package: "sesv2",
  client: "SESv2",
  propertiesDefault: {},
  omitProperties: ["Arn"],
  inferName: () =>
    pipe(
      get("PoolName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("PoolName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("PoolName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#getDedicatedIpPool-property
  getById: {
    method: "getDedicatedIpPool",
    getField: "DedicatedIpPool",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#listDedicatedIpPools-property
  getList: {
    method: "listDedicatedIpPools",
    getParam: "DedicatedIpPools",
    decorate: ({ getById }) => pipe(objOf("PoolName"), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#createDedicatedIpPool-property
  create: {
    method: "createDedicatedIpPool",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#deleteDedicatedIpPool-property
  destroy: {
    method: "deleteDedicatedIpPool",
    pickId,
  },
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ PoolName: name }), getById({})),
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
