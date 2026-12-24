import {
  all,
  and,
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  get,
  map,
  not,
  pipe,
  pluck,
  size,
  some,
  switchCase,
  tap,
} from "riocuru";
import { fail } from "./cursor.js";
import { toValue } from "./node.js";

// Makes the object of a mapping from its entries.
// The value of a merge key, <<, is a mapping or a list of them.

const typeOf = (value) => Object.prototype.toString.call(value);

const isMapping = eq(typeOf, "[object Object]");

const toPairs = switchCase(
  get("isMerge"),
  pipe(({ value }) => [value], callProp("flat"), flatMap(Object.entries)),
  ({ key, value }) => [[key, value]]
);

const toObject = pipe(flatMap(toPairs), Object.fromEntries);

const mergesOf = filter(get("isMerge"));
const ownEntries = filterOut(get("isMerge"));

const checkDuplicates = (cursor) =>
  tap.if(
    pipe(ownEntries, pluck("key"), not(eq(size, (keys) => new Set(keys).size))),
    () => pipe(cursor, fail("a duplicated key"))
  );

const checkMerges = (cursor) =>
  tap.if(
    pipe(mergesOf, pluck("value"), callProp("flat"), some(not(isMapping))),
    () => pipe(cursor, fail("<< needs a mapping"))
  );

// All the keys in the order of the text, then the values that win:
// the ones of the first merges over the next ones, and the ones of the mapping itself over them.
const mergeObjects = (entries) => ({
  ...toObject(entries),
  ...pipe(
    entries,
    mergesOf,
    flatMap(toPairs),
    callProp("toReversed"),
    Object.fromEntries
  ),
  ...pipe(entries, ownEntries, toObject),
});

const isMergeKey = ({ schema }) =>
  and(() => schema.hasMerge, get("isPlain"), eq(get("text"), "<<"));

const toEntry = (cursor) =>
  all({
    key: pipe(get("key"), toValue(cursor), String),
    value: pipe(get("value"), toValue(cursor)),
    isMerge: pipe(get("key"), isMergeKey(cursor)),
  });

// The entries are nodes: [{ key, value }]
export const toMapping = (cursor) =>
  pipe(
    map(toEntry(cursor)),
    checkDuplicates(cursor),
    checkMerges(cursor),
    switchCase(some(get("isMerge")), mergeObjects, toObject)
  );
