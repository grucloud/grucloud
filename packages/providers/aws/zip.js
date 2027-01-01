import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { buffer } from "node:stream/consumers";
import { createZipArchive, ZipBuffer, ZipEntry } from "node:zlib";
import {
  dropLast,
  all,
  append,
  callProp,
  sort,
  forEach,
  get,
  identity,
  last,
  noop,
  map,
  pipe,
  reduce,
  switchCase,
  tap,
  tryCatch,
  when,
  join,
  split,
} from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";

// ZIP stores local calendar fields. A UTC instant would vary with the host timezone.
const modified = new Date(2000, 0, 1);

const entryName = (root) => (item) =>
  pipe(
    () => path.relative(root, path.join(item.parentPath, item.name)),
    split(path.sep),
    join("/"),
    when(() => item.isDirectory(), append("/"))
  )();

const empty = Buffer.alloc(0);

const createEntry = (root) => (name) =>
  pipe(
    () => path.join(root, name),
    all({ file: identity, stat: fs.lstat }),
    ({ file, stat }) =>
      pipe(
        stat,
        switchCase(
          callProp("isDirectory"),
          empty,
          callProp("isFile"),
          () => fs.readFile(file),
          pipe(() => `Unsupported ZIP source: ${name}`, assert.fail)
        ),
        (data) =>
          ZipEntry.create(name, data, { modified, mode: stat.mode & 0o777 })
      )
  )();

export const createZipBuffer = ({ localPath }) =>
  pipe(
    () => fs.readdir(localPath, { recursive: true, withFileTypes: true }),
    map(entryName(localPath)),
    sort(),
    map.series(createEntry(localPath)),
    createZipArchive,
    buffer
  )();

const validateEntry = (entry) => {
  assert(!entry.isSymlink, `Unsupported ZIP symlink: ${entry.name}`);
  assert(
    !/(^|\/)\.{1,2}(\/|$)|^\/|\/\/|[\\:\0]/.test(entry.name),
    `Unsafe ZIP entry: ${entry.name}`
  );
};

// Check every directory before descending into it, including pre-existing paths.
const ensureDirectory = pipe(
  tap((directory) => fs.mkdir(directory, { recursive: true })),
  tap(
    pipe(fs.lstat, (stat) => assert(stat.isDirectory(), "Unsafe ZIP directory"))
  )
);

const chmod = (mode) => (file) => fs.chmod(file, mode);
const renameTo = (file) => (tmp) => fs.rename(tmp, file);

const removeTemp = (tmp) => fs.rm(tmp, { force: true });

const writeArchiveFile = ({ file, data, mode }) =>
  pipe(
    () => path.join(path.dirname(file), randomUUID()),
    tap((tmp) => fs.writeFile(tmp, data, { mode, flag: "wx" })),
    tryCatch(pipe(tap(chmod(mode)), renameTo(file)), undefined, removeTemp)
  )();

const extractEntry = (root) => (entry) =>
  pipe(
    () => entry.name.split("/"),
    (parts) =>
      pipe(
        () => pipe(parts, dropLast(1)),
        reduce(
          (parent, part) =>
            pipe(() => path.join(parent, part), ensureDirectory)(),
          root
        ),
        when(
          () => entry.isFile,
          (directory) =>
            pipe(
              () => entry.content(),
              (data) => ({
                file: path.join(directory, last(parts)),
                data,
                mode: (entry.mode ?? 0o644) & 0o777,
              }),
              writeArchiveFile
            )()
        )
      )()
  )();

export const openZip = pipe(
  (bytes) => new ZipBuffer(bytes),
  callProp("values"),
  Array.from,
  tap(forEach(validateEntry)),
  (entries) => ({
    extractAllTo: (targetPath) =>
      pipe(
        targetPath,
        ensureDirectory,
        () => entries,
        forEach.series(extractEntry(targetPath)),
        noop
      ),
  })
);

export const fetchZip = () => (Location) =>
  pipe(
    tap(() => {
      assert(Location);
    }),
    () => ({}),
    HttpClient,
    callProp("get", Location, { responseType: "arraybuffer" }),
    get("data"),
    callProp("toString", "base64")
  )();

export const computeHash256 = (ZipFile) =>
  pipe(
    tap(() => {
      assert(ZipFile);
    }),
    () => createHash("sha256").update(ZipFile).digest("base64")
  )();
