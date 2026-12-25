import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, forEach, gt, pipe, tap } from "riocuru";
import { load, loadAll, loadJson } from "../yaml.js";

const testLoad = ([name, text, expected]) =>
  it(name, () => {
    assert.deepEqual(load(text), expected);
  });

const testFailure = ([name, text, message]) =>
  it(name, () => {
    assert.throws(() => load(text), message);
  });

const manifest = `
apiVersion: v1 # a comment
kind: ConfigMap
metadata:
  name: config
  labels: { app: "web", tier: 'back' }
data:
  script: |
    #!/bin/sh
    echo "a: b"

      exit 0
  text: >-
    one
    two

    three
items:
- key: a
  path: a.conf

- - nested
  -   key: b
      path: b.conf
-
  key: c
empty:
`;

const manifestValue = {
  apiVersion: "v1",
  kind: "ConfigMap",
  metadata: { name: "config", labels: { app: "web", tier: "back" } },
  data: {
    script: '#!/bin/sh\necho "a: b"\n\n  exit 0\n',
    text: "one two\nthree",
  },
  items: [
    { key: "a", path: "a.conf" },
    ["nested", { key: "b", path: "b.conf" }],
    { key: "c" },
  ],
  empty: null,
};

const collections = [
  ["a manifest", manifest, manifestValue],
  ["Windows new lines", manifest.replaceAll("\n", "\r\n"), manifestValue],
  ["a byte order mark", "\ufeffa: 1", { a: 1 }],
  ["json", JSON.stringify(manifestValue, null, "\t"), manifestValue],
  [
    "flow collections",
    "[a, b: c, {d, e: , f: [ ]}, # comment\n 'g': h, ]",
    ["a", { b: "c" }, { d: null, e: null, f: [] }, { g: "h" }],
  ],
  [
    "the keys are texts",
    "1: a\nnull: b\n'c d': e\n",
    { 1: "a", null: "b", "c d": "e" },
  ],
  [
    "a key like __proto__",
    "__proto__: a",
    Object.fromEntries([["__proto__", "a"]]),
  ],
  ["empty items", "-\n- a\n-", [null, "a", null]],
  ["a sequence after ---", "--- - a\n    - b", ["a", "b"]],
  ["a tab after a dash", "-\ta", ["a"]],
  ["a non-breaking space is not a space", "a: b\u00a0#c", { a: "b\u00a0#c" }],
];

describe("collections", () => {
  pipe(collections, forEach(testLoad));
});

const quotesAndBlocks = [
  [
    "without quotes",
    "a: b#c d:e -f\n  - g\n\n\n  h # i",
    { a: "b#c d:e -f - g\n\nh" },
  ],
  ["single quotes", "'it''s  \n  a\n\n  text'", "it's a\ntext"],
  [
    "double quotes",
    String.raw`"\x41\u00e9\U0001F680\t\"\\ \/ a \
           b   
          c"`,
    'Aé🚀\t"\\ / a b c',
  ],
  ["|- without the last new line", "a: |-\n  b\n\nc: d", { a: "b", c: "d" }],
  ["|+ with every new line", "a: |+\n  b\n\nc: d", { a: "b\n\n", c: "d" }],
  ["an explicit indentation", "a: |1-\n  b\n c", { a: " b\nc" }],
  [
    "> keeps the lines with more spaces",
    ">\n a\n b\n\n  c\n  d\n e\n",
    "a b\n\n c\n d\ne\n",
  ],
  ["only blank lines", "a: |\n   \nb: |+\n\nc: >-", { a: "", b: "\n", c: "" }],
  ["only blank lines at the end", "|+\n  ", "\n"],
];

describe("texts", () => {
  pipe(quotesAndBlocks, forEach(testLoad));
});

const numbers = {
  0: 0,
  "-12": -12,
  "+1_000": 1000,
  "0x1F": 31,
  "0o17": 15,
  "-0b11": -3,
  1.5: 1.5,
  "-1.5e3": -1500,
  "1.": 1,
  ".5": 0.5,
  "-.inf": -Infinity,
  ".NaN": NaN,
};

const texts = ["1_", "0x", "1.2.3", "1e", "yes", "no", "Nil", "12:30"];

const values = [
  ["null", "[null, ~, Null, NULL]", [null, null, null, null]],
  ["booleans", "[true, False, TRUE]", [true, false, true]],
  ["-0", "-0", 0],
  ["constructor", "constructor", "constructor"],
  ["a day", "2001-12-14", new Date("2001-12-14")],
  [
    "times",
    "- 2001-12-14t21:59:43.1Z\n- 2001-12-14 21:59:43.1234 -5\n- 2001-12-15 0:00:00 +02:30\n- 2001-1-2 3:04:05",
    [
      new Date("2001-12-14T21:59:43.100Z"),
      new Date("2001-12-15T02:59:43.123Z"),
      new Date("2001-12-14T21:30:00Z"),
      new Date("2001-01-02T03:04:05Z"),
    ],
  ],
  [
    "tags",
    "[!!str 1, !!int '2', !!float 3, !!bool true, !!null '', !!seq [], !!map {}, ! 4, ! [5]]",
    ["1", 2, 3, true, null, [], {}, "4", [5]],
  ],
  [
    "a tag before a collection",
    "a: !!map\n  b: !!seq\n  - c",
    { a: { b: ["c"] } },
  ],
];

describe("values", () => {
  pipe(
    numbers,
    Object.entries,
    forEach(([text, number]) => testLoad([text, `[${text}]`, [number]]))
  );

  pipe(
    texts,
    forEach((text) => testLoad([`${text} is a text`, `[${text}]`, [text]]))
  );

  pipe(values, forEach(testLoad));

  it("loadJson has no dates and no merge keys", () => {
    assert.deepEqual(loadJson("a: 2001-12-14\n<<: { b: 0x10 }"), {
      a: "2001-12-14",
      "<<": { b: 16 },
    });
  });
});

const anchors = [
  [
    "aliases",
    "a: &a [1]\nb: *a\nc: &c !!str 2\nd: [*c, &e x, *e]\n*c : f",
    { a: [1], b: [1], c: "2", d: ["2", "x", "x"], 2: "f" },
  ],
  [
    "a merge key does not replace the other keys",
    "- &a { x: 1, y: 2 }\n- &b { y: 3, z: 4 }\n- x: 0\n  <<: [*a, *b]\n- <<: *a\n  y: 5",
    [
      { x: 1, y: 2 },
      { y: 3, z: 4 },
      { x: 0, y: 2, z: 4 },
      { x: 1, y: 5 },
    ],
  ],
];

describe("anchors", () => {
  pipe(anchors, forEach(testLoad));
});

const documents = [
  ["", []],
  ["# comment", []],
  ["---\n", [null]],
  ["a\n---\nb\n---", ["a", "b", null]],
  ["%YAML 1.2\n---\na: 1\n... # end\n...\nb", [{ a: 1 }, "b"]],
  ["--- |\n a\n---\nb", ["a\n", "b"]],
];

const documentsSingles = [
  ["load without a document", "", undefined],
  ["load one document", "a", "a"],
];

describe("documents", () => {
  pipe(
    documents,
    forEach(([text, expected]) =>
      it(JSON.stringify(text), () => {
        assert.deepEqual(loadAll(text), expected);
      })
    )
  );

  pipe(documentsSingles, forEach(testLoad));
});

const failures = [
  ["several documents", "a\n---\nb", /more than one document/],
  ["the line number", "a: 1\nb: [\n  1,\n  }", /at line 4/],
  ["two keys on a line", "a: b: c", /unexpected text at line 1/],
  ["more spaces", "a: 1\n  b: 2", /unexpected text|wrong indentation/],
  ["fewer spaces", "a:\n    b: 1\n  c: 2", /wrong indentation at line 3/],
  ["more spaces after a list", "a:\n  - b\n   - c\n    d: 1", /at line/],
  ["a key after a list", "- a\nb: 1", /wrong indentation/],
  ["a line without a key", "a: 1\nb", /missing key/],
  ["a tab in the indentation", "a:\n\tb: 1", /a tab in the indentation/],
  ["a tab after spaces", "a:\n  \tb: 1", /a tab in the indentation/],
  ["a mapping after a tab", "-\ta: 1", /unexpected text/],
  ["a duplicated key", "a: 1\nb: 2\na: 3", /duplicated key/],
  ["a wrong merge", "<<: 1", /<< needs a mapping/],
  ["an unknown alias", "a: *b", /unknown alias b/],
  ["an unknown tag", "a: !Ref b", /unknown tag !Ref/],
  ["a wrong tag", "a: !!int b", /not a !!int/],
  ["a wrong anchor", "a: &", /wrong anchor or tag/],
  ["a reserved character", "a: @b", /unexpected character/],
  ["an explicit key", "? a\n: b", /not supported/],
  ["a missing quote", "a: 'b", /missing '/],
  ["a missing double quote", 'a: "b', /missing "/],
  ["an unknown escape", String.raw`"\q"`, /unknown escape/],
  ["a marker in quotes", "'a\n---\nb'", /document marker/],
  ["a missing bracket", "[a", /missing comma or bracket/],
  ["a wrong bracket", "[a}", /unexpected character/],
  ["two commas", "[a,,b]", /unexpected character/],
  ["a wrong block header", "a: |x\n  b", /wrong block header/],
  ["a blank line with more spaces", "a: |\n    \n  b", /too many spaces/],
  ["a directive without a document", "%YAML 1.2\na: 1", /missing ---/],
  ["a control character", "a: 1\nb: \x07", /not printable at line 2/],
];

describe("errors", () => {
  pipe(failures, forEach(testFailure));
});

// A pattern that tries every way to split these texts would take forever.
const repeat = callProp("repeat", 50_000);

const slowTexts = {
  spaces: `a: b${repeat(" ")}c`,
  "spaces in quotes": `"a${repeat(" ")}b"`,
  "blank lines": `a: |\n${repeat("\n")}  b${repeat("\n")}c: d`,
};

const slowFailures = {
  "a missing double quote": `"${repeat("x")}`,
  "a missing quote": `'${repeat("''")}x`,
  "a comment without an end": `[${repeat("# a ")}`,
};

const assertFast = pipe(
  (run) => ({ run, start: performance.now() }),
  tap(({ run }) => run()),
  ({ start }) => performance.now() - start,
  gt(2000),
  assert
);

describe("a long text is read in a short time", () => {
  pipe(
    slowTexts,
    Object.entries,
    forEach(([name, text]) =>
      it(name, () => {
        assertFast(() => loadAll(text));
      })
    )
  );

  pipe(
    slowFailures,
    Object.entries,
    forEach(([name, text]) =>
      it(name, () => {
        assertFast(() => assert.throws(() => loadAll(text), /YAML/));
      })
    )
  );
});
