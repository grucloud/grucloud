import { describe, it } from "node:test";
import assert from "assert";
import { deepSortKey } from "../../deepSortKey.js";
describe("deepSortKey", function () {
  it("deepSortKey simple", function () {
    const obj = {
      c: 3,
      b: [{ z: 1, y: 2 }],
      a: { z: 1, y: 2 },
    };
    const result = deepSortKey()(obj);
    assert.equal(
      JSON.stringify(result),
      JSON.stringify({
        a: { y: 2, z: 1 },
        b: [{ y: 2, z: 1 }],
        c: 3,
      })
    );
  });
  it("deepSortKey exlude", function () {
    const obj = {
      c: 3,
      b: [{ z: 1, y: 2 }],
      a: { z: 1, y: 2 },
    };
    const result = deepSortKey({ keysExclude: ["a"] })(obj);
    assert.equal(
      JSON.stringify(result),
      JSON.stringify({
        a: { z: 1, y: 2 },
        b: [{ y: 2, z: 1 }],
        c: 3,
      })
    );
  });
  it("deepSortKey policy", function () {
    const obj = {
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: {
              Service: "appsync.amazonaws.com",
            },
            Action: "sts:AssumeRole",
          },
        ],
      },
    };

    const result = deepSortKey({ keysExclude: ["AssumeRolePolicyDocument"] })(
      obj
    );
    assert.equal(JSON.stringify(result), JSON.stringify(obj));
  });
});
