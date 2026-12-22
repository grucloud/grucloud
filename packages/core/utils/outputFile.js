import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pipe } from "riocuru";

export const outputFile = (file) => (content) =>
  pipe(
    file,
    dirname,
    (directory) => mkdir(directory, { recursive: true }),
    () => writeFile(file, content)
  );
