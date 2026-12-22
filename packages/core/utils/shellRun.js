import { eq, get, pipe, set, switchCase, tap } from "riocuru";
import shell from "shelljs";
import createLogger from "../logger.js";
const logger = createLogger({ prefix: "Common" });

export const shellRun = (fullCommand) =>
  pipe(
    tap(() => {
      logger.debug(`shellRun: ${fullCommand}`);
    }),
    () =>
      shell.exec(fullCommand, {
        silent: true,
      }),
    switchCase(
      eq(get("code"), 0),
      get("stdout"),
      pipe(
        set("message", `command '${fullCommand}' failed`),
        (error) => Promise.reject(error)
      )
    )
  )();
