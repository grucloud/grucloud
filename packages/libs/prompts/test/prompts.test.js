import assert from "node:assert/strict";
import { PassThrough } from "node:stream";
import { describe, it } from "node:test";
import { stripVTControlCharacters } from "node:util";
import {
  assign,
  callProp,
  eq,
  first,
  forEach,
  get,
  identity,
  isEmpty,
  last,
  map,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { injectAnswers, prompt } from "../prompts.js";

const UP = "\x1b[A";
const DOWN = "\x1b[B";
const RIGHT = "\x1b[C";
const LEFT = "\x1b[D";
const END = "\x1b[F";
const HOME = "\x1b[H";
const DELETE = "\x1b[3~";
const PAGE_UP = "\x1b[5~";
const PAGE_DOWN = "\x1b[6~";
const BACKSPACE = "\x7f";
const ENTER = "\r";
const TAB = "\t";
const CTRL_A = "\x01";
const CTRL_C = "\x03";
const CTRL_E = "\x05";
const SHOW = "\x1b[?25h";
const BELL = "\x07";

const createStream = (properties) =>
  Object.create(new PassThrough({ encoding: "utf8" }), properties);

const createTerminal = ({ columns = 60, rows = 20, isTTY = true }) => ({
  stdin: createStream({
    isTTY: { value: isTTY },
    setRawMode: { value: identity },
  }),
  stdout: createStream({ columns: { value: columns }, rows: { value: rows } }),
});

// The last frame written on the terminal, without its colors and the moves of the cursor
const readFrame = pipe(
  get("stdout"),
  callProp("read"),
  callProp("split", "\r"),
  last,
  stripVTControlCharacters,
  callProp("split", "\n")
);

const type =
  ({ stdin }) =>
  (keys) =>
    stdin.emit("data", Buffer.from(keys));

const checkFrame = (terminal) => (expected) => {
  assert.deepEqual(readFrame(terminal), expected);
};

const checkStep =
  (terminal) =>
  ([keys, ...lines]) => {
    type(terminal)(keys);
    checkFrame(terminal)(lines);
  };

const startPrompt = ({ question, ...options }) =>
  pipe(
    options,
    createTerminal,
    assign({
      answer: (terminal) => ({ promise: prompt({ ...question, ...terminal }) }),
    })
  );

// Each step is [keys, ...the lines of the frame they give], and the first one has no key.
const testPrompt = ({ name, steps, answer, ...options }) =>
  it(name, () =>
    pipe(
      options,
      startPrompt,
      tap((terminal) => {
        steps.forEach(checkStep(terminal));
      }),
      get("answer.promise"),
      (actual) => {
        assert.deepEqual(actual, answer);
      }
    )
  );

const testPrompts = forEach(testPrompt);

const confirmQuestion = { type: "confirm", message: "Sure?" };

describe("confirm", () => {
  testPrompts([
    {
      name: "y",
      question: confirmQuestion,
      steps: [
        ["", "? Sure? › (y/N)"],
        ["x", BELL],
        ["y", "✔ Sure? … yes", ""],
      ],
      answer: true,
    },
    {
      name: "N",
      question: { ...confirmQuestion, initial: true },
      steps: [
        ["", "? Sure? › (Y/n)"],
        ["N", "✔ Sure? … no", ""],
      ],
      answer: false,
    },
    {
      name: "enter gives the initial value",
      question: { ...confirmQuestion, initial: true },
      steps: [["\n", "✔ Sure? … yes", ""]],
      answer: true,
    },
    {
      name: "no by default, without raw mode",
      question: confirmQuestion,
      isTTY: false,
      steps: [[ENTER, "✔ Sure? … no", ""]],
      answer: false,
    },
    {
      name: "ctrl+c gives undefined",
      question: confirmQuestion,
      steps: [[CTRL_C, "✖ Sure? … ", ""]],
      answer: undefined,
    },
  ]);

  it("the end of the input gives undefined", () =>
    pipe(
      { question: confirmQuestion },
      startPrompt,
      tap(({ stdin }) => stdin.end()),
      get("answer.promise"),
      (answer) => {
        assert.equal(answer, undefined);
      }
    ));

  it("escape gives undefined", () =>
    pipe(
      { question: confirmQuestion },
      startPrompt,
      tap((terminal) => type(terminal)("\x1b")),
      get("answer.promise"),
      (answer) => {
        assert.equal(answer, undefined);
      }
    ));
});

const textQuestion = { type: "text", message: "Name" };

describe("text", () => {
  testPrompts([
    {
      name: "edits the text",
      question: textQuestion,
      steps: [
        ["", "? Name › "],
        [BACKSPACE, BELL],
        [DELETE, BELL],
        [LEFT, BELL],
        [RIGHT, BELL],
        ["bcé🚀", "? Name › bcé🚀"],
        [BACKSPACE, "? Name › bcé"],
        [HOME, "? Name › bcé"],
        ["a", "? Name › abcé"],
        [RIGHT, "? Name › abcé"],
        [DELETE, "? Name › abé"],
        [LEFT, "? Name › abé"],
        ["-", "? Name › a-bé"],
        [END, "? Name › a-bé"],
        ["!", "? Name › a-bé!"],
        [CTRL_A, "? Name › a-bé!"],
        [CTRL_E, "? Name › a-bé!"],
        [UP, BELL],
        ["\x1bx", BELL],
        [ENTER, "✔ Name … a-bé!", ""],
      ],
      answer: "a-bé!",
    },
    {
      name: "enter gives the initial value",
      question: { ...textQuestion, initial: "vpc" },
      steps: [
        ["", "? Name › vpc"],
        ["a", "? Name › a"],
        [BACKSPACE, "? Name › vpc"],
        [ENTER, "✔ Name … vpc", ""],
      ],
      answer: "vpc",
    },
    {
      name: "tab edits the initial value",
      question: { ...textQuestion, initial: "vpc" },
      steps: [
        [TAB, "? Name › vpc"],
        ["1", "? Name › vpc1"],
        [TAB, BELL],
        [ENTER, "✔ Name … vpc1", ""],
      ],
      answer: "vpc1",
    },
    {
      name: "shows the error of validate until the next change",
      question: {
        ...textQuestion,
        validate: switchCase(isEmpty, "should not be empty", true),
      },
      steps: [
        [ENTER, "? Name › ", "› should not be empty"],
        ["a", "? Name › a"],
        [ENTER, "✔ Name … a", ""],
      ],
      answer: "a",
    },
    {
      name: "password",
      question: { type: "password", message: "Key" },
      steps: [
        ["s3🚀", "? Key › ***"],
        [ENTER, "✔ Key … ***", ""],
      ],
      answer: "s3🚀",
    },
  ]);
});

const choices = ["us-east-1", "us-east-2", "us-west-1", "eu-west-1"].map(
  (title, index) => ({ title, value: index })
);

const hint = "Type to filter. Return to submit.";

const selectQuestion = { type: "select", message: "Region", choices };

describe("select", () => {
  testPrompts([
    {
      name: "moves the active choice",
      question: { ...selectQuestion, hint: "Pick", initial: 1 },
      steps: [
        [
          UP,
          "? Region › Pick",
          "❯   us-east-1",
          "    us-east-2",
          "    us-west-1",
          "    eu-west-1",
        ],
        [
          UP,
          "? Region › Pick",
          "    us-east-1",
          "    us-east-2",
          "    us-west-1",
          "❯   eu-west-1",
        ],
        [
          DOWN,
          "? Region › Pick",
          "❯   us-east-1",
          "    us-east-2",
          "    us-west-1",
          "    eu-west-1",
        ],
        [
          DOWN,
          "? Region › Pick",
          "    us-east-1",
          "❯   us-east-2",
          "    us-west-1",
          "    eu-west-1",
        ],
        [
          END,
          "? Region › Pick",
          "    us-east-1",
          "    us-east-2",
          "    us-west-1",
          "❯   eu-west-1",
        ],
        [
          HOME,
          "? Region › Pick",
          "❯   us-east-1",
          "    us-east-2",
          "    us-west-1",
          "    eu-west-1",
        ],
        [ENTER, "✔ Region … us-east-1", ""],
      ],
      answer: 0,
    },
    {
      name: "filters the choices, and keeps the active one while it matches",
      question: { ...selectQuestion, initial: 3 },
      steps: [
        ["WEST", "? Region › WEST", "    us-west-1", "❯   eu-west-1"],
        [BACKSPACE, "? Region › WES", "    us-west-1", "❯   eu-west-1"],
        ["x", "? Region › WESx", "No match"],
        [DOWN, "? Region › WESx", "No match"],
        [ENTER, BELL],
        [BACKSPACE, "? Region › WES", "❯   us-west-1", "    eu-west-1"],
        [ENTER, "✔ Region … us-west-1", ""],
      ],
      answer: 2,
    },
    {
      name: "limit",
      question: { ...selectQuestion, limit: 2 },
      steps: [
        ["", `? Region › ${hint}`, "❯   us-east-1", "  ↓ us-east-2"],
        [BACKSPACE, BELL],
        [PAGE_DOWN, `? Region › ${hint}`, "  ↑ us-east-2", "❯ ↓ us-west-1"],
        [PAGE_DOWN, `? Region › ${hint}`, "  ↑ us-west-1", "❯   eu-west-1"],
        [PAGE_UP, `? Region › ${hint}`, "    us-east-1", "❯ ↓ us-east-2"],
        [PAGE_UP, `? Region › ${hint}`, "❯   us-east-1", "  ↓ us-east-2"],
        [ENTER, "✔ Region … us-east-1", ""],
      ],
      answer: 0,
    },
    {
      name: "a list longer than the terminal",
      question: selectQuestion,
      rows: 5,
      steps: [
        ["", `? Region › ${hint}`, "❯   us-east-1", "  ↓ us-east-2"],
        [ENTER, "✔ Region … us-east-1", ""],
      ],
      answer: 0,
    },
    {
      name: "descriptions, cut at the width of the terminal",
      question: {
        ...selectQuestion,
        hint: "Pick",
        choices: [
          { title: "aws", description: "aws", value: "aws" },
          { title: "gcp", description: "Google Cloud", value: "google" },
        ],
      },
      columns: 20,
      steps: [
        ["", "? Region › Pick", "❯   aws", "    gcp - Google Cl…"],
        [`g${ENTER}`, "✔ Region … gcp", ""],
      ],
      answer: "google",
    },
  ]);
});

const multiselectQuestion = {
  type: "multiselect",
  message: "Regions",
  choices,
};

describe("multiselect", () => {
  testPrompts([
    {
      name: "space selects, and the answer is in the order of the choices",
      question: { ...multiselectQuestion, hint: "Pick" },
      steps: [
        [
          END,
          "? Regions › Pick",
          "    ◯ us-east-1",
          "    ◯ us-east-2",
          "    ◯ us-west-1",
          "❯   ◯ eu-west-1",
        ],
        [
          " ",
          "? Regions › Pick",
          "    ◯ us-east-1",
          "    ◯ us-east-2",
          "    ◯ us-west-1",
          "❯   ◉ eu-west-1",
        ],
        ["east", "? Regions › east", "❯   ◯ us-east-1", "    ◯ us-east-2"],
        [" ", "? Regions › east", "❯   ◉ us-east-1", "    ◯ us-east-2"],
        [DOWN, "? Regions › east", "    ◉ us-east-1", "❯   ◯ us-east-2"],
        [" ", "? Regions › east", "    ◉ us-east-1", "❯   ◉ us-east-2"],
        [" ", "? Regions › east", "    ◉ us-east-1", "❯   ◯ us-east-2"],
        ["x", "? Regions › eastx", "No match"],
        [" ", BELL],
        [ENTER, "✔ Regions … us-east-1, eu-west-1", ""],
      ],
      answer: [0, 3],
    },
    {
      name: "choices selected from the start",
      question: {
        ...multiselectQuestion,
        choices: choices.map(assign({ selected: eq(get("value"), 2) })),
      },
      steps: [[ENTER, "✔ Regions … us-west-1", ""]],
      answer: [2],
    },
  ]);
});

// The end of what is written after the lines: the moves of the cursor
const cursorMoves = pipe(
  get("stdout"),
  callProp("read"),
  callProp("match", /(?:\x1b\[(?:A|\d+G|\?25h))+$/),
  first
);

const testCursor = ({ name, keys, moves, ...options }) =>
  it(name, () =>
    pipe(
      options,
      startPrompt,
      tap((terminal) => type(terminal)(keys)),
      tap((terminal) => {
        assert.equal(cursorMoves(terminal), moves);
      }),
      tap(({ stdin }) => stdin.end()),
      get("answer.promise")
    )
  );

const testCursors = forEach(testCursor);

const invalidQuestion = {
  type: "text",
  message: "Name",
  validate: () => "error",
};

describe("the cursor goes back to its place in the question", () => {
  testCursors([
    {
      name: "in a text",
      question: invalidQuestion,
      keys: `abc${LEFT}`,
      moves: `\x1b[12G${SHOW}`,
    },
    {
      name: "above the error",
      question: invalidQuestion,
      keys: `abc${ENTER}`,
      moves: `${UP}\x1b[13G${SHOW}`,
    },
    {
      name: "on the last line of a long text",
      question: invalidQuestion,
      columns: 10,
      keys: `abcdef${ENTER}`,
      moves: `${UP}\x1b[6G${SHOW}`,
    },
    {
      name: "without a known width",
      question: invalidQuestion,
      columns: 0,
      keys: `abc${ENTER}`,
      moves: `${UP}\x1b[13G${SHOW}`,
    },
    {
      name: "hidden in a list",
      question: { type: "select", message: "Region", choices },
      keys: "west",
      moves: `${UP}${UP}\x1b[16G`,
    },
  ]);

  it("a long question is erased from its first line", () =>
    pipe(
      { question: invalidQuestion, columns: 10 },
      startPrompt,
      tap((terminal) => type(terminal)("abcdef")),
      tap(({ stdout }) => stdout.read()),
      tap((terminal) => type(terminal)("g")),
      tap(({ stdout }) => {
        assert.match(stdout.read(), /^\x1b\[A\r\x1b\[J/);
      }),
      tap(({ stdin }) => stdin.end()),
      get("answer.promise")
    ));
});

describe("prompt", () => {
  it("unknown type", () => {
    assert.throws(
      () => prompt({ type: "date", message: "When" }),
      /no prompt of type date/
    );
  });

  it("without a message", () => {
    assert.throws(() => prompt({ type: "text" }), /needs a message/);
  });

  it("injectAnswers", () =>
    pipe(
      [1, 2, 3, 4],
      tap(() => {
        injectAnswers([false]);
        injectAnswers(["a"]);
      }),
      map(() => prompt({ type: "text", message: "Name", initial: "default" })),
      (answers) => {
        assert.deepEqual(answers, [false, "a", "default", "default"]);
      }
    ));
});
