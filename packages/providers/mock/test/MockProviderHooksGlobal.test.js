import assert from "node:assert";
import sinon from "sinon";

import { createResources } from "./MockStack.js";
import config404 from "./config/config.404.js";
import { MockProvider } from "../MockProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

import { tos } from "@grucloud/core/tos.js";

const makehookGlobal =
  ({ onDeployed, onDestroyed }) =>
  () => ({
    name: "mock",
    onDeployed: {
      init: onDeployed.init,
    },
    onDestroyed: {
      init: onDestroyed.init,
    },
  });

const makeHookGlobalThrowInit = () => () => ({
  name: "mock-run-ondeployed-init-throw",
  onDeployed: {
    init: () => {
      throw "i throw in onDeployed init";
    },
  },
  onDestroyed: {
    init: () => {
      throw "i throw in onDestroyed init";
    },
  },
});

describe("MockProviderHooksGlobal", async function () {
  it("onDeployed", async function () {
    const onDeployed = { init: sinon.spy() };
    const onDestroyed = { init: sinon.spy() };

    const provider = MockProvider({ config: () => ({}), createResources });

    const hookGlobal = makehookGlobal({ onDeployed, onDestroyed });

    const cli = await Cli({
      createStack: () => ({ stacks: [{ provider }], hookGlobal }),
    });

    await cli.planApply({
      commandOptions: { force: true },
    });

    assert(onDeployed.init.called);

    await cli.planDestroy({
      commandOptions: { force: true },
    });
    assert(onDestroyed.init.called);
  });
  it("global onDeployed and onDestroyed not called when apply fails", async function () {
    const onDeployed = { init: sinon.spy() };
    const onDestroyed = { init: sinon.spy() };
    const hookGlobal = makehookGlobal({ onDeployed, onDestroyed });

    const cli = await Cli({
      createStack: ({ createProvider }) => ({
        hookGlobal,
        provider: createProvider(MockProvider, {
          name: "mock1",
          createResources,
          config: config404,
        }),
      }),
    });

    try {
      const resultApply = await cli.planApply({
        commandOptions: { force: true },
      });
      assert(false, "should not be here");
    } catch (error) {
      assert(error.error, tos(error));
    }

    assert(!onDeployed.init.called);

    try {
      await cli.planDestroy({
        commandOptions: { force: true, all: true },
      });
      assert(false, "should not be here");
    } catch (error) {
      const lives = error.error.lives.results;
      assert.equal(lives[0].results[0].error.response.status, 404);
    }
    assert(onDestroyed.init.called);
  });
  it("planApply init throw ", async function () {
    const hookGlobal = makeHookGlobalThrowInit();

    const cli = await Cli({
      createStack: ({ createProvider }) => ({
        hookGlobal,
        provider: createProvider(MockProvider, {
          name: "mock1",
          createResources,
          config: () => ({}),
        }),
      }),
    });

    try {
      const result = await cli.planApply({
        commandOptions: { force: true },
      });
      assert(false, "should not be here", result);
    } catch (exception) {
      const { error } = exception;
      assert(error.error);
      const { resultHook } = error;
      assert(resultHook.error);
    }
    try {
      await cli.planDestroy({
        commandOptions: { force: true },
      });
      assert(false, "should not be here");
    } catch (ex) {
      const { error } = ex;
      const { resultHook } = error;
      assert(resultHook.error);
    }
  });
  it("run --onDeployed init throw ", async function () {
    const hookGlobal = makeHookGlobalThrowInit();

    const cli = await Cli({
      createStack: ({ createProvider }) => ({
        hookGlobal,
        provider: createProvider(MockProvider, {
          name: "mock1",
          createResources,
          config: () => ({}),
        }),
      }),
    });

    try {
      await cli.planRunScript({
        commandOptions: { onDeployedGlobal: true },
      });
      assert(false, "should not be here");
    } catch ({ error }) {
      assert(error.error);
    }
  });

  it("action throw ", async function () {
    const message = "i throw in a command";

    const hookGlobal = () => ({
      name: "mock-run-ondeployed-init-throw",
      onDeployed: {
        init: () => {},
        actions: [
          {
            name: "Ping",
            command: async () => {},
          },
          {
            name: "SSH",
            command: async () => {
              throw Error(message);
            },
          },
        ],
      },
      onDestroyed: {
        init: () => {},
        actions: [
          {
            name: "Ping",
            command: async () => {},
          },
          {
            name: "SSH",
            command: async () => {
              throw Error(message);
            },
          },
        ],
      },
    });
    const cli = await Cli({
      createStack: ({ createProvider }) => ({
        hookGlobal,
        provider: createProvider(MockProvider, {
          name: "mock1",
          createResources,
          config: () => ({}),
        }),
      }),
    });

    try {
      await cli.planApply({
        commandOptions: { force: true },
      });
      assert(false, "should not be here");
    } catch (ex) {
      const { error } = ex;
      const { resultHook } = error;
      assert(resultHook.error);
    }
    try {
      await cli.planDestroy({
        commandOptions: { force: true },
      });
      assert(false, "should not be here");
    } catch ({ error }) {
      assert(error.error);
      const { resultHook } = error;
      assert(resultHook.error);
    }
  });
});
