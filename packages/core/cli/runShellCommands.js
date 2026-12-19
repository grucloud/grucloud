import assert from "assert";
import shell from "shelljs";
import { eq, map, pipe, switchCase, tap } from "riocuru";
import createLogger from "../logger.js";
import { runAsyncCommand } from "./cliUtils.js";
const logger = createLogger({ prefix: "ShellCommands" });

const buildContext = ({ command, index }) => ({
  uri: `${command}${index}`,
  displayText: () => command,
});

export const runShellCommands =
  ({ text, ignoreError = () => false }) =>
  (commands) =>
    pipe(
      tap((params) => {
        assert(Array.isArray(commands));
      }),
      () => ({
        text,
        command: ({ onStateChange }) =>
          pipe(
            tap(() => {
              assert(onStateChange);
            }),
            () => commands,
            map((command, index) =>
              pipe(
                tap(() =>
                  onStateChange({
                    context: buildContext({ command, index }),
                    nextState: "WAITING",
                  })
                ),
                tap(() =>
                  onStateChange({
                    context: buildContext({ command, index }),
                    nextState: "RUNNING",
                  })
                ),
                () =>
                  new Promise((resolve, reject) =>
                    shell.exec(
                      command,
                      {
                        silent: true,
                        async: true,
                      },
                      (code, stdout, stderr) =>
                        pipe(
                          switchCase(
                            eq(() => code, 0),
                            pipe(
                              tap(() =>
                                onStateChange({
                                  context: buildContext({ command, index }),
                                  nextState: "DONE",
                                })
                              ),
                              () => ({ stdout }),
                              resolve
                            ),
                            pipe(
                              tap((params) => {
                                logger.error(stderr);
                              }),
                              switchCase(ignoreError(stderr), "DONE", "ERROR"),
                              tap((nextState) =>
                                onStateChange({
                                  context: buildContext({ command, index }),
                                  nextState,
                                })
                              ),
                              () => ({ stderr, error: true }),
                              resolve
                            )
                          )
                        )()
                    )
                  )
              )()
            )
          )(),
      }),
      runAsyncCommand
    )();
