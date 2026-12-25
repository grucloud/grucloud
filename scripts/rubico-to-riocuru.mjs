#!/usr/bin/env node
// Migrates JavaScript from rubico 1.x or 2.x to riocuru.
//
// Usage: node scripts/rubico-to-riocuru.mjs [--dry-run] <file or directory>...
//
// The rubico version of each file is read from the nearest package.json that depends on rubico.
//
// Rewrites what has one meaning in both libraries:
// - the rubico and rubico/x imports, ES module or CommonJS, become one riocuru import;
// - rubico 1.x: fork, any and all are renamed all, some and every, the names of rubico 2.x;
// - the arrays of stages, tests and cases of pipe, compose, and, or, switchCase become arguments;
// - a switchCase without a fallback gets () => undefined;
// - eq, gt, gte, lt and lte: two values get the () that runs the comparison, two functions
//   are resolved first, since riocuru gives the right one the second argument;
// - isDeepEqual(a, b) becomes curried, isDeepEqual(a)(b), functions resolved first;
// - always(x) becomes () => x, map.withIndex and filter.withIndex become map and filter.
//
// Reports, file:line, what needs a decision by hand:
// - a comparison or isDeepEqual whose operands may be functions or values;
// - a callback of filter, filterOut, find, findIndex, some, every or forEach that takes the
//   index: rubico does not pass it (rubico 2.x passes it to filter and filterOut), riocuru does;
// - flatten and flatMap: rubico also spreads strings, objects and sets;
// - has, maxBy with a function, transform, and the rubico functions riocuru does not have,
//   which keep their rubico import.
import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import * as espree from "espree";
import * as eslintScope from "eslint-scope";

// The functions of riocuru 0.6.0, but transform and Transducer, whose rubico 1.x signature differs.
const RIOCURU = new Set(
  `all and append applyTo assign callProp compose defaultsDeep differenceWith eq every filter
  filterOut find findIndex first flatMap flatten forEach get groupBy gt gte has identity includes
  isDeepEqual isEmpty isFunction isIn isObject isString keys last lt lte map maxBy noop not objOf
  omit or pick pipe pluck prepend reduce set size some switchCase tap trace tryCatch unionWith
  uniq unless values when`.split(/\s+/)
);
// By rubico major version.
const RENAMES_OF = { 1: { fork: "all", any: "some", all: "every" }, 2: {} };
const VARIADIC = new Set(["pipe", "compose", "and", "or", "switchCase"]);
const COMPARISONS = new Set(["eq", "gt", "gte", "lt", "lte"]);
const WITHOUT_INDEX_OF = {
  1: new Set([
    "filter",
    "filterOut",
    "find",
    "findIndex",
    "some",
    "every",
    "forEach",
  ]),
  2: new Set(["find", "findIndex", "some", "every", "forEach"]),
};
// Helpers that return a value when called, not a stage.
const VALUE_RESULT = new Set([
  "isEmpty",
  "first",
  "last",
  "size",
  "keys",
  "values",
  "isObject",
  "isString",
  "isFunction",
  "identity",
  "uniq",
  "flatten",
]);
const RUBICO_SOURCE = /^rubico(\/x)?(\/index(\.js)?)?$/;
const RUBICO_HELPER_SOURCE = /^rubico\/(?:x\/)?(\w+)(\.js)?$/;

const parse = (source) => {
  const options = {
    ecmaVersion: "latest",
    range: true,
    loc: true,
    tokens: true,
  };
  try {
    return {
      ast: espree.parse(source, { ...options, sourceType: "module" }),
      sourceType: "module",
    };
  } catch {
    return {
      ast: espree.parse(source, { ...options, sourceType: "script" }),
      sourceType: "script",
    };
  }
};

// Calls visit(node, parent) on every node, depth first.
const walk = ({ node, visit, parent }) => {
  if (!node || typeof node.type !== "string") return;
  visit(node, parent);
  for (const key of Object.keys(node)) {
    const child = node[key];
    if (Array.isArray(child))
      child.forEach((item) => walk({ node: item, visit, parent: node }));
    else if (child && typeof child.type === "string")
      walk({ node: child, visit, parent: node });
  }
};

const isRequireOf = ({ node, test }) =>
  node?.type === "CallExpression" &&
  node.callee.type === "Identifier" &&
  node.callee.name === "require" &&
  node.arguments[0]?.type === "Literal" &&
  test.test(node.arguments[0].value);

// The rubico bindings of a file: { key, local, declaration }, and the declarations to remove.
const findRubicoBindings = ({ ast }) => {
  const bindings = [];
  const declarations = new Set();
  const namespaces = new Map(); // local name of `import rubico from "rubico"` -> its declaration
  const destructure = ({ pattern, declaration }) =>
    pattern.properties.forEach((property) => {
      if (property.type !== "Property" || property.key.type !== "Identifier") {
        throw Error(
          `unsupported rubico destructuring at line ${declaration.loc.start.line}`
        );
      }
      bindings.push({
        key: property.key.name,
        local: property.value.name,
        declaration,
      });
    });
  for (const statement of ast.body) {
    if (statement.type === "ImportDeclaration") {
      const source = statement.source.value;
      if (RUBICO_SOURCE.test(source)) {
        declarations.add(statement);
        for (const specifier of statement.specifiers) {
          if (specifier.type === "ImportSpecifier") {
            bindings.push({
              key: specifier.imported.name,
              local: specifier.local.name,
              declaration: statement,
            });
          } else namespaces.set(specifier.local.name, statement);
        }
      } else if (RUBICO_HELPER_SOURCE.test(source)) {
        declarations.add(statement);
        const [, key] = source.match(RUBICO_HELPER_SOURCE);
        bindings.push({
          key,
          local: statement.specifiers[0].local.name,
          declaration: statement,
        });
      }
    }
    if (
      statement.type !== "VariableDeclaration" ||
      statement.declarations.length !== 1
    )
      continue;
    const [{ id, init }] = statement.declarations;
    if (
      id.type === "ObjectPattern" &&
      init?.type === "Identifier" &&
      namespaces.has(init.name)
    ) {
      declarations.add(statement);
      destructure({ pattern: id, declaration: statement });
    } else if (
      id.type === "ObjectPattern" &&
      isRequireOf({ node: init, test: RUBICO_SOURCE })
    ) {
      declarations.add(statement);
      destructure({ pattern: id, declaration: statement });
    } else if (
      id.type === "Identifier" &&
      isRequireOf({ node: init, test: RUBICO_HELPER_SOURCE })
    ) {
      declarations.add(statement);
      const [, key] = init.arguments[0].value.match(RUBICO_HELPER_SOURCE);
      bindings.push({ key, local: id.name, declaration: statement });
    }
  }
  return { bindings, declarations, namespaces };
};

// Applies the edits { start, end, text } inside [start, end): an edit inside another one is
// left to the outer edit, whose text function renders its own range.
const render = ({ source, edits, start, end }) => {
  const inside = edits
    .filter((edit) => edit.start >= start && edit.end <= end)
    // An insertion goes before an edit starting at the same position.
    .sort(
      (a, b) =>
        a.start - b.start ||
        (a.end === a.start ? -1 : b.end === b.start ? 1 : b.end - a.end)
    );
  const isInside = (edit, outer) =>
    edit.end === edit.start
      ? edit.start > outer.start && edit.start < outer.end
      : edit.start >= outer.start && edit.end <= outer.end;
  const outermost = [];
  for (const edit of inside) {
    const last = outermost[outermost.length - 1];
    if (!last || !isInside(edit, last)) outermost.push(edit);
  }
  let out = "";
  let position = start;
  for (const edit of outermost) {
    out += source.slice(position, edit.start);
    out += typeof edit.text === "function" ? edit.text() : edit.text;
    position = edit.end;
  }
  return out + source.slice(position, end);
};

const migrate = ({ file, source, major = 1 }) => {
  const RENAMES = RENAMES_OF[major];
  const WITHOUT_INDEX = WITHOUT_INDEX_OF[major];
  const report = [];
  const note = ({ node, kind, message }) =>
    report.push(`${file}:${node.loc.start.line}: ${kind}: ${message}`);
  const { ast, sourceType } = parse(source);
  const { bindings, declarations, namespaces } = findRubicoBindings({ ast });
  if (bindings.length === 0) return { output: source, report };

  const scopeManager = eslintScope.analyze(ast, {
    ecmaVersion: 2022,
    sourceType,
    nodejsScope: sourceType === "script",
  });
  const parents = new Map();
  walk({ node: ast, visit: (node, parent) => parents.set(node, parent) });
  // Every identifier that is a reference, with the variable it resolves to.
  const resolved = new Map();
  const declaredNames = new Set();
  for (const scope of scopeManager.scopes) {
    for (const reference of scope.references)
      resolved.set(reference.identifier, reference.resolved);
    for (const variable of scope.variables) declaredNames.add(variable.name);
    for (const reference of scope.through)
      declaredNames.add(reference.identifier.name);
  }
  const variableOf = (local) => {
    for (const scope of [
      scopeManager.globalScope,
      ...scopeManager.globalScope.childScopes,
    ]) {
      const variable = scope.set.get(local);
      if (
        variable?.defs.some(
          (def) =>
            declarations.has(def.parent) ||
            declarations.has(parents.get(def.parent))
        )
      ) {
        return variable;
      }
    }
  };
  for (const [name, declaration] of namespaces) {
    const variable = variableOf(name);
    const otherUses = variable?.references.filter(
      (reference) =>
        !declarations.has(parents.get(parents.get(reference.identifier)))
    );
    if (otherUses?.length)
      note({
        node: declaration,
        kind: "namespace",
        message: `${name} is used beyond its destructuring`,
      });
  }

  const edits = [];
  // The new name of each rubico binding, by its variable.
  const helperOf = new Map(); // variable -> riocuru name
  const imports = new Map(); // riocuru name -> local
  const kept = new Map(); // rubico name -> local, not in riocuru
  for (const binding of bindings) {
    const variable = variableOf(binding.local);
    const name = RENAMES[binding.key] ?? binding.key;
    if (!RIOCURU.has(name)) {
      if (binding.key !== "always") kept.set(binding.key, binding.local);
      if (variable) helperOf.set(variable, binding.key);
      continue;
    }
    let local = binding.local;
    if (binding.local === binding.key && name !== binding.key) {
      const renamedAway = bindings.some(
        (other) => other.local === name && RENAMES[other.key]
      );
      if (!declaredNames.has(name) || renamedAway) {
        local = name;
        for (const reference of variable?.references ?? []) {
          const identifier = reference.identifier;
          const parent = parents.get(identifier);
          const shorthand =
            parent?.type === "Property" &&
            parent.shorthand &&
            parent.value === identifier;
          edits.push({
            start: identifier.range[0],
            end: identifier.range[1],
            text: shorthand ? `${binding.local}: ${local}` : local,
          });
        }
      } else
        note({
          node: binding.declaration,
          kind: "rename",
          message: `${binding.key} imported as ${name} under its old name ${binding.local}, ${name} is taken`,
        });
    }
    imports.set(name, local);
    if (variable) helperOf.set(variable, name);
  }
  const helper = (node) =>
    node?.type === "Identifier" ? helperOf.get(resolved.get(node)) : undefined;
  // Adds a riocuru import the rewrite needs, and returns its local name.
  const need = (name) => {
    if (!imports.has(name)) {
      if (declaredNames.has(name))
        throw Error(`${file}: ${name} is needed and the name is taken`);
      imports.set(name, name);
    }
    return imports.get(name);
  };
  const text = (node) =>
    render({ source, edits, start: node.range[0], end: node.range[1] });

  // fn, value, param or unknown: whether a node is a function, as far as the code tells.
  const kindOf = (node, depth = 0) => {
    if (depth > 4) return "unknown";
    switch (node.type) {
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return "fn";
      case "Literal":
      case "TemplateLiteral":
      case "ObjectExpression":
      case "ArrayExpression":
      case "UnaryExpression":
      case "BinaryExpression":
      case "UpdateExpression":
      case "NewExpression":
      case "AwaitExpression":
        return "value";
      case "MemberExpression":
        return "param";
      case "Identifier": {
        if (node.name === "undefined") return "value";
        if (helper(node)) return "fn";
        const variable = resolved.get(node);
        const def = variable?.defs[0];
        if (!def) return "unknown";
        if (def.type === "Parameter") return "param";
        if (def.type === "FunctionName") return "fn";
        if (def.type === "Variable" && def.node.init)
          return kindOf(def.node.init, depth + 1);
        return "unknown";
      }
      case "CallExpression": {
        if (node.callee.type === "CallExpression") return "value";
        const name = helper(node.callee);
        if (name) return VALUE_RESULT.has(name) ? "value" : "fn";
        // The result of another function: a value, almost always.
        return "param";
      }
      default:
        return "unknown";
    }
  };
  const isValue = (kind) => kind === "value" || kind === "param";

  walk({
    node: ast,
    visit: (node, parent) => {
      const inDeclaration =
        parent?.type === "Property" &&
        declarations.has(parents.get(parents.get(parents.get(parent))));
      if (
        node.type === "Identifier" &&
        helper(node) === "always" &&
        !inDeclaration &&
        !(parent?.type === "CallExpression" && parent.callee === node)
      ) {
        note({
          node,
          kind: "unsupported",
          message: "always passed as a value, write () => x",
        });
      }
      if (
        node.type === "Identifier" &&
        helper(node) === "flatten" &&
        !inDeclaration &&
        !(parent?.type === "CallExpression" && parent.callee === node)
      ) {
        note({
          node,
          kind: "flatten",
          message: "flatten: rubico also spreads strings, objects and sets",
        });
      }
      if (node.type !== "CallExpression") return;
      const { callee } = node;
      const args = node.arguments;
      const call = source
        .slice(...node.range)
        .replace(/\s+/g, " ")
        .slice(0, 100);
      // map.withIndex(f), filter.withIndex(f)
      if (
        callee.type === "MemberExpression" &&
        !callee.computed &&
        helper(callee.object)
      ) {
        const name = helper(callee.object);
        const method = callee.property.name;
        if (method === "withIndex" && ["map", "filter"].includes(name)) {
          edits.push({
            start: callee.object.range[1],
            end: callee.range[1],
            text: "",
          });
          if (name === "filter")
            note({
              node,
              kind: "index",
              message: `filter.withIndex now plain filter, check the callback: ${call}`,
            });
        } else if (
          !["series", "pool", "if", "entries", "call"].includes(method)
        ) {
          note({
            node,
            kind: "unsupported",
            message: `${name}.${method}: ${call}`,
          });
        }
        return;
      }
      const name = helper(callee);
      if (!name) return;

      if (name === "always") {
        edits.push({
          start: node.range[0],
          end: node.range[1],
          text: () => `() => ${args[0] ? text(args[0]) : "undefined"}`,
        });
        return;
      }
      if (VARIADIC.has(name)) {
        let cases = args;
        const unwrap = (array) => {
          edits.push({
            start: array.range[0],
            end: array.range[0] + 1,
            text: "",
          });
          edits.push({
            start: array.range[1] - 1,
            end: array.range[1],
            text: "",
          });
          // A hole, a stray comma, is skipped by rubico: remove one of its commas.
          array.elements.forEach((element, index) => {
            if (element !== null) return;
            const before = array.elements
              .slice(0, index)
              .reverse()
              .find(Boolean);
            const after = array.elements.slice(index + 1).find(Boolean);
            const [from, to] = [
              before?.range[1] ?? array.range[0],
              after?.range[0] ?? array.range[1],
            ];
            const comma = ast.tokens.findLast(
              (token) =>
                token.value === "," &&
                token.type === "Punctuator" &&
                token.range[0] >= from &&
                token.range[1] <= to
            );
            if (comma)
              edits.push({
                start: comma.range[0],
                end: comma.range[1],
                text: "",
              });
          });
        };
        if (args.length === 1 && args[0].type === "ArrayExpression") {
          unwrap(args[0]);
          cases = args[0].elements.filter(Boolean);
        } else if (
          args.length === 2 &&
          ["pipe", "compose"].includes(name) &&
          args[1].type === "ArrayExpression"
        ) {
          unwrap(args[1]);
          cases = [];
        } else if (
          args.length === 1 &&
          args[0].type !== "SpreadElement" &&
          kindOf(args[0]) !== "fn"
        ) {
          note({
            node,
            kind: "check",
            message: `${name} of a variable, spread it if it holds an array: ${call}`,
          });
          cases = [];
        }
        if (name === "switchCase" && cases.length > 0) {
          if (cases.some((item) => item?.type === "SpreadElement")) {
            note({
              node,
              kind: "check",
              message: `switchCase with a spread, check its fallback: ${call}`,
            });
          } else if (cases.length % 2 === 0) {
            const last = cases[cases.length - 1];
            edits.push({
              start: last.range[1],
              end: last.range[1],
              text: ", () => undefined",
            });
          }
        }
        return;
      }
      if (COMPARISONS.has(name) || name === "isDeepEqual") {
        const local = imports.get(name);
        if (args.length !== 2) {
          note({
            node,
            kind: "check",
            message: `${name} with ${args.length} operand(s): ${call}`,
          });
          return;
        }
        const [left, right] = args.map((arg) => kindOf(arg));
        const isCalled =
          parent?.type === "CallExpression" && parent.callee === node;
        if (left === "fn" && right === "fn") {
          const compare =
            name === "isDeepEqual"
              ? `${local}(left)(right)`
              : `${local}(left, right)()`;
          const [pipeLocal, allLocal] = [need("pipe"), need("all")];
          edits.push({
            start: node.range[0],
            end: node.range[1],
            text: () =>
              `${pipeLocal}(${allLocal}([${text(args[0])}, ${text(
                args[1]
              )}]), ([left, right]) => ${compare})`,
          });
        } else if (isValue(left) && isValue(right)) {
          if (isCalled) {
            note({
              node,
              kind: "check",
              message: `${name} of two values called again: ${call}`,
            });
          } else if (name === "isDeepEqual") {
            edits.push({
              start: node.range[0],
              end: node.range[1],
              text: () => `${local}(${text(args[0])})(${text(args[1])})`,
            });
          } else
            edits.push({
              start: node.range[1],
              end: node.range[1],
              text: "()",
            });
        } else if (
          name === "isDeepEqual" &&
          (left === "fn" || right === "fn")
        ) {
          const [fn, value] = left === "fn" ? args : [args[1], args[0]];
          if (!isValue(left === "fn" ? right : left)) {
            note({
              node,
              kind: "check",
              message: `isDeepEqual of a function and an unknown: ${call}`,
            });
          } else {
            const pipeLocal = need("pipe");
            edits.push({
              start: node.range[0],
              end: node.range[1],
              text: () => `${pipeLocal}(${text(fn)}, ${local}(${text(value)}))`,
            });
          }
        } else if (left === "unknown" || right === "unknown") {
          note({
            node,
            kind: "check",
            message: `${name}: are the operands functions or values? ${call}`,
          });
        }
        return;
      }
      if (name === "not" && args.length === 1 && kindOf(args[0]) === "value") {
        edits.push({
          start: node.range[0],
          end: node.range[1],
          text: () => `!(${text(args[0])})`,
        });
        return;
      }
      const callback = args[0];
      const isFunction = callback && /Function/.test(callback.type);
      if (WITHOUT_INDEX.has(name) && isFunction && callback.params.length > 1) {
        note({
          node,
          kind: "index",
          message: `${name} callback takes an index, rubico passed none: ${call}`,
        });
      }
      if (name === "flatten")
        note({
          node,
          kind: "flatten",
          message: `flatten: rubico also spreads strings, objects and sets: ${call}`,
        });
      if (
        name === "flatMap" &&
        !(isFunction && callback.body.type === "ArrayExpression")
      ) {
        note({
          node,
          kind: "flatten",
          message: `flatMap: does the callback always return an array? ${call}`,
        });
      }
      if (name === "has")
        note({
          node,
          kind: "check",
          message: `has: rubico tests for a value that is not null: ${call}`,
        });
      if (name === "maxBy" && isFunction)
        note({
          node,
          kind: "check",
          message: `maxBy: rubico takes a path: ${call}`,
        });
    },
  });

  for (const [key, local] of kept) {
    const node = bindings.find((binding) => binding.key === key).declaration;
    note({
      node,
      kind: "unsupported",
      message: `${key} is not in riocuru, kept from rubico`,
    });
  }
  // The new imports replace the first rubico declaration, the others are removed.
  const specifiers = (separator) =>
    [...imports]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, local]) =>
        name === local ? name : `${name}${separator}${local}`
      )
      .join(", ");
  const isModule = [...declarations].some(
    (declaration) => declaration.type === "ImportDeclaration"
  );
  const lines = isModule
    ? [
        imports.size > 0 && `import { ${specifiers(" as ")} } from "riocuru";`,
        kept.size > 0 &&
          `import rubico from "rubico";\nimport rubicoX from "rubico/x/index.js";\nconst { ${[
            ...kept,
          ]
            .map(([key, local]) => (key === local ? key : `${key}: ${local}`))
            .join(", ")} } = { ...rubicoX, ...rubico };`,
      ]
    : [
        imports.size > 0 &&
          `const { ${specifiers(": ")} } = require("riocuru");`,
        kept.size > 0 &&
          `const { ${[...kept]
            .map(([key, local]) => (key === local ? key : `${key}: ${local}`))
            .join(", ")} } = { ...require("rubico/x"), ...require("rubico") };`,
      ];
  [...declarations]
    .sort((a, b) => a.range[0] - b.range[0])
    .forEach((declaration, index) => {
      const end =
        declaration.range[1] + (source[declaration.range[1]] === "\n" ? 1 : 0);
      edits.push({
        start: declaration.range[0],
        end,
        text: index === 0 ? `${lines.filter(Boolean).join("\n")}\n` : "",
      });
    });
  return {
    output: render({ source, edits, start: 0, end: source.length }),
    report,
  };
};

const listFiles = async (target) => {
  if (!(await stat(target)).isDirectory()) return [target];
  const entries = await readdir(target, { withFileTypes: true });
  const nested = await Promise.all(
    entries
      .filter(
        (entry) => !entry.name.startsWith(".") && entry.name !== "node_modules"
      )
      .map((entry) => {
        const full = path.join(target, entry.name);
        return entry.isDirectory()
          ? listFiles(full)
          : /\.(c|m)?js$/.test(entry.name)
          ? [full]
          : [];
      })
  );
  return nested.flat();
};

// The rubico major version of a file, from the nearest package.json that depends on rubico.
const rubicoMajors = new Map(); // directory -> major
const rubicoMajorOf = async (file) => {
  const directory = path.dirname(path.resolve(file));
  if (!rubicoMajors.has(directory)) {
    const range = await readFile(path.join(directory, "package.json"), "utf8")
      .then((content) => {
        const { dependencies, devDependencies, peerDependencies } =
          JSON.parse(content);
        return { ...peerDependencies, ...devDependencies, ...dependencies }
          .rubico;
      })
      .catch(() => undefined);
    const parent = path.dirname(directory);
    rubicoMajors.set(
      directory,
      range
        ? Number(range.match(/\d+/)[0])
        : parent === directory
        ? 1
        : await rubicoMajorOf(path.join(parent, "x"))
    );
  }
  return rubicoMajors.get(directory);
};

const main = async ({ argv }) => {
  const dryRun = argv.includes("--dry-run");
  const targets = argv.filter((arg) => arg !== "--dry-run");
  if (targets.length === 0) {
    console.error(
      "Usage: node scripts/rubico-to-riocuru.mjs [--dry-run] <file or directory>..."
    );
    process.exit(1);
  }
  const files = (await Promise.all(targets.map(listFiles))).flat();
  const reports = [];
  let changed = 0;
  for (const file of files) {
    const source = await readFile(file, "utf8");
    const major = await rubicoMajorOf(file);
    if (!RENAMES_OF[major])
      throw Error(`${file}: rubico ${major}.x is not supported`);
    const { output, report } = migrate({ file, source, major });
    reports.push(...report);
    if (output !== source) {
      changed++;
      if (!dryRun) await writeFile(file, output);
    }
  }
  console.log(reports.join("\n"));
  const counts = Object.entries(
    reports.reduce((acc, line) => {
      const kind = line.split(": ")[1];
      return { ...acc, [kind]: (acc[kind] ?? 0) + 1 };
    }, {})
  );
  console.log(
    `\n${changed} of ${files.length} files ${
      dryRun ? "to change" : "changed"
    }; to review: ${
      counts.map(([kind, count]) => `${kind} ${count}`).join(", ") || "nothing"
    }`
  );
};

main({ argv: process.argv.slice(2) });
