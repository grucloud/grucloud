import assert from "node:assert";
import rubico from "rubico";
const {
  filter,
  eq,
  map,
  pipe,
  get,
  tap,
  fork,
  tryCatch,
  assign,
  any,
  switchCase,
  not,
  or,
} = rubico;
import rubicoX from "rubico/x/index.js";
const { size, when, uniq, pluck, callProp, isEmpty, values, includes } =
  rubicoX;
import pluralize from "pluralize";

import path from "node:path";
import CoreProvider from "@grucloud/core/CoreProvider.js";
import { createProjectAzure } from "@grucloud/core/cli/providers/createProjectAzure.js";
import { writeConfigToFile } from "@grucloud/core/cli/createProject.js";

import { mergeConfig } from "@grucloud/core/ProviderCommon.js";
import {
  AZURE_MANAGEMENT_BASE_URL,
  AZURE_KEYVAULT_AUDIENCE,
  createAxiosAzure,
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
  pipe([
    when(
      () => commandOptions.resourceGroup,
      (live) =>
        pipe([
          () => commandOptions.resourceGroup,
          any((rg) =>
            pipe([
              () => live.id,
              callProp("toUpperCase"),
              includes(`RESOURCEGROUPS/${rg.toUpperCase()}`),
            ])()
          ),
        ])()
    ),
  ]);

const getListHof = ({ getList, spec }) =>
  tryCatch(
    (liveParam) =>
      pipe([
        tap((param) => {
          //logger.debug(`getList ${spec.groupType}`);
        }),
        () => liveParam,
        getList,
        tap((items) => {
          Array.isArray(items);
        }),
        filter(filterByResourceGroup({ commandOptions: liveParam.options })),
        filter(not(isEmpty)),
        (items) => ({ items, total: size(items) }),
        tap(({ total, items }) => {
          //logger.debug(`getList ${spec.groupType} total: ${total}`);
        }),
      ])(),
    (error) =>
      pipe([
        tap((params) => {
          logger.error(`getList #${spec.groupType}, ${error}`);
        }),
        () => {
          throw error;
        },
      ])()
  );

export const AzureProvider = ({
  name = "azure",
  config,
  configs = [],
  ...other
}) => {
  const mandatoryEnvs = [
    "AZURE_TENANT_ID",
    "AZURE_SUBSCRIPTION_ID",
    "AZURE_CLIENT_ID",
  ];

  const bearerTokenMap = {};
  let _livesTypes = [];
  let _objectId;

  const axios = createAxiosAzure({
    baseURL: AZURE_MANAGEMENT_BASE_URL,
    bearerToken: () => bearerTokenMap[AZURE_MANAGEMENT_BASE_URL],
  });

  const authorizeByResource = (params) => (resource) =>
    pipe([
      () => params,
      AzAuthorize({ resource }),
      tap((bearerToken) => {
        bearerTokenMap[resource] = bearerToken;
      }),
    ])();

  const listTypes = pipe([
    () =>
      `/subscriptions/${process.env.AZURE_SUBSCRIPTION_ID}/resources?api-version=2021-04-01`,
    axios.get,
    get("data.value"),
    pluck("type"),
    uniq,
    tap((livesTypes) => {
      logger.info(`livesTypes: ${livesTypes}`);
      _livesTypes = livesTypes;
    }),
  ]);

  const fetchObjectId = () =>
    pipe([
      () => ({
        baseURL: AZURE_GRAPH_BASE_URL,
        bearerToken: () => bearerTokenMap[AZURE_GRAPH_BASE_URL],
      }),
      createAxiosAzure,
      callProp(
        "get",
        `v1.0/servicePrincipals(appId='${process.env.AZURE_CLIENT_ID}')`
      ),
      get("data.id"),
      tap((id) => {
        assert(id, "fetchObjectId");
      }),
      (id) => (_objectId = id),
    ])();

  const start = pipe([
    tap(() => {
      checkEnv(mandatoryEnvs);
      logger.info(`start AZURE_LOCATION: '${process.env.AZURE_LOCATION}'`);
    }),
    () => AUDIENCES,
    map.pool(
      5,
      authorizeByResource({
        tenantId: process.env.AZURE_TENANT_ID,
        appId: process.env.AZURE_CLIENT_ID,
        password: process.env.AZURE_CLIENT_SECRET,
      })
    ),
    tap(fetchObjectId),
    listTypes,
  ]);
  const configProviderDefault = {
    bearerToken: pipe([
      (audience) => bearerTokenMap[audience],
      tap((params) => {
        assert(true);
      }),
    ]),
    retryCount: 15 * 12,
    retryDelay: 10e3,
    subscriptionId: process.env.AZURE_SUBSCRIPTION_ID,
    tenantId: process.env.AZURE_TENANT_ID,
    appId: process.env.AZURE_CLIENT_ID,
    location: process.env.AZURE_LOCATION,
    objectId: () => _objectId,
  };

  const makeConfig = () =>
    mergeConfig({ configDefault: configProviderDefault, config, configs });

  const info = () => ({
    subscriptionId: process.env.AZURE_SUBSCRIPTION_ID,
    tenantId: process.env.AZURE_TENANT_ID,
    appId: process.env.AZURE_CLIENT_ID,
    config: makeConfig(),
  });

  const configRead = ({ programOptions }) =>
    pipe([
      tryCatch(
        pipe([
          () => path.resolve(programOptions.workingDirectory, "config.js"),
          require,
          (fnConfig) => fnConfig(),
        ]),
        (error) => {
          return undefined;
        }
      ),
    ])();

  const init = ({ programOptions }) =>
    pipe([
      tap(() => {
        assert(programOptions.workingDirectory);
      }),
      fork({
        config: pipe([() => ({ programOptions }), configRead]),
        dirs: () => ({
          destination: path.resolve(programOptions.workingDirectory),
        }),
      }),
      assign({ projectName: get("config.projectName", "my-az-project") }),
      createProjectAzure({}),
      writeConfigToFile,
    ])();

  const isGroupTypeIncluded = ({ group, type }) =>
    pipe([
      tap((livesTypes) => {
        assert(group);
        assert(type);
        assert(livesTypes);
      }),
      any(
        callProp(
          "match",
          new RegExp(`^Microsoft.${group}/${pluralize.plural(type)}$`, "ig")
        )
      ),
    ]);

  const filterClient = pipe([
    tap((params) => {
      assert(true);
    }),
    switchCase([
      or([
        () => isEmpty(_livesTypes),
        pipe([
          get("spec.type"),
          (type) => pipe([() => ResourceInclusionList, includes(type)])(),
        ]),
      ]),
      () => true,
      pipe([
        get("spec"),
        ({ group, type, dependencies }) =>
          pipe([
            () => dependencies,
            filter(get("parent")),
            filter(not(eq(get("type"), "ResourceGroup"))),
            values,
            (deps) => [...deps, { group, type }],
            any((dep) => pipe([() => _livesTypes, isGroupTypeIncluded(dep)])()),
          ])(),
      ]),
    ]),
    tap((params) => {
      assert(true);
    }),
  ]);

  return {
    ...CoreProvider({
      ...other,
      type: "azure",
      name,
      mandatoryConfigKeys: ["location"],
      makeConfig,
      fnSpecs,
      start,
      info,
      init,
      filterClient,
      generateCode: ({ commandOptions, programOptions, providers }) =>
        generateCode({
          providers,
          providerName: name,
          providerConfig: makeConfig(),
          specs: fnSpecs(makeConfig()),
          commandOptions,
          programOptions,
        }),
      getListHof,
    }),
  };
};
