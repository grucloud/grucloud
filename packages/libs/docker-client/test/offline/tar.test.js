import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { text } from "node:stream/consumers";
import { describe, it } from "node:test";
import { get, map, pipe, size, tap } from "riocuru";
import { createTar } from "../../tar.js";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// The tar command checks the checksum of the headers.
const runTar = (args) => (archive) =>
  pipe(
    spawn("tar", args),
    tap(({ stdin }) => stdin.end(archive)),
    get("stdout"),
    text
  );

const FILES = { Dockerfile: "FROM scratch\n", "empty.txt": "", "é.txt": "é" };

const BLOCK = "a".repeat(512);

describe("createTar", () => {
  it("lists its files", () =>
    pipe(
      { Dockerfile: "FROM scratch", "empty.txt": "" },
      createTar,
      runTar(["-tf", "-"]),
      assertEqual("Dockerfile\nempty.txt\n")
    ));

  it("has the content of its files", () =>
    pipe(
      FILES,
      createTar,
      runTar(["-xOf", "-"]),
      assertEqual("FROM scratch\né")
    ));

  it("is made of blocks of 512 bytes, without padding for a full one", () =>
    pipe(
      [{}, { a: "" }, { a: "a" }, { a: BLOCK }],
      map(pipe(createTar, size)),
      assertEqual([1024, 1536, 2048, 2048])
    ));
});
