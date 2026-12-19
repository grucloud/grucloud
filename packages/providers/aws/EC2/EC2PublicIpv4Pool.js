import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { findNameInTagsOrId } from "../AwsCommon.js";

import { tagResource, untagResource } from "./EC2Common.js";

const findId = () =>
  pipe([
    get("PoolId"),
    tap((id) => {
      assert(id);
    }),
  ]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2PublicIpv4Pool = () => ({
  type: "PublicIpv4Pool",
  package: "ec2",
  client: "EC2",
  propertiesDefault: {},
  omitProperties: [
    "PoolId",
    "CreatedDate",
    "UpdatedDate",
    "PoolAddressRanges",
    "TotalAddressCount",
    "TotalAvailableAddressCount",
    "NetworkBorderGroup",
  ],
  findName: findNameInTagsOrId({ findId }),
  findId,
  ignoreErrorCodes: [
    "InvalidPublicIpv4PoolID.NotFound",
    "InvalidPublicIpv4Pool.NotFound",
  ],
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describePublicIpv4Pools-property
  getById: {
    method: "describePublicIpv4Pools",
    getField: "PublicIpv4Pools",
    pickId: pipe([
      tap(({ PoolId }) => {
        assert(PoolId);
      }),
      ({ PoolId }) => ({
        PoolIds: [PoolId],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describePublicIpv4Pools-property
  getList: {
    method: "describePublicIpv4Pools",
    getParam: "PublicIpv4Pools",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createPublicIpv4Pool-property
  create: {
    method: "createPublicIpv4Pool",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // TODO No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deletePublicIpv4Pool-property
  destroy: {
    method: "deletePublicIpv4Pool",
    pickId: pipe([
      tap(({ PoolId }) => {
        assert(PoolId);
      }),
      pick(["PoolId"]),
    ]),
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource, untagResource }),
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
        TagSpecifications: [
          {
            ResourceType: "ipv4pool-ec2",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
    ])(),
});
