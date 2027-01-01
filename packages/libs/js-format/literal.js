import {
  takeLast,
  and,
  append,
  eq,
  gt,
  identity,
  map,
  or,
  pipe,
  prepend,
  size,
  switchCase,
  unless,
  endsWith,
  join,
  match,
  replace,
  slice,
  split,
  toLowerCase,
} from "riocuru";

// The texts, the numbers and the keys

const isAscii = (text) => /^[\x20-\x7e]*$/.test(text);

// The width in columns: 2 for the emojis and the Asian characters, 0 for the marks on other characters
export const textWidth = switchCase(
  isAscii,
  size,
  pipe(
    replace(
      /\p{RGI_Emoji}|[\u1100-\u115f\u2e80-\u303e\u3041-\u4dbf\u4e00-\ua4cf\ua960-\ua97c\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6b\uff01-\uff60\uffe0-\uffe6\u{1f200}-\u{1f251}\u{20000}-\u{3fffd}]/gv,
      "  "
    ),
    replace(/[\x00-\x1f\x7f-\x9f\u0300-\u036f]/g, ""),
    Array.from,
    size
  )
);

const countOf = (quote) => pipe(split(quote), size);

// Single quotes are for the texts that have more double quotes than single ones.
const quoteOf = switchCase(gt(countOf('"'), countOf("'")), "'", '"');

const removeEscape = takeLast(1);

// Only the quotes that are the same as the ones around the text are escaped.
const escapeLike = (quote) =>
  switchCase(
    endsWith(quote),
    pipe(removeEscape, prepend("\\")),
    or(endsWith('"'), endsWith("'")),
    removeEscape,
    identity
  );

const withQuotes = (quote) =>
  pipe(
    split(/(\\?["']|\\[^])/),
    map(escapeLike(quote)),
    join(""),
    prepend(quote),
    append(quote)
  );

// Prints a string with its quotes, from its code.
export const printString = pipe(slice(1, -1), (text) =>
  withQuotes(quoteOf(text))(text)
);

export const printNumber = pipe(
  toLowerCase,
  replace("+", ""),
  replace(/(?<=\.\d+?)0+(?=e|$)/, "")
);

const isKeyWithoutQuotes = or(
  match(/^[$_\p{L}][$_\p{L}\p{Nd}\p{M}]*$/u),
  and(match(/^\d+(?:\.\d+)?$/), eq(pipe(Number, String), identity))
);

// Prints the string of a key, without quotes when they are not needed.
export const printKeyString = (raw) =>
  pipe(
    raw,
    slice(1, -1),
    unless(isKeyWithoutQuotes, () => printString(raw))
  );
