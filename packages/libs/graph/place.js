import {
  all,
  callProp,
  eq,
  filter,
  flatten,
  forEach,
  get,
  groupBy,
  gt,
  isEmpty,
  last,
  map,
  pipe,
  pluck,
  reduce,
  size,
  switchCase,
  tap,
} from "riocuru";

// Gives its height in the frame to every item: `y`, the middle of the item.
// The order in the columns does not change, and the links become as flat as possible.

const PASSES = 20;
const BOX_GAP = 18;
const WAYPOINT_GAP = 10;

const sum = reduce((total, value) => total + value, 0);

const pairsOf = (items) =>
  items.slice(1).map((item, index) => [items[index], item]);

const gapBetween = switchCase(
  ([above, below]) => above.isWaypoint ?? below.isWaypoint,
  WAYPOINT_GAP,
  BOX_GAP
);

const distanceBetween = ([above, below]) =>
  (above.height + below.height) / 2 + gapBetween([above, below]);

// `offset` is the smallest distance to the first item of the column.
const setOffsets = (column) => {
  column[0].offset = 0;
  pairsOf(column).forEach(([above, below]) => {
    below.offset = above.offset + distanceBetween([above, below]);
  });
};

const centerColumn = (column) =>
  pipe(column, last, ({ offset: height }) =>
    column.forEach((item) => {
      item.y = item.offset - height / 2;
    })
  );

// The links between waypoints pull more, to have straight arrows.
const WEIGHTS = [1, 2, 8];

const countWaypoints = pipe(filter(get("isWaypoint")), size);

const setPulls = (item) => {
  item.pulls = pipe(
    [...item.left, ...item.right],
    filter(eq(get("frame"), item.frame)),
    map((other) => ({
      other,
      weight: WEIGHTS[countWaypoints([item, other])],
    }))
  );
};

const sumWeights = pipe(pluck("weight"), sum);

// Where the links pull the item: the mean height of its neighbors
const pullOf = ({ pulls }) => ({
  weight: sumWeights(pulls),
  y:
    sum(pulls.map(({ other, weight }) => other.y * weight)) / sumWeights(pulls),
});

// An item without any link stays in place, but the other ones push it easily.
const stay = all({ weight: 0.05, y: get("y") });

const wishOf = switchCase(pipe(get("pulls"), isEmpty), stay, pullOf);

// The items of a block touch each other. `start` is where the block wishes the first item of the column.
const createBlock = (item) =>
  pipe(item, wishOf, ({ weight, y }) => ({
    items: [item],
    weight,
    start: y - item.offset,
  }));

const joinBlocks = ([above, below]) => ({
  items: [...above.items, ...below.items],
  weight: above.weight + below.weight,
  start:
    (above.start * above.weight + below.start * below.weight) /
    (above.weight + below.weight),
});

const isOverlapping = ({ blocks, block }) =>
  pipe(blocks, last, gt(get("start"), block.start));

const joinWithLast = ({ blocks, block }) => ({
  blocks: blocks.slice(0, -1),
  block: joinBlocks([last(blocks), block]),
});

// Two blocks that would overlap become one.
const addBlock = switchCase(
  isOverlapping,
  // eslint-disable-next-line riocuru/no-passthrough-wrapper -- addBlock is not defined yet
  pipe(joinWithLast, (params) => addBlock(params)),
  ({ blocks, block }) => [...blocks, block]
);

const createBlocks = pipe(
  map(createBlock),
  reduce((blocks, block) => addBlock({ blocks, block }), [])
);

const placeBlock = ({ items, start }) =>
  items.forEach((item) => {
    item.y = start + item.offset;
  });

// Every item goes as close as possible to where its links pull it.
const settleColumn = pipe(createBlocks, forEach(placeBlock));

function* settle(columns) {
  for (const pass of Array(PASSES).keys()) {
    yield pipe(
      [...columns, ...columns.toReversed()],
      forEach(settleColumn),
      () => pass
    );
  }
}

const topOf = ({ y, height }) => y - height / 2;

// The frame starts at 0.
const moveToTop = (items) =>
  pipe(
    items,
    map(topOf),
    reduce((top, value) => Math.min(top, value)),
    (top) =>
      items.forEach((item) => {
        item.y -= top;
      })
  );

// The items of a frame, in the order of the columns => their heights
export const placeItems = pipe(
  get("items"),
  groupBy("column"),
  callProp("values"),
  Array.from,
  tap(forEach(setOffsets)),
  tap(forEach(centerColumn)),
  tap(pipe(flatten, forEach(setPulls))),
  tap(pipe(settle, Array.from)),
  flatten,
  moveToTop
);
