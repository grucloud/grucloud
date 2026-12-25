import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, identity, noop, pipe, set, tap } from "riocuru";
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
