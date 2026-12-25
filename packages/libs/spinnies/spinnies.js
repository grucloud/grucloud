import assert from "node:assert";
import { constants } from "node:os";
import {
  all,
  and,
  assign,
  eq,
  isEmpty,
  isIn,
  set,
  forEach,
  get,
  map,
  not,
  pipe,
  some,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import { appendElapsed } from "./elapsed.js";
import { listenKeys } from "./keyboard.js";
import {
  HIDE_CURSOR,
  measure,
  renderEnd,
  renderFrame,
  renderPlain,
} from "./render.js";

const INTERVAL = 300;
const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const SIGNALS = ["SIGINT", "SIGTERM", "SIGHUP"];

function* cycle(items) {
  while (true) {
    yield* items;
  }
}

// The state shared by the operations: { stream, input, signals, spinners, frames, timer, stopKeys, offset }
// The timer is only set while the terminal is animated, stopKeys while the keys are read,
// and offset, the first line to show, while the user scrolls.

const allSpinners = ({ spinners }) => Array.from(spinners.values());

// A spinner waits until its first update.
const isSpinning = pipe(get("status"), isIn(["waiting", "spinning"]));

const isAnimated = and(get("stream.isTTY"), () => isEmpty(process.env.CI));

const write =
  ({ stream }) =>
  (text) =>
    stream.write(text);

const animatedSpinners = pipe(allSpinners, map(appendElapsed));

const drawFrame = (state) =>
  pipe(
    state,
    animatedSpinners,
    renderFrame({
      stream: state.stream,
      frame: state.frames.next().value,
      offset: state.offset,
      canScroll: Boolean(state.stopKeys),
    }),
    write(state)
  );

const measureSpinners = (state) =>
  pipe(state, animatedSpinners, measure(state));

// The first key goes to the first or the last page.
const MOVES = {
  up: ({ offset, lastOffset }) => (offset ?? lastOffset + 1) - 1,
  down: ({ offset }) => (offset ?? -1) + 1,
  pageUp: ({ offset, lastOffset, page }) =>
    (offset ?? lastOffset + page) - page,
  pageDown: ({ offset, page }) => (offset ?? -page) + page,
};

const scroll = ({ key, lastOffset, ...position }) =>
  pipe(
    { lastOffset, ...position },
    MOVES[key],
    (offset) => Math.max(offset, 0),
    (offset) => Math.min(offset, lastOffset)
  );

const onKey = (state) => (key) => {
  state.offset = pipe(
    state,
    measureSpinners,
    assign({ key: () => key, offset: () => state.offset }),
    switchCase(eq(get("key"), "escape"), undefined, scroll)
  );
  drawFrame(state);
};

const inputOf = ({ input }) => input ?? process.stdin;

// Reads the keys as soon as there is something to scroll.
const startKeys = tap.if(
  and(
    not(get("stopKeys")),
    pipe(measureSpinners, get("lastOffset"), Boolean),
    pipe(inputOf, get("isTTY"))
  ),
  (state) => {
    state.stopKeys = listenKeys({ input: inputOf(state), onKey: onKey(state) });
  }
);

const draw = pipe(startKeys, drawFrame);

// The exit code of a process killed by the signal
const exitOnSignal = (signal) => process.exit(128 + constants.signals[signal]);

const start = (state) => {
  write(state)(HIDE_CURSOR);
  state.timer = setInterval(() => draw(state), INTERVAL);
  state.stop = () => stop(state);
  process.once("exit", state.stop);
  pipe(
    state,
    get("signals"),
    forEach((signal) => process.once(signal, exitOnSignal))
  );
};

const stop = (state) => {
  clearInterval(state.timer);
  state.timer = undefined;
  state.stopKeys?.();
  state.stopKeys = undefined;
  state.offset = undefined;
  process.removeListener("exit", state.stop);
  pipe(
    state,
    get("signals"),
    forEach((signal) => process.removeListener(signal, exitOnSignal))
  );
  pipe(
    state,
    allSpinners,
    map(when(isSpinning, set("status", "stopped"))),
    renderEnd(state),
    write(state)
  );
};

// Stops the animation with the last spinner, and forgets the spinners.
const stopAll = (state) => {
  pipe(state, tap.if(get("timer"), stop));
  state.spinners.clear();
};

const refresh = switchCase(
  isAnimated,
  switchCase(
    pipe(allSpinners, some(isSpinning)),
    unless(get("timer"), start),
    stopAll
  ),
  (state) => pipe(state, allSpinners, renderPlain, write(state))
);

const add =
  (state) =>
  ({ name, ...spinner }) => {
    state.spinners.set(name, { ...spinner, status: "waiting" });
    refresh(state);
  };

const update =
  ({ status }) =>
  (state) =>
  ({ name, ...changes }) => {
    assert(state.spinners.has(name), `no spinner with name ${name}`);
    state.spinners.set(name, {
      // Since the first update, when the spinner is no longer waiting
      startedAt: Date.now(),
      ...state.spinners.get(name),
      ...changes,
      status,
    });
    refresh(state);
  };

// createSpinnies() => { add, update, succeed, fail, get, remove, stopAll }
// A spinner is { name, text, color, indent }.
// signals are the ones which exit the process during the animation.
export const createSpinnies = ({
  stream = process.stderr,
  input,
  signals = SIGNALS,
} = {}) =>
  pipe(
    { stream, input, signals },
    ({ stream, input, signals }) => ({
      stream,
      input,
      signals,
      spinners: new Map(),
      frames: cycle(FRAMES),
    }),
    all({
      add,
      update: update({ status: "spinning" }),
      succeed: update({ status: "succeed" }),
      fail: update({ status: "fail" }),
      get:
        ({ spinners }) =>
        (name) =>
          spinners.get(name),
      remove:
        ({ spinners }) =>
        (name) =>
          spinners.delete(name),
      stopAll: (state) => () => stopAll(state),
    })
  );
