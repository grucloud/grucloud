import { describe, it } from "node:test";
import assert from "assert";
import { pipe, tryCatch } from "riocuru";
import { runShellCommands } from "../../runShellCommands.js";
describe("runShellCommands", function () {
  it("ok", () =>
    pipe(
      ["sleep 2", "sleep 1"],
      tryCatch(
        runShellCommands({
          text: "register",
        }),
        () => {
          assert(false);
        }
      )
    ));
  it("throw", () =>
    pipe(
      ["exit -1", "sleep 1"],
      tryCatch(
        runShellCommands({
          text: "register",
          commands: ["exit -1", "sleep 1"],
        }),
        () => {
          assert(false);
        }
      )
    ));
});
