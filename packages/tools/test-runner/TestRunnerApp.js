#!/usr/bin/env node
import assert from "node:assert";
import { get, pipe, tap, tryCatch } from "riocuru";
import path from "node:path";
import { run } from "@grucloud/commander";

import { walkDirectory } from "./WalkDirectory.js";
import { testRunner, environments } from "./TestRunner.js";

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

const program = {
  name: "gc-test",
  version: "1.0",
  options: [
    {
      flags: "-i, --input <file>",
      description: "input directory",
      default: process.cwd(),
    },
    {
      flags: "-c, --command <string>",
      description: "command",
      default: "gc plan",
    },
  ],
  run: pipe(get("programOptions"), main),
};

pipe(
  process.argv,
  tryCatch(
    pipe(
      run(program),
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
