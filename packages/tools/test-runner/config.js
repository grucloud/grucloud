import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  and,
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
} from "riocuru";
import { readProfilesFile } from "@grucloud/core/cli/providers/awsProfilesFile.js";
import { exists } from "./exists.js";

// { "profiles": ["e2e-alpha", "e2e-bravo"], "services": ["EC2", "S3"] }
// Not in git: each user has its own.
const CONFIG_FILE = path.join(import.meta.dirname, "config.json");

const SERVICES_ROOT = path.join(import.meta.dirname, "../../../examples/aws");

// Reads the file given with --config, which must exist, or config.json, if any.
const readConfigWith = (read) =>
  switchCase(
    get("config"),
    pipe(get("config"), read),
    pipe(() => CONFIG_FILE, switchCase(exists, read, undefined))
  );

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
