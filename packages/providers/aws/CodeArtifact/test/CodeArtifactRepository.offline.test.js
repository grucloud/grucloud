import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assign, get, pipe, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { CodeArtifactRepository } from "../CodeArtifactRepository.js";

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

const OTHER_ERROR = { name: "ConflictException", message: "Another conflict" };

const spec = CodeArtifactRepository();

const live = { domain: "my-domain", repository: "npm-store" };

const destroy = ({ send }) =>
  AwsClient({ spec, config: { region: "us-east-1" } })(() => ({
    deleteRepository: send,
  })).destroy(spec.destroy)({ name: "npm-store", live, lives: {} });

const setup = pipe(
  tap(pipe(get("t"), mockTimer)),
  assign({ send: createSend })
);

describe("CodeArtifact::Repository destroy", () => {
  it("is sent again until AWS knows that the downstream repository is deleted", (t) =>
    pipe(
      {
        t,
        error: {
          name: "ConflictException",
          message:
            "You can't delete this repository because it's being used as an upstream repository. Remove the connection from the downstream repositories, and try again.",
        },
      },
      setup,
      tap(destroy),
      get("send"),
      assertCalls(2)
    ));

  it("reports the other conflicts", (t) =>
    pipe(
      { t, error: OTHER_ERROR },
      setup,
      tap((input) => assert.rejects(() => destroy(input), OTHER_ERROR)),
      get("send"),
      assertCalls(1)
    ));
});
