import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { pipe, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { SSMServiceSetting } from "../SSMServiceSetting.js";
import { createCost } from "../../AwsCost.js";

const SettingId = "/ssm/automation/customer-script-log-destination";

const spec = SSMServiceSetting({ cost: createCost() });

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

const createClient = ({ getServiceSetting, resetServiceSetting }) =>
  AwsClient({ spec, config: { region: "us-east-1" } })(() => ({
    getServiceSetting,
    resetServiceSetting,
  }));

const destroy = (client) =>
  client.destroy({
    ...spec.destroy,
    getById: client.getById(spec.getById),
    ignoreErrorCodes: spec.ignoreErrorCodes,
    configIsDown: { retryCount: 3, retryDelay: 1 },
  })({
    name: SettingId,
    live: { SettingId, SettingValue: "CloudWatch", Status: "Customized" },
    lives: {},
  });

// The response of getServiceSetting once the setting is reset
const createEndpoint = (ServiceSetting) => ({
  getServiceSetting: mock.fn(() => Promise.resolve({ ServiceSetting })),
  resetServiceSetting: mock.fn(() => Promise.resolve({})),
});

describe("SSM ServiceSetting", () => {
  it("a setting with the status Default is not deleted", () =>
    pipe(
      // The default value of the AWS Emulator is not the one of AWS
      { SettingId, SettingValue: "$None", Status: "Default" },
      spec.cannotBeDeleted({}),
      assertEqual(true)
    ));

  it("a setting with the default value is not deleted", () =>
    pipe(
      { SettingId, SettingValue: "None", Status: "Customized" },
      spec.cannotBeDeleted({}),
      assertEqual(true)
    ));

  it("a customized setting is deleted", () =>
    pipe(
      { SettingId, SettingValue: "CloudWatch", Status: "Customized" },
      spec.cannotBeDeleted({}),
      assertEqual(false)
    ));

  // AWS keeps the setting, with its default value
  it("a setting is destroyed once it is reset", () =>
    pipe(
      { SettingId, SettingValue: "$None", Status: "Default" },
      createEndpoint,
      tap(pipe(createClient, destroy)),
      ({ resetServiceSetting }) => {
        assert.equal(resetServiceSetting.mock.callCount(), 1);
      }
    ));

  it("waits for a setting which is not reset yet", () =>
    pipe(
      { SettingId, SettingValue: "CloudWatch", Status: "PendingUpdate" },
      createEndpoint,
      createClient,
      (client) => assert.rejects(() => destroy(client), { code: 503 })
    ));
});
