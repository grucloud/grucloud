import { describe, it } from "node:test";
import assert from "assert";
import {
  all,
  assign,
  callProp,
  first,
  forEach,
  get,
  map,
  objOf,
  pick,
  pipe,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import { runAsyncCommand } from "../../cliUtils.js";
const contextOf = assign({
  displayText:
    ({ uri }) =>
    () =>
      uri,
  state: pick(["uri"]),
});

const sendStates =
  ({ onError }) =>
  ({ onStateChange }) =>
    pipe(
      [
        { uri: "a", nextState: "WAITING" },
        { uri: "a", nextState: "RUNNING" },
        { uri: "a", nextState: "DONE" },
        { uri: "b", nextState: "WAITING", onError },
        { uri: "b", nextState: "ERROR", onError },
        { uri: "c", nextState: "WAITING", onError, hide: true },
        { uri: "c", nextState: "ERROR", onError, hide: true },
      ],
      map(all({ nextState: get("nextState"), context: contextOf })),
      forEach(onStateChange)
    );

describe("cliUtils", function () {
  it("runAsyncCommand", () =>
    pipe(
      {
        text: "throwing",
        command: () => pipe("Boom", Error, (error) => Promise.reject(error)),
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
              onStateChange({
                context: { uri: "uri1", displayText: () => "" },
                nextState: "BADNEXTSTATE",
              });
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
  it(
    "StateChange, an error gives the state to onError",
    pipe(
      get("mock"),
      callProp("fn"),
      objOf("onError"),
      tap(
        pipe(
          all({ text: () => "states", command: sendStates }),
          runAsyncCommand
        )
      ),
      get("onError.mock.calls"),
      map(pipe(get("arguments"), first, get("state"))),
      (states) => {
        assert.deepEqual(states, [{ uri: "b" }, { uri: "c" }]);
      }
    )
  );
});
