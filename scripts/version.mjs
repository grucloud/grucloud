#!/usr/bin/env node
// Raises the version that the packages of the repository share, the one of @grucloud/core.
//
// Usage: pnpm release:version <major|minor|patch|x.y.z> [--dry-run]
//
// - every package.json at the shared version gets the new one, a package at another version keeps
//   its own;
// - the ranges between these packages follow: "@grucloud/core": "^13.2.5" becomes "^13.3.0";
// - pnpm-lock.yaml is updated;
// - the result is committed and tagged v13.3.0. Nothing is pushed or published.
//
// Then, from main: git push --follow-tags && pnpm release:publish
// pnpm publishes the packages whose version is not on npm yet, so it can be run again after a
// failure. A prerelease, 14.0.0-alpha.0, needs: pnpm release:publish --tag next
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs, promisify } from "node:util";
import {
  all,
  assign,
  callProp,
  filterOut,
  forEach,
  get,
  identity,
  isEmpty,
  map,
  pipe,
  size,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import { bumpManifests, nextVersion } from "./bump.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");

const execute = promisify(execFile);

const run = (command) => (args) =>
  pipe(() => execute(command, args, { cwd: ROOT }), get("stdout"))();

const git = run("git");

const readText = (file) => readFile(path.join(ROOT, file), "utf8");

const readCurrent = pipe(
  () => "packages/core/package.json",
  readText,
  JSON.parse,
  get("version")
);

const readManifests = pipe(
  () => ["ls-files", "-z", "package.json", "**/package.json"],
  git,
  callProp("split", "\0"),
  filterOut(isEmpty),
  map(all({ file: identity, text: readText }))
);

const USAGE =
  "Usage: pnpm release:version <major|minor|patch|x.y.z> [--dry-run]";

const parseCommand = pipe(
  all({
    args: identity,
    allowPositionals: true,
    options: { "dry-run": { type: "boolean", default: false } },
  }),
  parseArgs,
  tap(({ positionals: [release, ...others] }) => {
    assert(release, USAGE);
    assert(isEmpty(others), USAGE);
  }),
  all({ release: get("positionals.0"), isDryRun: get("values.dry-run") })
);

const checkTag = ({ tag }) =>
  pipe(
    ["tag", "--list", tag],
    git,
    tap((tags) => {
      assert(isEmpty(tags), `The tag ${tag} already exists`);
    })
  );

const checkClean = pipe(
  () => ["status", "--porcelain"],
  git,
  tap((changes) => {
    assert(isEmpty(changes), "Commit or stash your changes first");
  })
);

const writeChange = ({ file, text }) => writeFile(path.join(ROOT, file), text);

const commit = pipe(
  tap(pipe(get("changes"), forEach(writeChange))),
  tap(pipe(() => ["install", "--lockfile-only"], run("pnpm"))),
  tap(pipe(({ tag }) => ["commit", "--quiet", "--all", "--message", tag], git)),
  tap(pipe(({ tag }) => ["tag", "--annotate", tag, "--message", tag], git)),
  tap(({ tag }) => {
    console.log(
      `Committed and tagged ${tag}. From main: git push --follow-tags && pnpm release:publish`
    );
  })
);

const release = pipe(
  parseCommand,
  assign({ current: readCurrent }),
  assign({ next: nextVersion }),
  assign({ tag: ({ next }) => `v${next}` }),
  tap(checkTag),
  tap(unless(get("isDryRun"), checkClean)),
  assign({ manifests: readManifests }),
  assign({ changes: bumpManifests }),
  tap(({ current, next, changes }) => {
    console.log(`${current} => ${next}: ${size(changes)} package.json`);
  }),
  unless(get("isDryRun"), commit)
);

const main = tryCatch(release, ({ message, stdout = "" }) => {
  console.error(message, stdout);
  process.exitCode = 1;
});

pipe(process.argv, callProp("slice", 2), main);
