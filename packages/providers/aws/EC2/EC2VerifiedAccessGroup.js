import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, not, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { findNameInTagsOrId } from "../AwsCommon.js";

import { tagResource, untagResource } from "./EC2Common.js";

const findId = () =>
  pipe([
    get("VerifiedAccessGroupId"),
    tap((id) => {
      assert(id);
    }),
  ]);

const decorate = () =>
  pipe([
    tap((params) => {
      assert(true);
    }),
  ]);

const managedByOther = ({ config }) =>
  pipe([
    tap((params) => {
      assert(config);
    }),
    not(eq(get("Owner"), config.accountId())),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2VerifiedAccessGroup = () => ({
  type: "VerifiedAccessGroup",
  package: "ec2",
  client: "EC2",
  propertiesDefault: {},
  omitProperties: [
    "VerifiedAccessInstanceId",
    "VerifiedAccessGroupId",
    "Owner",
    "VerifiedAccessGroupArn",
    "CreationTime",
    "LastUpdatedTime",
    "DeletionTime",
  ],
  findName: findNameInTagsOrId({ findId }),
  findId,
  ignoreErrorCodes: ["InvalidVerifiedAccessGroupId.NotFound"],
  managedByOther,
  cannotBeDeleted: managedByOther,
  dependencies: {
    verifiedAccessInstance: {
      type: "VerifiedAccessInstance",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        pipe([
          get("VerifiedAccessInstanceId"),
          tap((VerifiedAccessInstanceId) => {
            assert(VerifiedAccessInstanceId);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeVerifiedAccessGroups-property
  getById: {
    method: "describeVerifiedAccessGroups",
    getField: "VerifiedAccessGroups",
    pickId: pipe([
      tap(({ VerifiedAccessGroupId }) => {
        assert(VerifiedAccessGroupId);
      }),
      ({ VerifiedAccessGroupId }) => ({
        VerifiedAccessGroupIds: [VerifiedAccessGroupId],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeVerifiedAccessGroups-property
  getList: {
    method: "describeVerifiedAccessGroups",
    getParam: "VerifiedAccessGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createVerifiedAccessGroup-property
  create: {
    method: "createVerifiedAccessGroup",
    pickCreated: ({ payload }) => pipe([get("VerifiedAccessGroup")]),
  },
  // TODO No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteVerifiedAccessGroup-property
  destroy: {
    method: "deleteVerifiedAccessGroup",
    pickId: pipe([pick(["VerifiedAccessGroupId"])]),
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource, untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { verifiedAccessInstance },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(verifiedAccessInstance);
      }),
      () => otherProps,
      defaultsDeep({
        VerifiedAccessInstanceId: getField(
          verifiedAccessInstance,
          "VerifiedAccessInstanceId"
        ),
        TagSpecifications: [
          {
            ResourceType: "verified-access-group",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
    ])(),
});
