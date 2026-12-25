import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  find,
  first,
  get,
  has,
  includes,
  isEmpty,
  map,
  not,
  objOf,
  omit,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  set,
  some,
  switchCase,
  tap,
} from "riocuru";
import { commandHelp, programHelp } from "./help.js";
import { toOptions, withDefaults } from "./options.js";
import { scan } from "./scan.js";

const VERSION = {
  flags: "-V, --version",
  description: "output the version number",
};

const toCommand = assign({
  description: get("description", ""),
  options: pipe(get("options", []), toOptions),
});

const toProgram = assign({
  options: pipe(get("options", []), prepend([VERSION]), toOptions),
  commands: pipe(get("commands", []), map(toCommand)),
});

const findCommand = (name) =>
  find(or(eq(get("name"), name), pipe(get("aliases", []), includes(name))));

const isHelpAsked = pipe(get("unknown"), some(or(eq("-h"), eq("--help"))));

const hasUnknown = pipe(get("unknown"), not(isEmpty));

const fail = (message) => ({ error: `error: ${message}` });

const failUnknownOption = pipe(
  get("unknown.0"),
  (option) => `unknown option '${option}'`,
  fail
);

const failMissing = pipe(
  get("missing.flags"),
  (flags) => `required option '${flags}' not specified`,
  fail
);

const isUnset =
  (values) =>
  ({ name }) =>
    pipe(values, not(has(name)));

const missingOption = ({ options, values }) =>
  pipe(options, find(and(get("isRequired"), isUnset(values))));

const showHelp = pipe(programHelp, objOf("output"));
const failWithHelp = pipe(programHelp, objOf("error"));
const showCommandHelp = pipe(commandHelp, objOf("output"));

const showVersion = pipe(get("program.version"), objOf("output"));
const failScan = pipe(get("error"), fail);

// The state is what scan gives, with the program, and the command once it is known.

const finish = all({
  command: get("command.name"),
  run: ({ command }) => command.run,
  programOptions: get("programOptions"),
  commandOptions: get("commandOptions"),
});

// The options of the command win over the ones of the program.
const scanCommand = ({ program, command, names, start: { values, args } }) =>
  pipe(
    args,
    scan({
      options: [...command.options, ...program.options],
      values: pipe(values, omit(names)),
    })
  );

const programValues = ({ program, names, start, scanned }) =>
  pipe(
    scanned,
    get("values"),
    omit(names),
    (values) => ({ ...start.values, ...values }),
    withDefaults(program)
  );

const commandValues = ({ command, names, scanned }) =>
  pipe(scanned, get("values"), pick(names), withDefaults(command));

const missingInCommand = ({
  program,
  command,
  programOptions,
  commandOptions,
}) =>
  missingOption({ options: command.options, values: commandOptions }) ??
  missingOption({ options: program.options, values: programOptions });

const parseCommand = pipe(
  assign({ names: pipe(get("command.options"), pluck("name")) }),
  assign({ scanned: scanCommand }),
  assign({
    programOptions: programValues,
    commandOptions: commandValues,
    error: get("scanned.error"),
    unknown: get("scanned.unknown"),
  }),
  assign({ missing: missingInCommand }),
  switchCase(
    get("programOptions.version"),
    showVersion,
    get("error"),
    failScan,
    isHelpAsked,
    showCommandHelp,
    get("missing"),
    failMissing,
    hasUnknown,
    failUnknownOption,
    finish
  )
);

const namedCommand = ({ program, operands }) =>
  pipe(program, get("commands"), findCommand(first(operands)));

const parseNamed = pipe(
  assign({
    command: namedCommand,
    // Without a start, the command comes after "--".
    start: ({ start, values }) => start ?? { values, args: [] },
  }),
  parseCommand
);

// A program without commands runs by itself.
const programCommand = pipe(
  get("program"),
  switchCase(get("run"), ({ run }) => ({ run, options: [] }), undefined)
);

const defaultCommand = ({ program }) =>
  pipe(program, get("commands"), findCommand(program.defaultCommand)) ??
  programCommand({ program });

const parseDefault = pipe(
  assign({
    command: defaultCommand,
    start: all({ values: get("values"), args: get("unknown") }),
  }),
  parseCommand
);

const isHelpCommand = and(
  eq(get("operands.0"), "help"),
  not(pipe(get("program.commands"), isEmpty))
);

const parseHelp = pipe(
  ({ program, operands: [, ...operands] }) => ({ program, operands }),
  assign({ command: namedCommand }),
  switchCase(
    get("command"),
    showCommandHelp,
    pipe(get("operands"), isEmpty),
    pipe(get("program"), showHelp),
    pipe(get("program"), failWithHelp)
  )
);

const failUnknownCommand = pipe(
  get("operands.0"),
  (name) => `unknown command '${name}'`,
  fail
);

// A program without commands takes options only: ignoring the rest would hide a mistake,
// such as a value whose option was forgotten.
const isUnexpected = and(
  pipe(get("program.commands"), isEmpty),
  pipe(get("operands"), not(isEmpty))
);

const argumentHint = ({ program, operands: [argument] }) =>
  pipe(
    program,
    switchCase(
      get("argumentHint"),
      ({ argumentHint }) => `, ${argumentHint(argument)}`,
      ""
    )
  );

const failUnexpected = pipe(
  all({ argument: get("operands.0"), hint: argumentHint }),
  ({ argument, hint }) => `unexpected argument '${argument}'${hint}`,
  fail
);

const parseProgram = switchCase(
  namedCommand,
  parseNamed,
  get("values.version"),
  showVersion,
  get("error"),
  failScan,
  isHelpCommand,
  parseHelp,
  isHelpAsked,
  pipe(get("program"), showHelp),
  isUnexpected,
  failUnexpected,
  defaultCommand,
  parseDefault,
  pipe(get("operands"), not(isEmpty)),
  failUnknownCommand,
  hasUnknown,
  failUnknownOption,
  pipe(get("program"), failWithHelp)
);

const scanProgram = (argv) => (program) =>
  pipe(argv, callProp("slice", 2), scan(program), set("program", program));

// parse(program)(argv) => { command, run, programOptions, commandOptions },
// { output } for the help and the version, or { error }
// argv is like process.argv: the first two items are left out.
export const parse = (program) => (argv) =>
  pipe(program, toProgram, scanProgram(argv), parseProgram);

const exitWithError = ({ error }) => {
  console.error(error);
  process.exit(1);
};

const exitWithOutput = ({ output }) => {
  console.log(output);
  process.exit(0);
};

const runCommand = ({ run, ...parsed }) => pipe(parsed, tap(run));

// run(program)(argv) => { command, programOptions, commandOptions }, or its promise when the command is asynchronous
// The help, the version and the errors in the arguments end the process.
export const run = (program) =>
  pipe(
    parse(program),
    switchCase(
      get("error"),
      exitWithError,
      get("output"),
      exitWithOutput,
      runCommand
    )
  );
