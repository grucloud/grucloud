import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { when } = rubicoX;

export const createTagger =
  ({
    methodTagResource = "tagResource",
    methodUnTagResource = "untagResource",
    ResourceArn = "ResourceArn",
    TagsKey = "Tags",
    UnTagsKey = "TagKeys",
  }) =>
  ({ buildArn, additionalParams }) => ({
    tagResource:
      ({ endpoint, endpointConfig }) =>
      ({ live }) =>
        pipe([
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
          tap((params) => {
            assert(true);
          }),
          endpoint(endpointConfig)[methodTagResource],
        ]),
    untagResource:
      ({ endpoint, endpointConfig }) =>
      ({ live }) =>
        pipe([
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
          endpoint(endpointConfig)[methodUnTagResource],
        ]),
  });
