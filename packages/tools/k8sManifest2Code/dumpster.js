import path from "node:path";
import { readdir } from "node:fs/promises";
import {
  callProp,
  filter,
  filterOut,
  identity,
  includes,
  isEmpty,
  map,
  pipe,
  switchCase,
} from "riocuru";

const exludesFiles = [".DS_Store"];
//TODO include pattern

const fileMatch = ({ includePattern, name }) =>
  pipe(() => (!isEmpty(includePattern) ? name.match(includePattern) : true));

const getFilesWalk = ({ dir, dirResolved, includePattern }) =>
  pipe(
    () => readdir(dir, { withFileTypes: true }),
    filterOut(({ name }) => includes(name)(exludesFiles)),
    filter(({ name }) => fileMatch({ name, includePattern })),
    map((dirEntry) =>
      pipe(
        () => path.resolve(dir, dirEntry.name),
        switchCase(
          () => dirEntry.isDirectory(),
          (res) => getFilesWalk({ dir: res, dirResolved }),
          identity
        )
      )()
    ),
    callProp("flat"),
    map((file) => file.replace(`${dirResolved}/`, ""))
  )();

export const getFiles = ({ dir, includePattern }) =>
  pipe(
    () => path.resolve(dir),
    (dirResolved) => getFilesWalk({ dir, dirResolved, includePattern })
  )();
