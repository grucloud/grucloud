import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  assign,
  defaultsDeep,
  forEach,
  get,
  map,
  noop,
  objOf,
  pipe,
  pluck,
  tap,
} from "riocuru";
import { addTaggedProject, omitOtherProjects } from "../../otherProjects.js";

const tagged = (project) => ({
  Tags: [{ Key: "gc-project-name", Value: project }],
});

const toUsers = pipe(get("usedBy", []), map(objOf("uri")));

const resource = pipe(
  defaultsDeep({ live: {}, providerName: "aws", managedByUs: false }),
  assign({ usedBy: toUsers })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const mine = { live: tagged("mine"), managedByUs: true };
const other = { live: tagged("other") };

const omitOthers = (t) =>
  pipe(
    tap(() => t.mock.method(console, "log", noop)),
    map(resource),
    addTaggedProject,
    omitOtherProjects({ projectName: "mine", providerName: "aws" })
  );

const testKept = ({ name, resources, expected }) =>
  it(name, (t) =>
    pipe(resources, omitOthers(t), pluck("uri"), assertEqual(expected))
  );

const testTags = ({ name, live }) =>
  it(`reads ${name}`, () =>
    pipe(
      [{ live }],
      addTaggedProject,
      get("0.taggedProject"),
      assertEqual("other")
    ));

const TAGS = [
  { name: "Key and Value", live: other.live },
  {
    name: "key and value",
    live: { tags: [{ key: "gc-project-name", value: "other" }] },
  },
  {
    name: "TagKey and TagValue",
    live: { Tags: [{ TagKey: "gc-project-name", TagValue: "other" }] },
  },
  {
    name: "TagsList",
    live: { TagsList: other.live.Tags },
  },
  {
    name: "the tag set of a bucket",
    live: { Tagging: { TagSet: other.live.Tags } },
  },
  { name: "an object", live: { Tags: { "gc-project-name": "other" } } },
  { name: "labels", live: { labels: { "gc-project-name": "other" } } },
];

const CASES = [
  {
    name: "skips another project, and the untagged resources attached to it",
    resources: [
      { uri: "vpc", ...mine, usedBy: ["route"] },
      { uri: "route" },
      { uri: "vpcOther", ...other, usedBy: ["routeOther"] },
      { uri: "routeOther" },
    ],
    expected: ["vpc", "route"],
  },
  {
    name: "keeps the resources without a project",
    resources: [{ uri: "bucket" }, { uri: "role", usedBy: ["bucket"] }],
    expected: ["bucket", "role"],
  },
  {
    name: "keeps a resource of another project used by ours",
    resources: [
      { uri: "vpcOther", ...other, usedBy: ["subnetOther", "instance"] },
      { uri: "subnetOther", ...other, usedBy: ["instance"] },
      { uri: "subnetUnused", ...other },
      { uri: "instance", ...mine },
    ],
    expected: ["vpcOther", "subnetOther", "instance"],
  },
  {
    name: "keeps an untagged resource between ours and another project",
    resources: [
      { uri: "vpc", ...mine, usedBy: ["peering"] },
      { uri: "vpcOther", ...other, usedBy: ["peering"] },
      { uri: "peering" },
    ],
    expected: ["vpc", "vpcOther", "peering"],
  },
  {
    name: "keeps ours in another stage",
    resources: [{ uri: "vpc", live: tagged("mine") }],
    expected: ["vpc"],
  },
  {
    name: "keeps the resources of the other providers",
    resources: [{ uri: "vpc", ...other, providerName: "aws-secondary" }],
    expected: ["vpc"],
  },
];

describe("otherProjects", () => {
  pipe(TAGS, forEach(testTags));
  pipe(CASES, forEach(testKept));

  it("shows what is skipped", (t) =>
    pipe(
      [{ uri: "vpc", ...other }],
      omitOthers(t),
      () => console.log.mock.calls[0].arguments[0],
      assertEqual("Skipped 1 resources of other projects: other.")
    ));
});
