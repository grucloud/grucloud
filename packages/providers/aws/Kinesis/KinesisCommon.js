import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign, pick, reduce } = rubico;

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#addTagsToStream-property
export const tagResource =
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live.StreamName);
      }),
      reduce((acc, elem) => ({ ...acc, [elem.Key]: elem.Value }), {}),
      (Tags) => ({ StreamName: live.StreamName, Tags }),
      endpoint().addTagsToStream,
    ]);
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#removeTagsFromStream-property
export const untagResource =
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live.StreamName);
      }),
      (TagKeys) => ({ StreamName: live.StreamName, TagKeys }),
      endpoint().removeTagsFromStream,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#listTagsForStream-property
export const assignTags = ({ endpoint }) =>
  pipe([
    assign({
      Tags: pipe([
        pick(["StreamName"]),
        endpoint().listTagsForStream,
        get("Tags"),
      ]),
    }),
  ]);
