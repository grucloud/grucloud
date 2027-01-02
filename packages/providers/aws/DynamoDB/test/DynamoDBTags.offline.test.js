import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, assign, callProp, forEach, get, pipe, tap } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { DynamoDBTable } from "../DynamoDBTable.js";

const mockTimer = (t) =>
  t.mock.method(globalThis, "setTimeout", queueMicrotask);

const createError = ({ name, message }) =>
  Object.assign(new Error(message), { name });

// Refuses the first request
const createSend = ({ t, error }) =>
  t.mock.fn(
    () => Promise.resolve({}),
    () => Promise.reject(createError(error)),
    { times: 1 }
  );

const assertCalls = (expected) => (send) =>
  assert.equal(send.mock.callCount(), expected);

const UPDATING = {
  name: "LimitExceededException",
  message: "Subscriber limit exceeded: Table tags are being updated: myTable",
};

const OTHER_LIMIT = {
  name: "LimitExceededException",
  message: "Subscriber limit exceeded: too many tables",
};

const live = { TableArn: "arn:my-table" };

const CONTEXT = { cost: createCost() };

const changeTags = ({ method, send, tags }) =>
  pipe(
    CONTEXT,
    DynamoDBTable,
    get("tagger"),
    applyTo({ config: {} }),
    callProp(method, { endpoint: () => ({ [method]: send }) }),
    applyTo({ live }),
    applyTo(tags)
  );

const setup = pipe(
  tap(pipe(get("t"), mockTimer)),
  assign({ send: createSend })
);

const testChange = (params) =>
  describe(params.method, () => {
    it("is sent again while the tags are being updated", (t) =>
      pipe(
        { ...params, t, error: UPDATING },
        setup,
        tap(changeTags),
        get("send"),
        assertCalls(2)
      ));

    it("reports the other limits", (t) =>
      pipe(
        { ...params, t, error: OTHER_LIMIT },
        setup,
        tap((input) => assert.rejects(() => changeTags(input), OTHER_LIMIT)),
        get("send"),
        assertCalls(1)
      ));
  });

const changes = [
  { method: "tagResource", tags: [{ Key: "my-key", Value: "my-value" }] },
  { method: "untagResource", tags: ["my-key"] },
];

describe("DynamoDB tags", () => {
  pipe(changes, forEach(testChange));
});
