import assert from "node:assert/strict";
import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { it } from "node:test";
import { all, pipe, tap } from "riocuru";
import { md5FileBase64, md5FileHex } from "../md5.js";
import { outputFile } from "../outputFile.js";

it("writes nested files and hashes their contents in both encodings", (t) =>
  pipe(
    join(tmpdir(), "grucloud-"),
    mkdtempDisposable,
    tap((directory) => t.after(() => directory.remove())),
    ({ path }) => join(path, "nested", "file"),
    tap((file) => assert.rejects(md5FileHex(file), { code: "ENOENT" })),
    tap((file) => pipe("abc", outputFile(file))),
    all([md5FileHex, md5FileBase64]),
    (hashes) =>
      assert.deepEqual(hashes, [
        "900150983cd24fb0d6963f7d28e17f72",
        "kAFQmDzST7DWlj99KOF/cg==",
      ])
  ));
