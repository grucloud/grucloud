import assert from "assert";
import {
  all,
  eq,
  get,
  identity,
  isFunction,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import { captureCommand } from "../../utils/shellRun.js";
import { prompt } from "@grucloud/prompts";
import { createSpinnies } from "@grucloud/spinnies";

const exitOnCancel = () => {
  console.log("Canceled, quit now");
  process.exit(-2);
};

// The answer of the question. The process exits when it is cancelled.
export const promptOrExit = pipe(prompt, when(eq(undefined), exitOnCancel));

const execCommand =
  ({ textStart, textEnd, textError }) =>
  (asyncCommand) =>
    pipe(createSpinnies, (spinnies) =>
      pipe(
        tap((params) => {
          assert(isFunction(asyncCommand));
        }),
        tap(() => {
          spinnies.add({
            name: textStart,
            text: textStart,
            color: "green",
          });
        }),
        tryCatch(
          pipe(
            asyncCommand,
            tap((result) => {
              spinnies.succeed({
                name: textStart,
                text: pipe(
                  textEnd,
                  switchCase(
                    identity,
                    pipe(() => ({ textStart, result }), textEnd),
                    () => textStart
                  )
                ),
              });
            })
          ),
          pipe(
            tap((error) => {
              spinnies.fail({
                name: textStart,
                text: `${textError ?? textStart}, error: ${error}`,
              });
            }),
            all({ displayed: true, message: identity }),
            (error) => Promise.reject(error)
          )
        )
      )()
    )();

export const execCommandShell =
  ({ transform = identity, textEnd } = {}) =>
  (command) =>
    pipe(
      () =>
        pipe(
          () => command,
          transform,
          tryCatch(captureCommand, (error) =>
            Promise.reject(error.stderr ?? error.message)
          ),
          get("stdout"),
          tryCatch(JSON.parse, (error, output) => output)
        ),
      execCommand({ textStart: command, textEnd })
    )();

export const createConfig = ({}) =>
  pipe(
    () => `const pkg = require("./package.json");
module.exports = () => ({
  projectName: pkg.name,
});
`
  )();

export { execCommand };
