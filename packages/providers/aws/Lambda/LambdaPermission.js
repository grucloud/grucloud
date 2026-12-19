import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, fork, map, assign, omit, eq, filter } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when, find, callProp, first } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { replacePolicy, dependenciesFromPolicies } from "../IAM/IAMCommon.js";

const managedByOther = () =>
  pipe([
    get("Permissions"),
    first,
    eq(get("Principal"), "vpc-lattice.amazonaws.com"),
  ]);

const pickId = pipe([
  tap(({ FunctionName }) => {
    assert(FunctionName);
  }),
  pick(["FunctionName"]),
]);

const buildDependency = ({ pathLive, type, group }) => ({
  type,
  group,
  list: true,
  dependencyIds: ({ lives, config }) =>
    pipe([
      get("Permissions"),
      filter(get("SourceArn")),
      map(({ SourceArn = "" }) =>
        pipe([
          tap((params) => {
            assert(SourceArn);
            assert(pathLive);
          }),
          lives.getByType({
            providerName: config.providerName,
            type,
            group,
          }),
          find(pipe([get(pathLive), (id) => SourceArn.startsWith(id)])),
          get("id"),
        ])()
      ),
    ]),
});

const buildDependencies = pipe([
  () => dependenciesFromPolicies,
  map(buildDependency),
]);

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
  pipe([
    tap((Policy) => {
      assert(config);
      assert(endpoint);
      assert(Policy);
      assert(live.FunctionName);
    }),
    fork({
      FunctionName: () => live.FunctionName,
      Permissions: pipe([
        JSON.parse,
        get("Statement"),
        callProp("sort", (a, b) => a.Sid.localeCompare(b.Sid)),
        tap((params) => {
          assert(true);
        }),
        map(({ Principal, Sid, Condition }) =>
          pipe([
            () => ({
              Action: "lambda:InvokeFunction",
              FunctionName: live.FunctionName,
              Principal: get("Service", "*")(Principal),
              StatementId: Sid,
            }),
            when(
              () => get(["ArnLike", "AWS:SourceArn"])(Condition),
              defaultsDeep({
                SourceArn: get(["ArnLike", "AWS:SourceArn"])(Condition),
              })
            ),
            when(
              () => get(["StringEquals", "AWS:SourceAccount"])(Condition),
              defaultsDeep({
                SourceAccount: get(["StringEquals", "AWS:SourceAccount"])(
                  Condition
                ),
              })
            ),
            when(
              eq(get("SourceAccount"), config.accountId()),
              omit(["SourceAccount"])
            ),
          ])()
        ),
      ]),
    }),
    tap((params) => {
      assert(true);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html
export const LambdaPermission = () => ({
  type: "Permission",
  package: "lambda",
  client: "Lambda",
  propertiesDefault: {},
  omitProperties: ["FunctionName"],
  managedByOther,
  inferName: ({ dependenciesSpec: { lambdaFunction } }) =>
    pipe([
      () => lambdaFunction,
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("FunctionName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("FunctionName"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    lambdaFunction: {
      type: "Function",
      group: "Lambda",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("FunctionName"),
          tap((FunctionName) => {
            assert(FunctionName);
          }),
          lives.getByName({
            type: "Function",
            group: "Lambda",
            providerName: config.providerName,
          }),
          get("id"),
        ]),
    },
    ...buildDependencies(),
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      assign({
        Permissions: pipe([
          get("Permissions"),
          map(
            when(
              get("SourceArn"),
              assign({
                SourceArn: pipe([
                  get("SourceArn"),
                  replacePolicy({ lives, providerConfig }),
                ]),
              })
            )
          ),
        ]),
      }),
    ]),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#getPolicy-property
  getById: {
    method: "getPolicy",
    getField: "Policy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#getPolicy-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "Function", group: "Lambda" },
          pickKey: pipe([
            ({ Configuration }) => ({
              FunctionName: Configuration.FunctionName,
            }),
            tap(({ FunctionName }) => {
              assert(FunctionName);
            }),
          ]),
          method: "getPolicy",
          getParam: "Policy",
          config,
          decorate: ({ endpoint, parent }) =>
            pipe([
              decorate({
                endpoint,
                config,
                live: {
                  FunctionName: parent.Configuration.FunctionName,
                },
              }),
            ]),
        }),
    ])(),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#addPermission-property
  create:
    ({ endpoint, getById }) =>
    ({ payload, resolvedDependencies }) =>
      pipe([
        () => payload,
        get("Permissions"),
        map(
          pipe([
            tap((params) => {
              assert(true);
            }),
            endpoint().addPermission,
            tap((params) => {
              assert(true);
            }),
          ])
        ),
      ])(),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#updatePermission-property
  // TODO update
  update: {
    method: "updatePermission",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#removePermission-property
  destroy:
    ({ endpoint, getById }) =>
    ({ live }) =>
      pipe([
        tap((params) => {
          assert(true);
        }),
        () => live,
        get("Permissions"),
        map(
          pipe([
            tap(({ FunctionName, StatementId }) => {
              assert(FunctionName);
              assert(StatementId);
            }),
            endpoint().removePermission,
            tap((params) => {
              assert(true);
            }),
          ])
        ),
      ])(),
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { lambdaFunction },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(lambdaFunction);
        assert(lambdaFunction.config.Configuration.FunctionName);
      }),
      () => otherProps,
      defaultsDeep({
        FunctionName: lambdaFunction.config.Configuration.FunctionName,
      }),
    ])(),
});
