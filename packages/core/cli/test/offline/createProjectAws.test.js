import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { chmod, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { promisify } from "node:util";
import { get, pipe, tap } from "riocuru";

const MODULE = new URL("../../providers/createProjectAws.js", import.meta.url);

const PREFIX = path.join(tmpdir(), "gc-aws-");

// A directory with an aws command which runs the script
const createAws = (script) =>
  pipe(
    PREFIX,
    mkdtemp,
    tap((dir) => writeFile(path.join(dir, "aws"), `#!/bin/sh\n${script}\n`)),
    tap((dir) => chmod(path.join(dir, "aws"), 0o755))
  );

// Runs the code in another process, with only this aws command
const runWith = ({ script, code }) =>
  pipe(
    script,
    createAws,
    (dir) => ({ CI: "true", PATH: `${dir}:/usr/bin:/bin` }),
    (env) =>
      promisify(execFile)(
        process.execPath,
        [
          "--input-type=module",
          "--eval",
          `import { isAwsPresent, isAuthenticated } from "${MODULE}"; ${code}`,
        ],
        { env }
      )
  );

const isPresent = "await isAwsPresent({});";

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

describe("createProjectAws", () => {
  it("shows the version of the aws CLI", () =>
    pipe(
      { script: "echo aws-cli/2.0", code: isPresent },
      runWith,
      get("stderr"),
      assertMatch(/aws --version\naws-cli\/2.0/)
    ));

  it("the aws CLI is not installed", () =>
    assert.rejects(
      runWith({
        script: 'echo "sh: aws: command not found" >&2; exit 127',
        code: isPresent,
      }),
      { code: 255, stderr: /The aws CLI is not installed/ }
    ));

  it("the aws CLI fails for another reason", () =>
    assert.rejects(
      runWith({ script: "echo broken >&2; exit 1", code: isPresent }),
      { code: 255, stderr: /error: broken\n+broken\n+$/ }
    ));

  it("the account of the profile", () =>
    pipe(
      {
        script: `echo '{"Account":"123456789012"}'`,
        code: "await isAuthenticated({});",
      },
      runWith,
      get("stderr"),
      assertMatch(/AWS Account is 123456789012/)
    ));

  it("a profile which does not exist is an error", () =>
    pipe(
      {
        script: 'echo "The profile (x) could not be found" >&2; exit 255',
        code: 'console.log(await isAuthenticated({ profile: "x" }).then(({ error }) => error));',
      },
      runWith,
      get("stdout"),
      assertMatch(/^The profile \(x\) could not be found/)
    ));
});
