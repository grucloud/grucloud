import assert from "node:assert";
import { pipe, tap, when } from "riocuru";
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

export const createTagger =
  ({
    methodTagResource = "tagResource",
    methodUnTagResource = "untagResource",
    ResourceArn = "ResourceArn",
    TagsKey = "Tags",
    UnTagsKey = "TagKeys",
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
          (TagKeys) => ({
            [ResourceArn]: buildArn(live),
            [UnTagsKey]: TagKeys,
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
