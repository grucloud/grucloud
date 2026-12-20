import assert from "node:assert";

import { pipe, tap, tryCatch } from "riocuru";

import { downloadDiscovery } from "../GcpDownloadSpec.js";

describe("GcpDownloadSpec", function () {
  it.only(
    "download",
    pipe(
      tap((params) => {
        assert(true);
      }),
      downloadDiscovery,
      tap((params) => {
        assert(true);
      })
    )
  );
});
