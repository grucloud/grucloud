import assert from "assert";
import {
  eq,
  identity,
  isFunction,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import shell from "shelljs";
import prompts from "prompts";
import Spinnies from "spinnies";
const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const spinner = { interval: 300, frames };

const promptOnCancel = (prompt) => {
  console.log("Canceled, quit now");
  process.exit(-2);
};

export const myPrompts = (question) =>
  prompts(question, { onCancel: promptOnCancel });

const execCommand =
  ({ textStart, textEnd, textError }) =>
  (asyncCommand) =>
    pipe(
      () => new Spinnies({ spinner }),
      (spinnies) =>
        pipe(
          tap((params) => {
            assert(isFunction(asyncCommand));
          }),
          tap(() => {
            spinnies.add(textStart, {
              text: textStart,
              color: "green",
              status: "spinning",
            });
          }),
          tryCatch(
            pipe(
              asyncCommand,
              tap((result) => {
                spinnies.succeed(textStart, {
                  text: pipe(
                    textEnd,
                    switchCase(
                      identity,
                      () => textEnd({ textStart, result }),
                      () => textStart
                    )
                  ),
                });
              })
            ),
            pipe(
              tap((error) => {
                spinnies.fail(textStart, {
                  text: `${textError ?? textStart}, error: ${error}`,
                });
              }),
              (error) => {
                throw error;
              }
            )
          )
        )()
    )();

export const execCommandShell =
  ({ transform = identity, textEnd } = {}) =>
  (command) =>
    pipe(
      () => () =>
        new Promise((resolve, reject) => {
          shell.exec(
            transform(command),
            {
              silent: true,
              async: true,
            },
            (code, stdout, stderr) =>
              pipe(
                switchCase(
                  eq(() => code, 0),
                  pipe(
                    () => stdout,
                    pipe(
                      tryCatch(JSON.parse, (error, output) => output),
                      resolve
                    )
                  ),
                  pipe(() => stderr, reject)
                )
              )()
          );
        }),
      execCommand({ textStart: command, textEnd })
    )();

export const createConfig = ({}) =>
  pipe(
    () => `const pkg = require("./package.json");
module.exports = () => ({
  projectName: pkg.name,
});
`,
    tap((params) => {
      assert(true);
    })
  )();

export { execCommand };
