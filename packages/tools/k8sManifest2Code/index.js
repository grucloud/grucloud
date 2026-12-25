#!/usr/bin/env node
import { append, callProp, get, last, pipe, tap, tryCatch } from "riocuru";
import path from "node:path";
import { run } from "@grucloud/commander";
import { main } from "./k8s-manifest2code.js";

const defautFullYamlFile = pipe(
  process,
  callProp("cwd"),
  callProp("split", path.sep),
  last,
  append(".yaml")
);

const program = {
  name: "k8s-manifest2code",
  version: "1.0",
  options: [
    {
      flags: "-i, --input <file>",
      description: "k8s yaml manifest",
      isRequired: true,
    },
    {
      flags: "-o, --output <file>",
      description: "javascript output file",
      default: "resources.js",
    },
    {
      flags: "--fullYamlFile <file>",
      description:
        "write a YAML manifest combining all the manifest in directory",
      default: defautFullYamlFile,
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
