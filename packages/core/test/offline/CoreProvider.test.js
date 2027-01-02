import { describe, it } from "node:test";
import assert from "node:assert";
import {
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  get,
  map,
  noop,
  objOf,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
  endsWith,
  lines,
} from "riocuru";
import CoreProvider from "../../CoreProvider.js";

const specs = [
  {
    type: "Disk",
    group: "Compute",
    setup: ({ config }) => ({ endpoint: `https://${config.zone}` }),
  },
  { type: "Ip", group: "Net", setup: () => ({ pool: "public" }) },
  { type: "Dns" },
];

const createProvider = pipe(
  defaultsDeep({
    name: "test",
    displayName: () => "Test",
    type: "test",
    makeConfig: () => ({ zone: "eu-1" }),
    fnSpecs: () => specs,
  }),
  CoreProvider
);

// "  test::start WAITING": the indentation, the uri and the state of a spinner
const eventToString = ({ context, nextState, indent = 0 }) =>
  `${" ".repeat(indent)}${context.uri} ${nextState}`;

// Runs a method of the provider, and returns the events it sends.
const eventsOf = (method, params) => (provider) =>
  pipe(
    { events: [] },
    tap(({ events }) =>
      pipe(
        provider,
        callProp(method, {
          ...params,
          onStateChange: (event) => {
            events.push(event);
          },
        })
      )
    ),
    get("events"),
    map(eventToString)
  );

const isEqualTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const messageOf = (run) =>
  tryCatch(
    pipe(run, () => "no error"),
    get("message")
  );

const providerEvents = ["Test WAITING", "  test::start WAITING"];

const listingEvents = [
  ...providerEvents,
  "  test::Listing WAITING",
  "    test::Listing::Compute::Disk WAITING",
  "    test::Listing::Net::Ip WAITING",
  "    test::Listing::Dns WAITING",
];

const disk = {
  type: "Disk",
  group: "Compute",
  groupType: "Compute::Disk",
  name: "disk",
  uri: "test::Compute::Disk::disk",
};

const ping = () => ({
  name: "ping",
  onDeployed: {
    init: () => ({ host: "localhost" }),
    actions: [{ name: "check", command: pipe(get("host"), assert) }],
  },
});

const failing = () => ({
  name: "failing",
  onDeployed: {
    actions: [
      { name: "check", command: () => Promise.reject(new Error("down")) },
    ],
  },
});

const createProviderWithHooks = (hooks) =>
  pipe({}, createProvider, tap(callProp("register", { resources: {}, hooks })));

describe("CoreProvider start", function () {
  it("keeps what the setup of the specs returns in the context", () =>
    pipe(
      {},
      createProvider,
      tap(callProp("start", {})),
      callProp("getContext"),
      isEqualTo({ endpoint: "https://eu-1", pool: "public" })
    ));

  it("runs neither start nor setup when offline", () =>
    pipe(
      { start: () => Promise.reject(new Error("start called")) },
      createProvider,
      tap(callProp("start", { offline: true })),
      callProp("getContext"),
      isEqualTo({})
    ));

  it("registers the target resources", () =>
    pipe(
      {
        createResources: [
          () => [{ type: "Disk", group: "Compute", name: "disk" }],
        ],
      },
      createProvider,
      tap(callProp("start", {})),
      tap((provider) => {
        assert.equal(provider.resources().Compute.Disk.disk.name, "disk");
        assert.equal(provider.getTargetResources().length, 1);
        assert.equal(provider.getResourcesByType(disk).length, 1);
      })
    ));

  it("the cost of a resource reads the properties of its dependencies", () =>
    pipe(
      {
        createResources: [
          () => [
            {
              type: "Cluster",
              group: "Db",
              name: "cluster",
              properties: pipe(get("config.zone"), objOf("zone")),
            },
            {
              type: "Instance",
              group: "Db",
              name: "instance",
              properties: () => ({ count: 3 }),
              dependencies: () => ({ cluster: "cluster" }),
            },
          ],
        ],
        fnSpecs: () => [
          { type: "Cluster", group: "Db", propertiesDefault: { size: 1 } },
          {
            type: "Instance",
            group: "Db",
            dependencies: { cluster: { type: "Cluster", group: "Db" } },
            cost:
              ({ dependencies }) =>
              ({ count }) => [
                { count, ...dependencies().cluster.getProperties() },
              ],
          },
        ],
      },
      createProvider,
      tap(callProp("start", {})),
      callProp("getTargetResources"),
      map(callProp("getCost")),
      isEqualTo([undefined, [{ count: 3, size: 1, zone: "eu-1" }]])
    ));

  it("gives itself to its resources", () =>
    pipe(
      {
        createResources: [
          () => [{ type: "Disk", group: "Compute", name: "disk" }],
        ],
      },
      createProvider,
      tap(callProp("start", {})),
      tap((provider) => {
        assert.equal(provider.getTargetResources().length, 1);
        assert.equal(provider.resources().Compute.Disk.disk.provider, provider);
      })
    ));

  it("reports the end of the initialisation", () =>
    pipe(
      {},
      createProvider,
      eventsOf("start"),
      isEqualTo(["test::start RUNNING", "test::start DONE"])
    ));

  it("reports an error, and rejects with it", () =>
    pipe(
      { start: () => Promise.reject(new Error("no credentials")) },
      createProvider,
      (provider) =>
        pipe(
          { events: [] },
          assign({
            message: ({ events }) =>
              pipe(
                provider,
                messageOf(
                  callProp("start", {
                    onStateChange: (event) => {
                      events.push(eventToString(event));
                    },
                  })
                )
              ),
          })
        ),
      isEqualTo({
        message: "no credentials",
        events: ["test::start RUNNING", "test::start ERROR", "Test ERROR"],
      })
    ));
});

describe("CoreProvider methods", function () {
  it("does not expose its internals", () =>
    pipe(
      {},
      createProvider,
      pick([
        "getMapNameToResource",
        "getResourceFromLive",
        "hookAdd",
        "targetResourcesBuildMap",
      ]),
      isEqualTo({})
    ));
});

// A client which finds nothing, and which cannot build the config of a disk
const createEmptyClient = ({ spec }) => ({
  spec,
  findName: () => get("name"),
  getList: () => [],
  configDefault: switchCase(
    eq(() => spec.type, "Disk"),
    () => Promise.reject(new Error("no image")),
    get("properties")
  ),
});

const failingQuery = {
  fnSpecs: () => [
    { type: "Disk", group: "Compute", Client: createEmptyClient },
    { type: "Ip", group: "Net", Client: createEmptyClient },
  ],
  createResources: [
    () => [
      { type: "Disk", group: "Compute", name: "disk" },
      { type: "Ip", group: "Net", name: "ip" },
    ],
  ],
};

const createStartedProvider = pipe(createProvider, tap(callProp("start", {})));

describe("CoreProvider planQuery", function () {
  it("returns the error of a resource, and the plan of the others", () =>
    pipe(
      failingQuery,
      createStartedProvider,
      callProp("planQuery", { livesData: { results: [] } }),
      tap(({ error, resultCreate }) => {
        assert.equal(error, true);
        assert.deepEqual(pipe(resultCreate, map(pick(["action"]))), [
          {},
          { action: "CREATE" },
        ]);
        assert.equal(resultCreate[0].error.message, "no image");
        assert.equal(resultCreate[0].resource.uri, "test::Compute::Disk::disk");
        assert.equal(resultCreate[1].resource.uri, "test::Net::Ip::ip");
      })
    ));

  it("reports the error of a resource, then of the query and the provider", () =>
    pipe(
      failingQuery,
      createStartedProvider,
      eventsOf("planQuery", { livesData: { results: [] } }),
      filter(endsWith("ERROR")),
      isEqualTo([
        "test::Querying::Compute::Disk ERROR",
        "test::Querying ERROR",
        "Test ERROR",
      ])
    ));
});

describe("CoreProvider lists", function () {
  it("resourcesList links the documentation of each type", () =>
    pipe(
      {},
      createProvider,
      callProp("resourcesList"),
      isEqualTo(`---
id: ResourcesList
title: Resources List
---
List of 3 resources in 3 services for provider test:

* Compute: 
[Disk](./Compute/Disk.md)
* Net: 
[Ip](./Net/Ip.md)
* [Dns](./Dns.md)`)
    ));

  it("servicesList has each group once", () =>
    pipe(
      { fnSpecs: () => [...specs, { type: "Vm", group: "Compute" }] },
      createProvider,
      callProp("servicesList", {}),
      lines,
      isEqualTo(["Compute", "Net", ""])
    ));
});

describe("CoreProvider hooks", function () {
  it("runs init, then the actions", () =>
    pipe(
      [ping],
      createProviderWithHooks,
      eventsOf("runOnDeployed"),
      isEqualTo([
        "test::ping::onDeployed RUNNING",
        "test::ping::onDeployed::check RUNNING",
        "test::ping::onDeployed::check DONE",
        "test::ping::onDeployed DONE",
      ])
    ));

  it("reports the action which fails", () =>
    pipe(
      [failing],
      createProviderWithHooks,
      eventsOf("runOnDeployed"),
      isEqualTo([
        "test::failing::onDeployed RUNNING",
        "test::failing::onDeployed::check RUNNING",
        "test::failing::onDeployed::check ERROR",
        "test::failing::onDeployed ERROR",
      ])
    ));

  it("returns the error of the action", () =>
    pipe(
      [failing],
      createProviderWithHooks,
      callProp("runOnDeployed", { onStateChange: noop }),
      tap(({ error, results }) => {
        assert.equal(error, true);
        assert.equal(results[0].results[0].error.message, "down");
      })
    ));

  it("runs nothing when skipped", () =>
    pipe(
      [ping],
      createProviderWithHooks,
      eventsOf("runOnDeployed", { skip: true }),
      isEqualTo([])
    ));

  it("gives a default name and empty actions to a hook", () =>
    pipe(
      [() => ({})],
      createProviderWithHooks,
      eventsOf("runOnDestroyed"),
      isEqualTo([
        "test::default::onDestroyed RUNNING",
        "test::default::onDestroyed DONE",
      ])
    ));

  it("gives the config, the resources and the provider to a hook", () =>
    pipe({}, createProvider, (provider) =>
      pipe(
        {
          resources: { name: "resources" },
          hooks: [
            tap((params) => {
              assert.equal(params.provider, provider);
              assert.equal(params.config.zone, "eu-1");
              assert.deepEqual(params.resources, { name: "resources" });
            }),
          ],
        },
        provider.register
      )
    ));

  it("rejects a hook which is not a function", () =>
    pipe(
      [{}],
      messageOf(createProviderWithHooks),
      isEqualTo("hook must be a function.")
    ));
});

describe("CoreProvider spinners", function () {
  it("spinnersStartQuery, spinnersStartListLives and spinnersStartDestroyQuery wait for each type", () =>
    pipe(
      [
        "spinnersStartQuery",
        "spinnersStartListLives",
        "spinnersStartDestroyQuery",
      ],
      map((method) =>
        pipe(
          {},
          createProvider,
          eventsOf(method, { options: {} }),
          isEqualTo(listingEvents)
        )
      )
    ));

  it("spinnersStopListLives ends the listing", () =>
    pipe(
      {},
      createProvider,
      eventsOf("spinnersStopListLives", { error: new Error("denied") }),
      isEqualTo(["test::Listing ERROR"])
    ));

  it("spinnersStopProvider ends the provider", () =>
    pipe(
      {},
      createProvider,
      eventsOf("spinnersStopProvider"),
      isEqualTo(["Test DONE"])
    ));

  it("spinnersStartHook waits for the hooks and their actions", () =>
    pipe(
      [ping],
      createProviderWithHooks,
      eventsOf("spinnersStartHook", { hookType: "onDeployed" }),
      isEqualTo([
        ...providerEvents,
        "  test::ping::onDeployed WAITING",
        "    test::ping::onDeployed::check WAITING",
      ])
    ));

  it("spinnersStartDeploy waits for the resources to create and destroy, then the hooks", () =>
    pipe(
      [ping],
      createProviderWithHooks,
      eventsOf("spinnersStartDeploy", {
        plan: {
          resultCreate: [{ resource: disk, action: "CREATE" }],
          resultDestroy: [{ resource: disk, action: "DESTROY" }],
        },
      }),
      isEqualTo([
        ...providerEvents,
        "  test::Deploying WAITING",
        "    test::Deploying::Compute::Disk WAITING",
        "  test::Destroying WAITING",
        "    test::Destroying::Compute::Disk WAITING",
        "  test::ping::onDeployed WAITING",
        "    test::ping::onDeployed::check WAITING",
      ])
    ));

  it("spinnersStartDeploy with an empty plan only waits for the hooks", () =>
    pipe(
      [ping],
      createProviderWithHooks,
      eventsOf("spinnersStartDeploy", {
        plan: { resultCreate: [], resultDestroy: [] },
      }),
      isEqualTo([
        ...providerEvents,
        "  test::ping::onDeployed WAITING",
        "    test::ping::onDeployed::check WAITING",
      ])
    ));

  it("spinnersStartDestroy waits for the resources, then the hooks", () =>
    pipe(
      [ping],
      createProviderWithHooks,
      eventsOf("spinnersStartDestroy", {
        plans: [{ resource: disk, action: "DESTROY" }],
      }),
      isEqualTo([
        ...providerEvents,
        "  test::Destroying WAITING",
        "    test::Destroying::Compute::Disk WAITING",
        "  test::ping::onDestroyed WAITING",
      ])
    ));
});
