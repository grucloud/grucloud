import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  first,
  get,
  isDeepEqual,
  map,
  omit,
  pick,
  pipe,
  some,
  sortBy,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { replacePolicy, dependenciesFromPolicies } from "../IAM/IAMCommon.js";
import { updateByOperations } from "../updateFields.js";

const isPrefixOf = (str) => (prefix) => str.startsWith(prefix);

const managedByOther = () =>
  pipe(
    get("Permissions"),
    first,
    eq(get("Principal"), "vpc-lattice.amazonaws.com")
  );

const pickId = pipe(
  tap(({ FunctionName }) => {
    assert(FunctionName);
  }),
  pick(["FunctionName"])
);

const buildDependency = ({ pathLive, type, group }) => ({
  type,
  group,
  list: true,
  dependencyIds: ({ lives, config }) =>
    pipe(
      get("Permissions"),
      filter(get("SourceArn")),
      map(({ SourceArn = "" }) =>
        pipe(
          tap((params) => {
            assert(SourceArn);
            assert(pathLive);
          }),
          lives.getByType({
            providerName: config.providerName,
            type,
            group,
          }),
          find(pipe(get(pathLive), isPrefixOf(SourceArn))),
          get("id")
        )()
      )
    ),
});

const buildDependencies = pipe(
  () => dependenciesFromPolicies,
  map(buildDependency)
);

/**
 * 
 * TODO
{
 "StringEquals": {
  "lambda:FunctionUrlAuthType": "NONE"
 }
}
 */
const decorate = ({ endpoint, config, live }) =>
  pipe(
    tap((Policy) => {
      assert(config);
      assert(endpoint);
      assert(Policy);
      assert(live.FunctionName);
    }),
    all({
      FunctionName: () => live.FunctionName,
      Permissions: pipe(
        JSON.parse,
        get("Statement"),
        callProp("sort", (a, b) => a.Sid.localeCompare(b.Sid)),

        map(({ Principal, Sid, Condition }) =>
          pipe(
            all({
              Action: "lambda:InvokeFunction",
              FunctionName: () => live.FunctionName,
              Principal: () => pipe(Principal, get("Service", "*")),
              StatementId: Sid,
            }),
            when(
              () => pipe(Condition, get(["ArnLike", "AWS:SourceArn"])),
              defaultsDeep({
                SourceArn: pipe(Condition, get(["ArnLike", "AWS:SourceArn"])),
              })
            ),
            when(
              () => pipe(Condition, get(["StringEquals", "AWS:SourceAccount"])),
              defaultsDeep({
                SourceAccount: pipe(
                  Condition,
                  get(["StringEquals", "AWS:SourceAccount"])
                ),
              })
            ),
            when(
              eq(get("SourceAccount"), config.accountId()),
              omit(["SourceAccount"])
            )
          )()
        )
      ),
    })
  );

const getPermissions = get("Permissions", []);

// A changed permission is both removed and added: AWS cannot change it in place
const omitPermissionsOf = (other) =>
  pipe(
    getPermissions,
    filterOut((permission) =>
      pipe(other, getPermissions, some(isDeepEqual(permission)))
    )
  );

const sortPermissions = assign({
  Permissions: pipe(getPermissions, sortBy(get("StatementId"))),
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html
export const LambdaPermission = ({ compare }) => ({
  type: "Permission",
  package: "lambda",
  client: "Lambda",
  propertiesDefault: {},
  omitProperties: ["FunctionName"],
  managedByOther,
  compare: compare({ filterAll: () => sortPermissions }),
  inferName: ({ dependenciesSpec: { lambdaFunction } }) =>
    pipe(
      () => lambdaFunction,
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("FunctionName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("FunctionName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    lambdaFunction: {
      type: "Function",
      group: "Lambda",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("FunctionName"),
          tap((FunctionName) => {
            assert(FunctionName);
          }),
          lives.getByName({
            type: "Function",
            group: "Lambda",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    ...buildDependencies(),
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        Permissions: pipe(
          get("Permissions"),
          map(
            when(
              get("SourceArn"),
              assign({
                SourceArn: pipe(
                  get("SourceArn"),
                  replacePolicy({ lives, providerConfig })
                ),
              })
            )
          )
        ),
      })
    ),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#getPolicy-property
  getById: {
    method: "getPolicy",
    getField: "Policy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#getPolicy-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Function", group: "Lambda" },
        pickKey: pipe(
          ({ Configuration }) => ({
            FunctionName: Configuration.FunctionName,
          }),
          tap(({ FunctionName }) => {
            assert(FunctionName);
          })
        ),
        method: "getPolicy",
        getParam: "Policy",
        config,
        decorate: ({ endpoint, parent }) =>
          pipe(
            decorate({
              endpoint,
              config,
              live: {
                FunctionName: parent.Configuration.FunctionName,
              },
            })
          ),
      },
      client.getListWithParent
    ),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#addPermission-property
  create:
    ({ endpoint, getById }) =>
    ({ payload, resolvedDependencies }) =>
      pipe(
        () => payload,
        get("Permissions"),
        map(pipe(endpoint().addPermission))
      )(),

  update: updateByOperations({
    name: "Lambda permission",
    operations: [
      {
        fields: ["Permissions"],
        method: "removePermission",
        toParams: pipe(
          ({ payload, live }) => omitPermissionsOf(payload)(live),
          map(pick(["FunctionName", "StatementId"]))
        ),
      },
      {
        fields: ["Permissions"],
        method: "addPermission",
        toParams: ({ payload, live }) => omitPermissionsOf(live)(payload),
      },
    ],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#removePermission-property
  destroy:
    ({ endpoint, getById }) =>
    ({ live }) =>
      pipe(
        () => live,
        get("Permissions"),
        map(
          pipe(
            tap(({ FunctionName, StatementId }) => {
              assert(FunctionName);
              assert(StatementId);
            }),
            endpoint().removePermission
          )
        )
      )(),
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { lambdaFunction },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(lambdaFunction);
        assert(lambdaFunction.config.Configuration.FunctionName);
      }),
      () => otherProps,
      defaultsDeep({
        FunctionName: lambdaFunction.config.Configuration.FunctionName,
      })
    )(),
});
