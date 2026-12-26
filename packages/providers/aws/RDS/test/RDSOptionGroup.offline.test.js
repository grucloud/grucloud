import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, defaultsDeep, eq, find, get, or, pipe } from "riocuru";
import createSpecs from "../RdsSpec.js";

const spec = pipe(
  createSpecs(),
  find(eq(get("type"), "OptionGroup")),
  defaultsDeep({
    omitPropertiesExtra: [],
    omitPropertiesDiff: [],
    propertiesDefaultArray: [],
  })
);

// updateResourceArray reads the diff there
const isUpdated = or(
  get("liveDiff.updated.Options"),
  get("liveDiff.added.Options")
);

const assertDiff =
  (expected) =>
  ({ target, live }) =>
    pipe(
      {
        ...spec,
        target: { OptionGroupName: "my-group", Options: target },
        live: { OptionGroupName: "my-group", Options: live },
        lives: [],
        config: {},
      },
      spec.compare,
      all({
        hasDataDiff: get("hasDataDiff"),
        isUpdated: pipe(isUpdated, Boolean),
      }),
      (actual) => {
        assert.deepEqual(actual, {
          hasDataDiff: expected,
          isUpdated: expected,
        });
      }
    );

const events = { Name: "SERVER_AUDIT_EVENTS", Value: "CONNECT,QUERY" };
const limit = { Name: "SERVER_AUDIT_QUERY_LOG_LIMIT", Value: "1024" };
const rotations = { Name: "SERVER_AUDIT_FILE_ROTATIONS", Value: "9" };

const createOption = (OptionSettings) => ({
  OptionName: "MARIADB_AUDIT_PLUGIN",
  OptionSettings,
});

const memcached = { OptionName: "MEMCACHED", Port: 11211 };

describe("RDS OptionGroup", () => {
  it("no update for the settings which are not in the target", () =>
    assertDiff(false)({
      target: [createOption([limit, events])],
      live: [createOption([limit, rotations, events])],
    }));

  it("no update when the target has no settings", () =>
    assertDiff(false)({
      target: [{ OptionName: "MARIADB_AUDIT_PLUGIN" }],
      live: [createOption([limit])],
    }));

  it("no update for the order of the options and settings", () =>
    assertDiff(false)({
      target: [createOption([limit, events]), memcached],
      live: [memcached, createOption([events, limit])],
    }));

  // AWS describes the settings, only their values can be modified
  it("no update for the description of a setting", () =>
    assertDiff(false)({
      target: [createOption([{ ...events, AllowedValues: "CONNECT,TABLE" }])],
      live: [createOption([{ ...events, AllowedValues: "CONNECT" }])],
    }));

  it("updates the value of a setting", () =>
    assertDiff(true)({
      target: [createOption([{ ...limit, Value: "2048" }])],
      live: [createOption([rotations, limit])],
    }));

  it("updates a setting which is not live", () =>
    assertDiff(true)({
      target: [createOption([limit, events])],
      live: [createOption([limit])],
    }));

  it("updates the port of an option", () =>
    assertDiff(true)({
      target: [{ ...memcached, Port: 11212 }],
      live: [memcached],
    }));

  it("adds an option", () =>
    assertDiff(true)({
      target: [createOption([limit]), memcached],
      live: [memcached],
    }));
});
