import { stripVTControlCharacters } from "node:util";
import {
  all,
  append,
  identity,
  pluck,
  prepend,
  size,
  callProp,
  filter,
  flatMap,
  get,
  last,
  lte,
  map,
  objOf,
  pipe,
  reduce,
  switchCase,
  unless,
} from "riocuru";

// Texts of a terminal: their width in columns, and the escape codes that color them.

const sum = reduce((total, value) => total + value, 0);

const segmenter = new Intl.Segmenter();

const toSegments = (text) => segmenter.segment(text);

const toGraphemes = pipe(toSegments, Array.from, pluck("segment"));

// One column per character: ASCII, accented letters, punctuation and box characters
const isNarrow = (text) =>
  /^[\x20-\x7e\xa1-\xac\xae-\u02ff\u2010-\u2027\u2500-\u257f]*$/.test(text);

const isWide = (grapheme) =>
  /^(?:\p{Emoji_Presentation}|[\u1100-\u115f\u2e80-\u303e\u3041-\u4dbf\u4e00-\ua4cf\ua960-\ua97c\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6b\uff01-\uff60\uffe0-\uffe6\u{1f200}-\u{1f251}\u{20000}-\u{3fffd}])|\ufe0f/u.test(
    grapheme
  );

const isInvisible = (grapheme) =>
  /^[\p{Cc}\p{Cf}\p{Mn}\p{Me}]+$/u.test(grapheme);

const graphemeWidth = switchCase(isWide, 2, isInvisible, 0, 1);

export const textWidth = pipe(
  stripVTControlCharacters,
  switchCase(isNarrow, size, pipe(toGraphemes, map(graphemeWidth), sum))
);

const fits = (width) => lte(textWidth, width);

const toStyle = ({ on, off }) => ({
  closing: `\x1b[${off}m`,
  // The codes that turn the style on or off. 0, or nothing, turns every style off.
  codes: new RegExp(`\\x1b\\[(?:${on}|${off}|0?)(?:;\\d+)*m`, "g"),
  opening: new RegExp(`^\\x1b\\[(?:${on})[;m]`),
});

const styles = [
  { on: "1", off: "22" }, // bold
  { on: "3", off: "23" }, // italic
  { on: "4", off: "24" }, // underline
  { on: "7", off: "27" }, // inverse
  { on: "9", off: "29" }, // strikethrough
  { on: "4[0-8]|10[0-7]", off: "49" }, // background
  { on: "3[0-8]|9[0-7]", off: "39" }, // foreground
].map(toStyle);

// The styles still on at the end of the text: [{ code, closing }]
const openStyles = (text) =>
  pipe(
    styles,
    map(({ codes, closing, opening }) => ({
      code: last(text.match(codes) ?? []),
      closing,
      opening,
    })),
    filter(({ code, opening }) => opening.test(code))
  );

const closeStyles = pipe(
  all([identity, pipe(openStyles, pluck("closing"))]),
  callProp("flat"),
  callProp("join", "")
);

const reopenStyles = pipe(
  openStyles,
  pluck("code"),
  callProp("toReversed"),
  callProp("join", "")
);

function* styleEachLine({ lines, prefix }) {
  for (const line of lines) {
    const styled = `${prefix}${line}`;
    yield closeStyles(styled);
    prefix = reopenStyles(styled);
  }
}

// Closes the styles at the end of each line and opens them again on the next one,
// so that they don't leak on the borders.
export const styleLines = (lines) =>
  Array.from(styleEachLine({ lines, prefix: "" }));

const isEscapeCode = (text) => /^\x1b\[[\d;]*m$/.test(text);

// The escape codes and the visible characters
const toTokens = pipe(
  callProp("split", /(\x1b\[[\d;]*m)/),
  flatMap(switchCase(isEscapeCode, (code) => [code], toGraphemes))
);

function* withEnds({ tokens, end = 0 }) {
  for (const token of tokens) {
    end += textWidth(token);
    yield { token, end };
  }
}

const takeWidth = (width) =>
  pipe(
    toTokens,
    objOf("tokens"),
    withEnds,
    Array.from,
    filter(lte(get("end"), width)),
    pluck("token"),
    callProp("join", ""),
    closeStyles
  );

// Cuts the text that doesn't fit, and ends it with an ellipsis.
export const truncate = (width) =>
  unless(fits(width), pipe(takeWidth(width - 1), append("…")));

export const padEnd = (width) =>
  pipe(
    all([identity, (text) => " ".repeat(Math.max(0, width - textWidth(text)))]),
    callProp("join", "")
  );

// Each chunk is a word and the spaces before it.
const toChunks = pipe(callProp("trimEnd"), callProp("split", /(?<=\S)(?=\s)/));

// Breaks a line between its words. A word longer than the width has its own line.
export const wrapLine = (width) =>
  pipe(toChunks, ([first, ...chunks]) =>
    pipe(
      chunks,
      reduce(
        (lines, chunk) =>
          pipe(
            chunk,
            prepend(last(lines)),
            switchCase(
              fits(width),
              (line) => [...lines.slice(0, -1), line],
              () => [...lines, chunk.trimStart()]
            )
          ),
        [first]
      )
    )
  );
