import { eq, get, pipe, switchCase, tap } from "riocuru";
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
    switchCase(eq(get("code"), 0), get("stdout"), (result) => {
      throw {
        message: `command '${fullCommand}' failed`,
        ...result,
      };
    })
  )();
