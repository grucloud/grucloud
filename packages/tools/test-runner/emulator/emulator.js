#!/usr/bin/env node
import {
  and,
  callProp,
  every,
  forEach,
  get,
  isEmpty,
  map,
  pipe,
  prepend,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { toEmulatorEnv, toUrl } from "./emulatorEnv.js";
import { startEmulators, stopEmulators, updateEmulator } from "./emulators.js";
import { showMemory } from "./memory.js";

// The AWS Emulator with Docker: npm run emulator:start | emulator:stop
// https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html

const DEFAULT_PORT = "9297";

const USAGE = `usage: emulator.js start|stop [port...]
       emulator.js env [port]
       emulator.js update`;

const print = (text) => console.log(text);

const start = pipe(tap(startEmulators), ({ ports }) =>
  pipe(
    ports,
    map(pipe(toUrl, prepend("The AWS Emulator listens on "))),
    forEach(print),
    () => `In the test-runner: --emulator ${ports.join(" ")}
In this shell: eval "$(${process.argv[1]} env ${ports[0]})"`,
    print
  )
);

// The virtual machine stays up: it may run other containers
const stop = pipe(
  stopEmulators,
  showMemory,
  () =>
    "Emulator stopped, its resources are lost. To free the memory of the virtual machine: colima stop",
  print
);

// For gc, the AWS CLI and the SDKs, instead of the real accounts
const env = ({ ports: [port] }) =>
  pipe(
    port,
    toEmulatorEnv,
    Object.entries,
    map(([name, value]) => `export ${name}="${value}"`),
    prepend([
      "unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN AWS_PROFILE",
    ]),
    callProp("join", "\n"),
    print
  );

const COMMANDS = { start, stop, env, update: updateEmulator };

const isPort = callProp("match", /^[1-9]\d*$/);

const fail = pipe(Error, (error) => Promise.reject(error));

const withDefault = when(isEmpty, () => [DEFAULT_PORT]);

const parse = ([command, ...ports]) => ({
  run: COMMANDS[command],
  ports: withDefault(ports),
});

const main = pipe(
  callProp("slice", 2),
  parse,
  unless(
    and(get("run"), pipe(get("ports"), every(isPort))),
    pipe(() => USAGE, fail)
  ),
  ({ run, ports }) => run({ ports })
);

pipe(
  process.argv,
  tryCatch(main, ({ message }) => {
    console.error(message);
    process.exitCode = 1;
  })
);
