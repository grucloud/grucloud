#!/usr/bin/env node
import { inspect } from "node:util";
import { performance } from "node:perf_hooks";
import { createRequire } from "node:module";
import { first, get, isIn, not, pipe, tap, tryCatch } from "riocuru";
import { createProgram } from "./program.js";
import createLogger from "../logger.js";
const pkg = createRequire(import.meta.url)("../package.json");
const logger = createLogger({ prefix: "CliMain" });

export const main = ({ argv, onExit }) =>
  pipe(
    tap(() => {
      logger.info(`GruCloud ${pkg.version}`);
      logger.info(new Date().toUTCString());
      logger.info(`argv: ${argv.join(" ")}, pwd: ${process.cwd()}`);
      logger.info(`stage: ${process.env.STAGE}`);
    }),
    createProgram,
    tryCatch(
      (program) =>
        pipe(
          () => performance.now(),
          (startTime) =>
            pipe(
              () => program.parseAsync(argv),
              tap.if(
                pipe(
                  get("args"),
                  first,
                  not(isIn(["output", "new", "gencode"]))
                ),
                () => {
                  console.log(
                    `Executed in ${(
                      (performance.now() - startTime) /
                      1000
                    ).toFixed(2)}s, ${Math.ceil(
                      process.memoryUsage().heapUsed / 1024 / 1024
                    )} MB`
                  );
                }
              ),
              () => ({ code: 0 }),
              onExit,
              () => 0
            )()
        )(),
      (error) =>
        pipe(
          tap(() => {
            logger.info(`Error: ${inspect(error, { depth: 10 })}`);
          }),
          tap.if(
            () => error?.stack,
            () => {
              logger.error(error.stack);
            }
          ),
          () => ({ code: 1, error }),
          onExit,
          () => 1
        )()
    )
  )();
