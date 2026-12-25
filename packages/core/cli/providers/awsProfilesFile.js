import { readFile } from "node:fs/promises";
import {
  and,
  every,
  get,
  isEmpty,
  isString,
  not,
  pipe,
  prepend,
  tryCatch,
  unless,
} from "riocuru";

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

// The names of a JSON file such as { "profiles": ["e2e-alpha", "e2e-bravo"] }
export const readProfilesFile = (file) =>
  pipe(file, tryCatch(readProfiles, explain(file)));
