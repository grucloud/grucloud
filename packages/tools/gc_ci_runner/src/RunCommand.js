import assert from "assert";
import { spawn } from "node:child_process";
import Path from "node:path";
import { eq, get, pipe, switchCase, tap } from "riocuru";

const wsSendLogs = ({ ws, data }) =>
  ws.send(JSON.stringify({ command: "logs", data: data.toString() }));

const attachChildHandlers =
  ({ ws, stream, command, resolve, reject }) =>
  (child) => {
    child.stderr.on("data", (x) => {
      console.error(x.toString());
      wsSendLogs({ ws, data: x });
      stream.write(x);
    });
    child.stdout.on("data", (x) => {
      console.log(x.toString());
      wsSendLogs({ ws, data: x });
      stream.write(x);
    });
    child.on("error", (code) => {
      console.error("Error running", command, "code: ", code);
      reject({ code });
    });
    child.on("exit", (code) =>
      pipe({ code }, switchCase(eq(get("code"), 0), resolve, reject))
    );
  };

export const runCommand =
  ({ ws, stream, workingDirectory = "" }) =>
  (command) =>
    new Promise((resolve, reject) =>
      pipe(
        tap(() => {
          assert(command);
          assert(ws);
        }),
        () => Path.resolve(process.cwd(), workingDirectory),
        tap((cwd) => {
          console.log("runCommand", command, "cwd", cwd);
          wsSendLogs({ ws, data: `Working directory: ${workingDirectory}` });
          wsSendLogs({ ws, data: command });
          stream.write(command);
          stream.write("\n");
        }),
        (cwd) =>
          spawn(command, {
            cwd,
            shell: true,
            detached: true,
            env: process.env,
          }),
        tap(attachChildHandlers({ ws, stream, command, resolve, reject }))
      )()
    );
