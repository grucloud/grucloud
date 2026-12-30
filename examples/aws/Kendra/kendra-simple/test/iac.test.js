const { describe, it } = require("node:test");
const pkg = require("../package.json");
const path = require("path");
const { testEnd2End } = require("@grucloud/core/qa");
const { createStack } = require("../iac");
const config = require("../config");

const title = pkg.name;

describe(
  title,
  {
    skip:
      !process.env.AWS_ENDPOINT_URL &&
      "~$1.15/hr (Kendra DEVELOPER_EDITION, $1.125/hr min)",
  },
  async function () {
  it(
    "run",
    {
      timeout: 30 * 60e3,
    },
    async function () {
      await testEnd2End({
        programOptions: { workingDirectory: path.resolve(__dirname, "../") },
        title,
        steps: [{ createStack, configs: [config] }],
      });
    }
  );
});
