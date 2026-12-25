import { access } from "node:fs/promises";
import { pipe, tap, tryCatch } from "riocuru";

export const exists = tryCatch(
  pipe(tap(access), () => true),
  () => false
);
