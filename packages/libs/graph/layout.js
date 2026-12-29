import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  first,
  flatMap,
  forEach,
  get,
  identity,
  isEmpty,
  last,
  pick,
  map,
  pipe,
  pluck,
  reduce,
  switchCase,
  tap,
} from "riocuru";
import { setColumns } from "./columns.js";
import { measure, measureBold } from "./measure.js";
import { orderColumns } from "./order.js";
import { placeItems } from "./place.js";

// Computes the place of everything in the drawing: the boxes, the arrows and the frames.

export const BOX_FONT_SIZE = 16;
export const FRAME_FONT_SIZE = 20;
export const PADDING = 12;
export const HEAD_LENGTH = 10;
const BOX_HEIGHT = 56;
const FRAME_PADDING = 16;
const FRAME_TITLE_HEIGHT = 32;
const FRAME_GAP = 8;

// The space between two columns: more when the arrows go far up or down
const MIN_SPACE = 44;
const MAX_SPACE = 160;
const SLOPE = 6;

const maxOf = reduce((max, value) => Math.max(max, value), 0);
const minOf = reduce((min, value) => Math.min(min, value), Infinity);

const widthOf = ({ type, name }) =>
  Math.max(
    measureBold({ text: type, size: BOX_FONT_SIZE }),
    measure({ text: name, size: BOX_FONT_SIZE })
  ) +
  2 * PADDING;

const createBox = pipe(
  pick(["id", "type", "name"]),
  assign({
    width: widthOf,
    height: BOX_HEIGHT,
    arrows: () => [],
    previous: () => [],
    next: () => [],
    left: () => [],
    right: () => [],
  })
);

// Keeps the last value for each key
const uniqueBy = (keyOf) =>
  pipe(
    map((value) => [keyOf(value), value]),
    (entries) => new Map(entries),
    callProp("values"),
    Array.from
  );

const framesWithBoxes = pipe(
  map(
    assign({
      frames: pipe(get("frames"), filterOut(pipe(get("boxes"), isEmpty))),
    })
  ),
  filterOut(pipe(get("frames"), isEmpty))
);

const innerFrames = flatMap(get("frames"));

const createBoxes = pipe(
  innerFrames,
  callProp("entries"),
  Array.from,
  flatMap(([frame, { boxes }]) =>
    pipe(boxes, map(pipe(createBox, assign({ frame: () => frame }))))
  ),
  uniqueBy(get("id")),
  callProp("entries"),
  Array.from,
  map(([index, box]) => pipe(box, assign({ index: () => index })))
);

// Replaces the ids by the boxes. An arrow to an unknown box is not drawn.
const createArrows = ({ boxes, arrows }) =>
  pipe(
    boxes,
    map((box) => [box.id, box]),
    (entries) => new Map(entries),
    (byId) =>
      arrows.map(({ from, to }) => ({
        from: byId.get(from),
        to: byId.get(to),
      })),
    filter(and(get("from"), get("to"))),
    uniqueBy(({ from, to }) => JSON.stringify([from.id, to.id]))
  );

const isLoop = eq(get("from"), get("to"));

const addArrow = (arrow) => arrow.from.arrows.push(arrow);

const heightOfLinks = (item) =>
  maxOf(item.right.map(({ y }) => Math.abs(y - item.y)));

const spaceAfter = pipe(map(heightOfLinks), maxOf, (height) =>
  Math.min(MAX_SPACE, Math.max(MIN_SPACE, height / SLOPE))
);

// Gives its place to every column: { items, width, left }
const placeColumns = pipe(
  map(
    all({
      items: identity,
      width: pipe(pluck("width"), maxOf),
      space: spaceAfter,
    })
  ),
  tap(
    reduce(
      (left, column) => (column.left = left) + column.width + column.space,
      0
    )
  )
);

const setAbscissas = ({ items, left, width }) =>
  items.forEach((item) => {
    item.x = left + width / 2;
    item.columnLeft = left;
    item.columnRight = left + width;
  });

const leftOf = ({ x, width }) => x - width / 2;
const rightOf = ({ x, width }) => x + width / 2;

// The arrow is flat over the columns, and curved between them: it never goes over a box.
const setPoints = (arrow) => {
  arrow.points = createPoints(arrow);
};

const passColumn = ({ columnLeft, columnRight, y }) => [
  [columnLeft, y],
  [columnRight, y],
];

const createPoints = pipe(
  all({
    start: pipe(get("route"), first),
    end: pipe(get("route"), last),
    waypoints: pipe(get("route"), callProp("slice", 1, -1)),
    isBack: get("isBack"),
  }),
  assign({
    startSpace: switchCase(get("isBack"), HEAD_LENGTH, 0),
    endSpace: switchCase(get("isBack"), 0, HEAD_LENGTH),
  }),
  assign({
    points: ({ start, end, waypoints, startSpace, endSpace }) => [
      [rightOf(start), start.y],
      [start.columnRight + startSpace, start.y],
      ...waypoints.flatMap(passColumn),
      [end.columnLeft - endSpace, end.y],
      [leftOf(end), end.y],
    ],
  }),
  switchCase(
    get("isBack"),
    pipe(get("points"), callProp("toReversed")),
    get("points")
  )
);

const titleHeightOf = switchCase(
  pipe(get("title"), isEmpty),
  0,
  FRAME_TITLE_HEIGHT
);

const titleWidthOf = ({ title }) =>
  measureBold({ text: title, size: FRAME_FONT_SIZE }) + 2 * PADDING;

const bottomOf = ({ y, height }) => y + height / 2;

const moveDown = (distance) =>
  forEach((item) => {
    item.y += distance;
  });

// The inner frames are one under the other. `cursor.top` is the place of the next one.
const stackInnerFrame = (cursor) => (frame) => {
  pipe(frame, get("items"), moveDown(cursor.top + FRAME_PADDING));
  frame.top = cursor.top;
  frame.bottom =
    maxOf(frame.items.map(bottomOf)) + FRAME_PADDING + titleHeightOf(frame);
  cursor.top = frame.bottom + FRAME_GAP;
};

const stackFrame = (cursor) => (frame) => {
  frame.top = cursor.top;
  cursor.top += FRAME_GAP;
  frame.frames.forEach(stackInnerFrame(cursor));
  frame.bottom = cursor.top + titleHeightOf(frame);
  cursor.top = frame.bottom + FRAME_GAP;
};

const stackFrames = (frames) =>
  pipe({ top: 0 }, (cursor) => pipe(frames, forEach(stackFrame(cursor))));

// Around the content, and wide enough for the title
const setSides = ({ frame, lefts, rights, padding }) => {
  frame.left = minOf(lefts) - padding;
  frame.right = Math.max(
    maxOf(rights) + padding,
    frame.left + titleWidthOf(frame)
  );
};

const surroundBoxes = (frame) =>
  pipe(
    frame,
    get("items"),
    filterOut(get("isWaypoint")),
    all({
      frame: () => frame,
      lefts: map(leftOf),
      rights: map(rightOf),
      padding: FRAME_PADDING,
    }),
    setSides
  );

const surroundFrames = (frame) =>
  pipe(
    frame,
    get("frames"),
    tap(forEach(surroundBoxes)),
    all({
      frame: () => frame,
      lefts: pluck("left"),
      rights: pluck("right"),
      padding: FRAME_GAP,
    }),
    setSides
  );

const setItems = ({ frames, columns }) =>
  pipe(
    frames,
    innerFrames,
    forEach((frame, index) => {
      frame.items = pipe(
        columns,
        callProp("flat"),
        filter(eq(get("frame"), index))
      );
    })
  );

// { frames, arrows } => the same with their places
export const layout = pipe(
  assign({ frames: pipe(get("frames"), framesWithBoxes) }),
  assign({ boxes: pipe(get("frames"), createBoxes) }),
  assign({ arrows: createArrows }),
  assign({
    loops: pipe(get("arrows"), filter(isLoop), pluck("from")),
    arrows: pipe(get("arrows"), filterOut(isLoop)),
  }),
  tap(pipe(get("arrows"), forEach(addArrow))),
  tap(pipe(get("boxes"), setColumns)),
  assign({ columns: orderColumns }),
  tap(setItems),
  tap(pipe(get("frames"), innerFrames, forEach(placeItems))),
  tap(pipe(get("frames"), stackFrames)),
  tap(pipe(get("columns"), placeColumns, forEach(setAbscissas))),
  tap(pipe(get("arrows"), forEach(setPoints))),
  tap(pipe(get("frames"), forEach(surroundFrames)))
);
