import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchEvents.html
const pickId = pipe([pick(["Name"])]);

export const CloudWatchEventApiDestination = ({}) => ({
  type: "ApiDestination",
  package: "cloudwatch-events",
  client: "CloudWatchEvents",
  inferName: () => get("Name"),
  findName: () => pipe([get("Name")]),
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
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      tap((params) => {
        assert(client);
        assert(endpoint);
        assert(getById);
        assert(config);
      }),
      () =>
        client.getListWithParent({
          parent: { type: "Connection", group: "CloudWatchEvents" },
          pickKey: pipe([pick(["ConnectionArn"])]),
          method: "listApiDestinations",
          getParam: "ApiDestinations",
          config,
        }),
    ])(),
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
    pipe([
      tap((params) => {
        assert(connection);
      }),
      () => otherProps,
      defaultsDeep({
        Name: name,
        ConnectionArn: getField(connection, "ConnectionArn"),
      }),
    ])(),
});
