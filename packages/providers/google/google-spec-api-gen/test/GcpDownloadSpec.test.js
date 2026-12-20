import { pipe, tryCatch } from "riocuru";

import { downloadDiscovery } from "../GcpDownloadSpec.js";

describe("GcpDownloadSpec", function () {
  it.only("download", pipe(downloadDiscovery));
});
