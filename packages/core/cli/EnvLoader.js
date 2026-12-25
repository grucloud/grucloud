import {
  callProp,
  filterOut,
  first,
  forEach,
  get,
  identity,
  isEmpty,
  last,
  map,
  or,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import assert from "assert";
import npath from "path";
import { access, readFile } from "fs/promises";
import createLogger from "../logger.js";
const logger = createLogger({ prefix: "EnvLoader" });

const fileExists = tryCatch(
  pipe(access, () => true),
  () => false
);

const checkFileExist = (fileName) =>
  pipe(
    fileName,
    tap((fileName) => {
      assert(fileName);
    }),
    unless(
      fileExists,
      pipe(
        () => `Cannot open file ${fileName}`,
        Error,
        (error) => Promise.reject(error)
      )
    )
  );

const envFromFile = (envFile) =>
  pipe(
    tap(() => {
      assert(envFile);
      logger.info(`envFromFile: ${envFile}`);
    }),
    () => envFile,
    checkFileExist,
    () => readFile(envFile, "utf8"),
    callProp("split", /\r?\n/),
    filterOut(callProp("match", /^\s*#/)),
    map(
      pipe(
        callProp("match", /^(?<key>[^=]+)=(?<value>.+)/),
        get("groups", {}),
        ({ key, value }) => [key, value]
      )
    ),
    filterOut(or(pipe(first, isEmpty), pipe(last, isEmpty))),
    map(([key, value]) => [
      // Remove surrounding spaces from key and value
      key.trim(),
      value.trim(),
    ]),
    map(([key, value]) => [
      key,
      // Remove single, double quotes from value
      value.replace(/^['"](.+)['"]$/g, "$1"),
    ]),
    //tap(console.log),

    map(([key, value]) =>
      pipe(
        tap((params) => {
          logger.debug(`envFromFile: key: ${key}`);
        }),
        // Even when it is empty: this is how to ignore a variable of the file
        () => key in process.env,
        switchCase(
          identity,
          () => {
            logger.debug(`envFromFile: key: ${key} already set`);
          },
          () => {
            process.env[key] = value;
          }
        ),
        () => [key, value]
      )()
    )
  )();

const joinInDir = (configDir) => (filename) => npath.join(configDir, filename);

export const envLoader = ({ configDir = process.cwd(), stage = "dev" }) =>
  pipe(
    () => [`default.env`, `auth.env`, `${stage}.env`],
    forEach(pipe(joinInDir(configDir), when(fileExists, envFromFile)))
  )();

export { envFromFile };
