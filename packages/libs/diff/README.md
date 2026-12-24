# @grucloud/diff

The differences between two arrays, JSON values or texts, written with [riocuru](https://www.npmjs.com/package/riocuru).

Each function takes `{ from, to }` and returns a `pipe` stage. The two fields work like those of `all`: a function selects one side from the input, and any other value is used as is.

```js
import { get, pipe } from "riocuru";
import { diffArrays, diffHunks, diffJson } from "@grucloud/diff";

pipe(
  { live: ["a", "b"], target: ["b", "c"] },
  diffArrays({ from: get("live"), to: get("target") })
);
// { removed: ["a"], added: ["c"] }

pipe(
  { live: { size: 1 }, target: { size: 2 } },
  diffJson({ from: get("live"), to: get("target") })
);
// [
//   { value: "{\n" },
//   { value: '  "size": 1\n', removed: true },
//   { value: '  "size": 2\n', added: true },
//   { value: "}" },
// ]

pipe(
  { old: "a\nb\n", new: "a\nc\n" },
  diffHunks({ from: get("old"), to: get("new") })
);
// [{ lines: [" a", "-b", "+c"], newLines: 2 }]
```

- `diffArrays` compares the items with `isDeepEqual`. An item that has moved is both removed and added.
- `diffJson` compares the lines of the indented JSON, with sorted keys. Equal values give a single chunk.
- `diffHunks` keeps up to four lines around the changes. Equal texts give no hunk.

`shortestEdit.js` holds the algorithm they share, the one Eugene Myers described in "An O(ND) Difference Algorithm and Its Variations".
