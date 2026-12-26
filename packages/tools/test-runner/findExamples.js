import { readdir } from "node:fs/promises";
import path from "node:path";
import {
  all,
  and,
  callProp,
  eq,
  filter,
  filterOut,
  first,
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

const relativeTo = (directory) => (parent) => path.relative(parent, directory);

const isInside = (directory) =>
  pipe(
    relativeTo(directory),
    callProp("split", path.sep),
    not(eq(first, ".."))
  );

const isExcluded =
  (exclude) =>
  ({ directory }) =>
    pipe(exclude, some(isInside(directory)));

// Asking for an excluded example, or for a directory inside of an excluded one, runs it.
const selectExclude = ({ root, services = [""], exclude }) =>
  pipe(
    exclude,
    filterOut((excluded) =>
      pipe(
        services,
        map(resolveFrom(root)),
        some((asked) => isInside(asked)(excluded))
      )
    )
  );

const findNotExcluded = pipe(
  all({ found: findIn, exclude: selectExclude }),
  ({ found, exclude }) =>
    pipe(
      found,
      all({
        kept: filterOut(isExcluded(exclude)),
        excluded: filter(isExcluded(exclude)),
      })
    )
);

// findExamples({ root: "examples/aws" })
// => { examples: [{ name, directory }], skipped: [the expensive ones], excluded: [the ones of "exclude"] }
// Only the names under the root count: the root "examples/aws/RDS" skips nothing.
// services: only search these directories of the root, even the expensive ones.
// exclude: the directories which are not run, unless they are asked for.
export const findExamples = ({
  root,
  services,
  exclude = [],
  withExpensive = false,
}) =>
  pipe(
    root,
    resolveFrom(process.cwd()),
    (root) => ({ root, services, exclude }),
    findNotExcluded,
    all({
      examples: pipe(
        get("kept"),
        filter(
          or(
            not(isExpensive),
            () => withExpensive,
            () => services
          )
        )
      ),
      skipped: pipe(
        get("kept"),
        filter(
          and(
            isExpensive,
            not(() => withExpensive),
            not(() => services)
          )
        )
      ),
      excluded: get("excluded"),
    })
  );
