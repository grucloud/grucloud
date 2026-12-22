import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  findIndex,
  first,
  get,
  identity,
  includes,
  isEmpty,
  last,
  map,
  not,
  or,
  pipe,
  prepend,
  reduce,
  size,
  some,
  switchCase,
  tap,
  values,
  when,
} from "riocuru";

import CoreClient from "@grucloud/core/CoreClient.js";
import { findIdsByPath } from "@grucloud/core/Common.js";

import {
  isInstanceUp as isInstanceUpDefault,
  isInstanceDown as isInstanceDownDefault,
  AZURE_MANAGEMENT_BASE_URL,
  isSubstituable,
  configDefaultGeneric,
  findDependenciesUserAssignedIdentity,
  createHttpClientAzure,
  shortName,
} from "./AzureCommon.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AzClient" });

const listExpectedExceptionCodes = [404];

const listExpectedExceptionMessages = [
  "DataTransfer capability is not supported on this account",
  "No valid GraphAPICompute Service found",
  "Mongo Role Defination is not enabled for the account",
  "Mongo User Defination is not enabled for the account",
  "This runtime stack is not yet supported on Linux", // Web::WebAppProcess
  "We are unable to serve this request due to an internal error", // ContainerService::TrustedAccessRoleBinding
  "Preview feature", //ContainerService::TrustedAccessRoleBinding
];

const shouldRetryOnExceptionAzure = pipe(
  all({
    status: get("error.response.status"),
    data: get("error.response.data"),
  }),
  tap(({ status, data }) => {
    logger.info(
      `shouldRetryOnExceptionCreate status: ${status}, data: ${JSON.stringify(
        data
      )}`
    );
  }),
  or(
    and(eq(get("status"), 503) /*, eq(get("code"), "ServerTimeout")*/),
    and(
      eq(get("status"), 429),
      pipe(
        get("data.Message"),
        includes(
          "Cannot acquire exclusive lock to create or update this server farm."
        )
      )
    ),

    and(eq(get("status"), 429), eq(get("data.Code"), "TooManyRequests")),
    and(eq(get("status"), 429), eq(get("data.error.code"), "RetryableError")),
    and(eq(get("status"), 409), eq(get("data.error.code"), "Conflict")),
    and(
      eq(get("status"), 409),
      eq(get("data.error.code"), "AnotherOperationInProgress")
    )
  )
);

const shouldRetryOnExceptionDeleteAzure = pipe(
  get("error.response.status"),
  (status) => pipe(() => [409, 429], includes(status))()
);

const queryParameters = ({ apiVersion, queryParameters }) =>
  pipe(
    () => `?api-version=${apiVersion}`,
    when(
      () => queryParameters,
      (qs) =>
        pipe(
          () => qs,
          append("&"),
          append(new URLSearchParams(queryParameters()).toString())
        )()
    )
  )();

const onResponseListDefault = () => get("value", []);

const verbCreateFromMethods = switchCase(get("post"), "POST", "PUT");

const verbUpdateFromMethods = switchCase(get("patch"), "PATCH", "PUT");

const onCreateFilterPayload = pipe(
  tap((params) => {
    assert(true);
  })
);

//TODO remove
const specDefault = {
  operations: { getAll: {} },
  cannotBeDeleted: () => () => false,
  managedByOther: () => () => false,
};

const substituteDependency =
  ({ dependencies }) =>
  (paramName) =>
    pipe(
      tap(() => {
        assert(dependencies);
      }),
      () => dependencies,
      map.entries(([varName, resource]) => [varName, { varName, resource }]),
      values,

      find(
        or(
          eq(
            pipe(({ varName }) => `{${varName}Name}`),
            paramName
          ),
          eq(
            pipe(({ varName }) => `{${varName}}`),
            paramName
          )
        )
      ),
      // tap((resource) => {
      //   assert(
      //     resource,
      //     `no resource for ${paramName} in dependencies ${JSON.stringify(
      //       dependencies,
      //       null,
      //       4
      //     )}`
      //   );
      // }),
      get("resource.name"),
      // tap((name) => {
      //   assert(
      //     name,
      //     `cannot find ${paramName} in ${JSON.stringify(dependencies, null, 4)}`
      //   );
      // }),
      switchCase(isEmpty, () => paramName, shortName)
    )();

const substituteSubscriptionId = () =>
  map(
    when(
      eq(identity, "{subscriptionId}"),
      () => process.env.AZURE_SUBSCRIPTION_ID
    )
  );
const substituteScope = ({ payload }) =>
  pipe(
    map(
      when(
        eq(identity, "{scope}"),
        pipe(
          () => payload,
          get("properties.scope", ""),
          callProp("substring", 1) //remove first slash
        )
      )
    )
  );

const substitutePath = ({ dependencies }) =>
  map(when(isSubstituable, substituteDependency({ dependencies })));

const pathCreate =
  ({ methods, apiVersion }) =>
  ({ dependencies, name, payload }) =>
    pipe(
      () => methods,
      get("get.path"),
      tap((path) => {
        assert(name);
        assert(path);
      }),
      callProp("split", "/"),
      substituteSubscriptionId(),
      substituteScope({ payload }),
      substitutePath({ dependencies }),
      map(when(isSubstituable, () => shortName(name))),
      callProp("join", "/"),
      append(queryParameters({ apiVersion }))
    )();

export { pathCreate };

const pathDelete =
  ({ apiVersion }) =>
  ({ id }) =>
    `${id}${queryParameters({ apiVersion })}`;

const azClientBase0 = pipe(get("spec"), defaultsDeep(specDefault));

const azClientMethods = get("base0.methods");

const azClientOperations = get("base0.operations");

const azClientApiVersion = get("base0.apiVersion");

const azClientDependencies = get("base0.dependencies", {});

const azClientCannotBeDeleted = get("base0.cannotBeDeleted");

const azClientManagedByOther = get("base0.managedByOther");

const azClientFindIdfromPath = ({ path, id, name, type }) =>
  pipe(
    tap((params) => {
      assert(path);
      assert(name, `no name in path ${path}, id ${id}`);
      assert(id);
    }),
    () => path,
    callProp("split", "/"),
    findIndex(eq(identity, `{${name}}`)),
    tap((index) => {
      assert(
        index >= 1,
        `findIdfromPath ${path}, ${id}, ${name}, type ${type}`
      );
    }),
    (index) =>
      pipe(
        () => id,
        callProp("split", "/"),
        callProp("slice", 0, index + 1),
        callProp("join", "/"),
        callProp("replace", "resourcegroups", "resourceGroups")
      )()
  )();

const azClientFindDependenciesFromList =
  ({ dependencies, findIdfromPath, methods }) =>
  ({ live, lives }) =>
    pipe(
      tap((params) => {
        assert(dependencies);
      }),
      () => dependencies,
      filter(get("parent")),
      map.entries(([key, { group, type, name }]) => [
        key,
        {
          group,
          type,
          ids: [
            findIdfromPath({
              id: live.id,
              path: methods.get.path,
              name: name ?? key,
              group,
              type,
            }),
          ],
        },
      ]),
      values
    )();

const azClientFindDependenciesFromCreate =
  ({ dependencies }) =>
  ({ live, lives }) =>
    pipe(
      tap((params) => {
        assert(dependencies);
      }),
      () => dependencies,
      filter(get("pathId")),
      map.entries(([key, { group, type, pathId }]) => [
        key,
        pipe(
          () => live,
          findIdsByPath({ pathId }),
          (ids) => ({
            group,
            type,
            ids,
          })
        )(),
      ]),
      values
    )();

const azClientFindDependenciesDefault =
  ({ findDependenciesFromList, findDependenciesFromCreate }) =>
  ({ live, lives }) =>
    pipe(
      () => [
        ...findDependenciesFromList({ live, lives }),
        findDependenciesUserAssignedIdentity({ live, lives }),
        ...findDependenciesFromCreate({ live, lives }),
      ],
      filterOut(isEmpty)
    )();

const azClientPathGet = ({ apiVersion }) =>
  pipe(({ id }) => `${id}${queryParameters({ apiVersion })}`);

const azClientGetPathsListNoDeps = ({ methods }) =>
  pipe(
    tap(() => {
      assert(methods.getAll);
    }),
    () => methods,
    get("getAll.path"),
    tap((path) => {
      assert(path);
    }),
    //TODO common
    callProp("replace", "{subscriptionId}", process.env.AZURE_SUBSCRIPTION_ID),
    //TODO wrong
    callProp(
      "replace",
      "{scope}",
      `subscriptions/${process.env.AZURE_SUBSCRIPTION_ID}`
    ),

    (url) => [url]
  );

const azClientGetPathsListWithDeps =
  ({ lives, config, methods }) =>
  ({ type, group }) =>
    pipe(
      tap(() => {
        assert(type);
        assert(group);
        assert(lives);
        assert(methods);
      }),
      lives.getByType({
        providerName: config.providerName,
        type,
        group,
      }),

      map(({ id }) =>
        pipe(
          tap((params) => {
            assert(id);
          }),
          () => methods,
          get("getAll.path", methods.get.path),
          tap((path) => {
            assert(path, `no getAll or get`);
          }),
          all({
            segments: callProp("split", "/"),
            start: pipe(() => id, callProp("split", "/"), size),
          }),
          ({ segments, start }) => segments.slice(start),
          callProp("join", "/"),
          prepend(`${id}/`)
        )()
      )
    )();

const azClientNumberOfDependenciesInPath = (path = "") =>
  pipe(
    () => path,
    callProp("split", "/"),
    reduce(
      (acc, value) =>
        pipe(
          () => value,
          switchCase(
            and(
              not(eq(() => value, "{subscriptionId}")),
              not(eq(() => value, "{scope}")),
              callProp("startsWith", "{")
            ),
            () => acc + 1,
            () => acc
          )
        )(),
      0
    )
  )();

const azClientPathList =
  ({
    numberOfDependenciesInPath,
    getPathsListNoDeps,
    methods,
    getPathsListWithDeps,
    config,
    apiVersion,
    operations,
    dependencies,
  }) =>
  ({ lives }) =>
    pipe(
      tap((params) => {
        assert(methods);
        assert(lives);
        assert(dependencies);
      }),
      () => methods,
      switchCase(
        and(
          get("getAll.path"),
          pipe(get("getAll.path"), eq(numberOfDependenciesInPath, 0))
        ),
        getPathsListNoDeps({ methods }),
        pipe(
          () => dependencies,
          values,
          filter(get("parent")),
          last,
          tap((dep) => {
            assert(dep);
          }),
          getPathsListWithDeps({ lives, config, methods })
        )
      ),
      map(
        append(
          queryParameters({
            apiVersion,
            queryParameters: operations.getAll.queryParameters,
          })
        )
      )
    )();

const azHttpClient = ({ config }) =>
  createHttpClientAzure({
    baseURL: AZURE_MANAGEMENT_BASE_URL,
    bearerToken: () => config.bearerToken(AZURE_MANAGEMENT_BASE_URL),
  });

export const AzClient = ({
  lives,
  spec,
  isInstanceUp = isInstanceUpDefault,
  isInstanceDown = isInstanceDownDefault,
  config,
  findTargetId = ({ path }) =>
    (result) =>
      pipe(
        () => result,
        get("id"),
        when(
          isEmpty,
          pipe(() => path, callProp("split", "?api-version"), first)
        )
      )(),
  pathUpdate = pipe(
    ({ id }) => `${id}${queryParameters({ apiVersion: spec.apiVersion })}`
  ),
}) =>
  pipe(
    {
      lives,
      spec,
      isInstanceUp,
      isInstanceDown,
      config,
      findTargetId,
      pathUpdate,
      findIdfromPath: azClientFindIdfromPath,
      getPathsListNoDeps: azClientGetPathsListNoDeps,
      getPathsListWithDeps: azClientGetPathsListWithDeps,
      numberOfDependenciesInPath: azClientNumberOfDependenciesInPath,
    },
    tap(({ lives, spec, config }) => {
      assert(lives);
      assert(spec);
      assert(spec.type);
      assert(config);
      assert(config.bearerToken);
    }),
    assign({
      base0: azClientBase0,
      httpClient: azHttpClient,
    }),
    assign({
      methods: azClientMethods,
      operations: azClientOperations,
      apiVersion: azClientApiVersion,
      dependencies: azClientDependencies,
      cannotBeDeleted: azClientCannotBeDeleted,
      managedByOther: azClientManagedByOther,
    }),
    tap(({ methods, dependencies, apiVersion }) => {
      assert(methods);
      assert(dependencies);
      assert(apiVersion);
    }),
    assign({
      findDependenciesFromList: azClientFindDependenciesFromList,
      findDependenciesFromCreate: azClientFindDependenciesFromCreate,
      pathGet: azClientPathGet,
      pathList: azClientPathList,
    }),
    assign({
      findDependenciesDefault: azClientFindDependenciesDefault,
    }),
    ({
      lives,
      spec,
      config,
      findDependenciesDefault,
      pathGet,
      methods,
      apiVersion,
      pathUpdate,
      pathList,
      findTargetId,
      isInstanceUp,
      isInstanceDown,
      managedByOther,
      httpClient,
      cannotBeDeleted,
    }) =>
      pipe(
        () => ({
          type: "azure",
          lives,
          spec,
          config,
          findName: spec.findName,
          findDependencies: spec.findDependencies ?? findDependenciesDefault,
          onResponseCreate: spec.onResponseCreate,
          onResponseList: spec.onResponseList ?? onResponseListDefault,
          decorate: spec.decorate,
          configDefault: spec.configDefault ?? configDefaultGeneric,
          pathGet,
          pathCreate: pathCreate({ methods, apiVersion }),
          pathUpdate,
          pathDelete: pathDelete({ methods, apiVersion }),
          pathList,
          listIsExpectedException: or(
            pipe(get("response.status"), (status) =>
              pipe(() => listExpectedExceptionCodes, includes(status))()
            ),
            pipe(get("response.data.message", ""), (message) =>
              pipe(
                () => listExpectedExceptionMessages,
                some((expectedMessage) => message.includes(expectedMessage))
              )()
            ),
            pipe(get("response.data", ""), (message) =>
              pipe(
                () => listExpectedExceptionMessages,
                some((expectedMessage) =>
                  pipe(() => message, includes(expectedMessage))()
                )
              )()
            )
          ),
          shouldRetryOnExceptionList: shouldRetryOnExceptionAzure,
          shouldRetryOnExceptionCreate: shouldRetryOnExceptionAzure,
          shouldRetryOnExceptionGetById: shouldRetryOnExceptionAzure,
          shouldRetryOnExceptionDelete: shouldRetryOnExceptionDeleteAzure,
          onCreateExpectedException: spec.onCreateExpectedException,
          findTargetId,
          verbCreate: verbCreateFromMethods(methods),
          verbUpdate: verbUpdateFromMethods(methods),
          onCreateFilterPayload,
          isInstanceUp,
          isInstanceDown,
          isDefault: spec.isDefault,
          cannotBeDeleted: ({ lives, config }) =>
            or(
              managedByOther({ lives, config }),
              cannotBeDeleted({ lives, config }),
              pipe(() => methods, get("delete"), isEmpty)
            ),
          managedByOther,
          httpClient,
        }),
        CoreClient
      )()
  );
