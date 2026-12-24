import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  eq,
  filterOut,
  get,
  map,
  pipe,
  switchCase,
  tap,
} from "riocuru";

// An option is { flags, description, default, isMany, isRequired }, its flags being one of:
// "-f, --force", "--no-prompt", "-i, --infra <file>", "--regions <region...>"

const FLAGS =
  /^(?:(?<short>-\w), )?(?<long>--(?<no>no-)?(?<name>[\w-]+))(?<value> <[\w-]+(?<variadic>\.\.\.)?>)?$/;

const toCamelCase = callProp("replace", /-(\w)/g, (...[, letter]) =>
  letter.toUpperCase()
);

const matchFlags = (flags) => FLAGS.exec(flags);

const readFlags = pipe(
  matchFlags,
  get("groups"),
  all({
    short: get("short"),
    long: get("long"),
    name: pipe(get("name"), toCamelCase),
    isNegated: pipe(get("no"), Boolean),
    hasValue: pipe(get("value"), Boolean),
    isVariadic: pipe(get("variadic"), Boolean),
  })
);

const parseFlags = pipe(
  get("flags"),
  tap((flags) => {
    assert.match(flags, FLAGS, `invalid flags ${flags}`);
  }),
  readFlags
);

// Adds { short, long, name, isNegated, hasValue, isVariadic }
export const toOptions = map((option) => ({
  description: "",
  ...option,
  ...parseFlags(option),
}));

const defaultOf = switchCase(get("isNegated"), true, get("default"));

// { name: the default value }, without the options that have none
const defaultValues = pipe(
  map(assign({ value: defaultOf })),
  filterOut(eq(get("value"), undefined)),
  map(({ name, value }) => [name, value]),
  Object.fromEntries
);

export const withDefaults =
  ({ options }) =>
  (values) => ({ ...defaultValues(options), ...values });
