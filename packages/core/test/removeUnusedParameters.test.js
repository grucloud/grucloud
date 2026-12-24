import assert from "node:assert/strict";
import { describe, it } from "node:test";
import prettier from "prettier";
import { forEach, pipe } from "riocuru";
import { removeUnusedParameters } from "../removeUnusedParameters.js";

const format = (code) => prettier.format(code, { parser: "babel" });

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

const cases = [
  ["the first name", "f(({ a, b }) => b);", "f(({ b }) => b);\n"],
  ["the last name", "f(({ a, b }) => a);", "f(({ a }) => a);\n"],
  ["names around another one", "f(({ a, b, c }) => b);", "f(({ b }) => b);\n"],
  ["every name", "f(({ a, b }) => 1);", "f(({}) => 1);\n"],
  ["with a trailing comma", "f(({ a, b, }) => a);", "f(({ a }) => a);\n"],
  [
    "names inside of a parameter",
    "f(({ riocuru: { a, b } }) => a());",
    "f(({ riocuru: { a } }) => a());\n",
  ],
  ["renamed", "f(({ a: b, c: d }) => d + a);", "f(({ c: d }) => d + a);\n"],
  [
    "in nested functions",
    "f(({ a, b }) => [a, ({ c, d }) => ({ e: d, g: b })]);",
    "f(({ a, b }) => [a, ({ d }) => ({ e: d, g: b })]);\n",
  ],
  [
    "a name that is only in a text, a key or a property",
    "f(({ a, b, c }) => ({ a: 'b', 'c': d.a.b }));",
    'f(({}) => ({ a: "b", c: d.a.b }));\n',
  ],
  [
    "unless it is in a shorthand",
    "f(({ a, b }) => ({ a }));",
    "f(({ a }) => ({ a }));\n",
  ],
  [
    "unless it is in a computed key",
    "f(({ a, b }) => ({ [a]: d[b] }));",
    "f(({ a, b }) => ({ [a]: d[b] }));\n",
  ],
  [
    "unless it is in a template",
    "f(({ a, b }) => `${a.c}-b`);",
    "f(({ a }) => `${a.c}-b`);\n",
  ],
  [
    "a name that is only in a comment",
    "f(({ a }) => /* a */ 1);",
    "f(({}) => /* a */ 1);\n",
  ],
  ["but not the other parameters", "f((a, b) => 1);", "f((a, b) => 1);\n"],
  [
    "after characters like é and 🚀",
    "g('é🚀', ({ a, b }) => b);",
    'g("é🚀", ({ b }) => b);\n',
  ],
];

describe("removeUnusedParameters", () => {
  pipe(
    cases,
    forEach(([name, code, expected]) =>
      it(name, () =>
        pipe(code, removeUnusedParameters, format, assertEqual(expected))
      )
    )
  );

  it("an empty file", () => {
    assert.equal(removeUnusedParameters(""), "");
  });
});
