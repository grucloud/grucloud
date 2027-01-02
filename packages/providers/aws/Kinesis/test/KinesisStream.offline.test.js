import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { createCost } from "../../AwsCost.js";
import { KinesisStream } from "../KinesisStream.js";

const PAYLOAD = {
  StreamName: "my-stream",
  ShardCount: 1,
  Tags: [{ Key: "k", Value: "v" }],
};

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("Kinesis::Stream", () => {
  // AWS wants a map of tags here: they are added after the creation
  it("does not send the list of tags to create a stream", () =>
    pipe(
      PAYLOAD,
      pipe(
        KinesisStream({ compare: compareAws({}), cost: createCost() }),
        get("create.filterPayload")
      ),
      assertEqual({ StreamName: "my-stream", ShardCount: 1 })
    ));
});
