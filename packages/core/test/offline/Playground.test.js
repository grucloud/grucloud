import { describe, it } from "node:test";
import assert from "assert";
import {
  and,
  defaultsDeep,
  differenceWith,
  every,
  get,
  isDeepEqual,
  isEmpty,
  isFunction,
  isObject,
  map,
  not,
  or,
  pipe,
  pluck,
  switchCase,
  tap,
  unionWith,
  values,
  when,
} from "riocuru";
const list = {
  data: {
    items: [
      {
        id: "11",
      },
    ],
  },
};

// A deep copy of plain objects and arrays, functions kept
// map maps an array's items and an object's values.
const copyDeep = when(
  or(Array.isArray, and(isObject, not(isFunction))),
  map((item) => copyDeep(item))
);

describe("Playground", function () {
  it("values then pluck", function () {
    const deps = { instance: { name: "server" }, record: { name: "record-A" } };
    const expectedResult = ["server", "record-A"];

    const result = pipe(deps, values, pluck("name"));
    assert.deepStrictEqual(expectedResult, result);
  });
  it("differenceWith array", function () {
    const result = differenceWith(
      (left, right) => isDeepEqual(left)(right),
      ["a", "b"]
    )(["b", "a"]);
    assert(isEmpty(result));
  });
  it("differenceWith ", function () {
    const result = differenceWith(
      (left, right) => isDeepEqual(left)(right),
      [
        {
          Name: "acllog-max-len",
          Value: "128",
        },
        {
          Name: "activedefrag",
          Value: "no",
        },
      ]
    )([
      {
        Name: "acllog-max-len",
        Value: "128",
      },
    ]);
    assert(
      isDeepEqual(result)([
        {
          Name: "activedefrag",
          Value: "no",
        },
      ])
    );
  });
  it("defaultsDeep", function () {
    const result = pipe({ size: 20 }, defaultsDeep({ size: 10 }));
    assert(isDeepEqual(result)({ size: 20 }));
  });
  it("get", function () {
    const obj = { a: "aaa" };
    assert.equal(pipe(obj, get("a")), "aaa");
  });
  it("unionWith", function () {
    const managementTags = [
      {
        Key: "managedBy",
        Value: "gru",
      },
      {
        Key: "phase",
        Value: "prod",
      },
    ];
    const otherTags = [
      {
        Key: "phase",
        Value: "prod",
      },
      {
        Key: "key1",
        Value: "value1",
      },
    ];
    const result = unionWith((left, right) => isDeepEqual(left)(right))([
      managementTags,
      otherTags,
    ]);
    assert.deepEqual(result, [
      {
        Key: "managedBy",
        Value: "gru",
      },
      {
        Key: "phase",
        Value: "prod",
      },
      {
        Key: "key1",
        Value: "value1",
      },
    ]);
  });
  it.skip("unionWith undefined", function () {
    const managementTags = [
      {
        Key: "managedBy",
        Value: "gru",
      },
      {
        Key: "phase",
        Value: "prod",
      },
    ];

    const result = unionWith((left, right) => isDeepEqual(left)(right))([
      undefined,
      managementTags,
    ]);
    assert.deepEqual(result, managementTags);
  });
  it("defaultsDeep no mutation", function () {
    const defaultHook = {
      onDeployed: {
        init: () => undefined,
        actions: [],
      },
    };
    const hook = {
      onDeployed: {
        actions: [
          { name: "Ping", command: () => undefined },
          { name: "SSH", command: () => undefined },
        ],
      },
    };
    const hookCloned = copyDeep(hook);
    pipe(hookCloned, defaultsDeep(defaultHook));
    assert(isDeepEqual(hookCloned)(hook));
  });
  it("defaultsDeep Cannot read property 'Rules' of undefined", function () {
    const result = pipe(
      {
        ServerSideEncryptionConfiguration: {
          Rules: [
            {
              ApplyServerSideEncryptionByDefault: {
                SSEAlgorithm: "AES256",
              },
            },
          ],
        },
      },
      defaultsDeep({ Bucket: "ciccio" })
    );
  });

  it("all", function () {
    const resultsWithError = [{ data: "a" }, { error: true }];
    assert.equal(pipe(resultsWithError, every(not(get("error")))), false);
    const resultsOk = [{ data: "a" }, { data: "b" }];
    assert.equal(pipe(resultsOk, every(not(get("error")))), true);
  });
  it.skip("switchCase", () =>
    pipe(
      switchCase(
        () => true,
        pipe(
          tap(() => {
            console.log("throw 422");
          }),
          () => ({ code: 422 }),
          (error) => Promise.reject(error)
        ),
        undefined
      ),
      tap(() => {
        console.log("after switchCase");
      })
    )());
});
