import fs from "node:fs";
import path from "node:path";
import { pipe, tap } from "riocuru";

/* eslint-disable riocuru/no-sync --
   Synchronous, so that nothing is lost when the process ends right after. */

const createDirectory = (filename) =>
  fs.mkdirSync(path.dirname(filename), { recursive: true });

// Another process may still write to the previous file: it keeps its own.
const removePrevious = (filename) => fs.rmSync(filename, { force: true });

const openToAppend = (filename) => fs.openSync(filename, "a");

const createWriter = (file) => (text) => fs.writeSync(file, text);

// openFile(filename) starts an empty file, and returns the function that adds a text to it.
export const openFile = pipe(
  tap(createDirectory),
  tap(removePrevious),
  openToAppend,
  createWriter
);
