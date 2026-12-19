import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, map, filter, set, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { throwIfNotAwsError } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagQueue",
  methodUnTagResource: "untagQueue",
  ResourceArn: "QueueUrl",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

const decorate = ({ endpoint, live }) =>
  pipe([
    tap((params) => {
      assert(live);
    }),
    defaultsDeep({
      QueueUrl: live.QueueUrl,
    }),
  ]);

const filterPayloadSNSAttribute = ({ attributeName }) =>
  pipe([
    tap((params) => {
      assert(true);
    }),
    set(
      `Attributes.${attributeName}`,
      pipe([get(`Attributes.${attributeName}`), JSON.stringify])
    ),
  ]);

const pickId = ({ attributeName }) =>
  pipe([
    tap((params) => {
      assert(attributeName);
    }),
    pick(["QueueUrl"]),
    defaultsDeep({ AttributeNames: [attributeName] }),
  ]);

export const createSNSAttribute = ({ attributeName }) => ({
  filterPayload: filterPayloadSNSAttribute({ attributeName }),
  method: "setQueueAttributes",
  pickCreated: ({ payload }) => pipe([() => payload]),
  isInstanceUp: () => true,
});

export const updateSNSAttribute = ({ attributeName }) => ({
  filterParams: ({ payload, live }) =>
    pipe([() => payload, filterPayloadSNSAttribute({ attributeName })])(),
  method: "setQueueAttributes",
});

export const getByIdSNSAttribute = ({ attributeName }) => ({
  pickId: pickId({ attributeName }),
  method: "getQueueAttributes",
  decorate,
});

export const destroySNSAttribute = ({ attributeName }) => ({
  pickId: pipe([
    ({ QueueUrl }) => ({ QueueUrl, Attributes: { [attributeName]: "" } }),
  ]),
  method: "setQueueAttributes",
  isInstanceDown: () => true,
});

export const getListSQSAttribute =
  ({ attributeName }) =>
  ({ client, endpoint, getById }) =>
  ({ lives, config }) =>
    pipe([
      tap((params) => {
        assert(lives);
        assert(config);
      }),
      lives.getByType({
        type: "Queue",
        group: "SQS",
        providerName: config.providerName,
      }),
      tap((params) => {
        assert(true);
      }),
      filter(get(`live.Attributes.${attributeName}`)),
      map(
        pipe([
          get("live"),
          pick([
            "QueueName",
            "QueueUrl",
            `Attributes.${attributeName}`,
            "Attributes.QueueArn",
          ]),
          set(
            `Attributes.${attributeName}`,
            pipe([get(`Attributes.${attributeName}`), JSON.parse])
          ),
        ])
      ),
    ])();

export const getByNameSQSAttribute =
  ({ attributeName }) =>
  ({ endpoint, getById }) =>
    pipe([
      tryCatch(
        pipe([
          ({ name }) => ({ QueueName: name }),
          endpoint().getQueueUrl,
          tap((params) => {
            assert(true);
          }),
          getById({}),
        ]),
        throwIfNotAwsError("QueueDoesNotExist")
      ),
    ]);

export const ignoreErrorCodes = [
  "AWS.SimpleQueueService.NonExistentQueue",
  "QueueDoesNotExist",
];
