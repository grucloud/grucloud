import assert from "node:assert";
import { applyTo, assign, get, map, pick, pipe, reduce, tap } from "riocuru";
import { createTagger, createTagReader } from "../AwsTagger.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#addTagsToStream-property
export const tagResource =
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      tap((params) => {
        assert(live.StreamName);
      }),
      map(({ Key, Value }) => [Key, Value]),
      Object.fromEntries,
      (Tags) => ({ StreamName: live.StreamName, Tags }),
      endpoint().addTagsToStream
    );
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#removeTagsFromStream-property
export const untagResource =
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      tap((params) => {
        assert(live.StreamName);
      }),
      (TagKeys) => ({ StreamName: live.StreamName, TagKeys }),
      endpoint().removeTagsFromStream
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#listTagsForStream-property
export const assignTags = ({ endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        pick(["StreamName"]),
        endpoint().listTagsForStream,
        get("Tags")
      ),
    })
  );

// The consumers of a stream have other operations than the stream
export const ConsumerTagger = createTagger({ ResourceArn: "ResourceARN" });

const toTagsObject = pipe(
  map(({ Key, Value }) => [Key, Value]),
  Object.fromEntries
);

const readConsumerTags = createTagReader({ ResourceArn: "ResourceARN" });

// AWS wants an object to add tags, and gives a list
export const assignConsumerTags = (params) => (live) =>
  pipe(
    params,
    readConsumerTags,
    applyTo(live),
    assign({ Tags: pipe(get("Tags"), toTagsObject) })
  );
