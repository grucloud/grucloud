import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe, tap } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { RestApi } from "../RestApi.js";

const { decorate } = RestApi({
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

  it("builds the paths of the schema", () =>
    pipe({ calls: [] }, fetchApi, get("schema.paths"), (paths) => {
      assert.deepEqual(paths, {
        "/": {},
        "/pets": {
          "x-amazon-apigateway-any-method": toOpenApi("ANY-operation"),
          head: toOpenApi("HEAD-operation"),
          post: toOpenApi("POST-operation"),
        },
      });
    }));
});
