#!/usr/bin/env node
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

// The time for the last message to leave on the WebSocket
const EXIT_DELAY = 1000;

main({
  argv: process.argv,
  onExit: ({ code }) =>
    new Promise(() => {
      logger.debug(`onExit ${code}`);
      setTimeout(() => process.exit(code), EXIT_DELAY);
    }),
});
