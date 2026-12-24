import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { callProp, forEach, get, map, pipe, tap } from "riocuru";
import { createLogger } from "../winston.js";

const checkEqual = (expected) => (actual) => {
  assert.deepEqual(actual, expected);
};

const failure = Error("boom");

const removeTimes = callProp("replaceAll", /^\d\d:\d\d:\d\d\.\d{3} /gm, "");

const createOutput = ({ level }) =>
  pipe([], (texts) => ({
    level,
    texts,
    stream: { write: (text) => texts.push(text) },
  }));

const logEveryLevel = tap((logger) => {
  logger.error("an error");
  logger.info("an info");
  logger.debug("a debug");
});

const LINES = [
  "error: Test         an error\n",
  "info : Test         an info\n",
  "debug: Test         a debug\n",
];

// The lines that `log` writes on an output of this level
const linesOf = ({ level, prefix, log }) =>
  pipe(
    { level },
    createOutput,
    tap((output) => pipe({ prefix }, createLogger({ outputs: [output] }), log)),
    get("texts")
  );

const testLevel = ([level, count]) =>
  it(`${level} gets ${count} levels`, () =>
    pipe(
      { level, prefix: "Test", log: logEveryLevel },
      linesOf,
      map(removeTimes),
      checkEqual(LINES.slice(0, count))
    ));

const testMessages = ([name, messages, expected]) =>
  it(name, () =>
    pipe(
      { level: "info", log: ({ info }) => info(...messages) },
      linesOf,
      map(removeTimes),
      checkEqual([`info :              ${expected}\n`])
    )
  );

const joinPath =
  (...names) =>
  (directory) =>
    path.join(directory, ...names);

const createDirectory = (prefix) => fs.mkdtemp(path.join(os.tmpdir(), prefix));

const removeDirectory = (directory) => fs.rm(directory, { recursive: true });

const openLogger = (filename) =>
  createLogger({ outputs: [{ filename, level: "debug" }] })({ prefix: "Test" });

const readText = (filename) => fs.readFile(filename, "utf8");

const checkFile = (expected) =>
  pipe(readText, removeTimes, checkEqual(expected));

describe("createLogger", () => {
  pipe(
    [
      ["error", 1],
      ["info", 2],
      ["debug", 3],
    ],
    forEach(testLevel)
  );

  pipe(
    [
      ["several messages", ["a", 1, ["b", "c"]], "a,1,b,c"],
      ["no message", [], ""],
      ["undefined", [undefined], ""],
      ["an error", [failure], "Error: boom"],
      ["percents", ["%s 100%"], "%s 100%"],
    ],
    forEach(testMessages)
  );

  it("starts with the local time", (t) => {
    t.mock.timers.enable({
      apis: ["Date"],
      now: new Date(2026, 0, 2, 3, 4, 5, 6),
    });
    assert.match(
      linesOf({ level: "info", log: ({ info }) => info("a") })[0],
      /^03:04:05\.006 info /
    );
  });

  it("a file has the logs at once, and starts empty", (t) =>
    pipe(
      "winston-test-",
      createDirectory,
      tap((directory) => {
        t.after(() => removeDirectory(directory));
      }),
      joinPath("logs", "test.log"),
      tap(pipe(openLogger, logEveryLevel)),
      tap(checkFile(LINES.join(""))),
      tap(pipe(openLogger, ({ info }) => info("an info"))),
      checkFile(LINES[1])
    ));
});
