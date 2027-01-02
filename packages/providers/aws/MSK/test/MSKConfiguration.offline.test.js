import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe, tryCatch } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { MSKConfiguration } from "../MSKConfiguration.js";

const { getById } = MSKConfiguration({ cost: createCost() });

const LIVE = { Arn: "arn:configuration", LatestRevision: { Revision: 1 } };

const PROPERTIES = Buffer.from("a=1");

const EMPTY = new Uint8Array();

const readProperties = (revision) =>
  pipe(
    LIVE,
    getById.decorate({
      endpoint: () => ({ describeConfigurationRevision: () => revision }),
    }),
    get("ServerProperties")
  );

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("MSK::Configuration server properties", () => {
  it("are text", () =>
    pipe({ ServerProperties: PROPERTIES }, readProperties, assertEqual("a=1")));

  it("may be empty", () =>
    pipe({ ServerProperties: EMPTY }, readProperties, assertEqual("")));

  it("must exist", () =>
    pipe(
      {},
      tryCatch(readProperties, get("message")),
      assertEqual("no ServerProperties in the revision")
    ));
});
