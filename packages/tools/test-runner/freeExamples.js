import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import path from "node:path";
import {
  all,
  and,
  eq,
  every,
  filter,
  flatMap,
  flatten,
  get,
  identity,
  isEmpty,
  isNotEmpty,
  map,
  match,
  pipe,
  pluck,
  prepend,
  switchCase,
  isNil,
  tryCatch,
} from "riocuru";
import { runCommand } from "./runCommand.js";

const PREFIX = path.join(tmpdir(), "gc-test-price-");

const TIMEOUT = 60e3;

const CONCURRENCY = Math.max(1, Math.floor(availableParallelism() / 2));

// "test/resourcesUpdate1.js": what the next step of a test deploys
const IS_UPDATE = /^resources.*\.js$/;

const findUpdates = tryCatch(
  pipe(
    ({ directory }) => path.join(directory, "test"),
    readdir,
    filter(match(IS_UPDATE)),
    map((name) => ["-r", path.join("test", name)])
  ),
  switchCase(eq(get("code"), "ENOENT"), [], undefined)
);

const readUtf8 = (file) => readFile(file, "utf-8");

const readResources = pipe(
  readUtf8,
  JSON.parse,
  get("result.results"),
  flatMap(get("resources"))
);

const priceFile = (output) => path.join(output, "price.json");

// "gc price" needs neither an account nor the network.
// Only trust the JSON after a successful command. Pass paths as literal arguments.
const priceOf =
  ({ directory }) =>
  (options) =>
    pipe(
      () => mkdtemp(PREFIX),
      tryCatch(
        (output) =>
          pipe(
            output,
            (folder) => ({
              command: "gc",
              argv: ["price", ...options, "--json", priceFile(folder)],
              directory,
              log: path.join(folder, "price.log"),
              timeout: TIMEOUT,
              children: new Set(),
            }),
            runCommand,
            switchCase(
              isNil,
              () => pipe(output, priceFile, readResources),
              undefined
            )
          ),
        () => undefined,
        (output) => rm(output, { recursive: true, force: true })
      )
    )();

// An empty cost is free. An unknown price has no cost, see cost.js in @grucloud/core.
const isFreeResource = pipe(get("cost"), and(Array.isArray, isEmpty));

// The prices of the resources of the example, and of the updates of its test. One which failed is
// not free, and an example without any resource has nothing to test.
const areFree = and(
  every(and(Array.isArray, every(isFreeResource))),
  pipe(flatten, isNotEmpty)
);

const isFree = (example) =>
  pipe(
    example,
    findUpdates,
    switchCase(
      Array.isArray,
      // Each pool slot owns at most one subprocess, even with many updates.
      pipe(prepend([[]]), map.series(priceOf(example)), areFree),
      false
    )
  );

// The examples whose resources are all known to be free
export const selectFree = pipe(
  map.pool(CONCURRENCY, all({ example: identity, isFree })),
  filter(get("isFree")),
  pluck("example")
);
