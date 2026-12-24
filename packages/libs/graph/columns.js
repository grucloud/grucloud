import {
  all,
  assign,
  eq,
  filter,
  filterOut,
  flatMap,
  forEach,
  get,
  gt,
  has,
  identity,
  lt,
  map,
  or,
  pipe,
  pluck,
  reduce,
  switchCase,
  tap,
  unless,
} from "riocuru";

// Gives a column to every box, so that the arrows go to the right and are short.
// A box starts with its `index`, and `arrows`, the ones that leave it.
// This adds `column`, `component`, and the boxes on each side: `previous` and `next`.

const OPEN = "open";
const CLOSED = "closed";

// An arrow to a box that is still open closes a loop: this one goes back to the left.
const isBack = eq(get("to.state"), OPEN);

const visitArrow = (arrow) => {
  arrow.isBack = isBack(arrow);
  visit(arrow.to);
};

const visit = unless(get("state"), (box) => {
  box.state = OPEN;
  box.arrows.forEach(visitArrow);
  box.state = CLOSED;
});

// The two boxes of an arrow, from left to right
export const endsOf = switchCase(
  get("isBack"),
  ({ from, to }) => [to, from],
  ({ from, to }) => [from, to]
);

const linkBoxes = pipe(
  flatMap(get("arrows")),
  map(endsOf),
  forEach(([left, right]) => {
    left.next.push(right);
    right.previous.push(left);
  })
);

const maxOf = reduce((last, column) => Math.max(last, column), -1);
const minOf = reduce((first, column) => Math.min(first, column), Infinity);

// At first, a box is just after the last of the boxes before it.
const setFirstColumn = (box) => {
  box.column ??= firstColumnOf(box);
};

const firstColumnOf = pipe(
  get("previous"),
  tap(forEach(setFirstColumn)),
  pluck("column"),
  maxOf,
  (last) => last + 1
);

const RIGHT = { step: 1, side: "next" };
const LEFT = { step: -1, side: "previous" };

// How much longer the arrows get when the boxes move by one column
const costOf = ({ step }) =>
  reduce(
    (total, { previous, next }) =>
      total + (previous.length - next.length) * step,
    0
  );

const addAll = (found) => forEach((box) => found.add(box));

// The box, and all the ones found from it. A Set also visits what is added during its forEach.
const reachFrom = (neighborsOf) =>
  pipe(
    (start) => new Set([start]),
    all({
      found: identity,
      visit: (found) => pipe(neighborsOf, addAll(found)),
    }),
    tap(({ found, visit }) => found.forEach(visit)),
    get("found"),
    Array.from
  );

// The boxes that must move with a box, because they are in its way
const pushedWith = ({ step, side }) =>
  reachFrom(({ column, [side]: neighbors }) =>
    pipe(neighbors, filter(eq(get("column"), column + step)))
  );

// Adds a box and the ones it pushes, unless the arrows get longer
const addToGroup = ({ direction, group }) =>
  pipe(
    pushedWith(direction),
    filterOut((box) => group.has(box)),
    unless(
      gt(costOf(direction), 0),
      forEach((box) => group.add(box))
    )
  );

const findGroup = (direction) => (boxes) =>
  pipe(
    { direction },
    assign({ group: () => new Set() }),
    tap((params) =>
      pipe(
        boxes,
        filter(pipe((box) => [box], lt(costOf(direction), 0))),
        forEach(addToGroup(params))
      )
    ),
    get("group"),
    Array.from
  );

// Moves together the boxes that make the arrows shorter. Returns false when there are none.
const moveBoxes = (direction) =>
  pipe(
    findGroup(direction),
    switchCase(
      lt(costOf(direction), 0),
      pipe(
        forEach((box) => {
          box.column += direction.step;
        }),
        () => true
      ),
      false
    )
  );

const canMove = or(moveBoxes(RIGHT), moveBoxes(LEFT));

// This ends, because every move makes the arrows shorter.
function* shortenArrows(boxes) {
  while (canMove(boxes)) {
    yield;
  }
}

const neighborsOf = ({ previous, next }) => [...previous, ...next];

// The boxes linked together are a component, and each component starts at the column 0.
const setComponent = (start) =>
  pipe(
    start,
    reachFrom(neighborsOf),
    all({ boxes: identity, first: pipe(pluck("column"), minOf) }),
    ({ boxes, first }) =>
      boxes.forEach((box) => {
        box.component = start.index;
        box.column -= first;
      })
  );

export const setColumns = tap(
  pipe(
    tap(forEach(visit)),
    tap(linkBoxes),
    tap(forEach(setFirstColumn)),
    tap(pipe(shortenArrows, Array.from)),
    forEach(unless(has("component"), setComponent))
  )
);
