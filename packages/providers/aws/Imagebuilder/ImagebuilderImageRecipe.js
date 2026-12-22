import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  get,
  isEmpty,
  map,
  not,
  or,
  pipe,
  pluck,
  tap,
  tryCatch,
} from "riocuru";
import { randomUUID } from "node:crypto";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import { Tagger } from "./ImagebuilderCommon.js";

const buildArn = () =>
  pipe(
    get("arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ arn }) => {
    assert(arn);
  }),
  ({ arn }) => ({ imageRecipeArn: arn })
);

const putImageRecipePolicy = ({ endpoint }) =>
  pipe(
    tap(({ arn }) => {
      assert(arn);
    }),
    all({ imageRecipeArn: get("arn"), policy: get("policy") }),
    endpoint().putImageRecipePolicy
  );

const decorate =
  ({ endpoint, config }) =>
  (payload) =>
    pipe(
      tap((params) => {
        assert(endpoint);
      }),
      () => payload,
      JSON.stringify,
      JSON.parse,
      ({ version, ...other }) => ({ semanticVersion: version, ...other }),
      (live) =>
        tryCatch(
          pipe(
            () => ({ imageRecipeArn: live.arn }),
            endpoint().getImageRecipePolicy,
            get("policy"),
            JSON.parse,
            (policy) => ({ ...live, policy }),
            omitIfEmpty(["policy"])
          ),
          () => live
        )()
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html
export const ImagebuilderImageRecipe = () => ({
  type: "ImageRecipe",
  package: "imagebuilder",
  client: "Imagebuilder",
  propertiesDefault: {},
  inferName: () =>
    pipe(
      get("name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("arn"),
      tap((id) => {
        assert(id);
      })
    ),
  omitProperties: [
    "owner",
    "arn",
    "state",
    "kmsKeyId",
    "dateCreated",
    "dateUpdated",
  ],
  dependencies: {
    components: {
      type: "Component",
      group: "Imagebuilder",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("components"), pluck("componentArn")),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        components: pipe(
          get("components"),
          map(
            assign({
              componentArn: pipe(
                get("componentArn"),
                replaceWithName({
                  groupType: "Imagebuilder::Component",
                  path: "id",
                  pathLive: "live.id",
                  providerConfig,
                  lives,
                })
              ),
            })
          )
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#getImageRecipe-property
  getById: {
    method: "getImageRecipe",
    getField: "imageRecipe",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#listImageRecipes-property
  getList: {
    method: "listImageRecipes",
    getParam: "imageRecipeSummaryList",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#createImageRecipe-property
  create: {
    method: "createImageRecipe",
    filterPayload: assign({
      ClientToken: () => randomUUID(),
    }),
    pickCreated: ({ payload }) =>
      pipe(({ imageRecipeArn }) => ({ arn: imageRecipeArn })),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => payload,
          tap.if(
            pipe(get("policy"), not(isEmpty)),
            pipe(putImageRecipePolicy({ endpoint, live }))
          )
        )(),
  },
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        () => diff,
        tap.if(
          or(get("liveDiff.added.policy", "liveDiff.updated.policy")),
          pipe(() => payload, putImageRecipePolicy({ endpoint, live }))
        )
      )(),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Imagebuilder.html#deleteImageRecipe-property
  destroy: {
    method: "deleteImageRecipe",
    pickId,
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      })
    )(),
});
