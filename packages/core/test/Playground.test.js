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
  it("values then pluck", async function () {
    const deps = { instance: { name: "server" }, record: { name: "record-A" } };
    const expectedResult = ["server", "record-A"];

    const result = pipe(deps, values, pluck("name"));
    assert.deepStrictEqual(expectedResult, result);
  });
  it("differenceWith array", async function () {
    const result = differenceWith(
      (left, right) => isDeepEqual(left)(right),
      ["a", "b"]
    )(["b", "a"]);
    assert(isEmpty(result));
  });
  it("differenceWith ", async function () {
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
  it("defaultsDeep", async function () {
    const result = pipe({ size: 20 }, defaultsDeep({ size: 10 }));
    assert(isDeepEqual(result)({ size: 20 }));
  });
  it("get", async function () {
    const obj = { a: "aaa" };
    assert.equal(pipe(obj, get("a")), "aaa");
  });
  it("unionWith", async function () {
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
  it.skip("unionWith undefined", async function () {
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
  it("defaultsDeep no mutation", async function () {
    const defaultHook = {
      onDeployed: {
        init: () => {},
        actions: [],
      },
    };
    const hook = {
      onDeployed: {
        actions: [
          { name: "Ping", command: async ({ host }) => {} },
          { name: "SSH", command: async ({ host }) => {} },
        ],
      },
    };
    const hookCloned = copyDeep(hook);
    pipe(hookCloned, defaultsDeep(defaultHook));
    assert(isDeepEqual(hookCloned)(hook));
  });
  it("defaultsDeep Cannot read property 'Rules' of undefined", async function () {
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

  it("all", async function () {
    const resultsWithError = [{ data: "a" }, { error: true }];
    assert.equal(pipe(resultsWithError, every(not(get("error")))), false);
    const resultsOk = [{ data: "a" }, { data: "b" }];
    assert.equal(pipe(resultsOk, every(not(get("error")))), true);
  });
  it.skip("switchCase", async function () {
    await switchCase(
      () => true,
      async () => {
        console.log("throw 422");
        throw { code: 422 };
      },
      () => {}
    )();
    console.log("after switchCase");
  });
});
