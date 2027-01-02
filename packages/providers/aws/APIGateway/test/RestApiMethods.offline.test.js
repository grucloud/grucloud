import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, keys, pipe, tap } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { RestApi } from "../RestApi.js";
import { createCost } from "../../AwsCost.js";

const { decorate } = RestApi({
  cost: createCost(),
  compare: compareAws({ tagsKey: "tags" }),
}).getById;

const config = {
  region: "us-east-1",
  partition: "aws",
  accountId: () => "123456789012",
};

const toMethod = (httpMethod) => ({
  httpMethod,
  authorizationType: "NONE",
  operationName: `${httpMethod}-operation`,
  methodResponses: { 200: { statusCode: "200" } },
  methodIntegration: {
    type: "MOCK",
    timeoutInMillis: 29000,
    integrationResponses: { 200: { statusCode: "200" } },
  },
});

const INTEGRATION = "x-amazon-apigateway-integration";

const UNSORTED_METHOD = {
  httpMethod: "GET",
  authorizationType: "NONE",
  methodIntegration: {
    uri: "my-uri",
    type: "AWS",
    integrationResponses: { 200: { statusCode: "200" } },
    httpMethod: "POST",
    credentials: "my-role",
  },
};

const RESOURCES = {
  items: [
    {
      id: "pets",
      path: "/pets",
      resourceMethods: {
        POST: toMethod("POST"),
        ANY: toMethod("ANY"),
        HEAD: toMethod("HEAD"),
      },
    },
    { id: "root", path: "/" },
    {
      id: "sorted",
      path: "/sorted",
      resourceMethods: { GET: UNSORTED_METHOD },
    },
  ],
};

const toOpenApi = (operationId) => ({
  operationId,
  responses: { 200: { description: "200 response" } },
  "x-amazon-apigateway-integration": {
    type: "MOCK",
    responses: { default: { statusCode: "200" } },
  },
});

// Records the parameters of getResources. getMethod is missing: calling it fails.
const createEndpoint = (calls) => () => ({
  getResources: pipe(
    tap((params) => {
      calls.push(params);
    }),
    () => RESOURCES
  ),
  getModels: () => ({ items: [] }),
  getAuthorizers: () => ({ items: [] }),
  getDeployments: () => ({ items: [] }),
});

const fetchApi = ({ calls }) =>
  pipe(
    { id: "my-id", name: "my-api" },
    decorate({ endpoint: createEndpoint(calls), config })
  );

describe("RestApi methods", () => {
  it("reads all the methods with one request", () =>
    pipe({ calls: [] }, tap(fetchApi), get("calls"), (calls) => {
      assert.deepEqual(calls, [
        { restApiId: "my-id", embed: ["methods"], limit: 500 },
      ]);
    }));

  // In the order of AWS: the AWS Emulator returns them in another one
  it("sorts the keys of the integration", () =>
    pipe(
      { calls: [] },
      fetchApi,
      get(["schema", "paths", "/sorted", "get", INTEGRATION]),
      keys,
      (actual) => {
        assert.deepEqual(actual, [
          "credentials",
          "httpMethod",
          "type",
          "uri",
          "responses",
        ]);
      }
    ));

  it("builds the paths of the schema", () =>
    pipe({ calls: [] }, fetchApi, get("schema.paths"), (paths) => {
      assert.deepEqual(paths, {
        "/": {},
        "/sorted": {
          get: {
            [INTEGRATION]: {
              type: "AWS",
              uri: "my-uri",
              httpMethod: "POST",
              credentials: "my-role",
              responses: { default: { statusCode: "200" } },
            },
          },
        },
        "/pets": {
          "x-amazon-apigateway-any-method": toOpenApi("ANY-operation"),
          head: toOpenApi("HEAD-operation"),
          post: toOpenApi("POST-operation"),
        },
      });
    }));
});
