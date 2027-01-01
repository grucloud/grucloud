import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe, tryCatch } from "riocuru";
import { AppConfigHostedConfigurationVersion } from "../AppConfigHostedConfigurationVersion.js";

const config = {
  region: "us-east-1",
  partition: "aws",
  accountId: () => "123456789012",
};

const { getById } = AppConfigHostedConfigurationVersion();

const VERSION = {
  ApplicationId: "app",
  ConfigurationProfileId: "profile",
  VersionNumber: 1,
  ContentType: "text/plain",
};

const HELLO = Buffer.from("hello");

const JSON_CONTENT = Buffer.from('{"a":1}');

const EMPTY = new Uint8Array();

const readContent = (fields) =>
  pipe({ ...VERSION, ...fields }, getById.decorate({ config }), get("Content"));

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("AppConfig::HostedConfigurationVersion content", () => {
  it("is text", () =>
    pipe({ Content: HELLO }, readContent, assertEqual("hello")));

  it("is parsed when it is JSON", () =>
    pipe(
      { ContentType: "application/json", Content: JSON_CONTENT },
      readContent,
      assertEqual({ a: 1 })
    ));

  it("may be empty", () =>
    pipe({ Content: EMPTY }, readContent, assertEqual("")));

  it("must exist", () =>
    pipe(
      {},
      tryCatch(readContent, get("message")),
      assertEqual("no Content in the version")
    ));
});
