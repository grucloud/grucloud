import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, filterOut, forEach, get, pipe, pluck } from "riocuru";
import { costAssertions } from "../../test/costAssertions.js";
import createSpecs from "../RedshiftServerlessSpec.js";

const { assertPriced } = costAssertions(createSpecs);

describe("RedshiftServerlessCost", () => {
  it("is free when no query runs", () =>
    pipe(
      ["Namespace", "ResourcePolicy", "UsageLimit"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not bill the base capacity of an idle workgroup", () => {
    assertPriced({
      type: "Workgroup",
      properties: { workgroupName: "default", baseCapacity: 128 },
      expected: [],
    });
  });

  it("does not know the price of a snapshot and of an endpoint", () =>
    pipe(
      createSpecs,
      applyTo({ config: { region: "us-east-1" } }),
      filterOut(get("cost")),
      pluck("type"),
      (types) => assert.deepEqual(types, ["EndpointAccess", "Snapshot"])
    ));
});
