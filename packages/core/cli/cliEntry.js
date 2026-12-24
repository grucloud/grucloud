#!/usr/bin/env node
import { all, get, map, pipe, tap } from "riocuru";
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

// Exiting before the output is written cuts it when it goes to a pipe.
const flush = (stream) =>
  new Promise((resolve) => stream.write("", () => resolve()));

const flushOutput = () =>
  pipe(process, all([get("stdout"), get("stderr")]), map(flush));

const logExit = (code) => logger.debug(`onExit ${code}`);

const exit = (code) => process.exit(code);

main({
  argv: process.argv,
  onExit: pipe(get("code"), tap(logExit), tap(flushOutput), exit),
});
