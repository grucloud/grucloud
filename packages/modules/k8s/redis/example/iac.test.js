const { describe, it } = require("node:test");
const assert = require("assert");
const { Cli } = require("@grucloud/core/cli/cliCommands");
const { createStack } = require("./iac");

describe.skip("K8S Redis Module", async function () {
  it("run", { timeout: 35 * 60e3 }, async function () {
    const cli = await Cli({
      createStack,
    });
    await cli.planDestroy({
      commandOptions: { force: true },
    });
    await cli.planQuery({});
    await cli.planApply({
      commandOptions: { force: true },
    });
    await cli.planApply({
      commandOptions: {},
    });
    await cli.planQuery({});
    await cli.planRunScript({
      commandOptions: { onDeployed: true },
    });
    await cli.planDestroy({
      commandOptions: { force: true },
    });
    await cli.planRunScript({
      commandOptions: { onDestroyed: true },
    });
    await cli.planDestroy({
      commandOptions: {},
    });
    // TODO list should be empty
    const result = await cli.list({
      commandOptions: { our: true },
    });
    assert(result);
  });
});
