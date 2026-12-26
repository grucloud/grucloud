import {
  all,
  callProp,
  filter,
  get,
  identity,
  isEmpty,
  isIn,
  last,
  map,
  noop,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import * as emulatorEnv from "./emulatorEnv.js";
import { startEmulators, stopEmulators } from "./emulators.js";

// The AWS Emulator runs on this computer:
// https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html

const PREFIX = "emulator:";

// "emulator:9297" => "9297"
const toPort = pipe(callProp("split", ":"), last);

// The variables which would select an account of AWS are emptied, they may come from the shell
// or from the env files of the example.
const NO_ACCOUNT = {
  AWS_PROFILE: "default",
  AWS_ACCESS_KEY_ID: "",
  AWS_SECRET_ACCESS_KEY: "",
  AWS_SESSION_TOKEN: "",
  AWSAccessKeyId: "",
  AWSSecretKey: "",
  LOCALSTACK: "",
};

// toEmulatorEnv("emulator:9297") => the environment variables for gc, the hooks and the AWS CLI
export const toEmulatorEnv = pipe(toPort, emulatorEnv.toEmulatorEnv, (env) => ({
  ...NO_ACCOUNT,
  ...env,
}));

// checkEmulator("emulator:9297") returns why the emulator does not work, or undefined
export const checkEmulator = pipe(toPort, emulatorEnv.checkEmulator);

const restart = pipe(
  (port) => ({ ports: [port], log: noop }),
  tap(stopEmulators),
  startEmulators,
  () => undefined
);

// renewEmulator(["9297"])("emulator:9297") replaces the emulator by a new one, without any resource.
// Only the ones that the runner started. Returns why it did not work, or undefined.
export const renewEmulator = (started) =>
  pipe(
    toPort,
    switchCase(isIn(started), tryCatch(restart, get("message")), undefined)
  );

const rejectWith = pipe(Error, (error) => Promise.reject(error));

const checkEmulators = pipe(
  map(all({ name: identity, reason: checkEmulator })),
  filter(get("reason")),
  unless(
    isEmpty,
    pipe(
      map(({ name, reason }) => `${name} does not answer: ${reason}`),
      callProp("join", "\n"),
      rejectWith
    )
  )
);

// selectEmulators(["9297"]) => ["emulator:9297"], when they all work
export const selectEmulators = pipe(map(prepend(PREFIX)), tap(checkEmulators));
