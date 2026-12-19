import rubico from "rubico";
const { pipe, tap, eq, get } = rubico;

import { createEndpoint } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#tagResource-property
export const tagResource =
  ({ cognitoIdentityServiceProvider }) =>
  ({ live, id }) =>
    pipe([
      (Tags) => ({ ResourceArn: id, Tags }),
      cognitoIdentityServiceProvider().tagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#untagResource-property
export const untagResource =
  ({ cognitoIdentityServiceProvider }) =>
  ({ live, id }) =>
    pipe([
      (TagKeys) => ({ ResourceArn: id, TagKeys }),
      cognitoIdentityServiceProvider().untagResource,
    ]);

export const ignoreErrorCodes = ["ResourceNotFoundException"];

export const dependencyIdUserPool =
  ({ lives, config }) =>
  (live) =>
    pipe([
      lives.getByType({
        providerName: config.providerName,
        type: "UserPool",
        group: "CognitoIdentityServiceProvider",
      }),
      find(eq(get("live.Id"), live.UserPoolId)),
      get("id"),
    ])();
