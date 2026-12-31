import assert from "node:assert";
import {
  filter,
  get,
  identity,
  isIn,
  map,
  objOf,
  pipe,
  tap,
  when,
} from "riocuru";
import { retryCall } from "@grucloud/core/Retry.js";

const sendWithRetry =
  ({ method, endpoint, shouldRetryOnException }) =>
  (params) =>
    retryCall({
      name: method,
      fn: () => endpoint[method](params),
      isExpectedResult: () => true,
      shouldRetryOnException,
    });

// For toUnTags: a few services want tags instead of keys to remove them
export const toKeyTags = () => map(objOf("Key"));

// Some of these also want the values, which only the live resource has
export const toLiveTags =
  ({ tagsKey, key }) =>
  ({ live }) =>
  (TagKeys) =>
    pipe(
      { live },
      get(["live", tagsKey], []),
      filter(pipe(get(key), isIn(TagKeys)))
    );

export const createTagger =
  ({
    methodTagResource = "tagResource",
    methodUnTagResource = "untagResource",
    ResourceArn = "ResourceArn",
    TagsKey = "Tags",
    UnTagsKey = "TagKeys",
    toUnTags = () => identity,
    shouldRetryOnException = () => false,
  }) =>
  ({ buildArn, additionalParams }) => ({
    tagResource:
      ({ endpoint, endpointConfig }) =>
      ({ live }) =>
        pipe(
          tap((Tags) => {
            assert(Tags);
            assert(endpoint);
            assert(endpoint()[methodTagResource]);
            assert(buildArn(live));
          }),
          (Tags) => ({ [ResourceArn]: buildArn(live), [TagsKey]: Tags }),
          when(
            () => additionalParams,
            (input) => ({ ...input, ...additionalParams(live) })
          ),

          sendWithRetry({
            method: methodTagResource,
            endpoint: endpoint(endpointConfig),
            shouldRetryOnException,
          })
        ),
    untagResource:
      ({ endpoint, endpointConfig }) =>
      ({ live }) =>
        pipe(
          tap((TagKeys) => {
            assert(TagKeys);
            assert(endpoint()[methodUnTagResource]);
            assert(buildArn(live));
          }),
          toUnTags({ live }),
          (unTags) => ({
            [ResourceArn]: buildArn(live),
            [UnTagsKey]: unTags,
          }),
          when(
            () => additionalParams,
            (input) => ({ ...input, ...additionalParams(live) })
          ),
          sendWithRetry({
            method: methodUnTagResource,
            endpoint: endpoint(endpointConfig),
            shouldRetryOnException,
          })
        ),
  });
