import { emitKeypressEvents } from "node:readline";
import { styleText } from "node:util";
import {
  all,
  assign,
  callProp,
  eq,
  get,
  identity,
  isEmpty,
  last,
  lt,
  map,
  pipe,
  reduce,
  set,
  switchCase,
  tap,
  unless,
  when,
  join,
  split,
} from "riocuru";
import { toAction } from "./keys.js";
import { textWidth, truncate } from "./width.js";

// Runs a prompt in the terminal: { init, actions, render, summarize, toAnswer }
// init(question) gives a state, actions[name](text) and set("status") turn it into the next one, and
// render(state) gives { before, after, below, hasCursor }: the text on both sides of the cursor, and the lines below.

const HIDE_CURSOR = "\x1b[?25l";
const SHOW_CURSOR = "\x1b[?25h";
const CLEAR_BELOW = "\x1b[J";
const BELL = "\x07";
// The time to tell the escape key from the start of an escape sequence
const ESCAPE_CODE_TIMEOUT = 50;

const SYMBOLS = {
  asking: { color: "cyan", symbol: "?", delimiter: "›" },
  submitted: { color: "green", symbol: "✔", delimiter: "…" },
  cancelled: { color: "red", symbol: "✖", delimiter: "…" },
};

// 0 and undefined are not a size.
const sizeOf = (field) => pipe(get(field), unless(lt(0), Infinity));

const splitLines = split("\n");

const lineCount = ({ columns }) =>
  pipe(
    splitLines,
    map((line) => Math.max(1, Math.ceil(textWidth(line) / columns))),
    reduce((total, count) => total + count, 0)
  );

const lastColumn = ({ columns }) =>
  pipe(splitLines, last, textWidth, (width) =>
    Math.min(width, ((width - 1) % columns) + 1)
  );

const up = (count) => "\x1b[A".repeat(count);
const toColumn = (column) => `\x1b[${column + 1}G`;

const gray = (text) => styleText("gray", text);

const headerOf = ({ message, status }) =>
  pipe(
    SYMBOLS,
    get([status]),
    all([
      ({ color, symbol }) => styleText(color, symbol),
      () => styleText("bold", message),
      pipe(get("delimiter"), gray),
      "",
    ]),
    join(" ")
  );

// Writes the question and the lines below, then goes back to the place of the cursor in the question.
const askingFrame = ({ prompt, state, message, columns }) =>
  pipe(
    state,
    prompt.render,
    ({ before, after = "", below = [], hasCursor }) => ({
      start: `${headerOf({ message, status: "asking" })}${before}`,
      after,
      below: below.map(truncate(columns)),
      cursor: pipe(hasCursor, switchCase(identity, SHOW_CURSOR, "")),
    }),
    assign({
      text: pipe(
        ({ start, after, below }) => [`${start}${after}`, ...below],
        join("\n")
      ),
      row: pipe(get("start"), lineCount({ columns })),
      column: pipe(get("start"), lastColumn({ columns })),
    }),
    assign({ rows: pipe(get("text"), lineCount({ columns })) }),
    ({ text, cursor, row, rows, column }) => ({
      row,
      output: `${HIDE_CURSOR}${text}${up(rows - row)}${toColumn(
        column
      )}${cursor}`,
    })
  );

const summaryOf = ({ prompt, state }) =>
  pipe(state, switchCase(eq(get("status"), "submitted"), prompt.summarize, ""));

const lastFrame = ({ prompt, state, message }) => ({
  row: 1,
  output: `${headerOf({ message, status: state.status })}${summaryOf({
    prompt,
    state,
  })}\n${SHOW_CURSOR}`,
});

const frameOf = switchCase(get("state.status"), lastFrame, askingFrame);

const write =
  ({ stdout }) =>
  (text) =>
    stdout.write(text);

// The state shared by the operations: { stdin, stdout, prompt, message, state, row, resolve }
// `row` is the one of the cursor, from the first line of the question.
const draw = (session) =>
  pipe(
    session,
    assign({ columns: pipe(get("stdout"), sizeOf("columns")) }),
    frameOf,
    tap(({ output }) =>
      write(session)(`${up(session.row - 1)}\r${CLEAR_BELOW}${output}`)
    ),
    ({ row }) => {
      session.row = row;
    }
  );

const setRawMode = (isRaw) =>
  tap.if(get("isTTY"), callProp("setRawMode", isRaw));

const close = (session) => {
  session.stdin.removeListener("keypress", session.onKey);
  session.stdin.removeListener("end", session.onEnd);
  pipe(session, get("stdin"), setRawMode(false), callProp("pause"));
  session.resolve(session.state);
};

const update = (session) => (state) => {
  session.state = state;
  draw(session);
  pipe(session, tap.if(get("state.status"), close));
};

const cancel = (session) =>
  pipe(session, get("state"), set("status", "cancelled"), update(session));

const ringBell = (session) => write(session)(BELL);

const actionOf = ({ prompt, name, text }) =>
  prompt.actions[name]?.(text) ?? identity;

// A key without effect rings the bell.
const act =
  ({ session, text }) =>
  (name) =>
    pipe(
      session,
      get("state"),
      actionOf({ prompt: session.prompt, name, text }),
      switchCase(eq(session.state), () => ringBell(session), update(session))
    );

const press = (session) => (key) =>
  pipe(
    key,
    toAction,
    switchCase(
      eq("cancel"),
      () => cancel(session),
      act({ session, text: key.sequence })
    )
  );

const open = (session) => {
  session.onKey = (...[, key]) => press(session)(key);
  session.onEnd = () => cancel(session);
  emitKeypressEvents(session.stdin, {
    escapeCodeTimeout: ESCAPE_CODE_TIMEOUT,
  });
  session.stdin.on("keypress", session.onKey);
  session.stdin.once("end", session.onEnd);
  pipe(session, get("stdin"), setRawMode(true), callProp("resume"));
  draw(session);
};

// Resolves to the last state, whose status is "submitted" or "cancelled".
export const runPrompt = ({ prompt, stdin, stdout, message, ...question }) =>
  new Promise((resolve) =>
    open({
      prompt,
      stdin,
      stdout,
      message,
      resolve,
      row: 1,
      state: prompt.init({ ...question, rows: sizeOf("rows")(stdout) }),
    })
  );
