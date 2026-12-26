import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parse } from "@grucloud/commander";
import { forEach, noop, pick, pipe } from "riocuru";

import { createProgram } from "../GcAwsNukeProgram.js";

const program = createProgram({
  commands: { listGroups: noop, listProfiles: noop, destroyResources: noop },
});

const testArguments = ({ args, expected }) =>
  it(args.join(" "), () =>
    pipe(
      ["", "", ...args],
      parse(program),
      pick(["command", "programOptions", "commandOptions"]),
      (actual) => {
        assert.deepEqual(actual, expected);
      }
    )
  );

describe("GcAwsNukeProgram", () => {
  pipe(
    [
      {
        args: ["--regions", "us-east-1", "us-west-2"],
        expected: {
          command: "nuke",
          programOptions: { regions: ["us-east-1", "us-west-2"] },
          commandOptions: {},
        },
      },
      {
        args: ["--regions=us-east-1", "groups", "--all"],
        expected: {
          command: "groups",
          programOptions: { regions: ["us-east-1"] },
          commandOptions: { all: true },
        },
      },
      {
        args: ["profiles"],
        expected: {
          command: "profiles",
          programOptions: {},
          commandOptions: {},
        },
      },
      {
        args: ["--profile", "my-profile"],
        expected: {
          command: "nuke",
          programOptions: { profile: "my-profile" },
          commandOptions: {},
        },
      },
      {
        args: ["--config", "config.json", "-f"],
        expected: {
          command: "nuke",
          programOptions: { config: "config.json", force: true },
          commandOptions: {},
        },
      },
      {
        args: ["--config", "config.json", "--dry-run"],
        expected: {
          command: "nuke",
          programOptions: { config: "config.json", dryRun: true },
          commandOptions: {},
        },
      },
    ],
    forEach(testArguments)
  );
});
