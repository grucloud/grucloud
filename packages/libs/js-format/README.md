# @grucloud/js-format

Formats the JavaScript code that `gc gencode` writes, with the same result as [Prettier](https://prettier.io) 3.1 and its default options.

```js
import { format, parse } from "@grucloud/js-format";

format("const vpc = {\nname:'main',ports:[80,443]}");
// const vpc = {
//   name: "main",
//   ports: [80, 443],
// };

parse("f(a);"); // { type: "Program", body: [{ type: "ExpressionStatement", ... }] }
```

- `format(code)` gives the formatted code.
- `parse(code)` gives the tree of the code, with the node types of Babel. Each node has a `start` and an `end`.

Code that it does not support fails with its place: `JavaScript: expected a comma at line 1, column 4`.

## What it supports

- `const`, `let` and `var` with one name, with or without `export`
- calls: `f(a);`
- strings, templates, decimal numbers, `true`, `false` and `null`
- arrays and objects, with keys that are names, strings, numbers or computed
- arrow functions, with names and `{ a, b: { c } }` as parameters
- names followed by `.b`, `[0]` and `()`
- comments between the statements, or in a function that has nothing else: `() => { /* text */ }`

## What it does not support

- operators, except `-` before a number or a name
- `import`, `function`, `class`, `if` and the other statements
- `...`, default values, regular expressions and `new`
- comments anywhere else

## Differences with Prettier

- `a.b().c().d()` stays on one line, whatever its length.
- In `f(() => { /* text */ }, a)`, each argument starts on its own line. This is also the case when `a` is too long for the line.
- The empty lines between the arguments of a call are removed.

The rules come from [Prettier](https://github.com/prettier/prettier) (MIT license).
