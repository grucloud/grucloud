#!/usr/bin/env node
import assert from "node:assert";
import { callProp, pipe, tap, tryCatch } from "riocuru";
import path from "node:path";
import { Command } from "commander";

import { walkDirectory } from "./WalkDirectory.js";
import { testRunner, environments } from "./TestRunner.js";

const configureProgram =
  ({ version }) =>
  (program) => {
    program.storeOptionsAsProperties(false);
    program.allowUnknownOption(); // For testing
    program.version(version);
    program.option("-i, --input <file>", "input directory", process.cwd());
    program.option("-c, --command <string>", "command", "gc plan");

    program.parse(process.argv);
  };

const createProgram = ({ version }) =>
  pipe(() => new Command(), tap(configureProgram({ version })))();

const main = (options) =>
  pipe(
    tap(() => {
      assert(options);
      assert(options.input);
      assert(options.command);
    }),
    () => path.resolve(options.input),
    walkDirectory({}),
    tap((directory) => {
      assert(directory);
    }),
    testRunner({
      command: options.command,
      environments,
    })
  )();

pipe(
  { version: "1.0" },
  createProgram,
  callProp("opts"),
  tryCatch(
    pipe(
      main,
      tap(() => {
        console.log("done");
      })
    ),
    pipe(
      tap((error) => {
        console.error("error");
        console.error(error);
      }),
      (error) => Promise.reject(error)
    )
  )
);
