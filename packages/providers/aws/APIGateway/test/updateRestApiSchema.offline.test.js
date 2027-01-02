import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  assign,
  filterOut,
  first,
  get,
  map,
  omit,
  pipe,
  set,
  tap,
  startsWith,
} from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { RestApi } from "../RestApi.js";
import { createCost } from "../../AwsCost.js";

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...RestApi({ cost: createCost(), compare: compareAws({ tagsKey: "tags" }) }),
};

const RESULTS = {
  getResources: {
    items: [
      { path: "/", id: "root" },
      { path: "/pets", id: "pets" },
      { path: "/pets/{petId}", id: "pet" },
      { path: "/old", id: "old" },
      { path: "/old/{id}", id: "old-child" },
    ],
  },
  getAuthorizers: {
    items: [
      { name: "kept", id: "auth-kept" },
      { name: "removed", id: "auth-removed" },
    ],
  },
};

const METHODS = [
  "getResources",
  "getAuthorizers",
  "deleteMethod",
  "deleteResource",
  "putRestApi",
  "deleteModel",
  "deleteAuthorizer",
];

// Records the calls: [name, params]
const createCall = (calls) => (name) =>
  pipe(
    (params) => [name, params],
    tap((call) => {
      calls.push(call);
    }),
    () => RESULTS[name]
  );

const createEndpoint = (calls) =>
  pipe(
    METHODS,
    map((name) => [name, createCall(calls)(name)]),
    Object.fromEntries,
    (methods) => () => methods
  );

const toMethod = (properties) => ({
  "x-amazon-apigateway-integration": {
    type: "MOCK",
    responses: { default: { statusCode: "200" } },
    ...properties,
  },
});

const mock = toMethod({});

const ref = (name) => ({ $ref: `#/components/schemas/${name}` });

const live = {
  paths: {
    "/": { get: toMethod({ responseTransferMode: "BUFFERED" }) },
    "/pets": { get: mock, post: mock },
    "/pets/{petId}": { "x-amazon-apigateway-any-method": mock },
    "/old": {},
    "/old/{id}": { get: mock },
  },
  components: {
    schemas: {
      Empty: { type: "object" },
      Pet: { type: "object" },
      Pets: { type: "array", items: ref("Pet") },
    },
    securitySchemes: { kept: { type: "apiKey" }, removed: { type: "apiKey" } },
  },
};

const API = { id: "my-id", name: "my-api", schema: live };

const compareWithLive = (payload) =>
  spec.compare({ ...spec, target: payload, live: API, lives: [], config: {} });

const isRead = pipe(first, startsWith("get"));

// Returns the calls which change the API
const updateTo = (schema) =>
  pipe(
    { calls: [], payload: { name: "my-api", schema } },
    assign({
      diff: pipe(get("payload"), compareWithLive),
      endpoint: pipe(get("calls"), createEndpoint),
    }),
    tap((input) => spec.update.preUpdate(input)(API)),
    get("calls"),
    filterOut(isRead)
  );

const merge = (schema) => [
  "putRestApi",
  { restApiId: "my-id", mode: "merge", body: JSON.stringify(schema) },
];

const deleteMethod = ({ resourceId, httpMethod }) => [
  "deleteMethod",
  { restApiId: "my-id", resourceId, httpMethod },
];

const assertCalls = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("RestApi update", () => {
  it("does not send a schema which did not change", () =>
    pipe(live, updateTo, assertCalls([])));

  it("only adds a new method", () =>
    pipe(live, set(["paths", "/pets", "delete"], mock), (schema) =>
      pipe(schema, updateTo, assertCalls([merge(schema)]))
    ));

  it("replaces a method which changed", () =>
    pipe(
      live,
      set(["paths", "/pets", "post"], toMethod({ type: "HTTP" })),
      (schema) =>
        pipe(
          schema,
          updateTo,
          assertCalls([
            deleteMethod({ resourceId: "pets", httpMethod: "POST" }),
            merge(schema),
          ])
        )
    ));

  it("deletes a path with its children, and keeps the parent of a path", () =>
    pipe(
      live,
      omit([
        ["paths", "/old"],
        ["paths", "/old/{id}"],
        ["paths", "/pets"],
      ]),
      (schema) =>
        pipe(
          schema,
          updateTo,
          assertCalls([
            deleteMethod({ resourceId: "pets", httpMethod: "GET" }),
            deleteMethod({ resourceId: "pets", httpMethod: "POST" }),
            deleteMethod({ resourceId: "old-child", httpMethod: "GET" }),
            ["deleteResource", { restApiId: "my-id", resourceId: "old" }],
            merge(schema),
          ])
        )
    ));

  it("deletes a method for any verb", () =>
    pipe(
      live,
      omit([["paths", "/pets/{petId}", "x-amazon-apigateway-any-method"]]),
      (schema) =>
        pipe(
          schema,
          updateTo,
          assertCalls([
            deleteMethod({ resourceId: "pet", httpMethod: "ANY" }),
            merge(schema),
          ])
        )
    ));

  it("deletes the models after the ones which use them, and the authorizers", () =>
    pipe(
      live,
      omit([
        "components.schemas.Pet",
        "components.schemas.Pets",
        "components.securitySchemes.removed",
      ]),
      (schema) =>
        pipe(
          schema,
          updateTo,
          assertCalls([
            merge(schema),
            ["deleteModel", { restApiId: "my-id", modelName: "Pets" }],
            ["deleteModel", { restApiId: "my-id", modelName: "Pet" }],
            [
              "deleteAuthorizer",
              { restApiId: "my-id", authorizerId: "auth-removed" },
            ],
          ])
        )
    ));
});
