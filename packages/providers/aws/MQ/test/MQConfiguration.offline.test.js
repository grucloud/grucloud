import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe, tryCatch } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { MQConfiguration } from "../MQConfiguration.js";

const {
  create: { filterPayload },
} = MQConfiguration({ cost: createCost() });

const toData = pipe(filterPayload, get("Data"));

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("MQ::Configuration data", () => {
  it("is encoded", () =>
    pipe({ Data: "<broker/>" }, toData, assertEqual("PGJyb2tlci8+")));

  it("may be empty", () => pipe({ Data: "" }, toData, assertEqual("")));

  // AWS creates the configuration first, and then takes its data
  it("must exist before the creation", () =>
    pipe(
      { Name: "my-configuration" },
      tryCatch(toData, get("message")),
      assertEqual("the configuration has no Data")
    ));
});
