import {
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  flatten,
  get,
  isIn,
  isString,
  omit,
  pipe,
  pluck,
  reduce,
  uniq,
  unless,
  values,
} from "riocuru";
import { parsers } from "prettier/plugins/babel";

const hasType = (type) => eq(get("type"), type);

// The key of { key: value } and the property of object.property are not variables.
const omitKeys = unless(get("computed"), omit(["key", "property"]));

const childrenOf = pipe(
  omitKeys,
  values,
  flatten,
  filter(pipe(get("type"), isString))
);

function* nodesOf(node) {
  yield node;
  for (const child of childrenOf(node)) {
    yield* nodesOf(child);
  }
}

const allNodesOf = pipe(nodesOf, Array.from);

const namesUsedIn = pipe(
  allNodesOf,
  filter(hasType("Identifier")),
  pluck("name"),
  uniq
);

// The { a, b } of the parameters, and the ones inside of them: { a: { b } }
const destructuredNames = pipe(
  get("params"),
  flatMap(allNodesOf),
  filter(hasType("ObjectPattern")),
  flatMap(get("properties")),
  filter(hasType("ObjectProperty")),
  filter(pipe(get("value"), hasType("Identifier")))
);

const unusedNames = (node) =>
  pipe(
    node,
    destructuredNames,
    filterOut(pipe(get("value.name"), isIn(namesUsedIn(node.body))))
  );

const blankComma = callProp("replace", /^(\s*),/, "$1 ");

const parse = (code) => parsers.babel.parse(code, {});

// The generator gives every function all the names that it may need, such as ({ config, getId }) => ...
// This removes the ones that the function does not use.
// It does not look for the names used in default values, because the generator writes none.
// Spaces take the place of a name, so that the positions of the other ones do not change.
export const removeUnusedParameters = (code) =>
  pipe(
    code,
    parse,
    allNodesOf,
    filter(hasType("ArrowFunctionExpression")),
    flatMap(unusedNames),
    reduce(
      (text, { start, end }) =>
        `${text.slice(0, start)}${" ".repeat(end - start)}${blankComma(
          text.slice(end)
        )}`,
      code
    )
  );
