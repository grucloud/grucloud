import assert from "node:assert";
import { GoogleProvider } from "../GoogleProvider.js";
import { createProviderMaker } from "@grucloud/core/cli/infra.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import rubico from "rubico";
const { pipe, tap } = rubico;

const promptsInject = ["grucloud-test", "us-central1", "us-central1-a"];

describe("GoogleProviderInit", async function () {
  let provider;
  before(async function () {
    provider = createProviderMaker({})(GoogleProvider, {
      config: () => ({ projectId: "grucloud-test" }),
      createResources: () => {},
    });

    await provider.start();
  });
  after(async () => {});

  it("init and unit", async function () {
    return pipe([
      () =>
        Cli({
          createStack: () => ({ provider }),
          promptsInject: [...promptsInject, ...promptsInject, ...promptsInject],
        }),
      (cli) =>
        pipe([
          () => cli.init(),
          () => cli.unInit({}),
          () => cli.unInit({}),
          () => cli.init(),
          () => cli.init(),
        ])(),
    ])();
  }).timeout(1000e3);
});
