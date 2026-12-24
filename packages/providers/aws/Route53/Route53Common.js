import assert from "node:assert";
import { append, callProp, pipe, tap, when } from "riocuru";
import { createEndpoint } from "../AwsCommon.js";
import { createTagger } from "../AwsTagger.js";

export const createRoute53 = () =>
  createEndpoint({ packageName: "route-53", entryPoint: "Route53" });

export const hostedZoneIdToResourceId = callProp("replace", "/hostedzone/", "");

export const buildRecordName = ({ Name, Type, SetIdentifier }) =>
  pipe(
    tap(() => {
      assert(Name);
      assert(Type);
    }),
    () => `record::${Type}::${Name}`,
    when(() => SetIdentifier, append(`::${SetIdentifier}`))
  )();

//TODO ResourceType
export const Tagger = createTagger({
  methodTagResource: "changeTagsForResource",
  methodUnTagResource: "changeTagsForResource",
  ResourceArn: "ResourceId",
  TagsKey: "AddTags",
  UnTagsKey: "RemoveTagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#changeTagsForResource-property
export const tagResource =
  ({ ResourceType }) =>
  ({ endpoint }) =>
  ({ id }) =>
    pipe(
      (AddTags) => ({ ResourceId: id, AddTags, ResourceType }),
      endpoint().changeTagsForResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#changeTagsForResource-property
export const untagResource =
  ({ ResourceType }) =>
  ({ endpoint }) =>
  ({ id }) =>
    pipe(
      (RemoveTagKeys) => ({ ResourceId: id, RemoveTagKeys, ResourceType }),
      endpoint().changeTagsForResource
    );
