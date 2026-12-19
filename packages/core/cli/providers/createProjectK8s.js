import assert from "assert";
import { assign, pipe, tap, tryCatch } from "riocuru";
import { execCommandShell, createConfig } from "./createProjectCommon.js";

const k8sExecCommand =
  ({ displayText } = {}) =>
  (command) =>
    pipe(
      () => `kubectl ${command}`,
      execCommandShell({
        /*transform: append(" --output json"),*/ displayText,
      })
    )();

const isKubectlPresent = pipe(
  () => "help",
  tryCatch(
    pipe(
      k8sExecCommand(),
      tap((params) => {
        assert(true);
      })
    ),
    (error) => {
      console.error(
        "The kubectl CLI is not installed.\nVisit https://kubernetes.io/docs/tasks/tools/ to install kubectl\n"
      );
      process.exit(-1);
    }
  )
);

export const createProjectK8s = ({}) =>
  pipe(
    tap(isKubectlPresent),
    assign({ config: createConfig })
    //TODO
  );
