import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  filter,
  flatMap,
  get,
  gt,
  isEmpty,
  lt,
  map,
  not,
  pipe,
  pluck,
  prepend,
  size,
  switchCase,
  unless,
} from "riocuru";

// The text of the help

const DEFAULT_WIDTH = 80;
// A description is not wrapped in fewer columns.
const MIN_WIDTH = 40;
const INDENT = "  ";

// 0 and undefined are not a width.
const terminalWidth = () =>
  pipe(process, get("stdout.columns"), unless(lt(0), DEFAULT_WIDTH));

const toLines = ({ width, description }) =>
  description.match(new RegExp(`.{1,${width}}(?:\\s|$)|\\S+`, "g")) ?? [];

const wrap = switchCase(
  gt(MIN_WIDTH, get("width")),
  ({ description }) => [description],
  toLines
);

const columnOf = ({ termWidth }) => termWidth + 2 * INDENT.length;

const newLine = pipe(columnOf, (column) => " ".repeat(column), prepend("\n"));

// The term, then its description in a column
const toItem =
  (layout) =>
  ({ term, description }) =>
    pipe(
      layout,
      all({
        description,
        width: (layout) => terminalWidth() - columnOf(layout) - 1,
      }),
      wrap,
      map(callProp("trimEnd")),
      callProp("join", layout.newLine),
      prepend(`${INDENT}${term.padEnd(layout.termWidth)}${INDENT}`)
    );

const hasShownDefault = and(
  get("hasValue"),
  not(eq(get("default"), undefined))
);

const describeOption = switchCase(
  hasShownDefault,
  ({ description, default: value }) =>
    `${description} (default: ${JSON.stringify(value)})`,
  get("description")
);

const optionItem = all({ term: get("flags"), description: describeOption });

// The name and the first alias
const nameOf = ({ name, aliases: [alias] = [] }) =>
  pipe([name, alias], filter(Boolean), callProp("join", "|"));

const commandTerm = switchCase(
  pipe(get("options"), isEmpty),
  nameOf,
  pipe(nameOf, append(" [options]"))
);

const commandItem = all({
  term: commandTerm,
  description: get("description"),
});

const HELP = { flags: "-h, --help", description: "display help for command" };

const HELP_COMMAND = {
  name: "help [command]",
  description: "display help for command",
  options: [],
};

const optionSection = all({
  title: "Options:",
  items: pipe(get("options"), append([HELP]), map(optionItem)),
});

const commandSection = all({
  title: "Commands:",
  items: pipe(get("commands"), append([HELP_COMMAND]), map(commandItem)),
});

const drawSection =
  (layout) =>
  ({ title, items }) =>
    pipe(items, map(toItem(layout)), prepend([title]), callProp("join", "\n"));

const widestTerm = pipe(
  flatMap(get("items")),
  pluck("term"),
  map(size),
  (widths) => Math.max(...widths)
);

// The descriptions of all the sections are in the same column.
const toLayout = pipe(all({ termWidth: widestTerm }), assign({ newLine }));

const drawSections = (sections) =>
  pipe(sections, map(drawSection(toLayout(sections))));

const drawHelp = ({ usage, description, sections }) =>
  pipe(
    sections,
    drawSections,
    prepend([usage, description]),
    filter(Boolean),
    callProp("join", "\n\n")
  );

export const commandHelp = pipe(
  all({
    usage: ({ program, command }) =>
      `Usage: ${program.name} ${nameOf(command)} [options]`,
    description: get("command.description"),
    sections: pipe(get("command"), all([optionSection])),
  }),
  drawHelp
);

export const programHelp = pipe(
  switchCase(
    pipe(get("commands"), isEmpty),
    all({
      usage: ({ name }) => `Usage: ${name} [options]`,
      sections: all([optionSection]),
    }),
    all({
      usage: ({ name }) => `Usage: ${name} [options] [command]`,
      sections: all([optionSection, commandSection]),
    })
  ),
  drawHelp
);
