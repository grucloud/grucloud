import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it, mock } from "node:test";
import { applyTo, get, pipe, set, size, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { SQSQueue } from "../SQSQueue.js";

const QueueUrl = "https://sqs.us-east-1.amazonaws.com/123456789012/my-queue";

const clearVariable = () =>
  Reflect.deleteProperty(process.env, "AWS_ENDPOINT_URL");

const useEmulator = tap(() => {
  process.env.AWS_ENDPOINT_URL = "https://127.0.0.1:9297";
});

const createQueues = () => ({
  createQueue: () => ({ QueueUrl }),
  listQueues: mock.fn(() => ({ QueueUrls: [QueueUrl] })),
  getQueueAttributes: () => ({ Attributes: {} }),
  listQueueTags: () => ({ Tags: {} }),
});

const queueSpec = { ...SQSQueue(), groupType: "SQS::Queue" };

// The same wait as the one of the queues, but shorter
const createOptions = pipe(
  queueSpec,
  get("create"),
  set("configIsUp.repeatDelay", 1)
);

const config = { region: "us-east-1" };

const createQueue = (queues) =>
  pipe(
    { endpoint: () => queues },
    get("endpoint"),
    AwsClient({ spec: queueSpec, config }),
    ({ create, getById }) =>
      create({ ...createOptions, getById: getById(queueSpec.getById) }),
    applyTo({
      name: "my-queue",
      payload: { QueueName: "my-queue", Attributes: {} },
      programOptions: {},
      resolvedDependencies: {},
      dependencies: () => ({}),
      lives: {},
    })
  );

// How many times the queue is read before it is considered as created
const countReads = pipe(
  createQueues,
  tap(createQueue),
  get("listQueues.mock.calls"),
  size
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("SQS::Queue", () => {
  beforeEach(clearVariable);
  afterEach(clearVariable);

  it("waits after the creation, then reads the queue again on AWS", () =>
    pipe({}, countReads, assertEqual(2)));

  it("does not wait after the creation on the emulator", () =>
    pipe({}, useEmulator, countReads, assertEqual(1)));

  it("waits for one minute on AWS", () =>
    pipe(queueSpec, get("create.configIsUp"), (config) =>
      assert.deepEqual(config, { repeatCount: 1, repeatDelay: 60e3 })
    ));
});
