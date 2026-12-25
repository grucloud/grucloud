import assert from "node:assert";
import { eq, filter, find, get, pipe, tap } from "riocuru";

import { createEndpoint } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const ignoreErrorCodes = ["NotFoundException"];

export const findDependenciesGraphqlId =
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live.apiId);
      }),
      lives.getByType({
        type: "GraphqlApi",
        group: "AppSync",
        providerName: config.providerName,
      }),
      find(eq(get("live.apiId"), live.apiId)),
      get("id")
    )();

export const findDependenciesGraphqlApi = ({ live, lives, config }) => ({
  type: "GraphqlApi",
  group: "AppSync",
  ids: [
    pipe(
      tap(() => {
        assert(live.apiId);
      }),
      lives.getByType({
        type: "GraphqlApi",
        group: "AppSync",
        providerName: config.providerName,
      }),
      find(eq(get("live.apiId"), live.apiId)),
      get("id")
    )(),
  ],
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppSync.html#tagResource-property
export const tagResource =
  ({ appSync: client, property }) =>
  ({ live }) =>
    pipe(
      tap((params) => {
        assert(live[property]);
      }),
      (tags) => ({ resourceArn: live[property], tags }),
      client().tagResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppSync.html#untagResource-property
export const untagResource =
  ({ appSync: client, property }) =>
  ({ live }) =>
    pipe(
      tap((params) => {
        assert(live[property]);
      }),
      (tagKeys) => ({ resourceArn: live[property], tagKeys }),
      client().untagResource
    );
