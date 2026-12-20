#!/usr/bin/env node
import { last, pipe, tap, tryCatch } from "riocuru";
import path from "node:path";
import { Command } from "commander";
import { main } from "./k8s-manifest2code.js";

const defautFullYamlFile = `${last(process.cwd().split(path.sep))}.yaml`;

const createProgram = ({ version }) => {
  const program = new Command();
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

  return program;
};

const program = createProgram({ version: "1.0" });
const options = program.opts();

pipe(
  options,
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
