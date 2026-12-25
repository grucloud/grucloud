import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { get as request } from "node:https";
import { homedir } from "node:os";
import path from "node:path";
import {
  all,
  callProp,
  eq,
  filter,
  first,
  get,
  identity,
  isEmpty,
  last,
  map,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";

// The AWS Emulator runs on this computer:
// https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html

const HOST = "127.0.0.1";

const PREFIX = "emulator:";

const TIMEOUT = 5e3;

// "emulator:9297" => "9297"
const toPort = pipe(callProp("split", ":"), last);

// The emulator writes its credentials and certificate there when it starts.
const toFile = (name) => (port) =>
  path.join(homedir(), ".aws/emulator", port, name);

const toCertificate = pipe(toPort, toFile("ca.pem"));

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
export const toEmulatorEnv = pipe(
  all({
    AWS_ENDPOINT_URL: pipe(toPort, prepend(`https://${HOST}:`)),
    AWS_SHARED_CREDENTIALS_FILE: pipe(toPort, toFile("emulator_credentials")),
    AWS_CONFIG_FILE: pipe(toPort, toFile("config")),
    AWS_CA_BUNDLE: toCertificate,
    NODE_EXTRA_CA_CERTS: toCertificate,
    AWS_EC2_METADATA_DISABLED: "true",
    AWS_DISABLE_HOST_PREFIX_INJECTION: "true",
    AWS_REGION: "us-east-1",
    AWS_DEFAULT_REGION: "us-east-1",
  }),
  (env) => ({ ...NO_ACCOUNT, ...env })
);

const readUtf8 = (file) => readFile(file, "utf-8");

const readCertificate = pipe(toCertificate, readUtf8);

const waitForResponse = (request) => once(request, "response");

const fetchHealth = pipe(
  all({
    host: HOST,
    port: toPort,
    path: "/__admin/health",
    ca: readCertificate,
    signal: () => AbortSignal.timeout(TIMEOUT),
  }),
  request,
  waitForResponse,
  first,
  tap(callProp("resume")),
  get("statusCode")
);

// checkEmulator("emulator:9297") returns why the emulator does not work, or undefined
export const checkEmulator = tryCatch(
  pipe(
    fetchHealth,
    switchCase(eq(200), undefined, prepend("its health check returns "))
  ),
  get("message")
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
