import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe } from "riocuru";

import {
  fetchServiceAvailability,
  saveFile,
} from "../AwsServiceAvailability.js";

describe("AWS Service Availibility", function () {
  it("ok", () =>
    pipe(
      fetchServiceAvailability,
      saveFile({ filename: "AwsServicesAvailability.json" })
    )());
});
