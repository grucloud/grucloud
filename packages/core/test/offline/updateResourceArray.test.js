import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import {
  append,
  assign,
  forEach,
  get,
  isEmpty,
  map,
  objOf,
  pipe,
  prepend,
  switchCase,
  tap,
} from "riocuru";
import { updateResourceArray } from "../../updateResourceArray.js";

const resourceOf = switchCase(
  isEmpty,
  () => ({}),
  pipe(map(objOf("id")), objOf("Items"), objOf("Spec"))
);

const log = (calls) => (text) => calls.push(text);

const wait = () => delay(1);

// Logs the start and the end of each call, which shows whether two calls overlap.
const record =
  ({ calls, name }) =>
  () =>
    pipe(
      get("id"),
      prepend(`${name} `),
      tap(log(calls)),
      tap(wait),
      append(" done"),
      log(calls)
    );

const update = ({ calls, ...input }) =>
  pipe(
    input,
    updateResourceArray({
      endpoint: () => ({}),
      arrayPath: "Spec.Items",
      onRemove: record({ calls, name: "remove" }),
      onAdd: record({ calls, name: "add" }),
    })
  );

const callsOf = pipe(
  assign({
    live: pipe(get("live"), resourceOf),
    payload: pipe(get("payload"), resourceOf),
    calls: () => [],
  }),
  tap(update),
  get("calls")
);

const deepEqualTo = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("updateResourceArray", () => {
  pipe(
    [
      {
        name: "removes, then adds, one item at a time",
        live: ["a", "b", "c"],
        payload: ["c", "d"],
        diff: { liveDiff: { updated: { Spec: { Items: {} } } } },
        expected: [
          "remove a",
          "remove a done",
          "remove b",
          "remove b done",
          "add d",
          "add d done",
        ],
      },
      {
        name: "does nothing when the diff does not mention the array",
        live: [],
        payload: ["a", "b"],
        diff: { liveDiff: { added: { Spec: {} } } },
        expected: [],
      },
      {
        name: "adds the items of a new array",
        live: [],
        payload: ["a", "b"],
        diff: { liveDiff: { added: { Spec: { Items: {} } } } },
        expected: ["add a", "add a done", "add b", "add b done"],
      },
      {
        name: "removes the items of a deleted array",
        live: ["a"],
        payload: [],
        diff: { targetDiff: { added: { Spec: { Items: {} } } } },
        expected: ["remove a", "remove a done"],
      },
    ],
    forEach(({ name, expected, ...input }) =>
      it(name, () => pipe(input, callsOf, deepEqualTo(expected)))
    )
  );
});
