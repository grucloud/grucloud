import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { assign, forEach, get, isEmpty, pipe, tap, when } from "riocuru";
import { findConfigFile, readConfigExclude, selectInput } from "../config.js";

const EXAMPLES = path.join(import.meta.dirname, "../../../../examples/aws");

const PREFIX = path.join(tmpdir(), "test-runner-config-");

const writeFiles = ({ directory, files }) =>
  pipe(
    files,
    forEach((file) => writeFile(path.join(directory, file), "{}"))
  );

// Resolves to the config file for these options, relative to the directory of "files"
const findIn = pipe(
  assign({ directory: () => mkdtemp(PREFIX) }),
  tap(writeFiles),
  assign({ file: findConfigFile }),
  get("file"),
  when(Boolean, path.basename)
);

// Resolves to { input, services } for these options, with "{}" in the config files
const selectIn = pipe(
  assign({ directory: () => mkdtemp(PREFIX) }),
  tap(writeFiles),
  selectInput
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

const BOTH = ["config.json", "config.emulator.json"];

describe("config file", () => {
  it("is config.json on AWS", () =>
    pipe({ files: BOTH }, findIn, assertEqual("config.json")));

  it("is config.emulator.json on the emulator", () =>
    pipe(
      { files: BOTH, emulator: ["9297"] },
      findIn,
      assertEqual("config.emulator.json")
    ));

  it("is config.json on the emulator without config.emulator.json", () =>
    pipe(
      { files: ["config.json"], emulator: ["9297"] },
      findIn,
      assertEqual("config.json")
    ));

  it("is not config.emulator.json on AWS", () =>
    pipe({ files: ["config.emulator.json"] }, findIn, assertEqual(undefined)));

  it("is the one of --config first", () =>
    pipe(
      { files: BOTH, emulator: ["9297"], config: "/other.json" },
      findConfigFile,
      assertEqual("/other.json")
    ));

  // Rejects when an example was renamed or deleted
  it("config.emulator.json excludes examples which exist", () =>
    pipe(
      { emulator: ["9297"] },
      readConfigExclude,
      isEmpty,
      assertEqual(false)
    ));
});

describe("input", () => {
  it("is examples/aws when the config file has no services", () =>
    pipe(
      { files: BOTH, emulator: ["9297"] },
      selectIn,
      get("input"),
      assertEqual(EXAMPLES)
    ));

  it("is examples/aws without a config file", () =>
    pipe({ files: [] }, selectIn, get("input"), assertEqual(EXAMPLES)));

  it("is the one of --input first", () =>
    pipe(
      { files: BOTH, input: "/examples" },
      selectIn,
      get("input"),
      assertEqual("/examples")
    ));
});
