import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { all, identity, map, noop, pipe, tap } from "riocuru";
import { generatorMain } from "@grucloud/core/generatorUtils.js";
import { SSMParameter } from "../SSMParameter.js";

const PREFIX = path.join(tmpdir(), "gc-ssm-");

const parameter = {
  group: "SSM",
  type: "Parameter",
  groupType: "SSM::Parameter",
  providerName: "aws",
};

const provider = {
  name: "aws",
  directory: "",
  getSpecs: () => [{ ...SSMParameter({}), ...parameter }],
};

const toResource = (live) => ({
  ...parameter,
  name: live.Name,
  id: live.Name,
  uri: live.Name,
  dependencies: [],
  live,
});

const toInventory = pipe(
  map(toResource),
  (resources) => ({
    result: { lives: { results: [{ results: [{ resources }] }] } },
  }),
  JSON.stringify
);

const generate = (workingDirectory) =>
  generatorMain({
    providers: [provider],
    providerName: "aws",
    providerType: "aws",
    providerConfig: {
      region: "us-east-1",
      accountId: () => "123456789012",
      filterTags: () => true,
      transformResourceName: () => identity,
      transformResource: () => identity,
    },
    programOptions: { workingDirectory },
    commandOptions: {
      inventory: "inventory.json",
      mapping: "mapping.json",
      outputDir: "",
      outputFile: "resources",
      outputEnv: "default.template.env",
      prompt: false,
    },
  });

const readIn = (file) => (directory) =>
  readFile(path.join(directory, file), "utf-8");

const generateFrom = (parameters) =>
  pipe(
    () => mkdtemp(PREFIX),
    tap((directory) =>
      writeFile(path.join(directory, "inventory.json"), toInventory(parameters))
    ),
    tap(generate),
    all({
      code: readIn("resources.js"),
      env: readIn("default.template.env"),
    })
  )();

describe("SSMParameter", () => {
  it("the value of a SecureString comes from the environment", (t) =>
    pipe(
      [
        { Name: "/my/secret", Type: "SecureString", Value: "my-password" },
        { Name: "/my/text", Type: "String", Value: "my-text" },
      ],
      tap(() => t.mock.method(console, "log", noop)),
      generateFrom,
      ({ code, env }) => {
        assert.doesNotMatch(code, /my-password/);
        assert.match(code, /Value: process\.env\.MY_SECRET_VALUE/);
        assert.match(code, /Value: "my-text"/);
        assert.equal(env, "MY_SECRET_VALUE=\n");
      }
    ));
});
