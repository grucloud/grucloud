import assert from "node:assert";
import fs from "node:fs/promises";
import querystring from "node:querystring";

import {
  and,
  assign,
  callProp,
  eq,
  find,
  first,
  get,
  last,
  pipe,
  some,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import {
  logError,
  axiosErrorToJSON,
  rejectAxiosError,
} from "@grucloud/core/Common.js";
import { md5FileBase64 } from "@grucloud/core/utils/md5.js";

import { retryCallOnError } from "@grucloud/core/Retry.js";

import { createAxiosMakerGoogle } from "../../GoogleCommon.js";
import GoogleClient from "../../GoogleClient.js";

import {
  GCP_STORAGE_BASE_URL,
  GCP_STORAGE_UPLOAD_URL,
} from "./GcpStorageCommon.js";
import { buildLabel } from "../../GoogleCommon.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpObject" });
import { tos } from "@grucloud/core/tos.js";

const findName = () => pipe(({ bucket, name }) => `${bucket}::${name}`);
const findId = () => get("id");
const findTargetId = () => get("id");

const objectPath = ({ bucket, name }) =>
  pipe(
    tap(() => {
      assert(bucket);
      assert(name);
    }),
    () => `/${bucket}/o/${querystring.escape(name)}`
  )();

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "Bucket",
        group: "storage",
        ids: pipe(
          () => live,
          get("bucket"),
          (bucket) => [
            pipe(
              lives.getByType({
                type: "Bucket",
                group: "storage",
                providerName: config.providerName,
              }),
              find(eq(get("live.name"), bucket)),
              get("id")
            )(),
          ]
        )(),
      },
    ];

const getObject = ({ axios, config }) =>
  tryCatch(
    pipe(
      objectPath,
      (path) =>
        retryCallOnError({
          name: `getObject ${path}`,
          fn: () => axios.get(path),
          config,
          isExpectedException: eq(get("response.status"), 404),
        }),
      get("data")
    ),
    rejectAxiosError({ prefix: "getObject" })
  );

const getByName =
  ({ axios, config }) =>
  ({ name, dependencies, properties }) =>
    pipe(
      tap((obj) => {
        logger.debug(`getByName ${name}`);
        assert(properties);
      }),
      () => name,
      callProp("split", "::"),
      ([bucket, name]) => getObject({ axios, config })({ bucket, name }),
      tap((result) => {
        logger.debug(`getByName name: ${name}, result: ${tos(result)}`);
      })
    )();

const putTo =
  ({ client, url }) =>
  (data) =>
    client.put(url, data);

const create =
  ({ axios, axiosUpload, config }) =>
  ({ name, payload, dependencies }) =>
    pipe(
      tap((obj) => {
        logger.info(`create ${name}`);
        assert(name, "missing name");
        assert(dependencies().bucket, "missing bucket dependencies");
      }),
      () =>
        retryCallOnError({
          name: `upload ${name} sessionId`,
          fn: pipe(
            () => payload.source,
            md5FileBase64,
            (md5Hash) =>
              axios.request(
                `/b/${
                  dependencies().bucket.name
                }/o?uploadType=resumable&name=${querystring.escape(
                  payload.name
                )}`,
                {
                  baseURL: GCP_STORAGE_UPLOAD_URL,
                  method: "POST",
                  data: {
                    ...payload,
                    metadata: buildLabel(config),
                    md5Hash,
                  },
                }
              )
          ),
          config,
        }),
      get("headers.location"),
      (sessionUri) =>
        retryCallOnError({
          name: `upload ${name} content`,
          fn: () =>
            pipe(
              () => payload.content ?? fs.readFile(payload.source),
              putTo({ client: axiosUpload, url: sessionUri })
            )(),
          config,
        }),
      get("data"),
      tap((obj) => {
        logger.info(`object created ${name}`);
      })
    )();

const destroy =
  ({ axios, config }) =>
  ({ live }) =>
    pipe(
      () => live,
      tryCatch(
        pipe(
          tap(({ bucket, name }) => {
            assert(bucket);
            assert(name);
            logger.info(`destroy object name: ${bucket}::${name}`);
          }),
          objectPath,
          (path) =>
            retryCallOnError({
              name: `destroy object ${path}`,
              fn: () => axios.delete(path),
              config,
            }),
          get("data"),
          tap(() => {
            logger.debug(`destroyed object ${live.id}`);
          })
        ),
        pipe(
          tap((error, { bucket, name }) =>
            logError({ prefix: `destroyed ${bucket}::${name}`, error })
          ),
          axiosErrorToJSON,
          (error) => Promise.reject(error)
        )
      )
    )();

export const GcpObject = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  assign({
    client: ({ spec, config }) => GoogleClient({ spec, config, findTargetId }),
    axios: ({ config }) =>
      createAxiosMakerGoogle({
        baseURL: GCP_STORAGE_BASE_URL,
        url: "/b",
        config,
      }),
    axiosUpload: ({ config }) =>
      createAxiosMakerGoogle({
        baseURL: GCP_STORAGE_BASE_URL,
        config,
        contentType: "application/x-www-form-urlencoded",
      }),
  }),
  ({ client, axios, axiosUpload, config }) => ({
    ...client,
    findName,
    findId,
    create: create({ axios, axiosUpload, config }),
    update: create({ axios, axiosUpload, config }),
    destroy: destroy({ axios, config }),
    getByName: getByName({ axios, config }),
    findDependencies: findDependencies({ config }),
  })
);

export const isGcpObjectOurMinion = ({ resource, config }) =>
  pipe(
    tap(() => {
      assert(config.managedByKey);
    }),
    () => resource,
    switchCase(
      Boolean,
      pipe(
        get("metadata", {}),
        Object.entries,
        some(
          and(eq(first, config.managedByKey), eq(last, config.managedByValue))
        ),
        tap((isMinion) => {
          logger.debug(`isOurMinion: ${isMinion}`);
        })
      ),
      undefined
    )
  )();
