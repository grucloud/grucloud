import assert from "node:assert";
import { callProp, isDeepEqual, map, pipe, tap, tryCatch } from "riocuru";

import { createProgram } from "../GcAwsNukeProgram.js";

describe("GcAwsNukeProgram", () => {
  it("region simple", () =>
    pipe(
      () => ["", "", "--regions", "us-east-1", "us-west-2"],
      (argv) =>
        pipe(
          () => ({
            argv,
          }),
          createProgram,
          callProp("parse", argv),
          callProp("opts"),
          ({ regions }) =>
            assert(isDeepEqual(regions)(["us-east-1", "us-west-2"]))
        )
    )());
});
