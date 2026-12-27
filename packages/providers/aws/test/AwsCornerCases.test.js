import assert from "node:assert";
import { describe, it } from "node:test";
import { AwsProvider } from "../AwsProvider.js";
import { get, pipe, tap, tryCatch } from "riocuru";
import { loadConfig } from "@grucloud/node-config-provider";

describe("AwsProvider Corner case", function () {
  //TODO
  // it.skip("invalid zone", async function () {
  //   try {
  //     const config = () => ({
  //       region: "eu-west-2",
  //       zone: "us-central1-a",
  //       projectName: "test",
  //     });
  //     const provider = await AwsProvider({
  //       config,
  //     });
  //     await provider.start();
  //     assert("should not be here");
  //   } catch (error) {
  //     assert.equal(error.code, 400);
  //   }
  // });
  it("loadConfig", () =>
    tryCatch(
      pipe(
        () =>
          loadConfig(
            {
              configFileSelector: get("region"),
            },
            { profile: "default" }
          ),
        tap((awsConfig) => {
          assert(awsConfig);
        }),
        (awsConfig) => awsConfig({})
      ),
      () => {
        assert(false);
      }
    )());
});
