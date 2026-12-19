import assert from "assert";
import { pipe, tap } from "riocuru";

import postgres from "postgres";

const Sql = () => {
  // assert(process.env.DB_URL);
  return postgres(process.env.DB_URL);
};

export default Sql;
