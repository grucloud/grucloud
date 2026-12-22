import assert from "assert";
import {
  and,
  append,
  applyTo,
  callProp,
  eq,
  get,
  identity,
  isEmpty,
  isString,
  last,
  map,
  pipe,
  switchCase,
  tap,
  unless,
} from "riocuru";
import { replacerCredentials } from "../tos.js";

const typeTag = (value) => Object.prototype.toString.call(value);
const typeOf = pipe(typeTag, callProp("slice", 8, -1), callProp("toLowerCase"));

const trimWhitespace = pipe(
  callProp("split", "\n"),
  map(callProp("trimRight")),
  callProp("join", "\n")
);

// Each value is printed from its own indentation: nothing is shared between calls.
const toYaml = (params) =>
  pipe(
    params,
    get("value"),
    typeOf,
    (type) => pipe(handlers, get([type], handlers.object)),
    tap((handler) => {
      assert(handler, "what the crap: " + typeOf(params.value));
    }),
    applyTo(params)
  );

// The first key of an object in an array follows its "- " on the same line.
const lineStart = ({ inArray, index, indent }) =>
  pipe(
    index,
    switchCase(
      and(() => inArray, eq(identity, 0)),
      "",
      () => `\n${indent}`
    )
  );

const handlers = {
  // objects will not have `undefined` converted to `null`
  // as this may have unintended consequences
  // For arrays, however, this behavior seems appropriate
  undefined: () => "null",
  null: () => "null",
  number: pipe(get("value"), String),
  boolean: pipe(get("value"), switchCase(identity, "true", "false")),
  date: pipe(get("value"), callProp("toJSON")),
  // to avoid the string "true" being confused with the
  // the literal `true`, we always wrap strings in quotes
  string: ({ value, name }) =>
    pipe(
      name,
      switchCase(
        isString,
        () => replacerCredentials(name, value),
        () => JSON.stringify(value)
      )
    ),
  array: ({ value, indent }) =>
    pipe(
      value,
      switchCase(
        isEmpty,
        "[]",
        pipe(
          map(
            (item) =>
              `\n${indent}  - ${toYaml({
                value: item,
                name: true,
                inArray: true,
                indent: `${indent}  `,
              })}`
          ),
          callProp("join", "")
        )
      )
    ),
  object: ({ value, inArray, rootNode, indent }) =>
    pipe(
      rootNode,
      switchCase(
        identity,
        () => indent,
        () => `${indent}  `
      ),
      (childIndent) =>
        pipe(
          value,
          Object.entries,
          map(
            // the user should delete obj.key, not set obj.key = undefined,
            // but we'll error on the side of caution
            switchCase(
              pipe(last, eq(identity, undefined)),
              "",
              ([key, child], index) =>
                `${lineStart({
                  inArray,
                  index,
                  indent: childIndent,
                })}${key}: ${toYaml({
                  value: child,
                  name: key,
                  indent: childIndent,
                })}`
            )
          ),
          callProp("join", "")
        )
    ),
  function: () => "[object Function]",
};

const stringify = unless(
  isString,
  pipe(
    (value) => ({
      value,
      name: true,
      inArray: true,
      rootNode: true,
      indent: "",
    }),
    toYaml,
    append("\n"),
    trimWhitespace
  )
);

export { stringify };
