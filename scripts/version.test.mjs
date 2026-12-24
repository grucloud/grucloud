import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bumpManifests, nextVersion } from "./version.mjs";

describe("nextVersion", () => {
  [
    ["13.2.5", "patch", "13.2.6"],
    ["13.2.5", "minor", "13.3.0"],
    ["13.2.5", "major", "14.0.0"],
    ["13.2.5", "13.10.0", "13.10.0"],
    ["13.2.5", "14.0.0-alpha.0", "14.0.0-alpha.0"],
    ["14.0.0-alpha.9", "14.0.0-alpha.10", "14.0.0-alpha.10"],
    ["14.0.0-alpha.1", "major", "14.0.0"],
    ["14.1.0-alpha.1", "minor", "14.1.0"],
    ["14.1.1-alpha.1", "patch", "14.1.1"],
    ["14.1.0-alpha.1", "major", "15.0.0"],
  ].forEach(([current, release, expected]) =>
    it(`${current} ${release}`, () => {
      assert.equal(nextVersion(current, release), expected);
    })
  );

  ["13.2.5", "13.2.4", "13.2.5-alpha.0", "12.9.9"].forEach((release) =>
    it(`refuses ${release} after 13.2.5`, () => {
      assert.throws(() => nextVersion("13.2.5", release), /is not after/);
    })
  );

  ["", "13.3", "v13.3.0", "toString", "13.3.0 "].forEach((release) =>
    it(`refuses "${release}"`, () => {
      assert.throws(() => nextVersion("13.2.5", release), /is not major/);
    })
  );
});

describe("bumpManifests", () => {
  const core = '{\n  "name": "@grucloud/core",\n  "version": "13.2.5"\n}\n';
  const app = `{
  "name": "app",
  "version": "1.0.0",
  "files": ["a", "b"],
  "dependencies": {
    "@grucloud/core": "^13.2.5",
    "other": "^13.2.5"
  },
  "devDependencies": { "x": "1.0.0" }
}`;
  const old = '{\n  "name": "@grucloud/old",\n  "version": "12.14.1"\n}\n';
  const bump = (manifests) =>
    bumpManifests({ manifests, current: "13.2.5", next: "13.3.0" });

  it("raises the shared version and the ranges, and keeps the rest", () => {
    assert.deepEqual(
      bump([
        { file: "core", text: core },
        { file: "app", text: app },
        { file: "old", text: old },
      ]),
      [
        { file: "core", text: core.replace("13.2.5", "13.3.0") },
        {
          file: "app",
          text: app.replace('core": "^13.2.5', 'core": "^13.3.0'),
        },
      ]
    );
  });

  it("does not take a longer version for the current one", () => {
    const text = '{\n  "name": "a",\n  "version": "13.2.50"\n}\n';
    assert.deepEqual(bump([{ file: "a", text }]), []);
  });
});
