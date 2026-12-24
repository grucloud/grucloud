# @grucloud/cli-table

A table drawn with box characters for the terminal, written with [riocuru](https://www.npmjs.com/package/riocuru).

`drawTable({ colWidths, wordWrap })` returns a `pipe` stage: it takes the rows and returns the text.

```js
import { pipe } from "riocuru";
import { drawTable } from "@grucloud/cli-table";

pipe(
  [
    [{ colSpan: 2, content: "aws" }],
    ["EC2::Vpc", "vpc-default"],
    ["EC2::Subnet", "subnet-a\nsubnet-b"],
  ],
  drawTable({ colWidths: [13, 14] }),
  console.log
);
// ┌────────────────────────────┐
// │ aws                        │
// ├─────────────┬──────────────┤
// │ EC2::Vpc    │ vpc-default  │
// ├─────────────┼──────────────┤
// │ EC2::Subnet │ subnet-a     │
// │             │ subnet-b     │
// └─────────────┴──────────────┘
```

- `colWidths` gives the width of each column, with the space on each side of the content.
- A cell is `{ content, colSpan }`, or its content alone. The cells of a row must fill all the columns.
- A line that doesn't fit ends with `…`. With `wordWrap: true`, it is first broken between its words.
- The content can have colors, for example from `util.styleText`. They don't leak on the borders or on the other cells.
- Emoji and Chinese, Japanese or Korean characters take two columns.
- No rows give an empty text.
