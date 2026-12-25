import assert from "node:assert";
import { describe, it } from "node:test";
import { tryCatch } from "riocuru";
import { GoogleProvider } from "../GoogleProvider.js";

describe("GoogleError", function () {
  it("application credentials not found", function () {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = "/i/do/not/exist";
    tryCatch(
      () =>
        GoogleProvider({
          name: "google",
          config: () => ({
            projectId: "grucloud-test",
          }),
        }),
      (error) => {
        assert.equal(error.code, 422);
      }
    )();
  });
});
