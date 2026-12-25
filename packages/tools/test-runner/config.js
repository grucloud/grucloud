import { access, readFile } from "node:fs/promises";
import path from "node:path";
import {
  and,
  every,
  get,
  identity,
  isEmpty,
  isString,
  not,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";

// { "profiles": ["e2e-alpha", "e2e-bravo"] }, not in git: each user has its own profiles
const CONFIG_FILE = path.join(import.meta.dirname, "config.json");

const readText = (file) => readFile(file, "utf-8");

const failWith = pipe(Error, (error) => Promise.reject(error));

const isValid = and(Array.isArray, not(isEmpty), every(isString));

const checkProfileNames = unless(
  isValid,
  pipe(() => '"profiles" must be a list of AWS profile names', failWith)
);

const readProfiles = pipe(
  readText,
  JSON.parse,
  get("profiles"),
  checkProfileNames
);

const explain = (file) =>
  pipe(
    get("message"),
    prepend(`cannot read the config file ${file}: `),
    failWith
  );

// The profiles of the file given with --config, which must exist
const readGivenConfig = (file) =>
  pipe(file, tryCatch(readProfiles, explain(file)));

// The profiles of config.json, or undefined without this file
const readDefaultConfig = pipe(
  tryCatch(
    pipe(tap(access), () => true),
    () => false
  ),
  switchCase(identity, () => readGivenConfig(CONFIG_FILE), undefined)
);

export const readConfigProfiles = switchCase(
  get("config"),
  pipe(get("config"), readGivenConfig),
  () => readDefaultConfig(CONFIG_FILE)
);
