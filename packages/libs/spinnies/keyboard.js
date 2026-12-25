import { callProp, forEach, get, isEmpty, pipe, tap, unless } from "riocuru";

// Reads the keys pressed on the terminal.

const KEYS = {
  "\x1b[A": "up",
  "\x1bOA": "up",
  "\x1b[B": "down",
  "\x1bOB": "down",
  "\x1b[5~": "pageUp",
  "\x1b[6~": "pageDown",
  "\x1b": "escape",
};

// In raw mode, the terminal no longer sends the signals of Ctrl+C and Ctrl+Z.
const SIGNALS = { "\x03": "SIGINT", "\x1a": "SIGTSTP" };

// A sequence, or a single character
const SEQUENCE = /\x1b(?:\[[0-9;]*[A-Za-z~]|O[A-Z])|[^]/g;

// Like the terminal, sends the signal to all the processes of the command: npm for instance.
const sendSignal = (signal) => process.kill(0, signal);

const onSequence = ({ onKey }) =>
  pipe(
    tap((sequence) =>
      pipe(SIGNALS, get([sequence]), unless(isEmpty, sendSignal))
    ),
    (sequence) => pipe(KEYS, get([sequence]), unless(isEmpty, onKey))
  );

// The shell may have changed the mode while the process was suspended.
const resetRawMode = (input) => {
  input.setRawMode(false);
  input.setRawMode(true);
};

const start = ({ input, onData, onContinue }) => {
  input.setRawMode(true);
  input.on("data", onData);
  input.resume();
  process.on("SIGCONT", onContinue);
};

const stop = ({ input, onData, onContinue }) => {
  process.removeListener("SIGCONT", onContinue);
  input.removeListener("data", onData);
  input.pause();
  input.setRawMode(false);
};

// Calls onKey with the name of each key, until the returned function is called.
export const listenKeys = ({ input, onKey }) =>
  pipe(
    {
      input,
      onData: pipe(
        String,
        callProp("match", SEQUENCE),
        forEach(onSequence({ onKey }))
      ),
      onContinue: () => resetRawMode(input),
    },
    tap(start),
    (listener) => () => stop(listener)
  );
