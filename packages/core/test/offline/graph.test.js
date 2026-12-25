import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildGraphLive } from "../../GraphLive.js";
import { buildGraphTarget } from "../../GraphTarget.js";
import { formatNodeName } from "../../GraphCommon.js";

const createTarget = ({ dependencies = [], ...resource }) => ({
  group: "EC2",
  ...resource,
  getDependencyList: () => dependencies,
});

const vpc = createTarget({ type: "Vpc", name: "vpc" });
const role = createTarget({ group: "IAM", type: "Role", name: "role" });
const subnet = createTarget({
  type: "Subnet",
  name: "subnet",
  dependencies: [vpc, role],
});

const createProvider = ({ name, resources }) => ({
  name,
  getTargetResources: () => resources,
});

const providers = [
  createProvider({ name: "aws", resources: [vpc, subnet, role] }),
];

const createLive = ({ type, group = "EC2", ...resource }) => ({
  groupType: `${group}::${type}`,
  group,
  resources: [
    {
      type,
      group,
      groupType: `${group}::${type}`,
      show: true,
      namespace: "",
      dependencies: [],
      ...resource,
    },
  ],
});

const pod = createLive({
  group: "apps",
  type: "Pod",
  id: "pod-1",
  name: "web",
  namespace: "default",
  dependencies: [
    { type: "Secret", groupType: "core::Secret", ids: [{ name: "password" }] },
    {
      type: "Secret",
      groupType: "core::Secret",
      ids: [{ name: "token", namespace: "default" }],
    },
  ],
});

const secret = createLive({
  group: "core",
  type: "Secret",
  id: "secret-1",
  name: "token",
  namespace: "default",
});

const createLives = (results) => [{ providerName: "aws", results }];

describe("graph", () => {
  it("shortens the long names", function () {
    assert.equal(formatNodeName("a".repeat(31)), "a".repeat(31));
    assert.equal(formatNodeName("a".repeat(40)), `${"a".repeat(32)}...`);
  });
  it("buildGraphTarget", function () {
    const graph = buildGraphTarget({
      providers,
      options: { title: "test", kind: "target", typesExclude: ["IAM"] },
    });
    assert.deepEqual(graph, {
      title: "Project test",
      subtitle: "Target Diagram",
      frames: [
        {
          title: "Provider aws",
          frames: [
            {
              title: "",
              boxes: [
                { id: "Vpc::vpc", type: "EC2::Vpc", name: "vpc" },
                { id: "Subnet::subnet", type: "EC2::Subnet", name: "subnet" },
              ],
            },
          ],
        },
      ],
      arrows: [{ from: "Subnet::subnet", to: "Vpc::vpc" }],
    });
  });
  it("buildGraphTarget, without a title", function () {
    const { title } = buildGraphTarget({
      providers,
      options: { kind: "target" },
    });
    assert.equal(title, "");
  });
  it("buildGraphLive, dependencies by id", function () {
    const graph = buildGraphLive({
      lives: createLives([
        createLive({ type: "Vpc", id: "vpc-1", name: "vpc" }),
        createLive({
          type: "Subnet",
          id: "subnet-1",
          name: "subnet",
          dependencies: [
            { type: "Vpc", groupType: "EC2::Vpc", ids: ["vpc-1", "vpc-2"] },
          ],
        }),
        createLive({ group: "IAM", type: "Role", id: "role-1", name: "role" }),
      ]),
      options: { title: "test", kind: "live" },
    });
    assert.deepEqual(graph, {
      title: "Project test",
      subtitle: "Live Diagram",
      frames: [
        {
          title: "Provider aws",
          frames: [
            {
              title: "",
              boxes: [
                { id: "Vpc::::vpc", type: "EC2::Vpc", name: "vpc" },
                { id: "Subnet::::subnet", type: "EC2::Subnet", name: "subnet" },
              ],
            },
          ],
        },
      ],
      arrows: [{ from: "Subnet::::subnet", to: "Vpc::::vpc" }],
    });
  });
  it("buildGraphLive, dependencies by name and namespace", function () {
    const { frames, arrows } = buildGraphLive({
      lives: createLives([pod, secret]),
      options: { kind: "live" },
    });
    assert.equal(frames[0].frames[0].title, "default");
    assert.deepEqual(arrows, [
      { from: "Pod::default::web", to: "Secret::default::token" },
    ]);
  });
});
