import {
  assign,
  callProp,
  get,
  identity,
  isEmpty,
  last,
  map,
  pipe,
  tap,
  tryCatch,
  unless,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsImage" });

import { findNameInTagsOrId, getByIdCore, buildTags } from "../AwsCommon.js";
import { createEC2, tagResource, untagResource } from "./EC2Common.js";

const ec2ImageEc2 = ({ config }) => createEC2()(config);

const ec2ImageFindId = () => get("ImageId");

const ec2ImageFindName = ({ findId }) => findNameInTagsOrId({ findId });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeImages-property
const ec2ImageGetList =
  ({ getByName }) =>
  ({ resources = [] } = {}) =>
    pipe(
      () => resources,
      map(
        tryCatch(
          pipe(
            tap((resource) => {
              logger.info(`getList image name ${resource.name}`);
            }),
            getByName
          ),
          (error, resource) =>
            pipe(
              tap(() => {
                logger.error(`ec2 image getList ${error}`);
              }),
              (error) => ({ error, resource: resource.toJSON() })
            )
        )
      )
    )();

const ec2ImageGetByName =
  ({ ec2, config }) =>
  ({ name, properties }) =>
    pipe(
      properties,

      ec2().describeImages,
      get("Images"),

      callProp(
        "sort",
        (a, b) => new Date(a.CreationDate) - new Date(b.CreationDate)
      ),
      last,
      unless(
        isEmpty,
        assign({ Tags: pipe(() => ({ name, config }), buildTags) })
      )
    )();

const ec2ImageGetById = ({ getList }) =>
  getByIdCore({ fieldIds: "ImageIds", getList });

const ec2ImageConfigDefault = get("properties", {});

export const EC2Image = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      findId: ec2ImageFindId,
      configDefault: ec2ImageConfigDefault,
    },
    assign({
      ec2: ec2ImageEc2,
      findName: ec2ImageFindName,
    }),
    assign({
      getByName: ec2ImageGetByName,
    }),
    assign({
      getList: ec2ImageGetList,
    }),
    assign({
      getById: ec2ImageGetById,
    }),
    ({
      spec,
      findId,
      getByName,
      getById,
      findName,
      getList,
      configDefault,
      ec2,
    }) => ({
      spec,
      findId,
      getByName,
      getById,
      findName,
      getList,
      configDefault,
      cannotBeDeleted: () => () => true,
      tagResource: tagResource({ endpoint: ec2 }),
      untagResource: untagResource({ endpoint: ec2 }),
    })
  );
