import assert from "node:assert";
import { GoogleProvider } from "../GoogleProvider.js";
import { createProviderMaker } from "@grucloud/core/cli/infra.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { pipe, tap } from "riocuru";

const promptsInject = ["grucloud-test", "us-central1", "us-central1-a"];

describe("GoogleProviderInit", function () {
  let provider;
  before(function () {
    provider = createProviderMaker({})(GoogleProvider, {
      config: () => ({ projectId: "grucloud-test" }),
      createResources: () => {},
    });

    return provider.start();
  });

  it("init and unit", function () {
    return pipe(
      () =>
        Cli({
          createStack: () => ({ provider }),
          promptsInject: [...promptsInject, ...promptsInject, ...promptsInject],
        }),
      (cli) =>
        pipe(
          () => cli.init(),
          () => cli.unInit({}),
          () => cli.unInit({}),
          () => cli.init(),
          () => cli.init()
        )()
    )();
  }).timeout(1000e3);
});
