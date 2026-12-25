import assert from "node:assert";
import { describe, it } from "node:test";
import { eq, find, get, pipe } from "riocuru";
import { CloudWatchEventTarget } from "../CloudWatchEventTarget.js";

const rules = [
  { name: "ecs-managed-capacity-provider-rule", managedByOther: true },
  { name: "my-rule", managedByOther: false },
];

const lives = {
  getByName: () => (name) => pipe(rules, find(eq(get("name"), name))),
};

const isManagedByOther = CloudWatchEventTarget().managedByOther({
  lives,
  config: { providerName: "aws" },
});

describe("CloudWatchEventTarget", () => {
  it("the target of a rule managed by ECS is managed by other", () =>
    assert.equal(
      isManagedByOther({
        Arn: "arn:aws:ecs-capacity-providers:us-east-1:::",
        Rule: "ecs-managed-capacity-provider-rule",
      }),
      true
    ));

  it("the target of a rule of the user is not", () =>
    assert.equal(
      isManagedByOther({
        Arn: "arn:aws:sqs:us-east-1:123456789012:my-queue",
        Rule: "my-rule",
      }),
      false
    ));

  it("the target of a service in the list is, even without its rule", () =>
    assert.equal(
      isManagedByOther({
        Arn: "arn:aws:autoscaling:::",
        Rule: "AutoScalingManagedRule",
      }),
      true
    ));

  it("the target of an unknown rule is not", () =>
    assert.equal(
      isManagedByOther({
        Arn: "arn:aws:sqs:us-east-1:123456789012:my-queue",
        Rule: "unknown",
      }),
      false
    ));
});
