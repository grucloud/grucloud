# @grucloud/spinnies

Several spinners at once in the terminal, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { createSpinnies } from "@grucloud/spinnies";

const spinnies = createSpinnies();

spinnies.add({ name: "vpc", text: "Vpc 0/2", color: "yellow", indent: 2 });
spinnies.add({
  name: "subnet",
  text: "Subnet 0/1",
  color: "yellow",
  indent: 2,
});

spinnies.update({ name: "vpc", text: "Vpc 1/2", color: "cyanBright" });
spinnies.succeed({ name: "vpc", text: "Vpc 2/2" });
spinnies.fail({ name: "subnet", text: "Subnet: access denied" });
//   ✓ Vpc 2/2
//   ✖ Subnet: access denied
```

- `add`, `update`, `succeed` and `fail` take a spinner: `{ name, text, color, indent }`. The last three only change the given fields. `color` is a format of `util.styleText`.
- `get(name)` returns a spinner, and `remove(name)` erases it.
- `stopAll()` leaves the spinners that are still spinning in gray, without a mark.

The animation ends with the last spinner that spins. The spinners are then forgotten, and their names can be used again.

The spinners are written to `process.stderr`, or to the stream given to `createSpinnies({ stream })`. When it isn't a terminal, or when `CI` is set, each change writes the text of every spinner instead.

During the animation, the cursor is hidden. It is shown again when the process exits, also with Ctrl+C.
