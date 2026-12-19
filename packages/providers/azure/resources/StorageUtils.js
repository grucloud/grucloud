import assert from "node:assert";
import fsSync from "node:fs";

import fs from "node:fs/promises";
import path from "node:path";
import rubico from "rubico";
const { pipe, get, tap, map, pick, tryCatch, fork } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, last } = rubicoX;
import {
  BlobServiceClient,
  ContainerClient,
  StorageSharedKeyCredential,
} from "@azure/storage-blob";

const getStorageAccountName = pipe([
  callProp("split", "::"),
  callProp("slice", 0, 2),
  callProp("join", "::"),
]);
export { getStorageAccountName };

const getContainerName = (fullName) =>
  pipe([
    () => fullName,
    callProp("split", "::"),
    (arr) => arr[2],
    tap((containerName) => {
      assert(containerName);
    }),
  ])();

export { getContainerName };

const getBlobName = pipe([callProp("split", "::"), last]);
export { getBlobName };

const storageAccountNameFromId = pipe([
  get("id"),
  callProp("split", "/"),
  (ids) => `${ids[4]}::${ids[8]}`,
  tap((params) => {
    assert(true);
  }),
]);

export const getSharedAccessKeys =
  ({ axios }) =>
  (account) =>
    pipe([
      tap(() => {
        assert(account);
        assert(axios);
      }),
      tryCatch(
        pipe([
          () => axios.post(`${account.id}/listKeys?api-version=2021-04-01`),
          get("data.keys"),
          tap((keys) => {
            assert(keys);
          }),
        ]),
        (error) =>
          pipe([
            tap((params) => {
              assert(true);
            }),
            () => error,
          ])()
      ),
    ])();

const createBlobServiceClient = ({ name, sharedAccessKeys }) =>
  pipe([
    tap(() => {
      assert(name);
      assert(sharedAccessKeys);
    }),
    () => new StorageSharedKeyCredential(name, sharedAccessKeys[0].value),
    (sharedKeyCredential) =>
      new BlobServiceClient(
        `https://${name}.blob.core.windows.net`,
        sharedKeyCredential
      ),
  ])();

const createContainerClient =
  ({ containerName }) =>
  ({ name, sharedAccessKeys }) =>
    pipe([
      tap(() => {
        assert(containerName);
        assert(name);
        assert(Array.isArray(sharedAccessKeys));
      }),
      () => new StorageSharedKeyCredential(name, sharedAccessKeys[0].value),
      (sharedKeyCredential) =>
        new ContainerClient(
          `https://${name}.blob.core.windows.net/${containerName}`,
          sharedKeyCredential
        ),
    ])();

export { createContainerClient };

export const getBlobServiceProperties = ({ live, name }) =>
  pipe([
    tap(() => {
      assert(live);
      assert(live.name);
      assert(name);
    }),
    () => live,
    createBlobServiceClient,
    callProp("getProperties"),
    tap((props) => {
      assert(props);
    }),
    //TODO more?
    pick(["staticWebsite", "cors", "deleteRetentionPolicy"]),
    (properties) => ({
      name: live.name,
      storageAccountName: name,
      id: live.id,
      properties,
    }),
  ])();

const getStorageAccountByName = ({ lives, config }) =>
  pipe([
    tap((name) => {
      assert(name);
    }),
    lives.getByName({
      type: "StorageAccount",
      group: "Storage",
      providerName: config.providerName,
    }),
    tap((storageAccount) => {
      assert(storageAccount);
    }),
    get("live"),
  ]);

export const getBlobsByContainer =
  ({ config, lives }) =>
  ({ live, name }) =>
    pipe([
      tap(() => {
        assert(live);
        assert(config);
        assert(lives);
      }),
      () => live,
      storageAccountNameFromId,
      getStorageAccountByName({ lives, config }),
      createContainerClient({ containerName: live.name }),
      callProp("listBlobsFlat"),
      async (blobsIt) => {
        //TODO it is ugly
        let blobs = [];
        for await (const blob of blobsIt) {
          blobs.push({
            containerName: name,
            id: `${live.id}/${blob.name}`,
            ...blob,
          });
        }
        return blobs;
      },
      tap((params) => {
        assert(true);
      }),
    ])();

const getContainerClient = ({ name, config, lives }) =>
  pipe([
    tap((params) => {
      assert(name);
      assert(config);
      assert(lives);
    }),
    () => name,
    getStorageAccountName,
    getStorageAccountByName({ lives, config }),
    createContainerClient({
      containerName: getContainerName(name),
    }),
  ]);

export { getContainerClient };

const setBlobServiceProperties =
  ({ payload }) =>
  ({ live }) =>
    pipe([
      tap(() => {
        assert(live);
        assert(payload);
        assert(payload.properties);
      }),
      () => live,
      createBlobServiceClient,
      callProp("setProperties", payload.properties),
    ])();
export { setBlobServiceProperties };

export const upsertBlob =
  ({ config }) =>
  ({ name, payload, lives, programOptions }) =>
    pipe([
      tap((params) => {
        assert(name);
        assert(payload);
        assert(payload.source);
        assert(payload.properties.contentType);
        assert(lives);
        assert(programOptions);
      }),
      fork({
        containerClient: getContainerClient({
          name,
          config,
          lives,
        }),
        blobName: () => getBlobName(name),
        buffer: pipe([
          () => path.resolve(programOptions.workingDirectory, payload.source),
          fs.readFile,
        ]),
        blobHTTPHeaders: () => ({
          /*blobCacheControl: "blobCacheControl",
      blobContentDisposition: "blobContentDisposition",
      blobContentEncoding: "blobContentEncoding",
      blobContentLanguage: "blobContentLanguage",
      */
          blobContentType: payload.properties.contentType,
        }),
      }),
      ({ containerClient, blobName, buffer, blobHTTPHeaders }) =>
        containerClient.uploadBlockBlob(blobName, buffer, buffer.length, {
          blobHTTPHeaders,
          //metadata: {},
        }),
    ])();

export const readStreamToLocalFileWithLogs = async ({ readStream, fileName }) =>
  new Promise((resolve, reject) => {
    assert(readStream);
    assert(fileName);
    const writeStream = fsSync.createWriteStream(fileName);
    let error;
    readStream.on("error", (err) => {
      if (!error) {
        error = err;
      }
      readStream.emit("end");
    });

    writeStream.on("error", (err) => {
      if (!error) {
        error = err;
      }
    });
    writeStream.on("close", () => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });

    readStream.pipe(writeStream);
  });

export const upsert =
  ({ config }) =>
  ({ name, payload, lives }) =>
    pipe([
      tap((params) => {
        assert(name);
        assert(payload);
        assert(lives);
      }),
      () => name,
      lives.getByName({
        type: "StorageAccount",
        group: "Storage",
        providerName: config.providerName,
      }),
      tap((storageAccount) => {
        assert(storageAccount);
      }),
      setBlobServiceProperties({ payload }),
    ])();
