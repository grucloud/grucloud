import { objOf, pipe, tap, tryCatch, unless } from "riocuru";
import assert from "assert";
import npath from "path";
import { access } from "fs/promises";
import { createRequire } from "node:module";
import util from "node:util";
import createLogger from "../logger.js";
const logger = createLogger({ prefix: "ConfigLoader" });

const require = createRequire(import.meta.url);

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
        () => ({ code: 400, message: `Cannot open file ${fileName}` }),
        (error) => Promise.reject(error)
      )
    )
  );

const configFromDefault = ({ configDir }) =>
  pipe(
    () => npath.join(configDir, "config.js"),
    tryCatch(pipe(tap(checkFileExist), require), (error) => {
      logger.info(
        `configFromDefault error loading config: configDir: ${configDir}, error: ${util.inspect(
          error
        )}`
      );
    })
  )();

export const ConfigLoader = ({
  baseDir = process.cwd(),
  path = "",
  stage = process.env.STAGE ?? "dev",
}) =>
  pipe(
    tap(() => {
      //console.log(`ConfigLoader ${baseDir} ${stage}`);
      logger.info(`ConfigLoader ${baseDir}, ${stage}`);
    }),
    () => npath.join(baseDir, path),
    tap((configDir) => {
      process.env.CONFIG_DIR = configDir;
    }),
    objOf("configDir"),
    configFromDefault
  )();
