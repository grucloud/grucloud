import assert from "node:assert";
import {
  takeLast,
  defaultsDeep,
  filter,
  get,
  map,
  pick,
  pipe,
  set,
  tap,
  tryCatch,
  join,
  split,
} from "riocuru";
import { throwIfNotAwsError } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

// The host is not always the same: "sqs.us-east-1.amazonaws.com" on AWS, "127.0.0.1:9297" on
// the AWS Emulator.
// "https://sqs.us-east-1.amazonaws.com/123456789012/my-queue" => "123456789012/my-queue"
export const toQueuePath = pipe(split("/"), takeLast(2), join("/"));

export const Tagger = createTagger({
  methodTagResource: "tagQueue",
  methodUnTagResource: "untagQueue",
  ResourceArn: "QueueUrl",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live);
    }),
    defaultsDeep({
      QueueUrl: live.QueueUrl,
    })
  );

const filterPayloadSNSAttribute = ({ attributeName }) =>
  pipe(
    set(
      `Attributes.${attributeName}`,
      pipe(get(`Attributes.${attributeName}`), JSON.stringify)
    )
  );

const pickId = ({ attributeName }) =>
  pipe(
    tap((params) => {
      assert(attributeName);
    }),
    pick(["QueueUrl"]),
    defaultsDeep({ AttributeNames: [attributeName] })
  );

export const createSNSAttribute = ({ attributeName }) => ({
  filterPayload: filterPayloadSNSAttribute({ attributeName }),
  method: "setQueueAttributes",
  pickCreated: ({ payload }) => pipe(() => payload),
  // SQS takes up to a minute to return a new attribute. Until then, one read may find it
  // and the next one not: read it again after that minute, like SQSQueue.
  isInstanceUp: get(`Attributes.${attributeName}`),
  configIsUp: { repeatCount: 1, repeatDelay: 60e3 },
});

export const updateSNSAttribute = ({ attributeName }) => ({
  filterParams: ({ payload, live }) =>
    pipe(() => payload, filterPayloadSNSAttribute({ attributeName }))(),
  method: "setQueueAttributes",
});

export const getByIdSNSAttribute = ({ attributeName }) => ({
  pickId: pickId({ attributeName }),
  method: "getQueueAttributes",
  decorate,
});

export const destroySNSAttribute = ({ attributeName }) => ({
  pickId: pipe(({ QueueUrl }) => ({
    QueueUrl,
    Attributes: { [attributeName]: "" },
  })),
  method: "setQueueAttributes",
  isInstanceDown: () => true,
});

export const getListSQSAttribute =
  ({ attributeName }) =>
  ({ client, endpoint, getById }) =>
  ({ lives, config }) =>
    pipe(
      tap((params) => {
        assert(lives);
        assert(config);
      }),
      lives.getByType({
        type: "Queue",
        group: "SQS",
        providerName: config.providerName,
      }),

      filter(get(`live.Attributes.${attributeName}`)),
      map(
        pipe(
          get("live"),
          pick([
            "QueueName",
            "QueueUrl",
            `Attributes.${attributeName}`,
            "Attributes.QueueArn",
          ]),
          set(
            `Attributes.${attributeName}`,
            pipe(get(`Attributes.${attributeName}`), JSON.parse)
          )
        )
      )
    )();

export const getByNameSQSAttribute =
  ({ attributeName }) =>
  ({ endpoint, getById }) =>
    pipe(
      tryCatch(
        pipe(
          ({ name }) => ({ QueueName: name }),
          endpoint().getQueueUrl,

          getById({})
        ),
        throwIfNotAwsError("QueueDoesNotExist")
      )
    );

export const ignoreErrorCodes = [
  "AWS.SimpleQueueService.NonExistentQueue",
  "QueueDoesNotExist",
];
