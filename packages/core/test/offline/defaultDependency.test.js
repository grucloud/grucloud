import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { all, callProp, get, pick, pipe, tap } from "riocuru";
import CoreProvider from "../../CoreProvider.js";

const DEFAULT_KEY = { name: "default", id: "key-1" };

const createClient =
  ({ getByName }) =>
  ({ spec }) => ({
    spec,
    findName: () => get("name"),
    findId: () => get("id"),
    getList: () => [],
    getByName,
  });

// A disk which depends on a key that is not listed.
// The calls to getByName are pushed into calls.
const createProvider = ({ calls, isDefault, live }) =>
  pipe(
    {
      name: "test",
      displayName: () => "Test",
      type: "test",
      makeConfig: () => ({}),
      fnSpecs: () => [
        {
          type: "Key",
          group: "Compute",
          // As the AWS types: the default resource is found by its name
          findDefault: undefined,
          Client: createClient({
            getByName: pipe(
              pick(["name", "isDefault"]),
              tap((call) => {
                calls.push(call);
              }),
              () => live
            ),
          }),
        },
        {
          type: "Disk",
          group: "Compute",
          dependencies: { key: { type: "Key", group: "Compute" } },
          Client: createClient({ getByName: () => undefined }),
        },
      ],
      createResources: [
        () => [
          { type: "Key", group: "Compute", name: "default", isDefault },
          {
            type: "Disk",
            group: "Compute",
            name: "disk",
            dependencies: () => ({ key: "default" }),
          },
        ],
      ],
    },
    CoreProvider,
    tap(callProp("start", {}))
  );

// Resolves to the key given to the disk, and the calls to getByName
const resolveKey = ({ dependenciesMustBeUp, ...params }) =>
  pipe(
    { ...params, calls: [] },
    all({
      calls: get("calls"),
      live: pipe(
        createProvider,
        callProp("resources"),
        get("Compute.Disk.disk"),
        callProp("resolveDependencies", { dependenciesMustBeUp }),
        get("key.live")
      ),
    })
  );

const isEqualTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const isNotUp = {
  message:
    "test::Compute::Disk::disk dependency test::Compute::Key::default is not up",
};

describe("dependency on a resource which is not listed", () => {
  it("asks for the default resource before a deployment", () =>
    pipe(
      { isDefault: true, live: DEFAULT_KEY, dependenciesMustBeUp: true },
      resolveKey,
      isEqualTo({
        live: DEFAULT_KEY,
        calls: [{ name: "default", isDefault: true }],
      })
    ));

  it("does not ask for it when planning", () =>
    pipe(
      { isDefault: true, live: DEFAULT_KEY, dependenciesMustBeUp: false },
      resolveKey,
      get("calls"),
      isEqualTo([])
    ));

  it("is not up when the default resource does not exist", () =>
    assert.rejects(
      () => resolveKey({ isDefault: true, dependenciesMustBeUp: true }),
      isNotUp
    ));

  it("is not up when it is not a default resource", () =>
    assert.rejects(
      () => resolveKey({ live: DEFAULT_KEY, dependenciesMustBeUp: true }),
      isNotUp
    ));
});
