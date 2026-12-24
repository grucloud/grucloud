import {
  all,
  assign,
  callProp,
  find,
  get,
  identity,
  isEmpty,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import {
  createCursor,
  expect,
  isAt,
  isAtEnd,
  skipSpaces,
  take,
} from "./cursor.js";

// Reads the code that grucloud generates, and gives the same kind of tree as Babel.
// The cursor moves while reading: the fields of all are read in their order.

// Every node has a type, and the start and the end of its text.
const located = (read) => (cursor) =>
  pipe(cursor, tap(skipSpaces), get("position"), (start) => ({
    ...read(cursor),
    start,
    end: cursor.position,
  }));

const symbolOf = (text) => new RegExp(`\\s*\\${text}`, "y");

const takeSymbol = pipe(symbolOf, take);

const symbol = (text) => expect({ regex: symbolOf(text), name: text });

const readBetween = ({ open, read, close }) =>
  pipe(
    tap(symbol(open)),
    all({ content: read, end: symbol(close) }),
    get("content")
  );

const isBeforeEmptyLine = isAt(/[^\S\n]*\n[^\S\n]*\n/y);

const endItem = pipe(
  tap(expect({ regex: /\s*(?:,|(?=[\])}]))/y, name: "a comma" })),
  isBeforeEmptyLine
);

// The last comma is optional.
function* readItems({ cursor, close, readItem }) {
  while (!takeSymbol(close)(cursor)) {
    yield { ...readItem(cursor), isBeforeEmptyLine: endItem(cursor) };
  }
}

const readList = ({ open, close, readItem }) =>
  pipe(
    tap(symbol(open)),
    (cursor) => ({ cursor, close, readItem }),
    readItems,
    Array.from
  );

// The first reader of the list that knows the next characters
const readWith = (readers) => (cursor) =>
  pipe(
    readers,
    find(({ isNext }) => isNext(cursor)),
    ({ read }) => read(cursor)
  );

const readExpression = (cursor) => readWith(EXPRESSIONS)(cursor);

const readParameter = (cursor) => readWith(PARAMETERS)(cursor);

const always = () => true;

// The names and the literals

const readName = located(
  all({
    type: "Identifier",
    name: expect({
      regex: /[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*/uy,
      name: "a name or a value",
    }),
  })
);

const WORD_TYPES = {
  true: "BooleanLiteral",
  false: "BooleanLiteral",
  null: "NullLiteral",
};

const readWord = pipe(
  readName,
  assign({ type: ({ name, type }) => pipe(WORD_TYPES, get([name], type)) })
);

const readString = located(
  all({
    type: "StringLiteral",
    raw: expect({
      regex:
        /"[^"\\\n]*(?:\\[^\n][^"\\\n]*)*"|'[^'\\\n]*(?:\\[^\n][^'\\\n]*)*'/y,
      name: "the end of the string",
    }),
  })
);

const readNumber = located(
  all({
    type: "NumericLiteral",
    raw: expect({
      regex: /(?:0|[1-9]\d*)(?:\.\d+)?(?:e[+-]?\d+)?(?![\w$.])/iy,
      name: "a decimal number",
    }),
  })
);

const readNegative = located(
  pipe(
    tap(symbol("-")),
    all({
      type: "UnaryExpression",
      argument: switchCase(isAt(/\s*\d/y), readNumber, readName),
    })
  )
);

const readTemplatePart = all({
  type: "TemplatePart",
  text: take(/[^`\\$]*(?:(?:\\[^]|\$(?!\{))[^`\\$]*)*/y),
  expression: switchCase(
    isAt(/\$\{/y),
    readBetween({ open: "${", read: readExpression, close: "}" }),
    undefined
  ),
});

const isTemplateEnd = isAt(/`|$/y);

function* readTemplateParts(cursor) {
  while (!isTemplateEnd(cursor)) {
    yield readTemplatePart(cursor);
  }
}

const readTemplate = located(
  all({
    type: "TemplateLiteral",
    parts: readBetween({
      open: "`",
      read: pipe(readTemplateParts, Array.from),
      close: "`",
    }),
  })
);

// The arrays and the objects

const readArray = located(
  all({
    type: "ArrayExpression",
    elements: readList({ open: "[", close: "]", readItem: readExpression }),
  })
);

const readBrackets = readBetween({
  open: "[",
  read: readExpression,
  close: "]",
});

const isComputed = isAt(/\s*\[/y);

const readKey = readWith([
  { isNext: isComputed, read: readBrackets },
  { isNext: isAt(/\s*["']/y), read: readString },
  { isNext: isAt(/\s*\d/y), read: readNumber },
  { isNext: always, read: readName },
]);

const isShorthand = isAt(/\s*[$_\p{ID_Start}][$\p{ID_Continue}]*\s*[,}]/uy);

const readShorthand = pipe(
  readName,
  all({
    type: "ObjectProperty",
    shorthand: true,
    computed: false,
    key: identity,
    value: identity,
  })
);

const readProperty = (readValue) =>
  located(
    switchCase(
      isShorthand,
      readShorthand,
      all({
        type: "ObjectProperty",
        shorthand: false,
        computed: isComputed,
        key: readKey,
        value: pipe(tap(symbol(":")), readValue),
      })
    )
  );

const readProperties = (readValue) =>
  readList({ open: "{", close: "}", readItem: readProperty(readValue) });

// An object keeps its first line break.
const readObject = located(
  all({
    type: "ObjectExpression",
    isExpanded: isAt(/\{[^\S\n]*\n/y),
    properties: readProperties(readExpression),
  })
);

const readPattern = located(
  all({
    type: "ObjectPattern",
    properties: readProperties(readParameter),
  })
);

// The comments. They are only read between the statements, and in the functions without code.

const isComment = isAt(/\s*\/[/*]/y);

const readComment = located(
  pipe(
    expect({
      regex: /\/\/[^\n]*|\/\*[^]*?\*\//y,
      name: "the end of the comment",
    }),
    all({ type: "Comment", text: callProp("trimEnd") })
  )
);

const withEmptyLine = (read) => (cursor) => ({
  ...read(cursor),
  isBeforeEmptyLine: isBeforeEmptyLine(cursor),
});

function* readComments(cursor) {
  while (isComment(cursor)) {
    yield readComment(cursor);
  }
}

// The functions

const readBlock = located(
  all({
    type: "BlockStatement",
    body: readBetween({
      open: "{",
      read: pipe(readComments, Array.from),
      close: "}",
    }),
  })
);

const readArrow = located(
  all({
    type: "ArrowFunctionExpression",
    params: switchCase(
      isAt(/\(/y),
      readList({ open: "(", close: ")", readItem: readParameter }),
      pipe(readName, (name) => [name])
    ),
    body: pipe(
      tap(symbol("=>")),
      switchCase(isAt(/\s*\{/y), readBlock, readExpression)
    ),
  })
);

// What follows a name: a.b, a[0] and a()

const SUFFIXES = [
  {
    isNext: isAt(/\s*\./y),
    target: "object",
    read: all({
      type: "MemberExpression",
      computed: false,
      property: pipe(tap(symbol(".")), readName),
    }),
  },
  {
    isNext: isComputed,
    target: "object",
    read: all({
      type: "MemberExpression",
      computed: true,
      property: readBrackets,
    }),
  },
  {
    isNext: isAt(/\s*\(/y),
    target: "callee",
    read: all({
      type: "CallExpression",
      arguments: readList({ open: "(", close: ")", readItem: readExpression }),
    }),
  },
];

const readSuffix =
  ({ cursor, node }) =>
  ({ read, target }) =>
    pipe(
      cursor,
      read,
      (suffix) => ({
        ...suffix,
        [target]: node,
        start: node.start,
        end: cursor.position,
      }),
      readSuffixes(cursor)
    );

const readSuffixes = (cursor) => (node) =>
  pipe(
    SUFFIXES,
    find(({ isNext }) => isNext(cursor)),
    switchCase(isEmpty, node, readSuffix({ cursor, node }))
  );

const readChain = (cursor) => pipe(cursor, readWord, readSuffixes(cursor));

const EXPRESSIONS = [
  { isNext: isAt(/\s*(?:\([^()]*\)|[$\w]+)\s*=>/y), read: readArrow },
  {
    isNext: isAt(/\s*\(/y),
    read: readBetween({ open: "(", read: readExpression, close: ")" }),
  },
  { isNext: isAt(/\s*\{/y), read: readObject },
  { isNext: isAt(/\s*\[/y), read: readArray },
  { isNext: isAt(/\s*`/y), read: readTemplate },
  { isNext: isAt(/\s*["']/y), read: readString },
  { isNext: isAt(/\s*[\d.]/y), read: readNumber },
  { isNext: isAt(/\s*-/y), read: readNegative },
  { isNext: always, read: readChain },
];

const PARAMETERS = [
  { isNext: isAt(/\s*\{/y), read: readPattern },
  { isNext: always, read: readName },
];

// The statements

const DECLARATION = /(?:export\s+)?(?:const|let|var)\s(?!\s*=)/y;

const readDeclaration = located(
  all({
    type: "VariableDeclaration",
    keywords: pipe(
      take(DECLARATION),
      callProp("trim"),
      callProp("replace", /\s+/g, " ")
    ),
    id: readName,
    init: pipe(tap(symbol("=")), readExpression),
  })
);

const endStatement = expect({ regex: /\s*(?:;|$)/y, name: ";" });

const readStatement = located(
  pipe(
    all({
      statement: switchCase(
        isAt(DECLARATION),
        readDeclaration,
        all({ type: "ExpressionStatement", expression: readChain })
      ),
      end: endStatement,
    }),
    get("statement")
  )
);

const readLine = withEmptyLine(
  switchCase(isComment, readComment, readStatement)
);

function* readLines(cursor) {
  while (!isAtEnd(cursor)) {
    yield readLine(cursor);
  }
}

// parse(code) => { type: "Program", body: [node] }
export const parse = pipe(
  createCursor,
  all({ type: "Program", body: pipe(readLines, Array.from) })
);
