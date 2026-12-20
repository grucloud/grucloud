import {
  assign,
  get,
  identity,
  isEmpty,
  last,
  map,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsImage" });

import { findNameInTagsOrId, getByIdCore, buildTags } from "../AwsCommon.js";
import { createEC2, tagResource, untagResource } from "./EC2Common.js";

export const EC2Image = ({ spec, config }) => {
  const ec2 = createEC2()(config);

  const findId = () => get("ImageId");
  const findName = findNameInTagsOrId({ findId });

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeImages-property
  const getList = ({ resources = [] } = {}) =>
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

  const getByName = ({ name, properties }) =>
    pipe(
      () => properties(),

      ec2().describeImages,
      get("Images"),

      (items) =>
        items.sort((a, b) =>
          switchCase(
            () => new Date(a.CreationDate) > new Date(b.CreationDate),
            1,
            -1
          )()
        ),
      last,
      switchCase(
        isEmpty,
        identity,
        assign({ Tags: () => buildTags({ name, config }) })
      )
    )();

  const getById = getByIdCore({ fieldIds: "ImageIds", getList });

  const configDefault = get("properties", {});

  return {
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
  };
};
