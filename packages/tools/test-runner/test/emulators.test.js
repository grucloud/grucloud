import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import path from "node:path";
import { Readable } from "node:stream";
import { describe, it } from "node:test";
import { promisify } from "node:util";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  first,
  get,
  identity,
  map,
  noop,
  not,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import {
  choosePorts,
  startEmulators,
  stopEmulators,
  updateEmulator,
} from "../emulator/emulators.js";
import { toMemoryText } from "../emulator/memory.js";

const MIB = 1024 ** 2;

const GIB = 1024 ** 3;

// The answer of a terminal
const ONE_GIB = `${GIB}\r\n`;

const notFound = Object.assign(new Error("No such container"), {
  response: { status: 404 },
});

const failNotFound = () => Promise.reject(notFound);

const toName = prepend("aws-emulator-");

const LOGS = Buffer.from("\x01\0\0\0\0\0\0\x0eout of memory\n");

const removeFrom = (state) => (name) => {
  state.calls.push(`delete ${name}`);
  state.running.splice(state.running.indexOf(name), 1);
};

const isRunning = (state) => (name) => state.running.includes(name);

const toListed = (name) => ({ Names: [`/${name}`] });

// Docker, with its running containers and the requests that it got in the state
const createDocker = (state) => ({
  system: { info: () => ({ MemTotal: state.memory }) },
  exec: {
    create: ({ name }) => ({ Id: name }),
    start: ({ id }) => state.peaks[id] ?? failNotFound(),
  },
  image: {
    get: switchCase(() => state.hasImage, {}, failNotFound),
    build: (build) => {
      state.calls.push("build");
      state.build = build;
    },
  },
  container: {
    list: () => state.running.map(toListed),
    create: ({ name, body }) => {
      state.calls.push(`create ${name}`);
      state.body = body;
    },
    start: ({ name }) => state.running.push(name),
    get: () => ({ State: { Running: !state.isBroken } }),
    log: () => pipe([LOGS], Readable.from),
    delete: pipe(
      get("name"),
      unless(isRunning(state), failNotFound),
      removeFrom(state)
    ),
  },
});

// isDown: Docker does not answer until the machine starts
const createDependencies = (state) => ({
  find: () => pipe(state, switchCase(get("isDown"), undefined, createDocker)),
  startMachine: ({ memory }) => {
    state.calls.push(`machine ${memory}`);
    state.isDown = false;
  },
  // An emulator is healthy when its container runs
  check: pipe(
    toName,
    switchCase(
      and(
        isRunning(state),
        not(() => state.isBroken)
      ),
      undefined,
      "ECONNREFUSED"
    )
  ),
  pause: noop,
  log: noop,
});

const createState = (options) => ({
  running: [],
  calls: [],
  memory: 8 * GIB,
  hasImage: true,
  peaks: {},
  ports: ["9297"],
  ...options,
});

const runOperation = (operation) => (state) =>
  operation({ ...createDependencies(state), ports: state.ports });

// Resolves to the state, with the result of the operation
const runWith = (operation) =>
  pipe(createState, assign({ result: runOperation(operation) }));

const start = runWith(startEmulators);

const stop = runWith(stopEmulators);

const update = runWith(updateEmulator);

const THREE_GIB = 3 * GIB;

const FOUR_GIB = 4 * GIB;

const chooseWith = (state) =>
  choosePorts({
    ...createDependencies(state),
    examples: state.examples,
    processors: state.processors,
  });

const choose = pipe(
  (options) => ({ examples: 100, processors: 8, ...options }),
  createState,
  assign({ result: chooseWith })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertCalls = (expected) =>
  tap(pipe(get("calls"), assertEqual(expected)));

const assertResult = (expected) =>
  tap(pipe(get("result"), assertEqual(expected)));

const PORTS = ["9297", "9298", "9299", "9300"];

const RUNNING = PORTS.map(toName);

// What Docker reports for a virtual machine of 6 GiB
const SIX_GIB_MACHINE = 5911 * MIB;

const SIX_PORTS = [...PORTS, "9301", "9302"];

const EIGHT_PORTS = [...PORTS, "9301", "9302", "9303", "9304"];

const MEMORIES = [
  { port: "9298", peak: 300 * MIB, total: 6 * GIB },
  { port: "9297", peak: 500 * MIB, total: 6 * GIB },
  { port: "9297", peak: 400 * MIB, total: 6 * GIB },
];

describe("AWS emulators", () => {
  it("starts an emulator, for this computer only", () =>
    pipe(
      {},
      start,
      assertCalls(["create aws-emulator-9297"]),
      assertResult(["9297"]),
      get("body"),
      tap(pipe(get("Cmd"), assertEqual(["-p", "9297"]))),
      get("HostConfig"),
      tap(pipe(get("Memory"), assertEqual(2 * GIB))),
      get("PortBindings"),
      assertEqual({ "9297/tcp": [{ HostIp: "127.0.0.1", HostPort: "9297" }] })
    ));

  it("starts four emulators", () =>
    pipe(
      { ports: PORTS },
      start,
      assertResult(PORTS),
      get("running"),
      callProp("toSorted"),
      assertEqual(PORTS.map(toName))
    ));

  it("only starts the emulators which do not run", () =>
    pipe(
      { ports: ["9297", "9298"], running: ["aws-emulator-9297"] },
      start,
      assertCalls(["create aws-emulator-9298"]),
      assertResult(["9298"])
    ));

  it("builds the missing image once", () =>
    pipe(
      { hasImage: false, ports: ["9297", "9298"] },
      start,
      tap(pipe(get("calls"), filter(eq("build")), assertEqual(["build"]))),
      get("build.options"),
      assertEqual({ t: "aws-emulator" })
    ));

  it("starts the virtual machine, with the memory for all of them", () =>
    pipe(
      { isDown: true, ports: PORTS },
      start,
      assertResult(PORTS),
      get("calls"),
      first,
      assertEqual("machine 4")
    ));

  it("starts nothing without enough memory", () =>
    assert.rejects(
      () =>
        start({
          ports: ["9298"],
          running: ["aws-emulator-9297", "other"],
          memory: 2 * GIB,
        }),
      {
        message:
          /has 2048 MiB of memory, 2 emulators need 3 GiB[\s\S]*colima start --memory 3/,
      }
    ));

  it("starts eight emulators with 6 GiB", () =>
    pipe(
      { ports: EIGHT_PORTS, memory: SIX_GIB_MACHINE },
      start,
      assertResult(EIGHT_PORTS)
    ));

  it("does not start nine emulators with 6 GiB", () =>
    assert.rejects(
      () => start({ ports: [...EIGHT_PORTS, "9305"], memory: SIX_GIB_MACHINE }),
      { message: /9 emulators need 7 GiB/ }
    ));

  it("accepts any memory for a single emulator", () =>
    pipe({ memory: GIB }, start, assertResult(["9297"])));

  it("shows the logs of an emulator which stops, and removes them all", () =>
    pipe(
      { ports: ["9297", "9298"], isBroken: true, running: [] },
      tap((options) =>
        assert.rejects(() => start(options), {
          message:
            "The emulator does not answer on port 9297:\nout of memory\n",
        })
      ),
      get("running"),
      assertEqual([])
    ));

  it("chooses six emulators with enough memory", () =>
    pipe({ memory: SIX_GIB_MACHINE }, choose, assertResult(SIX_PORTS)));

  it("chooses as many emulators as the memory allows", () =>
    pipe({ memory: THREE_GIB }, choose, assertResult(["9297", "9298"])));

  it("chooses a single emulator with little memory", () =>
    pipe({ memory: GIB }, choose, assertResult(["9297"])));

  it("does not choose more emulators than examples", () =>
    pipe({ examples: 2 }, choose, assertResult(["9297", "9298"])));

  it("does not choose more emulators than processors", () =>
    pipe({ processors: 4 }, choose, assertResult(PORTS)));

  it("chooses fewer emulators when others already run", () =>
    pipe(
      { memory: FOUR_GIB, running: ["aws-emulator-9400", "aws-emulator-9401"] },
      choose,
      assertResult(["9297", "9298"])
    ));

  it("counts once the emulators which already run on the same ports", () =>
    pipe({ memory: FOUR_GIB, running: RUNNING }, choose, assertResult(PORTS)));

  it("starts the virtual machine with the memory for six emulators", () =>
    pipe(
      { isDown: true, memory: SIX_GIB_MACHINE },
      choose,
      assertCalls(["machine 5"]),
      assertResult(SIX_PORTS)
    ));

  it("stops the emulators", () =>
    pipe(
      { ports: ["9297"], running: ["aws-emulator-9297", "aws-emulator-9298"] },
      stop,
      get("running"),
      assertEqual(["aws-emulator-9298"])
    ));

  // /sys/fs/cgroup/memory.peak, read in the container
  it("returns the memory that the emulators used at most", () =>
    pipe(
      {
        ports: ["9297", "9298"],
        running: ["aws-emulator-9297", "aws-emulator-9298"],
        peaks: { "aws-emulator-9297": ONE_GIB },
      },
      stop,
      assertResult([{ port: "9297", peak: GIB, total: 8 * GIB }]),
      get("running"),
      assertEqual([])
    ));

  // An emulator which was replaced has several values
  it("shows the memory of each emulator, and of all of them", () =>
    pipe(
      MEMORIES,
      toMemoryText,
      assertEqual(
        "Memory used at most: 9297 500 MiB, 9298 300 MiB. Together 800 MiB, of the 6144 MiB of Docker"
      )
    ));

  it("fails when the emulator to stop does not run", () =>
    assert.rejects(() => stop({}), {
      message: "The container aws-emulator-9297 is not running",
    }));

  it("fails to stop without Docker", () =>
    assert.rejects(() => stop({ isDown: true }), {
      message: "Docker is not running",
    }));

  it("updates the image without the cache", () =>
    pipe(
      {},
      update,
      get("build.options"),
      assertEqual({ t: "aws-emulator", nocache: 1, pull: 1 })
    ));
});

const COMMAND = path.join(import.meta.dirname, "../emulator/emulator.js");

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

const execute = promisify(execFile);

const runCommand = tryCatch(
  (args) =>
    execute(COMMAND, args, {
      env: { PATH: process.env.PATH, HOME: "/home/me" },
    }),
  identity
);

describe("emulator.js", () => {
  it("prints the variables for the port", () =>
    pipe(
      ["env", "9298"],
      runCommand,
      get("stdout"),
      tap(assertMatch(/^unset .*AWS_PROFILE\n/)),
      tap(assertMatch(/export AWS_ENDPOINT_URL="https:\/\/127\.0\.0\.1:9298"/)),
      assertMatch(/"\/home\/me\/\.aws\/emulator\/9298\/emulator_credentials"/)
    ));

  it("refuses a port which is not a number, and an unknown command", () =>
    pipe(
      [["start", "9297", "abc"], ["restart"], []],
      map(runCommand),
      map(
        all({
          code: get("code"),
          usage: pipe(get("stderr"), callProp("startsWith", "usage: ")),
        })
      ),
      assertEqual(Array(3).fill({ code: 1, usage: true }))
    ));
});
