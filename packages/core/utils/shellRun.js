import { exec, execFile, spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";
import { eq, first, get, pipe, switchCase, tap, tryCatch } from "riocuru";
import createLogger from "../logger.js";

const logger = createLogger({ prefix: "Common" });
const maxBuffer = 20 * 1024 * 1024;
const execute = promisify(exec);

export const captureCommand = (command) => execute(command, { maxBuffer });

const launch = promisify(execFile);
export const openTarget = tryCatch(
  (target) => launch("open", [target]),
  (error) => {
    logger.debug(error.message);
  }
);

export const runCommandSync = (command) =>
  pipe(
    // GoogleProvider reads gcloud configuration during synchronous construction.
    // eslint-disable-next-line riocuru/no-sync
    () => spawnSync(command, { shell: true, encoding: "utf8", maxBuffer }),
    ({ status, stdout, stderr, error, signal }) => ({
      code: status ?? error?.code ?? signal,
      stdout: stdout ?? "",
      stderr: error?.message ?? stderr ?? signal,
    })
  )();

export const shellRun = (command) =>
  pipe(
    command,
    tap(() => {
      logger.debug(`shellRun: ${command}`);
    }),
    runCommandSync,
    switchCase(
      eq(get("code"), 0),
      get("stdout"),
      pipe(
        (result) =>
          Object.assign(new Error(`command '${command}' failed`), result),
        (error) => Promise.reject(error)
      )
    )
  );

const waitForClose = (child) => once(child, "close");

export const runLive = (cwd) => (command) =>
  pipe(
    () => spawn(command, { cwd, shell: true, stdio: "inherit" }),
    waitForClose,
    switchCase(
      eq(first, 0),
      undefined,
      pipe(
        ([code, signal]) => new Error(`${command} failed (${code ?? signal})`),
        (error) => Promise.reject(error)
      )
    )
  )();
