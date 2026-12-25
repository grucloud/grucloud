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
  isIn,
  map,
  not,
  or,
  pipe,
  pluck,
  some,
  switchCase,
} from "riocuru";
import { EXCLUDED, EXPENSIVE } from "./exclusions.js";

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

const findIn = (root) => pipe(root, findDirectories, map(toExample(root)));

const isExpensive = pipe(
  get("name"),
  callProp("split", path.sep),
  some(isIn(EXPENSIVE))
);

const resolveFrom = (base) => (directory) => path.resolve(base, directory);

// findExamples({ root: "examples/aws" }) => { examples: [{ name, directory }], skipped: [the expensive ones] }
// Only the names under the root count: the root "examples/aws/RDS" skips nothing.
export const findExamples = ({ root, withExpensive = false }) =>
  pipe(
    root,
    resolveFrom(process.cwd()),
    findIn,
    all({
      examples: filter(or(not(isExpensive), () => withExpensive)),
      skipped: filter(
        and(
          isExpensive,
          not(() => withExpensive)
        )
      ),
    })
  );
