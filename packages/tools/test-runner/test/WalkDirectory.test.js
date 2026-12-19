import assert from "node:assert";
import path from "node:path";

import { walkDirectory } from "../WalkDirectory.js";

import { assign, get, map, pipe, tap } from "riocuru";

const defaultDirectory = "../../../examples/aws/APIGateway";
const exampleDirectory = "../../../examples/aws";

describe("walkDirectory", function () {
  it("walkDirectory APIGateway ", () =>
    pipe(
      () => path.resolve(process.cwd(), defaultDirectory),
      walkDirectory({}),
      tap((arn) => {
        assert(true);
      })
    )());
  it("walkDirectory All", () =>
    pipe(
      () => path.resolve(process.cwd(), exampleDirectory),
      walkDirectory({}),
      tap((arn) => {
        assert(true);
      })
    )());
});
