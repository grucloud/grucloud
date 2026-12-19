import assert from "node:assert";

import rubico from "rubico";
const { pipe, tryCatch, tap } = rubico;

import { downloadDiscovery } from "../GcpDownloadSpec.js";

describe("GcpDownloadSpec", async function () {
  before(async function () {});
  after(async () => {});
  it.only(
    "download",
    tryCatch(
      pipe([
        tap((params) => {
          assert(true);
        }),
        downloadDiscovery,
        tap((params) => {
          assert(true);
        }),
      ]),
      (error) => {
        throw error;
      }
    )
  );
});
