import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ConfigConfigurationRecorderStatus } from "../ConfigConfigurationRecorderStatus.js";

const { configDefault } = ConfigConfigurationRecorderStatus({});

describe("the status of a configuration recorder", () => {
  it("has the name of its delivery channel", () =>
    assert.deepEqual(
      configDefault({
        properties: { recording: true },
        dependencies: { deliveryChannel: { config: { name: "default" } } },
      }),
      { recording: true, ConfigurationRecorderName: "default" }
    ));
});
