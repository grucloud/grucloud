import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assign, forEach, get, pipe, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { GlueCrawler } from "../GlueCrawler.js";
import { createCost } from "../../AwsCost.js";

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

const OTHER_ERROR = {
  name: "InvalidInputException",
  message: "Another invalid input",
};

const spec = GlueCrawler({ cost: createCost(), compare: () => () => ({}) });

const create = ({ send }) =>
  AwsClient({ spec, config: { region: "us-east-1" } })(() => ({
    createCrawler: send,
  })).create(spec.create)({
    name: "my-crawler",
    payload: { Name: "my-crawler" },
    lives: {},
  });

const setup = pipe(
  tap(pipe(get("t"), mockTimer)),
  assign({ send: createSend })
);

describe("Glue::Crawler create", () => {
  it("is sent again until S3 knows the credentials of the role", (t) =>
    pipe(
      {
        t,
        error: {
          name: "InvalidInputException",
          message:
            "Unable to validate existence of s3 target s3://my-bucket because: The AWS Access Key Id you provided does not exist in our records.",
        },
      },
      setup,
      tap(create),
      get("send"),
      assertCalls(2)
    ));

  pipe(
    [
      "Service is unable to assume provided role. Please verify role's TrustPolicy",
      "com.amazonaws.services.glue.model.AccessDeniedException: You need to enable AWS Security Token Service for this region. Service is unable to assume the role arn:aws:iam::123456789012:role/service-role/my-role",
    ],
    forEach((message) =>
      it(`is sent again after "${message}"`, (t) =>
        pipe(
          { t, error: { name: "InvalidInputException", message } },
          setup,
          tap(create),
          get("send"),
          assertCalls(2)
        ))
    )
  );

  it("reports the other errors", (t) =>
    pipe(
      { t, error: OTHER_ERROR },
      setup,
      tap((input) => assert.rejects(() => create(input), OTHER_ERROR)),
      get("send"),
      assertCalls(1)
    ));
});
