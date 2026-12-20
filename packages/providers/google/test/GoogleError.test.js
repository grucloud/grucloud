import assert from "node:assert";
import { GoogleProvider } from "../GoogleProvider.js";

describe("GoogleError", function () {
  let config;
  before(async function () {});

  it("application credentials not found", async function () {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = "/i/do/not/exist";
    try {
      GoogleProvider({
        name: "google",
        config: () => ({
          projectId: "grucloud-test",
        }),
      });
    } catch (error) {
      assert.equal(error.code, 422);
    }
  });
});
