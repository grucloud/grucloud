import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assign, get, pipe, pluck, tap } from "riocuru";
import { assignTags } from "../GlobalAcceleratorCommon.js";

const live = { AcceleratorArn: "arn:my-accelerator" };

const readTags = ({ listTagsForResource, logger }) =>
  pipe(
    live,
    assignTags({
      buildArn: get("AcceleratorArn"),
      endpoint: () => ({ listTagsForResource }),
      logger,
    }),
    get("Tags")
  );

const rejectWith = (error) => () =>
  Promise.reject(Object.assign(new Error(), error));

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertRead = ({ t, listTagsForResource, tags, lines }) =>
  pipe(
    { t, listTagsForResource },
    assign({ logger: ({ t }) => ({ error: t.mock.fn() }) }),
    assign({ tags: readTags }),
    tap(pipe(get("tags"), assertEqual(tags))),
    get("logger.error.mock.calls"),
    pluck("arguments[0]"),
    assertEqual(lines)
  );

describe("GlobalAccelerator tags", () => {
  it("reads the tags", (t) =>
    assertRead({
      t,
      listTagsForResource: ({ ResourceArn }) => ({
        Tags: [{ Key: "Name", Value: ResourceArn }],
      }),
      tags: [{ Key: "Name", Value: "arn:my-accelerator" }],
      lines: [],
    }));

  it("logs why the tags cannot be read", (t) =>
    assertRead({
      t,
      listTagsForResource: rejectWith({
        name: "AccessDeniedException",
        message: "not allowed",
      }),
      tags: [],
      lines: [
        "listTagsForResource arn:my-accelerator, the tags are ignored: AccessDeniedException: not allowed",
      ],
    }));

  it("logs nothing when the accelerator is deleted", (t) =>
    assertRead({
      t,
      listTagsForResource: rejectWith({ name: "AcceleratorNotFoundException" }),
      tags: [],
      lines: [],
    }));
});
