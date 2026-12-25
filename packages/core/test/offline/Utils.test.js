import { describe, it } from "node:test";
import assert from "assert";
import { checkConfig, checkEnv } from "../../Utils.js";
describe("checkConfig", function () {
  it("checkConfig empty", function () {
    checkConfig({ config: {}, mandatoryConfigKeys: [] });
  });
  it("checkConfig ok", function () {
    checkConfig({ config: { mykey: "aa" }, mandatoryConfigKeys: ["mykey"] });
  });
  it("checkConfig throw", function () {
    assert.throws(
      () => checkConfig({ config: {}, mandatoryConfigKeys: ["iDoNotExist"] }),
      Error
    );
  });
});
describe("checkEnv", function () {
  it("checkEnv empty", function () {
    assert.throws(
      () => checkEnv(["IDONOTEXIST"]),
      'IDONOTEXIST is missing from the environment files "config/default.env" or "config/dev.env"'
    );
  });
});
const target = {
  name: "web-server",
  organization: "7734a2c2-df95-409c-bfa0-c094bd12f4ba",
  tags: ["web-server-gru"],
  volumes: {
    0: {
      size: 20000000000,
    },
  },
};
const live = {
  id: "3c54230e-e944-4599-896b-2a5fc1136c17",
  name: "web-server",
  arch: "x86_64",
  volumes: {
    0: {
      id: "9b0d0b50-0325-4b12-a26a-ea9ebaa60fad",
      size: 10000000000,
    },
  },
  tags: ["web-server-gru"],
};
