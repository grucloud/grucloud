import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { get, identity, noop, pipe, tap } from "riocuru";
import { generateCode } from "../gencodeTester.js";

// A resource whose properties are written as they are
const spec = {
  type: "Thing",
  group: "Test",
  groupType: "Test::Thing",
  findName: () => get("name"),
  findId: () => get("name"),
  filterLive: () => identity,
  omitProperties: ["name"],
  omitPropertiesExtra: [],
  propertiesDefaultArray: [],
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const generate = pipe(
  (properties) => ({ spec, lives: [{ name: "thing", ...properties }] }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const assertIncludes = (expected) =>
  tap((code) => assert.ok(code.includes(expected), code));

describe("gencode account id", () => {
  it("is not written in the properties", (t) =>
    pipe(
      {
        Bucket: "logs-123456789012",
        Variables: { URI: "s3://logs-123456789012/a" },
        Buckets: ["logs-123456789012"],
      },
      silence(t),
      generate,
      assertIncludes("properties: ({ config }) => ({"),
      assertIncludes("Bucket: `logs-${config.accountId()}`"),
      assertIncludes("URI: `s3://logs-${config.accountId()}/a`"),
      assertIncludes("Buckets: [`logs-${config.accountId()}`]")
    ));

  it("escapes the rest of the text", (t) =>
    pipe(
      { HomeDirectory: "/logs-123456789012/${transfer:Username}/`\\d" },
      silence(t),
      generate,
      assertIncludes(
        "`/logs-${config.accountId()}/\\${transfer:Username}/\\`\\\\d`"
      )
    ));

  it("leaves the other texts as they are", (t) =>
    pipe(
      { HomeDirectory: "/logs/${transfer:Username}" },
      silence(t),
      generate,
      assertIncludes('HomeDirectory: "/logs/${transfer:Username}"')
    ));
});
