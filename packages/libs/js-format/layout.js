import {
  all,
  and,
  assign,
  callProp,
  eq,
  every,
  filter,
  find,
  first,
  flatMap,
  get,
  gt,
  gte,
  identity,
  includes,
  isEmpty,
  isIn,
  last,
  lt,
  lte,
  map,
  not,
  or,
  pipe,
  pluck,
  reduce,
  set,
  size,
  some,
  switchCase,
  tap,
  when,
} from "riocuru";
import {
  afterSpace,
  brokenGroup,
  fill,
  firstFit,
  group,
  hardline,
  hasLine,
  indent,
  indentAt,
  isBroken,
  joinLines,
  line,
  softline,
  toFlatText,
  trailingComma,
} from "./doc.js";
import { lazy } from "./lazy.js";
import {
  printKeyString,
  printNumber,
  printString,
  textWidth,
} from "./literal.js";

// Turns the nodes of the code into documents, with the rules of Prettier.

const toLines = pipe(callProp("split", "\n"), joinLines);

const printLeadingComment = switchCase(
  get("isInlineBlock"),
  all([pipe(get("text"), toLines), " "]),
  all([
    pipe(get("text"), toLines),
    hardline,
    switchCase(get("isBeforeEmptyLine"), hardline, ""),
  ]),
);

const printTrailingComment = all([
  switchCase(get("isEndOfLine"), " ", hardline),
  pipe(get("text"), toLines),
  switchCase(get("isBlock"), "", hardline),
]);

const printTrailingAfterPunct = all([
  switchCase(get("isEndOfLine"), " ", hardline),
  pipe(get("text"), toLines),
]);

const leadingOf = pipe(
  get("leadingComments"),
  when(Boolean, map(printLeadingComment)),
);

const trailingCommentsOf = pipe(
  get("trailingComments"),
  when(Boolean, map(printTrailingComment)),
);

const withLeading = ({ node, doc }) =>
  pipe(
    node,
    leadingOf,
    switchCase(
      Boolean,
      (leading) => [leading, doc],
      () => doc,
    ),
  );

const withComments = ({ node, doc }) =>
  pipe(
    node,
    all({ leading: leadingOf, trailing: trailingCommentsOf }),
    switchCase(
      or(get("leading"), get("trailing")),
      ({ leading, trailing }) => [leading ?? "", doc, trailing ?? ""],
      () => doc,
    ),
  );

const commaConfig = new Map([
  ["callTrailingComma", trailingComma],
  ["hardCallComma", ","],
]);

const getCallTrailingComma = () => commaConfig.get("callTrailingComma");

const getHardCallComma = () => commaConfig.get("hardCallComma");

const setCommaConfig = pipe(
  eq(get("trailingComma"), "es5"),
  switchCase(
    Boolean,
    tap(() =>
      commaConfig.set("callTrailingComma", "").set("hardCallComma", ""),
    ),
    tap(() =>
      commaConfig.set("callTrailingComma", trailingComma).set(
        "hardCallComma",
        ",",
      ),
    ),
  ),
);

export const printNode = switchCase(
  Boolean,
  pipe(
    all({ node: identity, doc: (node) => PRINT[node.type](node) }),
    withComments,
  ),
  "",
);

export const printRoot = (options = {}) =>
  pipe(
    tap(() => setCommaConfig(options)),
    printNode,
  );

const printNodeNoTrailing = switchCase(
  Boolean,
  pipe(
    all({ node: identity, doc: (node) => PRINT[node.type](node) }),
    withLeading,
  ),
  "",
);

const trailingOf = pipe(
  get("trailingComments"),
  switchCase(Boolean, map(printTrailingAfterPunct), ""),
);

const isType = (types) => pipe(get("type"), isIn(types));

const hasSeveral = pipe(size, lt(1));

const hasOne = pipe(size, eq(1));

const parenthesize = (doc) => ["(", doc, ")"];

const enclose =
  ({ open, close, space = softline, comma = trailingComma }) =>
  (contents) => [open, indent([space, contents]), comma, space, close];

// Operator precedence for parenthesization
const PRECEDENCE = {
  "??": 1,
  "||": 2,
  "&&": 3,
  "|": 4,
  "^": 5,
  "&": 6,
  "==": 7,
  "!=": 7,
  "===": 7,
  "!==": 7,
  "<": 8,
  "<=": 8,
  ">": 8,
  ">=": 8,
  in: 8,
  instanceof: 8,
  "<<": 9,
  ">>": 9,
  ">>>": 9,
  "+": 10,
  "-": 10,
  "*": 11,
  "/": 11,
  "%": 11,
  "**": 12,
};

const LOWER_THAN_BINARY = [
  "ArrowFunctionExpression",
  "AssignmentExpression",
  "ConditionalExpression",
  "YieldExpression",
  "SequenceExpression",
];

const BITWISE_OPS = ["&", "|", "^"];
const SHIFT_OPS = ["<<", ">>", ">>>"];

const isBinaryOrLogical = isType(["BinaryExpression", "LogicalExpression"]);

const needsBinaryParens = pipe(
  assign({
    childPrec: ({ child }) => PRECEDENCE[child?.operator],
    parentPrec: ({ parentOp }) => PRECEDENCE[parentOp],
  }),
  switchCase(
    not(get("child")),
    false,
    pipe(get("child"), isType(LOWER_THAN_BINARY)),
    true,
    not(pipe(get("child"), isBinaryOrLogical)),
    false,
    ({ childPrec, parentPrec }) => lt(childPrec, parentPrec)(),
    true,
    and(
      eq(get("parentOp"), "??"),
      pipe(get("child.operator"), isIn(["&&", "||"])),
    ),
    true,
    and(
      pipe(get("parentOp"), isIn(["&&", "||"])),
      eq(get("child.operator"), "??"),
    ),
    true,
    and(
      pipe(get("parentOp"), isIn(BITWISE_OPS)),
      pipe(get("child.operator"), isIn(SHIFT_OPS)),
    ),
    true,
    and(
      pipe(get("parentOp"), isIn(SHIFT_OPS)),
      pipe(get("child.operator"), isIn(BITWISE_OPS)),
    ),
    true,
    and(eq(get("parentOp"), "||"), eq(get("child.operator"), "&&")),
    false,
    and(get("isRight"), eq(get("childPrec"), get("parentPrec"))),
    true,
    false,
  ),
);

const printChild = switchCase(
  get("needsParen"),
  pipe(get("node"), printNode, parenthesize),
  pipe(get("node"), printNode),
);

const isLineComment = not(get("isBlock"));

const hasTrailingComments = pipe(get("trailingComments"), not(isEmpty));

const hasLineTrailingComment = pipe(
  get("trailingComments", []),
  some(isLineComment),
);

const printItemBody = switchCase(Boolean, pipe(printNodeNoTrailing, group), "");

// The items and their commas. The empty line after an item is kept, unlike the other line breaks of the code.
const joinItems = (emptyLine) => (items) =>
  items.flatMap((item, idx) =>
    pipe(
      item,
      all({
        item: identity,
        isLast: eq(idx, items.length - 1),
        body: printItemBody,
        trail: trailingOf,
      }),
      switchCase(
        get("isLast"),
        switchCase(
          pipe(get("item"), hasTrailingComments),
          ({ body, trail }) => [body, trailingComma, trail],
          ({ body }) => [body],
        ),
        all([
          get("body"),
          ",",
          get("trail"),
          switchCase(pipe(get("item"), hasLineTrailingComment), hardline, line),
          switchCase(get("item.isBeforeEmptyLine"), emptyLine, ""),
        ]),
      ),
    ),
  );

// The arrays

const isNumber = or(
  isType(["NumericLiteral"]),
  and(
    isType(["UnaryExpression"]),
    eq(get("operator"), "-"),
    pipe(get("argument"), isType(["NumericLiteral"])),
  ),
);

const hasNoComments = and(
  pipe(get("leadingComments"), isEmpty),
  pipe(get("trailingComments"), isEmpty),
);

const isListOfNumbers = and(
  isType(["ArrayExpression"]),
  pipe(
    get("elements"),
    and(hasSeveral, every(and(Boolean, isNumber, hasNoComments))),
  ),
);

const isListOfCollections = pipe(
  get("elements"),
  and(
    hasSeveral,
    or(
      every(and(Boolean, pipe(get("properties", []), hasSeveral))),
      every(and(Boolean, pipe(get("elements", []), hasSeveral))),
    ),
  ),
);

const hasLastTrailingLineComment = and(
  not(isEmpty),
  pipe(last, hasTrailingComments),
);

const hasTrailingHole = and(not(isEmpty), pipe(last, eq(null)));

const arrayParts = switchCase(
  isListOfNumbers,
  pipe(
    get("elements"),
    map(pipe(printNode, toFlatText)),
    fill,
    enclose({ open: "[", close: "]", comma: "" }),
  ),
  (node) =>
    pipe(
      node,
      get("elements"),
      joinItems(softline),
      enclose({
        open: "[",
        close: "]",
        comma: pipe(
          node,
          get("elements"),
          switchCase(
            hasLastTrailingLineComment,
            "",
            hasTrailingHole,
            ",",
            trailingComma,
          ),
        ),
      }),
    ),
);

const formatDanglingComments = map((c, i) => [
  pipe(i, switchCase(lt(0), hardline, "")),
  toLines(c.text),
]);

const printDangling = ({ open, close }) =>
  switchCase(
    pipe(get("danglingComments"), not(isEmpty)),
    pipe(get("danglingComments"), formatDanglingComments, (comments) => [
      open,
      indent([hardline, comments]),
      hardline,
      close,
    ]),
    `${open}${close}`,
  );

const hasAnyLineTrailingComment = and(Boolean, some(hasLineTrailingComment));

const printArray = switchCase(
  pipe(get("elements"), isEmpty),
  printDangling({ open: "[", close: "]" }),
  or(isListOfCollections, pipe(get("elements"), hasAnyLineTrailingComment)),
  pipe(arrayParts, brokenGroup),
  pipe(arrayParts, group),
);

// The objects

const hasRestLast = pipe(last, isType(["RestElement"]));

const objectParts = switchCase(
  pipe(get("properties"), isEmpty),
  printDangling({ open: "{", close: "}" }),
  (node) =>
    pipe(
      node,
      get("properties"),
      joinItems(hardline),
      enclose({
        open: "{",
        close: "}",
        space: line,
        comma: pipe(
          node,
          get("properties"),
          switchCase(
            or(hasRestLast, hasLastTrailingLineComment),
            "",
            trailingComma,
          ),
        ),
      }),
    ),
);

const printObject = switchCase(
  pipe(get("properties"), isEmpty),
  objectParts,
  or(get("isExpanded"), pipe(get("properties"), hasAnyLineTrailingComment)),
  pipe(objectParts, brokenGroup),
  pipe(objectParts, group),
);

const printKey = switchCase(
  get("computed"),
  pipe(get("key"), printNode, (key) => ["[", key, "]"]),
  pipe(get("key"), isType(["StringLiteral"])),
  pipe(get("key.raw"), printKeyString),
  pipe(get("key"), printNode),
);

const isShortKey = and(not(hasLine), pipe(toFlatText, textWidth, gt(5)));

const isShortArgument = and(
  isType([
    "Identifier",
    "StringLiteral",
    "NumericLiteral",
    "BooleanLiteral",
    "NullLiteral",
    "UnaryExpression",
  ]),
  pipe(printNode, toFlatText, size, gte(20)),
);

// a.b.c() and a.b(c) have no good place for a line break.
const isPlainChain = switchCase(
  isType(["Identifier", "ThisExpression"]),
  true,
  isType(["MemberExpression"]),
  pipe(
    get("object"),
    lazy(() => isPlainChain),
  ),
  isType(["CallExpression"]),
  and(
    pipe(get("arguments"), or(isEmpty, and(hasOne, every(isShortArgument)))),
    pipe(
      get("callee"),
      lazy(() => isPlainChain),
    ),
  ),
  false,
);

const hasComplexParam = pipe(get("params"), some(not(isType(["Identifier"]))));

const hasComplexArrowInChain = switchCase(
  not(isType(["ArrowFunctionExpression"])),
  false,
  hasComplexParam,
  true,
  pipe(
    get("body"),
    lazy(() => hasComplexArrowInChain),
  ),
);

const hasComplexCurriedArrow = and(
  isType(["ArrowFunctionExpression"]),
  pipe(get("body"), isType(["ArrowFunctionExpression"])),
  hasComplexArrowInChain,
);

const startsOnNextLine = or(
  isType(["StringLiteral"]),
  hasComplexCurriedArrow,
  and(isType(["MemberExpression", "CallExpression"]), isPlainChain),
);

const staysOnSameLine = and(
  not(pipe(get("left"), hasLine)),
  or(
    get("isShort"),
    pipe(
      get("right"),
      isType(["TemplateLiteral", "BooleanLiteral", "NumericLiteral"]),
    ),
  ),
);

const nextLine = pipe((doc) => [line, doc], indent, group);

// The name and the value of a key or of a variable: { left, right, isShort }
const printAssignment = pipe(
  all({
    name: pipe(get("left"), group),
    value: pipe(
      get("right"),
      all({
        node: identity,
        needsParen: isType(["SequenceExpression"]),
      }),
      printChild,
    ),
    startsOnNextLine: and(
      not(get("isShort")),
      pipe(get("right"), startsOnNextLine),
    ),
    staysOnSameLine,
  }),
  switchCase(
    get("startsOnNextLine"),
    ({ name, value }) => [name, nextLine(value)],
    get("staysOnSameLine"),
    ({ name, value }) => [name, " ", value],
    ({ name, value }) => [name, afterSpace(value)],
  ),
  group,
);

const printProperty = switchCase(
  get("shorthand"),
  switchCase(
    pipe(get("value"), isType(["AssignmentPattern"])),
    pipe(get("value"), printNode),
    pipe(get("key"), printNode),
  ),
  pipe(
    all({ key: printKey, right: get("value") }),
    all({
      left: ({ key }) => [key, ":"],
      right: get("right"),
      isShort: pipe(get("key"), isShortKey),
    }),
    printAssignment,
  ),
);

const printObjectMethod = all([
  all([
    switchCase(get("async"), "async ", ""),
    switchCase(
      pipe(get("kind"), isIn(["get", "set"])),
      ({ kind }) => `${kind} `,
      "",
    ),
    switchCase(get("generator"), "*", ""),
  ]),
  printKey,
  pipe(
    lazy(() => printParameters),
    group,
  ),
  " ",
  pipe(get("body"), printNode),
]);

// The templates

const isAtom = isType([
  "Identifier",
  "StringLiteral",
  "NumericLiteral",
  "BooleanLiteral",
  "NullLiteral",
]);

const isSimple = or(
  isAtom,
  and(
    isType(["MemberExpression"]),
    pipe(get("property"), isAtom),
    pipe(
      get("object"),
      lazy(() => isSimple),
    ),
  ),
);

const hasOnlySimpleExpressions = pipe(
  pluck("expression"),
  filter(identity),
  every(isSimple),
);

const isMultiline = includes("\n");

// The lines of an expression are aligned with the last line break of the texts before it.
const addPreviousText = reduce(
  (parts, part) => [
    ...parts,
    {
      ...part,
      previousText: pipe(
        part,
        switchCase(
          pipe(get("text"), isMultiline),
          get("text"),
          () => last(parts)?.previousText ?? "",
        ),
      ),
    },
  ],
  [],
);

const indentOfLastLine = pipe(
  callProp("match", /(?<=\n)[\t ]*(?=[^\n]*$)/),
  get("0", ""),
  callProp("replaceAll", "\t", "  "),
  size,
);

const alignExpression = switchCase(
  or(
    pipe(get("text"), callProp("endsWith", "\n")),
    pipe(get("previousText"), indentOfLastLine),
  ),
  pipe(
    all({
      column: pipe(get("previousText"), indentOfLastLine),
      contents: get("contents"),
    }),
    indentAt,
  ),
  get("contents"),
);

const printExpression = switchCase(
  isType(["MemberExpression"]),
  pipe(printNode, enclose({ open: "", close: "", comma: "" })),
  printNode,
);

const printInterpolation = (contents) => group(["${", contents, "}"]);

const printPart = (print) =>
  all([
    pipe(get("text"), toLines),
    switchCase(get("expression"), pipe(print, printInterpolation), ""),
  ]);

const printTemplate = pipe(
  get("parts"),
  switchCase(
    hasOnlySimpleExpressions,
    map(printPart(pipe(get("expression"), printNode, toFlatText))),
    pipe(
      addPreviousText,
      map(
        printPart(
          pipe(
            assign({ contents: pipe(get("expression"), printExpression) }),
            alignExpression,
          ),
        ),
      ),
    ),
  ),
  (parts) => ["`", parts, "`"],
);

// The functions. The one that is the last argument of a call has isLastArgument.

const printParameters = switchCase(
  pipe(get("params"), isEmpty),
  "()",
  and(
    pipe(get("params"), hasOne),
    pipe(get("params"), first, isType(["ObjectPattern"])),
  ),
  pipe(get("params"), first, objectParts, parenthesize),
  (node) =>
    pipe(
      node,
      get("params"),
      joinItems(""),
      enclose({
        open: "(",
        close: ")",
        comma: pipe(
          node,
          get("params"),
          switchCase(hasRestLast, "", getCallTrailingComma),
        ),
      }),
    ),
);

const printSignature = pipe(
  all([
    switchCase(get("async"), "async ", ""),
    switchCase(
      get("isLastArgument"),
      pipe(printParameters, toFlatText),
      printParameters,
    ),
  ]),
  group,
);

const isTextOnLines = and(
  isType(["TemplateLiteral"]),
  pipe(get("parts"), some(pipe(get("text"), isMultiline))),
);

const isBodyOnSameLine = and(
  pipe(get("body"), hasNoComments),
  pipe(
    get("body"),
    or(
      isType(["ArrayExpression", "ObjectExpression", "BlockStatement"]),
      isTextOnLines,
    ),
  ),
);

const startsWithObject = switchCase(
  not(Boolean),
  false,
  isType(["ObjectExpression"]),
  true,
  isType(["MemberExpression"]),
  pipe(
    get("object"),
    lazy(() => startsWithObject),
  ),
  isType(["CallExpression"]),
  pipe(
    get("callee"),
    lazy(() => startsWithObject),
  ),
  isType(["TaggedTemplateExpression"]),
  pipe(
    get("tag"),
    lazy(() => startsWithObject),
  ),
  isType(["BinaryExpression", "LogicalExpression", "AssignmentExpression"]),
  pipe(
    get("left"),
    lazy(() => startsWithObject),
  ),
  isType(["ConditionalExpression"]),
  pipe(
    get("test"),
    lazy(() => startsWithObject),
  ),
  false,
);

const printBody = pipe(
  get("body"),
  switchCase(
    or(isType(["ObjectExpression", "SequenceExpression"]), startsWithObject),
    pipe(printNode, parenthesize),
    printNode,
  ),
);

const lastArgComma = switchCase(
  get("isLastArgument"),
  () => [getCallTrailingComma(), softline],
  "",
);

const printBodyAfterArrow = switchCase(
  pipe(get("body"), isType(["ConditionalExpression"])),
  pipe(
    all({
      doc: pipe(get("body"), printNode),
      suffix: lastArgComma,
    }),
    ({ doc, suffix }) => [
      [" ", parenthesize(doc)],
      [indent([line, doc]), suffix],
    ],
    firstFit,
  ),
  and(
    pipe(get("body"), isType(["ArrowFunctionExpression"])),
    pipe(get("body"), hasNoComments),
  ),
  all([switchCase(hasComplexCurriedArrow, hardline, " "), printBody]),
  isBodyOnSameLine,
  all([" ", printBody]),
  all([pipe(printBody, (body) => [line, body], indent), lastArgComma]),
);

const printFunction = pipe(
  all([printSignature, " =>", pipe(printBodyAfterArrow, group)]),
  group,
);

const printFunctionDecl = all([
  switchCase(get("async"), "async ", ""),
  "function",
  switchCase(get("generator"), "*", ""),
  switchCase(get("id"), all([" ", pipe(get("id"), printNode)]), " "),
  pipe(printParameters, group),
  " ",
  pipe(get("body"), printNode),
]);

const joinStatements = (stmts) =>
  stmts.flatMap((stmt, idx) => [
    printNodeNoTrailing(stmt),
    trailingOf(stmt),
    pipe(
      idx,
      switchCase(
        gt(stmts.length - 1),
        () => [
          hardline,
          pipe(stmt, switchCase(get("isBeforeEmptyLine"), hardline, "")),
        ],
        "",
      ),
    ),
  ]);

const printBlock = switchCase(
  pipe(get("body"), isEmpty),
  printDangling({ open: "{", close: "}" }),
  pipe(
    get("body"),
    joinStatements,
    enclose({ open: "{", close: "}", space: hardline, comma: "" }),
  ),
);

// The calls

const isFunction = isType(["ArrowFunctionExpression", "FunctionExpression"]);

const hasFunction = pipe(get("arguments", []), some(isFunction));

// pipe(() => a, find(() => b)) has one argument on each line.
const isComposition = and(
  hasSeveral,
  or(pipe(filter(isFunction), hasSeveral), some(hasFunction)),
);

const isCollectionWithItems = or(
  and(
    isType(["ObjectExpression"]),
    or(
      not(pipe(get("properties"), isEmpty)),
      pipe(get("danglingComments", []), not(isEmpty)),
    ),
  ),
  and(
    isType(["ArrayExpression"]),
    or(
      not(pipe(get("elements"), isEmpty)),
      pipe(get("danglingComments", []), not(isEmpty)),
    ),
  ),
);

const isExpandableBody = or(
  isType(["BlockStatement", "ObjectExpression", "ArrayExpression"]),
  and(
    isFunction,
    pipe(
      get("body"),
      lazy(() => isExpandableBody),
    ),
  ),
);

const isExpandable = or(
  isCollectionWithItems,
  and(
    isFunction,
    pipe(get("body"), or(isType(["CallExpression"]), isExpandableBody)),
  ),
);

const previousToLast = callProp("at", -2);

// Can the brackets of the last argument be on the lines of the ones of the call ? As in f({ and })
const isLastExpandable = and(
  pipe(last, isExpandable),
  not(eq(pipe(last, get("type")), pipe(previousToLast, get("type")))),
  not(
    and(
      pipe(size, eq(2)),
      pipe(first, isFunction),
      pipe(last, isType(["ArrayExpression"])),
    ),
  ),
  not(and(hasSeveral, pipe(last, isListOfNumbers))),
);

const joinArgumentNodes = ({ args, docs, commaOnLast, emptyLine }) =>
  args.flatMap((arg, idx) =>
    pipe(
      arg,
      all({
        arg: identity,
        isLast: eq(idx, args.length - 1),
        body: () => docs[idx],
        trail: trailingOf,
      }),
      switchCase(
        get("isLast"),
        switchCase(
          pipe(get("arg"), hasLineTrailingComment),
          ({ body, trail }) => [body, commaOnLast, trail],
          ({ body, trail }) => [body, trail],
        ),
        all([
          get("body"),
          ",",
          get("trail"),
          switchCase(pipe(get("arg"), hasLineTrailingComment), hardline, line),
          switchCase(get("arg.isBeforeEmptyLine"), emptyLine, ""),
        ]),
      ),
    ),
  );

const printOnePerLine = (args) =>
  pipe(
    args,
    all({
      args: identity,
      docs: map(printNodeNoTrailing),
      commaOnLast: getHardCallComma,
      emptyLine: hardline,
    }),
    joinArgumentNodes,
    enclose({
      open: "(",
      close: ")",
      space: line,
      comma: pipe(
        args,
        switchCase(hasLastTrailingLineComment, "", getHardCallComma),
      ),
    }),
    brokenGroup,
  );

const printLastArgument = switchCase(
  pipe(get("args"), last, isType(["ArrowFunctionExpression"])),
  pipe(get("args"), last, set("isLastArgument", true), printNode),
  pipe(get("docs"), last),
);

const withLastArgument = ({ docs, doc }) =>
  pipe(
    docs,
    callProp("with", -1, doc),
    flatMap((d) => [d, ", "]),
    callProp("slice", 0, -1),
    parenthesize,
  );

const hasExpandedBlockingComment = some(
  or(pipe(get("leadingComments"), not(isEmpty)), hasLineTrailingComment),
);

const printExpanded = pipe(
  all({
    args: identity,
    docs: map(printNode),
  }),
  assign({
    lastArgument: printLastArgument,
  }),
  switchCase(
    or(
      pipe(get("docs"), callProp("slice", 0, -1), some(isBroken)),
      pipe(get("args"), hasExpandedBlockingComment),
    ),
    pipe(get("args"), printOnePerLine),
    pipe(
      ({ args, docs, lastArgument }) => [
        withLastArgument({ docs, doc: lastArgument }),
        withLastArgument({ docs, doc: brokenGroup(lastArgument) }),
        printOnePerLine(args),
      ],
      firstFit,
    ),
  ),
);

const isFirstExpandable = and(
  pipe(size, eq(2)),
  pipe(first, isFunction),
  pipe(first, get("body"), isType(["BlockStatement"])),
  pipe(first, hasNoComments),
  pipe(last, hasNoComments),
  pipe(last, isSimple),
);

const printDefaultArguments = (args) =>
  pipe(
    args,
    all({
      args: identity,
      docs: map(printNodeNoTrailing),
      commaOnLast: getCallTrailingComma,
      emptyLine: softline,
    }),
    joinArgumentNodes,
    enclose({
      open: "(",
      close: ")",
      comma: pipe(
        args,
        switchCase(hasLastTrailingLineComment, "", getCallTrailingComma),
      ),
    }),
    switchCase(() => hasAnyLineTrailingComment(args), brokenGroup, group),
  );

const printArguments = pipe(
  get("arguments"),
  switchCase(
    isEmpty,
    "()",
    and(
      hasOne,
      pipe(first, isTextOnLines),
      pipe(first, not(hasTrailingComments)),
    ),
    pipe(first, printNode, parenthesize),
    isFirstExpandable,
    pipe(
      all([pipe(first, printNode), ", ", pipe(last, printNode)]),
      parenthesize,
    ),
    isComposition,
    printOnePerLine,
    isLastExpandable,
    printExpanded,
    printDefaultArguments,
  ),
);

const optionalDot = switchCase(get("optional"), "?.", "");

const printLookup = switchCase(
  not(get("computed")),
  all([
    switchCase(get("optional"), "?.", "."),
    pipe(get("property"), printNode),
  ]),
  pipe(get("property"), isType(["NumericLiteral"])),
  all([optionalDot, "[", pipe(get("property"), printNode), "]"]),
  all([
    optionalDot,
    pipe(
      get("property"),
      printNode,
      enclose({ open: "[", close: "]", comma: "" }),
      group,
    ),
  ]),
);

const isMember = isType(["MemberExpression"]);

const CALLEE_NEEDS_PARENS = [
  "ArrowFunctionExpression",
  "FunctionExpression",
  "ClassExpression",
  "AssignmentExpression",
  "BinaryExpression",
  "LogicalExpression",
  "ConditionalExpression",
  "UnaryExpression",
  "UpdateExpression",
  "AwaitExpression",
  "YieldExpression",
  "SequenceExpression",
  "NewExpression",
];

// The names before a call have no line break.
const printCallee = switchCase(
  isMember,
  all([
    pipe(
      get("object"),
      lazy(() => printCallee),
    ),
    printLookup,
  ]),
  pipe(
    all({
      node: identity,
      needsParen: isType(CALLEE_NEEDS_PARENS),
    }),
    printChild,
  ),
);

const TEST_CALLS = ["test", "it", "describe"];

const isTestCall = and(
  pipe(get("callee"), isType(["Identifier"])),
  pipe(get("callee.name"), isIn(TEST_CALLS)),
  pipe(get("arguments"), size, and(lte(2), gte(3))),
  pipe(get("arguments"), first, isType(["StringLiteral", "TemplateLiteral"])),
  pipe(
    get("arguments"),
    callProp("at", 1),
    isType(["ArrowFunctionExpression", "FunctionExpression"]),
  ),
);

const joinWithCommaSpace = flatMap((d, i) =>
  pipe(
    i,
    switchCase(
      lt(0),
      () => [", ", d],
      () => [d],
    ),
  ),
);

const printCall = switchCase(
  isTestCall,
  all([
    pipe(get("callee"), printNode),
    optionalDot,
    pipe(get("arguments"), map(printNode), joinWithCommaSpace, parenthesize),
  ]),
  pipe(get("callee"), isType(["Identifier"])),
  all([pipe(get("callee"), printNode), optionalDot, printArguments]),
  pipe(
    all([pipe(get("callee"), printCallee), optionalDot, printArguments]),
    group,
  ),
);

const isLookupInline = or(
  get("computed"),
  and(
    not(get("isInMember")),
    pipe(get("object"), isType(["Identifier", "ThisExpression"])),
  ),
);

const objectNeedsMemberParens = or(
  and(isType(CALLEE_NEEDS_PARENS), not(isType(["NewExpression"]))),
  isType(["NumericLiteral"]),
);

const printMember = all([
  pipe(
    get("object"),
    switchCase(
      objectNeedsMemberParens,
      pipe(printNode, parenthesize),
      pipe(set("isInMember", true), printNode),
    ),
  ),
  switchCase(
    isLookupInline,
    printLookup,
    pipe(printLookup, (lookup) => [softline, lookup], indent, group),
  ),
]);

// Binary, Logical, Conditional, Unary, Assignment, New

const printBinary = pipe(
  all([
    pipe(
      all({
        node: get("left"),
        needsParen: pipe(
          all({
            child: get("left"),
            parentOp: get("operator"),
            isRight: false,
          }),
          needsBinaryParens,
        ),
      }),
      printChild,
    ),
    " ",
    get("operator"),
    pipe(
      all({
        node: get("right"),
        needsParen: pipe(
          all({
            child: get("right"),
            parentOp: get("operator"),
            isRight: true,
          }),
          needsBinaryParens,
        ),
      }),
      printChild,
      (rightDoc) => [line, rightDoc],
      indent,
    ),
  ]),
  group,
);

const CONDITIONAL_TEST_PARENS = [
  "ConditionalExpression",
  "AssignmentExpression",
  "ArrowFunctionExpression",
  "SequenceExpression",
];

const printConditionalTest = pipe(
  all({
    node: identity,
    needsParen: isType(CONDITIONAL_TEST_PARENS),
  }),
  printChild,
);

const printConditionalBranch = pipe(
  all({
    node: identity,
    needsParen: isType(["SequenceExpression"]),
  }),
  printChild,
);

const printConditionalBranches = pipe(
  all({
    consequent: pipe(get("consequent"), printConditionalBranch),
    alternate: get("alternate"),
  }),
  switchCase(
    pipe(get("alternate"), isType(["ConditionalExpression"])),
    ({ consequent, alternate }) => [
      line,
      "? ",
      consequent,
      line,
      ": ",
      printConditionalTest(alternate.test),
      ...printConditionalBranches(alternate),
    ],
    ({ consequent, alternate }) => [
      line,
      "? ",
      consequent,
      line,
      ": ",
      printConditionalBranch(alternate),
    ],
  ),
);

const printConditional = pipe(
  all([
    pipe(get("test"), printConditionalTest),
    pipe(printConditionalBranches, indent),
  ]),
  group,
);

const UNARY_ARG_PARENS = [
  "BinaryExpression",
  "LogicalExpression",
  "ConditionalExpression",
  "AssignmentExpression",
  "ArrowFunctionExpression",
  "YieldExpression",
  "SequenceExpression",
];

const isWordOperator = pipe(get("operator"), size, lt(1));

const unaryArgNeedsParens = or(
  pipe(get("argument"), isType(UNARY_ARG_PARENS)),
  and(
    not(isWordOperator),
    pipe(get("argument"), isType(["UnaryExpression"])),
    eq(get("argument.operator"), get("operator")),
  ),
  and(
    not(isWordOperator),
    pipe(get("argument"), isType(["UpdateExpression"])),
    get("argument.prefix"),
    eq(pipe(get("argument.operator"), first), get("operator")),
  ),
);

const printUnary = all([
  get("operator"),
  switchCase(isWordOperator, " ", ""),
  pipe(
    all({
      node: get("argument"),
      needsParen: unaryArgNeedsParens,
    }),
    printChild,
  ),
]);

const printAwait = all([
  "await ",
  pipe(
    all({
      node: get("argument"),
      needsParen: pipe(get("argument"), isType(UNARY_ARG_PARENS)),
    }),
    printChild,
  ),
]);

const printYield = switchCase(
  not(get("argument")),
  "yield",
  all([
    switchCase(get("delegate"), "yield* ", "yield "),
    pipe(get("argument"), printNode),
  ]),
);

const printAssignExpr = pipe(
  all({
    left: all([pipe(get("left"), printNode), " ", get("operator")]),
    right: get("right"),
    isShort: false,
  }),
  printAssignment,
);

const containsCall = switchCase(
  not(Boolean),
  false,
  isType(["CallExpression"]),
  true,
  isType(["MemberExpression"]),
  pipe(
    get("object"),
    lazy(() => containsCall),
  ),
  false,
);

const printNew = all([
  "new ",
  pipe(
    all({
      node: get("callee"),
      needsParen: pipe(
        get("callee"),
        or(isType(CALLEE_NEEDS_PARENS), containsCall),
      ),
    }),
    printChild,
  ),
  printArguments,
]);

// Declarations, Imports, Exports, Statements

const printDeclarator = switchCase(
  get("init"),
  pipe(
    all({
      left: all([pipe(get("id"), printNode), " ="]),
      right: get("init"),
      isShort: false,
    }),
    printAssignment,
  ),
  pipe(get("id"), printNode),
);

const printVariableDeclaration = (semi) =>
  switchCase(
    pipe(get("declarations"), hasOne),
    switchCase(
      pipe(get("declarations"), first, not(get("init"))),
      all([
        get("kind"),
        " ",
        pipe(get("declarations"), first, get("id"), printNode),
        semi,
      ]),
      all([
        pipe(
          all({
            left: all([
              get("kind"),
              " ",
              pipe(get("declarations"), first, get("id"), printNode),
              " =",
            ]),
            right: pipe(get("declarations"), first, get("init")),
            isShort: false,
          }),
          printAssignment,
        ),
        semi,
      ]),
    ),
    all([
      pipe(
        all([
          get("kind"),
          " ",
          pipe(get("declarations"), first, printDeclarator),
          pipe(
            all({
              sep: switchCase(
                pipe(get("declarations"), some(get("init"))),
                hardline,
                line,
              ),
              rest: pipe(get("declarations"), callProp("slice", 1)),
            }),
            ({ sep, rest }) => rest.map((d) => [",", sep, printDeclarator(d)]),
            indent,
          ),
        ]),
        group,
      ),
      semi,
    ]),
  );

const joinWithCommaLine = (items) =>
  items.flatMap((it, i) =>
    pipe(
      i,
      switchCase(
        gt(items.length - 1),
        () => [it, ",", line],
        () => [it],
      ),
    ),
  );

const formatSpecifier = ({ getFirst, getSecond }) =>
  pipe(
    all({
      a: pipe(getFirst, get("name")),
      b: pipe(getSecond, get("name")),
    }),
    switchCase(eq(get("a"), get("b")), get("a"), ({ a, b }) => `${a} as ${b}`),
  );

const printNamedSpecifiers = ({ getFirst, getSecond }) =>
  switchCase(
    isEmpty,
    "{}",
    pipe(
      map(formatSpecifier({ getFirst, getSecond })),
      switchCase(
        hasOne,
        (items) => `{ ${first(items)} }`,
        pipe(
          joinWithCommaLine,
          enclose({ open: "{", close: "}", space: line }),
          group,
        ),
      ),
    ),
  );

const printImportParts = pipe(
  get("specifiers"),
  all([
    pipe(
      find(isType(["ImportDefaultSpecifier"])),
      when(Boolean, get("local.name")),
    ),
    pipe(
      find(isType(["ImportNamespaceSpecifier"])),
      when(Boolean, ({ local }) => `* as ${local.name}`),
    ),
    pipe(
      filter(isType(["ImportSpecifier"])),
      switchCase(
        not(isEmpty),
        printNamedSpecifiers({
          getFirst: get("imported"),
          getSecond: get("local"),
        }),
        null,
      ),
    ),
  ]),
  filter(Boolean),
  joinWithCommaSpace,
);

const printImportAttrs = switchCase(
  get("attributes"),
  all([" with ", pipe(get("attributes"), printNode)]),
  "",
);

const printImport = switchCase(
  pipe(get("specifiers"), isEmpty),
  all(["import ", pipe(get("source.raw"), printString), printImportAttrs, ";"]),
  all([
    "import ",
    printImportParts,
    " from ",
    pipe(get("source.raw"), printString),
    printImportAttrs,
    ";",
  ]),
);

const printExportNamed = switchCase(
  get("declaration"),
  all(["export ", pipe(get("declaration"), printNode)]),
  all([
    "export ",
    pipe(
      get("specifiers"),
      printNamedSpecifiers({
        getFirst: get("local"),
        getSecond: get("exported"),
      }),
    ),
    switchCase(
      get("source"),
      all([" from ", pipe(get("source.raw"), printString)]),
      "",
    ),
    ";",
  ]),
);

const printExportDefault = all([
  "export default ",
  pipe(get("declaration"), printNode),
  switchCase(
    pipe(
      get("declaration"),
      isType(["FunctionDeclaration", "ClassDeclaration"]),
    ),
    "",
    ";",
  ),
]);

const printExportAll = all([
  "export *",
  switchCase(get("exported"), all([" as ", get("exported.name")]), ""),
  " from ",
  pipe(get("source.raw"), printString),
  ";",
]);

const printStatementBody = switchCase(
  isType(["BlockStatement"]),
  all([" ", printNode]),
  pipe(printNode, (doc) => [line, doc], indent),
);

const printIfHead = pipe(
  all([
    "if (",
    pipe(get("test"), printNode, group),
    ")",
    pipe(get("consequent"), printStatementBody),
  ]),
  group,
);

const printElseBranch = pipe(
  all([
    "else",
    pipe(
      get("alternate"),
      switchCase(
        isType(["IfStatement", "BlockStatement"]),
        all([" ", printNode]),
        pipe(printNode, (doc) => [line, doc], indent),
      ),
    ),
  ]),
  group,
);

const printIf = switchCase(
  not(get("alternate")),
  printIfHead,
  all([
    printIfHead,
    switchCase(
      pipe(get("consequent"), isType(["BlockStatement"])),
      " ",
      hardline,
    ),
    printElseBranch,
  ]),
);

const printForInit = switchCase(
  not(Boolean),
  "",
  isType(["VariableDeclaration"]),
  printVariableDeclaration(""),
  printNode,
);

const printFor = pipe(
  all([
    "for (",
    pipe(
      all([
        pipe(get("init"), printForInit),
        ";",
        switchCase(get("test"), all([line, pipe(get("test"), printNode)]), ""),
        ";",
        switchCase(
          get("update"),
          all([line, pipe(get("update"), printNode)]),
          "",
        ),
      ]),
      group,
    ),
    ")",
    pipe(get("body"), printStatementBody),
  ]),
  group,
);

const printForOfIn = (kw) =>
  pipe(
    all([
      "for ",
      switchCase(get("await"), "await ", ""),
      "(",
      pipe(
        get("left"),
        switchCase(
          isType(["VariableDeclaration"]),
          printVariableDeclaration(""),
          printNode,
        ),
      ),
      ` ${kw} `,
      pipe(get("right"), printNode),
      ")",
      pipe(get("body"), printStatementBody),
    ]),
    group,
  );

const printTry = all([
  "try ",
  pipe(get("block"), printNode),
  switchCase(
    get("handler"),
    pipe(
      get("handler"),
      all([
        " catch",
        switchCase(
          get("param"),
          all([" (", pipe(get("param"), printNode), ")"]),
          "",
        ),
        " ",
        pipe(get("body"), printNode),
      ]),
    ),
    "",
  ),
  switchCase(
    get("finalizer"),
    all([" finally ", pipe(get("finalizer"), printNode)]),
    "",
  ),
]);

const printClass = all([
  "class",
  switchCase(get("id"), all([" ", get("id.name")]), ""),
  switchCase(
    get("superClass"),
    all([" extends ", pipe(get("superClass"), printNode)]),
    "",
  ),
  " ",
  switchCase(
    pipe(get("body"), isEmpty),
    "{}",
    pipe(
      get("body"),
      joinStatements,
      enclose({ open: "{", close: "}", space: hardline, comma: "" }),
    ),
  ),
]);

const printSwitchCase = all([
  switchCase(
    get("test"),
    all(["case ", pipe(get("test"), printNode), ":"]),
    "default:",
  ),
  switchCase(
    pipe(get("consequent"), not(isEmpty)),
    pipe(get("consequent"), joinStatements, (body) => [hardline, body], indent),
    "",
  ),
]);

const printSwitch = all([
  "switch (",
  pipe(get("discriminant"), printNode, group),
  ") ",
  switchCase(
    pipe(get("cases"), isEmpty),
    "{}",
    pipe(
      get("cases"),
      joinStatements,
      enclose({ open: "{", close: "}", space: hardline, comma: "" }),
    ),
  ),
]);

const printExpressionStatement = all([
  pipe(
    get("expression"),
    all({
      node: identity,
      needsParen: or(
        isType(["ObjectExpression", "FunctionExpression", "ClassExpression"]),
        startsWithObject,
      ),
    }),
    printChild,
  ),
  ";",
]);

const printProgram = all([
  switchCase(
    get("hashbang"),
    pipe(
      get("hashbang"),
      all([
        get("text"),
        hardline,
        switchCase(get("isBeforeEmptyLine"), hardline, ""),
      ]),
    ),
    "",
  ),
  switchCase(
    pipe(get("body"), not(isEmpty)),
    all([pipe(get("body"), joinStatements), hardline]),
    pipe(get("danglingComments"), not(isEmpty)),
    all([pipe(get("danglingComments"), formatDanglingComments), hardline]),
    "",
  ),
]);

const PRINT = {
  Program: printProgram,
  Comment: pipe(get("text"), toLines),
  ImportDeclaration: printImport,
  ExportNamedDeclaration: printExportNamed,
  ExportDefaultDeclaration: printExportDefault,
  ExportAllDeclaration: printExportAll,
  VariableDeclaration: printVariableDeclaration(";"),
  FunctionDeclaration: printFunctionDecl,
  FunctionExpression: printFunctionDecl,
  ClassDeclaration: printClass,
  ClassExpression: printClass,
  MethodDefinition: printObjectMethod,
  PropertyDefinition: all([
    switchCase(get("static"), "static ", ""),
    printKey,
    switchCase(get("value"), all([" = ", pipe(get("value"), printNode)]), ""),
    ";",
  ]),
  ExpressionStatement: printExpressionStatement,
  EmptyStatement: () => ";",
  ReturnStatement: switchCase(
    get("argument"),
    all(["return ", pipe(get("argument"), printNode), ";"]),
    "return;",
  ),
  ThrowStatement: all(["throw ", pipe(get("argument"), printNode), ";"]),
  BreakStatement: switchCase(
    get("label"),
    all(["break ", get("label.name"), ";"]),
    "break;",
  ),
  ContinueStatement: switchCase(
    get("label"),
    all(["continue ", get("label.name"), ";"]),
    "continue;",
  ),
  IfStatement: printIf,
  SwitchStatement: printSwitch,
  SwitchCase: printSwitchCase,
  ForStatement: printFor,
  ForOfStatement: printForOfIn("of"),
  ForInStatement: printForOfIn("in"),
  WhileStatement: pipe(
    all([
      "while (",
      pipe(get("test"), printNode, group),
      ")",
      pipe(get("body"), printStatementBody),
    ]),
    group,
  ),
  DoWhileStatement: all([
    "do",
    pipe(get("body"), printStatementBody),
    " while (",
    pipe(get("test"), printNode, group),
    ");",
  ]),
  TryStatement: printTry,
  Identifier: get("name"),
  BooleanLiteral: get("name"),
  NullLiteral: get("name"),
  ThisExpression: () => "this",
  StringLiteral: pipe(get("raw"), printString),
  NumericLiteral: pipe(get("raw"), printNumber),
  RegExpLiteral: get("raw"),
  UnaryExpression: printUnary,
  UpdateExpression: switchCase(
    get("prefix"),
    all([get("operator"), pipe(get("argument"), printNode)]),
    all([pipe(get("argument"), printNode), get("operator")]),
  ),
  AwaitExpression: printAwait,
  YieldExpression: printYield,
  BinaryExpression: printBinary,
  LogicalExpression: printBinary,
  ConditionalExpression: printConditional,
  AssignmentExpression: printAssignExpr,
  SequenceExpression: pipe(
    get("expressions"),
    map(printNode),
    joinWithCommaLine,
    group,
  ),
  NewExpression: printNew,
  MetaProperty: all([get("meta.name"), ".", get("property.name")]),
  ImportExpression: all(["import(", pipe(get("source"), printNode), ")"]),
  TaggedTemplateExpression: all([
    pipe(get("tag"), printNode),
    pipe(get("quasi"), printNode),
  ]),
  SpreadElement: all([
    "...",
    pipe(
      all({
        node: get("argument"),
        needsParen: pipe(get("argument"), isType(UNARY_ARG_PARENS)),
      }),
      printChild,
    ),
  ]),
  RestElement: all(["...", pipe(get("argument"), printNode)]),
  AssignmentPattern: all([
    pipe(get("left"), printNode),
    " = ",
    pipe(get("right"), printNode),
  ]),
  ArrayPattern: switchCase(pipe(get("elements"), isEmpty), "[]", (node) =>
    pipe(
      node,
      get("elements"),
      joinItems(""),
      enclose({
        open: "[",
        close: "]",
        comma: pipe(
          node,
          get("elements"),
          switchCase(hasRestLast, "", trailingComma),
        ),
      }),
      group,
    ),
  ),
  TemplateLiteral: printTemplate,
  ArrayExpression: printArray,
  ObjectExpression: printObject,
  ObjectPattern: pipe(objectParts, group),
  ObjectProperty: printProperty,
  ObjectMethod: printObjectMethod,
  ArrowFunctionExpression: printFunction,
  BlockStatement: printBlock,
  CallExpression: printCall,
  MemberExpression: printMember,
};
