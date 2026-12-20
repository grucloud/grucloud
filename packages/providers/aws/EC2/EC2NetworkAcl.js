import { assign, get, pipe, tap } from "riocuru";

import { findNameInTagsOrId } from "../AwsCommon.js";
import { AwsClient } from "../AwsClient.js";
import { createEC2, tagResource, untagResource } from "./EC2Common.js";

// TODO
const ec2NetworkAclEc2 = ({ config }) => createEC2()(config);

const ec2NetworkAclClient = ({ spec, config, ec2 }) =>
  AwsClient({ spec, config })(ec2);

const ec2NetworkAclFindId = () => get("NetworkAclId");

const ec2NetworkAclFindName = ({ findId }) => findNameInTagsOrId({ findId });

const ec2NetworkAclIsDefault = () => get("IsDefault");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createNetworkAcl-property
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeNetworkAcls-property
const ec2NetworkAclGetList = ({ client }) =>
  client.getList({
    method: "describeNetworkAcls",
    getParam: "NetworkAcls",
  });

export const EC2NetworkAcl = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      findId: ec2NetworkAclFindId,
      isDefault: ec2NetworkAclIsDefault,
    },
    assign({
      ec2: ec2NetworkAclEc2,
      findName: ec2NetworkAclFindName,
    }),
    assign({
      client: ec2NetworkAclClient,
    }),
    assign({
      getList: ec2NetworkAclGetList,
    }),
    ({ spec, findId, isDefault, findName, getList, ec2 }) => ({
      spec,
      findId,
      isDefault,
      managedByOther: isDefault,
      findName,
      getList,
      tagResource: tagResource({ endpoint: ec2 }),
      untagResource: untagResource({ endpoint: ec2 }),
    })
  );
