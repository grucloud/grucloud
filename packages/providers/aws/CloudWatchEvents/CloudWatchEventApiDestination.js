import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchEvents.html
const pickId = pipe(pick(["Name"]));

export const CloudWatchEventApiDestination = ({}) => ({
  type: "ApiDestination",
  package: "cloudwatch-events",
  client: "CloudWatchEvents",
  inferName: () => get("Name"),
  findName: () => pipe(get("Name")),
  findId: () => get("ApiDestinationArn"),
  dependencies: {
    connection: {
      type: "Connection",
      group: "CloudWatchEvents",
      parent: true,
      dependencyId: ({ lives, config }) => get("ConnectionArn"),
    },
  },
  omitProperties: [
    "ConnectionArn",
    "ApiDestinationArn",
    "ApiDestinationState",
    "CreationTime",
    "LastModifiedTime",
  ],
  getByName: getByNameCore,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  getById: {
    method: "describeApiDestination",
    pickId,
  },
  getList: {
    method: "listApiDestinations",
    getParam: "ApiDestinations",
  },
  create: {
    method: "createApiDestination",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
  },
  update: { method: "updateApiDestination" },
  destroy: { method: "deleteApiDestination", pickId },
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { connection },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(connection);
      }),
      () => otherProps,
      defaultsDeep({
        Name: name,
        ConnectionArn: getField(connection, "ConnectionArn"),
      })
    )(),
});
