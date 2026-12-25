import assert from "node:assert";
import { callProp, get, pipe, tap } from "riocuru";
import path from "node:path";
import { before, describe, it } from "node:test";
import { AzureProvider } from "../AzureProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

describe("AzProvider", function () {
  const state = {};

  before(function () {
    state.provider = AzureProvider({
      name: "azure",
      config: () => ({ location: "uksouth" }),
    });
  });
  it("az info", function () {
    const programOptions = {
      workingDirectory: path.resolve(
        import.meta.dirname,
        "../../../../examples/multi"
      ),
    };

    return pipe(
      () => ({
        programOptions,
        createStack: () => ({ provider: state.provider }),
        config: state.config,
      }),
      Cli,
      callProp("info"),
      get("results[0]"),
      tap((info) => {
        assert(info.subscriptionId);
        assert(info.tenantId);
        assert(info.appId);
      })
    )();
  });
});
