import assert from "node:assert";
import rubico from "rubico";
const { pipe, omit, tap, assign, fork, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, values, flatten, isObject } = rubicoX;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const ignoreErrorCodes = ["NotFoundException"];

export const buildPayloadDescriptionTags = pipe([
  tap((params) => {
    assert(true);
  }),
  assign({
    description: pipe([
      ({ Description = "", Tags }) =>
        `${Description} tags:${JSON.stringify(Tags)}`,
      callProp("trim"),
    ]),
  }),
  omit(["tags"]),
]);

export const diffToPatch = ({ diff }) =>
  pipe([
    () => diff,
    tap((params) => {
      assert(true);
    }),

    fork({
      add: pipe([
        get("liveDiff.added", {}),
        Object.entries,
        map(([key, value]) => ({
          op: "replace",
          path: `/${key}`,
          value: diff.target[key],
        })),
      ]),
      replace: pipe([
        get("liveDiff.updated", {}),
        Object.entries,
        map(([key, value]) => ({
          op: "replace",
          path: `/${key}`,
          value: diff.target[key],
        })),
      ]),
    }),
    values,
    flatten,
  ])();

export const filterPayloadRestApiPolicy = ({ policy, id }) =>
  pipe([
    tap((name) => {
      assert(id);
      assert(policy);
    }),
    () => policy,
    JSON.stringify,
    (value) => ({ op: "replace", path: "/policy", value }),
    (patchOperation) => ({
      restApiId: id,
      patchOperations: [patchOperation],
    }),
  ])();
