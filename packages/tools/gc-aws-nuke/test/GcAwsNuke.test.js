import { pipe, tap } from "riocuru";

import assert from "node:assert";
import { describe, it } from "node:test";
import { GcAwsNuke } from "../GcAwsNuke.js";

describe("GcAwsNuke", () => {
  it(
    "list groups",
    pipe(() => ({ argv: ["", "", "groups"] }), GcAwsNuke)
  );
  it(
    "list all groups",
    pipe(() => ({ argv: ["", "", "groups", "--all"] }), GcAwsNuke)
  );
  it(
    "wrong-region",
    pipe(
      () => ({ argv: ["", "", "--regions", "wrong-region"] }),
      GcAwsNuke,
      tap(({ error }) => {
        assert(error);
        assert(error.message.includes("no service for region"));
      })
    )
  );
  it(
    "wrong-profile",
    pipe(
      () => ({
        argv: ["", "", "--regions", "us-east-1", "--profile", "wrong-profile"],
      }),
      GcAwsNuke,
      tap(({ error }) => {
        assert(error.message.includes("could not be found"));
        // assert.equal(
        //   error.error.start.results[0].error.name,
        //   "CredentialsProviderError"
        // );
      })
    )
  );
});
