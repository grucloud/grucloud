import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import path from "node:path";
import {
  all,
  and,
  assign,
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
  tap,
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
    map(prepend("-r test/"))
  ),
  () => []
);

const readUtf8 = (file) => readFile(file, "utf-8");

const readResources = pipe(
  readUtf8,
  JSON.parse,
  get("result.results"),
  flatMap(get("resources"))
);

// "gc price" needs neither an account nor the network. It fails when it has no file to read.
const priceOf =
  ({ directory }) =>
  (option) =>
    pipe(
      () => mkdtemp(PREFIX),
      (output) => ({
        output,
        file: path.join(output, "price.json"),
      }),
      tap(
        pipe(
          ({ output, file }) => ({
            command: `gc price ${option} --json "${file}"`,
            directory,
            log: path.join(output, "price.log"),
            timeout: TIMEOUT,
            children: new Set(),
          }),
          runCommand
        )
      ),
      assign({
        resources: tryCatch(pipe(get("file"), readResources), () => undefined),
      }),
      tap(({ output }) => rm(output, { recursive: true })),
      get("resources")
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
  pipe(example, findUpdates, prepend([""]), map(priceOf(example)), areFree);

// The examples whose resources are all known to be free
export const selectFree = pipe(
  map.pool(CONCURRENCY, all({ example: identity, isFree })),
  filter(get("isFree")),
  pluck("example")
);
