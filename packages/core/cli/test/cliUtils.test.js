import assert from "assert";
import { get, pipe, tap, tryCatch, unless } from "riocuru";
import { runAsyncCommand } from "../cliUtils.js";
describe("cliUtils", function () {
  it("runAsyncCommand", () =>
    pipe(
      {
        text: "throwing",
        command: () =>
          pipe("Boom", Error, (error) => Promise.reject(error)),
      },
      tryCatch(
        pipe(
          runAsyncCommand,
          tap(() => {
            assert(false, "should not be here");
          })
        ),
        (error) => {
          assert.equal(error.message, "Boom");
        }
      )
    ));
  it("StateChange", () =>
    pipe(
      process.env,
      unless(
        get("CONTINUOUS_INTEGRATION"),
        pipe(
          () => ({
            text: "throwing",
            command: ({ onStateChange }) => {
              const context = { uri: "uri1", displayText: () => "" };
              onStateChange({ context, nextState: "BADNEXTSTATE" });
            },
          }),
          tryCatch(
            pipe(
              runAsyncCommand,
              tap(() => {
                assert(false, "should not be here");
              })
            ),
            (error) => {
              assert.equal(error.message, "unknown state BADNEXTSTATE");
            }
          )
        )
      )
    ));
});
