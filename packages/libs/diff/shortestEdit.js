import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  filter,
  find,
  flatMap,
  get,
  identity,
  keys,
  last,
  lt,
  map,
  not,
  or,
  pipe,
  some,
  switchCase,
  when,
} from "riocuru";

// Myers' algorithm: the fewest removals and additions that turn `from` into `to`.
// A path is a linked list of chunks { kind, start, end, previous }, the last one first.
// `start` and `end` are positions { from, to }: the number of items consumed on each side.

// Yields state, next(state), next(next(state))... until next returns undefined.
// This is the only loop of the package: recursion would overflow the stack on long files.
/* eslint-disable riocuru/no-function-declaration, riocuru/no-imperative-control-flow */
function* iterate({ state, next }) {
  while (state) {
    yield state;
    state = next(state);
  }
}
/* eslint-enable riocuru/no-function-declaration, riocuru/no-imperative-control-flow */

const emptyPath = { end: { from: 0, to: 0 } };

// A chunk of the same kind extends the last one.
const addChunk = ({ kind, endOf }) =>
  switchCase(
    eq(get("kind"), kind),
    assign({ end: endOf }),
    all({
      kind: () => kind,
      start: get("end"),
      end: endOf,
      previous: identity,
    })
  );

const removeOne = addChunk({
  kind: "removed",
  endOf: ({ end: { from, to } }) => ({ from: from + 1, to }),
});

const addOne = addChunk({
  kind: "added",
  endOf: ({ end: { from, to } }) => ({ from, to: to + 1 }),
});

const isCommon = ({ from, to, equals }) =>
  and(
    lt(get("from"), from.length),
    lt(get("to"), to.length),
    pipe(
      (position) => ({ from: from[position.from], to: to[position.to] }),
      equals
    )
  );

const nextCommon = (sides) =>
  switchCase(
    isCommon(sides),
    ({ from, to }) => ({ from: from + 1, to: to + 1 }),
    undefined
  );

// Goes through the items that both sides share.
const followCommon = (sides) =>
  when(
    pipe(get("end"), isCommon(sides)),
    addChunk({
      kind: "common",
      endOf: pipe(
        get("end"),
        all({ state: identity, next: () => nextCommon(sides) }),
        iterate,
        Array.from,
        last
      ),
    })
  );

const canAdd = ({ to }) => and(get("add"), lt(get("add.end.to"), to.length));

const canRemove = ({ from }) =>
  and(get("remove"), lt(get("remove.end.from"), from.length));

// Of two neighbours, the one that has consumed more of `to` goes on, and an addition wins a tie.
const extendPath = (sides) =>
  switchCase(
    and(
      canRemove(sides),
      or(not(canAdd(sides)), lt(get("add.end.to"), get("remove.end.to")))
    ),
    pipe(get("remove"), removeOne, followCommon(sides)),
    canAdd(sides),
    pipe(get("add"), addOne, followCommon(sides)),
    undefined
  );

// The best paths with one more edit. paths[i] has i additions more than the path with removals only.
const nextRound = (sides) => (paths) =>
  pipe(
    paths,
    keys,
    append(paths.length),
    map((index) => ({ add: paths[index - 1], remove: paths[index] })),
    map(extendPath(sides))
  );

const isComplete = ({ from, to }) =>
  and(eq(get("end.from"), from.length), eq(get("end.to"), to.length));

const shortestPath = (sides) =>
  pipe(
    emptyPath,
    followCommon(sides),
    (path) => ({ state: [path], next: nextRound(sides) }),
    iterate,
    find(some(isComplete(sides))),
    find(isComplete(sides))
  );

// An addition followed by a removal is shown as a removal followed by an addition.
const removalsFirst = (chunks) =>
  pipe(
    chunks,
    keys,
    map((index) => ({
      before: chunks[index - 1],
      chunk: chunks[index],
      after: chunks[index + 1],
    })),
    flatMap(
      switchCase(
        and(eq(get("chunk.kind"), "added"), eq(get("after.kind"), "removed")),
        ({ chunk, after }) => [after, chunk],
        and(eq(get("chunk.kind"), "removed"), eq(get("before.kind"), "added")),
        () => [],
        ({ chunk }) => [chunk]
      )
    )
  );

// shortestEdit({ from, to, equals }) => [{ kind: "common" | "removed" | "added", start, end }]
export const shortestEdit = pipe(
  shortestPath,
  (state) => ({ state, next: get("previous") }),
  iterate,
  Array.from,
  filter(get("kind")),
  callProp("toReversed"),
  removalsFirst
);
