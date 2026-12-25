import { before, describe, it } from "node:test";
import { GoogleProvider } from "../GoogleProvider.js";
import { createProviderMaker } from "@grucloud/core/cli/infra.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { pipe } from "riocuru";

const promptsInject = ["grucloud-test", "us-central1", "us-central1-a"];

describe("GoogleProviderInit", function () {
  const state = {};
  before(function () {
    state.provider = createProviderMaker({})(GoogleProvider, {
      config: () => ({ projectId: "grucloud-test" }),
      createResources: () => undefined,
    });

    return state.provider.start();
  });

  it("init and unit", { timeout: 1000e3 }, function () {
    return pipe(
      () => ({
        createStack: () => ({ provider: state.provider }),
        promptsInject: [...promptsInject, ...promptsInject, ...promptsInject],
      }),
      Cli,
      (cli) =>
        pipe(
          () => cli.init(),
          () => ({}),
          cli.unInit,
          () => ({}),
          cli.unInit,
          () => cli.init(),
          () => cli.init()
        )()
    )();
  });
});
