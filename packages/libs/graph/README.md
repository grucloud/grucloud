# @grucloud/graph

Draws a graph of resources in SVG, for `gc graph` and `gc list --graph`. The boxes are placed from left to right along the arrows, without any native or WebAssembly library.

```js
import { renderGraph } from "@grucloud/graph";

const svg = renderGraph({
  title: "Project ecs-simple",
  subtitle: "Target Diagram",
  frames: [
    {
      title: "Provider aws",
      frames: [
        {
          title: "", // the namespace
          boxes: [
            { id: "Vpc::vpc", type: "EC2::Vpc", name: "vpc" },
            { id: "Subnet::subnet-a", type: "EC2::Subnet", name: "subnet-a" },
          ],
        },
      ],
    },
  ],
  arrows: [{ from: "Subnet::subnet-a", to: "Vpc::vpc" }],
});
```

- `title`, `subtitle` and `arrows` are optional.
- A frame without any box is not drawn, nor is an arrow to an unknown box.
- Boxes with the same `id` are drawn once, and so are arrows with the same ends.
- The `id` is shown when the mouse is over a box, and the two ids when it is over an arrow.
- The same input always gives the same drawing.

## How it works

1. `columns.js` gives a column to each box, so that the arrows go to the right and are short. An arrow that closes a loop goes back to the left.
2. `order.js` orders the boxes of each column, to have few crossings between the arrows.
3. `place.js` gives a height to each box, to have flat arrows.
4. `layout.js` computes the sizes from the text, with the widths of the Helvetica characters in `measure.js`, and places the frames.
5. `svg.js` draws the result.
