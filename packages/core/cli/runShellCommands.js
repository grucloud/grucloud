import assert from "assert";
import { captureCommand } from "../utils/shellRun.js";
import { get, map, pipe, pick, switchCase, tap, tryCatch } from "riocuru";
import createLogger from "../logger.js";
import { runAsyncCommand } from "./cliUtils.js";
const logger = createLogger({ prefix: "ShellCommands" });

const buildContext = ({ command, index }) => ({
  uri: `${command}${index}`,
  displayText: () => command,
});

const runOne =
  ({ onStateChange, ignoreError }) =>
  (entry) =>
    pipe(
      entry,
      buildContext,
      (context) => (nextState) => onStateChange({ context, nextState }),
      (notify) =>
        pipe(
          entry,
          get("command"),
          tap(pipe(() => "WAITING", notify)),
          tap(pipe(() => "RUNNING", notify)),
          tryCatch(
            pipe(
              captureCommand,
              pick(["stdout"]),
              tap(pipe(() => "DONE", notify))
            ),
            pipe(
              (error) => error.stderr ?? error.message,
              tap((stderr) => {
                logger.error(stderr);
              }),
              tap(pipe(switchCase(ignoreError, "DONE", "ERROR"), notify)),
              (stderr) => ({ stderr, error: true })
            )
          )
        )
    );

export const runShellCommands =
  ({ text, ignoreError = () => false }) =>
  (commands) =>
    pipe(
      commands,
      tap(pipe(Array.isArray, assert)),
      () => ({
        text,
        command: ({ onStateChange }) =>
          pipe(
            commands,
            map((command, index) =>
              pipe({ command, index }, runOne({ onStateChange, ignoreError }))
            )
          ),
      }),
      runAsyncCommand
    );
