# @grucloud/deep-object-diff

The keys added, deleted and updated between two objects, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { get, pipe } from "riocuru";
import { deepDiff } from "@grucloud/deep-object-diff";

pipe(
  {
    live: { size: 10, tags: { env: "dev" }, zone: "a" },
    target: { size: 20, tags: { env: "dev", team: "core" } },
  },
  deepDiff({ from: get("live"), to: get("target") })
);
// {
//   added: { tags: { team: "core" } },
//   deleted: { zone: undefined },
//   updated: { size: 20 },
// }
```

`deepDiff({ from, to })` returns a `pipe` stage. Its two fields work like those of `all`: a function selects one side from the input, and any other value is used as is.

```js
pipe(target, deepDiff({ from: live, to: identity }));
```

- `added` holds the values that only `to` has.
- `deleted` holds the keys that only `from` has, with the value `undefined`.
- `updated` holds the new value of each key that both have.

Arrays are compared by index, and their changes are reported as objects: `{ 0: "new" }`. An object or array that has been emptied is reported in `updated` as `{}`. Dates are compared by time.
