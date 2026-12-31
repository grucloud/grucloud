import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, identity, pipe } from "riocuru";
import {
  findUnknownErrors,
  findWrongFields,
  findWrongPaging,
} from "../scripts/schemaNames.js";

const SHAPES = {
  "a#ListThings": { type: "operation", output: { target: "a#ListOutput" } },
  "a#ListOutput": {
    type: "structure",
    members: { ThingList: { target: "a#ThingList" } },
  },
  "a#ThingList": {
    type: "structure",
    members: { Items: { target: "a#Things" } },
  },
  "a#Things": { type: "list", member: { target: "a#Thing" } },
  "a#ThingNotFoundFault": {
    type: "structure",
    traits: {
      "smithy.api#error": "client",
      "aws.protocols#awsQueryError": { code: "ThingNotFound" },
    },
  },
};

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const findIn = (find) =>
  pipe(all({ model: identity, shapes: () => SHAPES }), find);

const toList = (getParam) => ({ getList: { method: "listThings", getParam } });

const PAGED = {
  "a#Service": {
    type: "service",
    traits: {
      "smithy.api#paginated": {
        inputToken: "NextMarker",
        outputToken: "NextMarker",
      },
    },
  },
  "a#ListThings": {
    type: "operation",
    output: { target: "a#ListOutput" },
    traits: { "smithy.api#paginated": { items: "Things" } },
  },
  "a#ListOutput": {
    type: "structure",
    members: { NextMarker: { target: "smithy.api#String" } },
  },
};

const findPaging = (paging) =>
  findWrongPaging({
    shapes: PAGED,
    model: { getList: { method: "listThings", paging } },
  });

describe("the names of the schemas", () => {
  it("accepts the fields that the operation gives", () =>
    pipe("ThingList.Items", toList, findIn(findWrongFields), assertEqual([])));

  it("finds a field that the operation does not give", () =>
    pipe(
      "Things",
      toList,
      findIn(findWrongFields),
      assertEqual(['getParam "Things": listThings gives ThingList'])
    ));

  it("reads the lists which are functions", () =>
    pipe(
      {
        getList: ({ client }) =>
          client.getListWithParent({
            method: "listThings",
            getParam: "ThingList.Item",
          }),
      },
      findIn(findWrongFields),
      assertEqual(['getParam "ThingList.Item": listThings gives ThingList'])
    ));

  it("finds the errors that the service does not have", () =>
    pipe(
      {
        ignoreErrorCodes: ["ThingNotFoundFault", "ThingNotFound"],
        getById: { ignoreErrorCodes: ["ThingNotFoundException"] },
        destroy: { ignoreErrorCodes: ["ValidationException"] },
      },
      findIn(findUnknownErrors),
      assertEqual(["ThingNotFoundException"])
    ));

  it("does not check the errors of a service which lists none", () =>
    pipe(
      { shapes: {}, model: { ignoreErrorCodes: ["InvalidVpcID.NotFound"] } },
      findUnknownErrors,
      assertEqual([])
    ));

  it("does not check the errors which also have a code", () =>
    pipe(
      {
        shapes: {
          "a#NotFoundException": {
            members: { code: {} },
            traits: { "smithy.api#error": "client" },
          },
        },
        model: { ignoreErrorCodes: ["DoesNotExist"] },
      },
      findUnknownErrors,
      assertEqual([])
    ));

  it("finds a list which does not send its token back", () =>
    assert.deepEqual(findPaging(), [
      "listThings gives NextMarker and wants NextMarker",
    ]));

  it("accepts the names of the resource", () =>
    pipe([["NextMarker", "NextMarker"]], findPaging, assertEqual([])));

  it("accepts a list which only reads the first page", () =>
    pipe([], findPaging, assertEqual([])));
});
