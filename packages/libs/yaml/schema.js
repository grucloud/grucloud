import { callProp, get, identity, not, pipe, switchCase } from "riocuru";

// The value of a text without quotes

const CONSTANTS = {
  "": null,
  "~": null,
  null: null,
  Null: null,
  NULL: null,
  true: true,
  True: true,
  TRUE: true,
  false: false,
  False: false,
  FALSE: false,
  ".inf": Infinity,
  ".Inf": Infinity,
  ".INF": Infinity,
  "+.inf": Infinity,
  "+.Inf": Infinity,
  "+.INF": Infinity,
  "-.inf": -Infinity,
  "-.Inf": -Infinity,
  "-.INF": -Infinity,
  ".nan": NaN,
  ".NaN": NaN,
  ".NAN": NaN,
};

const matches = (regex) => (text) => regex.test(text);

const isConstant = (text) => Object.hasOwn(CONSTANTS, text);
const toConstant = (text) => pipe(CONSTANTS, get([text]));

// The digits may be separated by underscores: 1_000
const isInteger = matches(
  /^[-+]?(?:0b[01_]*[01]|0x[\da-fA-F_]*[\da-fA-F]|0o[0-7_]*[0-7]|\d(?:[\d_]*\d)?)$/
);

const isFloat = matches(
  /^(?:[-+]?\d[\d_]*(?:\.[\d_]*)?(?:[eE][-+]?\d+)?|\.[\d_]+(?:[eE][-+]?\d+)?)(?<!_)$/
);

const isNegative = callProp("startsWith", "-");
const removeSign = callProp("replace", /^[-+]/, "");

const toNumber = pipe(
  callProp("replaceAll", "_", ""),
  switchCase(
    isNegative,
    pipe(removeSign, Number, (number) => -number),
    pipe(removeSign, Number)
  )
);

// -0 is 0.
const toInteger = pipe(toNumber, (number) => number + 0);

const DATE = /^(\d{4})-(\d\d)-(\d\d)$/;
const TIME =
  /^(\d{4})-(\d\d?)-(\d\d?)(?:[Tt]|[ \t]+)(\d\d?):(\d\d):(\d\d)(?:\.(\d*))?(?:[ \t]*(?:Z|([-+]\d\d?)(?::(\d\d))?))?$/;

const toDay = pipe(
  callProp("match", DATE),
  ([, year, month, day]) => new Date(Date.UTC(year, month - 1, day))
);

const toMilliseconds = pipe(
  callProp("slice", 0, 3),
  callProp("padEnd", 3, "0")
);

// The minutes to remove from the local time: +02:30 is 150.
const toOffset = ({ hours, minutes }) =>
  Number(`${hours.slice(0, 1)}1`) *
  (Number(hours.slice(1)) * 60 + Number(minutes));

const toTime = pipe(
  callProp("match", TIME),
  ([
    ,
    year,
    month,
    day,
    hour,
    minute,
    second,
    fraction = "",
    hours = "+0",
    minutes = "0",
  ]) =>
    new Date(
      Date.UTC(
        year,
        month - 1,
        day,
        hour,
        minute - toOffset({ hours, minutes }),
        second,
        toMilliseconds(fraction)
      )
    )
);

const mayBeSpecial = matches(/^(?:[-+.~\dtTfFnN]|$)/);

const createResolver = (otherwise) =>
  switchCase(
    not(mayBeSpecial),
    identity,
    isConstant,
    toConstant,
    isInteger,
    toInteger,
    isFloat,
    toNumber,
    otherwise
  );

// { resolve, hasMerge }: how to read a text without quotes, and whether the key << merges other mappings
export const JSON_SCHEMA = {
  resolve: createResolver(identity),
  hasMerge: false,
};

export const DEFAULT_SCHEMA = {
  resolve: createResolver(
    switchCase(matches(DATE), toDay, matches(TIME), toTime, identity)
  ),
  hasMerge: true,
};
