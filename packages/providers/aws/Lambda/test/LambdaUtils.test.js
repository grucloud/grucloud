import assert from "node:assert";
import AdmZip from "adm-zip";
import rubico from "rubico";
const { pipe, tap, eq, get, tryCatch, not } = rubico;
import path from "node:path";

import { createZipBuffer, computeHash256 } from "../LambdaCommon.js";
describe("Lambda utils", async function () {
  before(async function () {});
  after(async () => {});
  it("zip", async function () {
    const zip = new AdmZip();
    zip.addLocalFolder(path.resolve(import.meta.dirname, "zipfolder"));
    const buffer = zip.toBuffer();
    const hash = computeHash256(buffer);
    //assert.equal(hash, "LvqSvA1Te7Mz/Y79IdvnX1HXPXRTLREdfXRlHThYVro=");
  });
  it("createZipBuffer", () =>
    pipe([
      () => ({
        localPath: path.resolve(import.meta.dirname, "zipfolder"),
      }),
      createZipBuffer,
      computeHash256,
      tap((hash) => {
        //assert.equal(hash, "LvqSvA1Te7Mz/Y79IdvnX1HXPXRTLREdfXRlHThYVro=");
      }),
    ])());
  it("computeHash256", () =>
    pipe([
      tap((params) => {
        assert(true);
      }),
      () => Buffer.from("test"),
      computeHash256,
      tap((result) => {
        assert.equal(result, "n4bQgYhMfWWaL+qgxVrQFaO/TxsrC4Is0V1sFbDwCgg=");
      }),
    ])());
});
