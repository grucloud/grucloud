import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  all,
  and,
  callProp,
  eq,
  filter,
  first,
  flatMap,
  get,
  identity,
  last,
  lt,
  map,
  pipe,
} from "riocuru";
import { renderGraph } from "../graph.js";
import { layout } from "../layout.js";

const createBox = all({ id: identity, type: "EC2::Vpc", name: identity });

const createFrame = ({ title = "", ids }) => ({
  title,
  boxes: ids.map(createBox),
});

// "a-b" is an arrow from a to b
const createArrows = map(
  pipe(callProp("split", "-"), all({ from: first, to: last }))
);

const createGraph = ({ ids, links = [] }) => ({
  title: "Project test",
  subtitle: "Target Diagram",
  frames: [{ title: "Provider aws", frames: [createFrame({ ids })] }],
  arrows: createArrows(links),
});

const render = pipe(createGraph, renderGraph);
const place = pipe(createGraph, layout);

const columnsOf = pipe(
  get("boxes"),
  map(({ id, column }) => `${id}${column}`),
  callProp("join", " ")
);

const count = ({ svg, text }) => svg.split(text).length - 1;
const countArrows = (svg) => count({ svg, text: 'class="arrow"' });
const countBoxes = (svg) => count({ svg, text: 'class="box"' });

const sidesOf = ({ x, y, width, height }) => ({
  left: x - width / 2,
  right: x + width / 2,
  top: y - height / 2,
  bottom: y + height / 2,
});

const isOver = and(
  lt(get("0.left"), get("1.right")),
  lt(get("1.left"), get("0.right")),
  lt(get("0.top"), get("1.bottom")),
  lt(get("1.top"), get("0.bottom"))
);

const segmentsOf = ({ points }) =>
  pipe(
    points,
    callProp("slice", 1),
    map(([toX, toY], index) => ({
      left: Math.min(points[index][0], toX),
      right: Math.max(points[index][0], toX),
      top: Math.min(points[index][1], toY),
      bottom: Math.max(points[index][1], toY),
    }))
  );

const pairsOf = (values) =>
  values.flatMap((one, index) =>
    pipe(
      values,
      callProp("slice", index + 1),
      map((other) => [one, other])
    )
  );

// Always the same graph: every box has arrows to a few of the next ones
const createLarge = (size) => ({
  ids: Array.from({ length: size }, (_, index) => `box${index}`),
  links: Array.from(
    { length: size },
    (_, index) => `box${Math.floor(index / 2)}-box${(index * 7 + 3) % size}`
  ),
});

describe("graph", () => {
  it("draws the titles, the frames, the boxes and the arrows", function () {
    const svg = render({ ids: ["a", "b"], links: ["a-b"] });
    assert(svg.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<svg '));
    assert(svg.endsWith("</svg>\n"));
    assert.match(svg, />Project test</);
    assert.match(svg, />Target Diagram</);
    assert.match(svg, />Provider aws</);
    assert.match(svg, /<title>a -&gt; b<\/title>/);
    assert.equal(countBoxes(svg), 2);
    assert.equal(countArrows(svg), 1);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
  });
  it("draws a graph without anything", function () {
    const svg = renderGraph({ frames: [] });
    assert.match(svg, /<\/svg>/);
    assert.equal(countBoxes(svg), 0);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
  });
  it("does not draw the empty frames", function () {
    const svg = renderGraph({
      frames: [
        { title: "Provider empty", frames: [] },
        {
          title: "Provider k8s",
          frames: [
            createFrame({ title: "unused", ids: [] }),
            createFrame({ title: "default", ids: ["a"] }),
          ],
        },
      ],
    });
    assert.doesNotMatch(svg, /Provider empty|unused/);
    assert.match(svg, />Provider k8s</);
    assert.match(svg, />default</);
  });
  it("escapes the special characters", function () {
    const svg = render({ ids: ['<a> & "b"'] });
    assert.match(svg, />&lt;a&gt; &amp; &quot;b&quot;</);
  });
  it("ignores the arrows to unknown boxes, and draws the others once", function () {
    const svg = render({
      ids: ["a", "b"],
      links: ["a-b", "a-b", "a-unknown", "unknown-b"],
    });
    assert.equal(countArrows(svg), 1);
  });
  it("draws once the boxes with the same id", function () {
    const svg = render({ ids: ["a", "a"] });
    assert.equal(countBoxes(svg), 1);
  });
  it("draws an arrow from a box to itself", function () {
    const svg = render({ ids: ["a"], links: ["a-a"] });
    assert.match(svg, /<title>a -&gt; a<\/title>/);
    assert.equal(countArrows(svg), 1);
  });
  it("makes the frames wide enough for their titles", function () {
    const title = "Provider with a very very very very long name";
    const { frames } = layout({
      frames: [{ title, frames: [createFrame({ ids: ["a"] })] }],
      arrows: [],
    });
    const [{ left, right }] = frames;
    assert(right - left > 400);
  });
  it("makes the drawing wide enough for its title", function () {
    const svg = renderGraph({ title: "m".repeat(100), frames: [] });
    assert(Number(svg.match(/width="([\d.]+)"/)[1]) > 1900);
  });
  it("keeps the room for the characters that are not in Helvetica", function () {
    const [latin, chinese] = place({
      ids: ["aaaaaaaaaaaaaaa", "中".repeat(15)],
    }).boxes;
    assert(chinese.width > latin.width);
  });
});

describe("columns", () => {
  it("puts a box after the ones with an arrow to it", function () {
    const graph = place({ ids: ["c", "b", "a"], links: ["a-b", "b-c", "a-c"] });
    assert.equal(columnsOf(graph), "c2 b1 a0");
  });
  it("moves a box to the right, next to its neighbor", function () {
    const graph = place({
      ids: ["a", "b", "c", "d"],
      links: ["a-b", "b-c", "d-c"],
    });
    assert.equal(columnsOf(graph), "a0 b1 c2 d1");
  });
  it("moves a box together with the ones in its way", function () {
    const graph = place({
      ids: ["a", "b", "c", "x", "y", "z"],
      links: ["a-b", "b-c", "x-y", "y-c", "x-z", "z-c"],
    });
    assert.equal(columnsOf(graph), "a0 b1 c2 x0 y1 z1");
  });
  it("starts again at the left for the boxes that are not linked", function () {
    const graph = place({ ids: ["a", "b", "c", "d"], links: ["a-b", "c-d"] });
    assert.equal(columnsOf(graph), "a0 b1 c0 d1");
  });
  it("draws to the left the arrow that closes a loop", function () {
    const { arrows } = place({
      ids: ["a", "b", "c"],
      links: ["a-b", "b-c", "c-a"],
    });
    const directions = arrows.map(({ from, to, points }) => [
      `${from.id}-${to.id}`,
      Math.sign(last(points)[0] - points[0][0]),
    ]);
    assert.deepEqual(directions, [
      ["a-b", 1],
      ["b-c", 1],
      ["c-a", -1],
    ]);
  });
});

describe("places", () => {
  it("removes the crossings", function () {
    const { boxes } = place({
      ids: ["a", "b", "c", "x", "y", "z"],
      links: ["a-z", "b-y", "c-x"],
    });
    const heights = Object.fromEntries(boxes.map(({ id, y }) => [id, y]));
    assert.equal(heights.a, heights.z);
    assert.equal(heights.b, heights.y);
    assert.equal(heights.c, heights.x);
  });
  it("keeps apart the boxes, and the arrows away from them", function () {
    const { boxes, arrows } = place(createLarge(60));
    const sides = boxes.map(sidesOf);
    assert.equal(boxes.length, 60);
    assert.deepEqual(pipe(sides, pairsOf, filter(isOver)), []);
    const hidden = pipe(
      arrows,
      flatMap(segmentsOf),
      filter(eq(get("top"), get("bottom"))),
      flatMap((segment) => sides.map((side) => [segment, side])),
      filter(isOver)
    );
    assert.deepEqual(hidden, []);
  });
  it("puts the frames one under the other, around their boxes", function () {
    const { frames, boxes } = layout({
      frames: ["aws", "google"].map((title) => ({
        title,
        frames: [createFrame({ title: "default", ids: [title] })],
      })),
      arrows: createArrows(["google-aws"]),
    });
    const [aws, google] = frames;
    assert(aws.bottom < google.top);
    const isInside = and(
      lt(get("0.left"), get("1.left")),
      lt(get("1.right"), get("0.right")),
      lt(get("0.top"), get("1.top")),
      lt(get("1.bottom"), get("0.bottom"))
    );
    const nested = boxes.flatMap((box) => [
      [frames[box.frame], frames[box.frame].frames[0]],
      [frames[box.frame].frames[0], sidesOf(box)],
    ]);
    assert.deepEqual(nested.map(isInside), [true, true, true, true]);
  });
  it("draws the same graph twice in the same way", function () {
    const large = createLarge(40);
    assert.equal(render(large), render(large));
  });
});
