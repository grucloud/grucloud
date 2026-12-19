import assert from "assert";
import { pipe, tap } from "riocuru";
import { describe, it } from "node:test";

import createSql from "../src/Sql.js";

describe.skip("Sql", () => {
  it("connect", () =>
    pipe(createSql, (sql) =>
      pipe(
        () => sql`SELECT 1;`,
        tap(({ count }) => {
          assert(count);
        }),
        sql.close
      )()
    )());
});
