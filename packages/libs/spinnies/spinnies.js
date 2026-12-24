import assert from "node:assert";
import { constants } from "node:os";
import {
  all,
  and,
  isEmpty,
  set,
  eq,
  forEach,
  get,
  map,
  pipe,
  some,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import { HIDE_CURSOR, renderEnd, renderFrame, renderPlain } from "./render.js";

const INTERVAL = 300;
const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const SIGNALS = ["SIGINT", "SIGTERM", "SIGHUP"];

function* cycle(items) {
  while (true) {
    yield* items;
  }
}

// The state shared by the operations: { stream, spinners, frames, timer }
// The timer is only set while the terminal is animated.

const allSpinners = ({ spinners }) => Array.from(spinners.values());

const isSpinning = eq(get("status"), "spinning");

const isAnimated = and(get("stream.isTTY"), () => isEmpty(process.env.CI));

const write =
  ({ stream }) =>
  (text) =>
    stream.write(text);

const draw = (state) =>
  pipe(
    state,
    allSpinners,
    renderFrame({ stream: state.stream, frame: state.frames.next().value }),
    write(state)
  );

// The exit code of a process killed by the signal
const exitOnSignal = (signal) => process.exit(128 + constants.signals[signal]);

const start = (state) => {
  write(state)(HIDE_CURSOR);
  state.timer = setInterval(() => draw(state), INTERVAL);
  state.stop = () => stop(state);
  process.once("exit", state.stop);
  pipe(
    SIGNALS,
    forEach((signal) => process.once(signal, exitOnSignal))
  );
};

const stop = (state) => {
  clearInterval(state.timer);
  state.timer = undefined;
  process.removeListener("exit", state.stop);
  pipe(
    SIGNALS,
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
    state.spinners.set(name, { ...spinner, status: "spinning" });
    refresh(state);
  };

const update =
  ({ status }) =>
  (state) =>
  ({ name, ...changes }) => {
    assert(state.spinners.has(name), `no spinner with name ${name}`);
    state.spinners.set(name, {
      ...state.spinners.get(name),
      ...changes,
      status,
    });
    refresh(state);
  };

// createSpinnies() => { add, update, succeed, fail, get, remove, stopAll }
// A spinner is { name, text, color, indent }.
export const createSpinnies = ({ stream = process.stderr } = {}) =>
  pipe(
    stream,
    (stream) => ({ stream, spinners: new Map(), frames: cycle(FRAMES) }),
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
