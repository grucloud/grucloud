import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getField } from "@grucloud/core/ProviderCommon.js";

import {
  createSNSAttribute,
  updateSNSAttribute,
  getByIdSNSAttribute,
  getListSQSAttribute,
  destroySNSAttribute,
  getByNameSQSAttribute,
  ignoreErrorCodes,
} from "./SQSCommon.js";

export const SQSQueueRedriveAllowPolicy = () => ({
  type: "QueueRedriveAllowPolicy",
  package: "sqs",
  client: "SQS",
  ignoreErrorCodes,
  inferName: ({ dependenciesSpec: { sqsQueue } }) =>
    pipe([
      () => sqsQueue,
      tap((name) => {
        assert(name);
      }),
    ]),
  findName: () =>
    pipe([
      get("QueueName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () => pipe([get("QueueUrl")]),
  propertiesDefault: {},
  dependencies: {
    sqsQueue: {
      type: "Queue",
      group: "SQS",
      parent: true,
      dependencyId: () =>
        pipe([
          get("Attributes.QueueArn"),
          tap((id) => {
            assert(id);
          }),
        ]),
    },
    sqsSourceQueues: {
      type: "Queue",
      group: "SQS",
      list: true,
      dependencyIds: () =>
        pipe([
          tap((params) => {
            assert(true);
          }),
          get("Attributes.RedriveAllowPolicy.sourceQueueArns"),
          tap((id) => {
            assert(id);
          }),
        ]),
    },
  },
  omitProperties: [
    "QueueUrl",
    "QueueName",
    "Attributes.QueueArn",
    "Attributes.RedriveAllowPolicy.sourceQueueArns",
  ],
  getById: getByIdSNSAttribute({
    attributeName: "RedriveAllowPolicy",
  }),
  getList: getListSQSAttribute({ attributeName: "RedriveAllowPolicy" }),
  create: createSNSAttribute({ attributeName: "RedriveAllowPolicy" }),
  update: updateSNSAttribute({ attributeName: "RedriveAllowPolicy" }),
  destroy: destroySNSAttribute({ attributeName: "RedriveAllowPolicy" }),
  getByName: getByNameSQSAttribute({ attributeName: "RedriveAllowPolicy" }),
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { sqsQueue, sqsSourceQueues = [] },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(sqsQueue);
      }),
      () => otherProps,
      defaultsDeep({
        QueueUrl: getField(sqsQueue, "QueueUrl"),
        Attributes: {
          RedriveAllowPolicy: {
            sourceQueueArns: pipe([
              () => sqsSourceQueues,
              map((queue) => getField(queue, "Attributes.QueueArn")),
            ])(),
          },
        },
      }),
    ])(),
});
