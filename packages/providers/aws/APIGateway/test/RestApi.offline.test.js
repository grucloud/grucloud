import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, identity, map, noop, pipe, set, tap } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { generateCode } from "../../gencodeTester.js";
import { RestApi } from "../RestApi.js";

const compare = compareAws({ tagsKey: "tags" });

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...RestApi({ compare }),
  group: "APIGateway",
  groupType: "APIGateway::RestApi",
};

const toIntegration = (properties) => ({
  "x-amazon-apigateway-integration": { type: "MOCK", ...properties },
});

// An API with one method, GET /
const createApi = (properties) => ({
  id: "my-id",
  name: "my-api",
  deployments: [],
  schema: {
    openapi: "3.0.1",
    paths: { "/": { get: toIntegration(properties) } },
  },
});

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const generate = pipe(
  createApi,
  (api) => ({ spec, lives: [api] }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const hasDiff = ({ target, live }) =>
  spec.compare({ ...spec, target, live, lives: [], config: {} }).hasDataDiff;

const hasDiffWithDefault = (properties) =>
  hasDiff({
    target: createApi(properties),
    live: createApi({ responseTransferMode: "BUFFERED" }),
  });

const EMPTY = { title: "Empty Schema", type: "object" };

const ERROR = {
  title: "Error Schema",
  type: "object",
  properties: { message: { type: "string" } },
};

const PET = { title: "Pet", type: "object" };

// As returned for a new API
const NEW_API_MODELS = {
  Empty: { $schema: "http://json-schema.org/draft-04/schema#", ...EMPTY },
  Error: { $schema: "http://json-schema.org/draft-04/schema#", ...ERROR },
};

const createApiWithModels = ({ models, integration = {} }) =>
  pipe(integration, createApi, set("schema.components", { schemas: models }));

const hasModelsDiff = ({ target, live }) =>
  pipe(
    { target: { models: target }, live: { models: live } },
    map(createApiWithModels),
    hasDiff
  );

const generateModels = pipe(
  createApiWithModels,
  (api) => ({ spec, lives: [api] }),
  generateCode,
  readCode
);

// The method answers with this model
const addResponseModel = (name) =>
  set("schema.paths./.get.responses.200.content", {
    "application/json": { schema: { $ref: `#/components/schemas/${name}` } },
  });

const addPath = set("schema.paths./other", { get: toIntegration({}) });

describe("RestApi", () => {
  it("gencode does not write the default responseTransferMode", (t) =>
    pipe({ responseTransferMode: "BUFFERED" }, silence(t), generate, (code) => {
      assert.match(code, /type: "MOCK"/);
      assert.doesNotMatch(code, /responseTransferMode/);
    }));

  it("gencode writes the other responseTransferMode", (t) =>
    pipe({ responseTransferMode: "STREAM" }, silence(t), generate, (code) => {
      assert.match(code, /responseTransferMode: "STREAM"/);
    }));

  it("no update with or without the default responseTransferMode", () => {
    assert.equal(hasDiffWithDefault({}), false);
    assert.equal(
      hasDiffWithDefault({ responseTransferMode: "BUFFERED" }),
      false
    );
    assert.equal(hasDiffWithDefault({ responseTransferMode: "STREAM" }), true);
  });

  it("updates when a path is removed", () =>
    pipe(
      {},
      createApi,
      all({ target: identity, live: addPath }),
      hasDiff,
      (actual) => {
        assert.equal(actual, true);
      }
    ));

  // The AWS Emulator keeps them after the upload of a schema
  it("no update for the default models of a new API", () => {
    assert.equal(hasModelsDiff({ target: {}, live: NEW_API_MODELS }), false);
  });

  it("no update when only the example has the default models", () => {
    assert.equal(
      hasModelsDiff({ target: { Empty: EMPTY, Error: ERROR }, live: {} }),
      false
    );
  });

  it("updates for the other models", () => {
    assert.equal(hasModelsDiff({ target: {}, live: { Pet: PET } }), true);
    assert.equal(hasModelsDiff({ target: { Pet: PET }, live: {} }), true);
  });

  it("updates for a default model which was modified", () => {
    assert.equal(
      hasModelsDiff({
        target: { Error: { ...ERROR, title: "My Error" } },
        live: NEW_API_MODELS,
      }),
      true
    );
  });

  it("updates for a default model which is used", () =>
    pipe(
      { target: { Empty: EMPTY }, live: {} },
      map((models) => createApiWithModels({ models })),
      map(addResponseModel("Empty")),
      hasDiff,
      (actual) => {
        assert.equal(actual, true);
      }
    ));

  it("gencode leaves out the default models", (t) =>
    pipe(
      { models: { ...NEW_API_MODELS, Pet: PET } },
      silence(t),
      generateModels,
      (code) => {
        assert.match(code, /Pet: \{/);
        assert.doesNotMatch(code, /Empty|Error/);
      }
    ));

  it("gencode writes a default model which is used", (t) =>
    pipe(
      { models: NEW_API_MODELS },
      silence(t),
      createApiWithModels,
      addResponseModel("Empty"),
      (api) => ({ spec, lives: [api] }),
      generateCode,
      readCode,
      (code) => {
        assert.match(code, /Empty: \{/);
        assert.doesNotMatch(code, /Error/);
      }
    ));

  it("no update for the parent paths added by AWS", () =>
    pipe(
      {},
      createApi,
      all({ target: identity, live: set("schema.paths./parent", {}) }),
      hasDiff,
      (actual) => {
        assert.equal(actual, false);
      }
    ));
});
