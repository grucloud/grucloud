import path from "node:path";
import { readdir } from "node:fs/promises";
import {
  callProp,
  filter,
  filterOut,
  get,
  includes,
  map,
  or,
  pipe,
  when,
} from "riocuru";

const exludesFiles = [".DS_Store"];

const testPattern = (pattern) => (value) => pattern.test(value);

// Keeps the directories to walk them, and the files matching includePattern.
const isDirectoryOrMatch = (includePattern) =>
  or(
    callProp("isDirectory"),
    pipe(get("name"), testPattern(includePattern))
  );

const getFilesWalk = ({ dir, dirResolved, includePattern }) =>
  pipe(
    () => readdir(dir, { withFileTypes: true }),
    filterOut(({ name }) => includes(name)(exludesFiles)),
    filter(isDirectoryOrMatch(includePattern)),
    map((dirEntry) =>
      pipe(
        () => path.resolve(dir, dirEntry.name),
        when(
          () => dirEntry.isDirectory(),
          (res) => getFilesWalk({ dir: res, dirResolved, includePattern })
        )
      )()
    ),
    callProp("flat"),
    map(callProp("replace", `${dirResolved}/`, ""))
  )();

export const getFiles = ({ dir, includePattern = /(?:)/ }) =>
  pipe(
    () => path.resolve(dir),
    (dirResolved) => getFilesWalk({ dir, dirResolved, includePattern })
  )();
