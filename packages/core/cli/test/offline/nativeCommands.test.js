import assert from "node:assert/strict";
import { it } from "node:test";
import { append, pipe, tap } from "riocuru";
import { runLive, shellRun } from "../../../utils/shellRun.js";
import { execCommandShell } from "../../providers/createProjectCommon.js";
import { runShellCommands } from "../../runShellCommands.js";

const expectResult = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

it("returns stdout synchronously and preserves shell pipelines", function () {
  assert.equal(shellRun("printf abc | tr a-z A-Z"), "ABC");
});

it("preserves command failure details", function () {
  return assert.rejects(shellRun("printf out; printf err >&2; exit 7"), {
    code: 7,
    stdout: "out",
    stderr: "err",
  });
});

it("keeps successful and failed commands in input order", () =>
  pipe(
    ["printf ok", "printf bad >&2; exit 3"],
    runShellCommands({ text: "local commands" }),
    expectResult([{ stdout: "ok" }, { stderr: "bad", error: true }])
  ));

it("parses transformed JSON output", () =>
  pipe(
    "printf",
    execCommandShell({ transform: append(" '{\"ok\":true}'") }),
    expectResult({ ok: true })
  ));

it("preserves plain text output", () =>
  pipe("printf hello", execCommandShell(), expectResult("hello")));

it("runs live commands in the requested directory without changing the parent", function () {
  const cwd = process.cwd();
  return pipe(
    "test -f nativeCommands.test.js",
    runLive(import.meta.dirname),
    tap(() => {
      assert.equal(process.cwd(), cwd);
    })
  );
});

it("rejects failed live commands", function () {
  return assert.rejects(runLive(import.meta.dirname)("exit 9"), /failed \(9\)/);
});
