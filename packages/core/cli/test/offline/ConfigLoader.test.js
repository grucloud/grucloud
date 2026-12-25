import { describe, it } from "node:test";
import assert from "assert";
import path from "path";
import { isDeepEqual, pipe, tap, tryCatch } from "riocuru";
import { ConfigLoader } from "../../ConfigLoader.js";
import { envFromFile } from "../../EnvLoader.js";
const envFile = path.join(import.meta.dirname, "./test.env");

describe("ConfigLoader", function () {
  it("envFromFile ", () =>
    pipe(
      envFile,
      envFromFile,
      tap(([r1, r2, r3, r4, r5, r6]) => {
        assert(isDeepEqual(r1)(["K1", "V1"]));
        assert(isDeepEqual(r2)(["K2", "V 2"]));
        assert(isDeepEqual(r3)(["K3", "V3"]));
        assert(isDeepEqual(r4)(["K4", "V4"]));
        assert(!r5);
        assert(!r6);
      })
    ));
  //TODO
  it.skip("no default.js", () =>
    pipe(
      { baseDir: "./" },
      tryCatch(
        pipe(
          ConfigLoader,
          tap(() => {
            assert(false, "should not be here");
          })
        ),
        (error) => {
          assert.equal(error.message, "Cannot open file config/default.js");
        }
      )
    ));
});
