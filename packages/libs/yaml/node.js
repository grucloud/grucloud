import {
  all,
  callProp,
  eq,
  filter,
  find,
  get,
  has,
  isEmpty,
  isString,
  map,
  not,
  objOf,
  or,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { fail, isAt, take } from "./cursor.js";

// A node is a text { text, isPlain }, or already a value { value }.

export const EMPTY = { text: "", isPlain: true };

const typeOf = (value) => Object.prototype.toString.call(value);
const hasType = (type) => eq(typeOf, `[object ${type}]`);

// The values that a tag accepts
const TAGS = {
  "!!str": isString,
  "!!int": Number.isInteger,
  "!!float": hasType("Number"),
  "!!bool": hasType("Boolean"),
  "!!null": hasType("Null"),
  "!!seq": Array.isArray,
  "!!map": hasType("Object"),
};

const resolveText = ({ cursor, node }) =>
  pipe(node, get("text"), cursor.schema.resolve);

const readUntagged = switchCase(
  pipe(get("node"), has("value")),
  get("node.value"),
  get("node.isPlain"),
  resolveText,
  get("node.text")
);

const readTagged = switchCase(
  pipe(get("node"), has("value")),
  get("node.value"),
  // "!" makes a text of what would be a number, for instance.
  or(eq(get("tag"), "!"), eq(get("tag"), "!!str")),
  get("node.text"),
  resolveText
);

const checkTag = ({ cursor, tag }) =>
  tap.if(not(pipe(TAGS, get([tag]))), () =>
    pipe(cursor, fail(`the value is not a ${tag}`))
  );

const toTaggedValue = (params) => pipe(params, readTagged, checkTag(params));

const isKnownTag = ({ tag }) => Object.hasOwn(TAGS, tag);

const readValue = switchCase(
  not(get("tag")),
  readUntagged,
  eq(get("tag"), "!"),
  readTagged,
  isKnownTag,
  toTaggedValue,
  ({ cursor, tag }) => pipe(cursor, fail(`unknown tag ${tag}`))
);

// The value of a node without a tag
export const toValue = (cursor) => (node) => readValue({ cursor, node });

const PROPERTY =
  /(?:&[^ \t\n,[\]{}]+|!(?:<[^ \t\n>]*>|[^ \t\n,[\]{}]*))(?=[ \t\n,[\]{}])[ \t]*/y;

export const hasProperties = isAt(/[&!]/y);

const firstCharacter = callProp("slice", 0, 1);

// An anchor and a tag, in any order: { anchor, tag }
const readProperties = (cursor) =>
  pipe(
    [PROPERTY, PROPERTY],
    map((regex) => take(regex)(cursor)),
    filter(Boolean),
    map(callProp("trimEnd")),
    tap.if(isEmpty, () => pipe(cursor, fail("a wrong anchor or tag"))),
    all({
      anchor: find(callProp("startsWith", "&")),
      tag: find(callProp("startsWith", "!")),
    })
  );

const keepAnchor = ({ cursor, anchor }) =>
  tap.if(
    () => anchor,
    ({ value }) => {
      cursor.anchors.set(anchor.slice(1), value);
    }
  );

// Reads the properties of a node, then the node with `readNode(cursor)`.
export const withProperties = (readNode) => (cursor) =>
  pipe(cursor, readProperties, ({ anchor, tag }) =>
    pipe(
      cursor,
      readNode,
      (node) => ({ cursor, node, tag }),
      readValue,
      objOf("value"),
      keepAnchor({ cursor, anchor })
    )
  );

const checkAlias = (cursor) => (name) =>
  pipe(
    cursor,
    get("anchors"),
    tap.if(not(callProp("has", name)), () =>
      pipe(cursor, fail(`unknown alias ${name}`))
    ),
    callProp("get", name)
  );

export const readAlias = (cursor) =>
  pipe(
    cursor,
    take(/\*[^ \t\n,[\]{}]+/y),
    callProp("slice", 1),
    checkAlias(cursor),
    objOf("value")
  );
