import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  and,
  callProp,
  every,
  get,
  isEmpty,
  isString,
  not,
  or,
  pick,
  pipe,
  prepend,
  switchCase,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { readProfilesFile } from "@grucloud/core/cli/providers/awsProfilesFile.js";
import { exists } from "./exists.js";

// { "profiles": ["e2e-alpha", "e2e-bravo"], "services": ["EC2", "S3"] }
// Not in git: each user has its own.
const CONFIG_FILE = "config.json";

// { "services": ["IAM", "SQS"] }, for --emulator: it has no profile
const EMULATOR_CONFIG_FILE = "config.emulator.json";

const SERVICES_ROOT = path.join(import.meta.dirname, "../../../examples/aws");

const findFile =
  (name) =>
  ({ directory = import.meta.dirname }) =>
    pipe(
      [directory, name],
      callProp("join", path.sep),
      unless(exists, undefined)
    );

const findDefaultFile = findFile(CONFIG_FILE);

const findEmulatorFile = (options) =>
  pipe(
    options,
    findFile(EMULATOR_CONFIG_FILE),
    unless(Boolean, () => findDefaultFile(options))
  );

// The file given with --config, config.emulator.json with --emulator, or config.json, if any
export const findConfigFile = switchCase(
  get("config"),
  get("config"),
  get("emulator"),
  findEmulatorFile,
  findDefaultFile
);

const readConfigWith = (read) => pipe(findConfigFile, when(Boolean, read));

// The profiles of the config file, or undefined
export const readConfigProfiles = readConfigWith(readProfilesFile);

const failWith = pipe(Error, (error) => Promise.reject(error));

const isServices = and(Array.isArray, not(isEmpty), every(isString));

const checkServices = unless(
  or(not(Boolean), isServices),
  pipe(
    () => '"services" must be a list of directories of examples/aws',
    failWith
  )
);

const readUtf8 = (file) => readFile(file, "utf-8");

const readServices = pipe(readUtf8, JSON.parse, get("services"), checkServices);

const readServicesFile = (file) =>
  pipe(
    file,
    tryCatch(
      readServices,
      pipe(
        get("message"),
        prepend(`cannot read the config file ${file}: `),
        failWith
      )
    )
  );

const readConfigServices = readConfigWith(readServicesFile);

const inServicesRoot = (services) => ({ input: SERVICES_ROOT, services });

// Where the examples are: { input, services }
// --input, --services in examples/aws, the services of the config file, or the current directory
export const selectInput = switchCase(
  get("input"),
  pick(["input", "services"]),
  get("services"),
  pipe(get("services"), inServicesRoot),
  pipe(
    readConfigServices,
    switchCase(Boolean, inServicesRoot, () => ({ input: process.cwd() }))
  )
);
