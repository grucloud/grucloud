import {
  all,
  and,
  callProp,
  eq,
  filter,
  find,
  first,
  flatMap,
  forEach,
  get,
  gte,
  identity,
  includes,
  isEmpty,
  isIn,
  isObject,
  isString,
  last,
  lte,
  map,
  not,
  or,
  pipe,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import { lazy } from "./lazy.js";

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
  "parent",
  "role",
];

const isAstNode = and(isObject, pipe(get("type"), isString));

// The part of a template has no place in the code: its expression has one.
const withoutTemplatePart = when(
  eq(get("type"), "TemplatePart"),
  get("expression")
);

const directChildren = pipe(
  Object.entries,
  filter(pipe(first, not(isIn(SKIP_KEYS)))),
  flatMap(
    pipe(
      get("1"),
      unless(Array.isArray, (v) => [v])
    )
  ),
  map(withoutTemplatePart),
  filter(isAstNode),
  callProp("toSorted", (a, b) => a.start - b.start)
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
    switchCase(Boolean, findEnclosing(comment), () => node)
  );

const isBlank = callProp("match", /^(?:[^\S\n]|\()*$/);

const isOnSameLine = ({ text, comment, following }) =>
  pipe(
    text,
    callProp("slice", comment.end, following.start),
    not(includes("\n"))
  );

// The comment between the two nodes is after a comma, or there is none.
const isNextToFollowing = ({ text, comment, following }) =>
  pipe(text, callProp("slice", comment.end, following.start), isBlank);

// f(/* a */), (/* a */) => b and class A { /* a */ }
const isBefore = (regex) =>
  pipe(
    ({ text, comment }) => text.slice(comment.end),
    callProp("match", regex)
  );

const isInEmptyBrackets = or(
  and(
    pipe(
      get("enclosing"),
      ({ arguments: args, params }) => args ?? params,
      and(Boolean, isEmpty)
    ),
    isBefore(/^(?:\s|\/\*[^]*?\*\/|\/\/[^\n]*)*\)/)
  ),
  and(
    pipe(get("enclosing.type"), isIn(["ClassDeclaration", "ClassExpression"])),
    pipe(get("enclosing.body"), isEmpty),
    isBefore(/^(?:\s|\/\*[^]*?\*\/|\/\/[^\n]*)*\}/)
  )
);

const isBeforeElse = and(
  get("comment.isLineStart"),
  eq(get("enclosing.type"), "IfStatement"),
  get("following"),
  eq(get("enclosing.alternate"), get("following"))
);

// a: // comment
//   b: the comment goes before a.
// a // comment
//   .b: the comment is for the whole a.b
const isAfterKey = and(
  eq(get("enclosing.type"), "ObjectProperty"),
  not(get("comment.isBlock")),
  eq(get("enclosing.key"), get("preceding"))
);

const targetOfLeading = switchCase(
  isAfterKey,
  get("enclosing"),
  and(
    get("comment.isLineStart"),
    eq(get("enclosing.type"), "MemberExpression"),
    eq(get("following.type"), "Identifier")
  ),
  get("enclosing"),
  get("following")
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
      text: () => text,
      comment: () => comment,
      enclosing: get("enclosing"),
      preceding: pipe(
        get("children"),
        filter(lte(get("end"), comment.start)),
        last
      ),
      following: pipe(get("children"), find(gte(get("start"), comment.end))),
    }),
    switchCase(
      or(isInEmptyBrackets, and(not(get("preceding")), not(get("following")))),
      pipe(get("enclosing"), pushComment("danglingComments")(comment)),
      isBeforeElse,
      pipe(
        get("preceding"),
        pushComment("trailingComments")({ ...comment, isEndOfLine: false })
      ),
      and(
        get("preceding"),
        not(isAfterKey),
        pipe(
          get("preceding.end"),
          (from) => pipe(text, callProp("slice", from, comment.start)),
          not(includes("\n"))
        ),
        or(
          not(get("comment.isBlock")),
          not(get("following")),
          not(isNextToFollowing)
        )
      ),
      pipe(
        get("preceding"),
        pushComment("trailingComments")({ ...comment, isEndOfLine: true })
      ),
      get("following"),
      pipe(
        all({
          target: targetOfLeading,
          leading: pipe(
            and(get("comment.isBlock"), isOnSameLine),
            (isInlineBlock) => ({ ...comment, isInlineBlock })
          ),
        }),
        ({ target, leading }) =>
          pipe(target, pushComment("leadingComments")(leading))
      ),
      pipe(
        get("preceding"),
        pushComment("trailingComments")({ ...comment, isEndOfLine: false })
      )
    )
  );

export const attachComments = (text) =>
  tap((program) =>
    pipe(program, get("comments", []), forEach(attachOne(program)(text)))
  );

const linkTo = ({ parent, role }) =>
  pipe(
    tap((node) => {
      node.parent = parent;
      node.role = role;
    }),
    lazy(() => linkParents)
  );

// Gives to each node its parent, and the key it has there
export const linkParents = tap((parent) =>
  pipe(
    parent,
    Object.entries,
    filter(pipe(first, not(isIn(SKIP_KEYS)))),
    forEach(([role, value]) =>
      pipe(
        value,
        unless(Array.isArray, (v) => [v]),
        filter(isAstNode),
        forEach(linkTo({ parent, role }))
      )
    )
  )
);
