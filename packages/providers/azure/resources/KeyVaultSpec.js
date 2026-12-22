import assert from "node:assert";
import {
  assign,
  callProp,
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  map,
  not,
  objOf,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  tryCatch,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildGetId } from "@grucloud/core/Common.js";

import {
  findDependenciesResourceGroup,
  configDefaultGeneric,
  createHttpClientAzure,
  AZURE_KEYVAULT_AUDIENCE,
} from "../AzureCommon.js";

const group = "KeyVault";

const decorateKey =
  ({ config }) =>
  (resource) =>
    pipe(
      () => resource,
      tryCatch(
        pipe(
          get(`properties.keyUri`),
          tap((baseURL) => {
            assert(baseURL);
          }),
          (baseURL) => ({
            baseURL,
            bearerToken: () => config.bearerToken(AZURE_KEYVAULT_AUDIENCE),
          }),
          createHttpClientAzure,
          callProp("get", "?api-version=7.2"),
          get("data.key")
        ),
        (error) =>
          pipe(
            tap((params) => {
              assert(error);
            }),
            () => ({ error: error.message })
          )()
      ),
      (properties) => pipe(() => resource, defaultsDeep({ properties }))()
    )();

const assignVersions = ({ uri, config }) =>
  assign({
    versions: pipe(
      tryCatch(
        pipe(
          get(`properties.${uri}`),
          tap((baseURL) => {
            assert(baseURL);
          }),
          (baseURL) => ({
            baseURL,
            bearerToken: () => config.bearerToken(AZURE_KEYVAULT_AUDIENCE),
          }),
          createHttpClientAzure,
          callProp("get", "/versions?api-version=7.2"),
          get("data.value")
        ),
        (error) =>
          pipe(
            tap((params) => {
              assert(error);
            }),
            () => ({ error: error.message })
          )()
      )
    ),
  });

const assignIam = ({ httpClient, uri, config }) =>
  assign({
    iam: ({ id, properties }) =>
      pipe(
        tap((params) => {
          assert(id);
        }),
        () => httpClient,
        callProp(
          "get",
          `${id}/providers/Microsoft.Authorization/roleAssignments?api-version=2015-07-01`
        ),
        get("data.value")
      )(),
  });

const findResourceByPrincipalId =
  ({ lives }) =>
  ({ objectId }) =>
    pipe(
      tap((params) => {
        assert(objectId);
      }),
      () => lives,
      find(eq(get("live.identity.principalId"), objectId()))
    )();

const assignObjectId =
  ({ lives, providerConfig }) =>
  (policy) =>
    pipe(
      tap(() => {
        assert(policy);
      }),
      () => policy,
      findResourceByPrincipalId({ lives }),
      (resource) =>
        pipe(
          () => policy,
          when(
            not(() => isEmpty(resource)),
            assign({
              objectId: pipe(
                () => resource,
                buildGetId({
                  id: resource.id,
                  path: "live.identity.principalId",
                  providerConfig,
                }),
                (result) => () => result
              ),
            })
          )
        )()
    )();

export const fnSpecs = ({ config }) =>
  pipe(
    () => [
      {
        type: "Key",
        decorate: () =>
          pipe(
            decorateKey({ config }),
            assignVersions({ uri: "keyUri", config })
          ),
        onCreateExpectedException: pipe(
          eq(
            get("response.data.error.code"),
            "KeyCreationParametersDidNotMatchExistingKey"
          )
        ),
      },
      {
        type: "Secret",
        // TODO remove
        omitProperties: [
          "properties.secretUri",
          "properties.secretUriWithVersion",
          "properties.attributes.created",
          "properties.attributes.updated",
        ],
        pickPropertiesCreate: [
          "tags",
          "properties.value",
          "properties.contentType",
          "properties.attributes.enabled",
        ],
        decorate: () =>
          pipe(() => ({ uri: "secretUri", config }), assignVersions)(),
      },
      {
        type: "Vault",
        dependencies: {
          resourceGroup: {
            type: "ResourceGroup",
            group: "Resources",
            name: "resourceGroupName",
            parent: true,
          },
          subnets: {
            type: "Subnet",
            group: "Network",
            createOnly: "true",
            list: true,
          },
        },
        decorate: ({ httpClient }) =>
          pipe(() => ({ httpClient, uri: "vaultUri", config }), assignIam)(),
        findDependencies: ({ live, lives }) => [
          findDependenciesResourceGroup({ live, lives, config }),
          {
            type: "Subnet",
            group: "Network",
            ids: pipe(
              () => live,
              get("properties.networkAcls.virtualNetworkRules"),
              pluck("id")
            )(),
          },
        ],
        configDefault: ({ properties, dependencies, config, spec }) =>
          pipe(
            () => properties,
            when(
              () => dependencies.subnets,
              defaultsDeep({
                properties: {
                  networkAcls: {
                    virtualNetworkRules: pipe(
                      () => dependencies,
                      get("subnets", []),
                      map((subnet) =>
                        pipe(
                          () => getField(subnet, "id"),
                          callProp("toLowerCase"),
                          objOf("id")
                        )()
                      )
                    )(),
                  },
                },
              })
            ),
            defaultsDeep(
              configDefaultGeneric({ properties, dependencies, config, spec })
            )
          )(),
        //TODO remove
        omitProperties: [
          "id",
          "type",
          "location",
          "systemData",
          "properties.vaultUri", // fix azure spec
          "properties.tenantId",
          "properties.hsmPoolResourceId",
          "properties.createMode",
          "properties.provisioningState",
          "properties.privateEndpointConnections",
          "properties.networkAcls.virtualNetworkRules",
        ],
        filterLive: ({
          pickPropertiesCreate,
          omitProperties,
          lives,
          providerConfig,
        }) =>
          pipe(
            tap((params) => {
              assert(pickPropertiesCreate);
              assert(omitProperties);
              assert(lives);
            }),
            pick(["name", ...pickPropertiesCreate]),
            omit(omitProperties),
            assign({
              properties: pipe(
                get("properties"),
                assign({
                  tenantId: () => () => "`" + "${config.tenantId}" + "`",
                  accessPolicies: pipe(
                    get("accessPolicies"),
                    map(
                      pipe(
                        assignObjectId({ lives, providerConfig }),
                        when(
                          eq(get("tenantId"), config.tenantId),
                          assign({
                            tenantId: pipe(
                              () => () => "`" + "${config.tenantId}" + "`"
                            ),
                          })
                        )
                      )
                    )
                  ),
                })
              ),
            })
          ),
      },
    ],
    map(defaultsDeep({ group }))
  )();
