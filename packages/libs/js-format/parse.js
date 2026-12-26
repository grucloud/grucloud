import {
  all,
  and,
  callProp,
  eq,
  filter,
  first,
  get,
  identity,
  isIn,
  lt,
  lte,
  not,
  or,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { lazy } from "./lazy.js";
import {
  createCursor,
  expect,
  fail,
  hasNewlineNext,
  isAt,
  isAtEnd,
  restore,
  save,
  skipSpaces,
  take,
} from "./cursor.js";

// Full ES2025 recursive-descent parser for @grucloud/js-format.
// Produces a Babel/ESTree-compatible AST with { type, start, end } on every node
// and collects all comments in program.comments.

const IDENT_RE = /[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*/uy;
const STRING_RE =
  /"[^"\\\n]*(?:\\[^][^"\\\n]*)*"|'[^'\\\n]*(?:\\[^][^'\\\n]*)*'/y;
const NUMBER_RE =
  /0[xX][\da-fA-F](?:_?[\da-fA-F])*n?|0[bB][01](?:_?[01])*n?|0[oO][0-7](?:_?[0-7])*n?|(?:(?:0|[1-9](?:_?\d)*)(?:\.(?:\d(?:_?\d)*)?)?|\.\d(?:_?\d)*)(?:[eE][+-]?\d(?:_?\d)*)?n?(?![\w$])/y;
const REGEX_RE = /\/(?:\\[^\n]|\[(?:\\[^\n]|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*/y;

const RESERVED = [
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "export",
  "extends",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "new",
  "return",
  "super",
  "switch",
  "this",
  "throw",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
];

const BINARY_PRECEDENCE = {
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

const ASSIGN_OPS = [
  "=",
  "+=",
  "-=",
  "*=",
  "/=",
  "%=",
  "**=",
  "<<=",
  ">>=",
  ">>>=",
  "&=",
  "^=",
  "|=",
  "&&=",
  "||=",
  "??=",
];

const VAR_KINDS = ["const", "let", "var"];
const QUOTES = ['"', "'"];
const NOT_MODIFIER_NEXT = ["(", ":", ",", "}", "="];

const startsWithAt =
  (str) =>
  ({ text, position }) => text.startsWith(str, position);

const advance = (n) =>
  tap((cursor) => {
    cursor.position += n;
  });

const peekChar = pipe(
  tap(skipSpaces),
  ({ text, position }) => text[position] ?? "",
);

const peekWord = pipe(tap(skipSpaces), ({ text, position }) =>
  pipe(
    IDENT_RE,
    tap((re) => {
      re.lastIndex = position;
    }),
    callProp("exec", text),
    switchCase(Boolean, first, ""),
  ),
);

const takeKeyword = (word) => (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(skipSpaces),
      take(IDENT_RE),
      switchCase(
        eq(word),
        () => word,
        pipe(
          () => cursor,
          restore(mark),
          () => null,
        ),
      ),
    ),
  );

const takeToken = (regex) => (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(skipSpaces),
      take(regex),
      when(
        eq(null),
        pipe(
          () => cursor,
          restore(mark),
          () => null,
        ),
      ),
    ),
  );

const isEmptyLineAfter = isAt(/[^\S\n]*\n[^\S\n]*\n/y);

const markEmptyLine = (cursor) =>
  tap((node) => {
    node.isBeforeEmptyLine = isEmptyLineAfter(cursor);
  });

const located = (fn) =>
  pipe(
    tap(skipSpaces),
    all({
      start: get("position"),
      node: fn,
      end: get("position"),
    }),
    ({ start, node, end }) => ({ ...node, start, end: node.end ?? end }),
  );

const expectPunct = (ch) =>
  pipe(
    tap(skipSpaces),
    switchCase(
      startsWithAt(ch),
      pipe(advance(ch.length), () => ch),
      fail(`expected ${ch}`),
    ),
  );

const takePunct = (ch) => (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(skipSpaces),
      switchCase(
        startsWithAt(ch),
        pipe(advance(ch.length), () => ch),
        pipe(restore(mark), () => null),
      ),
    ),
  );

const isSpreadStart = and(pipe(peekChar, eq(".")), startsWithAt("..."));

function* commaListSteps({
  cursor,
  close,
  readItem,
  allowHoles,
  trackEmptyLine,
  state,
}) {
  while (pipe(
    cursor,
    and(() => pipe(state, get("done"), not(Boolean)), not(takePunct(close))),
  )) {
    yield pipe(
      cursor,
      switchCase(
        and(() => allowHoles, takePunct(",")),
        null,
        pipe(readItem, (item) =>
          pipe(
            cursor,
            takePunct(","),
            tap.if(
              () => trackEmptyLine,
              pipe(() => item, markEmptyLine(cursor)),
            ),
            tap.if(
              not(Boolean),
              pipe(
                () => cursor,
                expectPunct(close),
                tap(() => {
                  state.done = true;
                }),
              ),
            ),
            () => item,
          ),
        ),
      ),
    );
  }
}

const readCommaList =
  ({ close, readItem, allowHoles = false, trackEmptyLine = false }) =>
  (cursor) =>
    pipe(
      {
        cursor,
        close,
        readItem,
        allowHoles,
        trackEmptyLine,
        state: { done: false },
      },
      commaListSteps,
      Array.from,
    );

function* doWhileComma({ cursor, readItem }) {
  yield readItem(cursor);
  while (takePunct(",")(cursor)) {
    yield readItem(cursor);
  }
}

// Identifiers & literals

const readPropertyName = located((cursor) => ({
  type: "Identifier",
  name: take(IDENT_RE)(cursor) ?? fail("expected a name")(cursor),
}));

const readIdentifier = located((cursor) =>
  pipe(
    cursor,
    take(IDENT_RE),
    when(
      eq(null),
      pipe(() => cursor, fail("expected a name or a value")),
    ),
    tap.if(isIn(RESERVED), (name) =>
      fail(`unexpected keyword ${name}`)(cursor),
    ),
    (name) => ({ type: "Identifier", name }),
  ),
);

const readString = located((cursor) => ({
  type: "StringLiteral",
  raw: expect({ regex: STRING_RE, name: "the end of the string" })(cursor),
}));

const readNumber = located(
  pipe(
    tap.if(
      ({ text, position }) =>
        /^0[0-7]/.test(text.slice(position, position + 2)),
      fail("expected a decimal number"),
    ),
    (cursor) => ({
      type: "NumericLiteral",
      raw: expect({ regex: NUMBER_RE, name: "a decimal number" })(cursor),
    }),
  ),
);

const readRegExp = located((cursor) => ({
  type: "RegExpLiteral",
  raw: expect({ regex: REGEX_RE, name: "a regular expression" })(cursor),
}));

// Templates

function* templateParts(cursor) {
  while (pipe(
    cursor,
    and(
      ({ position, text }) => lt(position, text.length)(),
      ({ position, text }) =>
        pipe(text, callProp("at", position), not(eq("`"))),
    ),
  )) {
    yield pipe(
      cursor,
      all({
        type: () => "TemplatePart",
        text: take(/[^`\\$]*(?:(?:\\[^]|\$(?!\{))[^`\\$]*)*/y),
        expression: switchCase(
          startsWithAt("${"),
          pipe(
            advance(2),
            lazy(() => readExpression()),
            (expression) =>
              pipe(cursor, tap(expectPunct("}")), () => expression),
          ),
          undefined,
        ),
      }),
    );
  }
}

const readTemplate = located(
  pipe(
    tap(expectPunct("`")),
    all({
      type: () => "TemplateLiteral",
      parts: pipe(templateParts, Array.from),
      closing: pipe(
        tap.if(
          ({ text, position }) =>
            pipe(text, callProp("at", position), not(eq("`"))),
          fail("expected `"),
        ),
        advance(1),
      ),
    }),
    pick(["type", "parts"]),
  ),
);

// Patterns (parameters & destructuring)

const readPattern = switchCase(
  pipe(peekChar, eq("{")),
  lazy(() => readObjectPattern),
  pipe(peekChar, eq("[")),
  lazy(() => readArrayPattern),
  readIdentifier,
);

const readPatternWithDefault = (cursor) =>
  pipe(
    cursor,
    tap(skipSpaces),
    all({
      start: get("position"),
      left: readPattern,
    }),
    ({ start, left }) =>
      pipe(
        cursor,
        switchCase(
          takeToken(/=(?!=)/y),
          pipe(
            lazy(() => readAssignment()),
            (right) => ({
              type: "AssignmentPattern",
              left,
              right,
              start,
              end: cursor.position,
            }),
          ),
          () => left,
        ),
      ),
  );

const readParameter = switchCase(
  isSpreadStart,
  located(
    pipe(tap(expectPunct("...")), readPattern, (argument) => ({
      type: "RestElement",
      argument,
    })),
  ),
  readPatternWithDefault,
);

const readPropertyKey = (c) =>
  pipe(
    c,
    switchCase(
      pipe(peekChar, eq("[")),
      pipe(
        tap(expectPunct("[")),
        lazy(() => readAssignment()),
        (key) =>
          pipe(c, tap(expectPunct("]")), () => ({ computed: true, key })),
      ),
      pipe(peekChar, isIn(QUOTES)),
      pipe(readString, (key) => ({ computed: false, key })),
      pipe(peekChar, (ch) => /\d/.test(ch)),
      pipe(readNumber, (key) => ({ computed: false, key })),
      pipe(readPropertyName, (key) => ({ computed: false, key })),
    ),
  );

const readObjectPatternItem = located(
  switchCase(
    startsWithAt("..."),
    pipe(tap(expectPunct("...")), readPattern, (argument) => ({
      type: "RestElement",
      argument,
    })),
    (c) =>
      pipe(c, readPropertyKey, ({ computed, key }) =>
        pipe(
          c,
          switchCase(
            takePunct(":"),
            pipe(readPatternWithDefault, (value) => ({
              type: "ObjectProperty",
              shorthand: false,
              computed,
              key,
              value,
            })),
            pipe(
              switchCase(
                takeToken(/=(?!=)/y),
                pipe(
                  lazy(() => readAssignment()),
                  (right) => ({
                    type: "AssignmentPattern",
                    left: key,
                    right,
                    start: key.start,
                    end: c.position,
                  }),
                ),
                () => key,
              ),
              (value) => ({
                type: "ObjectProperty",
                shorthand: true,
                computed: false,
                key,
                value,
              }),
            ),
          ),
        ),
      ),
  ),
);

const readObjectPattern = located(
  pipe(
    tap(expectPunct("{")),
    readCommaList({
      close: "}",
      readItem: readObjectPatternItem,
      trackEmptyLine: true,
    }),
    (properties) => ({ type: "ObjectPattern", properties }),
  ),
);

const readArrayPattern = located(
  pipe(
    tap(expectPunct("[")),
    readCommaList({
      close: "]",
      readItem: readParameter,
      allowHoles: true,
      trackEmptyLine: true,
    }),
    (elements) => ({ type: "ArrayPattern", elements }),
  ),
);

const readParamList = pipe(
  tap(expectPunct("(")),
  readCommaList({
    close: ")",
    readItem: readParameter,
    trackEmptyLine: true,
  }),
);

// Objects & Arrays

const readObjectModifiers = (c) =>
  pipe(
    c,
    all({
      prefix: pipe(save, (mark) =>
        pipe(
          c,
          peekWord,
          switchCase(
            eq("async"),
            pipe(
              () => c,
              tap(takeKeyword("async")),
              switchCase(
                and(
                  not(hasNewlineNext),
                  pipe(peekChar, not(isIn(NOT_MODIFIER_NEXT))),
                ),
                () => ({ async: true, kind: "init" }),
                pipe(restore(mark), () => ({ async: false, kind: "init" })),
              ),
            ),
            isIn(["get", "set"]),
            (word) =>
              pipe(
                c,
                tap(takeKeyword(word)),
                switchCase(
                  pipe(peekChar, not(isIn(NOT_MODIFIER_NEXT))),
                  () => ({ async: false, kind: word }),
                  pipe(restore(mark), () => ({ async: false, kind: "init" })),
                ),
              ),
            () => ({ async: false, kind: "init" }),
          ),
        ),
      ),
      generator: pipe(takePunct("*"), Boolean),
    }),
    ({ prefix, generator }) => ({ ...prefix, generator }),
  );

const readObjectItem = located(
  switchCase(
    startsWithAt("..."),
    pipe(
      tap(expectPunct("...")),
      lazy(() => readAssignment()),
      (argument) => ({ type: "SpreadElement", argument }),
    ),
    (c) =>
      pipe(
        c,
        all({
          modifiers: readObjectModifiers,
          keyInfo: readPropertyKey,
        }),
        ({
          modifiers: { async, generator, kind },
          keyInfo: { computed, key },
        }) =>
          pipe(
            c,
            switchCase(
              pipe(peekChar, eq("(")),
              all({
                type: () => "ObjectMethod",
                kind: () => pipe(kind, when(eq("init"), "method")),
                async: () => async,
                generator: () => generator,
                computed: () => computed,
                key: () => key,
                params: readParamList,
                body: lazy(() => readBlock),
              }),
              takePunct(":"),
              pipe(
                lazy(() => readAssignment()),
                all({
                  type: () => "ObjectProperty",
                  shorthand: () => false,
                  computed: () => computed,
                  key: () => key,
                  value: identity,
                  end: get("end"),
                }),
              ),
              () => ({
                type: "ObjectProperty",
                shorthand: true,
                computed: false,
                key,
                value: key,
                end: key.end,
              }),
            ),
          ),
      ),
  ),
);

const readObject = located(
  all({
    type: () => "ObjectExpression",
    isExpanded: isAt(/\{[^\S\n]*\n/y),
    properties: pipe(
      tap(expectPunct("{")),
      readCommaList({
        close: "}",
        readItem: readObjectItem,
        trackEmptyLine: true,
      }),
    ),
  }),
);

const readSpreadOrAssignment = switchCase(
  isSpreadStart,
  located(
    pipe(
      tap(expectPunct("...")),
      lazy(() => readAssignment()),
      (argument) => ({ type: "SpreadElement", argument }),
    ),
  ),
  lazy(() => readAssignment()),
);

const readArray = located(
  pipe(
    tap(expectPunct("[")),
    readCommaList({
      close: "]",
      readItem: readSpreadOrAssignment,
      allowHoles: true,
      trackEmptyLine: true,
    }),
    (elements) => ({ type: "ArrayExpression", elements }),
  ),
);

// Functions & Classes

const readClassKind = (c) =>
  pipe(
    c,
    peekWord,
    switchCase(
      and(isIn(["get", "set"]), () => pipe(c, peekChar, not(isIn(["(", "="])))),
      (w) =>
        pipe(c, save, (mark) =>
          pipe(
            c,
            tap(takeKeyword(w)),
            switchCase(
              pipe(peekChar, not(eq("("))),
              () => w,
              pipe(restore(mark), () => "method"),
            ),
          ),
        ),
      "method",
    ),
  );

const readClassKey = (c) =>
  pipe(
    c,
    switchCase(
      pipe(peekChar, eq("[")),
      pipe(
        tap(expectPunct("[")),
        lazy(() => readAssignment()),
        (key) =>
          pipe(c, tap(expectPunct("]")), () => ({ computed: true, key })),
      ),
      pipe(peekChar, isIn(QUOTES)),
      pipe(readString, (key) => ({ computed: false, key })),
      pipe(readPropertyName, (key) => ({ computed: false, key })),
    ),
  );

const readClassMember = located((c) =>
  pipe(
    c,
    all({
      isStatic: pipe(takeKeyword("static"), Boolean),
      async: pipe(takeKeyword("async"), Boolean),
      generator: pipe(takePunct("*"), Boolean),
      kind: readClassKind,
      keyInfo: readClassKey,
    }),
    ({ isStatic, async, generator, kind, keyInfo: { computed, key } }) =>
      pipe(
        c,
        switchCase(
          pipe(peekChar, eq("(")),
          all({
            type: () => "MethodDefinition",
            static: () => isStatic,
            async: () => async,
            generator: () => generator,
            kind: () =>
              pipe(
                key,
                get("name"),
                switchCase(eq("constructor"), "constructor", () => kind),
              ),
            computed: () => computed,
            key: () => key,
            params: readParamList,
            body: lazy(() => readBlock),
          }),
          pipe(
            all({
              type: () => "PropertyDefinition",
              static: () => isStatic,
              computed: () => computed,
              key: () => key,
              value: switchCase(
                takeToken(/=(?!=)/y),
                lazy(() => readAssignment()),
                null,
              ),
            }),
            tap(
              pipe(
                () => c,
                lazy(() => consumeSemicolon),
              ),
            ),
          ),
        ),
      ),
  ),
);

function* classMembers(cursor) {
  while (pipe(cursor, not(takePunct("}")))) {
    yield pipe(cursor, switchCase(takePunct(";"), null, readClassMember));
  }
}

const readClass = (isDecl) =>
  located(
    pipe(
      tap(takeKeyword("class")),
      all({
        type: () =>
          pipe(
            isDecl,
            switchCase(Boolean, "ClassDeclaration", "ClassExpression"),
          ),
        id: switchCase(
          and(pipe(peekChar, not(eq("{"))), pipe(peekWord, not(eq("extends")))),
          readIdentifier,
          null,
        ),
        superClass: switchCase(
          takeKeyword("extends"),
          lazy(() => readCallMember),
          null,
        ),
        body: pipe(
          tap(expectPunct("{")),
          classMembers,
          Array.from,
          filter(Boolean),
        ),
      }),
    ),
  );

const isAsyncFunctionAhead = (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(takeKeyword("async")),
      and(not(hasNewlineNext), pipe(peekWord, eq("function"))),
      tap(pipe(() => cursor, restore(mark))),
    ),
  );

const readFunction = (isDecl) =>
  located(
    all({
      type: () =>
        pipe(
          isDecl,
          switchCase(Boolean, "FunctionDeclaration", "FunctionExpression"),
        ),
      async: pipe(takeKeyword("async"), Boolean),
      fn: switchCase(
        takeKeyword("function"),
        identity,
        fail("expected function"),
      ),
      generator: pipe(takePunct("*"), Boolean),
      id: switchCase(pipe(peekChar, not(eq("("))), readIdentifier, null),
      params: readParamList,
      body: lazy(() => readBlock),
    }),
  );

const readFunctionNode = (isDecl) =>
  pipe(
    readFunction(isDecl),
    pick([
      "type",
      "id",
      "async",
      "generator",
      "params",
      "body",
      "start",
      "end",
    ]),
  );

const tryReadArrow = (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(skipSpaces),
      tryCatch(
        pipe(
          all({
            start: get("position"),
            async: pipe(
              peekWord,
              switchCase(
                eq("async"),
                pipe(
                  () => cursor,
                  save,
                  (m2) =>
                    pipe(
                      cursor,
                      tap(takeKeyword("async")),
                      switchCase(
                        and(not(hasNewlineNext), pipe(peekChar, not(eq("=")))),
                        true,
                        pipe(restore(m2), () => false),
                      ),
                    ),
                ),
                false,
              ),
            ),
            params: switchCase(
              pipe(peekChar, eq("(")),
              readParamList,
              pipe(peekWord, and(Boolean, not(isIn(RESERVED)))),
              pipe(readIdentifier, (id) => [id]),
              null,
            ),
          }),
          switchCase(
            and(
              get("params"),
              () => pipe(cursor, not(hasNewlineNext)),
              () => Boolean(takePunct("=>")(cursor)),
            ),
            ({ start, async, params }) =>
              pipe(
                cursor,
                switchCase(
                  pipe(peekChar, eq("{")),
                  lazy(() => readBlock),
                  lazy(() => readAssignment()),
                ),
                (body) => ({
                  type: "ArrowFunctionExpression",
                  async,
                  params,
                  body,
                  start,
                  end: cursor.position,
                }),
              ),
            pipe(
              () => cursor,
              restore(mark),
              () => null,
            ),
          ),
        ),
        pipe(
          () => cursor,
          restore(mark),
          () => null,
        ),
      ),
    ),
  );

// Primary & Call/Member expressions

const readArguments = pipe(
  tap(expectPunct("(")),
  readCommaList({
    close: ")",
    readItem: readSpreadOrAssignment,
    trackEmptyLine: true,
  }),
);

const isNumberStart = or(
  pipe(peekChar, (ch) => /\d/.test(ch)),
  and(pipe(peekChar, eq(".")), ({ text, position }) =>
    /\d/.test(text[position + 1]),
  ),
);

const readPrimary = (cursor) =>
  pipe(
    cursor,
    tryReadArrow,
    unless(
      Boolean,
      pipe(
        () => cursor,
        switchCase(
          pipe(peekChar, eq("(")),
          pipe(
            tap(expectPunct("(")),
            lazy(() => readExpression()),
            (expr) => pipe(cursor, tap(expectPunct(")")), () => expr),
          ),
          pipe(peekChar, eq("{")),
          readObject,
          pipe(peekChar, eq("[")),
          readArray,
          pipe(peekChar, eq("`")),
          readTemplate,
          pipe(peekChar, isIn(QUOTES)),
          readString,
          pipe(peekChar, eq("/")),
          readRegExp,
          isNumberStart,
          readNumber,
          pipe(peekWord, eq("function")),
          readFunctionNode(false),
          and(pipe(peekWord, eq("async")), isAsyncFunctionAhead),
          readFunctionNode(false),
          pipe(peekWord, isIn(["true", "false"])),
          located((c) => ({
            type: "BooleanLiteral",
            name: takeKeyword(peekWord(c))(c),
          })),
          pipe(peekWord, eq("null")),
          located((c) => ({
            type: "NullLiteral",
            name: takeKeyword("null")(c),
          })),
          pipe(peekWord, eq("this")),
          located(
            pipe(tap(takeKeyword("this")), () => ({ type: "ThisExpression" })),
          ),
          pipe(peekWord, eq("import")),
          located(
            pipe(
              tap(takeKeyword("import")),
              switchCase(
                takePunct("."),
                pipe(readPropertyName, (property) => ({
                  type: "MetaProperty",
                  meta: { type: "Identifier", name: "import" },
                  property,
                })),
                pipe(
                  tap(expectPunct("(")),
                  lazy(() => readAssignment()),
                  (source) =>
                    pipe(cursor, tap(expectPunct(")")), () => ({
                      type: "ImportExpression",
                      source,
                    })),
                ),
              ),
            ),
          ),
          pipe(peekWord, eq("class")),
          readClass(false),
          pipe(peekWord, eq("new")),
          lazy(() => readNew),
          readIdentifier,
        ),
      ),
    ),
  );

const readNewMember = (cursor) => (callee) =>
  pipe(
    cursor,
    switchCase(
      takePunct("."),
      pipe(
        readPropertyName,
        (property) => ({
          type: "MemberExpression",
          object: callee,
          property,
          computed: false,
          optional: false,
          start: callee.start,
          end: cursor.position,
        }),
        readNewMember(cursor),
      ),
      pipe(peekChar, eq("[")),
      pipe(
        tap(expectPunct("[")),
        lazy(() => readExpression()),
        (property) =>
          pipe(cursor, tap(expectPunct("]")), () => ({
            type: "MemberExpression",
            object: callee,
            property,
            computed: true,
            optional: false,
            start: callee.start,
            end: cursor.position,
          })),
        readNewMember(cursor),
      ),
      () => callee,
    ),
  );

const readNew = located(
  pipe(
    tap(takeKeyword("new")),
    switchCase(
      takePunct("."),
      pipe(readPropertyName, (property) => ({
        type: "MetaProperty",
        meta: { type: "Identifier", name: "new" },
        property,
      })),
      (cursor) =>
        pipe(
          cursor,
          all({
            type: () => "NewExpression",
            callee: pipe(readPrimary, readNewMember(cursor)),
            arguments: switchCase(
              pipe(peekChar, eq("(")),
              readArguments,
              () => [],
            ),
          }),
        ),
    ),
  ),
);

const readCallMemberTail = (cursor) => (node) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      switchCase(
        takeToken(/\?\.(?!\d)/y),
        pipe(
          switchCase(
            pipe(peekChar, eq("[")),
            pipe(
              tap(expectPunct("[")),
              lazy(() => readExpression()),
              (property) =>
                pipe(cursor, tap(expectPunct("]")), () => ({
                  type: "MemberExpression",
                  object: node,
                  property,
                  computed: true,
                  optional: true,
                  start: node.start,
                  end: cursor.position,
                })),
            ),
            pipe(peekChar, eq("(")),
            pipe(readArguments, (args) => ({
              type: "CallExpression",
              callee: node,
              arguments: args,
              optional: true,
              start: node.start,
              end: cursor.position,
            })),
            pipe(readPropertyName, (property) => ({
              type: "MemberExpression",
              object: node,
              property,
              computed: false,
              optional: true,
              start: node.start,
              end: cursor.position,
            })),
          ),
          readCallMemberTail(cursor),
        ),
        takePunct("."),
        pipe(
          readPropertyName,
          (property) => ({
            type: "MemberExpression",
            object: node,
            property,
            computed: false,
            optional: false,
            start: node.start,
            end: cursor.position,
          }),
          readCallMemberTail(cursor),
        ),
        pipe(peekChar, eq("[")),
        pipe(
          tap(expectPunct("[")),
          lazy(() => readExpression()),
          (property) =>
            pipe(cursor, tap(expectPunct("]")), () => ({
              type: "MemberExpression",
              object: node,
              property,
              computed: true,
              optional: false,
              start: node.start,
              end: cursor.position,
            })),
          readCallMemberTail(cursor),
        ),
        pipe(peekChar, eq("(")),
        pipe(
          readArguments,
          (args) => ({
            type: "CallExpression",
            callee: node,
            arguments: args,
            optional: false,
            start: node.start,
            end: cursor.position,
          }),
          readCallMemberTail(cursor),
        ),
        pipe(peekChar, eq("`")),
        pipe(
          readTemplate,
          (quasi) => ({
            type: "TaggedTemplateExpression",
            tag: node,
            quasi,
            start: node.start,
            end: cursor.position,
          }),
          readCallMemberTail(cursor),
        ),
        pipe(restore(mark), () => node),
      ),
    ),
  );

const readCallMember = (cursor) =>
  pipe(cursor, readPrimary, readCallMemberTail(cursor));

const readUpdate = (cursor) =>
  pipe(
    cursor,
    tap(skipSpaces),
    all({
      start: get("position"),
      pre: takeToken(/\+\+|--/y),
    }),
    switchCase(
      get("pre"),
      ({ start, pre }) =>
        pipe(
          cursor,
          lazy(() => readUnary),
          (argument) => ({
            type: "UpdateExpression",
            operator: pre,
            argument,
            prefix: true,
            start,
            end: cursor.position,
          }),
        ),
      pipe(
        () => cursor,
        readCallMember,
        (node) =>
          pipe(
            cursor,
            switchCase(
              not(hasNewlineNext),
              pipe(
                takeToken(/\+\+|--/y),
                switchCase(
                  Boolean,
                  (post) => ({
                    type: "UpdateExpression",
                    operator: post,
                    argument: node,
                    prefix: false,
                    start: node.start,
                    end: cursor.position,
                  }),
                  () => node,
                ),
              ),
              () => node,
            ),
          ),
      ),
    ),
  );

const readUnary = (cursor) =>
  pipe(cursor, tap(skipSpaces), get("position"), (start) =>
    pipe(
      cursor,
      switchCase(
        pipe(peekWord, eq("await")),
        pipe(tap(takeKeyword("await")), readUnary, (argument) => ({
          type: "AwaitExpression",
          argument,
          start,
          end: cursor.position,
        })),
        pipe(peekWord, isIn(["typeof", "void", "delete"])),
        pipe(
          all({
            operator: pipe(peekWord, (w) => takeKeyword(w)(cursor)),
            argument: readUnary,
          }),
          ({ operator, argument }) => ({
            type: "UnaryExpression",
            operator,
            argument,
            start,
            end: cursor.position,
          }),
        ),
        pipe(
          takeToken(/[+!~-](?![+=-])/y),
          switchCase(
            Boolean,
            (operator) =>
              pipe(cursor, readUnary, (argument) => ({
                type: "UnaryExpression",
                operator,
                argument,
                start,
                end: cursor.position,
              })),
            pipe(() => cursor, readUpdate),
          ),
        ),
      ),
    ),
  );

const BINARY_OP_RE =
  /\*\*|===|!==|==|!=|<=|>=|<<|>>>|>>|\?\?(?!=)|\|\|(?!=)|&&(?!=)|\|(?![|=])|&(?![&=])|\+(?![+=])|-(?![-=])|[*/%<>^](?!=)/y;

const peekBinaryOp = (noIn) => (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(skipSpaces),
      (c) =>
        take(BINARY_OP_RE)(c) ??
          pipe(
            c,
            take(IDENT_RE),
            unless(
              or(
                eq("instanceof"),
                and(eq("in"), () => pipe(noIn, not(Boolean))),
              ),
              null,
            ),
          ),
      tap(pipe(() => cursor, restore(mark))),
    ),
  );

const takeBinaryOp = (expected) =>
  pipe(tap(skipSpaces), advance(expected.length), () => expected);

const readBinaryTail =
  ({ cursor, minPrec, noIn }) =>
  (left) =>
    pipe(
      cursor,
      peekBinaryOp(noIn),
      switchCase(
        and(Boolean, (op) => lte(minPrec, BINARY_PRECEDENCE[op])()),
        (op) =>
          pipe(
            cursor,
            tap(takeBinaryOp(op)),
            readBinary({
              minPrec: pipe(
                op,
                switchCase(
                  eq("**"),
                  () => BINARY_PRECEDENCE[op],
                  () => BINARY_PRECEDENCE[op] + 1,
                ),
              ),
              noIn,
            }),
            (right) => ({
              type: pipe(
                op,
                switchCase(
                  isIn(["&&", "||", "??"]),
                  "LogicalExpression",
                  "BinaryExpression",
                ),
              ),
              operator: op,
              left,
              right,
              start: left.start,
              end: cursor.position,
            }),
            readBinaryTail({ cursor, minPrec, noIn }),
          ),
        () => left,
      ),
    );

const readBinary =
  ({ minPrec = 1, noIn = false } = {}) =>
  (cursor) =>
    pipe(cursor, readUnary, readBinaryTail({ cursor, minPrec, noIn }));

const readConditional =
  (noIn = false) =>
  (cursor) =>
    pipe(cursor, readBinary({ minPrec: 1, noIn }), (test) =>
      pipe(
        cursor,
        switchCase(
          takeToken(/\?(?![?.])/y),
          all({
            type: () => "ConditionalExpression",
            test: () => test,
            consequent: lazy(() => readAssignment()),
            alternate: pipe(
              tap(expectPunct(":")),
              lazy(() => readAssignment(noIn)),
            ),
            start: () => test.start,
            end: get("position"),
          }),
          () => test,
        ),
      ),
    );

const ASSIGN_OP_RE =
  />>>=|<<=|>>=|\*\*=|&&=|\|\|=|\?\?=|[+\-*/%&^|]=|=(?![=>])/y;

const YIELD_END_CHARS = [";", "}", ")", "]", ",", ":"];

const readYield =
  (noIn = false) =>
  (cursor) =>
    pipe(
      cursor,
      tap(skipSpaces),
      all({
        type: () => "YieldExpression",
        start: get("position"),
        delegate: pipe(
          tap(takeKeyword("yield")),
          and(not(hasNewlineNext), pipe(takePunct("*"), Boolean)),
        ),
      }),
      ({ type, start, delegate }) =>
        pipe(
          cursor,
          switchCase(
            or(
              () => delegate,
              and(
                not(hasNewlineNext),
                pipe(peekChar, not(isIn(YIELD_END_CHARS))),
              ),
            ),
            readAssignment(noIn),
            null,
          ),
          (argument) => ({
            type,
            delegate,
            argument,
            start,
            end: cursor.position,
          }),
        ),
    );

const readAssignment =
  (noIn = false) =>
  (cursor) =>
    pipe(
      cursor,
      switchCase(
        pipe(peekWord, eq("yield")),
        readYield(noIn),
        pipe(
          tryReadArrow,
          unless(
            Boolean,
            pipe(
              () => cursor,
              readConditional(noIn),
              (left) =>
                pipe(cursor, save, (mark) =>
                  pipe(
                    cursor,
                    tap(skipSpaces),
                    take(ASSIGN_OP_RE),
                    switchCase(
                      and(Boolean, isIn(ASSIGN_OPS)),
                      (operator) =>
                        pipe(cursor, readAssignment(noIn), (right) => ({
                          type: "AssignmentExpression",
                          operator,
                          left,
                          right,
                          start: left.start,
                          end: cursor.position,
                        })),
                      pipe(
                        () => cursor,
                        restore(mark),
                        () => left,
                      ),
                    ),
                  ),
                ),
            ),
          ),
        ),
      ),
    );

const readExpression =
  (noIn = false) =>
  (cursor) =>
    pipe(cursor, readAssignment(noIn), (firstExpr) =>
      pipe(
        cursor,
        switchCase(
          takePunct(","),
          pipe(
            (c) => ({ cursor: c, readItem: readAssignment(noIn) }),
            doWhileComma,
            Array.from,
            (rest) => ({
              type: "SequenceExpression",
              expressions: [firstExpr, ...rest],
              start: firstExpr.start,
              end: cursor.position,
            }),
          ),
          () => firstExpr,
        ),
      ),
    );

// Statements & Declarations

const consumeSemicolon = switchCase(
  takePunct(";"),
  undefined,
  or(isAtEnd, hasNewlineNext, pipe(peekChar, eq("}"))),
  undefined,
  fail("expected ;"),
);

const readDeclarator = (noIn) =>
  located(
    all({
      type: () => "VariableDeclarator",
      id: readPattern,
      init: switchCase(takeToken(/=(?!=)/y), readAssignment(noIn), null),
    }),
  );

const readVariableDeclaration = (noIn = false) =>
  located(
    all({
      type: () => "VariableDeclaration",
      kind: (cursor) =>
        takeKeyword("const")(cursor) ?? takeKeyword("let")(cursor) ??
          takeKeyword("var")(cursor),
      declarations: pipe(
        (cursor) => ({ cursor, readItem: readDeclarator(noIn) }),
        doWhileComma,
        Array.from,
      ),
    }),
  );

const readImportSpecifier = located(
  all({
    type: () => "ImportSpecifier",
    imported: readPropertyName,
    local: switchCase(takeKeyword("as"), readIdentifier, null),
  }),
);

const normalizeImportSpecifier = ({ type, imported, local, start, end }) => ({
  type,
  imported,
  local: local ?? imported,
  start,
  end,
});

const readImportSpecifiers = (cursor) =>
  pipe(
    cursor,
    all({
      defaultSpec: switchCase(
        and(pipe(peekChar, not(eq("{"))), pipe(peekChar, not(eq("*")))),
        pipe(
          readIdentifier,
          tap(pipe(() => cursor, takePunct(","))),
          (local) => [
            {
              type: "ImportDefaultSpecifier",
              local,
              start: local.start,
              end: local.end,
            },
          ],
        ),
        () => [],
      ),
      restSpecs: switchCase(
        takePunct("*"),
        pipe(
          all({
            start: ({ position }) => position - 1,
            asKw: switchCase(takeKeyword("as"), identity, fail("expected as")),
            local: readIdentifier,
          }),
          ({ start, local }) => [
            {
              type: "ImportNamespaceSpecifier",
              local,
              start,
              end: local.end,
            },
          ],
        ),
        takePunct("{"),
        readCommaList({
          close: "}",
          readItem: pipe(readImportSpecifier, normalizeImportSpecifier),
        }),
        () => [],
      ),
    }),
    ({ defaultSpec, restSpecs }) => [...defaultSpec, ...restSpecs],
  );

const readImportStmt = located((cursor) =>
  pipe(
    cursor,
    tap(takeKeyword("import")),
    switchCase(
      pipe(peekChar, isIn(QUOTES)),
      pipe(
        all({
          type: () => "ImportDeclaration",
          specifiers: () => [],
          source: readString,
        }),
        tap(pipe(() => cursor, consumeSemicolon)),
      ),
      pipe(
        all({
          type: () => "ImportDeclaration",
          specifiers: readImportSpecifiers,
          fromKw: switchCase(
            takeKeyword("from"),
            identity,
            fail("expected from"),
          ),
          source: readString,
          attributes: switchCase(
            or(takeKeyword("with"), takeKeyword("assert")),
            readObject,
            undefined,
          ),
        }),
        tap(pipe(() => cursor, consumeSemicolon)),
        pick(["type", "specifiers", "source", "attributes"]),
      ),
    ),
  ),
);

const readExportSpecifier = pipe(
  located(
    all({
      type: () => "ExportSpecifier",
      local: readPropertyName,
      exported: switchCase(takeKeyword("as"), readPropertyName, null),
    }),
  ),
  ({ type, local, exported, start, end }) => ({
    type,
    local,
    exported: exported ?? local,
    start,
    end,
  }),
);

const readExport = located((cursor) =>
  pipe(
    cursor,
    tap(takeKeyword("export")),
    switchCase(
      takeKeyword("default"),
      all({
        type: () => "ExportDefaultDeclaration",
        declaration: switchCase(
          or(
            pipe(peekWord, eq("function")),
            and(pipe(peekWord, eq("async")), isAsyncFunctionAhead),
          ),
          readFunctionNode(true),
          pipe(readAssignment(), tap(pipe(() => cursor, consumeSemicolon))),
        ),
      }),
      takePunct("*"),
      pipe(
        all({
          type: () => "ExportAllDeclaration",
          exported: switchCase(takeKeyword("as"), readPropertyName, null),
          fromKw: switchCase(
            takeKeyword("from"),
            identity,
            fail("expected from"),
          ),
          source: readString,
        }),
        tap(pipe(() => cursor, consumeSemicolon)),
        pick(["type", "exported", "source"]),
      ),
      takePunct("{"),
      pipe(
        all({
          type: () => "ExportNamedDeclaration",
          declaration: () => null,
          specifiers: readCommaList({
            close: "}",
            readItem: readExportSpecifier,
          }),
          source: switchCase(takeKeyword("from"), readString, null),
        }),
        tap(pipe(() => cursor, consumeSemicolon)),
      ),
      pipe(peekWord, isIn(VAR_KINDS)),
      pipe(
        all({
          type: () => "ExportNamedDeclaration",
          declaration: readVariableDeclaration(),
          specifiers: () => [],
          source: () => null,
        }),
        tap(pipe(() => cursor, consumeSemicolon)),
      ),
      all({
        type: () => "ExportNamedDeclaration",
        declaration: readFunctionNode(true),
        specifiers: () => [],
        source: () => null,
      }),
    ),
  ),
);

function* blockStatements(cursor) {
  while (pipe(cursor, not(takePunct("}")))) {
    yield pipe(cursor, tap.if(isAtEnd, fail("expected }")), readStatement);
  }
}

const readBlock = located(
  pipe(tap(expectPunct("{")), blockStatements, Array.from, (body) => ({
    type: "BlockStatement",
    body,
  })),
);

const readFor = located((cursor) =>
  pipe(
    cursor,
    tap(takeKeyword("for")),
    all({
      awaitFor: pipe(takeKeyword("await"), Boolean),
      init: pipe(
        tap(expectPunct("(")),
        switchCase(
          pipe(peekChar, not(eq(";"))),
          switchCase(
            pipe(peekWord, isIn(VAR_KINDS)),
            readVariableDeclaration(true),
            readExpression(true),
          ),
          null,
        ),
      ),
    }),
    ({ awaitFor, init }) =>
      pipe(
        cursor,
        switchCase(
          takeKeyword("of"),
          all({
            type: () => "ForOfStatement",
            await: () => awaitFor,
            left: () => init,
            right: readAssignment(),
            body: pipe(
              tap(expectPunct(")")),
              lazy(() => readStatement),
            ),
          }),
          takeKeyword("in"),
          all({
            type: () => "ForInStatement",
            left: () => init,
            right: readExpression(),
            body: pipe(
              tap(expectPunct(")")),
              lazy(() => readStatement),
            ),
          }),
          pipe(
            tap(expectPunct(";")),
            all({
              type: () => "ForStatement",
              init: () => init,
              test: switchCase(
                pipe(peekChar, not(eq(";"))),
                readExpression(),
                null,
              ),
              update: pipe(
                tap(expectPunct(";")),
                switchCase(
                  pipe(peekChar, not(eq(")"))),
                  readExpression(),
                  null,
                ),
              ),
              body: pipe(
                tap(expectPunct(")")),
                lazy(() => readStatement),
              ),
            }),
          ),
        ),
      ),
  ),
);

const isImportDeclAhead = (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(takeKeyword("import")),
      peekChar,
      not(isIn(["(", "."])),
      tap(pipe(() => cursor, restore(mark))),
    ),
  );

const hasSameLineArg = and(
  not(hasNewlineNext),
  not(isAtEnd),
  pipe(peekChar, not(isIn([";", "}"]))),
);

const readCatchClause = switchCase(
  takeKeyword("catch"),
  (c) =>
    pipe(
      c,
      all({
        type: () => "CatchClause",
        start: ({ position }) => position - 5,
        param: switchCase(
          takePunct("("),
          pipe(readPattern, (p) => pipe(c, tap(expectPunct(")")), () => p)),
          null,
        ),
        body: readBlock,
        end: get("position"),
      }),
    ),
  null,
);

const readBreakOrContinue = (word) =>
  located((c) =>
    pipe(
      c,
      tap(takeKeyword(word)),
      all({
        type: () =>
          pipe(
            word,
            switchCase(eq("break"), "BreakStatement", "ContinueStatement"),
          ),
        label: switchCase(hasSameLineArg, readIdentifier, null),
      }),
      tap(pipe(() => c, consumeSemicolon)),
    ),
  );

function* switchCaseBody(cursor) {
  while (pipe(
    cursor,
    and(
      not(isAtEnd),
      pipe(peekChar, not(eq("}"))),
      pipe(peekWord, not(isIn(["case", "default"]))),
    ),
  )) {
    yield readStatement(cursor);
  }
}

const readSwitchCase = located(
  all({
    type: () => "SwitchCase",
    test: switchCase(
      takeKeyword("case"),
      readExpression(),
      pipe(tap(takeKeyword("default")), () => null),
    ),
    consequent: pipe(tap(expectPunct(":")), switchCaseBody, Array.from),
  }),
);

function* switchCases(cursor) {
  while (pipe(cursor, not(takePunct("}")))) {
    yield readSwitchCase(cursor);
  }
}

const readStatementBody = switchCase(
  pipe(peekChar, eq("{")),
  readBlock,
  pipe(peekChar, eq(";")),
  located(pipe(tap(expectPunct(";")), () => ({ type: "EmptyStatement" }))),
  and(pipe(peekWord, eq("import")), isImportDeclAhead),
  readImportStmt,
  pipe(peekWord, eq("export")),
  readExport,
  pipe(peekWord, isIn(VAR_KINDS)),
  (cursor) =>
    pipe(
      cursor,
      readVariableDeclaration(),
      tap(pipe(() => cursor, consumeSemicolon)),
    ),
  or(
    pipe(peekWord, eq("function")),
    and(pipe(peekWord, eq("async")), isAsyncFunctionAhead),
  ),
  readFunctionNode(true),
  pipe(peekWord, eq("return")),
  located((c) =>
    pipe(
      c,
      tap(takeKeyword("return")),
      all({
        type: () => "ReturnStatement",
        argument: switchCase(hasSameLineArg, readExpression(), null),
      }),
      tap(pipe(() => c, consumeSemicolon)),
    ),
  ),
  pipe(peekWord, eq("throw")),
  located((c) =>
    pipe(
      c,
      tap(takeKeyword("throw")),
      all({
        type: () => "ThrowStatement",
        argument: readExpression(),
      }),
      tap(pipe(() => c, consumeSemicolon)),
    ),
  ),
  pipe(peekWord, eq("switch")),
  located(
    pipe(
      tap(takeKeyword("switch")),
      tap(expectPunct("(")),
      all({
        type: () => "SwitchStatement",
        discriminant: readExpression(),
        cases: pipe(
          tap(expectPunct(")")),
          tap(expectPunct("{")),
          switchCases,
          Array.from,
        ),
      }),
    ),
  ),
  pipe(peekWord, eq("if")),
  located(
    pipe(
      tap(takeKeyword("if")),
      tap(expectPunct("(")),
      all({
        type: () => "IfStatement",
        test: readExpression(),
        consequent: pipe(
          tap(expectPunct(")")),
          lazy(() => readStatement),
        ),
        alternate: switchCase(
          takeKeyword("else"),
          lazy(() => readStatement),
          null,
        ),
      }),
    ),
  ),
  pipe(peekWord, eq("for")),
  readFor,
  pipe(peekWord, eq("class")),
  readClass(true),
  pipe(peekWord, eq("do")),
  located((c) =>
    pipe(
      c,
      tap(takeKeyword("do")),
      all({
        type: () => "DoWhileStatement",
        body: readStatement,
        test: pipe(
          tap(
            switchCase(takeKeyword("while"), identity, fail("expected while")),
          ),
          tap(expectPunct("(")),
          readExpression(),
          tap(pipe(() => c, expectPunct(")"))),
        ),
      }),
      tap(pipe(() => c, consumeSemicolon)),
    ),
  ),
  pipe(peekWord, eq("while")),
  located(
    pipe(
      tap(takeKeyword("while")),
      tap(expectPunct("(")),
      all({
        type: () => "WhileStatement",
        test: readExpression(),
        body: pipe(
          tap(expectPunct(")")),
          lazy(() => readStatement),
        ),
      }),
    ),
  ),
  pipe(peekWord, eq("try")),
  located(
    pipe(
      tap(takeKeyword("try")),
      all({
        type: () => "TryStatement",
        block: readBlock,
        handler: readCatchClause,
        finalizer: switchCase(takeKeyword("finally"), readBlock, null),
      }),
    ),
  ),
  pipe(peekWord, eq("break")),
  readBreakOrContinue("break"),
  pipe(peekWord, eq("continue")),
  readBreakOrContinue("continue"),
  located((c) =>
    pipe(
      c,
      all({
        type: () => "ExpressionStatement",
        expression: readExpression(),
      }),
      tap(pipe(() => c, consumeSemicolon)),
    ),
  ),
);

const readStatement = (cursor) =>
  pipe(cursor, tap(skipSpaces), readStatementBody, markEmptyLine(cursor));

const readHashbang = (text) => (cursor) =>
  pipe(
    text,
    switchCase(
      callProp("startsWith", "#!"),
      pipe(callProp("indexOf", "\n"), (end) =>
        pipe(
          end,
          when(eq(-1), () => text.length),
          tap((lineEnd) => {
            cursor.position = lineEnd;
          }),
          all({
            type: () => "Hashbang",
            text: (lineEnd) => text.slice(0, lineEnd),
            isBeforeEmptyLine: () =>
              pipe(
                end,
                and(not(eq(-1)), (e) => /^[^\S\n]*\n/.test(text.slice(e + 1))),
              ),
            start: () => 0,
            end: identity,
          }),
        ),
      ),
      null,
    ),
  );

function* programStatements(cursor) {
  while (pipe(cursor, not(isAtEnd))) {
    yield readStatement(cursor);
  }
}

// parse(code) => { type: "Program", hashbang, body, comments, start, end }
export const parse = (text) =>
  pipe(
    text,
    createCursor,
    all({
      type: () => "Program",
      hashbang: readHashbang(text),
      body: pipe(programStatements, Array.from),
      comments: pipe(tap(skipSpaces), get("comments")),
      start: () => 0,
      end: () => text.length,
    }),
  );
