import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, omit, pick, assign, or, map } = rubico;
import rubicoX from "rubico/x/index.js";
const {
  defaultsDeep,
  isEmpty,
  first,
  unless,
  prepend,
  includes,
  when,
  callProp,
} = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";

import {
  buildTags,
  findValueInTags,
  findNamespaceInTagsOrEksCluster,
  DecodeUserData,
} from "../AwsCommon.js";
import { AwsClient } from "../AwsClient.js";
import {
  createEC2,
  tagResource,
  untagResource,
  imageDescriptionFromId,
  fetchImageIdFromDescription,
  assignUserDataToBase64,
} from "./EC2Common.js";

const findId = () => get("LaunchTemplateId");
const pickId = pick(["LaunchTemplateId"]);

const findNameEks = pipe([
  tap((params) => {
    assert(true);
  }),
  findValueInTags({ key: "eks:nodegroup-name" }),
  unless(isEmpty, prepend("lt-")),
]);

const findName = (params) => (live) => {
  const fns = [findNameEks, get("LaunchTemplateName")];
  for (fn of fns) {
    const name = fn(live);
    if (!isEmpty(name)) {
      return name;
    }
  }
  assert(false, "should have a name");
};
const ignoreErrorCodes = [
  "InvalidLaunchTemplateId.NotFound",
  "InvalidLaunchTemplateName.NotFoundException",
];

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2LaunchTemplate = ({ spec, config }) => {
  const ec2 = createEC2()(config);
  const client = AwsClient({ spec, config })(ec2);

  const managedByOther = () =>
    pipe([
      or([
        pipe([
          get("CreatedBy"),
          includes("AWSServiceRoleForAmazonEKSNodegroup"),
        ]),
        pipe([get("LaunchTemplateName"), callProp("startsWith", "AWSEB")]),
      ]),
    ]);

  const findNamespace = findNamespaceInTagsOrEksCluster({
    config,
    key: "eks:cluster-name",
  });

  const decorate =
    ({ endpoint, config }) =>
    (launchTemplate) =>
      pipe([
        () => launchTemplate,
        ({ LaunchTemplateId }) => ({
          LaunchTemplateId,
          Versions: ["$Latest"],
        }),
        ec2().describeLaunchTemplateVersions,
        get("LaunchTemplateVersions"),
        first,
        assign({
          LaunchTemplateData: pipe([
            get("LaunchTemplateData"),
            when(
              get("ImageId"),
              assign({ Image: imageDescriptionFromId({ config }) })
            ),
            omit(["TagSpecifications"]),
            DecodeUserData,
          ]),
        }),
        defaultsDeep(launchTemplate),
      ])();

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeLaunchTemplates-property
  const getList = client.getList({
    method: "describeLaunchTemplates",
    getParam: "LaunchTemplates",
    decorate,
  });

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeLaunchTemplates-property
  const getById = client.getById({
    pickId: ({ LaunchTemplateName }) => ({
      LaunchTemplateNames: [LaunchTemplateName],
    }),
    method: "describeLaunchTemplates",
    getField: "LaunchTemplates",
    ignoreErrorCodes,
    decorate,
  });

  const getByName = pipe([
    ({ name }) => ({ LaunchTemplateName: name }),
    getById({}),
  ]);

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createLaunchTemplate-property
  const create = client.create({
    method: "createLaunchTemplate",
    filterPayload: pipe([
      assign({
        LaunchTemplateData: pipe([
          get("LaunchTemplateData"),
          assignUserDataToBase64,
        ]),
      }),
    ]),
    config,
    //TODO
    // getById
  });

  // Update https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createLaunchTemplateVersion-property
  //TODO update
  const update = client.update({
    filterParams: ({ payload }) =>
      pipe([() => payload, omit(["TagSpecifications"])])(),
    method: "createLaunchTemplateVersion",
    config,
    //getById,
  });

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteLaunchTemplate-property
  const destroy = client.destroy({
    pickId,
    method: "deleteLaunchTemplate",
    getById,
    ignoreErrorCodes,
    config,
  });

  const configDefaultLaunchTemplateData =
    ({ config, ec2 }) =>
    ({
      name,
      namespace,
      properties: { Image, ...otherProperties },
      dependencies: {
        keyPair,
        subnets,
        securityGroups,
        iamInstanceProfile,
        placementGroup,
      },
    }) =>
      pipe([
        tap((params) => {
          assert(ec2);
        }),
        () => Image,
        fetchImageIdFromDescription({ config }),
        (ImageId) =>
          pipe([
            () => otherProperties,
            defaultsDeep({
              ImageId,
            }),
            //Instance Profile
            when(
              () => iamInstanceProfile,
              assign({
                IamInstanceProfile: () => ({
                  Arn: getField(iamInstanceProfile, "Arn"),
                }),
              })
            ),
            // KeyPair
            when(
              () => keyPair,
              assign({
                KeyName: () => keyPair.resource.name,
              })
            ),
            // Security Groups
            when(
              () => securityGroups && !subnets,
              assign({
                SecurityGroupIds: pipe([
                  () => securityGroups,
                  map((sg) => getField(sg, "GroupId")),
                ]),
              })
            ),
            // Placement Group
            when(
              () => placementGroup,
              defaultsDeep({
                Placement: {
                  GroupName: getField(placementGroup, "GroupName"),
                },
              })
            ),
          ])(),
      ])();

  const configDefault = async ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies,
  }) =>
    pipe([
      () => ({}),
      defaultsDeep({
        LaunchTemplateName: name,
        TagSpecifications: [
          {
            ResourceType: "launch-template",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
      defaultsDeep({
        LaunchTemplateData: await configDefaultLaunchTemplateData({
          config,
          ec2,
        })({
          name,
          namespace,
          properties: otherProps.LaunchTemplateData,
          dependencies,
        }),
      }),
      defaultsDeep(otherProps),
      omit(["LaunchTemplateData.Image"]),
      tap((params) => {
        assert(true);
      }),
    ])();

  return {
    spec,
    findId,
    managedByOther,
    findNamespace,
    getByName,
    getById,
    findName,
    create,
    update,
    destroy,
    getList,
    configDefault,
    tagResource: tagResource({ endpoint: ec2 }),
    untagResource: untagResource({ endpoint: ec2 }),
  };
};
