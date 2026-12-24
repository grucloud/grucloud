import assert from "node:assert";
import { createRequire } from "node:module";
import {
  all,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  get,
  identity,
  includes,
  isEmpty,
  map,
  or,
  pipe,
  pluck,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  uniq,
  values,
  when,
  applyTo,
} from "riocuru";
import { plural } from "@grucloud/pluralize";

import path from "node:path";
import CoreProvider from "@grucloud/core/CoreProvider.js";
import { createProjectAzure } from "@grucloud/core/cli/providers/createProjectAzure.js";
import { writeConfigToFile } from "@grucloud/core/cli/createProject.js";

import { mergeConfig } from "@grucloud/core/ProviderCommon.js";
import {
  AZURE_MANAGEMENT_BASE_URL,
  AZURE_KEYVAULT_AUDIENCE,
  createHttpClientAzure,
  AZURE_GRAPH_BASE_URL,
} from "./AzureCommon.js";
import { AzAuthorize } from "./AzAuthorize.js";
import { checkEnv } from "@grucloud/core/Utils.js";
import { generateCode } from "./Az2gc.js";
import { fnSpecs } from "./AzureSpec.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AzureProvider" });

const AUDIENCES = [
  AZURE_MANAGEMENT_BASE_URL,
  AZURE_KEYVAULT_AUDIENCE,
  AZURE_GRAPH_BASE_URL,
];

const ResourceInclusionList = [
  "ResourceGroup",
  "UserAssignedIdentity",
  "RoleAssignment",
  "RoleDefinition", //Authorization
];

const filterByResourceGroup = ({ commandOptions }) =>
  pipe(
    when(
      () => commandOptions.resourceGroup,
      (live) =>
        pipe(
          () => commandOptions.resourceGroup,
          some((rg) =>
            pipe(
              () => live.id,
              callProp("toUpperCase"),
              includes(`RESOURCEGROUPS/${rg.toUpperCase()}`)
            )()
          )
        )()
    )
  );

const getListHof = ({ getList, spec }) =>
  tryCatch(
    (liveParam) =>
      pipe(
        () => liveParam,
        getList,
        tap((items) => {
          Array.isArray(items);
        }),
        filter(filterByResourceGroup({ commandOptions: liveParam.options })),
        filterOut(isEmpty),
        all({ items: identity, total: size })
      )(),
    (error) =>
      pipe(
        tap((params) => {
          logger.error(`getList #${spec.groupType}, ${error}`);
        }),
        () => Promise.reject(error)
      )()
  );

const mandatoryEnvs = [
  "AZURE_TENANT_ID",
  "AZURE_SUBSCRIPTION_ID",
  "AZURE_CLIENT_ID",
];

const require = createRequire(import.meta.url);

const configRead = ({ programOptions }) =>
  tryCatch(
    pipe(
      () => path.resolve(programOptions.workingDirectory, "config.js"),
      require,
      applyTo()
    ),
    () => undefined
  )();

const init = ({ programOptions }) =>
  pipe(
    tap(() => {
      assert(programOptions.workingDirectory);
    }),
    all({
      config: pipe(() => ({ programOptions }), configRead),
      dirs: () => ({
        destination: path.resolve(programOptions.workingDirectory),
      }),
    }),
    assign({ projectName: get("config.projectName", "my-az-project") }),
    createProjectAzure({}),
    writeConfigToFile
  )();

const isGroupTypeIncluded = ({ group, type }) =>
  pipe(
    () => plural(type),
    (types) => new RegExp(`^Microsoft.${group}/${types}$`, "ig"),
    (groupTypeRegExp) =>
      pipe(
        tap((livesTypes) => {
          assert(group);
          assert(type);
          assert(livesTypes);
        }),
        some(callProp("match", groupTypeRegExp))
      )
  )();

export const AzureProvider = ({
  name = "azure",
  config,
  configs = [],
  ...other
}) =>
  pipe(
    // Set by start and read later: assign copies its input, so what changes is kept in one shared object.
    () => ({
      bearerTokenMap: {},
      session: { livesTypes: [], objectId: undefined },
    }),
    assign({
      httpClient: (state) =>
        pipe(
          () => ({
            baseURL: AZURE_MANAGEMENT_BASE_URL,
            bearerToken: () => state.bearerTokenMap[AZURE_MANAGEMENT_BASE_URL],
          }),
          createHttpClientAzure
        )(),
      authorizeByResource: (state) => (params) => (resource) =>
        pipe(
          () => params,
          AzAuthorize({ resource }),
          tap((bearerToken) => {
            state.bearerTokenMap[resource] = bearerToken;
          })
        )(),
      fetchObjectId: (state) =>
        pipe(
          () => ({
            baseURL: AZURE_GRAPH_BASE_URL,
            bearerToken: () => state.bearerTokenMap[AZURE_GRAPH_BASE_URL],
          }),
          createHttpClientAzure,
          callProp(
            "get",
            `v1.0/servicePrincipals(appId='${process.env.AZURE_CLIENT_ID}')`
          ),
          get("data.id"),
          tap((id) => {
            assert(id, "fetchObjectId");
            state.session.objectId = id;
          })
        ),
      configProviderDefault: (state) => ({
        bearerToken: (audience) =>
          pipe(state, get(["bearerTokenMap", audience])),
        retryCount: 15 * 12,
        retryDelay: 10e3,
        subscriptionId: process.env.AZURE_SUBSCRIPTION_ID,
        tenantId: process.env.AZURE_TENANT_ID,
        appId: process.env.AZURE_CLIENT_ID,
        location: process.env.AZURE_LOCATION,
        objectId: () => state.session.objectId,
      }),
      filterClient: (state) =>
        switchCase(
          or(
            () => isEmpty(state.session.livesTypes),
            pipe(get("spec.type"), (type) =>
              pipe(() => ResourceInclusionList, includes(type))()
            )
          ),
          true,
          pipe(get("spec"), ({ group, type, dependencies }) =>
            pipe(
              () => dependencies,
              filter(get("parent")),
              filterOut(eq(get("type"), "ResourceGroup")),
              values,
              (deps) => [...deps, { group, type }],
              some((dep) =>
                pipe(() => state.session.livesTypes, isGroupTypeIncluded(dep))()
              )
            )()
          )
        ),
    }),
    assign({
      listTypes: (state) =>
        pipe(
          () =>
            `/subscriptions/${process.env.AZURE_SUBSCRIPTION_ID}/resources?api-version=2021-04-01`,
          state.httpClient.get,
          get("data.value"),
          pluck("type"),
          uniq,
          tap((livesTypes) => {
            logger.info(`livesTypes: ${livesTypes}`);
            state.session.livesTypes = livesTypes;
          })
        ),
      makeConfig: (state) => () =>
        mergeConfig({
          configDefault: state.configProviderDefault,
          config,
          configs,
        }),
    }),
    assign({
      start: (state) =>
        pipe(
          tap(() => {
            checkEnv(mandatoryEnvs);
            logger.info(
              `start AZURE_LOCATION: '${process.env.AZURE_LOCATION}'`
            );
          }),
          () => AUDIENCES,
          map.pool(
            5,
            state.authorizeByResource({
              tenantId: process.env.AZURE_TENANT_ID,
              appId: process.env.AZURE_CLIENT_ID,
              password: process.env.AZURE_CLIENT_SECRET,
            })
          ),
          tap(state.fetchObjectId),
          state.listTypes
        ),
      info: (state) => () => ({
        subscriptionId: process.env.AZURE_SUBSCRIPTION_ID,
        tenantId: process.env.AZURE_TENANT_ID,
        appId: process.env.AZURE_CLIENT_ID,
        config: state.makeConfig(),
      }),
    }),
    (state) => ({
      ...other,
      type: "azure",
      name,
      mandatoryConfigKeys: ["location"],
      makeConfig: state.makeConfig,
      fnSpecs,
      start: state.start,
      info: state.info,
      init,
      filterClient: state.filterClient,
      generateCode: ({ commandOptions, programOptions, providers }) =>
        pipe(
          all({
            providers,
            providerName: name,
            providerConfig: () => state.makeConfig(),
            specs: pipe(() => state.makeConfig(), fnSpecs),
            commandOptions,
            programOptions,
          }),
          generateCode
        )(),
      getListHof,
    }),
    // Returned as is: a spread would freeze its config and lives getters.
    CoreProvider
  )();
