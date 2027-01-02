#!/usr/bin/env node
import fs from "node:fs/promises";
import { parseArgs } from "node:util";
import {
  all,
  eq,
  filter,
  forEach,
  get,
  identity,
  isEmpty,
  map,
  not,
  pipe,
  reject,
  switchCase,
  tap,
  tryCatch,
  isNotEmpty,
} from "riocuru";
import { formatWith } from "./jsFormat.js";

const parsed = parseArgs({
  options: {
    write: { type: "boolean", default: false },
    check: { type: "boolean", default: false },
    "trailing-comma": { type: "string", default: "all" },
  },
  allowPositionals: true,
});

const readUtf8 = (file) => fs.readFile(file, "utf8");

// The message of the error starts with the file.
const failIn = (file) =>
  pipe(({ message }) => new SyntaxError(`${file}: ${message}`), reject);

const formatFile = (format) => (file) =>
  pipe(
    file,
    readUtf8,
    all({
      file: () => file,
      source: identity,
      formatted: tryCatch(format, failIn(file)),
    })
  );

const isChanged = not(eq(get("formatted"), get("source")));

const runAction = ({ values, positionals }) =>
  pipe(
    positionals,
    map.series(
      formatFile(formatWith({ trailingComma: values["trailing-comma"] }))
    ),
    switchCase(
      () => values.check,
      pipe(
        filter(isChanged),
        tap(
          forEach(
            tap(({ file }) => {
              console.log(file);
            })
          )
        ),
        tap.if(isNotEmpty, () => {
          process.exit(1);
        })
      ),
      () => values.write,
      forEach.series(
        tap.if(isChanged, ({ file, formatted }) =>
          fs.writeFile(file, formatted)
        )
      ),
      forEach(
        tap(({ formatted }) => {
          process.stdout.write(formatted);
        })
      )
    )
  );

pipe(
  parsed,
  switchCase(
    pipe(get("positionals"), isEmpty),
    tap(() => {
      console.error(
        "Usage: js-format [--write | --check] [--trailing-comma es5|all] <files...>"
      );
      process.exit(1);
    }),
    runAction
  )
);
