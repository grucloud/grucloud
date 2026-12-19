import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;
import path from "node:path";
import { AzureProvider } from "../AzureProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

describe("AzProvider", async function () {
  let config;
  let provider;

  before(async function () {
    try {
    } catch (error) {
      this.skip();
    }
    provider = AzureProvider({
      name: "azure",
      config: () => ({ location: "uksouth" }),
    });
  });
  after(async () => {});
  it("az info", async function () {
    const programOptions = {
      workingDirectory: path.resolve(
        import.meta.dirname,
        "../../../../examples/multi"
      ),
    };

    const cli = await Cli({
      programOptions,
      createStack: () => ({ provider }),
      config,
    });
    pipe([
      cli.info,
      get("results[0]"),
      (info) => {
        assert(info.subscriptionId);
        assert(info.tenantId);
        assert(info.appId);
      },
    ])();
  });
});
