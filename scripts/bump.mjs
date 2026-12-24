import assert from "node:assert/strict";
import {
  all,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  get,
  identity,
  lt,
  map,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
} from "riocuru";

const VERSION =
  /^(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)(?:-(?<prerelease>[\da-z-]+(?:\.[\da-z-]+)*))?$/i;

const parseVersion = (version) =>
  pipe(
    version,
    callProp("match", VERSION),
    tap((match) => {
      assert(match, `"${version}" is not major, minor, patch or x.y.z`);
    }),
    get("groups"),
    assign({
      major: pipe(get("major"), Number),
      minor: pipe(get("minor"), Number),
      patch: pipe(get("patch"), Number),
    })
  );

// Compared as text whose numbers are numbers: a release goes after its prereleases
const sortKey = pipe(
  parseVersion,
  switchCase(
    get("prerelease"),
    ({ major, minor, patch, prerelease }) =>
      `${major}.${minor}.${patch} 0 ${prerelease}`,
    ({ major, minor, patch }) => `${major}.${minor}.${patch} 1`
  )
);

const compareTo = (key) =>
  callProp("localeCompare", key, "en", { numeric: true });

const isAfter = (current) =>
  pipe(sortKey, pipe(current, sortKey, compareTo), lt(0));

// The next version is the first one after the current: 14.0.0-alpha.0 is released as 14.0.0
const CANDIDATES = {
  major: ({ major }) => [`${major}.0.0`, `${major + 1}.0.0`],
  minor: ({ major, minor }) => [
    `${major}.${minor}.0`,
    `${major}.${minor + 1}.0`,
  ],
  patch: ({ major, minor, patch }) => [
    `${major}.${minor}.${patch}`,
    `${major}.${minor}.${patch + 1}`,
  ],
};

const toMap = (entries) => new Map(entries);

const listCandidates = ({ current, release }) =>
  pipe(
    current,
    parseVersion,
    all(CANDIDATES),
    Object.entries,
    toMap,
    (candidates) => candidates.get(release) ?? [release]
  );

export const nextVersion = ({ current, release }) =>
  pipe(
    { current, release },
    listCandidates,
    find(isAfter(current)),
    tap((next) => {
      assert(next, `${release} is not after the current version, ${current}`);
    })
  );

const toSet = (values) => new Set(values);

// The version of the packages at the current version, and the ranges on them
const findReleased = (current) =>
  pipe(
    filter(eq(get("json.version"), current)),
    all({
      files: pipe(pluck("file"), toSet),
      names: pipe(pluck("json.name"), toSet),
    })
  );

const isBumped = ({ file, files, names }) =>
  switchCase(eq("version"), files.has(file), (key) => names.has(key));

const versionPattern = (current) =>
  new RegExp(`^(\\s*"([^"]+)": "[~^]?)${RegExp.escape(current)}"`, "gm");

// Edits the text to keep the format of each file
const bumpText =
  ({ current, next, files, names }) =>
  ({ file, before }) =>
    before.replaceAll(
      versionPattern(current),
      switchCase(
        (line, start, key) => isBumped({ file, files, names })(key),
        (line, start) => `${start}${next}"`,
        identity
      )
    );

export const bumpManifests = ({ manifests, current, next }) =>
  pipe(
    manifests,
    map(assign({ json: pipe(get("text"), JSON.parse) })),
    findReleased(current),
    assign({ current, next }),
    bumpText,
    (bump) =>
      pipe(
        manifests,
        map(all({ file: get("file"), before: get("text") })),
        map(assign({ text: bump }))
      ),
    filterOut(eq(get("before"), get("text"))),
    map(pick(["file", "text"]))
  );
