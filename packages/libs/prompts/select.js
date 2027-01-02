import { styleText } from "node:util";
import {
  dropLast,
  all,
  and,
  append,
  assign,
  eq,
  filter,
  filterOut,
  get,
  includes,
  isEmpty,
  lt,
  map,
  not,
  or,
  pipe,
  pluck,
  prepend,
  set,
  size,
  switchCase,
  unless,
  join,
  slice,
  toLowerCase,
  intersection,
  clamp,
} from "riocuru";

// A question answered by one or several choices of a list: [{ title, value, description }]
// The typed text, `query`, filters the list. `position` is the one of the active choice in the matches.

const LIMIT = 10;

// The question, the line of the cursor below the list, and a spare one
const OTHER_LINES = 3;

const activeOf = ({ matches, position }) => pipe(matches, get([position]));

const lastPosition = ({ matches }) => matches.length - 1;

const matchesOf = ({ choices, query }) =>
  pipe(
    choices,
    filter(pipe(get("title"), toLowerCase, includes(query.toLowerCase())))
  );

// The active choice stays active while it matches the query.
const search = (query) => (state) =>
  pipe(
    state,
    set("query", query),
    assign({ matches: matchesOf }),
    assign({
      position: ({ matches }) => Math.max(0, matches.indexOf(activeOf(state))),
    })
  );

const removeLast = pipe(Array.from, dropLast(1), join(""));

const deleteBackward = (state) => pipe(state, search(removeLast(state.query)));

const up = switchCase(
  eq(get("position"), 0),
  lastPosition,
  ({ position }) => position - 1
);

const down = switchCase(
  eq(get("position"), lastPosition),
  0,
  ({ position }) => position + 1
);

const pageUp = ({ position, limit }) => Math.max(0, position - limit);

const pageDown = ({ matches, position, limit }) =>
  Math.min(matches.length - 1, position + limit);

const actions = {
  type: (text) => (state) => pipe(state, search(`${state.query}${text}`)),
  deleteBackward: () => unless(pipe(get("query"), isEmpty), deleteBackward),
  up: () => assign({ position: up }),
  down: () => assign({ position: down }),
  pageUp: () => assign({ position: pageUp }),
  pageDown: () => assign({ position: pageDown }),
  first: () => set("position", 0),
  last: () => assign({ position: lastPosition }),
};

const submit = set("status", "submitted");

const isSelected = (choice) => pipe(get("selected"), includes(choice));

const toggleChoice = (choice) =>
  assign({
    selected: switchCase(
      isSelected(choice),
      pipe(get("selected"), filterOut(eq(choice))),
      pipe(get("selected"), append([choice]))
    ),
  });

const toggle = (state) => pipe(state, toggleChoice(activeOf(state)));

const paint = (format) => (text) => styleText(format, text);

// The visible choices are around the active one.
const startOf = ({ matches, position, limit }) =>
  pipe(
    position,
    (index) => index - Math.floor(limit / 2),
    // With less choices than lines, the list starts at the first one.
    clamp(0, Math.max(0, matches.length - limit))
  );

// An arrow on the first and the last visible lines tells that the list goes on.
const arrowOf = ({ start, end, total }) =>
  switchCase(
    and(eq(start), lt(0)),
    "↑",
    and(eq(end - 1), not(eq(total - 1))),
    "↓",
    " "
  );

const toLines = ({ start, ...state }) =>
  pipe(
    state,
    get("matches"),
    slice(start, start + state.limit),
    (choices) =>
      choices.map((choice, offset) => ({
        choice,
        index: start + offset,
        end: start + choices.length,
      })),
    map(
      all({
        choice: get("choice"),
        isActive: eq(get("index"), state.position),
        isSelected: ({ choice }) => state.selected.includes(choice),
        arrow: ({ index, end }) =>
          pipe(index, arrowOf({ start, end, total: size(state.matches) })),
      })
    )
  );

// The description is left out when it only repeats the title.
const descriptionOf = pipe(
  switchCase(
    or(pipe(get("description"), isEmpty), eq(get("description"), get("title"))),
    "",
    pipe(get("description"), prepend(" - "))
  ),
  paint("gray")
);

const titleOf = switchCase(
  get("isActive"),
  pipe(get("choice.title"), paint(["cyan", "underline"])),
  get("choice.title")
);

const pointerOf = switchCase(
  get("isActive"),
  pipe(() => "❯", paint("cyan")),
  " "
);

const checkboxOf = switchCase(
  get("isSelected"),
  pipe(() => "◉ ", paint("green")),
  "◯ "
);

const drawChoice = ({ mark }) =>
  pipe(
    all([
      pointerOf,
      " ",
      get("arrow"),
      " ",
      mark,
      titleOf,
      pipe(get("choice"), descriptionOf),
    ]),
    join("")
  );

const drawChoices = ({ mark }) =>
  pipe(assign({ start: startOf }), toLines, map(drawChoice({ mark })));

const createList = ({ mark, hint: defaultHint, ...prompt }) => ({
  init: ({
    choices,
    initial = 0,
    limit = LIMIT,
    hint = defaultHint,
    rows,
  }) => ({
    choices,
    query: "",
    matches: choices,
    position: initial,
    selected: pipe(choices, filter(get("selected"))),
    // The list must fit in the terminal.
    limit: pipe(limit, clamp(1, Math.max(1, rows - OTHER_LINES))),
    hint,
  }),
  render: all({
    before: switchCase(
      pipe(get("query"), isEmpty),
      pipe(get("hint"), paint("gray")),
      get("query")
    ),
    below: switchCase(
      pipe(get("matches"), isEmpty),
      () => [paint("red")("No match")],
      drawChoices({ mark })
    ),
  }),
  ...prompt,
});

export const select = createList({
  hint: "Type to filter. Return to submit.",
  mark: "",
  actions: {
    ...actions,
    submit: () => unless(pipe(get("matches"), isEmpty), submit),
  },
  toAnswer: pipe(activeOf, get("value")),
  summarize: pipe(activeOf, get("title")),
});

// The answer has the values in the order of the choices.
const selectedChoices = ({ choices, selected }) =>
  pipe(choices, intersection(selected));

export const multiselect = createList({
  hint: "Type to filter. Space to select. Return to submit.",
  mark: checkboxOf,
  actions: {
    ...actions,
    type: switchCase(
      eq(" "),
      () => unless(pipe(get("matches"), isEmpty), toggle),
      actions.type
    ),
    submit: () => submit,
  },
  toAnswer: pipe(selectedChoices, pluck("value")),
  summarize: pipe(selectedChoices, pluck("title"), join(", ")),
});
