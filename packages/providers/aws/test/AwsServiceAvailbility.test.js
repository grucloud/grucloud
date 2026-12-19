import assert from "node:assert";
import rubico from "rubico";
const { tryCatch, pipe, tap } = rubico;

import {
  fetchServiceAvailability,
  saveFile,
} from "../AwsServiceAvailability.js";

describe("AWS Service Availibility", async function () {
  it("ok", async function () {
    await tryCatch(
      pipe([
        fetchServiceAvailability,
        saveFile({ filename: "AwsServicesAvailability.json" }),
      ]),
      (error) => {
        throw error;
      }
    )();
  });
});
