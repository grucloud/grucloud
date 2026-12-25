import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { ApiGatewayV2Integration } from "../Integration.js";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const QUEUE_PATH = "123456789012/my-queue";

const { dependencyId } = pipe(
  {},
  ApiGatewayV2Integration,
  get("dependencies.sqsQueue")
);

// Resolves to the id of the queue of the integration, the queues being on this host
const findQueue = ({ host, live }) =>
  pipe(
    live,
    dependencyId({
      lives: {
        getByType: () => () =>
          [
            {
              id: "other",
              live: { QueueUrl: `https://${host}/${QUEUE_PATH}-other` },
            },
            {
              id: "my-queue-id",
              live: { QueueUrl: `https://${host}/${QUEUE_PATH}` },
            },
          ],
      },
      config: {},
    }),
    get("id")
  );

const SQS_INTEGRATION = {
  RequestParameters: {
    QueueUrl: `https://sqs.us-east-1.amazonaws.com/${QUEUE_PATH}`,
  },
};

describe("ApiGatewayV2 Integration", () => {
  it("depends on its queue", () =>
    pipe(
      { host: "sqs.us-east-1.amazonaws.com", live: SQS_INTEGRATION },
      findQueue,
      assertEqual("my-queue-id")
    ));

  it("depends on its queue on the AWS Emulator", () =>
    pipe(
      { host: "127.0.0.1:9297", live: SQS_INTEGRATION },
      findQueue,
      assertEqual("my-queue-id")
    ));

  it("depends on no queue without a queue URL", () =>
    pipe(
      { host: "sqs.us-east-1.amazonaws.com", live: {} },
      findQueue,
      assertEqual(undefined)
    ));
});
