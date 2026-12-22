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
  httpErrorToJSON,
  rejectHttpError,
} from "@grucloud/core/Common.js";
import { md5FileBase64 } from "@grucloud/core/utils/md5.js";

import { retryCallOnError } from "@grucloud/core/Retry.js";

import { createHttpClientGoogle } from "../../GoogleCommon.js";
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

const getObject = ({ httpClient, config }) =>
  tryCatch(
    pipe(
      objectPath,
      (path) => ({
        name: `getObject ${path}`,
        fn: () => httpClient.get(path),
        config,
        isExpectedException: eq(get("response.status"), 404),
      }),
      retryCallOnError,
      get("data")
    ),
    rejectHttpError({ prefix: "getObject" })
  );

const getByName =
  ({ httpClient, config }) =>
  ({ name, dependencies, properties }) =>
    pipe(
      tap((obj) => {
        logger.debug(`getByName ${name}`);
        assert(properties);
      }),
      () => name,
      callProp("split", "::"),
      ([bucket, name]) => getObject({ httpClient, config })({ bucket, name }),
      tap((result) => {
        logger.debug(`getByName name: ${name}, result: ${tos(result)}`);
      })
    )();

const putTo =
  ({ client, url }) =>
  (data) =>
    client.put(url, data);

const create =
  ({ httpClient, httpClientUpload, config }) =>
  ({ name, payload, dependencies }) =>
    pipe(
      tap((obj) => {
        logger.info(`create ${name}`);
        assert(name, "missing name");
        assert(dependencies().bucket, "missing bucket dependencies");
      }),
      () => ({
        name: `upload ${name} sessionId`,
        fn: pipe(
          () => payload.source,
          md5FileBase64,
          (md5Hash) =>
            httpClient.request(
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
      retryCallOnError,
      get("headers.location"),
      (sessionUri) => ({
        name: `upload ${name} content`,
        fn: () =>
          pipe(
            () => payload.content ?? fs.readFile(payload.source),
            putTo({ client: httpClientUpload, url: sessionUri })
          )(),
        config,
      }),
      retryCallOnError,
      get("data"),
      tap((obj) => {
        logger.info(`object created ${name}`);
      })
    )();

const destroy =
  ({ httpClient, config }) =>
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
          (path) => ({
            name: `destroy object ${path}`,
            fn: () => httpClient.delete(path),
            config,
          }),
          retryCallOnError,
          get("data"),
          tap(() => {
            logger.debug(`destroyed object ${live.id}`);
          })
        ),
        pipe(
          tap((error, { bucket, name }) =>
            pipe(
              () => ({ prefix: `destroyed ${bucket}::${name}`, error }),
              logError
            )()
          ),
          httpErrorToJSON,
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
    client: pipe(
      ({ spec, config }) => ({ spec, config, findTargetId }),
      GoogleClient
    ),
    httpClient: pipe(
      ({ config }) => ({
        baseURL: GCP_STORAGE_BASE_URL,
        url: "/b",
        config,
      }),
      createHttpClientGoogle
    ),
    httpClientUpload: pipe(
      ({ config }) => ({
        baseURL: GCP_STORAGE_BASE_URL,
        config,
        contentType: "application/x-www-form-urlencoded",
      }),
      createHttpClientGoogle
    ),
  }),
  ({ client, httpClient, httpClientUpload, config }) => ({
    ...client,
    findName,
    findId,
    create: create({ httpClient, httpClientUpload, config }),
    update: create({ httpClient, httpClientUpload, config }),
    destroy: destroy({ httpClient, config }),
    getByName: getByName({ httpClient, config }),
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
