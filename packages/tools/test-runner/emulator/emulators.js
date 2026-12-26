import { mkdir, readFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { buffer } from "node:stream/consumers";
import { setTimeout as sleep } from "node:timers/promises";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  flatMap,
  forEach,
  get,
  gte,
  isEmpty,
  lte,
  map,
  noop,
  not,
  objOf,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  size,
  switchCase,
  tap,
  tryCatch,
  uniq,
  unless,
} from "riocuru";
import { findDocker } from "@grucloud/docker-client/findDocker.js";
import { createTar } from "@grucloud/docker-client/tar.js";
import { startColima } from "./colima.js";
import { checkEmulator, toFilesDirectory } from "./emulatorEnv.js";
import { readPeak } from "./memory.js";

// The AWS Emulator runs in Docker, one container per port:
// https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html

const IMAGE = "aws-emulator";

const PREFIX = `${IMAGE}-`;

const toContainer = prepend(PREFIX);

const DOCKERFILE = path.join(import.meta.dirname, "Dockerfile");

const MIB = 1024 ** 2;

const GIB = 1024 ** 3;

// An emulator which runs all the examples alone uses about 1 GiB
const MAX_MEMORY = 2 * GIB;

const MAX_ATTEMPTS = 60;

const rejectWith = pipe(Error, (error) => Promise.reject(error));

const isNotFound = eq(get("response.status"), 404);

const ignoreNotFound = (request) =>
  tryCatch(
    request,
    switchCase(isNotFound, undefined, (error) => Promise.reject(error))
  );

// In GiB: each of four emulators used about 400 MiB after 235 examples
const toMachineMemory = (count) => Math.ceil(count / 2) + 2;

// Docker starts the names with "/"
const listRunning = pipe(
  (docker) => docker.container.list({}),
  flatMap(get("Names")),
  map(callProp("replace", "/", "")),
  filter(callProp("startsWith", PREFIX))
);

// The emulators which run once these ones are started
const countEmulators = ({ docker, ports }) =>
  pipe(
    docker,
    listRunning,
    (running) => [...running, ...ports.map(toContainer)],
    uniq,
    size
  );

const readDockerMemory = pipe(
  get("docker"),
  ({ system }) => system.info(),
  get("MemTotal")
);

// Docker sees a little less memory than the virtual machine has.
const isMemoryEnough = or(eq(get("count"), 1), ({ count, total }) =>
  gte(total, toMachineMemory(count) * 0.9 * GIB)()
);

// The memory of a machine only changes when it is stopped, with all its containers.
const toMemoryError = ({ count, total }) =>
  `Docker has ${Math.floor(
    total / MIB
  )} MiB of memory, ${count} emulators need ${toMachineMemory(count)} GiB.
This stops all the containers: colima stop && colima start --memory ${toMachineMemory(
    count
  )}`;

const checkMemory = pipe(
  all({ count: countEmulators, total: readDockerMemory }),
  unless(isMemoryEnough, pipe(toMemoryError, rejectWith))
);

const readDockerfile = () => readFile(DOCKERFILE, "utf-8");

const BUILDING = `Building the Docker image ${IMAGE}`;

const buildImage = ({ docker, log, options }) =>
  pipe(BUILDING, log, readDockerfile, objOf("Dockerfile"), createTar, (body) =>
    docker.image.build({ options: { t: IMAGE, ...options }, body })
  );

const buildMissingImage = unless(
  ignoreNotFound(({ docker }) => docker.image.get({ name: IMAGE })),
  buildImage
);

const remove = ({ docker, port }) =>
  docker.container.delete({
    name: toContainer(port),
    options: { force: 1 },
  });

const toContainerBody = ({ port, directory }) => ({
  Image: IMAGE,
  Cmd: ["-p", port],
  Env: [`HOME=${process.env.HOME}`],
  ExposedPorts: { [`${port}/tcp`]: {} },
  HostConfig: {
    Binds: [`${directory}:${directory}`],
    Memory: MAX_MEMORY,
    MemorySwap: MAX_MEMORY,
    // Only this computer has access to the port
    PortBindings: {
      [`${port}/tcp`]: [{ HostIp: "127.0.0.1", HostPort: port }],
    },
  },
});

const createContainer = ({ docker, port }) =>
  pipe(
    {},
    toFilesDirectory,
    tap((directory) => mkdir(directory, { recursive: true })),
    (directory) =>
      docker.container.create({
        name: toContainer(port),
        body: toContainerBody({ port, directory }),
      })
  );

const startContainer = pipe(
  // The container of a previous run which failed
  tap(ignoreNotFound(remove)),
  tap(createContainer),
  ({ docker, port }) => docker.container.start({ name: toContainer(port) })
);

const isStopped = pipe(
  ({ docker, port }) => docker.container.get({ id: toContainer(port) }),
  not(get("State.Running"))
);

// Docker writes a header of 8 bytes before each part of the logs.
const FRAME = /[\0-\x02]\0{3}[\s\S]{4}/g;

const LOG_OPTIONS = { stdout: 1, stderr: 1, tail: 20 };

const readLogs = pipe(
  ({ docker, port }) =>
    docker.container.log({ name: toContainer(port), options: LOG_OPTIONS }),
  buffer,
  callProp("toString", "latin1"),
  callProp("replaceAll", FRAME, "")
);

const failWithLogs = pipe(
  assign({ logs: readLogs }),
  ({ port, logs }) => `The emulator does not answer on port ${port}:\n${logs}`,
  rejectWith
);

const isTooLong = pipe(get("attempt"), lte(MAX_ATTEMPTS));

const waitHealthy = (state) =>
  pipe(
    state,
    failWhenInterrupted,
    assign({ reason: ({ check, port }) => check(port) }),
    switchCase(
      not(get("reason")),
      noop,
      or(isTooLong, isStopped),
      failWithLogs,
      pipe(
        tap(({ pause }) => pause(1e3)),
        assign({ attempt: ({ attempt }) => attempt + 1 }),
        waitHealthy
      )
    )
  );

const toPorts = (state) =>
  pipe(
    state,
    get("ports"),
    map((port) => ({ ...state, port, attempt: 1 }))
  );

const forEachPort = (operation) => pipe(toPorts, forEach(operation));

const failWhenInterrupted = tap.if(
  get("signal.aborted"),
  pipe(() => "Interrupted", rejectWith)
);

// All of them or none: an emulator which is left would use its memory.
const startAll = tryCatch(
  pipe(
    tap(forEachPort(startContainer)),
    tap(forEachPort(waitHealthy)),
    failWhenInterrupted
  ),
  (error, state) =>
    pipe(state, tap(forEachPort(ignoreNotFound(remove))), () =>
      Promise.reject(error)
    )
);

const SIGNALS = ["SIGINT", "SIGTERM"];

const createInterruption = pipe(
  () => new AbortController(),
  (controller) => ({
    signal: controller.signal,
    abort: () => controller.abort(),
  })
);

const listen = tap(({ abort }) =>
  pipe(
    SIGNALS,
    forEach((name) => process.on(name, abort))
  )
);

const stopListening = ({ abort }) =>
  pipe(
    SIGNALS,
    forEach((name) => process.off(name, abort))
  );

// Ctrl+C removes the containers, instead of leaving them.
const startContainers = (state) =>
  pipe({}, createInterruption, listen, (interruption) =>
    pipe(
      state,
      assign({ signal: () => interruption.signal }),
      tryCatch(
        pipe(
          startAll,
          tap(() => stopListening(interruption))
        ),
        pipe(
          tap(() => stopListening(interruption)),
          (error) => Promise.reject(error)
        )
      )
    )
  );

const connect = ({ find, startMachine, ports }) =>
  pipe(
    {},
    find,
    unless(
      Boolean,
      pipe(
        () => size(ports),
        toMachineMemory,
        objOf("memory"),
        startMachine,
        find,
        unless(
          Boolean,
          pipe(() => "Docker does not answer", rejectWith)
        )
      )
    )
  );

const listMissing = ({ check, ports }) =>
  pipe(
    ports,
    map((port) => pipe(port, check, (reason) => ({ port, reason }))),
    filter(get("reason")),
    pluck("port")
  );

const DEPENDENCIES = {
  find: findDocker,
  startMachine: startColima,
  check: checkEmulator,
  pause: sleep,
  log: console.log,
};

// startEmulators({ ports: ["9297", "9298"] }) starts the ones which do not answer, and returns their ports
export const startEmulators = pipe(
  defaultsDeep(DEPENDENCIES),
  assign({ ports: listMissing }),
  unless(
    pipe(get("ports"), isEmpty),
    pipe(
      tap(({ log, ports }) =>
        log(`Starting the AWS Emulator on ${ports.join(", ")}`)
      ),
      assign({ docker: connect }),
      tap(checkMemory),
      tap(buildMissingImage),
      startContainers
    )
  ),
  get("ports")
);

const removeRunning = tryCatch(
  remove,
  switchCase(
    isNotFound,
    pipe(
      (error, { port }) => `The container ${toContainer(port)} is not running`,
      rejectWith
    ),
    (error) => Promise.reject(error)
  )
);

const connectRunning = pipe(
  ({ find }) => find(),
  unless(
    Boolean,
    pipe(() => "Docker is not running", rejectWith)
  )
);

// The memory is lost with the container.
const readAndRemove = pipe(
  assign({
    peak: pipe(
      all({ docker: get("docker"), name: pipe(get("port"), toContainer) }),
      readPeak
    ),
  }),
  tap(removeRunning),
  pick(["port", "peak", "total"])
);

// stopEmulators({ ports }): their resources are lost.
// Returns the memory that they used at most, and the one of Docker: [{ port, peak, total }], in bytes
export const stopEmulators = pipe(
  defaultsDeep(DEPENDENCIES),
  assign({ docker: connectRunning }),
  assign({ total: readDockerMemory }),
  toPorts,
  map(readAndRemove),
  filter(get("peak"))
);

const FIRST_PORT = 9297;

// More of them were never tried
const MAX_EMULATORS = 6;

const toFirstPorts = (length) =>
  Array.from({ length }, (...[, index]) => `${FIRST_PORT + index}`);

const isRoomFor = pipe(
  assign({ ports: pipe(get("wanted"), toFirstPorts) }),
  assign({ count: countEmulators }),
  isMemoryEnough
);

// 3 => [3, 2, 1]
const countDown = (max) =>
  Array.from({ length: max }, (...[, index]) => max - index);

// { docker, total, max: 6 } => 4, when the memory of Docker is enough for four
const findCount = ({ docker, total, max }) =>
  pipe(
    max,
    countDown,
    map((wanted) => ({ docker, total, wanted })),
    filter(isRoomFor),
    get("0.wanted", 1)
  );

// Each emulator needs an example to run, and a processor for its gc.
const toMaxEmulators = ({ examples, processors }) =>
  Math.max(1, Math.min(MAX_EMULATORS, examples, processors));

// choosePorts({ examples: 100 }) => ["9297", "9298"...], as many as the memory of Docker allows
export const choosePorts = pipe(
  defaultsDeep({ ...DEPENDENCIES, processors: availableParallelism() }),
  assign({ max: toMaxEmulators }),
  assign({ ports: pipe(get("max"), toFirstPorts) }),
  assign({ docker: connect }),
  assign({ total: readDockerMemory }),
  findCount,
  toFirstPorts
);

// Builds the image with the latest version of the emulator, for the next start
export const updateEmulator = pipe(
  defaultsDeep(DEPENDENCIES),
  assign({ docker: connect, options: { nocache: 1, pull: 1 } }),
  buildImage
);
