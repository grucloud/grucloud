import assert from "assert";
import { spawn } from "node:child_process";
import Path from "node:path";
import { eq, get, pipe, switchCase } from "riocuru";

const wsSendLogs = (ws, data) =>
  ws.send(JSON.stringify({ command: "logs", data: data.toString() }));

export const runCommand =
  ({ ws, stream, workingDirectory = "" }) =>
  (command) =>
    new Promise((resolve, reject) => {
      assert(command);
      assert(ws);
      const cwd = Path.resolve(process.cwd(), workingDirectory);
      console.log("runCommand", command, "cwd", cwd);
      wsSendLogs(ws, `Working directory: ${workingDirectory}`);
      wsSendLogs(ws, command);
      stream.write(command);
      stream.write("\n");

      const child = spawn(command, {
        cwd,
        shell: true,
        detached: true,
        env: process.env,
      });
      child.stderr.on("data", (x) => {
        console.error(x.toString());
        wsSendLogs(ws, x);
        stream.write(x);
      });
      child.stdout.on("data", (x) => {
        console.log(x.toString());
        wsSendLogs(ws, x);
        stream.write(x);
      });
      child.on("error", (code) => {
        console.error("Error running", command, "code: ", code);
        reject({ code });
      });
      child.on("exit", (code) =>
        pipe({ code }, switchCase(eq(get("code"), 0), resolve, reject))
      );
    });
