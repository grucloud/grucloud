import { readdir } from "node:fs/promises";
import path from "node:path";
import {
  all,
  and,
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  get,
  identity,
  includes,
  isEmpty,
  isIn,
  map,
  not,
  or,
  pipe,
  pluck,
  some,
  switchCase,
  tap,
  uniq,
  unless,
} from "riocuru";
import { EXCLUDED, EXPENSIVE } from "./exclusions.js";
import { exists } from "./exists.js";

const isExample = pipe(
  pluck("name"),
  and(includes("resources.js"), includes("package.json"))
);

const subDirectories = (directory) =>
  pipe(
    filter(callProp("isDirectory")),
    pluck("name"),
    filterOut(isIn(EXCLUDED)),
    flatMap((name) => findDirectories(path.join(directory, name)))
  );

// The directory itself is an example, or it is searched.
const findDirectories = (directory) =>
  pipe(
    () => readdir(directory, { withFileTypes: true }),
    switchCase(isExample, () => [directory], subDirectories(directory))
  )();

// "RDS/postgres" when searching in examples/aws, "postgres" for the example itself
const toExample = (root) =>
  all({
    name: switchCase(
      eq(root),
      (directory) => path.basename(directory),
      (directory) => path.relative(root, directory)
    ),
    directory: identity,
  });

const resolveFrom = (base) => (directory) => path.resolve(base, directory);

const checkServices = ({ root, services }) =>
  pipe(
    services,
    filterOut(pipe(resolveFrom(root), exists)),
    unless(isEmpty, (missing) =>
      Promise.reject(new Error(`no ${missing.join(", ")} in ${root}`))
    )
  );

const findInServices = ({ root, services }) =>
  pipe(services, map(resolveFrom(root)), flatMap(findDirectories), uniq);

const findIn = pipe(
  switchCase(
    get("services"),
    pipe(tap(checkServices), all({ root: get("root"), found: findInServices })),
    all({ root: get("root"), found: pipe(get("root"), findDirectories) })
  ),
  ({ root, found }) => pipe(found, map(toExample(root)))
);

const isExpensive = pipe(
  get("name"),
  callProp("split", path.sep),
  some(isIn(EXPENSIVE))
);

// findExamples({ root: "examples/aws" }) => { examples: [{ name, directory }], skipped: [the expensive ones] }
// Only the names under the root count: the root "examples/aws/RDS" skips nothing.
// services: only search these directories of the root, even the expensive ones.
export const findExamples = ({ root, services, withExpensive = false }) =>
  pipe(
    root,
    resolveFrom(process.cwd()),
    (root) => ({ root, services }),
    findIn,
    all({
      examples: filter(
        or(
          not(isExpensive),
          () => withExpensive,
          () => services
        )
      ),
      skipped: filter(
        and(
          isExpensive,
          not(() => withExpensive),
          not(() => services)
        )
      ),
    })
  );
