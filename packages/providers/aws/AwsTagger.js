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
  assign,
  defaultsDeep,
  tryCatch,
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

// Reads the tags of a resource, for the services which do not give them with the resource
export const createTagReader =
  ({
    method = "listTagsForResource",
    ResourceArn = "ResourceArn",
    TagsKey = "Tags",
    field = TagsKey,
  } = {}) =>
  ({ buildArn, additionalParams = () => ({}), endpoint }) =>
    assign({
      [TagsKey]: (live) =>
        pipe(
          live,
          tryCatch(
            pipe(
              buildArn,
              objOf(ResourceArn),
              defaultsDeep(additionalParams(live)),
              endpoint()[method],
              get(field)
            ),
            () => []
          )
        ),
    });

// For the services which replace all the tags when they update a resource: the tags which are
// removed are not in the new ones
export const createReplaceTagger =
  ({ method, ResourceArn, TagsKey = "Tags" }) =>
  ({ buildArn }) => ({
    tagResource:
      ({ endpoint, endpointConfig }) =>
      ({ live }) =>
        pipe(
          (tags) => ({ [ResourceArn]: buildArn(live), [TagsKey]: tags }),
          endpoint(endpointConfig)[method]
        ),
    untagResource: () => () => identity,
  });
