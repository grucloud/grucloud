import {
  all,
  and,
  assign,
  callProp,
  eq,
  every,
  filter,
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

export const printNode = (node) => PRINT[node.type](node);

const isType = (types) => pipe(get("type"), isIn(types));

const hasSeveral = pipe(size, lt(1));

const hasOne = pipe(size, eq(1));

const toLines = pipe(callProp("split", "\n"), joinLines);

const parenthesize = (doc) => ["(", doc, ")"];

const enclose =
  ({ open, close, space = softline, comma = trailingComma }) =>
  (contents) =>
    [open, indent([space, contents]), comma, space, close];

// The items and their commas. The empty line after an item is kept, unlike the other line breaks of the code.
const joinItems = (emptyLine) =>
  pipe(
    flatMap(
      all([
        pipe(printNode, group),
        ",",
        line,
        switchCase(get("isBeforeEmptyLine"), emptyLine, ""),
      ])
    ),
    callProp("slice", 0, -3)
  );

// The arrays

const isNumber = or(
  isType(["NumericLiteral"]),
  and(
    isType(["UnaryExpression"]),
    pipe(get("argument"), isType(["NumericLiteral"]))
  )
);

const isListOfNumbers = and(
  isType(["ArrayExpression"]),
  pipe(get("elements"), and(hasSeveral, every(isNumber)))
);

const isListOfCollections = pipe(
  get("elements"),
  and(
    hasSeveral,
    or(
      every(pipe(get("properties", []), hasSeveral)),
      every(pipe(get("elements", []), hasSeveral))
    )
  )
);

const arrayParts = switchCase(
  isListOfNumbers,
  pipe(
    get("elements"),
    map(pipe(printNode, toFlatText)),
    fill,
    enclose({ open: "[", close: "]", comma: "" })
  ),
  pipe(get("elements"), joinItems(softline), enclose({ open: "[", close: "]" }))
);

const printArray = switchCase(
  pipe(get("elements"), isEmpty),
  "[]",
  isListOfCollections,
  pipe(arrayParts, brokenGroup),
  pipe(arrayParts, group)
);

// The objects

const objectParts = pipe(
  get("properties"),
  switchCase(
    isEmpty,
    "{}",
    pipe(joinItems(hardline), enclose({ open: "{", close: "}", space: line }))
  )
);

const printObject = switchCase(
  and(get("isExpanded"), not(pipe(get("properties"), isEmpty))),
  pipe(objectParts, brokenGroup),
  pipe(objectParts, group)
);

const printKey = switchCase(
  get("computed"),
  pipe(get("key"), printNode, (key) => ["[", key, "]"]),
  pipe(get("key"), isType(["StringLiteral"])),
  pipe(get("key.raw"), printKeyString),
  pipe(get("key"), printNode)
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
  pipe(printNode, toFlatText, size, gte(20))
);

// a.b.c() and a.b(c) have no good place for a line break.
const isPlainChain = switchCase(
  isType(["Identifier"]),
  true,
  isType(["MemberExpression"]),
  pipe(
    get("object"),
    lazy(() => isPlainChain)
  ),
  isType(["CallExpression"]),
  and(
    pipe(get("arguments"), or(isEmpty, and(hasOne, every(isShortArgument)))),
    pipe(
      get("callee"),
      lazy(() => isPlainChain)
    )
  ),
  false
);

const startsOnNextLine = or(
  isType(["StringLiteral"]),
  and(isType(["MemberExpression", "CallExpression"]), isPlainChain)
);

const staysOnSameLine = and(
  not(pipe(get("left"), hasLine)),
  or(
    get("isShort"),
    pipe(
      get("right"),
      isType(["TemplateLiteral", "BooleanLiteral", "NumericLiteral"])
    )
  )
);

const nextLine = pipe((doc) => [line, doc], indent, group);

// The name and the value of a key or of a variable: { left, right, isShort }
const printAssignment = pipe(
  all({
    name: pipe(get("left"), group),
    value: pipe(get("right"), printNode),
    startsOnNextLine: and(
      not(get("isShort")),
      pipe(get("right"), startsOnNextLine)
    ),
    staysOnSameLine,
  }),
  switchCase(
    get("startsOnNextLine"),
    ({ name, value }) => [name, nextLine(value)],
    get("staysOnSameLine"),
    ({ name, value }) => [name, " ", value],
    ({ name, value }) => [name, afterSpace(value)]
  ),
  group
);

const printProperty = switchCase(
  get("shorthand"),
  pipe(get("key"), printNode),
  pipe(
    all({ key: printKey, right: get("value") }),
    all({
      left: ({ key }) => [key, ":"],
      right: get("right"),
      isShort: pipe(get("key"), isShortKey),
    }),
    printAssignment
  )
);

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
      lazy(() => isSimple)
    )
  )
);

const hasOnlySimpleExpressions = pipe(
  pluck("expression"),
  filter(identity),
  every(isSimple)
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
          () => last(parts)?.previousText ?? ""
        )
      ),
    },
  ],
  []
);

const indentOfLastLine = pipe(
  callProp("match", /(?<=\n)[\t ]*(?=[^\n]*$)/),
  get("0", ""),
  callProp("replaceAll", "\t", "  "),
  size
);

const alignExpression = switchCase(
  or(
    pipe(get("text"), callProp("endsWith", "\n")),
    pipe(get("previousText"), indentOfLastLine)
  ),
  pipe(
    all({
      column: pipe(get("previousText"), indentOfLastLine),
      contents: get("contents"),
    }),
    indentAt
  ),
  get("contents")
);

const printExpression = switchCase(
  isType(["MemberExpression"]),
  pipe(printNode, enclose({ open: "", close: "", comma: "" })),
  printNode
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
            alignExpression
          )
        )
      )
    )
  ),
  (parts) => ["`", parts, "`"]
);

// The functions. The one that is the last argument of a call has isLastArgument.

const printParameters = pipe(
  get("params"),
  switchCase(
    isEmpty,
    "()",
    and(hasOne, every(isType(["ObjectPattern"]))),
    pipe(first, objectParts, parenthesize),
    pipe(joinItems(""), enclose({ open: "(", close: ")" }))
  )
);

const printSignature = pipe(
  switchCase(
    get("isLastArgument"),
    pipe(printParameters, toFlatText),
    printParameters
  ),
  group
);

const isTextOnLines = and(
  isType(["TemplateLiteral"]),
  pipe(get("parts"), some(pipe(get("text"), isMultiline)))
);

const isBodyOnSameLine = pipe(
  get("body"),
  or(
    isType([
      "ArrayExpression",
      "ObjectExpression",
      "ArrowFunctionExpression",
      "BlockStatement",
    ]),
    isTextOnLines
  )
);

const printBody = pipe(
  get("body"),
  switchCase(
    isType(["ObjectExpression"]),
    pipe(printNode, parenthesize),
    printNode
  )
);

const printBodyAfterArrow = switchCase(
  isBodyOnSameLine,
  pipe(printBody, (body) => [" ", body]),
  all([
    pipe(printBody, (body) => [line, body], indent),
    switchCase(get("isLastArgument"), () => [trailingComma, softline], ""),
  ])
);

const printFunction = pipe(
  all([printSignature, " =>", pipe(printBodyAfterArrow, group)]),
  group
);

const joinStatements = pipe(
  flatMap(
    all([
      printNode,
      hardline,
      switchCase(get("isBeforeEmptyLine"), hardline, ""),
    ])
  ),
  callProp("slice", 0, -2)
);

const printBlock = pipe(
  get("body"),
  switchCase(
    isEmpty,
    "{}",
    pipe(
      joinStatements,
      enclose({ open: "{", close: "}", space: hardline, comma: "" })
    )
  )
);

// The calls

const isFunction = isType(["ArrowFunctionExpression"]);

const hasFunction = pipe(get("arguments", []), some(isFunction));

// pipe(() => a, find(() => b)) has one argument on each line.
const isComposition = and(
  hasSeveral,
  or(pipe(filter(isFunction), hasSeveral), some(hasFunction))
);

const isCollectionWithItems = or(
  and(isType(["ObjectExpression"]), not(pipe(get("properties"), isEmpty))),
  and(isType(["ArrayExpression"]), not(pipe(get("elements"), isEmpty)))
);

const isExpandableBody = or(
  isType(["BlockStatement", "ObjectExpression", "ArrayExpression"]),
  and(
    isFunction,
    pipe(
      get("body"),
      lazy(() => isExpandableBody)
    )
  )
);

const isExpandable = or(
  isCollectionWithItems,
  and(
    isFunction,
    pipe(get("body"), or(isType(["CallExpression"]), isExpandableBody))
  )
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
      pipe(last, isType(["ArrayExpression"]))
    )
  ),
  not(and(hasSeveral, pipe(last, isListOfNumbers)))
);

const joinArguments = pipe(
  flatMap((doc) => [doc, ",", line]),
  callProp("slice", 0, -2)
);

const printOnePerLine = pipe(
  joinArguments,
  enclose({ open: "(", close: ")", space: line, comma: "," }),
  brokenGroup
);

const printLastArgument = switchCase(
  pipe(get("args"), last, isFunction),
  pipe(get("args"), last, set("isLastArgument", true), printNode),
  pipe(get("docs"), last)
);

const withLastArgument = ({ docs, doc }) =>
  pipe(
    docs,
    callProp("with", -1, doc),
    flatMap((doc) => [doc, ", "]),
    callProp("slice", 0, -1),
    parenthesize
  );

const printExpanded = pipe(
  all({ args: identity, docs: map(printNode) }),
  assign({ lastArgument: printLastArgument }),
  switchCase(
    pipe(get("docs"), callProp("slice", 0, -1), some(isBroken)),
    pipe(get("docs"), printOnePerLine),
    pipe(
      all([
        ({ docs, lastArgument }) =>
          withLastArgument({ docs, doc: lastArgument }),
        ({ docs, lastArgument }) =>
          withLastArgument({ docs, doc: brokenGroup(lastArgument) }),
        pipe(get("docs"), printOnePerLine),
      ]),
      firstFit
    )
  )
);

const printArguments = pipe(
  get("arguments"),
  switchCase(
    isEmpty,
    "()",
    and(hasOne, every(isTextOnLines)),
    pipe(map(printNode), parenthesize),
    isComposition,
    pipe(map(printNode), printOnePerLine),
    isLastExpandable,
    printExpanded,
    pipe(
      map(printNode),
      joinArguments,
      enclose({ open: "(", close: ")" }),
      group
    )
  )
);

const printLookup = pipe(
  all({
    isName: not(get("computed")),
    isIndex: pipe(get("property"), isType(["NumericLiteral"])),
    property: pipe(get("property"), printNode),
  }),
  switchCase(
    get("isName"),
    ({ property }) => [".", property],
    get("isIndex"),
    ({ property }) => ["[", property, "]"],
    pipe(get("property"), enclose({ open: "[", close: "]", comma: "" }), group)
  )
);

const isMember = isType(["MemberExpression"]);

// The names before a call have no line break.
const printCallee = switchCase(
  isMember,
  all([
    pipe(
      get("object"),
      lazy(() => printCallee)
    ),
    printLookup,
  ]),
  printNode
);

const printCall = switchCase(
  pipe(get("callee"), isType(["Identifier"])),
  all([pipe(get("callee"), printNode), printArguments]),
  pipe(all([pipe(get("callee"), printCallee), printArguments]), group)
);

const isLookupInline = or(
  get("computed"),
  and(not(get("isInMember")), pipe(get("object"), isType(["Identifier"])))
);

const printMember = all([
  pipe(get("object"), set("isInMember", true), printNode),
  switchCase(
    isLookupInline,
    printLookup,
    pipe(printLookup, (lookup) => [softline, lookup], indent, group)
  ),
]);

const printDeclaration = pipe(
  all({
    left: ({ keywords, id }) => [keywords, " ", id.name, " ="],
    right: get("init"),
    isShort: false,
  }),
  printAssignment,
  (declaration) => [declaration, ";"]
);

const printProgram = pipe(
  get("body"),
  switchCase(
    isEmpty,
    "",
    pipe(joinStatements, (statements) => [statements, hardline])
  )
);

const PRINT = {
  Program: printProgram,
  Comment: pipe(get("text"), toLines),
  VariableDeclaration: printDeclaration,
  ExpressionStatement: pipe(get("expression"), printNode, (expression) => [
    expression,
    ";",
  ]),
  Identifier: get("name"),
  BooleanLiteral: get("name"),
  NullLiteral: get("name"),
  StringLiteral: pipe(get("raw"), printString),
  NumericLiteral: pipe(get("raw"), printNumber),
  UnaryExpression: pipe(get("argument"), printNode, (argument) => [
    "-",
    argument,
  ]),
  TemplateLiteral: printTemplate,
  ArrayExpression: printArray,
  ObjectExpression: printObject,
  ObjectPattern: pipe(objectParts, group),
  ObjectProperty: printProperty,
  ArrowFunctionExpression: printFunction,
  BlockStatement: printBlock,
  CallExpression: printCall,
  MemberExpression: printMember,
};
