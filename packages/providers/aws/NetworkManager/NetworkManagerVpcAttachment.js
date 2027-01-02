import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  filter,
  find,
  get,
  isIn,
  isObject,
  map,
  pick,
  pipe,
  pluck,
  prepend,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignArnAttachment } from "./NetworkManagerCommon.js";
import { attachmentItems } from "./NetworkManagerCost.js";

const findId = () =>
  pipe(
    get("AttachmentId"),
    tap((AttachmentId) => {
      assert(AttachmentId);
    })
  );

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(pick(["AttachmentId"]));

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ Attachment, Options, SubnetArns }) => ({
      ...Attachment,
      SubnetArns,
      Options,
    }),
    assignArnAttachment({ config })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html
export const NetworkManagerVpcAttachment = ({ cost }) => ({
  type: "VpcAttachment",
  cost: cost.costOf(attachmentItems),
  package: "networkmanager",
  client: "NetworkManager",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  omitProperties: [
    "CoreNetworkId",
    "CoreNetworkArn",
    "AttachmentId",
    "State",
    "ResourceArn",
    "AttachmentPolicyRuleNumber",
    "CreatedAt",
    "UpdatedAt",
    "Arn",
    "SubnetArns",
    "VpcArn",
    "OwnerAccountId",
  ],
  inferName: ({ dependenciesSpec: { coreNetwork, vpc } }) =>
    pipe(
      tap(() => {
        assert(coreNetwork);
        assert(vpc);
      }),
      () => vpc,
      when(isObject, get("name")),
      prepend(`vpc-attach::${coreNetwork}::`)
    ),
  dependencies: {
    coreNetwork: {
      type: "CoreNetwork",
      group: "NetworkManager",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("CoreNetworkId"),
          tap((CoreNetworkId) => {
            assert(CoreNetworkId);
          })
        ),
    },
    vpc: {
      type: "Vpc",
      group: "EC2",
      parent: true,
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            tap((params) => {
              assert(live.ResourceArn);
            }),
            lives.getByType({
              type: "Vpc",
              group: "EC2",
            }),

            find(eq(get("live.VpcArn"), live.ResourceArn)),
            get("id")
          )(),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds:
        ({ lives, config }) =>
        ({ SubnetArns }) =>
          pipe(
            lives.getByType({
              type: "Subnet",
              group: "EC2",
            }),
            tap((params) => {
              assert(SubnetArns);
            }),
            filter(pipe(get("live.Arn"), isIn(SubnetArns))),
            pluck("id")
          )(),
    },
  },
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        all({
          coreNetworkName: pipe(
            tap(() => {
              assert(live.CoreNetworkId);
            }),
            get("CoreNetworkId"),
            lives.getById({
              type: "CoreNetwork",
              group: "NetworkManager",
              providerName: config.providerName,
            }),
            get("name", live.CoreNetworkId)
          ),
          vpcName: pipe(
            lives.getByType({
              type: "Vpc",
              group: "EC2",
            }),
            find(pipe(eq(get("live.VpcArn"), live.ResourceArn))),
            get("name", live.ResourceArn)
          ),
        }),
        ({ coreNetworkName, vpcName }) =>
          `vpc-attach::${coreNetworkName}::${vpcName}`
      )(),
  findId,
  getByName: getByNameCore,
  getById: {
    method: "getVpcAttachment",
    pickId,
    getField: "VpcAttachment",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#listAttachments-property
  getList: {
    enhanceParams: () => () => ({ AttachmentType: "VPC" }),
    method: "listAttachments",
    getParam: "Attachments",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#createVpcAttachment-property
  create: {
    method: "createVpcAttachment",
    pickCreated: ({ payload: { VpcArn, CoreNetworkId }, endpoint }) =>
      pipe(
        tap((params) => {
          assert(VpcArn);
        }),
        () => ({
          CoreNetworkId,
          AttachmentType: "VPC",
        }),
        endpoint().listAttachments,
        get("Attachments"),
        find(eq(get("ResourceArn"), VpcArn))
      ),
    isInstanceUp: pipe(eq(get("State"), "AVAILABLE")),
    isInstanceError: pipe(eq(get("State"), "FAILED")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#updateVpcAttachment-property
  // TODO updateVpcAttachment
  /**
   * var params = {
  AttachmentId: 'STRING_VALUE', 
  AddSubnetArns: [
    'STRING_VALUE',
  ],
  Options: {
    ApplianceModeSupport: true || false,
    Ipv6Support: true || false
  },
  RemoveSubnetArns: [
    'STRING_VALUE',
  ]
};
   */
  update: {
    method: "updateVpcAttachment",
    filterParams: ({ payload, live }) =>
      pipe(payload, pick(["Options"]), defaultsDeep(pickId(live))),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#deleteAttachment-property
  destroy: {
    method: "deleteAttachment",
    pickId,
  },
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
    dependencies: { coreNetwork, vpc, subnets },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(coreNetwork);
        assert(vpc);
        assert(subnets);
      }),
      all({
        CoreNetworkId: () => getField(coreNetwork, "CoreNetworkId"),
        VpcArn: () => getField(vpc, "VpcArn"),
        SubnetArns: pipe(
          () => subnets,
          map((subnet) => getField(subnet, "Arn"))
        ),
        Tags: pipe(
          () => ({ config, namespace, name, UserTags: Tags }),
          buildTags
        ),
      }),
      defaultsDeep(otherProps)
    )(),
});
