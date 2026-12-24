import { stripVTControlCharacters } from "node:util";
import {
  append,
  callProp,
  filter,
  flatMap,
  get,
  lte,
  map,
  objOf,
  or,
  pipe,
  pluck,
  reduce,
  switchCase,
  unless,
} from "riocuru";

// The width of a text in columns of the terminal

const segmenter = new Intl.Segmenter();

const toSegments = (text) => segmenter.segment(text);

const toGraphemes = pipe(toSegments, Array.from, pluck("segment"));

// Emojis, and the Asian characters
const isWide = (grapheme) =>
  /^(?:\p{Emoji_Presentation}|[\u1100-\u115f\u2e80-\u303e\u3041-\u4dbf\u4e00-\ua4cf\ua960-\ua97c\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6b\uff01-\uff60\uffe0-\uffe6\u{1f200}-\u{1f251}\u{20000}-\u{3fffd}])|\ufe0f/u.test(
    grapheme
  );

const isInvisible = (grapheme) =>
  /^[\p{Cc}\p{Cf}\p{Mn}\p{Me}]+$/u.test(grapheme);

export const textWidth = pipe(
  stripVTControlCharacters,
  toGraphemes,
  map(switchCase(isWide, 2, isInvisible, 0, 1)),
  reduce((total, width) => total + width, 0)
);

const isColor = (text) => /^\x1b\[[\d;]*m$/.test(text);

// The colors and the visible characters
const toTokens = pipe(
  callProp("split", /(\x1b\[[\d;]*m)/),
  flatMap(switchCase(isColor, (color) => [color], toGraphemes))
);

function* withEnds({ tokens, end = 0 }) {
  for (const token of tokens) {
    end += textWidth(token);
    yield { token, end };
  }
}

// Every color is kept, so that the ones turned on are turned off.
const takeWidth = (width) =>
  pipe(
    toTokens,
    objOf("tokens"),
    withEnds,
    Array.from,
    filter(or(pipe(get("token"), isColor), lte(get("end"), width))),
    pluck("token"),
    callProp("join", "")
  );

// Cuts the text that doesn't fit, and ends it with an ellipsis.
export const truncate = (width) =>
  unless(lte(textWidth, width), pipe(takeWidth(width - 1), append("…")));
