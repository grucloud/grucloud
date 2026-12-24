import { describe, it } from "node:test";
import { pipe, tryCatch } from "riocuru";

import { downloadDiscovery } from "../GcpDownloadSpec.js";

describe("GcpDownloadSpec", function () {
  it("download", pipe(downloadDiscovery));
});
