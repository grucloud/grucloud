import assert from "assert";
import { get, pipe, tap } from "riocuru";

import { runCommand } from "./RunCommand.js";

const RunStep =
  ({ ws, stream }) =>
  (step) =>
    pipe(
      tap(() => {
        assert(step);
        assert(stream);
      }),
      () => step,
      get("run"),
      runCommand({
        ws,
        workingDirectory: step.workingDirectory,
        stream,
      }),
      tap((result) => {
        assert(true);
      })
    )();

export default RunStep;
