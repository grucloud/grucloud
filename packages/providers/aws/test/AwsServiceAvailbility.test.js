import assert from "node:assert";
import { pipe, tap, tryCatch } from "riocuru";

import {
  fetchServiceAvailability,
  saveFile,
} from "../AwsServiceAvailability.js";

describe("AWS Service Availibility", async function () {
  it("ok", async function () {
    await tryCatch(
      pipe(
        fetchServiceAvailability,
        saveFile({ filename: "AwsServicesAvailability.json" })
      ),
      (error) => {
        throw error;
      }
    )();
  });
});
