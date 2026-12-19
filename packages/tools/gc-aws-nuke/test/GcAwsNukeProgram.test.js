import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, tryCatch, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, isDeepEqual } = rubicoX;

import { createProgram } from "../GcAwsNukeProgram.js";

describe("GcAwsNukeProgram", () => {
  it("region simple", () =>
    pipe([
      () => ["", "", "--regions", "us-east-1", "us-west-2"],
      (argv) =>
        pipe([
          () => ({
            argv,
          }),
          createProgram,
          callProp("parse", argv),
          callProp("opts"),
          ({ regions }) =>
            assert(isDeepEqual(regions, ["us-east-1", "us-west-2"])),
        ]),
    ])());
});
