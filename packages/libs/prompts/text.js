import { styleText } from "node:util";
import {
  all,
  assign,
  callProp,
  eq,
  get,
  identity,
  isEmpty,
  lt,
  pipe,
  prepend,
  set,
  switchCase,
  when,
} from "riocuru";

// A question answered by a line of text: its characters, and the position of the cursor

const joinCharacters = callProp("join", "");

const isBlank = pipe(get("characters"), isEmpty);

const toValue = switchCase(
  isBlank,
  get("initial"),
  pipe(get("characters"), joinCharacters)
);

const beforeCursor = ({ characters, position }) =>
  pipe(characters, callProp("slice", 0, position), joinCharacters);

const afterCursor = ({ characters, position }) =>
  pipe(characters, callProp("slice", position), joinCharacters);

const isAfterStart = lt(0, get("position"));
const isBeforeEnd = lt(get("position"), get("characters.length"));

const previous = ({ position }) => position - 1;
const next = ({ position }) => position + 1;

// The error goes away with the next change.
const clearError = set("error", undefined);

const insert = (text) =>
  pipe(
    assign({
      characters: ({ characters, position }) =>
        characters.toSpliced(position, 0, text),
      position: next,
    }),
    clearError
  );

const removeAt = (toIndex) =>
  pipe(
    all({ characters: get("characters"), index: toIndex }),
    ({ characters, index }) => characters.toSpliced(index, 1)
  );

const deleteBackward = pipe(
  assign({ characters: removeAt(previous), position: previous }),
  clearError
);

const deleteForward = pipe(
  assign({ characters: removeAt(get("position")) }),
  clearError
);

const moveToEnd = assign({ position: get("characters.length") });

const useInitial = pipe(
  assign({ characters: pipe(get("initial"), Array.from) }),
  moveToEnd,
  clearError
);

const submit = (state) =>
  pipe(
    state,
    toValue,
    state.validate,
    switchCase(
      eq(true),
      () => ({ ...state, status: "submitted" }),
      (error) => ({ ...state, error })
    )
  );

const actions = {
  type: insert,
  deleteBackward: () => when(isAfterStart, deleteBackward),
  deleteForward: () => when(isBeforeEnd, deleteForward),
  left: () => when(isAfterStart, assign({ position: previous })),
  right: () => when(isBeforeEnd, assign({ position: next })),
  first: () => set("position", 0),
  last: () => moveToEnd,
  // Tab turns the initial value into a text to edit.
  complete: () => when(isBlank, useInitial),
  submit: () => submit,
};

const paint = (color) => (text) => styleText(color, text);

const createText = ({ show }) => ({
  init: ({ initial = "", validate = () => true }) => ({
    characters: [],
    position: 0,
    initial,
    validate,
  }),
  actions,
  toAnswer: toValue,
  render: all({
    before: pipe(beforeCursor, show),
    after: switchCase(
      isBlank,
      pipe(get("initial"), show, paint("gray")),
      pipe(afterCursor, show)
    ),
    below: switchCase(
      get("error"),
      ({ error }) => [pipe(error, prepend("› "), paint("red"))],
      []
    ),
    hasCursor: true,
  }),
  summarize: pipe(toValue, show),
});

export const text = createText({ show: identity });

export const password = createText({ show: callProp("replace", /./gsu, "*") });
