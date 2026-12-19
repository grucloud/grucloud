import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CloudTrail", async function () {
  it("Channel", () =>
    pipe([
      () => ({
        groupType: "CloudTrail::Channel",
        livesNotFound: ({ config }) => [
          {
            ChannelArn: "6593e837-c99d-4b4e-a743-68f45fa54e9f",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Trail", () =>
    pipe([
      () => ({
        groupType: "CloudTrail::Trail",
        livesNotFound: ({ config }) => [
          {
            Name: "a123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("EventDataStore", () =>
    pipe([
      () => ({
        groupType: "CloudTrail::EventDataStore",
        livesNotFound: ({ config }) => [
          {
            EventDataStoreArn: `arn:${config.partition}:cloudtrail:${
              config.region
            }:${config.accountId()}:eventdatastore/ee54-4813-92d5-999ae`,
            nameNotFound: `arn:${config.partition}:cloudtrail:${
              config.region
            }:${config.accountId()}:eventdatastore/ee54-4813-92d5-999ae`,
          },
        ],
      }),
      awsResourceTest,
    ])());
});
