import assert from "node:assert";

import { pipe, tap, tryCatch } from "riocuru";

import { downloadDiscovery } from "../GcpDownloadSpec.js";

describe("GcpDownloadSpec", function () {
  before(async function () {});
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
