import {
  all,
  and,
  applyTo,
  callProp,
  sort,
  eq,
  every,
  filter,
  find,
  flatMap,
  flatten,
  forEach,
  get,
  groupBy,
  gt,
  identity,
  isEmpty,
  lt,
  map,
  noop,
  not,
  pipe,
  pluck,
  reduce,
  reduceRight,
  switchCase,
  tap,
  unless,
  values,
  when,
  slice,
} from "riocuru";
import { endsOf } from "./columns.js";

// Orders the boxes of each column, to have few crossings between the arrows.
// An arrow over several columns has a waypoint in each one, so that every link is between two neighbor columns.
// An item is a box or a waypoint: { column, component, frame, left: [items], right: [items], position }

const createWaypoint =
  ({ component, frame }) =>
  (column) => ({
    isWaypoint: true,
    column,
    component,
    frame,
    width: 0,
    height: 0,
    left: [],
    right: [],
  });

const columnsBetween = ({ start, end }) =>
  Array.from(
    { length: end.column - start.column - 1 },
    (_, index) => start.column + 1 + index
  );

const pairsOf = (items) =>
  pipe(
    items,
    slice(1),
    map((item, index) => [items[index], item])
  );

const linkItems = pipe(
  pairsOf,
  forEach(([left, right]) => {
    left.right.push(right);
    right.left.push(left);
  })
);

const createRoute = pipe(
  endsOf,
  ([start, end]) => [
    start,
    ...pipe({ start, end }, columnsBetween, map(createWaypoint(start))),
    end,
  ],
  tap(linkItems)
);

// Gives to an arrow its items, from left to right
const setRoute = (arrow) => {
  arrow.route = createRoute(arrow);
};

const setPositions = pipe(
  callProp("entries"),
  Array.from,
  forEach(([position, item]) => {
    item.position = position;
  })
);

// First, a value for every item, such that the ones that are linked have close values.
// Every item goes again and again half way to the middle of its neighbors.

const ITERATIONS = 600;

const sum = reduce((total, value) => total + value, 0);
const linksOf = ({ left, right }) => [...left, ...right];
const countLinks = ({ left, right }) => left.length + right.length;
const averageOf = (items) => sum(items.map(get("value"))) / items.length;

const meanOf = (items) =>
  sum(items.map((item) => item.value * countLinks(item))) /
  sum(items.map(countLinks));

// Never 0, because it divides
const largestOf = reduce(
  (largest, { value }) => Math.max(largest, Math.abs(value)),
  Number.MIN_VALUE
);

const setValues = (valueOf) =>
  pipe(
    map((item) => [item, valueOf(item)]),
    forEach(([item, value]) => {
      item.value = value;
    })
  );

const goToMiddle = setValues(
  (item) => (item.value + averageOf(linksOf(item))) / 2
);

// The values would all become the same without removing their mean, and very small without scaling them.
const subtract = (mean) => (item) => {
  item.value -= mean;
};

const divideBy = (largest) => (item) => {
  item.value /= largest;
};

const updateWith = (createUpdate) =>
  pipe(all({ items: identity, update: createUpdate }), ({ items, update }) =>
    items.forEach(update)
  );

const removeMean = updateWith(pipe(meanOf, subtract));
const scale = updateWith(pipe(largestOf, divideBy));

const spreadOnce = pipe(tap(removeMean), tap(goToMiddle), tap(scale));

function* spreadSteps(items) {
  for (const step of Array(ITERATIONS).keys()) {
    yield pipe(items, spreadOnce, () => step);
  }
}

const spread = pipe(
  filter(countLinks),
  unless(isEmpty, pipe(spreadSteps, Array.from))
);

const setStartValues = pipe(
  tap(setPositions),
  tap(setValues(get("position"))),
  groupBy("component"),
  callProp("values"),
  Array.from,
  forEach(spread)
);

// Then, each column is sorted again and again from the ones next to it.

const ROUNDS = 4;
const KEYS = ["frame", "component", "value", "position"];

// Each sweep reads the column order left by the previous sweep.
// The items of a frame stay together, and so do the ones of a component.
const sortColumn = (column) => {
  column.sort((a, b) =>
    pipe(
      KEYS,
      map((key) => a[key] - b[key]),
      find(Boolean)
    )
  );
  setPositions(column);
};

// Compares the links on one side of two items: how many cross
const countPairs = ({ above, below }) =>
  above.reduce(
    (total, { position }) =>
      total + below.filter(lt(get("position"), position)).length,
    0
  );

const countOnRight = ({ above, below }) =>
  countPairs({ above: above.right, below: below.right });

const countOnLeft = ({ above, below }) =>
  countPairs({ above: above.left, below: below.left });

// How many crossings are removed by putting the item below at the top
const gainOf = ({ above, below }) =>
  countOnLeft({ above, below }) +
  countOnRight({ above, below }) -
  countOnLeft({ above: below, below: above }) -
  countOnRight({ above: below, below: above });

const isSibling = ({ frame, component }) =>
  and(eq(get("frame"), frame), eq(get("component"), component));

// Sets the gain of moving an item to the place of each one of its siblings
const setGains = (item) =>
  pipe(
    tap(() => {
      item.gain = 0;
    }),
    all({
      siblings: identity,
      index: callProp("indexOf", item),
    }),
    tap(({ siblings, index }) =>
      pipe(
        siblings,
        slice(0, index),
        reduceRight(
          (gain, above) => (above.gain = gain + gainOf({ above, below: item })),
          0
        )
      )
    ),
    tap(({ siblings, index }) =>
      pipe(
        siblings,
        slice(index + 1),
        reduce(
          (gain, below) => (below.gain = gain + gainOf({ above: item, below })),
          0
        )
      )
    )
  );

const findBestPlace = (siblings) =>
  pipe(
    siblings,
    pluck("gain"),
    (gains) => siblings[gains.indexOf(Math.max(...gains))]
  );

const moveTo =
  ({ column, item }) =>
  ({ position }) => {
    column.splice(item.position, 1);
    column.splice(position, 0, item);
    setPositions(column);
  };

// Moves an item to its best place in the column. Returns whether it has moved.
const siftItem = (column) => (item) =>
  pipe(
    column,
    filter(isSibling(item)),
    tap(setGains(item)),
    findBestPlace,
    switchCase(
      gt(get("gain"), 0),
      pipe(moveTo({ column, item }), () => true),
      false
    )
  );

const siftColumn = (column) => [...column].map(siftItem(column)).includes(true);
const siftColumns = (columns) => columns.map(siftColumn).includes(true);

// Stops when nothing moves
const sift = (columns) =>
  pipe(() => Array(ROUNDS).fill(columns), every(siftColumns))();

// The crossings of the links between a column and the next one
const countCrossings = (column) =>
  pipe(
    column,
    flatMap((above) =>
      pipe(
        column,
        slice(above.position + 1),
        map((below) => countOnRight({ above, below }))
      )
    ),
    sum
  );

const takeOrder = all({
  crossings: pipe(map(countCrossings), sum),
  columns: map((column) => [...column]),
});

const averagePosition = (items) =>
  sum(items.map(get("position"))) / items.length;

const sortFrom = (side) =>
  pipe(
    tap(
      setValues(
        switchCase(
          pipe(get(side), isEmpty),
          get("position"),
          pipe(get(side), averagePosition)
        )
      )
    ),
    sortColumn
  );

const sweepRight = forEach(sortFrom("left"));
const sweepLeft = pipe(callProp("toReversed"), forEach(sortFrom("right")));

const sweep = (run) => pipe(tap(run), tap(sift), takeOrder);
const SWEEPS = Array(4)
  .fill([sweep(sweepRight), sweep(sweepLeft)])
  .flat();

const createColumns = (items) =>
  Array.from(
    { length: Math.max(...items.map(get("column"))) + 1 },
    (_, column) => items.filter(eq(get("column"), column))
  );

const applyAll = (functions) => (value) => functions.map(applyTo(value));

// { boxes, arrows } => the items of each column, from top to bottom
export const orderColumns = ({ boxes, arrows }) =>
  pipe(
    arrows,
    forEach(setRoute),
    flatMap(get("route")),
    (items) => [...new Set([...boxes, ...items])],
    tap(setStartValues),
    createColumns,
    tap(forEach(sortColumn)),
    applyAll([takeOrder, ...SWEEPS]),
    sort((a, b) => a.crossings - b.crossings),
    get("0.columns"),
    tap(forEach(setPositions))
  );
