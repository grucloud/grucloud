import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assign, forEach, get, pipe, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { SQSQueueRedriveAllowPolicy } from "../SQSQueueRedriveAllowPolicy.js";
import { SQSQueueRedrivePolicy } from "../SQSQueueRedrivePolicy.js";

const QueueUrl = "https://sqs.us-east-1.amazonaws.com/123456789012/my-queue";

const mockTimer = (t) =>
  t.mock.method(globalThis, "setTimeout", queueMicrotask);

// The first response does not have the new attribute yet
const createGetAttributes = ({ t, attributeName }) =>
  t.mock.fn(
    () => ({ Attributes: { [attributeName]: "{}" } }),
    () => ({}),
    { times: 1 }
  );

const createClient = ({ spec, getQueueAttributes }) =>
  AwsClient({ spec, config: { region: "us-east-1" } })(() => ({
    setQueueAttributes: () => ({}),
    getQueueAttributes,
  }));

const create = ({ spec, attributeName, client }) =>
  client.create({ ...spec.create, getById: client.getById(spec.getById) })({
    name: "my-queue",
    payload: { QueueUrl, Attributes: { [attributeName]: {} } },
    lives: {},
  });

const assertCalls = (expected) => (send) =>
  assert.equal(send.mock.callCount(), expected);

const testCreate = (params) =>
  it(`${params.attributeName} is created once SQS returns it twice`, (t) =>
    pipe(
      { ...params, t },
      tap(pipe(get("t"), mockTimer)),
      assign({ getQueueAttributes: createGetAttributes }),
      assign({ client: createClient }),
      tap(create),
      get("getQueueAttributes"),
      // missing, found, and found again a minute later
      assertCalls(3)
    ));

const attributes = [
  { spec: SQSQueueRedrivePolicy(), attributeName: "RedrivePolicy" },
  { spec: SQSQueueRedriveAllowPolicy(), attributeName: "RedriveAllowPolicy" },
];

describe("SQS attributes", () => {
  pipe(attributes, forEach(testCreate));
});
