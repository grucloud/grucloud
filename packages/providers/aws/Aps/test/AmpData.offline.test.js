import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { AmpAlertManagerDefinition } from "../AmpAlertManagerDefinition.js";
import { AmpRuleGroupsNamespace } from "../AmpRuleGroupsNamespace.js";

const live = { workspaceId: "ws-1" };

const YAML = "groups:\n  - name: test\n";

// AWS returns the bytes of the YAML document
const RESPONSE = { data: new TextEncoder().encode(YAML) };

const decorateWith = pipe(
  get("getById.decorate"),
  applyTo({ live }),
  applyTo(RESPONSE),
  get("data")
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("Aps", () => {
  it("reads the rules as text", () =>
    pipe(AmpRuleGroupsNamespace({}), decorateWith, assertEqual(YAML)));

  it("reads the alert manager definition as text", () =>
    pipe(AmpAlertManagerDefinition({}), decorateWith, assertEqual(YAML)));
});
