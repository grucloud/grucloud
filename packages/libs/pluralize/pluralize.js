import {
  append,
  callProp,
  eq,
  identity,
  pipe,
  prepend,
  switchCase,
} from "riocuru";

const matches = (pattern) => (word) => pattern.test(word);

// The first matching ending decides, so the order matters.
export const plural = switchCase(
  matches(/data$/i),
  identity,
  matches(/[^aeiou]y$/i),
  callProp("replace", /y$/i, "ies"),
  // address, prefix, patch, hash, status, alias
  matches(/(?:ss|x|ch|sh|[^aou]us|alias)$/i),
  append("es"),
  matches(/s$/i),
  identity,
  append("s")
);

export const singular = switchCase(
  matches(/data$/i),
  callProp("replace", /a$/i, "um"),
  matches(/(?:ss|x|ch|sh|[^aou]us|alias)es$/i),
  callProp("replace", /es$/i, ""),
  // Already singular: address, status, alias
  matches(/(?:ss|[^aou]us|alias)$/i),
  identity,
  matches(/ies$/i),
  callProp("replace", /ies$/i, "y"),
  callProp("replace", /s$/i, "")
);

// countOf("resource")(2) => "2 resources"
export const countOf = (word) => (count) =>
  pipe(
    count,
    switchCase(
      eq(1),
      () => singular(word),
      () => plural(word)
    ),
    prepend(`${count} `)
  );
