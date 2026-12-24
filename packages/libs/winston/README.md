# @grucloud/winston

Write logs to files and streams, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { createLogger } from "@grucloud/winston";

const logger = createLogger({
  outputs: [
    { filename: "artifacts/debug.log", level: "debug" },
    { stream: process.stdout, level: "info" },
  ],
});

const { error, info, debug } = logger({ prefix: "Provider" });

info("start", 1);
// 09:07:28.864 info : Provider     start,1
```

- The levels are `error`, `info` and `debug`. An output gets the logs of its level and of the more important ones.
- A file starts empty when the logger is created, and its directory is created if needed.
- The lines are in the file as soon as the function returns: there is nothing to flush before the end of the process.
