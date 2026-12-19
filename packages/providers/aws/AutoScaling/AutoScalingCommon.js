import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get, filter, pick, not, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

export const compare = compareAws({
  getLiveTags: pipe([
    get("Tags", []),
    filter(not(eq(get("Key"), "AmazonECSManaged"))),
    map(pick(["Key", "Value"])),
  ]),
});
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AutoScaling.html#createOrUpdateTags-property
export const tagResource =
  ({ ResourceType, property }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(endpoint);
        assert(live);
      }),
      map(
        defaultsDeep({
          PropagateAtLaunch: false,
          ResourceType,
          ResourceId: live[property],
        })
      ),
      tap((params) => {
        assert(true);
      }),
      (Tags) => ({ Tags }),
      endpoint().createOrUpdateTags,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AutoScaling.html#deleteTags-property
export const untagResource =
  ({ ResourceType, property }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(endpoint);
        assert(live);
      }),
      map((Key) => ({
        Key,
        ResourceType,
        ResourceId: live[property],
      })),
      (Tags) => ({ Tags }),
      endpoint().deleteTags,
    ]);
