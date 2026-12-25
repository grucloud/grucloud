import assert from "node:assert";
import fs from "node:fs/promises";
import os from "node:os";
import { buffer } from "node:stream/consumers";
import { createZipArchive, ZipBuffer, ZipEntry } from "node:zlib";
import { all, callProp, get, pipe, prepend, tap, tryCatch } from "riocuru";
import path from "node:path";
import { describe, it } from "node:test";

import { createZipBuffer, computeHash256, openZip, fetchZip } from "../zip.js";

const withTempDir = (test) =>
  pipe(
    () => path.join(os.tmpdir(), "grucloud-zip-"),
    fs.mkdtempDisposable,
    tryCatch(pipe(get("path"), test), undefined, callProp("remove"))
  );

describe("AWS ZIP", function () {
  it(
    "produces identical archives for different creation orders and modification times",
    withTempDir(function (dir) {
      const left = path.join(dir, "left");
      const right = path.join(dir, "right");
      return pipe(
        () => fs.mkdir(left),
        () => fs.mkdir(right),
        () => fs.writeFile(path.join(left, "z.txt"), "last"),
        () => fs.writeFile(path.join(left, "a.txt"), "first"),
        () => fs.writeFile(path.join(right, "a.txt"), "first"),
        () => fs.writeFile(path.join(right, "z.txt"), "last"),
        () => fs.utimes(path.join(right, "z.txt"), 1, 1),
        all({
          a: pipe(() => ({ localPath: left }), createZipBuffer),
          b: pipe(() => ({ localPath: right }), createZipBuffer),
        }),
        tap(({ a, b }) => {
          assert.deepStrictEqual(a, b);
          assert.deepStrictEqual(
            [...new ZipBuffer(a).keys()],
            ["a.txt", "z.txt"]
          );
        })
      )();
    })
  );

  it(
    "round-trips executable files, empty folders and binary data over existing files",
    withTempDir(function (dir) {
      const source = path.join(dir, "src");
      const targetPath = path.join(dir, "dest");
      const script = path.join(source, "bin", "run");
      const output = path.join(targetPath, "bin", "run");
      const bytes = Buffer.from([0, 255, 2]);
      return pipe(
        () => fs.mkdir(path.dirname(script), { recursive: true }),
        () => path.join(source, "empty"),
        fs.mkdir,
        () => fs.writeFile(script, bytes),
        () => fs.chmod(script, 0o755),
        () => fs.mkdir(path.dirname(output), { recursive: true }),
        () => fs.writeFile(output, "old"),
        () => ({ localPath: source }),
        createZipBuffer,
        openZip,
        callProp("extractAllTo", targetPath),
        all({
          data: () => fs.readFile(output),
          stat: () => fs.stat(output),
          empty: pipe(() => path.join(targetPath, "empty"), fs.readdir),
        }),
        tap(({ data, stat, empty }) => {
          assert.deepStrictEqual(data, bytes);
          assert.equal(stat.mode & 0o777, 0o755);
          assert.deepStrictEqual(empty, []);
        })
      )();
    })
  );

  it(
    "rejects traversal before writing any entries",
    withTempDir(function (dir) {
      const targetPath = path.join(dir, "dest");
      return pipe(
        all([
          () => ZipEntry.create("safe", Buffer.from("ok")),
          () => ZipEntry.create("../outside", Buffer.from("bad")),
        ]),
        createZipArchive,
        buffer,
        (buffer) =>
          assert.throws(
            () => openZip(buffer).extractAllTo(targetPath),
            /Unsafe ZIP entry/
          ),
        () => fs.readdir(dir),
        tap((files) => {
          assert.deepStrictEqual(files, []);
        })
      )();
    })
  );

  it(
    "rejects archived symbolic links",
    withTempDir(function (targetPath) {
      return pipe(
        () => ZipEntry.createSymlink("link", "../outside"),
        (entry) => [entry],
        createZipArchive,
        buffer,
        (buffer) =>
          assert.throws(
            () => openZip(buffer).extractAllTo(targetPath),
            /Unsupported ZIP symlink/
          )
      )();
    })
  );

  it("throws synchronously for malformed ZIP data", function () {
    assert.throws(() => openZip(Buffer.from("invalid")), /zip/i);
  });

  it(
    "refuses to descend through a symlink already in the destination",
    withTempDir(function (dir) {
      const targetPath = path.join(dir, "dest");
      const outside = path.join(dir, "outside");
      return pipe(
        () => fs.mkdir(targetPath),
        () => fs.mkdir(outside),
        () => fs.symlink(outside, path.join(targetPath, "link"), "dir"),
        () => ZipEntry.create("link/file", Buffer.from("bad")),
        (entry) => [entry],
        createZipArchive,
        buffer,
        (buffer) =>
          assert.rejects(
            () => openZip(buffer).extractAllTo(targetPath),
            /Unsafe ZIP directory/
          ),
        () => fs.readdir(outside),
        tap((files) => {
          assert.deepStrictEqual(files, []);
        })
      )();
    })
  );

  it(
    "preserves the ZIP when downloading Lambda code for generation",
    pipe(
      all({ localPath: () => path.resolve(import.meta.dirname, "zipfolder") }),
      createZipBuffer,
      (archive) =>
        pipe(
          archive,
          callProp("toString", "base64"),
          prepend("data:application/zip;base64,"),
          fetchZip(),
          (data) => Buffer.from(data, "base64"),
          tap((decoded) => {
            assert.deepStrictEqual(decoded, archive);
            assert(new ZipBuffer(decoded).has("index.js"));
          })
        )
    )
  );

  it(
    "computeHash256",
    pipe(
      () => "test",
      Buffer.from,
      computeHash256,
      tap((result) => {
        assert.equal(result, "n4bQgYhMfWWaL+qgxVrQFaO/TxsrC4Is0V1sFbDwCgg=");
      })
    )
  );
});
