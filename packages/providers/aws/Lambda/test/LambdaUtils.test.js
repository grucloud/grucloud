import assert from "node:assert";
import AdmZip from "adm-zip";
import { all, callProp, pipe, prepend, tap } from "riocuru";
import path from "node:path";

import { createZipBuffer, computeHash256, fetchZip } from "../LambdaCommon.js";
describe("Lambda utils", function () {
  before(function () {});
  it("zip", function () {
    const zip = new AdmZip();
    zip.addLocalFolder(path.resolve(import.meta.dirname, "zipfolder"));
    const buffer = zip.toBuffer();
    const hash = computeHash256(buffer);
    //assert.equal(hash, "LvqSvA1Te7Mz/Y79IdvnX1HXPXRTLREdfXRlHThYVro=");
  });
  it("createZipBuffer", () =>
    pipe(
      all({ localPath: () => path.resolve(import.meta.dirname, "zipfolder") }),
      createZipBuffer,
      computeHash256
    )());
  it(
    "preserves the ZIP when downloading Lambda code for generation",
    pipe(
      all({ localPath: () => path.resolve(import.meta.dirname, "zipfolder") }),
      createZipBuffer,
      (archive) =>
        pipe(
          archive,
          callProp("toString", "base64"),
          prepend("data:application/zip;base64,"),
          fetchZip(),
          (data) => Buffer.from(data, "base64"),
          tap((decoded) => {
            assert.deepStrictEqual(decoded, archive);
            assert(new AdmZip(decoded).getEntry("index.js"));
          })
        )
    )
  );

  it(
    "computeHash256",
    pipe(
      () => "test",
      Buffer.from,
      computeHash256,
      tap((result) => {
        assert.equal(result, "n4bQgYhMfWWaL+qgxVrQFaO/TxsrC4Is0V1sFbDwCgg=");
      })
    )
  );
});
