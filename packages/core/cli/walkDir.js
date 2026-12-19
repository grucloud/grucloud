import { callProp, flatMap, pipe, switchCase } from "riocuru";
import path from "path";
import { promises as fs } from "fs";
const walkDir =
  ({ baseDir }) =>
  (dir) =>
    pipe(
      () => fs.readdir(path.resolve(baseDir, dir), { withFileTypes: true }),
      flatMap(
        switchCase(
          callProp("isDirectory"),
          pipe(({ name }) => path.join(dir, name), walkDir({ baseDir })),
          pipe(({ name }) => [path.join(dir, name)])
        )
      )
    )();

export { walkDir };
