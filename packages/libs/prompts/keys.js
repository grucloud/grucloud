import { and, eq, get, not, pipe, switchCase } from "riocuru";

// The action of each key
const ACTIONS = {
  return: "submit",
  enter: "submit",
  escape: "cancel",
  backspace: "deleteBackward",
  delete: "deleteForward",
  tab: "complete",
  up: "up",
  down: "down",
  pageup: "pageUp",
  pagedown: "pageDown",
  left: "left",
  right: "right",
  home: "first",
  end: "last",
};

const CTRL_ACTIONS = {
  a: "first",
  c: "cancel",
  d: "cancel",
  e: "last",
};

const isPrintable = and(
  not(get("ctrl")),
  not(get("meta")),
  pipe(get("sequence"), (sequence) => /^\P{Cc}+$/u.test(sequence))
);

// toAction(key) => the name of the action, or undefined for an unknown key
// A visible character gives the action "type".
export const toAction = switchCase(
  isPrintable,
  "type",
  get("ctrl"),
  ({ name }) => pipe(CTRL_ACTIONS, get([name])),
  ({ name }) => pipe(ACTIONS, get([name]))
);
