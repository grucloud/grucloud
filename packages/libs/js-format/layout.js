import {
  all,
  and,
  assign,
  callProp,
  eq,
  every,
  filter,
  find,
  findIndex,
  first,
  flatMap,
  flatten,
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
  prepend,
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
  breakParent,
  brokenGroup,
  fill,
  firstFit,
  group,
  hardline,
  hasLine,
  indent,
  indentAt,
  indentWith,
  isBroken,
  joinLines,
  line,
  lineSuffix,
  softline,
  toFlatText,
  trailingComma,
  whenBroken,
  whenFlat,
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
  ])
);

// The comments after a node are printed at the end of the line, after the commas and the brackets.
const printTrailingComment = switchCase(
  not(get("isEndOfLine")),
  all([
    pipe(
      all([
        hardline,
        switchCase(get("isAfterEmptyLine"), hardline, ""),
        pipe(get("text"), toLines),
      ]),
      lineSuffix
    ),
    breakParent,
  ]),
  get("isBlock"),
  all([" ", pipe(get("text"), toLines)]),
  all([pipe(get("text"), (text) => [" ", text], lineSuffix), breakParent])
);

const leadingOf = pipe(
  get("leadingComments"),
  when(Boolean, map(printLeadingComment))
);

const trailingCommentsOf = pipe(
  get("trailingComments"),
  when(Boolean, map(printTrailingComment))
);

const withComments = ({ node, doc }) =>
  pipe(
    node,
    all({ leading: leadingOf, trailing: trailingCommentsOf }),
    switchCase(
      or(get("leading"), get("trailing")),
      ({ leading, trailing }) => [leading ?? "", doc, trailing ?? ""],
      () => doc
    )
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
      commaConfig.set("callTrailingComma", "").set("hardCallComma", "")
    ),
    tap(() =>
      commaConfig
        .set("callTrailingComma", trailingComma)
        .set("hardCallComma", ",")
    )
  )
);

export const printNode = switchCase(
  Boolean,
  pipe(
    all({ node: identity, doc: (node) => PRINT[node.type](node) }),
    assign({
      doc: switchCase(
        pipe(
          get("node"),
          lazy(() => or(isLikeBlock, isLikeDeclaration))
        ),
        pipe(get("doc"), (doc) => ["(", doc, ")"]),
        get("doc")
      ),
    }),
    withComments
  ),
  ""
);

export const printRoot = (options = {}) =>
  pipe(
    tap(() => setCommaConfig(options)),
    printNode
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

const isBinaryOrLogical = isType(["BinaryExpression", "LogicalExpression"]);

const isBitwise = isIn(["|", "^", "&", "<<", ">>", ">>>"]);
const isShift = isIn(["<<", ">>", ">>>"]);
const isEquality = isIn(["==", "===", "!=", "!=="]);
const isMultiplicative = isIn(["*", "/", "%"]);

const precedenceOf = (operator) => pipe(PRECEDENCE, get([operator]));

const hasSamePrecedence = eq(
  pipe(get("operator"), precedenceOf),
  pipe(get("childOperator"), precedenceOf)
);

// Can a + b + c be on the same level ? Then the operands have the same indentation.
const canFlatten = and(
  hasSamePrecedence,
  not(eq(get("operator"), "**")),
  not(pipe(get("operator"), isEquality)),
  not(pipe(get("operator"), isShift)),
  or(
    eq(get("operator"), get("childOperator")),
    not(pipe(get("operator"), isMultiplicative))
  )
);

const isLogical = isIn(["&&", "||", "??"]);

// (a && b) || c
const isMixedLogical = and(
  pipe(get("operator"), isLogical),
  pipe(get("childOperator"), isLogical),
  not(eq(get("operator"), get("childOperator")))
);

const hasLowerPrecedence = lt(
  pipe(get("childOperator"), precedenceOf),
  pipe(get("operator"), precedenceOf)
);

const needsOperatorParens = switchCase(
  or(hasLowerPrecedence, isMixedLogical),
  true,
  hasSamePrecedence,
  or(get("isRight"), not(canFlatten)),
  eq(get("childOperator"), "%"),
  pipe(get("operator"), isIn(["+", "-"])),
  pipe(get("operator"), isBitwise)
);

// a && { b }
const inlinesRight = and(
  isType(["LogicalExpression"]),
  pipe(
    get("right"),
    or(
      and(isType(["ObjectExpression"]), pipe(get("properties"), not(isEmpty))),
      and(isType(["ArrayExpression"]), pipe(get("elements"), not(isEmpty)))
    )
  )
);

const needsBinaryParens = switchCase(
  pipe(get("child"), isType(LOWER_THAN_BINARY)),
  true,
  pipe(get("child"), isBinaryOrLogical),
  needsOperatorParens,
  and(eq(get("operator"), "**"), not(get("isRight"))),
  pipe(get("child"), isType(["UnaryExpression", "AwaitExpression"])),
  false
);

const printChild = switchCase(
  get("needsParen"),
  pipe(get("node"), printNode, parenthesize),
  pipe(get("node"), printNode)
);

const hasLineTrailingComment = pipe(
  get("trailingComments", []),
  some(not(get("isBlock")))
);

// The items and their commas. The empty line after an item is kept, unlike the other line breaks of the code.
const joinItems = (emptyLine) => (items) =>
  items.flatMap((item, idx) => [
    pipe(item, printNode, group),
    pipe(
      idx,
      switchCase(eq(items.length - 1), "", () => [
        ",",
        line,
        pipe(item, switchCase(get("isBeforeEmptyLine"), emptyLine, "")),
      ])
    ),
  ]);

// The arrays

const isNumber = or(
  isType(["NumericLiteral"]),
  and(
    isType(["UnaryExpression"]),
    eq(get("operator"), "-"),
    pipe(get("argument"), isType(["NumericLiteral"]))
  )
);

const hasNoComments = and(
  pipe(get("leadingComments"), isEmpty),
  pipe(get("trailingComments"), isEmpty)
);

const isListOfNumbers = and(
  isType(["ArrayExpression"]),
  pipe(
    get("elements"),
    and(hasSeveral, every(and(Boolean, isNumber, hasNoComments)))
  )
);

const isListOfCollections = pipe(
  get("elements"),
  and(
    hasSeveral,
    or(
      every(and(Boolean, pipe(get("properties", []), hasSeveral))),
      every(and(Boolean, pipe(get("elements", []), hasSeveral)))
    )
  )
);

const hasTrailingHole = and(not(isEmpty), pipe(last, eq(null)));

const arrayParts = switchCase(
  isListOfNumbers,
  pipe(
    get("elements"),
    map(pipe(printNode, toFlatText)),
    fill,
    enclose({ open: "[", close: "]", comma: "" })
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
          switchCase(hasTrailingHole, ",", trailingComma)
        ),
      })
    )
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
    `${open}${close}`
  );

const printArray = switchCase(
  pipe(get("elements"), isEmpty),
  printDangling({ open: "[", close: "]" }),
  isListOfCollections,
  pipe(arrayParts, brokenGroup),
  pipe(arrayParts, group)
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
          switchCase(hasRestLast, "", trailingComma)
        ),
      })
    )
);

// const { a: { b } } = c;
const hasNestedPattern = and(
  not(
    pipe(
      get("parent"),
      isType([
        "FunctionDeclaration",
        "FunctionExpression",
        "ArrowFunctionExpression",
        "ObjectMethod",
        "MethodDefinition",
        "AssignmentPattern",
        "TryStatement",
        "CatchClause",
      ])
    )
  ),
  pipe(
    get("properties"),
    some(
      and(
        get("value"),
        pipe(get("value"), isType(["ObjectPattern", "ArrayPattern"]))
      )
    )
  )
);

const printObject = switchCase(
  pipe(get("properties"), isEmpty),
  objectParts,
  get("isExpanded"),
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
  isType(["Identifier", "ThisExpression"]),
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

const hasComplexParam = pipe(get("params"), some(not(isType(["Identifier"]))));

const isArrow = isType(["ArrowFunctionExpression"]);

const isCurried = and(isArrow, pipe(get("body"), isArrow));

const isBrokenOperation = and(isBinaryOrLogical, not(inlinesRight));

const hasLeadingLine = pipe(
  get("leadingComments", []),
  some(not(get("isInlineBlock")))
);

// Whatever the length of the name
const alwaysStartsOnNextLine = or(
  hasLeadingLine,
  isBrokenOperation,
  isType(["SequenceExpression"]),
  and(isType(["ConditionalExpression"]), pipe(get("test"), isBrokenOperation))
);

const startsOnNextLine = switchCase(
  isType(["UnaryExpression", "AwaitExpression"]),
  pipe(
    get("argument"),
    lazy(() => startsOnNextLine)
  ),
  or(
    isType(["StringLiteral"]),
    and(isType(["MemberExpression", "CallExpression"]), isPlainChain)
  )
);

const isRequire = and(
  isType(["CallExpression"]),
  eq(get("callee.name"), "require")
);

// const { a, b: c, d = 1 } = e: the names break before the value.
const isComplexDestructuring = and(
  isType(["ObjectPattern"]),
  pipe(get("properties"), size, lt(2)),
  pipe(
    get("properties"),
    some(
      and(
        isType(["ObjectProperty"]),
        or(
          not(get("shorthand")),
          pipe(get("value"), isType(["AssignmentPattern"]))
        )
      )
    )
  )
);

const hasComplexTarget = pipe(
  get("right.parent"),
  ({ id, left }) => id ?? left,
  and(Boolean, isComplexDestructuring)
);

const staysOnSameLine = or(
  hasComplexTarget,
  and(
    not(pipe(get("left"), hasLine)),
    or(
      get("isShort"),
      pipe(
        get("right"),
        or(
          isRequire,
          isType([
            "TemplateLiteral",
            "TaggedTemplateExpression",
            "BooleanLiteral",
            "NumericLiteral",
            "ClassExpression",
          ])
        )
      )
    )
  )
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
      printChild
    ),
    isCurried: pipe(get("right"), isCurried),
    hasComplexTarget,
    startsOnNextLine: or(
      pipe(get("right"), alwaysStartsOnNextLine),
      and(not(get("isShort")), pipe(get("right"), startsOnNextLine))
    ),
    staysOnSameLine,
  }),
  switchCase(
    get("isCurried"),
    ({ name, value }) => [name, value],
    and(get("startsOnNextLine"), not(get("hasComplexTarget"))),
    ({ name, value }) => [name, nextLine(value)],
    get("staysOnSameLine"),
    ({ name, value }) => [name, " ", value],
    ({ name, value }) => [name, afterSpace(value)]
  ),
  group
);

const printProperty = switchCase(
  get("shorthand"),
  switchCase(
    pipe(get("value"), isType(["AssignmentPattern"])),
    pipe(get("value"), printNode),
    pipe(get("key"), printNode)
  ),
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

const printObjectMethod = all([
  all([
    switchCase(get("async"), "async ", ""),
    switchCase(
      pipe(get("kind"), isIn(["get", "set"])),
      ({ kind }) => `${kind} `,
      ""
    ),
    switchCase(get("generator"), "*", ""),
  ]),
  printKey,
  pipe(
    lazy(() => printParameters),
    group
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
  and(isAtom, hasNoComments),
  and(
    hasNoComments,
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

const breaksInTemplate = or(
  not(hasNoComments),
  isBinaryOrLogical,
  isType(["MemberExpression", "ConditionalExpression", "SequenceExpression"])
);

const printExpression = switchCase(
  breaksInTemplate,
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

// f(({ a }) => b): the brackets of the only parameter are next to the parentheses.
const isHugged = or(
  isType(["ObjectPattern", "ArrayPattern"]),
  and(
    isType(["AssignmentPattern"]),
    pipe(get("left"), isType(["ObjectPattern"])),
    pipe(
      get("right"),
      or(
        isType(["Identifier"]),
        and(isType(["ObjectExpression"]), pipe(get("properties"), isEmpty))
      )
    )
  )
);

const printListOfParameters = (node) =>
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
        switchCase(hasRestLast, "", getCallTrailingComma)
      ),
    })
  );

const printParameters = switchCase(
  pipe(get("params"), isEmpty),
  lazy(() => printEmptyArguments),
  and(
    pipe(get("params"), hasOne),
    pipe(get("params"), first, and(isHugged, hasNoComments))
  ),
  pipe(get("params"), first, printNode, parenthesize),
  pipe(
    get("parent"),
    lazy(() => isTestCall)
  ),
  pipe(printListOfParameters, toFlatText),
  printListOfParameters
);

const printSignature = pipe(
  all([
    switchCase(get("async"), "async ", ""),
    switchCase(
      get("isLastArgument"),
      pipe(printParameters, toFlatText),
      printParameters
    ),
  ]),
  group
);

const isTextOnLines = and(
  isType(["TemplateLiteral"]),
  not(get("isLineStart")),
  pipe(get("parts"), some(pipe(get("text"), isMultiline)))
);

const isBodyOnSameLine = and(
  pipe(get("body"), hasNoComments),
  pipe(
    get("body"),
    or(
      isType(["ArrayExpression", "ObjectExpression", "BlockStatement"]),
      isTextOnLines
    )
  )
);

// The roles of the nodes at the start of their parent: a in a.b, a(b), a + b and a ? b : c
const START_ROLES = {
  MemberExpression: "object",
  CallExpression: "callee",
  TaggedTemplateExpression: "tag",
  BinaryExpression: "left",
  LogicalExpression: "left",
  AssignmentExpression: "left",
  ConditionalExpression: "test",
};

const isStartOfParent = eq(
  ({ parent }) => START_ROLES[parent?.type],
  get("role")
);

// Is the node at the start of the result of an arrow function, or of a statement ?
const isAtStartOf = (types) =>
  switchCase(
    isStartOfParent,
    pipe(
      get("parent"),
      lazy(() => isAtStartOf(types))
    ),
    and(
      get("parent"),
      eq(({ parent }) => types[parent.type], get("role"))
    )
  );

// Without parentheses, the brackets would be the ones of a block.
const isLikeBlock = and(
  isType(["ObjectExpression"]),
  // The whole assignment ({ a } = b) has parentheses.
  not(eq(get("parent.left.type"), "ObjectExpression")),
  isAtStartOf({
    ArrowFunctionExpression: "body",
    ExpressionStatement: "expression",
  })
);

const isLikeDeclaration = and(
  isType(["FunctionExpression", "ClassExpression"]),
  // These already have parentheses.
  not(pipe(get("role"), isIn(["callee", "object"]))),
  isAtStartOf({
    ExpressionStatement: "expression",
    ExportDefaultDeclaration: "declaration",
  })
);

const printBody = pipe(
  get("body"),
  switchCase(
    isType(["SequenceExpression", "AssignmentExpression"]),
    pipe(printNode, parenthesize),
    printNode
  )
);

const lastArgComma = switchCase(
  get("isLastArgument"),
  () => [getCallTrailingComma(), softline],
  ""
);

// The parentheses of a ? b : c are only there on one line.
const printBodyOnNextLine = pipe(
  switchCase(
    pipe(get("body"), isType(["ConditionalExpression"])),
    all([line, whenFlat("("), printBody, whenFlat(")")]),
    all([line, printBody])
  ),
  indent
);

const printBodyAfterArrow = switchCase(
  isBodyOnSameLine,
  all([" ", printBody]),
  and(isCurried, pipe(get("body"), hasNoComments)),
  all([
    " ",
    ({ body, isLastArgument }) => printNode({ ...body, isLastArgument }),
  ]),
  all([printBodyOnNextLine, lastArgComma])
);

const arrowsOf = switchCase(
  isCurried,
  (node) => [node, ...arrowsOf(node.body)],
  (node) => [node]
);

const isAssigned = or(
  and(
    pipe(get("parent"), isType(["ObjectProperty", "PropertyDefinition"])),
    eq(get("role"), "value")
  ),
  and(
    pipe(get("parent"), isType(["VariableDeclarator"])),
    eq(get("role"), "init")
  ),
  and(
    pipe(get("parent"), isType(["AssignmentExpression"])),
    eq(get("role"), "right")
  )
);

const joinSignatures = flatMap((arrow, idx) =>
  pipe(
    idx,
    switchCase(
      eq(0),
      () => [printSignature(arrow)],
      () => [" =>", line, leadingOf(arrow) ?? "", printSignature(arrow)]
    )
  )
);

const groupWhen = (condition) =>
  switchCase(() => condition, brokenGroup, group);

// Either all the parameters are on one line, or there is one line for each function.
const printSignatures = ({ arrows, isAssigned }) =>
  pipe(
    arrows,
    joinSignatures,
    when(() => isAssigned, prepend(line)),
    indent,
    groupWhen(arrows.some(hasComplexParam))
  );

const printCurried = pipe(
  all({ arrows: arrowsOf, isAssigned }),
  assign({
    signatures: printSignatures,
    body: pipe(
      get("arrows"),
      last,
      switchCase(isBodyOnSameLine, all([" ", printBody]), printBodyOnNextLine)
    ),
    trailing: pipe(
      get("arrows"),
      callProp("slice", 1),
      map((arrow) => trailingCommentsOf(arrow) ?? "")
    ),
  }),
  ({ signatures, body, trailing }) => [
    signatures,
    " =>",
    indentWith(signatures)([body, trailing]),
  ],
  group
);

const printFunction = switchCase(
  and(isCurried, not(get("isLastArgument"))),
  printCurried,
  pipe(all([printSignature, " =>", pipe(printBodyAfterArrow, group)]), group)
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
    printNode(stmt),
    pipe(
      idx,
      switchCase(
        gt(stmts.length - 1),
        () => [
          hardline,
          pipe(stmt, switchCase(get("isBeforeEmptyLine"), hardline, "")),
        ],
        ""
      )
    ),
  ]);

const printBlock = switchCase(
  pipe(get("body"), isEmpty),
  printDangling({ open: "{", close: "}" }),
  pipe(
    get("body"),
    joinStatements,
    enclose({ open: "{", close: "}", space: hardline, comma: "" })
  )
);

// The calls

const isFunction = isType(["ArrowFunctionExpression", "FunctionExpression"]);

const hasFunction = pipe(get("arguments", []), some(isFunction));

// pipe(() => a, find(() => b)) has one argument on each line.
const isComposition = and(
  hasSeveral,
  or(pipe(filter(isFunction), hasSeveral), some(hasFunction))
);

const isCollectionWithItems = or(
  and(
    isType(["ObjectExpression"]),
    or(
      not(pipe(get("properties"), isEmpty)),
      pipe(get("danglingComments", []), not(isEmpty))
    )
  ),
  and(
    isType(["ArrayExpression"]),
    or(
      not(pipe(get("elements"), isEmpty)),
      pipe(get("danglingComments", []), not(isEmpty))
    )
  )
);

const isExpandableIn = (isNested) =>
  or(
    isCollectionWithItems,
    isType(["FunctionExpression"]),
    and(
      isArrow,
      pipe(
        get("body"),
        or(
          isType(["BlockStatement", "ObjectExpression", "ArrayExpression"]),
          and(
            isArrow,
            lazy(() => isExpandableIn(true))
          ),
          and(
            not(() => isNested),
            isType(["CallExpression", "ConditionalExpression"])
          )
        )
      )
    )
  );

const isExpandable = isExpandableIn(false);

const previousToLast = callProp("at", -2);

// Can the brackets of the last argument be on the lines of the ones of the call ? As in f({ and })
const isLastExpandable = and(
  pipe(last, isExpandable),
  pipe(last, hasNoComments),
  not(eq(pipe(last, get("type")), pipe(previousToLast, get("type")))),
  not(
    and(
      pipe(size, eq(2)),
      pipe(first, isArrow),
      pipe(last, isType(["ArrayExpression"]))
    )
  ),
  not(and(hasSeveral, pipe(last, isListOfNumbers)))
);

const joinArguments = (emptyLine) => (args) =>
  args.flatMap((arg, idx) => [
    printNode(arg),
    pipe(
      idx,
      switchCase(eq(args.length - 1), "", () => [
        ",",
        line,
        pipe(arg, switchCase(get("isBeforeEmptyLine"), emptyLine, "")),
      ])
    ),
  ]);

const printOnePerLine = pipe(
  all({ contents: joinArguments(hardline), comma: getHardCallComma }),
  ({ contents, comma }) =>
    pipe(contents, enclose({ open: "(", close: ")", space: line, comma })),
  brokenGroup
);

const printLastArgument = switchCase(
  pipe(get("args"), last, isType(["ArrowFunctionExpression"])),
  pipe(get("args"), last, set("isLastArgument", true), printNode),
  pipe(get("docs"), last)
);

const withLastArgument = ({ docs, doc }) =>
  pipe(
    docs,
    callProp("with", -1, doc),
    flatMap((d) => [d, ", "]),
    callProp("slice", 0, -1),
    parenthesize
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
    pipe(get("docs"), callProp("slice", 0, -1), some(isBroken)),
    pipe(get("args"), printOnePerLine),
    pipe(
      ({ args, docs, lastArgument }) => [
        withLastArgument({ docs, doc: lastArgument }),
        withLastArgument({ docs, doc: brokenGroup(lastArgument) }),
        printOnePerLine(args),
      ],
      firstFit
    )
  )
);

const isFirstExpandable = and(
  pipe(size, eq(2)),
  pipe(first, hasNoComments),
  pipe(
    first,
    or(
      isType(["FunctionExpression"]),
      and(isArrow, pipe(get("body"), isType(["BlockStatement"])))
    )
  ),
  not(
    pipe(last, or(isFunction, isType(["ConditionalExpression"]), isExpandable))
  )
);

const printFirstExpanded = (args) =>
  pipe(
    args,
    map(printNode),
    switchCase(
      pipe(last, isBroken),
      () => printOnePerLine(args),
      pipe(
        ([head, second]) => [
          ["(", head, ", ", second, ")"],
          ["(", brokenGroup(head), ", ", second, ")"],
          printOnePerLine(args),
        ],
        firstFit
      )
    )
  );

// useEffect(() => { ... }, [a, b])
const hasDependencies = and(
  pipe(size, eq(2)),
  every(hasNoComments),
  pipe(first, isArrow),
  pipe(first, get("params"), Boolean),
  pipe(first, get("params"), isEmpty),
  pipe(first, get("body"), isType(["BlockStatement"])),
  pipe(last, isType(["ArrayExpression"]))
);

const hasEmptyLine = pipe(
  callProp("slice", 0, -1),
  some(get("isBeforeEmptyLine"))
);

// f(a, b)(c) breaks the brackets of (a, b) with the ones of (c).
const isLongCurriedCall = and(
  eq(get("role"), "callee"),
  pipe(get("parent"), isType(["CallExpression"])),
  pipe(get("parent.arguments"), not(isEmpty)),
  gt(pipe(get("arguments"), size), pipe(get("parent.arguments"), size))
);

const printDefaultArguments = pipe(joinArguments(softline), (contents) =>
  enclose({ open: "(", close: ")", comma: getCallTrailingComma() })(contents)
);

const printEmptyArguments = pipe(
  get("danglingComments", []),
  switchCase(
    isEmpty,
    "()",
    every(get("isBlock")),
    pipe(formatDanglingComments, parenthesize),
    (comments) => [
      "(",
      indent([hardline, formatDanglingComments(comments)]),
      hardline,
      ")",
    ]
  )
);

const printFilledArguments = pipe(
  get("arguments"),
  switchCase(
    and(hasOne, pipe(first, and(isTextOnLines, hasNoComments))),
    pipe(first, printNode, parenthesize),
    hasDependencies,
    pipe(map(printNode), ([head, second]) => ["(", head, ", ", second, ")"]),
    or(hasEmptyLine, isComposition),
    printOnePerLine,
    isFirstExpandable,
    printFirstExpanded,
    isLastExpandable,
    printExpanded,
    printDefaultArguments
  )
);

const printArguments = switchCase(
  pipe(get("arguments"), isEmpty),
  printEmptyArguments,
  isLongCurriedCall,
  printFilledArguments,
  pipe(printFilledArguments, group)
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
      group
    ),
  ])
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
];

// The names before a call have no line break.
const TEST_CALLS =
  /^(?:it|test|describe)(?:\.(?:only|skip))?$|^test\.(?:step|describe(?:\.(?:only|parallel|serial)(?:\.only)?)?)$|^(?:skip|xit|xdescribe|xtest|fit|fdescribe|ftest)$/;

const nameOf = switchCase(
  isType(["Identifier"]),
  get("name"),
  and(isMember, not(get("computed"))),
  ({ object, property }) => `${nameOf(object)}.${property.name}`,
  ""
);

const isTestCall = and(
  isType(["CallExpression"]),
  pipe(get("callee"), nameOf, callProp("match", TEST_CALLS)),
  pipe(
    get("arguments"),
    first,
    and(Boolean, isType(["StringLiteral", "TemplateLiteral"]))
  ),
  switchCase(
    pipe(get("arguments"), size, eq(2)),
    pipe(get("arguments"), last, isFunction),
    pipe(get("arguments"), size, eq(3)),
    pipe(
      get("arguments"),
      and(
        pipe(get(1), isFunction),
        pipe(get([1, "body"]), isType(["BlockStatement"])),
        pipe(get([1, "params"]), not(hasSeveral)),
        pipe(last, isType(["NumericLiteral"]))
      )
    ),
    false
  )
);

const joinWithCommaSpace = flatMap((d, i) =>
  pipe(
    i,
    switchCase(
      lt(0),
      () => [", ", d],
      () => [d]
    )
  )
);

// The chains: a.b().c().d()
// The parts of a chain are its first value, then the lookups and the calls.

const isCall = isType(["CallExpression"]);

const needsCalleeParens = isType(CALLEE_NEEDS_PARENS);

const partsOf = switchCase(
  and(isCall, pipe(get("callee"), or(isMember, isCall))),
  (node) => [...partsOf(node.callee), node],
  isMember,
  (node) => [...partsOf(node.object), node],
  (node) => [node]
);

const isIndex = and(
  isMember,
  get("computed"),
  pipe(get("property"), isType(["NumericLiteral"]))
);

// this.a.b in this.a.b.c(), a() in a().b()
// A chain has a lookup, and ends with a call: something else always follows.
const countCalls = findIndex(not(or(isCall, isIndex)));

// The last lookup is the one of the first call.
const countLookups = pipe(findIndex(not(isMember)), (count) =>
  Math.max(0, count - 1)
);

const sizeOfFirstGroup = pipe(
  all({ head: first, rest: callProp("slice", 1) }),
  assign({ calls: pipe(get("rest"), countCalls) }),
  assign({
    lookups: switchCase(
      pipe(get("head"), isCall),
      0,
      pipe(({ rest, calls }) => rest.slice(calls), countLookups)
    ),
  }),
  ({ calls, lookups }) => 1 + calls + lookups
);

// A group is some lookups, then some calls: .a.b()(), .c()
const startsGroup = (part) =>
  or(
    not(Boolean),
    and(
      some(isCall),
      () => isMember(part),
      not(() => isIndex(part))
    ),
    pipe(last, get("trailingComments"))
  );

// eslint-disable-next-line riocuru/no-multiple-params -- the function of reduce
const addToGroups = (groups, part) =>
  pipe(
    groups,
    switchCase(
      pipe(last, startsGroup(part)),
      (list) => [...list, [part]],
      (list) => [...list.slice(0, -1), [...last(list), part]]
    )
  );

const groupsOf = pipe(
  partsOf,
  all({ parts: identity, count: sizeOfFirstGroup }),
  ({ parts, count }) => [
    parts.slice(0, count),
    ...parts.slice(count).reduce(addToGroups, []),
  ]
);

const isFactory = callProp("match", /^[A-Z]|^[$_]+$/);

const TAB_WIDTH = 2;

const isComputed = get("second.computed");

const isMergedName = and(
  pipe(get("part"), isType(["Identifier"])),
  or(
    pipe(get("part.name"), isFactory),
    and(
      eq(get("node.parent.type"), "ExpressionStatement"),
      pipe(get("part.name"), size, gte(TAB_WIDTH))
    ),
    isComputed
  )
);

const isMergedLookup = and(
  pipe(get("part"), isMember),
  pipe(get("part.property"), isType(["Identifier"])),
  or(pipe(get("part.property.name"), isFactory), isComputed)
);

// this.a(), A.b(), $.b() and z.a(): the first call is not on its own line.
const isMerged = pipe(
  ({ node, groups: [head, second] }) => ({
    node,
    isAlone: hasOne(head),
    part: last(head),
    second: second?.[0],
  }),
  and(
    get("second"),
    not(get("second.leadingComments")),
    switchCase(
      get("isAlone"),
      or(pipe(get("part"), isType(["ThisExpression"])), isMergedName),
      isMergedLookup
    )
  )
);

const chainOf = pipe(
  all({ node: identity, groups: groupsOf }),
  assign({ isMerged }),
  assign({
    hasComments: pipe(
      get("groups"),
      flatten,
      or(
        pipe(callProp("slice", 1, -1), some(get("leadingComments"))),
        pipe(callProp("slice", 0, -1), some(get("trailingComments")))
      )
    ),
  }),
  assign({
    isShort: and(
      not(get("hasComments")),
      lte(pipe(get("groups"), size), switchCase(get("isMerged"), 3, 2))
    ),
  })
);

const isLongChain = and(
  isCall,
  pipe(get("callee"), isMember),
  not(pipe(chainOf, get("isShort")))
);

const isSimpleValue = (depth) => lazy(() => isSimpleArgument(depth + 1));

const isSimpleArgument = (depth) =>
  switchCase(
    gte(() => depth, 2),
    false,
    isType(["RegExpLiteral"]),
    pipe(get("raw"), size, gte(7)),
    or(isAtom, isType(["ThisExpression"])),
    true,
    isType(["TemplateLiteral"]),
    pipe(
      get("parts"),
      every(
        and(
          pipe(get("text"), not(isMultiline)),
          pipe(get("expression"), or(not(Boolean), isSimpleValue(depth)))
        )
      )
    ),
    isType(["ObjectExpression"]),
    pipe(
      get("properties"),
      every(
        and(
          not(get("computed")),
          or(
            get("shorthand"),
            pipe(get("value"), and(Boolean, isSimpleValue(depth)))
          )
        )
      )
    ),
    isType(["ArrayExpression"]),
    pipe(get("elements"), every(or(not(Boolean), isSimpleValue(depth)))),
    isType(["CallExpression", "NewExpression"]),
    and(
      ({ callee }) => isSimpleArgument(depth)(callee),
      pipe(get("arguments"), every(isSimpleValue(depth)))
    ),
    isType(["ImportExpression"]),
    pipe(get("source"), isSimpleValue(depth)),
    isMember,
    and(
      ({ object }) => isSimpleArgument(depth)(object),
      ({ property }) => isSimpleArgument(depth)(property)
    ),
    or(
      and(
        isType(["UnaryExpression"]),
        pipe(get("operator"), isIn(["!", "-", "+", "~"]))
      ),
      isType(["UpdateExpression"])
    ),
    ({ argument }) => isSimpleArgument(depth)(argument),
    false
  );

const hasManyCalls = pipe(
  filter(isCall),
  and(
    pipe(size, lt(2)),
    some(pipe(get("arguments"), not(every(isSimpleArgument(0)))))
  )
);

const printPartOfChain = switchCase(
  isCall,
  all([optionalDot, printArguments]),
  printLookup
);

const printFirstPart = pipe(
  all({ node: identity, needsParen: needsCalleeParens }),
  printChild
);

// The comments of the whole chain are printed with it.
const printLink = (chain) =>
  switchCase(
    eq(() => chain.groups[0][0]),
    printFirstPart,
    eq(() => chain.node),
    printPartOfChain,
    pipe(all({ node: identity, doc: printPartOfChain }), withComments)
  );

const printGroups = (chain) =>
  pipe(chain, get("groups"), map(map(printLink(chain))));

const joinWithHardline = flatMap((doc) => [hardline, doc]);

const printExpandedChain = pipe(
  assign({ count: switchCase(get("isMerged"), 2, 1) }),
  ({ count, docs }) => [
    docs.slice(0, count),
    pipe(docs, callProp("slice", count), joinWithHardline, group, indent),
  ]
);

const isBrokenAtTheEnd = and(
  pipe(get("docs"), last, isBroken),
  pipe(get("groups"), last, last, isCall),
  pipe(
    get("groups"),
    flatten,
    filter(isCall),
    callProp("slice", 0, -1),
    some(hasFunction)
  )
);

const breaksChain = or(
  get("hasComments"),
  pipe(get("groups"), flatten, hasManyCalls),
  pipe(get("docs"), callProp("slice", 0, -1), some(isBroken)),
  isBrokenAtTheEnd
);

const printChain = pipe(
  chainOf,
  assign({ docs: printGroups }),
  switchCase(
    and(get("isShort"), pipe(get("node"), isLongCurriedCall)),
    get("docs"),
    get("isShort"),
    pipe(get("docs"), group),
    breaksChain,
    pipe(printExpandedChain, brokenGroup),
    pipe(all([get("docs"), printExpandedChain]), firstFit)
  )
);

const printCall = switchCase(
  or(
    isTestCall,
    and(
      isRequire,
      pipe(get("arguments"), hasOne),
      pipe(get("arguments"), first, isType(["StringLiteral"]))
    ),
    and(
      pipe(get("arguments"), hasOne),
      pipe(get("arguments"), first, isTextOnLines)
    )
  ),
  all([
    pipe(get("callee"), printFirstPart),
    optionalDot,
    pipe(get("arguments"), map(printNode), joinWithCommaSpace, parenthesize),
  ]),
  pipe(get("callee"), isMember),
  printChain,
  pipe(get("callee"), isCall),
  pipe(
    all([pipe(get("callee"), printNode), optionalDot, printArguments]),
    group
  ),
  all([pipe(get("callee"), printFirstPart), optionalDot, printArguments])
);

const objectNeedsMemberParens = or(
  needsCalleeParens,
  isType(["NumericLiteral"])
);

const firstNotMember = switchCase(
  isMember,
  pipe(
    get("parent"),
    lazy(() => firstNotMember)
  ),
  identity
);

const isLookupInline = or(
  get("computed"),
  pipe(
    firstNotMember,
    or(
      isType(["NewExpression"]),
      and(
        isType(["AssignmentExpression"]),
        not(pipe(get("left"), isType(["Identifier"])))
      )
    )
  ),
  and(
    pipe(get("object"), isType(["Identifier"])),
    pipe(get("property"), isType(["Identifier"])),
    not(pipe(get("parent"), isMember))
  ),
  and(
    pipe(get("parent"), isType(["AssignmentExpression", "VariableDeclarator"])),
    pipe(
      get("object"),
      or(and(isCall, pipe(get("arguments"), not(isEmpty))), isLongChain)
    )
  )
);

const printMember = all([
  pipe(
    get("object"),
    switchCase(
      objectNeedsMemberParens,
      pipe(printNode, parenthesize),
      printNode
    )
  ),
  switchCase(
    isLookupInline,
    printLookup,
    pipe(printLookup, (lookup) => [softline, lookup], indent, group)
  ),
]);

// Binary, Logical, Conditional, Unary, Assignment, New

const printOperand = (role) =>
  pipe(
    all({
      node: get(role),
      needsParen: pipe(
        all({
          child: get(role),
          childOperator: get([role, "operator"]),
          operator: get("operator"),
          isRight: eq(() => role, "right"),
        }),
        needsBinaryParens
      ),
    }),
    printChild
  );

const isFlattened = and(
  pipe(get("left"), isBinaryOrLogical),
  pipe(
    all({ operator: get("operator"), childOperator: get("left.operator") }),
    canFlatten
  )
);

const printRightOperand = switchCase(
  inlinesRight,
  all([get("operator"), " ", printOperand("right")]),
  all([get("operator"), line, printOperand("right")])
);

const isTestRole = and(
  pipe(get("role"), isIn(["test", "discriminant"])),
  pipe(
    get("parent"),
    isType([
      "IfStatement",
      "WhileStatement",
      "DoWhileStatement",
      "SwitchStatement",
    ])
  )
);

// a + b in f(a + b < c), but not a && b in a && b && c
const isAlone = and(
  not(
    or(
      eq(get("type"), get("parent.type")),
      eq(get("type"), get("left.type")),
      eq(get("type"), get("right.type"))
    )
  ),
  not(and(isTestRole, isType(["LogicalExpression"])))
);

const addComments = ({ node, parts: [head, ...rest] }) => [
  [leadingOf(node) ?? "", head],
  ...rest,
  trailingCommentsOf(node) ?? "",
];

// [the first operand, " ", the operator and the next operand, ...]
const operandsOf = (node) => [
  ...pipe(
    node,
    switchCase(
      isFlattened,
      pipe(
        get("left"),
        all({ node: identity, parts: lazy(() => operandsOf) }),
        addComments
      ),
      pipe(printOperand("left"), group, (doc) => [doc])
    )
  ),
  " ",
  pipe(
    node,
    switchCase(
      pipe(get("left"), hasLineTrailingComment),
      pipe(printRightOperand, brokenGroup),
      isAlone,
      pipe(printRightOperand, group),
      printRightOperand
    )
  ),
];

const isInBrackets = or(
  pipe(get("parent"), isType(["UnaryExpression"])),
  eq(get("role"), "callee"),
  and(
    eq(get("role"), "object"),
    pipe(get("parent"), isType(["MemberExpression"]))
  )
);

const isConditionalOutOfCall = and(
  pipe(get("parent"), isType(["ConditionalExpression"])),
  not(
    pipe(
      get("parent.parent"),
      isType(["ReturnStatement", "ThrowStatement", "CallExpression"])
    )
  )
);

const hasOwnIndent = or(
  pipe(get("parent"), isType(["ReturnStatement", "ThrowStatement"])),
  and(
    eq(get("role"), "body"),
    pipe(get("parent"), isType(["ArrowFunctionExpression"]))
  ),
  pipe(get("parent"), isType(["ForStatement", "TemplatePart"])),
  isConditionalOutOfCall,
  and(inlinesRight, not(isFlattened)),
  and(
    not(inlinesRight),
    pipe(
      get("parent"),
      isType([
        "AssignmentExpression",
        "VariableDeclarator",
        "PropertyDefinition",
        "ObjectProperty",
      ])
    )
  )
);

const printBinary = switchCase(
  isTestRole,
  operandsOf,
  isInBrackets,
  pipe(operandsOf, (parts) => [indent([softline, parts]), softline], group),
  hasOwnIndent,
  pipe(operandsOf, group),
  pipe(operandsOf, ([head, ...rest]) => [head, indent(rest)], group)
);

const CONDITIONAL_TEST_PARENS = [
  "AwaitExpression",
  "YieldExpression",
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
  printChild
);

const printConditionalBranch = pipe(
  all({
    node: identity,
    needsParen: isType(["SequenceExpression"]),
  }),
  printChild
);

const printConditionalBranches = pipe(
  all({
    consequent: pipe(get("consequent"), printConditionalBranch, indent),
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
      indent(printConditionalBranch(alternate)),
    ]
  )
);

const printConditional = pipe(
  all([
    pipe(get("test"), printConditionalTest),
    pipe(printConditionalBranches, indent),
  ]),
  group
);

const UNARY_ARG_PARENS = [
  "AwaitExpression",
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
    pipe(get("operator"), isIn(["+", "-"])),
    eq(get("argument.operator"), get("operator"))
  ),
  and(
    not(isWordOperator),
    pipe(get("argument"), isType(["UpdateExpression"])),
    get("argument.prefix"),
    eq(pipe(get("argument.operator"), first), get("operator"))
  )
);

const printUnary = all([
  get("operator"),
  switchCase(isWordOperator, " ", ""),
  pipe(
    all({
      node: get("argument"),
      needsParen: unaryArgNeedsParens,
    }),
    printChild
  ),
]);

const printAwait = all([
  "await ",
  pipe(
    all({
      node: get("argument"),
      needsParen: pipe(
        get("argument"),
        and(isType(UNARY_ARG_PARENS), not(isType(["AwaitExpression"])))
      ),
    }),
    printChild
  ),
]);

const printYield = switchCase(
  not(get("argument")),
  "yield",
  all([
    switchCase(get("delegate"), "yield* ", "yield "),
    pipe(get("argument"), printNode),
  ])
);

const printAssignExpr = pipe(
  all({
    left: all([pipe(get("left"), printNode), " ", get("operator")]),
    right: get("right"),
    isShort: false,
  }),
  printAssignment
);

const containsCall = switchCase(
  not(Boolean),
  false,
  isType(["CallExpression"]),
  true,
  isType(["MemberExpression"]),
  pipe(
    get("object"),
    lazy(() => containsCall)
  ),
  false
);

const printNew = all([
  "new ",
  pipe(
    all({
      node: get("callee"),
      needsParen: pipe(
        get("callee"),
        or(isType(CALLEE_NEEDS_PARENS), containsCall)
      ),
    }),
    printChild
  ),
  printArguments,
]);

// Declarations, Imports, Exports, Statements

const printComments = (commentsOf) => (node) => commentsOf(node) ?? "";

// The prefix is const, let or var, for the first name.
const printDeclarator = (prefix) =>
  pipe(
    all({
      node: identity,
      name: all([
        () => prefix,
        printComments(leadingOf),
        pipe(get("id"), printNode),
      ]),
    }),
    all([
      switchCase(
        get("node.init"),
        pipe(
          all({
            left: ({ name }) => [name, " ="],
            right: get("node.init"),
            isShort: false,
          }),
          printAssignment
        ),
        get("name")
      ),
      pipe(get("node"), printComments(trailingCommentsOf)),
    ])
  );

const printOtherDeclarators = pipe(
  all({
    separator: switchCase(some(get("init")), hardline, line),
    others: callProp("slice", 1),
  }),
  ({ separator, others }) =>
    others.map((node) => [",", separator, printDeclarator("")(node)]),
  indent
);

const printVariableDeclaration = (semi) =>
  pipe(
    ({ kind, declarations }) => [
      pipe(declarations, first, printDeclarator(`${kind} `)),
      printOtherDeclarators(declarations),
      semi,
    ],
    group
  );

const printLoopVariable = pipe(
  all({ node: identity, doc: printVariableDeclaration("") }),
  withComments
);

const joinWithCommaLine = (items) =>
  items.flatMap((it, i) =>
    pipe(
      i,
      switchCase(
        gt(items.length - 1),
        () => [it, ",", line],
        () => [it]
      )
    )
  );

const formatSpecifier = ({ getFirst, getSecond }) =>
  pipe(
    all({
      node: identity,
      doc: pipe(
        all({
          a: pipe(getFirst, get("name")),
          b: pipe(getSecond, get("name")),
        }),
        switchCase(
          eq(get("a"), get("b")),
          get("a"),
          ({ a, b }) => `${a} as ${b}`
        )
      ),
    }),
    withComments
  );

const printNamedSpecifiers = ({ getFirst, getSecond }) =>
  switchCase(
    isEmpty,
    "{}",
    pipe(
      map(formatSpecifier({ getFirst, getSecond })),
      switchCase(
        and(hasOne, not(isBroken)),
        (items) => ["{ ", items, " }"],
        pipe(
          joinWithCommaLine,
          enclose({ open: "{", close: "}", space: line }),
          group
        )
      )
    )
  );

const printImportParts = pipe(
  get("specifiers"),
  all([
    pipe(
      find(isType(["ImportDefaultSpecifier"])),
      when(Boolean, get("local.name"))
    ),
    pipe(
      find(isType(["ImportNamespaceSpecifier"])),
      when(Boolean, ({ local }) => `* as ${local.name}`)
    ),
    pipe(
      filter(isType(["ImportSpecifier"])),
      switchCase(
        not(isEmpty),
        printNamedSpecifiers({
          getFirst: get("imported"),
          getSecond: get("local"),
        }),
        null
      )
    ),
  ]),
  filter(Boolean),
  joinWithCommaSpace
);

const printImportAttrs = switchCase(
  get("attributes"),
  all([" with ", pipe(get("attributes"), printNode)]),
  ""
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
  ])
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
      })
    ),
    switchCase(
      get("source"),
      all([" from ", pipe(get("source.raw"), printString)]),
      ""
    ),
    ";",
  ])
);

const printExportDefault = all([
  "export default ",
  pipe(get("declaration"), printNode),
  switchCase(
    pipe(
      get("declaration"),
      isType(["FunctionDeclaration", "ClassDeclaration"])
    ),
    "",
    ";"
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
  pipe(printNode, (doc) => [line, doc], indent)
);

const printTest = (role) =>
  pipe(
    get(role),
    printNode,
    (doc) => [indent([softline, doc]), softline],
    group
  );

// return (
//   a && b
// );
const printReturned = pipe(
  get("argument"),
  switchCase(
    hasLeadingLine,
    pipe(printNode, (doc) => ["(", indent([hardline, doc]), hardline, ")"]),
    or(isBinaryOrLogical, isType(["SequenceExpression"])),
    pipe(
      printNode,
      (doc) => [
        whenBroken("("),
        indent([softline, doc]),
        softline,
        whenBroken(")"),
      ],
      group
    ),
    printNode
  )
);

const printIfHead = pipe(
  all([
    "if (",
    printTest("test"),
    ")",
    pipe(get("consequent"), printStatementBody),
  ]),
  group
);

const printElseBranch = pipe(
  all([
    "else",
    pipe(
      get("alternate"),
      switchCase(
        isType(["IfStatement", "BlockStatement"]),
        all([" ", printNode]),
        pipe(printNode, (doc) => [line, doc], indent)
      )
    ),
  ]),
  group
);

const printIf = switchCase(
  not(get("alternate")),
  printIfHead,
  all([
    printIfHead,
    switchCase(
      pipe(get("consequent"), and(isType(["BlockStatement"]), hasNoComments)),
      " ",
      hardline
    ),
    printElseBranch,
  ])
);

const printForInit = switchCase(
  not(Boolean),
  "",
  isType(["VariableDeclaration"]),
  printLoopVariable,
  printNode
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
          ""
        ),
      ]),
      group
    ),
    ")",
    pipe(get("body"), printStatementBody),
  ]),
  group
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
          printLoopVariable,
          printNode
        )
      ),
      ` ${kw} `,
      pipe(get("right"), printNode),
      ")",
      pipe(get("body"), printStatementBody),
    ]),
    group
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
          ""
        ),
        " ",
        pipe(get("body"), printNode),
      ])
    ),
    ""
  ),
  switchCase(
    get("finalizer"),
    all([" finally ", pipe(get("finalizer"), printNode)]),
    ""
  ),
]);

const printClass = all([
  "class",
  switchCase(get("id"), all([" ", get("id.name")]), ""),
  switchCase(
    get("superClass"),
    all([" extends ", pipe(get("superClass"), printNode)]),
    ""
  ),
  " ",
  switchCase(
    pipe(get("body"), isEmpty),
    printDangling({ open: "{", close: "}" }),
    pipe(
      get("body"),
      joinStatements,
      enclose({ open: "{", close: "}", space: hardline, comma: "" })
    )
  ),
]);

const printSwitchCase = all([
  switchCase(
    get("test"),
    all(["case ", pipe(get("test"), printNode), ":"]),
    "default:"
  ),
  switchCase(
    and(
      pipe(get("consequent"), hasOne),
      pipe(get("consequent"), first, isType(["BlockStatement"]))
    ),
    all([" ", pipe(get("consequent"), first, printNode)]),
    pipe(get("consequent"), not(isEmpty)),
    pipe(get("consequent"), joinStatements, (body) => [hardline, body], indent),
    ""
  ),
]);

const printSwitch = all([
  "switch (",
  printTest("discriminant"),
  ") ",
  switchCase(
    pipe(get("cases"), isEmpty),
    "{}",
    pipe(
      get("cases"),
      joinStatements,
      enclose({ open: "{", close: "}", space: hardline, comma: "" })
    )
  ),
]);

const printExpressionStatement = all([
  pipe(
    get("expression"),
    all({
      node: identity,
      needsParen: and(
        isType(["AssignmentExpression"]),
        pipe(get("left"), isType(["ObjectExpression", "ObjectPattern"]))
      ),
    }),
    printChild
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
      ])
    ),
    ""
  ),
  switchCase(
    pipe(get("body"), not(isEmpty)),
    all([pipe(get("body"), joinStatements), hardline]),
    pipe(get("danglingComments"), not(isEmpty)),
    all([
      pipe(
        get("danglingComments"),
        map((comment, idx) => [
          pipe(
            idx,
            switchCase(
              and(lt(0), () => comment.isAfterEmptyLine),
              hardline,
              ""
            )
          ),
          toLines(comment.text),
          hardline,
        ])
      ),
    ]),
    ""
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
    all(["return ", printReturned, ";"]),
    "return;"
  ),
  ThrowStatement: all(["throw ", printReturned, ";"]),
  BreakStatement: switchCase(
    get("label"),
    all(["break ", get("label.name"), ";"]),
    "break;"
  ),
  ContinueStatement: switchCase(
    get("label"),
    all(["continue ", get("label.name"), ";"]),
    "continue;"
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
      printTest("test"),
      ")",
      pipe(get("body"), printStatementBody),
    ]),
    group
  ),
  DoWhileStatement: all([
    "do",
    pipe(get("body"), printStatementBody),
    " while (",
    printTest("test"),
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
    all([pipe(get("argument"), printNode), get("operator")])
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
    group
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
      printChild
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
          switchCase(hasRestLast, "", trailingComma)
        ),
      }),
      group
    )
  ),
  TemplateLiteral: printTemplate,
  ArrayExpression: printArray,
  ObjectExpression: printObject,
  ObjectPattern: switchCase(
    hasNestedPattern,
    pipe(objectParts, brokenGroup),
    pipe(objectParts, group)
  ),
  ObjectProperty: printProperty,
  ObjectMethod: printObjectMethod,
  ArrowFunctionExpression: printFunction,
  BlockStatement: printBlock,
  CallExpression: printCall,
  MemberExpression: printMember,
};
