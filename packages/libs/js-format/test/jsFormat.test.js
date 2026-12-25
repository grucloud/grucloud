import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, forEach, get, pipe, size } from "riocuru";
import { format, parse } from "../jsFormat.js";

const equalTo = (expected) => (actual) => assert.equal(actual, expected);

// Formatting the result again changes nothing.
const formatsTo = (expected) => forEach(pipe(format, equalTo(expected)));

const testCases = forEach(([name, code, expected]) =>
  it(name, () => pipe([code, expected], formatsTo(expected)))
);

const linesOf = pipe(
  format,
  callProp("trimEnd"),
  callProp("split", "\n"),
  size
);

const LONG = "a-long-name-that-takes-a-lot-of-space-on-the-line";

describe("format, the values", () => {
  testCases([
    ["nothing", "", ""],
    ["empty lines only", "\n\n", ""],
    ["names", "const a = b\n;", "const a = b;\n"],
    ["let, var and export", "export   let a=b;", "export let a = b;\n"],
    ["without the last semicolon", "const a = 1", "const a = 1;\n"],
    ["words", "f(true,false,null);", "f(true, false, null);\n"],
    [
      "numbers",
      "f(1.50,1.0,1E+21,1e-7,100);",
      "f(1.5, 1.0, 1e21, 1e-7, 100);\n",
    ],
    ["negative numbers", "f(- 1,-Infinity);", "f(-1, -Infinity);\n"],
    ["double quotes", "f('a');", 'f("a");\n'],
    [
      "quotes in quotes",
      `f('it\\'s','"a"',"\\"b\\"");`,
      `f("it's", '"a"', '"b"');\n`,
    ],
    ["both quotes", `f('"a\\'');`, `f("\\"a'");\n`],
    ["other escapes", String.raw`f("\n\\");`, `${String.raw`f("\n\\");`}\n`],
    ["parentheses", "f((a), ('b'));", 'f(a, "b");\n'],
    ["Windows line breaks", "f(a);\r\nf(b);\r\n", "f(a);\nf(b);\n"],
  ]);
});

describe("format, the objects", () => {
  testCases([
    ["on one line", "f({a:1,b:{},});", "f({ a: 1, b: {} });\n"],
    ["with a line break", "f({\na:1,b:2});", "f({\n  a: 1,\n  b: 2,\n});\n"],
    ["empty, with a line break", "f({\n});", "f({});\n"],
    [
      "too long",
      `f({ first: "${LONG}", second: "short" });`,
      `f({\n  first: "${LONG}",\n  second: "short",\n});\n`,
    ],
    [
      "quotes around the keys",
      `f({ "a": 1, "é": 1, "2": 1, "03": 1, "a-b": 1, 4: 1, 'c\\'': 1 });`,
      `f({ a: 1, é: 1, 2: 1, "03": 1, "a-b": 1, 4: 1, "c'": 1 });\n`,
    ],
    ["shorthand", "f({ a , b });", "f({ a, b });\n"],
    [
      "computed keys",
      "f({[`a${b}`]:1,[c]:2});",
      "f({ [`a${b}`]: 1, [c]: 2 });\n",
    ],
    [
      "a call in a computed key",
      "f({ [`a${b({ c: 1 })}`]: `d` });",
      "f({ [`a${b({ c: 1 })}`]: `d` });\n",
    ],
    [
      "one empty line is kept",
      "f({\n\na: 1,\n\n\nb: 2,\n\n});",
      "f({\n  a: 1,\n\n  b: 2,\n});\n",
    ],
    [
      "a long string on the next line",
      `f({\ndescription: "${LONG}-${LONG}" });`,
      `f({\n  description:\n    "${LONG}-${LONG}",\n});\n`,
    ],
    [
      "unless the key is short",
      `f({\nid: "${LONG}-${LONG}" });`,
      `f({\n  id: "${LONG}-${LONG}",\n});\n`,
    ],
    [
      "a long chain on the next line",
      `f({\ndescription: config.${"a".repeat(40)}(b).${"c".repeat(20)} });`,
      `f({\n  description:\n    config.${"a".repeat(40)}(b).${"c".repeat(
        20
      )},\n});\n`,
    ],
    [
      "a long name on the next line",
      `f({\ndescription: ${"a".repeat(70)} });`,
      `f({\n  description:\n    ${"a".repeat(70)},\n});\n`,
    ],
  ]);
});

describe("format, the arrays", () => {
  testCases([
    ["on one line", "f([a,[],'b',]);", 'f([a, [], "b"]);\n'],
    [
      "too long",
      `const a = ["${LONG}","${LONG}"];`,
      `const a = [\n  "${LONG}",\n  "${LONG}",\n];\n`,
    ],
    [
      "several objects with several keys",
      "const a = [{b:1,c:2},{b:3,c:4}];",
      "const a = [\n  { b: 1, c: 2 },\n  { b: 3, c: 4 },\n];\n",
    ],
    [
      "several arrays with several items",
      "const a = [[1,2],[3,4]];",
      "const a = [\n  [1, 2],\n  [3, 4],\n];\n",
    ],
    ["short numbers", "const a = [80,-1];", "const a = [80, -1];\n"],
    [
      "numbers on several lines",
      `const a = [${"1000,".repeat(15)}-1];`,
      `const a = [\n  ${"1000, ".repeat(12)}1000,\n  1000, 1000, -1,\n];\n`,
    ],
    [
      "an empty line",
      `const a = [{\nb: 1 },\n\n"c"];`,
      `const a = [\n  {\n    b: 1,\n  },\n\n  "c",\n];\n`,
    ],
  ]);
});

describe("format, the templates", () => {
  testCases([
    [
      "an expression after another one on a line",
      "f({\na: [`b\n${c()}${f({\nd: 1 })}`] });",
      "f({\n  a: [\n    `b\n${c()}${f({\n      d: 1,\n    })}`,\n  ],\n});\n",
    ],
    ["empty", "f(``);", "f(``);\n"],
    ["names", "f(`a${ b.c }d${e[0]}`);", "f(`a${b.c}d${e[0]}`);\n"],
    ["escapes", "f(`\\`$a\\${b}`);", "f(`\\`$a\\${b}`);\n"],
    [
      "several lines",
      "const a = `b\n  c \n\nd`;",
      "const a = `b\n  c \n\nd`;\n",
    ],
    ["several lines as the only argument", "f(`a\nb`);", "f(`a\nb`);\n"],
    [
      "several lines as the result of a function",
      "f(() => `a\nb`);",
      "f(\n  () => `a\nb`,\n);\n",
    ],
    [
      "a call",
      "const a = `b:${config.accountId( )}:${config.region}`;",
      "const a = `b:${config.accountId()}:${config.region}`;\n",
    ],
    [
      "an expression with several lines",
      "const a = `b${f({\nc: 1 })}`;",
      "const a = `b${f({\n  c: 1,\n})}`;\n",
    ],
    [
      "an expression aligned with its line",
      "const a = `b\n    ${f({\nc: 1 })} ${f({\nd: 1 })}`;",
      "const a = `b\n    ${f({\n      c: 1,\n    })} ${f({\n      d: 1,\n    })}`;\n",
    ],
    [
      "an expression at the start of a line",
      "f({\na: [`b\n${f({\nc: 1 })}`] });",
      "f({\n  a: [\n    `b\n${f({\n  c: 1,\n})}`,\n  ],\n});\n",
    ],
  ]);
});

describe("format, the functions", () => {
  testCases([
    ["parameters", "f(()=>a,);", "f(() => a);\n"],
    ["one name", "f(a=>b);", "f((a) => b);\n"],
    [
      "an object",
      "f(({a,b:{c},d:e})=>({}));",
      "f(({ a, b: { c }, d: e }) => ({}));\n",
    ],
    [
      "other names for the parameters",
      "f(({ region: a }) => [a]);",
      "f(({ region: a }) => [a]);\n",
    ],
    ["a function", "f(a=>b=>c);", "f((a) => (b) => c);\n"],
    [
      "too many parameters",
      `const a = ({ ${"a".repeat(40)}, ${"b".repeat(40)} }) => [];`,
      `const a = ({\n  ${"a".repeat(40)},\n  ${"b".repeat(40)},\n}) => [];\n`,
    ],
    [
      "long parameters",
      `const a = (${"a".repeat(40)}, ${"b".repeat(40)}) => [];`,
      `const a = (\n  ${"a".repeat(40)},\n  ${"b".repeat(40)},\n) => [];\n`,
    ],
    [
      "a long result",
      `const a = () => \`${LONG}${LONG}\`;`,
      `const a = () =>\n  \`${LONG}${LONG}\`;\n`,
    ],
    ["without code", "f(() => { });", "f(() => {});\n"],
    [
      "with a comment",
      "f({\na: multiline(()=>{/*\nb\n  c  \n*/}) });",
      "f({\n  a: multiline(() => {\n    /*\nb\n  c  \n*/\n  }),\n});\n",
    ],
    [
      "with several comments",
      "f(() => {\n// a  \n\n// b\n});",
      "f(() => {\n  // a\n  // b\n});\n",
    ],
  ]);
});

describe("format, the calls", () => {
  testCases([
    [
      "a name longer than the line",
      `${"a".repeat(80)}({ b: 1 });`,
      `${"a".repeat(80)}(\n  { b: 1 },\n);\n`,
    ],
    ["names", "a . b ( ) ;", "a.b();\n"],
    ["calls after calls", "a(b)(c).d();", "a(b)(c).d();\n"],
    ["brackets", "a[ 0 ].b['c-d'][e];", 'a[0].b["c-d"][e];\n'],
    [
      "a long name",
      `f(${"a".repeat(40)}.${"b".repeat(20)}.${"c".repeat(20)});`,
      `f(\n  ${"a".repeat(40)}.${"b".repeat(20)}\n    .${"c".repeat(
        20
      )},\n);\n`,
    ],
    [
      "too long",
      `f("${LONG}", "${LONG}");`,
      `f(\n  "${LONG}",\n  "${LONG}",\n);\n`,
    ],
    [
      "the last argument is an object",
      `f(a, { b: "${LONG}", c: "short text" });`,
      `f(a, {\n  b: "${LONG}",\n  c: "short text",\n});\n`,
    ],
    [
      "the other arguments have several lines",
      "f({\na: 1 }, () => ({}));",
      "f(\n  {\n    a: 1,\n  },\n  () => ({}),\n);\n",
    ],
    [
      "nothing fits before the last argument",
      `f("${LONG}", "${LONG}", { a: 1 });`,
      `f(\n  "${LONG}",\n  "${LONG}",\n  { a: 1 },\n);\n`,
    ],
    [
      "the last argument is a function with a call",
      `f(() => g("${LONG}", "short text long"));`,
      `f(() =>\n  g("${LONG}", "short text long"),\n);\n`,
    ],
    [
      "several functions",
      "pipe(() => a, g(() => b));",
      "pipe(\n  () => a,\n  g(() => b),\n);\n",
    ],
    [
      "a function in a function",
      "f(a => b => [c]);",
      "f((a) => (b) => [c]);\n",
    ],
    ["a function and an array", "f(() => a, [b]);", "f(() => a, [b]);\n"],
    ["numbers at the end", "f(a, [1, 2]);", "f(a, [1, 2]);\n"],
  ]);
});

describe("format, the width", () => {
  pipe(
    [
      ["letters", "a", 72],
      ["Asian characters", "日本", 18],
      ["emojis", "👩‍💻", 36],
      ["marks", "e\u0301", 72],
    ],
    forEach(([name, text, count]) =>
      it(name, () => {
        assert.equal(linesOf(`f(["${text.repeat(count)}"]);`), 1);
        assert.equal(linesOf(`f(["${text.repeat(count)}a"]);`), 3);
      })
    )
  );
});

describe("format, the statements", () => {
  testCases([
    [
      "generated code",
      `
// Generated by 'gc gencode'

export const createResources = ({ riocuru: { pipe } }) => [
  {type:"Vpc",group:'EC2',name: ({config}) => \`vpc-\${config.region}\`,
properties: ({config, getId}) => ({
"CidrBlock": "10.0.0.0/16",
"Tags": [{
"Key": "a",
"Value": 1,}],}),dependencies: ({ config }) =>({ 
       subnets: ["a","b"],
key: "k"
     }),},
];
`,
      `// Generated by 'gc gencode'

export const createResources = ({ riocuru: { pipe } }) => [
  {
    type: "Vpc",
    group: "EC2",
    name: ({ config }) => \`vpc-\${config.region}\`,
    properties: ({ config, getId }) => ({
      CidrBlock: "10.0.0.0/16",
      Tags: [
        {
          Key: "a",
          Value: 1,
        },
      ],
    }),
    dependencies: ({ config }) => ({
      subnets: ["a", "b"],
      key: "k",
    }),
  },
];
`,
    ],
    ["several statements", "f(a);f(b);\n\n\nf(c);", "f(a);\nf(b);\n\nf(c);\n"],
    ["comments", "/* a\n b */\n// c\n\nf(a);", "/* a\n b */\n// c\n\nf(a);\n"],
  ]);
});

describe("format, what is not supported", () => {
  pipe(
    [
      ["an operator", "f(a + b);", "expected a comma at line 1, column 4"],
      [
        "a missing bracket",
        "f(\n  [1, 2);",
        "expected a name or a value at line 2, column 8",
      ],
      [
        "a missing value",
        "const a = ;",
        "expected a name or a value at line 1, column 11",
      ],
      [
        "a missing quote",
        'f("a\n");',
        "expected the end of the string at line 1, column 3",
      ],
      ["a missing back quote", "f(`a", "expected ` at line 1, column 5"],
      [
        "an octal number",
        "f(017);",
        "expected a decimal number at line 1, column 3",
      ],
      ["a statement", "if (a) {}", "expected ; at line 1, column 7"],
      [
        "an open comment",
        "/* a",
        "expected the end of the comment at line 1, column 1",
      ],
      [
        "a comment in an object",
        "f({ // a\n});",
        "expected a name or a value at line 1, column 5",
      ],
      [
        "code in a function",
        "f(() => { a(); });",
        "expected } at line 1, column 10",
      ],
      [
        "parameters without a function",
        "const a = ();",
        "expected a name or a value at line 1, column 12",
      ],
    ],
    forEach(([name, code, message]) =>
      it(name, () =>
        assert.throws(() => format(code), {
          name: "SyntaxError",
          message: `JavaScript: ${message}`,
        })
      )
    )
  );
});

describe("parse", () => {
  it("gives the positions", () =>
    pipe(
      "f( { a : b } );",
      parse,
      get("body.0.expression.arguments.0.properties.0"),
      ({ type, key, start, end }) =>
        assert.deepEqual(
          { type, name: key.name, start, end },
          { type: "ObjectProperty", name: "a", start: 5, end: 10 }
        )
    ));
});
