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
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const REFERENCE = "packages/core/package.json";
const VERSION = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9a-z-]+(?:\.[0-9a-z-]+)*))?$/i;

const parseVersion = (version) => {
  const match = VERSION.exec(version);
  if (!match) {
    throw new Error(`"${version}" is not major, minor, patch or x.y.z`);
  }
  const [, major, minor, patch, prerelease] = match;
  return { numbers: [major, minor, patch].map(Number), prerelease };
};

// A release is after its prereleases, the numeric parts are compared as numbers
const isAfter = (version, current) => {
  const a = parseVersion(version);
  const b = parseVersion(current);
  const index = a.numbers.findIndex((number, i) => number !== b.numbers[i]);
  if (index !== -1) {
    return a.numbers[index] > b.numbers[index];
  }
  if (!a.prerelease || !b.prerelease) {
    return !a.prerelease && Boolean(b.prerelease);
  }
  return a.prerelease.localeCompare(b.prerelease, "en", { numeric: true }) > 0;
};

export const nextVersion = (current, release) => {
  const {
    numbers: [major, minor, patch],
    prerelease,
  } = parseVersion(current);
  const releases = {
    // 14.0.0-alpha.0 is released as 14.0.0
    major: prerelease && !minor && !patch ? `${major}.0.0` : `${major + 1}.0.0`,
    minor:
      prerelease && !patch ? `${major}.${minor}.0` : `${major}.${minor + 1}.0`,
    patch: `${major}.${minor}.${prerelease ? patch : patch + 1}`,
  };
  const next = Object.hasOwn(releases, release) ? releases[release] : release;
  if (!isAfter(next, current)) {
    throw new Error(`${next} is not after the current version, ${current}`);
  }
  return next;
};

const escape = (text) => text.replace(/[.+]/g, "\\$&");

// Edits the text to keep the format of each file
export const bumpManifests = ({ manifests, current, next }) => {
  const released = manifests
    .map(({ file, text }) => ({ file, text, json: JSON.parse(text) }))
    .filter(({ json }) => json.version === current);
  const names = new Set(released.map(({ json }) => json.name));
  const files = new Set(released.map(({ file }) => file));
  const range = new RegExp(`^(\\s*"([^"]+)": "[~^]?)${escape(current)}"`, "gm");
  return manifests
    .map(({ file, text }) => ({
      file,
      before: text,
      text: text.replace(range, (line, start, key) =>
        (key === "version" ? files.has(file) : names.has(key))
          ? `${start}${next}"`
          : line
      ),
    }))
    .filter(({ before, text }) => before !== text)
    .map(({ file, text }) => ({ file, text }));
};

const run = (command, args, options) =>
  execFileSync(command, args, { cwd: ROOT, encoding: "utf8", ...options });

const main = ([release, ...flags]) => {
  const dryRun = flags.includes("--dry-run");
  if (!release || flags.some((flag) => flag !== "--dry-run")) {
    throw new Error(
      "Usage: pnpm release:version <major|minor|patch|x.y.z> [--dry-run]"
    );
  }
  const read = (file) => readFileSync(path.join(ROOT, file), "utf8");
  const current = JSON.parse(read(REFERENCE)).version;
  const next = nextVersion(current, release);
  const tag = `v${next}`;
  if (run("git", ["tag", "--list", tag])) {
    throw new Error(`The tag ${tag} already exists`);
  }
  if (!dryRun && run("git", ["status", "--porcelain"])) {
    throw new Error("Commit or stash your changes first");
  }

  const manifests = run("git", [
    "ls-files",
    "-z",
    "package.json",
    "**/package.json",
  ])
    .split("\0")
    .filter(Boolean)
    .map((file) => ({ file, text: read(file) }));
  const changes = bumpManifests({ manifests, current, next });
  console.log(`${current} => ${next}: ${changes.length} package.json`);
  if (dryRun) {
    return;
  }

  changes.forEach(({ file, text }) =>
    writeFileSync(path.join(ROOT, file), text)
  );
  try {
    run("pnpm", ["install", "--lockfile-only"], { stdio: "inherit" });
    run("git", ["commit", "--quiet", "--all", "--message", tag]);
    run("git", ["tag", "--annotate", tag, "--message", tag]);
  } catch (error) {
    throw new Error(
      `${error.message}\nThe release is not complete: see git status`
    );
  }
  console.log(
    `Committed and tagged ${tag}. From main: git push --follow-tags && pnpm release:publish`
  );
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
