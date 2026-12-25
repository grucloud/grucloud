import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Connect", function () {
  it.skip(
    "BotAssociation",
    pipe(
      () => ({
        groupType: "Connect::BotAssociation",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "ContactFlow",
    pipe(
      () => ({
        groupType: "Connect::ContactFlow",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "ContactFlowModule",
    pipe(
      () => ({
        groupType: "Connect::ContactFlowModule",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "HoursOfOperations",
    pipe(
      () => ({
        groupType: "Connect::HoursOfOperations",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Instance",
    pipe(
      () => ({
        groupType: "Connect::Instance",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Instance",
    pipe(
      () => ({
        groupType: "Connect::Instance",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "InstanceStorageConfig",
    pipe(
      () => ({
        groupType: "Connect::InstanceStorageConfig",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "PhoneNumber",
    pipe(
      () => ({
        groupType: "Connect::PhoneNumber",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});
