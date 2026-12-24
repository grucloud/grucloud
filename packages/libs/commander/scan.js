import {
  and,
  append,
  assign,
  callProp,
  eq,
  find,
  findIndex,
  first,
  get,
  gt,
  identity,
  isEmpty,
  not,
  or,
  pipe,
  set,
  size,
  switchCase,
  unless,
} from "riocuru";

// Reads the options among the arguments, one after the other.
// The state is { options, args, values, operands, unknown, start, error }, `args` being the ones left to read.

const isDashed = (arg) => /^-./s.test(arg);

const isShortGroup = (arg) => /^-\w./s.test(arg);

const findOption = (flag) =>
  find(or(eq(get("short"), flag), eq(get("long"), flag)));

// -iiac.js is -i iac.js, and -fa is -f -a.
const splitShort = ({ options, arg }) =>
  pipe(
    options,
    findOption(arg.slice(0, 2)),
    switchCase(
      eq(undefined),
      () => [arg],
      get("hasValue"),
      () => [arg.slice(0, 2), arg.slice(2)],
      () => [arg.slice(0, 2), `-${arg.slice(2)}`]
    )
  );

// --infra=iac.js is --infra iac.js.
const splitLong = ({ options, arg }) =>
  pipe(
    options,
    findOption(arg.replace(/=.*/s, "")),
    switchCase(
      get("hasValue"),
      () => pipe(arg, callProp("split", /=(.*)/s), callProp("slice", 0, 2)),
      () => [arg]
    )
  );

const splitArgument = switchCase(
  pipe(get("arg"), isShortGroup),
  splitShort,
  splitLong
);

const splitFirst = ({ options, args: [arg, ...others] }) =>
  pipe({ options, arg }, splitArgument, append(others));

// Every value until the next option. The first one may start with a dash, like -1.
const takeMany = ([value, ...others]) =>
  pipe(
    others,
    findIndex(isDashed),
    switchCase(eq(-1), others.length, identity),
    (count) => [value, ...others.slice(0, count)]
  );

const isAttached = gt(get("args.length"), get("initial.length"));

// An attached value is the only one: --regions=us-east-1
const takeValues = ({ option, args, initial }) =>
  pipe(
    args,
    callProp("slice", 1),
    switchCase(
      and(() => option.isVariadic, eq(size, initial.length - 1)),
      takeMany,
      () => option.hasValue,
      callProp("slice", 0, 1),
      () => []
    )
  );

const toValue = ({ option, values, taken }) =>
  pipe(
    option,
    switchCase(
      or(get("isMany"), get("isVariadic")),
      () => [...(values[option.name] ?? []), ...taken],
      get("hasValue"),
      () => first(taken),
      get("isNegated"),
      false,
      true
    )
  );

const addOption = pipe(
  assign({ taken: takeValues }),
  assign({ value: toValue }),
  ({ option, args, taken, value, values, ...state }) => ({
    ...state,
    args: args.slice(1 + taken.length),
    values: { ...values, [option.name]: value },
  })
);

const isKnown = ({ options, args: [, arg] }) =>
  pipe(options, findOption(first(splitArgument({ options, arg }))));

// Another option is not a value, unless it is attached: --name=-a
const isValueMissing = and(
  get("option.hasValue"),
  or(eq(get("args.length"), 1), and(not(isAttached), isKnown))
);

const failMissing = ({ option, ...state }) => ({
  ...state,
  args: [],
  error: `option '${option.flags}' argument missing`,
});

const removeFirst = assign({ args: ({ args }) => args.slice(1) });

const addUnknown = pipe(
  assign({ unknown: ({ unknown, args: [arg] }) => [...unknown, arg] }),
  removeFirst
);

// `start` is what comes with the first operand: the values before it, and the arguments after it.
const addOperand = pipe(
  assign({ operands: ({ operands, args: [arg] }) => [...operands, arg] }),
  removeFirst,
  assign({ start: ({ start, values, args }) => start ?? { values, args } })
);

// What follows an unknown option may be its value: it is unknown too.
const addOther = switchCase(
  or(pipe(get("args.0"), isDashed), get("unknown.length")),
  addUnknown,
  addOperand
);

// Nothing is an option after "--".
const addRest = ({ args, ...state }) =>
  pipe(
    state,
    switchCase(
      get("unknown.length"),
      assign({ unknown: pipe(get("unknown"), append(args)) }),
      assign({ operands: pipe(get("operands"), append(args.slice(1))) })
    ),
    set("args", [])
  );

const readFirst = pipe(
  assign({ initial: get("args"), args: splitFirst }),
  assign({
    option: ({ options, args }) => pipe(options, findOption(first(args))),
  }),
  switchCase(
    not(get("option")),
    addOther,
    isValueMissing,
    failMissing,
    addOption
  )
);

const readNext = switchCase(eq(get("args.0"), "--"), addRest, readFirst);

const readAll = (state) =>
  pipe(state, unless(pipe(get("args"), isEmpty), pipe(readNext, readAll)));

// scan({ options, values })(args) => { values, operands, unknown, start, error }
// The operands are the arguments that are neither options nor their values.
export const scan =
  ({ options, values = {} }) =>
  (args) =>
    pipe({ options, args, values, operands: [], unknown: [] }, readAll);
