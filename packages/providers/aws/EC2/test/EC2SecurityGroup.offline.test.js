import assert from "node:assert";
import { describe, it } from "node:test";
import vm from "node:vm";
import * as riocuru from "riocuru";
import { EC2SecurityGroup } from "../EC2SecurityGroup.js";

const { applyTo, get, identity, pipe } = riocuru;

const { addCode } = EC2SecurityGroup({ compare: identity });

const lives = [{ id: "arn:cluster", name: "my-cluster" }];

const toLive = ({ name, cluster }) => ({
  name,
  live: { Tags: [{ Key: "aws:eks:cluster-name", Value: cluster }] },
});

const resources = [
  { name: "no-tags", live: {} },
  toLive({ name: "sg-other", cluster: "other-cluster" }),
  toLive({ name: "sg-mine", cluster: "my-cluster" }),
];

// Runs the generated code with the helpers given to createResources
const run = (code) => vm.runInNewContext(`({${code}})`, { ...riocuru });

const assertEqual = (expected) => (actual) =>
  assert.strictEqual(actual, expected);

describe("EC2SecurityGroup", () => {
  it("the generated code finds the security group of the EKS cluster", () =>
    pipe(
      {
        lives,
        resource: { dependencies: [{ type: "Cluster", ids: ["arn:cluster"] }] },
      },
      addCode,
      run,
      get("filterLives"),
      applyTo({ resources }),
      get("name"),
      assertEqual("sg-mine")
    ));

  it("no code is added without an EKS cluster", () =>
    pipe(
      { lives, resource: { dependencies: [] } },
      addCode,
      assertEqual(undefined)
    ));
});
