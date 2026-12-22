import assert from "node:assert";
import fs from "node:fs/promises";
import path from "node:path";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  flatten,
  get,
  map,
  pick,
  pipe,
  prepend,
  switchCase,
  tap,
} from "riocuru";

import { omitIfEmpty } from "@grucloud/core/Common.js";
import { md5FileBase64 } from "@grucloud/core/utils/md5.js";

import {
  getSharedAccessKeys,
  createContainerClient,
  getBlobServiceProperties,
  getBlobsByContainer,
  getContainerClient,
  getContainerName,
  setBlobServiceProperties,
  upsertBlob,
  getBlobName,
  upsert,
} from "./StorageUtils.js";

import { findDependenciesResourceGroup } from "../AzureCommon.js";

const group = "Storage";

export const fnSpecs = ({ config }) =>
  pipe(
    () => [
      {
        type: "BlobServiceProperties",
        dependencies: {
          resourceGroup: {
            type: "ResourceGroup",
            group: "Resources",
            name: "resourceGroupName",
            parent: true,
          },
          account: {
            type: "StorageAccount",
            group: "Storage",
            name: "accountName",
            parent: true,
          },
        },
        propertiesDefault: {
          properties: {
            staticWebsite: {
              enabled: false,
              indexDocument: undefined,
              defaultIndexDocumentPath: undefined,
              errorDocument404Path: undefined,
            },
            cors: [],
            deleteRetentionPolicy: {
              enabled: false,
              AllowPermanentDelete: "false",
              days: undefined,
            },
          },
        },
        //TODO
        pickPropertiesCreate: ["properties"],
        filterLive: pipe(get("pickPropertiesCreate"), pick),
        Client: ({ spec, config }) =>
          pipe(() => ({
            spec,
            findId: () => pipe(() => "id", get),
            findName: () => pipe(() => "storageAccountName", get),
            cannotBeDeleted: () => () => true,
            findDependencies: ({ live, lives }) => [
              findDependenciesResourceGroup({ live, lives, config }),
              {
                type: "StorageAccount",
                group: "Storage",
                ids: [pipe(() => live, get("id"))()],
              },
            ],
            create: upsert({ config }),
            update: upsert({ config }),
            getByName: ({ lives, name }) =>
              pipe(
                () => name,
                lives.getByName({
                  type: "StorageAccount",
                  group: "Storage",
                  providerName: config.providerName,
                }),
                tap((storageAccount) => {
                  assert(storageAccount);
                }),
                getBlobServiceProperties
              )(),
            getList: ({ lives }) =>
              pipe(
                lives.getByType({
                  type: "StorageAccount",
                  group: "Storage",
                  providerName: config.providerName,
                }),
                map.pool(10, getBlobServiceProperties)
              )(),
          }))(),
      },
      {
        type: "Blob",
        dependencies: {
          resourceGroup: {
            type: "ResourceGroup",
            group: "Resources",
            name: "resourceGroupName",
            parent: true,
          },
          account: {
            type: "StorageAccount",
            group: "Storage",
            parent: true,
          },
          container: {
            type: "BlobContainer",
            group: "Storage",
            parent: true,
          },
        },
        propertiesDefault: {
          properties: { serverEncrypted: true, accessTier: "Hot" },
        },
        pickPropertiesCreate: [
          "name",
          "properties.contentType",
          "properties.contentEncoding",
          "properties.contentLanguage",
        ],
        compare: pipe(
          all({
            targetMd5: ({ target, programOptions }) =>
              pipe(
                tap(() => {
                  assert(target);
                  assert(programOptions);
                }),
                () => target,
                get("source"),
                (source) =>
                  path.resolve(programOptions.workingDirectory, source),
                md5FileBase64
              )(),
            liveMd5: pipe(get("live.properties.contentMD5"), (contentMD5) =>
              new Buffer.from(contentMD5, "hex").toString("base64")
            ),
          }),
          switchCase(
            ({ targetMd5, liveMd5 }) => targetMd5 != liveMd5,
            ({ targetMd5, liveMd5 }) => ({
              liveDiff: { updated: { md5: liveMd5 } },
              targetDiff: { updated: { md5: targetMd5 } },
            }),
            () => ({})
          )
        ),
        filterLive: ({ pickPropertiesCreate }) =>
          pipe(
            tap((params) => {
              assert(pickPropertiesCreate);
            }),
            pick(pickPropertiesCreate),
            omitIfEmpty([
              "properties.contentEncoding",
              "properties.contentLanguage",
            ]),
            assign({
              source: pipe(get("name"), prepend("assets/")),
            })
          ),
        Client: ({ spec, config }) =>
          pipe(() => ({
            spec,
            findId: () =>
              pipe(
                get("id"),
                tap((id) => {
                  assert(id);
                })
              ),
            findName: () =>
              pipe(({ name, containerName }) => `${containerName}::${name}`),
            findDependencies: ({ live, lives }) => [
              findDependenciesResourceGroup({ live, lives, config }),
              // {
              //   type: "StorageAccount",
              //   group: "Storage",
              //   ids: [pipe([() => live, get("id")])()],
              // },
              {
                type: "BlobContainer",
                group: "Storage",
                ids: [
                  pipe(
                    () => live,
                    get("id"),
                    callProp("split", "/"),
                    callProp("slice", 0, -1),
                    callProp("join", "/")
                  )(),
                ],
              },
            ],
            create: upsertBlob({ config }),
            update: upsertBlob({ config }),
            destroy: ({ name, lives }) =>
              pipe(
                all({
                  containerClient: getContainerClient({ name, config, lives }),
                  blobName: () => getBlobName(name),
                }),
                ({ containerClient, blobName }) =>
                  containerClient.deleteBlob(blobName)
              )(),
            getByName: ({ lives, name }) =>
              pipe(
                tap(() => {
                  assert(name);
                }),
                () => name,
                callProp("split", "::"),
                callProp("slice", 0, -2),
                callProp("join", "::"),
                lives.getByName({
                  type: "StorageAccount",
                  group: "Storage",
                  providerName: config.providerName,
                }),
                tap((storageAccount) => {
                  assert(storageAccount);
                }),
                (storageAccount) =>
                  pipe(
                    () => storageAccount,
                    get("live"),
                    all({
                      containerClient: createContainerClient({
                        containerName: getContainerName(name),
                      }),
                      blobName: () => getBlobName(name),
                    }),
                    ({ containerClient, blobName }) =>
                      containerClient.getBlobClient(blobName),
                    callProp("getProperties"),
                    (properties) => ({
                      id: `${storageAccount.id}/${getContainerName(
                        name
                      )}/${getBlobName(name)}`,
                      name,
                      properties,
                    })
                  )()
              )(),
            getList: ({ lives }) =>
              pipe(
                lives.getByType({
                  type: "BlobContainer",
                  group: "Storage",
                  providerName: config.providerName,
                }),
                map.pool(10, getBlobsByContainer({ config, lives })),
                flatten
              )(),
          }))(),
      },
      {
        type: "StorageAccount",
        decorate: ({ httpClient, lives }) =>
          pipe(
            () => ({
              sharedAccessKeys: getSharedAccessKeys({ httpClient, config }),
            }),
            assign
          )(),
      },
      {
        type: "BlobContainer",
      },
    ],
    map(defaultsDeep({ group }))
  )();
