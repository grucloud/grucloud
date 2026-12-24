import path from "node:path";
import { describe, it } from "node:test";

import { walkDirectory } from "../WalkDirectory.js";

import { assign, get, map, pipe } from "riocuru";

const defaultDirectory = "../../../examples/aws/APIGateway";
const exampleDirectory = "../../../examples/aws";

describe("walkDirectory", function () {
  it(
    "walkDirectory APIGateway ",
    pipe(() => path.resolve(process.cwd(), defaultDirectory), walkDirectory({}))
  );
  it(
    "walkDirectory All",
    pipe(() => path.resolve(process.cwd(), exampleDirectory), walkDirectory({}))
  );
});
