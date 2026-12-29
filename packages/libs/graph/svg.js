import {
  all,
  append,
  assign,
  callProp,
  eq,
  first,
  get,
  identity,
  last,
  map,
  pipe,
  pluck,
  prepend,
  reduce,
  switchCase,
} from "riocuru";
import { measureBold } from "./measure.js";
import {
  BOX_FONT_SIZE,
  FRAME_FONT_SIZE,
  HEAD_LENGTH,
  PADDING,
} from "./layout.js";

// Draws what layout has placed.

const MARGIN = 16;
const HEADER_HEIGHT = 72;
const TITLE_FONT_SIZE = 22;
const HEAD_WIDTH = 7;

const COLORS = {
  background: "#fafafa",
  frame: "#f5f5f5",
  innerFrame: "#eeeeee",
  box: "#e5e5e5",
  border: "#dddddd",
  arrow: "#707070",
  text: "#383838",
  title: "#707070",
};

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

const escapeXml = callProp("replace", /[&<>"]/g, (character) =>
  pipe(ENTITIES, get([character]))
);

const round = (value) => Math.round(value * 100) / 100;

const formatAttributes = pipe(
  Object.entries,
  map(([name, value]) => ` ${name}="${value}"`),
  callProp("join", "")
);

const element = ({ tag, attributes = {}, children = [] }) =>
  `<${tag}${formatAttributes(attributes)}>${children.join("\n")}</${tag}>`;

const drawTooltip = (text) =>
  element({ tag: "title", children: [escapeXml(text)] });

const drawText = ({ text, x, y, size, color, weight = "bold" }) =>
  element({
    tag: "text",
    attributes: {
      x: round(x),
      y: round(y),
      "font-size": size,
      "font-weight": weight,
      fill: color,
    },
    children: [escapeXml(text)],
  });

const drawTitle = ({ text, left, right, y, size, color }) =>
  drawText({
    text,
    x: (left + right - measureBold({ text, size })) / 2,
    y,
    size,
    color,
  });

const drawRectangle = ({ left, top, right, bottom, fill, stroke = fill }) =>
  element({
    tag: "rect",
    attributes: {
      x: round(left),
      y: round(top),
      width: round(right - left),
      height: round(bottom - top),
      fill,
      stroke,
    },
  });

const drawFrame =
  (fill) =>
  ({ title, left, top, right, bottom }) =>
    element({
      tag: "g",
      attributes: { class: "frame" },
      children: [
        drawRectangle({ left, top, right, bottom, fill }),
        drawText({
          text: title,
          x: left + PADDING,
          y: bottom - PADDING,
          size: FRAME_FONT_SIZE,
          color: COLORS.title,
        }),
      ],
    });

const drawOuterFrame = drawFrame(COLORS.frame);
const drawInnerFrame = drawFrame(COLORS.innerFrame);

const drawFrames = (frame) => [
  drawOuterFrame(frame),
  ...frame.frames.map(drawInnerFrame),
];

const drawBox = ({ id, type, name, x, y, width, height }) =>
  element({
    tag: "g",
    attributes: { class: "box" },
    children: [
      drawTooltip(id),
      drawRectangle({
        left: x - width / 2,
        top: y - height / 2,
        right: x + width / 2,
        bottom: y + height / 2,
        fill: COLORS.box,
        stroke: COLORS.border,
      }),
      drawText({
        text: type,
        x: x - width / 2 + PADDING,
        y: y - 6,
        size: BOX_FONT_SIZE,
        color: COLORS.title,
      }),
      drawText({
        text: name,
        x: x - width / 2 + PADDING,
        y: y + 16,
        size: BOX_FONT_SIZE,
        color: COLORS.text,
        weight: "normal",
      }),
    ],
  });

const formatPoints = pipe(
  map(([x, y]) => `${round(x)},${round(y)}`),
  callProp("join", " ")
);

const middleOf = ([[fromX], [toX]]) => (fromX + toX) / 2;

// Leaves and arrives flat
const drawCurve = pipe(
  all({ x: middleOf, ends: identity }),
  ({ x, ends: [[, fromY], [toX, toY]] }) => [
    [x, fromY],
    [x, toY],
    [toX, toY],
  ],
  formatPoints,
  prepend("C")
);

const drawLine = pipe(callProp("slice", 1), formatPoints, prepend("L"));

const isFlat = eq(
  ([[, fromY]]) => round(fromY),
  ([, [, toY]]) => round(toY)
);

const pairsOf = (points) =>
  pipe(
    points,
    callProp("slice", 1),
    map((point, index) => [points[index], point])
  );

const drawSegments = pipe(
  pairsOf,
  map(switchCase(isFlat, drawLine, drawCurve)),
  callProp("join", "")
);

const directionOf = ([[fromX], [toX]]) => Math.sign(toX - fromX);

// Where the head of the arrow starts, just before its last point
const baseOf = (points) =>
  pipe(points, last, ([x, y]) => [
    x - directionOf(points.slice(-2)) * HEAD_LENGTH,
    y,
  ]);

const headOf = (points) =>
  pipe(points, baseOf, ([x, y]) => [
    last(points),
    [x, y - HEAD_WIDTH / 2],
    [x, y + HEAD_WIDTH / 2],
  ]);

const drawLinkWith = ({ title, path, head }) =>
  element({
    tag: "g",
    attributes: { class: "arrow" },
    children: [
      drawTooltip(title),
      element({
        tag: "path",
        attributes: { d: path, fill: "none", stroke: COLORS.arrow },
      }),
      element({
        tag: "polygon",
        attributes: { points: formatPoints(head), fill: COLORS.arrow },
      }),
    ],
  });

const drawArrow = pipe(
  all({
    title: ({ from, to }) => `${from.id} -> ${to.id}`,
    head: pipe(get("points"), headOf),
    path: pipe(
      get("points"),
      (points) => [...points.slice(0, -1), baseOf(points)],
      (points) => `M${formatPoints([first(points)])}${drawSegments(points)}`
    ),
  }),
  drawLinkWith
);

const LOOP_HEIGHT = 10;
const LOOP_WIDTH = 24;

// An arrow from a box to itself, on its right side
const loopOf = ({ id, right, y }) => ({
  title: `${id} -> ${id}`,
  head: [
    [right, y - LOOP_HEIGHT],
    [right + HEAD_LENGTH, y - LOOP_HEIGHT - HEAD_WIDTH / 2],
    [right + HEAD_LENGTH, y - LOOP_HEIGHT + HEAD_WIDTH / 2],
  ],
  path: `M${formatPoints([[right, y + LOOP_HEIGHT]])}C${formatPoints([
    [right + LOOP_WIDTH, y + LOOP_HEIGHT],
    [right + LOOP_WIDTH, y - LOOP_HEIGHT],
    [right + HEAD_LENGTH, y - LOOP_HEIGHT],
  ])}`,
});

const drawLoop = pipe(
  assign({ right: ({ x, width }) => x + width / 2 }),
  loopOf,
  drawLinkWith
);

const drawHeader = ({ title, subtitle, left, right }) => [
  drawTitle({
    text: title,
    left,
    right,
    y: 32 - HEADER_HEIGHT,
    size: TITLE_FONT_SIZE,
    color: COLORS.text,
  }),
  drawTitle({
    text: subtitle,
    left,
    right,
    y: 58 - HEADER_HEIGHT,
    size: BOX_FONT_SIZE,
    color: COLORS.title,
  }),
];

const maxOf = reduce((max, value) => Math.max(max, value), 0);
const minOf = reduce((min, value) => Math.min(min, value), 0);

// The place of the whole drawing, header included
const setSize = pipe(
  assign({
    left: pipe(get("frames"), pluck("left"), minOf),
    right: pipe(get("frames"), pluck("right"), maxOf),
    bottom: pipe(get("frames"), pluck("bottom"), maxOf),
    titleWidth: pipe(
      all({ text: get("title"), size: TITLE_FONT_SIZE }),
      measureBold
    ),
  }),
  assign({
    right: ({ left, right, titleWidth }) => Math.max(right, left + titleWidth),
  })
);

const drawSvg = ({ frames, boxes, arrows, loops, ...header }) =>
  pipe(
    header,
    all({
      left: ({ left }) => left - MARGIN,
      top: -HEADER_HEIGHT,
      right: ({ right }) => right + MARGIN,
      bottom: ({ bottom }) => bottom + MARGIN,
    }),
    ({ left, top, right, bottom }) => ({
      tag: "svg",
      attributes: {
        xmlns: "http://www.w3.org/2000/svg",
        width: round(right - left),
        height: round(bottom - top),
        viewBox: `${round(left)} ${top} ${round(right - left)} ${round(
          bottom - top
        )}`,
        "font-family": "Helvetica, Arial, sans-serif",
      },
      children: [
        drawRectangle({ left, top, right, bottom, fill: COLORS.background }),
        ...drawHeader(header),
        ...frames.flatMap(drawFrames),
        ...arrows.map(drawArrow),
        ...loops.map(drawLoop),
        ...boxes.map(drawBox),
      ],
    }),
    element,
    prepend('<?xml version="1.0" encoding="UTF-8"?>\n'),
    append("\n")
  );

export const toSvg = pipe(setSize, drawSvg);
