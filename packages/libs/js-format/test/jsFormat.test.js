import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, forEach, get, pipe, size } from "riocuru";
import { format, formatWith, parse } from "../jsFormat.js";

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

describe("format, full JavaScript", () => {
  testCases([
    [
      "imports and exports",
      `import def,{b as c,a} from 'mod';export * from "other";export default def;`,
      `import def, { b as c, a } from "mod";\nexport * from "other";\nexport default def;\n`,
    ],
    [
      "operators and precedence",
      "const x = (a + b) * c - d / e; const y = a ?? (b || c);",
      "const x = (a + b) * c - d / e;\nconst y = a ?? (b || c);\n",
    ],
    [
      "ternary in arrow",
      "const f = (x) => (x ? 1 : 2);",
      "const f = (x) => (x ? 1 : 2);\n",
    ],
    [
      "statements and control flow",
      "if (a) return 1; else return 2;",
      "if (a) return 1;\nelse return 2;\n",
    ],
    [
      "loops and try/catch",
      "for (const x of xs) { try { f(x); } catch (e) { throw e; } }",
      "for (const x of xs) {\n  try {\n    f(x);\n  } catch (e) {\n    throw e;\n  }\n}\n",
    ],
    [
      "functions, async, spread, rest, defaults",
      "export async function run(a = 1, ...rest) { return await f(...rest); }",
      "export async function run(a = 1, ...rest) {\n  return await f(...rest);\n}\n",
    ],
    [
      "optional chaining, regex, new, class",
      "const ok = a?.b?.[0]?.(/x/i); const inst = new (class A {})();",
      "const ok = a?.b?.[0]?.(/x/i);\nconst inst = new (class A {})();\n",
    ],
    ["code in a function", "f(() => { a(); });", "f(() => {\n  a();\n});\n"],
    ["comment in an object", "f({ // a\n});", "f({\n  // a\n});\n"],
    [
      "trailing comment in array",
      'const xs = ["a", "b" // todo\n];',
      'const xs = [\n  "a",\n  "b", // todo\n];\n',
    ],
    [
      "side-effect, namespace, and attributed imports",
      `import "side";import * as ns from "m";import d, * as a from "x";import j from "./a.json" with { type: "json" };`,
      `import "side";\nimport * as ns from "m";\nimport d, * as a from "x";\nimport j from "./a.json" with { type: "json" };\n`,
    ],
    [
      "named, re-export, namespace, and default function exports",
      `export { a, b as c } from "m";export * as ns from "m";export default function () {}export function* gen() { yield; yield* xs; yield 1; }`,
      `export { a, b as c } from "m";\nexport * as ns from "m";\nexport default function () {}\nexport function* gen() {\n  yield;\n  yield* xs;\n  yield 1;\n}\n`,
    ],
    [
      "meta properties, dynamic import, tagged templates, this",
      "const u = import.meta.url; const t = new.target; const m = import(p); const s = tag`a${this.x}`;",
      "const u = import.meta.url;\nconst t = new.target;\nconst m = import(p);\nconst s = tag`a${this.x}`;\n",
    ],
    [
      "loops, do-while, for-in, for-await, break, continue, empty",
      "for (let i = 0; i < 3; i++) { if (i) continue; break; } for (const k in obj) ; for await (const v of xs) {} while (ok) --n; do { x(); } while (y);",
      "for (let i = 0; i < 3; i++) {\n  if (i) continue;\n  break;\n}\nfor (const k in obj) ;\nfor await (const v of xs) {}\nwhile (ok) --n;\ndo {\n  x();\n} while (y);\n",
    ],
    [
      "try without catch param and with finally",
      "try { a(); } catch { b(); } finally { c(); }",
      "try {\n  a();\n} catch {\n  b();\n} finally {\n  c();\n}\n",
    ],
    [
      "class declaration with extends, static, getters, setters, fields",
      "class Child extends Base { static n = 1; field; get x() { return 1; } set x(v) {} async *run() {} constructor() {} }",
      "class Child extends Base {\n  static n = 1;\n  field;\n  get x() {\n    return 1;\n  }\n  set x(v) {}\n  async *run() {}\n  constructor() {}\n}\n",
    ],
    [
      "object methods, getters, setters, spread, and destructuring patterns",
      "const o = { async m(a) {}, get p() { return 1; }, ...x, ...(a && b) }; const [h, , t = 1, ...rest] = arr; const { a: b = 2, ...more } = o;",
      "const o = {\n  async m(a) {},\n  get p() {\n    return 1;\n  },\n  ...x,\n  ...(a && b),\n};\nconst [h, , t = 1, ...rest] = arr;\nconst { a: b = 2, ...more } = o;\n",
    ],
    [
      "unary, update, bitwise, shift, exponentiation, assignment, sequence",
      "const r = typeof x; const b = (a & (c << 1)) ** 2; x ||= 1; const q = (f(), g());",
      "const r = typeof x;\nconst b = (a & (c << 1)) ** 2;\nx ||= 1;\nconst q = (f(), g());\n",
    ],
    [
      "hashbang and comments",
      "#!/usr/bin/env node\n\n/* @__PURE__ */ f(1); // end\nconst empty = [\n  // only\n];",
      "#!/usr/bin/env node\n\n/* @__PURE__ */ f(1); // end\nconst empty = [\n  // only\n];\n",
    ],
    [
      "curried arrows and test call hugging",
      'const curried = ({ a }) => (b) => a + b;\ntest("a test description that is quite long to verify hugging", () => {\n  f(1);\n});',
      'const curried =\n  ({ a }) =>\n  (b) =>\n    a + b;\ntest("a test description that is quite long to verify hugging", () => {\n  f(1);\n});\n',
    ],
    [
      "first-arg function hugging and multi-declarator",
      "setTimeout(() => {\n  run();\n}, 10);\nlet a = 1, b = 2;",
      "setTimeout(() => {\n  run();\n}, 10);\nlet a = 1,\n  b = 2;\n",
    ],
    [
      "arrow returning object member and chained ternary",
      "const f = (k) => ({ a: 1 })[k];\nconst g = (x) => (x === 1 ? 1 : x === 2 ? 2 : 3);",
      "const f = (k) => ({ a: 1 })[k];\nconst g = (x) => (x === 1 ? 1 : x === 2 ? 2 : 3);\n",
    ],
    [
      "inline block comments, trailing call comment, and single import",
      'import { a } from "m";\nconst v = /* c */ 1;\nconst w = 1 // t\n+ 2;\nf(a, b // trailing\n);',
      'import { a } from "m";\nconst v = /* c */ 1;\nconst w =\n  1 + // t\n  2;\nf(\n  a,\n  b, // trailing\n);\n',
    ],
    [
      "arrow returning tagged template or conditional starting with object",
      "const a = () => ({ x: 1 })`hi`;\nconst b = () => ({ x: 1 } ? 1 : 2) + 1;",
      "const a = () => ({ x: 1 })`hi`;\nconst b = () => (({ x: 1 }) ? 1 : 2) + 1;\n",
    ],
    [
      "new with member, computed member, call member, and no parens",
      "const a = new ns.Foo(); const b = new ns[k](); const c = new (require(p)[k])(); const d = new Bar;",
      "const a = new ns.Foo();\nconst b = new ns[k]();\nconst c = new (require(p)[k])();\nconst d = new Bar();\n",
    ],
    [
      "shorthand pattern default, modifier-named props, and class keys",
      'const { a = 1 } = o;\nconst m = { async: 1, get: 2 };\nclass C { get() {} [k]() {} "s"() {} }',
      "const { a = 1 } = o;\nconst m = { async: 1, get: 2 };\nclass C {\n  get() {}\n  [k]() {}\n  s() {}\n}\n",
    ],
    [
      "async function expression, async arrows, decimal, in, newline update",
      'const f = async function () {};\nconst g = async (x) => x;\nconst h = async => async;\nconst n = .5;\nconst ok = "a" in obj;\nvar v = 1;\nx\n++y;',
      'const f = async function () {};\nconst g = async (x) => x;\nconst h = (async) => async;\nconst n = .5;\nconst ok = "a" in obj;\nvar v = 1;\nx;\n++y;\n',
    ],
    ["hashbang only file", "#!/usr/bin/env node", "#!/usr/bin/env node\n"],
    [
      "switch statement and destructuring assignment statement",
      "switch (x) { case 1: case 2: f(); break; default: g(); }\nswitch (y) {}\n({ a, b } = o);",
      "switch (x) {\n  case 1:\n  case 2:\n    f();\n    break;\n  default:\n    g();\n}\nswitch (y) {}\n({ a, b } = o);\n",
    ],
  ]);

  it("supports trailingComma: es5 via formatWith", () =>
    assert.equal(
      formatWith({ trailingComma: "es5" })("pipe(\n  () => a,\n  () => b,\n);"),
      "pipe(\n  () => a,\n  () => b\n);\n"
    ));
});

describe("format, the comments", () => {
  testCases([
    ["in a template", "f(`${a /* b */}`);", "f(`${a /* b */}`);\n"],
    [
      "at the end of a line in a template",
      "f(`${a // b\n}`);",
      "f(\n  `${\n    a // b\n  }`,\n);\n",
    ],
    [
      "between two arguments",
      "f(a /* b */, c);\nf(a, /* b */ c);",
      "f(a /* b */, c);\nf(a, /* b */ c);\n",
    ],
    [
      "at the end of the line of an argument",
      "f(a, // b\nc);",
      "f(\n  a, // b\n  c,\n);\n",
    ],
    [
      "in empty parentheses",
      "f(/* a */);\nconst g = (/* b */) => c;\nnew A(/* d */);",
      "f(/* a */);\nconst g = (/* b */) => c;\nnew A(/* d */);\n",
    ],
    ["in an empty class", "class A {\n// b\n}", "class A {\n  // b\n}\n"],
    [
      "in a class",
      "class A {\n// b\nc() {}\n// d\n}",
      "class A {\n  // b\n  c() {}\n  // d\n}\n",
    ],
    [
      "in imports and exports",
      "import { a, // b\nc } from 'd';\nimport { /* e */ f } from 'g';\nexport { a, // h\nc };",
      'import {\n  a, // b\n  c,\n} from "d";\nimport { /* e */ f } from "g";\nexport {\n  a, // h\n  c,\n};\n',
    ],
    [
      "around else",
      "if (a) { b(); } // c\nelse { d(); }\nif (e) {\nf();\n}\n// g\nelse { h(); }",
      "if (a) {\n  b();\n} // c\nelse {\n  d();\n}\nif (e) {\n  f();\n}\n// g\nelse {\n  h();\n}\n",
    ],
    [
      "after the name of a key",
      "const a = { b: // c\n d };",
      "const a = {\n  // c\n  b: d,\n};\n",
    ],
    [
      "before a value",
      "const a = { b: /* c */ d };",
      "const a = { b: /* c */ d };\n",
    ],
    ["in a chain", "a.b()\n// c\n.d();", "a.b()\n  // c\n  .d();\n"],
    [
      "at the end of the line in a chain",
      "a() // b\n.c()\n.d();",
      "a() // b\n  .c()\n  .d();\n",
    ],
    [
      "in an operation",
      "const a = b + // c\nd;",
      "const a =\n  b + // c\n  d;\n",
    ],
    [
      "do not count in the width",
      'f([\n{ a: "aaaaaaaaaaaaaaaaaaaa", b: "bbbbbbbbbbbbbbbbbbbb" }, // aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n{ c }]);',
      'f([\n  { a: "aaaaaaaaaaaaaaaaaaaa", b: "bbbbbbbbbbbbbbbbbbbb" }, // aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n  { c },\n]);\n',
    ],
    [
      "with empty lines, after the code",
      "f();\n\n// a\n\n// b",
      "f();\n\n// a\n\n// b\n",
    ],
    ["with empty lines, without code", "// a\n\n// b", "// a\n\n// b\n"],
    [
      "before a returned value",
      "function f() {\nreturn ( // a\nb);\n}",
      "function f() {\n  return (\n    // a\n    b\n  );\n}\n",
    ],
    [
      "between curried functions",
      "const f = (a) =>\n// b\n(c) => d;",
      "const f =\n  (a) =>\n  // b\n  (c) =>\n    d;\n",
    ],
  ]);
});

describe("format, the comment after the name of a loop", () => {
  testCases([
    ["for", "for (const a /* b */ of c) {}", "for (const a /* b */ of c) {}\n"],
  ]);
});

describe("format, the comments in empty parentheses", () => {
  testCases([["at the end of the line", "f(// a\n);", "f(\n  // a\n);\n"]]);
});

describe("format, the operators", () => {
  testCases([
    [
      "on several lines",
      "const a = aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb && c;",
      "const a =\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&\n  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&\n  c;\n",
    ],
    [
      "with different precedences",
      "const a = aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa * 2 + bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb * 3;",
      "const a =\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa * 2 +\n  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb * 3;\n",
    ],
    [
      "with parentheses",
      "f((a + b) * c, a - (b - c), (a * b) % c, a % b + c, (a && b) || c, (a ?? b) || c, 2 ** (3 - a), (-a) ** b, a == b == c, a << 1 << 2);",
      "f(\n  (a + b) * c,\n  a - (b - c),\n  (a * b) % c,\n  (a % b) + c,\n  (a && b) || c,\n  (a ?? b) || c,\n  2 ** (3 - a),\n  (-a) ** b,\n  (a == b) == c,\n  (a << 1) << 2,\n);\n",
    ],
    [
      "an object after &&",
      "f({ ...(a && {\nb: 1 }) });",
      "f({\n  ...(a && {\n    b: 1,\n  }),\n});\n",
    ],
    [
      "an operation, then an object",
      "f(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbb && {\nc: 1 });",
      "f(\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&\n    bbbbbbbbbbbbbbbbbbbb && {\n      c: 1,\n    },\n);\n",
    ],
    [
      "an argument",
      "f(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa + bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb, c);",
      "f(\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa +\n    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb,\n  c,\n);\n",
    ],
    [
      "a condition",
      "if (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb) c();",
      "if (\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&\n  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n)\n  c();\n",
    ],
    [
      "a returned value",
      "function f() { return aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb; }",
      "function f() {\n  return (\n    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&\n    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n  );\n}\n",
    ],
    [
      "in brackets",
      "const c = !(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "const c = !(\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&\n  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n);\n",
    ],
    [
      "in a call of the result",
      "const c = (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa || bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb).d();",
      "const c = (\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa ||\n  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n).d();\n",
    ],
    ["in a template", "f(`a\n${b + c}`);", "f(`a\n${b + c}`);\n"],
    [
      "the test of a conditional",
      "const c = aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa === bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ? d : e;",
      "const c =\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa === bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n    ? d\n    : e;\n",
    ],
    [
      "double negation and signs",
      "f(!!a, -(-a), +(+b), typeof typeof a, (await b).c, !(await b));",
      "f(!!a, -(-a), +(+b), typeof typeof a, (await b).c, !(await b));\n",
    ],
  ]);
});

describe("format, the functions of functions", () => {
  testCases([
    [
      "with an object",
      "const f = ({ a }) => (b) => (c) => d;",
      "const f =\n  ({ a }) =>\n  (b) =>\n  (c) =>\n    d;\n",
    ],
    [
      "in a key",
      "f({ a: ({ b }) => () => [c, d] });",
      "f({\n  a:\n    ({ b }) =>\n    () => [c, d],\n});\n",
    ],
    [
      "too long",
      "const f = (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa) => (bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb) => c;",
      "const f =\n  (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa) =>\n  (bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb) =>\n    c;\n",
    ],
    [
      "as the last argument",
      "f(a, (b) => ({ c }) => { d(); });",
      "f(a, (b) => ({ c }) => {\n  d();\n});\n",
    ],
    [
      "as a default value",
      "function g({ f = ({}) => (a) => b(a) }) {}",
      "function g({\n  f = ({}) =>\n    (a) =>\n      b(a),\n}) {}\n",
    ],
    [
      "with a conditional",
      "const f = ({ a }) => (b) => b ? c : d;",
      "const f =\n  ({ a }) =>\n  (b) =>\n    b ? c : d;\n",
    ],
    [
      "with a list",
      "const f = ([, a, b]) => a;",
      "const f = ([, a, b]) => a;\n",
    ],
    ["with an assignment", "f((a) => (a.b = c));", "f((a) => (a.b = c));\n"],
  ]);
});

describe("format, the values of the names", () => {
  testCases([
    [
      "complex names",
      "const { a, b: c, d = 1 } = aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa();",
      "const {\n  a,\n  b: c,\n  d = 1,\n} = aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa();\n",
    ],
    [
      "nested names",
      "const { a: { b } } = c;",
      "const {\n  a: { b },\n} = c;\n",
    ],
    [
      "an awaited value",
      "const a = await aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa;",
      "const a =\n  await aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa;\n",
    ],
    [
      "require",
      'const a = require("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");',
      'const a = require("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");\n',
    ],
    ["a tagged template", "const a = b`c`;", "const a = b`c`;\n"],
    ["a sequence", "const a = (b, c);", "const a = (b, c);\n"],
  ]);
});

describe("format, the chains", () => {
  testCases([
    [
      "two calls",
      "const c = a.b(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa).c(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "const c = a\n  .b(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)\n  .c(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);\n",
    ],
    [
      "many calls",
      "const c = a.b(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa).c((d) => e).f(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "const c = a\n  .b(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)\n  .c((d) => e)\n  .f(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);\n",
    ],
    [
      "many calls with functions",
      "a.b(() => c).d(() => e).f(() => g);",
      "a.b(() => c)\n  .d(() => e)\n  .f(() => g);\n",
    ],
    [
      "this",
      "this.a.b.c().d().e((f) => g);",
      "this.a.b\n  .c()\n  .d()\n  .e((f) => g);\n",
    ],
    [
      "a class",
      "A.b(() => { c(); }).d(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa).e(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "A.b(() => {\n  c();\n})\n  .d(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)\n  .e(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);\n",
    ],
    [
      "a short name",
      "z.a(() => { c(); }).d(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa).e(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "z.a(() => {\n  c();\n})\n  .d(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)\n  .e(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);\n",
    ],
    [
      "indexes and brackets",
      "a.b()[0].c()[d].e()()();",
      "a.b()[0].c()[d].e()()();\n",
    ],
    [
      "simple arguments",
      "a.b(1).c(-d).e({ f, g: [h, , i] }).j(`k${l}`, /m/, n.o, p(q), import(r));",
      "a.b(1)\n  .c(-d)\n  .e({ f, g: [h, , i] })\n  .j(`k${l}`, /m/, n.o, p(q), import(r));\n",
    ],
    [
      "a long regular expression",
      "a.b(1).c(2).d(/a long regular expression/);",
      "a.b(1)\n  .c(2)\n  .d(/a long regular expression/);\n",
    ],
    [
      "a curried call",
      "const c = d(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa, e)(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "const c = d(\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,\n  e,\n)(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);\n",
    ],
    [
      "a chain in a member",
      "const c = a.b(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa).c(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb).d(e).f;",
      "const c = a\n  .b(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)\n  .c(bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb)\n  .d(e).f;\n",
    ],
    [
      "new",
      "new A().b();\nnew (a())();\nnew (a.b())();",
      "new A().b();\nnew (a())();\nnew (a.b())();\n",
    ],
    [
      "a last call with several lines",
      "a.b(() => c).d(() => { e(); });",
      "a.b(() => c).d(() => {\n  e();\n});\n",
    ],
  ]);
});

describe("format, the arguments", () => {
  testCases([
    [
      "hooks",
      "useEffect(() => { a(); }, [b, c]);",
      "useEffect(() => {\n  a();\n}, [b, c]);\n",
    ],
    [
      "a first function",
      "setTimeout(() => { a(); }, aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa);",
      "setTimeout(() => {\n  a();\n}, aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa);\n",
    ],
    [
      "a first function, then an object",
      "f(function () { a(); }, { b: 1 });",
      "f(\n  function () {\n    a();\n  },\n  { b: 1 },\n);\n",
    ],
    [
      "a first function and a value with several lines",
      "f(() => { a(); }, b(`c\nd`, e));",
      "f(\n  () => {\n    a();\n  },\n  b(\n    `c\nd`,\n    e,\n  ),\n);\n",
    ],
    ["empty lines", "f(a,\n\nb);", "f(\n  a,\n\n  b,\n);\n"],
    [
      "tests",
      'it.skip("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", async (t) => { b(); });\ntest("a", (t) => { b(); }, 100);',
      'it.skip("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", async (t) => {\n  b();\n});\ntest("a", (t) => {\n  b();\n}, 100);\n',
    ],
    [
      "require with a function",
      "describe(a, () => {});",
      "describe(a, () => {});\n",
    ],
    ["a template on its line", "f(\n`a\nb`);", "f(\n  `a\nb`,\n);\n"],
    [
      "spread",
      "f(...(await a), ...(b || c));",
      "f(...(await a), ...(b || c));\n",
    ],
    [
      "a conditional in the last function",
      "f((a) => b ? aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa : bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb);",
      "f((a) =>\n  b\n    ? aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n    : bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb,\n);\n",
    ],
  ]);
});

describe("format, the statements with blocks", () => {
  testCases([
    [
      "a block in a case",
      "switch (a) { case 1: { b(); } case 2: { c(); } d(); }",
      "switch (a) {\n  case 1: {\n    b();\n  }\n  case 2:\n    {\n      c();\n    }\n    d();\n}\n",
    ],
    [
      "a thrown operation",
      "throw aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa + bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb;",
      "throw (\n  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa +\n  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n);\n",
    ],
    [
      "functions and classes at the start",
      "(function () {})();\n(class {}).a;\nexport default (function () {})();",
      "(function () {})();\n(class {}).a;\nexport default (function () {})();\n",
    ],
    [
      "conditionals",
      "const a = b ? { c: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa, d: bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb } : [e];",
      "const a = b\n  ? {\n      c: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,\n      d: bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb,\n    }\n  : [e];\n",
    ],
    [
      "awaited conditions",
      "const a = (await b) ? c : d;",
      "const a = (await b) ? c : d;\n",
    ],
  ]);
});

describe("format, the names and the chains with comments", () => {
  testCases([
    [
      "after the value of a variable",
      "const a = b /* c */;\nlet d /* e */, f = 1 /* g */;",
      "const a = b; /* c */\nlet d /* e */,\n  f = 1; /* g */\n",
    ],
    [
      "before the name of a variable",
      "const /* a */ b = c;",
      "const /* a */ b = c;\n",
    ],
    [
      "members and calls as simple arguments",
      "a.b(c.d).e(f(g)).h(new I(j), !k, l++);",
      "a.b(c.d).e(f(g)).h(new I(j), !k, l++);\n",
    ],
    [
      "conditional arguments",
      "a.b(1).c(d ? e : f).g(h);",
      "a.b(1)\n  .c(d ? e : f)\n  .g(h);\n",
    ],
  ]);
});

describe("format, what is not supported", () => {
  pipe(
    [
      ["a missing bracket", "f(\n  [1, 2);", "expected ] at line 2, column 8"],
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
      [
        "an open comment",
        "/* a",
        "expected the end of the comment at line 1, column 1",
      ],
      [
        "parameters without a function",
        "const a = ();",
        "expected a name or a value at line 1, column 12",
      ],
      ["missing property name", "a.;", "expected a name at line 1, column 3"],
      [
        "a comment without a place",
        "for (;;) { break /* a */; }",
        "a comment would be lost",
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
