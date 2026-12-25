import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { assign, objOf, pick, pipe, tap } from "riocuru";
import { envLoader } from "../../EnvLoader.js";

const ENV = `# a comment
GC_TEST_NEW=from-file
GC_TEST_SET=from-file
GC_TEST_EMPTY=from-file
GC_TEST_QUOTED="quoted value"
`;

const PREFIX = path.join(tmpdir(), "env-loader-");

const writeEnv = ({ configDir }) =>
  writeFile(path.join(configDir, "default.env"), ENV);

const removeDirectory = ({ configDir }) => rm(configDir, { recursive: true });

const readVariables = () =>
  pipe(
    process.env,
    pick(["GC_TEST_NEW", "GC_TEST_SET", "GC_TEST_EMPTY", "GC_TEST_QUOTED"])
  );

describe("EnvLoader", () => {
  it("only sets the variables which are not set, even to nothing", (t) =>
    pipe(
      process.env,
      assign({ GC_TEST_SET: () => "from-env", GC_TEST_EMPTY: () => "" }),
      tap((env) => t.mock.property(process, "env", env)),
      () => mkdtemp(PREFIX),
      objOf("configDir"),
      tap(writeEnv),
      tap(envLoader),
      assign({ variables: readVariables }),
      tap(removeDirectory),
      ({ variables }) =>
        assert.deepEqual(variables, {
          GC_TEST_NEW: "from-file",
          GC_TEST_SET: "from-env",
          GC_TEST_EMPTY: "",
          GC_TEST_QUOTED: "quoted value",
        })
    ));
});
