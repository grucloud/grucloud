# @grucloud/js-format

Formats JavaScript with the same result as [Prettier](https://prettier.io) 3.1 and its default options. `gc gencode` uses it for the code that it writes.

```js
import { format, formatWith, parse } from "@grucloud/js-format";

format("const vpc = {\nname:'main',ports:[80,443]}");
// const vpc = {
//   name: "main",
//   ports: [80, 443],
// };

formatWith({ trailingComma: "es5" })("pipe(\n() => a,\n() => b)");
// pipe(
//   () => a,
//   () => b
// );

parse("f(a);"); // { type: "Program", body: [{ type: "ExpressionStatement", ... }] }
```

- `format(code)` gives the formatted code.
- `formatWith(options)(code)` is the same with options. With `trailingComma: "es5"`, the arguments and the parameters have no comma at the end. The default is `"all"`.
- `parse(code)` gives the tree of the code, with the node types of Babel. Each node has a `start` and an `end`.

## Command line

```sh
js-format file.js                              # prints the formatted code
js-format --write a.js b.js                    # formats the files
js-format --check a.js b.js                    # prints the files to format, and fails when there are some
js-format --trailing-comma es5 --write a.js
```

When one file cannot be formatted, the error has its name and no file is written.

## What it does not support

- JSX, TypeScript and JSON
- private names, `static` blocks and `super` in classes, labels, `debugger` and `// prettier-ignore`

Code that it cannot read fails with its place: `JavaScript: expected a comma at line 1, column 4`.

Comments are kept. In a few places, such as `break /* a */;`, there is no rule to print them. Then nothing is formatted: `JavaScript: a comment would be lost`.

## Differences with Prettier

- Long expressions in templates are on several lines, as before Prettier 3.2.
- Conditionals in conditionals have no more indentation, as before Prettier 3.1.
- The empty lines in a chain of calls are removed.

The rules come from [Prettier](https://github.com/prettier/prettier) (MIT license).
