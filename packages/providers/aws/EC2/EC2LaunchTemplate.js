import assert from "node:assert";
import {
  and,
  assign,
  defaultsDeep,
  first,
  get,
  includes,
  isEmpty,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  prepend,
  tap,
  unless,
  when,
  endsWith,
  match,
  startsWith,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import {
  DecodeUserData,
  buildTags,
  findFirstName,
  findNamespaceInTagsOrEksCluster,
  findValueInTags,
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

const findNameEks = pipe(
  findValueInTags({ key: "eks:nodegroup-name" }),
  unless(isEmpty, prepend("lt-"))
);

const findName = (params) =>
  pipe(
    findFirstName([findNameEks, get("LaunchTemplateName")]),
    tap((name) => {
      assert(name, "should have a name");
    })
  );
const ignoreErrorCodes = [
  "InvalidLaunchTemplateId.NotFound",
  "InvalidLaunchTemplateName.NotFoundException",
];

const ec2LaunchTemplateEc2 = ({ config }) => createEC2()(config);

const ec2LaunchTemplateClient = ({ spec, config, ec2 }) =>
  AwsClient({ spec, config })(ec2);

// EKS creates a template for each node group: eks-21a99f2a-28bf-c82a-b79c-71bebd02798b
const EKS_TEMPLATE_NAME = /^eks-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const ec2LaunchTemplateManagedByOther = () =>
  pipe(
    or(
      pipe(get("CreatedBy"), includes("AWSServiceRoleForAmazonEKSNodegroup")),
      // The session of the role that AWS Batch assumes
      pipe(get("CreatedBy", ""), endsWith("/aws-batch")),
      pipe(get("LaunchTemplateName"), match(EKS_TEMPLATE_NAME)),
      pipe(get("LaunchTemplateName"), startsWith("AWSEB")),
      pipe(get("LaunchTemplateName"), startsWith("awseb-"))
    )
  );

const ec2LaunchTemplateFindNamespace = ({ config }) =>
  findNamespaceInTagsOrEksCluster({
    config,
    key: "eks:cluster-name",
  });

const ec2LaunchTemplateDecorate =
  ({ ec2 }) =>
  ({ endpoint, config }) =>
  (launchTemplate) =>
    pipe(
      () => launchTemplate,
      ({ LaunchTemplateId }) => ({
        LaunchTemplateId,
        Versions: ["$Latest"],
      }),
      ec2().describeLaunchTemplateVersions,
      get("LaunchTemplateVersions"),
      first,
      assign({
        LaunchTemplateData: pipe(
          get("LaunchTemplateData"),
          when(
            get("ImageId"),
            assign({ Image: imageDescriptionFromId({ config }) })
          ),
          omit(["TagSpecifications"]),
          DecodeUserData
        ),
      }),
      defaultsDeep(launchTemplate)
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeLaunchTemplates-property
const ec2LaunchTemplateGetList = ({ client, decorate }) =>
  client.getList({
    method: "describeLaunchTemplates",
    getParam: "LaunchTemplates",
    decorate,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeLaunchTemplates-property
const ec2LaunchTemplateGetById = ({ client, decorate }) =>
  client.getById({
    pickId: ({ LaunchTemplateName }) => ({
      LaunchTemplateNames: [LaunchTemplateName],
    }),
    method: "describeLaunchTemplates",
    getField: "LaunchTemplates",
    ignoreErrorCodes,
    decorate,
  });

const ec2LaunchTemplateGetByName = ({ getById }) =>
  pipe(({ name }) => ({ LaunchTemplateName: name }), getById({}));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createLaunchTemplate-property
const ec2LaunchTemplateCreate = ({ client, config }) =>
  client.create({
    method: "createLaunchTemplate",
    filterPayload: pipe(
      assign({
        LaunchTemplateData: pipe(
          get("LaunchTemplateData"),
          assignUserDataToBase64
        ),
      })
    ),
    config,
    //TODO
    // getById
  });

// Update https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createLaunchTemplateVersion-property
//TODO update
const ec2LaunchTemplateUpdate = ({ client, config }) =>
  client.update({
    filterParams: ({ payload }) =>
      pipe(() => payload, omit(["TagSpecifications"]))(),
    method: "createLaunchTemplateVersion",
    config,
    //getById,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteLaunchTemplate-property
const ec2LaunchTemplateDestroy = ({ client, getById, config }) =>
  client.destroy({
    pickId,
    method: "deleteLaunchTemplate",
    getById,
    ignoreErrorCodes,
    config,
  });

const ec2LaunchTemplateConfigDefaultLaunchTemplateData =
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
    pipe(
      tap((params) => {
        assert(ec2);
      }),
      () => Image,
      fetchImageIdFromDescription({ config }),
      (ImageId) =>
        pipe(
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
          // Security Groups: they are in the network interfaces if any,
          // AWS rejects the instances with both.
          when(
            and(
              () => securityGroups,
              not(() => subnets),
              pipe(get("NetworkInterfaces"), isEmpty)
            ),
            assign({
              SecurityGroupIds: pipe(
                () => securityGroups,
                map((sg) => getField(sg, "GroupId"))
              ),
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
          )
        )()
    )();

const ec2LaunchTemplateConfigDefault =
  ({ configDefaultLaunchTemplateData, config, ec2 }) =>
  ({ name, namespace, properties: { Tags, ...otherProps }, dependencies }) =>
    pipe(
      () => ({
        name,
        namespace,
        properties: otherProps.LaunchTemplateData,
        dependencies,
      }),
      configDefaultLaunchTemplateData({
        config,
        ec2,
      }),
      (LaunchTemplateData) =>
        pipe(
          {},
          defaultsDeep({
            LaunchTemplateName: name,
            TagSpecifications: [
              {
                ResourceType: "launch-template",
                Tags: buildTags({ config, namespace, name, UserTags: Tags }),
              },
            ],
          }),
          defaultsDeep({ LaunchTemplateData }),
          defaultsDeep(otherProps),
          omit(["LaunchTemplateData.Image"])
        )
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2LaunchTemplate = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      managedByOther: ec2LaunchTemplateManagedByOther,
      configDefaultLaunchTemplateData:
        ec2LaunchTemplateConfigDefaultLaunchTemplateData,
    },
    assign({
      ec2: ec2LaunchTemplateEc2,
      findNamespace: ec2LaunchTemplateFindNamespace,
    }),
    assign({
      client: ec2LaunchTemplateClient,
      decorate: ec2LaunchTemplateDecorate,
      configDefault: ec2LaunchTemplateConfigDefault,
    }),
    assign({
      getList: ec2LaunchTemplateGetList,
      getById: ec2LaunchTemplateGetById,
      create: ec2LaunchTemplateCreate,
      update: ec2LaunchTemplateUpdate,
    }),
    assign({
      getByName: ec2LaunchTemplateGetByName,
      destroy: ec2LaunchTemplateDestroy,
    }),
    ({
      spec,
      managedByOther,
      findNamespace,
      getByName,
      getById,
      create,
      update,
      destroy,
      getList,
      configDefault,
      ec2,
    }) => ({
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
    })
  );
