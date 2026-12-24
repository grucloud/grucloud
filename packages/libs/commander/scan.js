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
import { defaultValues } from "./options.js";

// Reads the options among the arguments, one after the other.
// The state is { options, args, values, operands, unknown, error }, `args` being the ones left to read.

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

// Every value until the next option. The first one may start with a dash.
const takeMany = ([value, ...others]) =>
  pipe(
    others,
    findIndex(isDashed),
    switchCase(eq(-1), others.length, identity),
    (count) => [value, ...others.slice(0, count)]
  );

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

const isValueMissing = and(
  get("option.hasValue"),
  pipe(get("args"), size, eq(1))
);

const failMissing = ({ option, ...state }) => ({
  ...state,
  args: [],
  error: `option '${option.flags}' argument missing`,
});

// What follows an unknown option may be its value: it is unknown too.
const addOther = ({ args: [arg, ...args], ...state }) =>
  pipe(
    state,
    switchCase(
      or(() => isDashed(arg), get("unknown.length")),
      assign({ unknown: pipe(get("unknown"), append([arg])) }),
      assign({ operands: pipe(get("operands"), append([arg])) })
    ),
    set("args", args)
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

// scan(options)(args) => { values, operands, unknown, error }
// The operands are the arguments that are neither options nor their values.
export const scan = (options) => (args) =>
  pipe(
    { options, args, values: {}, operands: [], unknown: [] },
    readAll,
    assign({
      values: ({ values }) => ({ ...defaultValues(options), ...values }),
    })
  );
