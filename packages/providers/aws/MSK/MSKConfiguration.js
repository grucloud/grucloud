import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  evolve,
  get,
  identity,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";
import { omitIfEmpty } from "@grucloud/core/Common.js";

import { getByNameCore } from "@grucloud/core/Common.js";

const ignoreErrorMessages = ["Configuration ARN does not exist"];

const pickId = pipe(pick(["Arn"]));

const decorate =
  ({ endpoint }) =>
  (live) =>
    pipe(
      () => live,
      when(
        get("LatestRevision.Revision"),
        pipe(
          () => ({ Arn: live.Arn, Revision: live.LatestRevision.Revision }),
          endpoint().describeConfigurationRevision,
          // The properties may be empty
          tap(({ ServerProperties }) => {
            assert.notEqual(
              ServerProperties,
              undefined,
              "no ServerProperties in the revision"
            );
          }),
          evolve({
            ServerProperties: (ServerProperties) =>
              Buffer.from(ServerProperties).toString(),
          }),
          defaultsDeep(live)
        )
      ),
      omitIfEmpty(["KafkaVersions"])
    )();

export const MSKConfiguration = ({ cost }) => ({
  type: "Configuration",
  cost: cost.free,
  package: "kafka",
  client: "Kafka",
  inferName: () => get("Name"),
  findName: () => pipe(get("Name")),
  findId: () => pipe(get("Arn")),
  omitProperties: ["LatestRevision", "Revision"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(omitIfEmpty(["KafkaVersions"])),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kafka.html#describeConfiguration-property
  getById: {
    method: "describeConfiguration",
    pickId,
    ignoreErrorMessages,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kafka.html#listConfigurations-property
  getList: {
    method: "listConfigurations",
    getParam: "Configurations",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kafka.html#createConfiguration-property
  create: {
    method: "createConfiguration",
    filterPayload: pipe(
      evolve({
        ServerProperties: Buffer.from,
      })
    ),
    pickCreated: ({ payload }) => identity,
    isInstanceUp: eq(get("State"), "ACTIVE"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kafka.html#updateConfiguration-property
  update: {
    method: "updateConfiguration",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, defaultsDeep({ Arn: live.Arn }))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kafka.html#deleteConfiguration-property
  destroy: {
    method: "deleteConfiguration",
    pickId,
    ignoreErrorMessages,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: {},
  }) => pipe(() => otherProps)(),
});
