import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, forEach, isNotEmpty, pipe, tap } from "riocuru";

// AWS only bills what they are used for: the requests, the traffic, the storage.
const FREE_SERVICES = ["ApiGatewayV2", "CloudWatchLogs", "Lambda"];

const config = { region: "us-east-1" };

const CONTEXT = { config, dependencies: () => ({}) };

const assertFree = ({ group, type, cost }) =>
  assert.deepEqual(cost?.(CONTEXT)({}), [], `${group}::${type}`);

const assertFreeService = (service) =>
  pipe(
    import(`../${service}/index.js`),
    callProp("default", { config }),
    tap((specs) => assert(isNotEmpty(specs), service)),
    forEach(assertFree)
  );

describe("the free services", () => {
  it("have only free resources", () =>
    pipe(FREE_SERVICES, forEach(assertFreeService)));
});
