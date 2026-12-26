import assert from "node:assert";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  find,
  get,
  includes,
  map,
  not,
  pipe,
  tap,
  when,
} from "riocuru";
import path from "node:path";

import {
  readModel,
  generatorMain,
  createWritersSpec,
  filterModel,
} from "@grucloud/core/generatorUtils.js";
import { configTpl } from "./configTpl.js";

import {
  getStorageAccountName,
  createContainerClient,
  getContainerName,
  getBlobName,
  readStreamToLocalFileWithLogs,
} from "./resources/StorageUtils.js";

const downloadBlobs = ({ lives, commandOptions, programOptions }) =>
  pipe(
    () => lives,
    filter(eq(get("groupType"), "Storage::Blob")),
    map(({ name }) =>
      pipe(
        () => name,
        getStorageAccountName,
        (storageAccountName) =>
          pipe(
            () => lives,
            find(
              and(
                eq(get("groupType"), "Storage::StorageAccount"),
                eq(get("name"), storageAccountName)
              )
            ),
            get("live"),
            all({
              containerClient: createContainerClient({
                containerName: getContainerName(name),
              }),
              blobName: () => getBlobName(name),
            }),
            ({ containerClient, blobName }) =>
              containerClient.getBlobClient(blobName),
            callProp("download", 0, undefined),
            (handle) =>
              pipe(
                all({
                  readStream: () => handle.readableStreamBody,
                  fileName: () =>
                    path.resolve(
                      programOptions.workingDirectory,
                      "assets",
                      getBlobName(name)
                    ),
                }),
                readStreamToLocalFileWithLogs
              )()
          )()
      )()
    )
  )();

const downloadAssets = ({ specs, commandOptions, programOptions }) =>
  pipe(
    tap((params) => {
      assert(specs);
    }),
    all({
      lives: readModel({
        writersSpec: createWritersSpec(specs),
        commandOptions,
        programOptions,
      }),
    }),

    ({ lives }) =>
      pipe(() => ({ lives, commandOptions, programOptions }), downloadBlobs)()
  )();

const replaceLocation = (providerConfig) =>
  pipe(
    tap((params) => {
      assert(providerConfig);
    }),
    when(
      get("location"),
      assign({
        location: ({ location }) =>
          pipe(
            () => location,
            // "UK West" => "ukwest"
            callProp("toLowerCase"),
            callProp("replaceAll", " ", ""),
            when(
              includes(providerConfig.location),
              pipe(
                callProp(
                  "replaceAll",
                  providerConfig.location,
                  "config.location"
                ),
                (resource) => () => resource
              )
            )
          )(),
      })
    )
  );

const azFilterModel = ({ providerConfig }) =>
  pipe(
    filterModel({ field: "tags" }),

    map(assign({ live: pipe(get("live"), replaceLocation(providerConfig)) }))
  );

export const generateCode = ({
  specs,
  providers,
  providerName,
  providerConfig,
  commandOptions,
  programOptions,
}) =>
  pipe(
    tap(() => {
      assert(specs);
      assert(providerName);
    }),
    all({
      providers,
      name: "az2gc",
      providerConfig: () => providerConfig,
      providerType: "azure",
      providerName,
      specs,
      commandOptions,
      programOptions,
      configTpl: () => configTpl,
      filterModel: pipe(() => ({ providerConfig }), azFilterModel),
    }),
    generatorMain,
    tap.if(
      pipe(() => commandOptions, not(get("skipAssets"))),
      pipe(() => ({ specs, commandOptions, programOptions }), downloadAssets)
    )
  )();
