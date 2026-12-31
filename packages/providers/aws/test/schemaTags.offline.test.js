import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createTagger, toKeyTags } from "../AwsTagger.js";
import { findWrongTags, hasTagger } from "../scripts/schemaTags.js";

const REQUIRED = { "smithy.api#required": {} };

const toRequired = (target) => ({ target, traits: REQUIRED });

const SHAPES = {
  "a#TagResource": { type: "operation", input: { target: "a#TagInput" } },
  "a#TagInput": {
    type: "structure",
    members: {
      ResourceArn: toRequired("a#Arn"),
      Tags: toRequired("a#Tags"),
    },
  },
  "a#UntagResource": { type: "operation", input: { target: "a#UntagInput" } },
  "a#UntagInput": {
    type: "structure",
    members: {
      ResourceArn: toRequired("a#Arn"),
      TagKeys: toRequired("a#Keys"),
    },
  },
  "a#RemoveTags": { type: "operation", input: { target: "a#TagInput" } },
  "a#Arn": { type: "string" },
  "a#Keys": { type: "list", member: { target: "a#Arn" } },
  "a#Tags": { type: "list", member: { target: "a#Tag" } },
  "a#Tag": {
    type: "structure",
    members: { Key: toRequired("a#Arn"), Value: { target: "a#Arn" } },
  },
};

const TAGS = [{ Key: "Name", Value: "name" }];

const buildArn = () => "arn";

const createResource = ({
  target = { Tags: TAGS },
  tagsKey = "Tags",
  ...tagger
}) => ({
  shapes: SHAPES,
  compare: compareAws({ tagsKey })({}),
  operations: {
    configDefault: () => target,
    tagger: () => pipe({ buildArn }, createTagger(tagger)),
  },
});

const REMOVE_TAGS = { methodUnTagResource: "removeTags", UnTagsKey: "Tags" };

const CHECKS = [
  { name: "accepts the names of the schema", options: {}, expected: [] },
  {
    name: "finds a wrong name",
    options: { UnTagsKey: "Keys" },
    expected: [
      "untagResource: Keys is not one of ResourceArn, TagKeys",
      "untagResource: TagKeys is missing",
    ],
  },
  {
    name: "finds the keys which are sent instead of tags",
    options: REMOVE_TAGS,
    expected: ["removeTags: Tags is not a structure"],
  },
  {
    name: "accepts the keys sent as tags",
    options: { ...REMOVE_TAGS, toUnTags: toKeyTags },
    expected: [],
  },
  {
    name: "finds an operation which does not exist",
    options: { methodTagResource: "addTags" },
    expected: ["addTags: is not an operation"],
  },
  {
    name: "finds a comparison which reads other tags",
    options: { tagsKey: "tags" },
    expected: ["the comparison does not find the tags"],
  },
  {
    name: "does not check a resource without tags",
    options: { target: { Name: "name" }, UnTagsKey: "Keys" },
    expected: [],
  },
];

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("the tags of the schemas", () => {
  CHECKS.forEach(({ name, options, expected }) =>
    it(name, () =>
      pipe(options, createResource, findWrongTags, assertEqual(expected))
    )
  );

  it("finds the resources which have a tagger", () =>
    pipe({}, createResource, hasTagger, assert.ok));

  it("finds the resources which have no tagger", () =>
    pipe({ operations: {} }, hasTagger, assertEqual(undefined)));
});
