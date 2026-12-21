#!/usr/bin/env node
import { append, callProp, last, pipe, tap, tryCatch } from "riocuru";
import path from "node:path";
import { Command } from "commander";
import { main } from "./k8s-manifest2code.js";

const defautFullYamlFile = pipe(
  process,
  callProp("cwd"),
  callProp("split", path.sep),
  last,
  append(".yaml")
);

const configureProgram =
  ({ version }) =>
  (program) => {
    program.storeOptionsAsProperties(false);
    program.allowUnknownOption(); // For testing
    program.version(version);
    program.requiredOption("-i, --input <file>", "k8s yaml manifest");
    program.option(
      "-o, --output <file>",
      "javascript output file",
      "resources.js"
    );
    program.option(
      "--fullYamlFile <file>",
      "write a YAML manifest combining all the manifest in directory",
      defautFullYamlFile
    );

    program.parse(process.argv);
  };

const createProgram = ({ version }) =>
  pipe(() => new Command(), tap(configureProgram({ version })))();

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
