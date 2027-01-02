import assert from "node:assert";
import { describe, it } from "node:test";
import {
  assign,
  callProp,
  eq,
  find,
  get,
  identity,
  map,
  pick,
  pipe,
} from "riocuru";
import { createCost } from "../../AwsCost.js";
import { EKSAddon } from "../EKSAddon.js";
import { EKSNodeGroup } from "../EKSNodeGroup.js";
import EKSSpec from "../EKSSpec.js";

const config = {
  region: "us-east-1",
  providerName: "aws",
  nameKey: "Name",
  managedByKey: "gc-managed-by",
  managedByValue: "grucloud",
  stageTagKey: "gc-stage",
  stage: "dev",
  createdByProviderKey: "gc-created-by-provider",
  projectNameKey: "gc-project-name",
  projectName: "test",
};

const dependencies = {
  cluster: { config: { name: "my-cluster" }, live: { name: "my-cluster" } },
  role: { live: { Arn: "arn:role" } },
  subnets: [{ live: { SubnetId: "subnet-1" } }],
};

const compareNothing = () => identity;

const FUNCTIONS = { compare: compareNothing, cost: createCost() };

const RESOURCES = { NodeGroup: EKSNodeGroup, Addon: EKSAddon };

const toPayload = ({ type, properties }) =>
  pipe(
    FUNCTIONS,
    RESOURCES[type],
    callProp("configDefault", {
      name: "my-resource",
      properties,
      dependencies,
      config,
    })
  );

const findSpec = ({ type }) => pipe({}, EKSSpec, find(eq(get("type"), type)));

// What gc plan compares: the payload with the live resource
const hasDiff = pipe(
  assign({ target: toPayload, spec: findSpec }),
  ({ spec, target, live }) =>
    spec.compare({
      ...pipe(spec, pick(["propertiesDefault", "omitProperties"])),
      target,
      live: { ...target, ...live },
      config,
    }),
  get("hasDiff")
);

const assertDeepEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const nodegroupName = "ng";

const ADDON = { addonName: "vpc-cni" };

describe("EKS defaults", () => {
  it("EKS chooses the image of a node group", () =>
    pipe(
      { type: "NodeGroup", properties: { nodegroupName } },
      toPayload,
      pick(["amiType", "diskSize"]),
      assertDeepEqual({ diskSize: 20 })
    ));

  it("the image which is given is kept", () =>
    pipe(
      {
        type: "NodeGroup",
        properties: { nodegroupName, amiType: "BOTTLEROCKET_x86_64" },
      },
      toPayload,
      get("amiType"),
      assertDeepEqual("BOTTLEROCKET_x86_64")
    ));

  it("the choice of EKS is not a difference, another image is one", () =>
    pipe(
      [
        [{ nodegroupName }, { amiType: "AL2_x86_64" }],
        [{ nodegroupName }, { amiType: "AL2023_x86_64_STANDARD" }],
        [
          { nodegroupName, amiType: "AL2023_x86_64_STANDARD" },
          { amiType: "AL2_x86_64" },
        ],
      ],
      map(([properties, live]) => ({ type: "NodeGroup", properties, live })),
      map(hasDiff),
      map(Boolean),
      assertDeepEqual([false, false, true])
    ));

  it("the version that EKS chooses for an add-on is not a difference", () =>
    pipe(
      [ADDON, { ...ADDON, addonVersion: "v1.12.2-eksbuild.1" }],
      map((properties) => ({
        type: "Addon",
        properties,
        live: { addonVersion: "v1.20.0-eksbuild.1" },
      })),
      map(hasDiff),
      map(Boolean),
      assertDeepEqual([false, true])
    ));
});
