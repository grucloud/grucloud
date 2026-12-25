import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { before, beforeEach, describe, it } from "node:test";
import { promisify } from "node:util";
import {
  all,
  append,
  applyTo,
  assign,
  callProp,
  forEach,
  get,
  identity,
  map,
  noop,
  objOf,
  pipe,
  pluck,
  tap,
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
const createTerminal = ({ colorDepth = 1, isTTY = true, columns = 20, rows }) =>
  Object.create(new PassThrough({ encoding: "utf8" }), {
    isTTY: { value: isTTY },
    columns: { value: columns },
    rows: { value: rows },
    getColorDepth: { value: () => colorDepth },
  });

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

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

const startSpinners = ({ spinnies }) =>
  pipe(
    [
      () => spinnies.add({ name: "waiting", text: "waiting" }),
      () => spinnies.add({ name: "a", text: "A 0/1" }),
      () => spinnies.update({ name: "a", text: "A 0/1" }),
      () => spinnies.add({ name: "done", text: "done" }),
      () => spinnies.succeed({ name: "done" }),
    ],
    forEach(applyTo())
  );

const assertElapsed = ({ mock, seconds, expected }) =>
  pipe(
    { columns: 40 },
    createTerminal,
    all({
      stream: identity,
      spinnies: pipe(objOf("stream"), createSpinnies),
      now: () => mock.method(Date, "now", () => 0).mock,
    }),
    tap(() => mock.timers.enable({ apis: ["setInterval"] })),
    tap(startSpinners),
    tap(({ now }) => now.mockImplementation(() => seconds * 1000)),
    // The time does not start again with another update.
    tap(({ spinnies }) => spinnies.update({ name: "a", text: "A 1/2" })),
    tap(() => mock.timers.tick(300)),
    tap(
      pipe(
        get("stream"),
        callProp("read"),
        assertEqual(`${HIDE}${frame("⠋ waiting", `⠋ ${expected}`, "✓ done")}`)
      )
    ),
    tap(({ spinnies }) => spinnies.stopAll()),
    ({ stream }) =>
      assert.equal(stream.read(), last("waiting", "A 1/2", "✓ done"))
  );

describe("elapsed time", () => {
  before(() => {
    delete process.env.CI;
  });

  pipe(
    [
      { seconds: 29, expected: "A 1/2" },
      { seconds: 30, expected: "A 1/2 (30s)" },
      { seconds: 100, expected: "A 1/2 (1m 40s)" },
      { seconds: 3900, expected: "A 1/2 (1h 5m)" },
    ],
    forEach(({ seconds, expected }) =>
      it(`${seconds} seconds: ${expected}`, ({ mock }) =>
        assertElapsed({ mock, seconds, expected }))
    )
  );
});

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
      name: "keeps the most useful lines, in their order, when the screen is too small",
      columns: 30,
      rows: 5,
      steps: [
        {
          run: ({ add, tick }) => {
            pipe(
              ["a", "b", "c", "d"],
              forEach((name) => add({ name, text: name }))
            );
            tick(300);
          },
          expected: `${HIDE}${frame("⠋ a", "⠋ b", "⠋ c", "⠋ d")}`,
        },
        {
          run: ({ add, tick }) => {
            add({ name: "e", text: "e" });
            tick(300);
          },
          expected: frame("⠙ a", "⠙ b", "⠙ c", "… 2 more: 2 waiting"),
        },
        {
          run: ({ update, succeed, fail, tick }) => {
            succeed({ name: "a" });
            fail({ name: "c" });
            update({ name: "e", text: "e" });
            tick(300);
          },
          expected: frame("⠹ b", "✖ c", "⠹ e", "… 2 more: 1 waiting, 1 done"),
        },
        {
          run: ({ stopAll }) => stopAll(),
          expected: last("✓ a", "b", "✖ c", "d", "e"),
        },
      ],
    },
    {
      name: "keeps the lines above which tell what a line belongs to",
      columns: 40,
      rows: 7,
      steps: [
        {
          run: ({ add, update, tick }) => {
            pipe(
              ["a", "b", "c"],
              forEach((name) => {
                add({ name, text: name });
                add({ name: `${name}1`, text: "Listing", indent: 2 });
                update({ name: `${name}1` });
              })
            );
            add({ name: "c2", text: "Type", indent: 4 });
            update({ name: "c2" });
            tick(300);
          },
          expected: `${HIDE}${frame(
            "⠋ a",
            "  ⠋ Listing",
            "⠋ b",
            "  ⠋ Listing",
            "⠋ c",
            "… 2 more: 2 running"
          )}`,
        },
        {
          run: ({ succeed, tick }) => {
            pipe(
              ["a", "a1", "b1"],
              forEach((name) => succeed({ name }))
            );
            tick(300);
          },
          expected: frame(
            "✓ a",
            "⠙ b",
            "⠙ c",
            "  ⠙ Listing",
            "    ⠙ Type",
            "… 2 more: 2 done"
          ),
        },
        {
          run: ({ stopAll }) => stopAll(),
          expected: last(
            "✓ a",
            "  ✓ Listing",
            "b",
            "  ✓ Listing",
            "c",
            "  Listing",
            "    Type"
          ),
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

// A keyboard which remembers its modes
const createKeyboard = ({ modes }) =>
  Object.create(new EventEmitter(), {
    isTTY: { value: true },
    setRawMode: { value: (mode) => modes.push(mode) },
    resume: { value: noop },
    pause: { value: noop },
  });

const KEY = {
  up: "\x1b[A",
  down: "\x1b[B",
  pageUp: "\x1b[5~",
  pageDown: "\x1b[6~",
  escape: "\x1b",
};

const addSpinners = ({ names, spinnies }) =>
  pipe(
    names,
    forEach((name) => spinnies.add({ name, text: name }))
  );

// Draws the spinners once, on 5 rows: up to 3 of them and the status line, or 4.
const createKeyboardTest = ({ mock, names }) =>
  pipe(
    { names, tick: () => mock.timers.tick(300) },
    assign({
      stream: pipe(() => ({ columns: 60, rows: 5 }), createTerminal),
      modes: () => [],
    }),
    assign({ input: createKeyboard }),
    assign({ spinnies: createSpinnies }),
    tap(() => mock.timers.enable({ apis: ["setInterval"] })),
    tap(addSpinners),
    tap(callProp("tick")),
    tap(({ stream }) => stream.read())
  );

const names = ["a", "b", "c", "d", "e", "f"];

const position = append(" of 6 (↑↓, esc to stop scrolling)");

const firstPage = ["* a", "* b", "* c", position("1-3")];
const bestLines = ["* a", "* b", "* c", "… 3 more: 3 waiting (↑↓ to scroll)"];
const lastPage = ["* d", "* e", "* f", position("4-6")];

const readFrame = pipe(
  callProp("read"),
  String,
  callProp("replace", /[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]/g, "*")
);

const press =
  ({ input, stream }) =>
  ({ keys, expected }) =>
    pipe(
      stream,
      tap(() => input.emit("data", keys)),
      readFrame,
      assertEqual(expected)
    );

const keyboardSteps = [
  { keys: KEY.down, expected: frame(...firstPage) },
  { keys: KEY.down, expected: frame("* b", "* c", "* d", position("2-4")) },
  { keys: KEY.pageDown, expected: frame(...lastPage) },
  { keys: KEY.down, expected: frame(...lastPage) },
  { keys: KEY.pageUp, expected: frame(...firstPage) },
  { keys: KEY.up, expected: frame(...firstPage) },
  {
    keys: KEY.escape,
    expected: frame(...bestLines),
  },
  { keys: KEY.up, expected: frame(...lastPage) },
  { keys: "x", expected: "null" },
];

const sendContinue = () => process.emit("SIGCONT");

const firstKeySteps = [
  { keys: KEY.pageDown, expected: frame(...firstPage) },
  { keys: KEY.escape, expected: frame(...bestLines) },
  { keys: KEY.pageUp, expected: frame(...lastPage) },
];

describe("scrolling", () => {
  before(() => {
    delete process.env.CI;
  });

  it("moves with the keys", ({ mock }) =>
    pipe(
      { mock, names },
      createKeyboardTest,
      tap((context) => pipe(keyboardSteps, forEach(press(context)))),
      tap(({ spinnies }) => spinnies.stopAll()),
      ({ stream }) => assert.equal(stream.read(), last(...names))
    ));

  it("the first page keys go to the first and the last page", ({ mock }) =>
    pipe(
      { mock, names },
      createKeyboardTest,
      tap((context) => pipe(firstKeySteps, forEach(press(context)))),
      ({ spinnies }) => spinnies.stopAll()
    ));

  it("restores the keyboard at the end", ({ mock }) =>
    pipe(
      { mock, names },
      createKeyboardTest,
      tap(sendContinue),
      tap(({ spinnies }) => spinnies.stopAll()),
      ({ input, modes }) => [
        modes,
        input.listenerCount("data"),
        process.listenerCount("SIGCONT"),
      ],
      (actual) => assert.deepEqual(actual, [[true, false, true, false], 0, 0])
    ));

  it("sends the signals of Ctrl+C and Ctrl+Z", ({ mock }) =>
    pipe(
      { mock, names },
      createKeyboardTest,
      assign({ kill: () => mock.method(process, "kill", () => true) }),
      tap(({ input }) => input.emit("data", "\x1a\x03")),
      tap(({ spinnies }) => spinnies.stopAll()),
      get("kill.mock.calls"),
      pluck("arguments"),
      (actual) =>
        assert.deepEqual(actual, [
          [0, "SIGTSTP"],
          [0, "SIGINT"],
        ])
    ));

  it("does not read the keys when all the lines fit on the screen", ({
    mock,
  }) =>
    pipe(
      { mock, names: ["a", "b", "c", "d"] },
      createKeyboardTest,
      tap(({ spinnies }) => spinnies.stopAll()),
      ({ modes }) => assert.deepEqual(modes, [])
    ));
});

// Adds a spinner in another process, then runs the code.
const spinWith = (options) => (code) =>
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
      createSpinnies(${options}).add({ name: "a", text: "A" });
      ${code}`,
    ],
    { env: {} }
  );

const spin = spinWith("{}");

const stopped = `${HIDE}${last("\x1b[90mA\x1b[39m")}`;

describe("the cursor is shown again", () => {
  it("after a signal", () =>
    assert.rejects(spin('process.kill(process.pid, "SIGINT")'), {
      code: 130,
      stderr: stopped,
    }));

  it("does not exit after a signal which is not in signals", () =>
    pipe(
      `process.once("SIGINT", () => process.exit());
      process.kill(process.pid, "SIGINT");`,
      spinWith("{ signals: [] }"),
      ({ stderr }) => assert.equal(stderr, stopped)
    ));

  it("after process.exit", () =>
    assert.rejects(spin("process.exit(3)"), { code: 3, stderr: stopped }));
});
