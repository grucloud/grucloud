import { describe, it } from "node:test";
import assert from "node:assert";
import {
  assign,
  callProp,
  forEach,
  get,
  keys,
  pipe,
  pluck,
  tap,
} from "riocuru";
import CoreProvider from "../CoreProvider.js";
import { createRegistry } from "../ProviderRegistry.js";

const parentNameOf = pipe(
  callProp("dependencies"),
  get("parent.name"),
  tap((name) => {
    assert(name, "missing parent");
  })
);

// Names a resource after the registered resource it depends on: "vpc::subnet"
const inferName =
  (params) =>
  ({ suffix }) =>
    `${parentNameOf(params)}::${suffix}`;

const specs = [
  { type: "Vpc", group: "Net" },
  {
    type: "Subnet",
    group: "Net",
    inferName,
    dependencies: { parent: { type: "Vpc", group: "Net", parent: true } },
  },
  {
    type: "Host",
    group: "Net",
    inferName,
    dependencies: { parent: { type: "Subnet", group: "Net", parent: true } },
  },
];

const vpc = { type: "Vpc", group: "Net", name: "vpc" };

const subnet = {
  type: "Subnet",
  group: "Net",
  properties: () => ({ suffix: "subnet" }),
  dependencies: () => ({ parent: "vpc" }),
};

const host = {
  type: "Host",
  group: "Net",
  properties: () => ({ suffix: "host" }),
  dependencies: () => ({ parent: "vpc::subnet" }),
};

const startWith = (resources) =>
  pipe(
    {
      name: "test",
      displayName: () => "Test",
      type: "test",
      makeConfig: () => ({}),
      fnSpecs: () => specs,
      createResources: [() => resources],
    },
    CoreProvider,
    tap(callProp("start", { offline: true }))
  );

const targetNames = pipe(callProp("getTargetResources"), pluck("name"));

const createResource = ({ name, listOnly = false }) => ({
  name,
  type: "Vpc",
  group: "Net",
  groupType: "Net::Vpc",
  spec: { listOnly, providerName: "test", groupType: "Net::Vpc" },
  toString: () => `test::Net::Vpc::${name}`,
});

const one = createResource({ name: "one" });
const two = createResource({ name: "two" });
const oneListed = createResource({ name: "one", listOnly: true });

const registerAll = (resources) => (registry) =>
  pipe(
    resources,
    forEach(registry.targetResourcesAdd),
    registry.registerDeclared,
    () => registry
  );

// Creates a registry with these resources.
const createRegistryWith = (resources) =>
  pipe(
    {},
    assign({ mapGloblalNameToResource: () => new Map() }),
    (ctx) => ({ ...ctx, ...createRegistry(ctx) }),
    registerAll(resources)
  );

const isEqualTo = (expected) => (actual) => assert.deepEqual(actual, expected);

describe("ProviderRegistry", function () {
  it("names a chain of resources declared in order", () =>
    pipe(
      [vpc, subnet, host],
      startWith,
      targetNames,
      isEqualTo(["vpc", "vpc::subnet", "vpc::subnet::host"])
    ));

  it("names a chain of resources declared in reverse order", () =>
    pipe(
      [host, subnet, vpc],
      startWith,
      targetNames,
      isEqualTo(["vpc", "vpc::subnet", "vpc::subnet::host"])
    ));

  it("reports a dependency which is not declared", () =>
    assert.rejects(() => startWith([subnet]), /missing parent/));

  it("finds the resources by type, by path, and from the other providers", () =>
    pipe(
      [one, two],
      createRegistryWith,
      tap((registry) => {
        assert.deepEqual(registry.getTargetGroupTypes(), ["Net::Vpc"]);
        assert.equal(
          registry.getResourcesByType({ type: "Vpc", group: "Net" }).length,
          2
        );
        assert.equal(
          registry.getResourcesByType({ type: "Ip", group: "Net" }).length,
          0
        );
        assert.equal(registry.getResourcesTree().Net.Vpc.two.name, "two");
        assert.deepEqual(
          [...registry.mapGloblalNameToResource.keys()],
          ["test::Net::Vpc::one", "test::Net::Vpc::two"]
        );
      })
    ));

  it("adds to the tree the resources registered after it was read", () =>
    pipe(
      [one],
      createRegistryWith,
      tap(callProp("getResourcesTree")),
      registerAll([two]),
      callProp("getResourcesTree"),
      get("Net.Vpc"),
      keys,
      isEqualTo(["one", "two"])
    ));

  it("keeps the resource to deploy when it is also listed", () =>
    pipe(
      [one, oneListed],
      createRegistryWith,
      callProp("getTargetResources"),
      pluck("spec.listOnly"),
      isEqualTo([false])
    ));
});
