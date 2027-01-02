import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { ECSTaskSet } from "../ECSTaskSet.js";

const CONTEXT = { cost: createCost() };

const PREFIX = "arn:aws:ecs:us-east-1:123456789012:service/";

const readService = (path) =>
  pipe(
    CONTEXT,
    ECSTaskSet,
    get("getById.decorate"),
    applyTo({ endpoint: () => ({}) }),
    applyTo({ id: "ecs-svc/1", serviceArn: `${PREFIX}${path}` }),
    get("service")
  );

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("ECS::TaskSet", () => {
  it("reads the name of its service", () =>
    pipe("api", readService, assertEqual("api")));

  // The long format of the ARNs of ECS: "cluster/api" is not found
  it("leaves the cluster out of the name of its service", () =>
    pipe("cluster/api", readService, assertEqual("api")));
});
