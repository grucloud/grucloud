import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import {
  all,
  eq,
  get,
  identity,
  objOf,
  pipe,
  pluck,
  switchCase,
  tap,
} from "riocuru";
import { AwsClient } from "../AwsClient.js";

const spec = { type: "Thing", group: "Test", groupType: "Test::Thing" };

const config = { region: "us-east-1", providerName: "aws" };

const FIRST = { Things: [{ Name: "first" }] };
const SECOND = { Things: [{ Name: "second" }] };

// An operation of two pages
const createOperation = ({ input, next, last }) => ({
  listThings: mock.fn(
    switchCase(
      eq(get(input), "token-2"),
      () => last,
      () => next
    )
  ),
});

const createClient = ({ listThings }) =>
  AwsClient({ spec, config })(() => ({ listThings }));

const list = ({ operation, options }) =>
  createClient(operation).getList({
    method: "listThings",
    getParam: "Things",
    ...options,
  })({ params: { Scope: "all" } });

const lives = {
  getByType: () => () => [{ name: "parent", live: { ParentId: "id-1" } }],
};

const listWithParent = ({ operation, options }) =>
  createClient(operation).getListWithParent({
    parent: { type: "Parent", group: "Test" },
    pickKey: identity,
    method: "listThings",
    getParam: "Things",
    decorate:
      ({ parent }) =>
      (item) => ({ ...item, ...parent }),
    ...options,
  })({ lives, config });

const readNames = ({ read, ...pages }) =>
  pipe(
    pages,
    all({ operation: createOperation, options: get("options") }),
    read,
    pluck("Name")
  );

const assertNames = (expected) => (names) => assert.deepEqual(names, expected);

const TOKENS = [
  ["NextToken", "NextToken"],
  ["nextToken", "nextToken"],
  ["NextMarker", "Marker"],
  ["Marker", "Marker"],
  ["position", "position"],
  ["NextPageToken", "PageToken"],
];

describe("the pages of a list", () => {
  TOKENS.forEach(([output, input]) =>
    it(
      `are all read with ${output}`,
      pipe(
        () => ({
          read: list,
          input,
          next: { ...FIRST, [output]: "token-2" },
          last: SECOND,
        }),
        readNames,
        assertNames(["first", "second"])
      )
    )
  );

  it("are all read for each parent", () =>
    pipe(
      {
        read: listWithParent,
        input: "nextToken",
        next: { ...FIRST, nextToken: "token-2" },
        last: SECOND,
      },
      readNames,
      assertNames(["first", "second"])
    ));

  it("are all read when the token is next to the items", () =>
    pipe(
      {
        read: list,
        input: "Marker",
        next: {
          DistributionList: {
            Items: [{ Name: "first" }],
            NextMarker: "token-2",
          },
        },
        last: { DistributionList: { Items: [{ Name: "second" }] } },
        options: { getParam: "DistributionList.Items" },
      },
      readNames,
      assertNames(["first", "second"])
    ));

  // EFS and Route 53 send back the Marker that they received
  it("stop when the service only sends back the token", () =>
    pipe(
      {
        read: list,
        input: "Marker",
        next: { ...FIRST, NextMarker: "token-2" },
        last: { ...SECOND, Marker: "token-2" },
      },
      readNames,
      assertNames(["first", "second"])
    ));

  it("use the names of the resource", () =>
    pipe(
      {
        read: list,
        input: "NextMarker",
        next: { ...FIRST, NextMarker: "token-2" },
        last: SECOND,
        options: { paging: [["NextMarker", "NextMarker"]] },
      },
      readNames,
      assertNames(["first", "second"])
    ));

  it("stop at the first one when the resource asks for it", () =>
    pipe(
      {
        read: listWithParent,
        input: "nextToken",
        next: { ...FIRST, nextToken: "token-2" },
        last: SECOND,
        options: { paging: [] },
      },
      readNames,
      assertNames(["first"])
    ));

  it("keep the parameters of the first request", () =>
    pipe(
      { input: "nextToken", next: { nextToken: "token-2" }, last: {} },
      createOperation,
      objOf("operation"),
      tap(list),
      get("operation.listThings.mock.calls"),
      pluck("arguments"),
      (requests) =>
        assert.deepEqual(requests, [
          [{ Scope: "all" }],
          [{ Scope: "all", nextToken: "token-2" }],
        ])
    ));
});
