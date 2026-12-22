#!/usr/bin/env node
import { pipe, tap, tryCatch } from "riocuru";
import createLogger from "../logger.js";
import { main } from "./cliMain.js";
const logger = createLogger({ prefix: "CliEntry" });

process.on("unhandledRejection", (reason, p) => {
  console.log("Unhandled Rejection at: Promise", p, "reason:", reason);
});

process.on("uncaughtException", function (err) {
  console.error("uncaughtException");
  console.error(err.stack);
});

process.on("exit", function (code) {
  //console.log("grucloud exit", code);
});

main({
  argv: process.argv,
  onExit: ({ code }) =>
    pipe(
      tap(() => {
        logger.debug(`onExit ${code}`);
        setTimeout(
          tryCatch(
            () => {
              logger.logger.end();
            },
            () => {
              console.error("error in logger.end()");
            }
          ),
          1000
        );
      }),
      () =>
        new Promise(() => {
          logger.logger.on("finish", function () {
            process.exit(code);
          });
        })
    )(),
});
