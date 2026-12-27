import {
  all,
  and,
  callProp,
  filter,
  find,
  first,
  flatMap,
  forEach,
  get,
  gte,
  identity,
  includes,
  isIn,
  isObject,
  isString,
  last,
  lte,
  not,
  or,
  pipe,
  switchCase,
  tap,
  unless,
} from "riocuru";

// Attaches comments collected during parsing to their nearest AST nodes
// as leadingComments, trailingComments, or danglingComments.

const SKIP_KEYS = [
  "type",
  "start",
  "end",
  "comments",
  "leadingComments",
  "trailingComments",
  "danglingComments",
  "isBeforeEmptyLine",
  "isExpanded",
  "hashbang",
];

const isAstNode = and(isObject, pipe(get("type"), isString));

const directChildren = pipe(
  Object.entries,
  filter(pipe(first, not(isIn(SKIP_KEYS)))),
  flatMap(
    pipe(
      get("1"),
      unless(Array.isArray, (v) => [v]),
    ),
  ),
  filter(isAstNode),
  callProp("toSorted", (a, b) => a.start - b.start),
);

const pushComment = (key) => (comment) =>
  tap((node) => {
    node[key] = [...(node[key] ?? []), comment];
  });

const encloses = (comment) =>
  and(lte(get("start"), comment.start), gte(get("end"), comment.end));

const findEnclosing = (comment) => (node) =>
  pipe(
    node,
    directChildren,
    find(encloses(comment)),
    switchCase(Boolean, findEnclosing(comment), () => node),
  );

const attachOne = (root) => (text) => (comment) =>
  pipe(
    root,
    findEnclosing(comment),
    all({
      enclosing: identity,
      children: directChildren,
    }),
    all({
      enclosing: get("enclosing"),
      preceding: pipe(
        get("children"),
        filter(lte(get("end"), comment.start)),
        last,
      ),
      following: pipe(get("children"), find(gte(get("start"), comment.end))),
    }),
    switchCase(
      and(not(get("preceding")), not(get("following"))),
      pipe(get("enclosing"), pushComment("danglingComments")(comment)),
      and(
        get("preceding"),
        pipe(
          get("preceding.end"),
          (from) => pipe(text, callProp("slice", from, comment.start)),
          not(includes("\n")),
        ),
        or(() => pipe(comment, not(get("isBlock"))), not(get("following"))),
      ),
      pipe(
        get("preceding"),
        pushComment("trailingComments")({ ...comment, isEndOfLine: true }),
      ),
      get("following"),
      ({ following }) =>
        pipe(
          following,
          pushComment("leadingComments")({
            ...comment,
            isInlineBlock: pipe(
              comment,
              and(get("isBlock"), not(get("isLineStart")), () =>
                pipe(
                  text,
                  callProp("slice", comment.end, following.start),
                  not(includes("\n")),
                ),
              ),
            ),
          }),
        ),
      pipe(
        get("preceding"),
        pushComment("trailingComments")({ ...comment, isEndOfLine: false }),
      ),
    ),
  );

export const attachComments = (text) =>
  tap((program) =>
    pipe(program, get("comments", []), forEach(attachOne(program)(text))),
  );
