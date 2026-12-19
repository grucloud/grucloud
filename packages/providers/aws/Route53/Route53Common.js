import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, when, append } = rubicoX;
import { createEndpoint } from "../AwsCommon.js";
import { createTagger } from "../AwsTagger.js";

export const createRoute53 = () => createEndpoint("route-53", "Route53");

export const hostedZoneIdToResourceId = callProp("replace", "/hostedzone/", "");

export const buildRecordName = ({ Name, Type, SetIdentifier }) =>
  pipe([
    tap(() => {
      assert(Name);
      assert(Type);
    }),
    () => `record::${Type}::${Name}`,
    when(() => SetIdentifier, append(`::${SetIdentifier}`)),
  ])();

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
    pipe([
      (AddTags) => ({ ResourceId: id, AddTags, ResourceType }),
      endpoint().changeTagsForResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#changeTagsForResource-property
export const untagResource =
  ({ ResourceType }) =>
  ({ endpoint }) =>
  ({ id }) =>
    pipe([
      (RemoveTagKeys) => ({ ResourceId: id, RemoveTagKeys, ResourceType }),
      endpoint().changeTagsForResource,
    ]);
