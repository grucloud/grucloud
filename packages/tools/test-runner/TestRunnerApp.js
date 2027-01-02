#!/usr/bin/env node
import path from "node:path";
import { mkdir, readFile } from "node:fs/promises";
import {
  all,
  and,
  assign,
  eq,
  every,
  evolve,
  filter,
  first,
  flatMap,
  forEach,
  get,
  includes,
  isEmpty,
  isIn,
  lt,
  not,
  or,
  pipe,
  pluck,
  prepend,
  size,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
  reject,
  match,
  replaceAll,
  slice,
  startsWith,
  isNotEmpty,
} from "riocuru";
import { run } from "@grucloud/commander";
import {
  checkProfiles,
  checkWithSpinner,
  displayTable,
  isWorking,
  listProfiles,
  onePerAccount,
} from "@grucloud/provider-aws/awsProfiles.js";
import {
  readConfigExclude,
  readConfigProfiles,
  selectInput,
} from "./config.js";
import { createDisplay } from "./display.js";
import {
  checkEmulator,
  renewEmulator,
  selectEmulators,
  toEmulatorEnv,
} from "./emulator/emulatorProfiles.js";
import {
  choosePorts,
  startEmulators,
  stopEmulators,
} from "./emulator/emulators.js";
import { showMemory } from "./emulator/memory.js";
import { reserveEmulators } from "./emulator/reserveEmulators.js";
import { findExamples } from "./findExamples.js";
import { selectFree } from "./freeExamples.js";
import { FAILED_FILE, report } from "./report.js";
import { showGencodeDiffs } from "./gencodeDiff.js";
import { createTestRunner } from "./TestRunner.js";

const MINUTE = 60e3;

// The accounts for the tests: the resources which are in the way are destroyed.
const TEST_PROFILES = "e2e-";

const rejectWith = pipe(Error, reject);

const failWhen = ({ condition, message }) =>
  when(condition, pipe(message, rejectWith));

// On AWS, some resources take an hour. On the emulator, the slowest example takes about a minute.
const TIMEOUT = 120;

const TIMEOUT_EMULATOR = 3;

const selectTimeout = switchCase(
  get("timeout"),
  get("timeout"),
  get("emulator"),
  TIMEOUT_EMULATOR,
  TIMEOUT
);

const toMilliseconds = pipe(
  selectTimeout,
  Number,
  failWhen({
    condition: not(lt(0)),
    message: () => "--timeout must be a number of minutes",
  }),
  (minutes) => minutes * MINUTE
);

// An emulator costs nothing.
const withPaid = or(get("paid"), get("expensive"), get("emulator"));

const selectExamples = pipe(
  all({
    root: get("input"),
    services: get("services"),
    exclude: get("exclude"),
    // Without the paid ones, the prices decide
    withExpensive: or(get("expensive"), get("emulator"), not(withPaid)),
  }),
  findExamples,
  tap.if(pipe(get("skipped"), isNotEmpty), ({ skipped }) =>
    console.log(
      `Skipping ${size(
        skipped
      )} expensive examples, use --expensive to run them`
    )
  ),
  tap.if(pipe(get("excluded"), isNotEmpty), ({ excluded }) =>
    console.log(
      `Skipping ${size(excluded)} examples which the config file excludes`
    )
  ),
  get("examples")
);

const keepFree = pipe(
  tap((examples) =>
    console.log(`Looking for the free ones of ${size(examples)} examples`)
  ),
  (examples) =>
    pipe(
      examples,
      selectFree,
      tap((free) =>
        console.log(
          `Skipping ${
            size(examples) - size(free)
          } examples which are not free, or have a resource without a known price, use --paid to run them`
        )
      )
    )
);

const listTestProfiles = pipe(
  listProfiles,
  filter(startsWith(TEST_PROFILES)),
  failWhen({
    condition: isEmpty,
    message: () =>
      `no AWS profile starts with ${TEST_PROFILES}, choose them with --profiles or in config.json`,
  })
);

const selectProfiles = pipe(
  switchCase(get("profiles"), get("profiles"), readConfigProfiles),
  unless(Boolean, listTestProfiles),
  checkWithSpinner,
  tap.if(not(every(isWorking)), displayTable),
  filter(isWorking),
  failWhen({ condition: isEmpty, message: () => "no AWS profile works" }),
  // Two examples in the same account would destroy each other's resources.
  onePerAccount,
  pluck("profile")
);

// Why the profile does not work, or undefined
const checkProfile = pipe(
  (profile) => [profile],
  checkProfiles,
  first,
  switchCase(isWorking, undefined, get("status"))
);

// "2026-12-25T12-30-00.123"
const runName = pipe(
  () => new Date().toISOString(),
  slice(0, 23),
  replaceAll(":", "-")
);

const createLogs = pipe(
  assign({ name: runName }),
  ({ logs, name }) => path.resolve(logs, name),
  tap((logs) => mkdir(logs, { recursive: true }))
);

// The tests destroy the resources of the example, so does the cleanup when they fail.
// Another command, "gc plan" for instance, may run on resources which must stay.
const IS_TEST = /^(npm|pnpm|yarn) (run )?(t|test)( |$)/;

const CLEANUP = "gc destroy -f";

const selectCleanup = switchCase(
  and(get("cleanup"), pipe(get("command"), match(IS_TEST))),
  CLEANUP,
  undefined
);

const SIGNALS = ["SIGINT", "SIGTERM"];

const listenSignals = ({ stop }) =>
  pipe(
    SIGNALS,
    forEach((signal) => process.on(signal, stop))
  );

const setExitCode = pipe(
  get("results"),
  unless(every(pipe(get("status"), isIn(["passed", "skipped"]))), () => {
    process.exitCode = 1;
  })
);

const onAccounts = assign({
  profiles: selectProfiles,
  checkProfile: () => checkProfile,
  target: "AWS accounts",
});

const AUTO = "auto";

const choosePortsFor = ({ examples }) =>
  choosePorts({ examples: size(examples) });

const selectPorts = switchCase(
  not(pipe(get("emulator"), includes(AUTO))),
  get("emulator"),
  eq(get("emulator.length"), 1),
  choosePortsFor,
  pipe(() => "use --emulator auto, or --emulator with ports", rejectWith)
);

// An emulator is used as a profile: it runs one example at a time.
const onEmulators = pipe(
  assign({ emulator: selectPorts }),
  // Before the start: another run may use them, and stop them at its end
  tap(pipe(get("emulator"), reserveEmulators)),
  assign({
    started: pipe(({ emulator }) => ({ ports: emulator }), startEmulators),
    // What the emulators which are stopped used
    memories: () => [],
  }),
  assign({
    profiles: pipe(get("emulator"), selectEmulators),
    checkProfile: () => checkEmulator,
    renewProfile: renewEmulator,
    toEnv: () => toEmulatorEnv,
    target: "AWS emulators",
  })
);

// The report must be shown, also when a container is already gone.
const stopOne = tryCatch(
  (port) => stopEmulators({ ports: [port] }),
  pipe(
    tap(({ message }) => console.error(message)),
    () => []
  )
);

// Only the emulators that the runner started. Their resources are lost: --no-cleanup keeps them.
const stopStarted = tap.if(
  and(not(pipe(get("started"), isEmpty)), not(get("isKept"))),
  ({ started, memories }) =>
    pipe(
      started,
      flatMap(stopOne),
      forEach((memory) => memories.push(memory))
    )
);

const readUtf8 = (file) => readFile(file, "utf-8");

const readFailedFile = (file) =>
  pipe(
    file,
    tryCatch(
      pipe(readUtf8, JSON.parse),
      pipe(get("message"), prepend(`cannot read ${file}: `), rejectWith)
    ),
    failWhen({
      condition: isEmpty,
      message: () => `no failed examples in ${file}`,
    })
  );

const selectFailedExamples = pipe(
  ({ logs }) => path.resolve(logs, FAILED_FILE),
  readFailedFile
);

const main = pipe(
  (options) =>
    pipe(options, selectInput, (input) => ({ ...options, ...input })),
  assign({ exclude: readConfigExclude }),
  assign({
    timeout: toMilliseconds,
    examples: switchCase(get("failed"), selectFailedExamples, selectExamples),
    cleanup: selectCleanup,
    isKept: not(get("cleanup")),
  }),
  unless(withPaid, evolve({ examples: keepFree })),
  failWhen({
    condition: pipe(get("examples"), isEmpty),
    message: ({ input }) => `no examples in ${path.resolve(input)}`,
  }),
  failWhen({
    condition: and(get("emulator"), get("profiles")),
    message: () => "use either --emulator or --profiles",
  }),
  switchCase(get("emulator"), onEmulators, onAccounts),
  tap(({ command, examples, profiles, target, timeout }) =>
    console.log(
      `Running "${command}" in ${size(examples)} examples, on ${size(
        profiles
      )} ${target}, ${timeout / MINUTE} minutes each at most`
    )
  ),
  assign({ logs: createLogs }),
  assign({
    display: pipe(get("examples"), size, createDisplay),
  }),
  assign({ runner: createTestRunner }),
  tap(pipe(get("runner"), listenSignals)),
  assign({ outcome: ({ runner }) => runner.run() }),
  tap(({ display }) => display.end()),
  stopStarted,
  // From the start of the command, with the check of the accounts or the start of the emulators
  assign({ seconds: pipe(() => process.uptime(), Math.round) }),
  tap(
    pipe(
      ({ logs, outcome, seconds }) => ({ ...outcome, seconds, logs }),
      report
    )
  ),
  tap.if(get("emulator"), showGencodeDiffs),
  tap.if(get("memories"), pipe(get("memories"), showMemory)),
  get("outcome"),
  setExitCode
);

const program = {
  name: "gc-test",
  version: "1.0",
  options: [
    {
      flags: "-i, --input <directory>",
      description:
        "the directory of the examples, or of one example (default: the services of the config file, or all of examples/aws)",
    },
    {
      flags: "-s, --services <string...>",
      description:
        "only run the examples of these services, the directories of examples/aws or of --input",
    },
    {
      flags: "-c, --command <string>",
      description: "the command to run in each example",
      default: "gc plan",
    },
    {
      flags: "-p, --profiles <string...>",
      description: `the AWS profiles, one example at a time runs in each (default: the ones of the config file, or the ones starting with ${TEST_PROFILES})`,
    },
    {
      flags: "--emulator <ports...>",
      description:
        "run on AWS Emulators on these ports of this computer, 9297 for instance, instead of AWS. The ones which do not run are started with Docker, and stopped at the end. auto: as many as the memory of Docker allows, 8 at most",
    },
    {
      flags: "--config <file>",
      description:
        'a JSON file with { "profiles": ["my-profile"], "services": ["EC2"], "exclude": ["EC2/my-example"] } (default: config.json next to TestRunnerApp.js, or config.emulator.json with --emulator)',
    },
    {
      flags: "--paid",
      description:
        'run the examples which are not free too, except the expensive ones. By default, only the ones which cost nothing according to "gc price" are run on AWS. Always the case with --emulator',
    },
    {
      flags: "--expensive",
      description:
        "run all the examples, also the expensive ones, for instance RDS or MSK. Always the case with --emulator",
    },
    {
      flags: "--timeout <minutes>",
      description: `kill the command of an example after this time (default: ${TIMEOUT}, or ${TIMEOUT_EMULATOR} with --emulator)`,
    },
    {
      flags: "--no-cleanup",
      description: `keep the resources of the examples whose tests fail, instead of running "${CLEANUP}", and the emulators which hold them`,
    },
    {
      flags: "--failed",
      description: `only run the examples which failed in the previous run (from ${FAILED_FILE} in --logs)`,
    },
    {
      flags: "--logs <directory>",
      description: "where to write the logs",
      default: path.join(import.meta.dirname, "logs"),
    },
  ],
  argumentHint: (argument) => `did you mean -c "${argument}"?`,
  run: pipe(get("programOptions"), main),
};

pipe(
  process.argv,
  tryCatch(run(program), (error) => {
    console.error(`${error.message ?? error}`);
    process.exitCode = 1;
  })
);
