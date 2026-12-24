import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { PassThrough } from "node:stream";
import { before, beforeEach, describe, it } from "node:test";
import { promisify } from "node:util";
import {
  all,
  append,
  callProp,
  forEach,
  identity,
  map,
  objOf,
  pipe,
} from "riocuru";
import { createSpinnies } from "../spinnies.js";

const HIDE = "\x1b[?25l";
const SHOW = "\x1b[?25h";
const CLEAR = "\x1b[J";

// An animation frame: each line erases the rest of the previous one, then the cursor goes back up.
const frame = (...lines) =>
  pipe(
    [...lines.map(append("\x1b[K\n")), CLEAR, ...lines.map(() => "\x1b[A")],
    callProp("join", "")
  );

const last = (...lines) =>
  pipe([CLEAR, ...lines.map(append("\n")), SHOW], callProp("join", ""));

// A stream that keeps what is written to it
const createTerminal = ({ colorDepth = 1, isTTY = true, columns = 20 }) =>
  Object.create(new PassThrough({ encoding: "utf8" }), {
    isTTY: { value: isTTY },
    columns: { value: columns },
    getColorDepth: { value: () => colorDepth },
  });

const runStep =
  ({ stream, tick, spinnies }) =>
  ({ run, expected }) => {
    run({ ...spinnies, tick });
    assert.equal(stream.read() ?? "", expected);
  };

const runSteps = ({ steps, tick, ...options }) =>
  pipe(
    options,
    createTerminal,
    all({
      stream: identity,
      spinnies: pipe(objOf("stream"), createSpinnies),
      tick: () => tick,
    }),
    (context) => pipe(steps, forEach(runStep(context)))
  );

const testCases = forEach(({ name, ...options }) =>
  it(name, ({ mock }) =>
    runSteps({ ...options, tick: (ms) => mock.timers.tick(ms) })
  )
);

const listenerCounts = () =>
  pipe(
    ["exit", "SIGINT", "SIGTERM", "SIGHUP"],
    map((name) => process.listenerCount(name))
  );

const initialCounts = listenerCounts();

describe("createSpinnies", () => {
  before(() => {
    delete process.env.CI;
    delete process.env.FORCE_COLOR;
    delete process.env.NO_COLOR;
  });

  beforeEach(({ mock }) => mock.timers.enable({ apis: ["setInterval"] }));

  testCases([
    {
      name: "draws the spinners until the last one ends",
      steps: [
        {
          run: ({ add }) => {
            add({ name: "a", text: "A 0/1", color: "yellow" });
            add({ name: "b", text: "B", color: "yellow", indent: 2 });
          },
          expected: HIDE,
        },
        { run: ({ tick }) => tick(300), expected: frame("⠋ A 0/1", "  ⠋ B") },
        {
          run: ({ update, succeed, tick }) => {
            update({ name: "a", text: "A 1/1" });
            succeed({ name: "b" });
            tick(300);
          },
          expected: frame("⠙ A 1/1", "  ✓ B"),
        },
        {
          run: ({ fail }) => fail({ name: "a", text: "A failed" }),
          expected: last("✖ A failed", "  ✓ B"),
        },
        { run: ({ tick }) => tick(300), expected: "" },
      ],
    },
    {
      name: "a name can be used again after the last spinner has ended",
      steps: [
        {
          run: ({ add, succeed, get }) => {
            add({ name: "a", text: "A" });
            assert.equal(get("a").text, "A");
            succeed({ name: "a" });
            assert.equal(get("a"), undefined);
          },
          expected: `${HIDE}${last("✓ A")}`,
        },
        {
          run: ({ add, stopAll }) => {
            add({ name: "a", text: "again" });
            stopAll();
          },
          expected: `${HIDE}${last("again")}`,
        },
      ],
    },
    {
      name: "frequent changes don't delay the next frame",
      steps: [
        {
          run: ({ add, update, tick }) => {
            add({ name: "a", text: "1" });
            tick(200);
            update({ name: "a", text: "2" });
            tick(100);
          },
          expected: `${HIDE}${frame("⠋ 2")}`,
        },
        { run: ({ stopAll }) => stopAll(), expected: last("2") },
      ],
    },
    {
      name: "breaks the long lines during the animation, not at the end",
      columns: 8,
      steps: [
        {
          run: ({ add, tick }) => {
            add({ name: "a", text: "abcdefghijklm\nn\n" });
            tick(300);
          },
          expected: `${HIDE}${frame("⠋ abcde", "fghijkl", "m", "n", "")}`,
        },
        {
          run: ({ stopAll }) => stopAll(),
          expected: last("abcdefghijklm", "n", ""),
        },
      ],
    },
    {
      name: "a terminal without a known width",
      columns: 0,
      steps: [
        {
          run: ({ add, tick }) => {
            add({ name: "a", text: "x".repeat(100) });
            tick(300);
          },
          expected: `${HIDE}${frame(`⠋ ${"x".repeat(92)}`, "x".repeat(8))}`,
        },
        { run: ({ stopAll }) => stopAll(), expected: last("x".repeat(100)) },
      ],
    },
    {
      name: "remove",
      steps: [
        {
          run: ({ add, remove, tick }) => {
            add({ name: "a", text: "A" });
            remove("a");
            tick(300);
          },
          expected: `${HIDE}${frame()}`,
        },
        { run: ({ stopAll }) => stopAll(), expected: last() },
      ],
    },
    {
      name: "stopAll without a spinner",
      steps: [{ run: ({ stopAll }) => stopAll(), expected: "" }],
    },
    {
      name: "listens to the process only during the animation",
      steps: [
        {
          run: ({ add }) => {
            add({ name: "a", text: "A" });
            assert.deepEqual(
              listenerCounts(),
              initialCounts.map((count) => count + 1)
            );
          },
          expected: HIDE,
        },
        {
          run: ({ stopAll }) => {
            stopAll();
            assert.deepEqual(listenerCounts(), initialCounts);
          },
          expected: last("A"),
        },
      ],
    },
    {
      name: "a change of an unknown spinner",
      steps: [
        {
          run: ({ succeed }) =>
            assert.throws(() => succeed({ name: "a" }), /no spinner.* a$/),
          expected: "",
        },
      ],
    },
    {
      name: "colors",
      colorDepth: 4,
      steps: [
        {
          run: ({ add, tick }) => {
            add({ name: "a", text: "A", color: "yellow" });
            add({ name: "b", text: "B" });
            add({ name: "c", text: "C" });
            tick(300);
          },
          expected: `${HIDE}${frame(
            "\x1b[92m⠋ \x1b[39m\x1b[33mA\x1b[39m",
            "\x1b[92m⠋ \x1b[39mB",
            "\x1b[92m⠋ \x1b[39mC"
          )}`,
        },
        {
          run: ({ succeed, fail, stopAll }) => {
            succeed({ name: "b" });
            fail({ name: "c" });
            stopAll();
          },
          expected: last(
            "\x1b[90mA\x1b[39m",
            "\x1b[32m✓ \x1b[39m\x1b[32mB\x1b[39m",
            "\x1b[31m✖ \x1b[39m\x1b[31mC\x1b[39m"
          ),
        },
      ],
    },
    {
      name: "without a terminal, writes the text of every spinner at each change",
      isTTY: false,
      steps: [
        {
          run: ({ add }) => add({ name: "a", text: "A" }),
          expected: "- A\n",
        },
        {
          run: ({ add }) => add({ name: "b", text: "B" }),
          expected: "- A\n- B\n",
        },
        {
          run: ({ succeed }) => succeed({ name: "a", text: "done" }),
          expected: "- done\n- B\n",
        },
        {
          run: ({ stopAll, get }) => {
            stopAll();
            assert.equal(get("a"), undefined);
          },
          expected: "",
        },
      ],
    },
  ]);
});

// Adds a spinner in another process, then runs the code.
const spin = (code) =>
  promisify(execFile)(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `import { createSpinnies } from "${new URL(
        "../spinnies.js",
        import.meta.url
      )}";
      process.stderr.isTTY = true;
      createSpinnies().add({ name: "a", text: "A" });
      ${code}`,
    ],
    { env: {} }
  );

const stopped = `${HIDE}${last("\x1b[90mA\x1b[39m")}`;

describe("the cursor is shown again", () => {
  it("after a signal", () =>
    assert.rejects(spin('process.kill(process.pid, "SIGINT")'), {
      code: 130,
      stderr: stopped,
    }));

  it("after process.exit", () =>
    assert.rejects(spin("process.exit(3)"), { code: 3, stderr: stopped }));
});
