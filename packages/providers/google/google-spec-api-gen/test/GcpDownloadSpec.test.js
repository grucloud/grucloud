import assert from "node:assert";

import { pipe, tap, tryCatch } from "riocuru";

import { downloadDiscovery } from "../GcpDownloadSpec.js";

describe("GcpDownloadSpec", async function () {
  before(async function () {});
  after(async () => {});
  it.only(
    "download",
    tryCatch(
      pipe(
        tap((params) => {
          assert(true);
        }),
        downloadDiscovery,
        tap((params) => {
          assert(true);
        })
      ),
      (error) => {
        throw error;
      }
    )
  );
});
