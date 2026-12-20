import assert from "node:assert";
import fs from "node:fs/promises";
import querystring from "node:querystring";

import {
  callProp,
  eq,
  filter,
  filterOut,
  find,
  get,
  isEmpty,
  map,
  not,
  pipe,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import {
  logError,
  axiosErrorToJSON,
  mapPoolSize,
  convertError,
} from "@grucloud/core/Common.js";
import { md5FileBase64 } from "@grucloud/core/utils/md5.js";

import { retryCallOnError } from "@grucloud/core/Retry.js";

import { createAxiosMakerGoogle } from "../../GoogleCommon.js";
import GoogleClient from "../../GoogleClient.js";

import {
  GCP_STORAGE_BASE_URL,
  GCP_STORAGE_UPLOAD_URL,
} from "./GcpStorageCommon.js";
import { isDownByIdCore } from "@grucloud/core/Common.js";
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

export const GcpObject = ({ spec, config: configProvider }) => {
  assert(spec);
  assert(configProvider);

  const { providerName } = configProvider;

  const client = GoogleClient({
    spec,
    config: configProvider,
    findTargetId,
  });

  const axios = createAxiosMakerGoogle({
    baseURL: GCP_STORAGE_BASE_URL,
    url: "/b",
    config: configProvider,
  });

  const axiosUpload = createAxiosMakerGoogle({
    baseURL: GCP_STORAGE_BASE_URL,
    config: configProvider,
    contentType: "application/x-www-form-urlencoded",
  });

  const findDependencies = ({ live, lives }) => [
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
              providerName,
            }),
            find(eq(get("live.name"), bucket)),
            get("id")
          )(),
        ]
      )(),
    },
  ];

  const getBucket = ({ name, dependencies }) =>
    pipe(
      tap(() => {
        assert(name);
      }),
      () => dependencies(),
      get("bucket"),
      unless(Boolean, () =>
        Promise.reject({
          code: 422,
          message: `object '${name}' is missing the bucket dependency'`,
        })
      )
    )();

  const getObject = tryCatch(
    pipe(
      objectPath,
      (path) =>
        retryCallOnError({
          name: `getObject ${path}`,
          fn: () => axios.get(path),
          config: configProvider,
          isExpectedException: eq(get("response.status"), 404),
        }),
      get("data"),
      tap((result) => {
        //logger.debug(`getObject ${tos(result)}`);
      })
    ),
    (error) => {
      logError(`getObject`, error);
      return Promise.reject(axiosErrorToJSON(error));
    }
  );

  const getList = ({ resources = [] } = {}) =>
    pipe(
      () => resources,
      tap(() => {
        logger.debug(`getList #resources ${resources.length}`);
      }),
      map.pool(mapPoolSize, (resource) =>
        pipe(
          () => resource,
          getBucket,
          tryCatch(
            pipe((bucket) =>
              getObject({ bucket: bucket.name, name: resource.name })
            ),
            (error, params) => ({
              error: convertError({
                error,
                procedure: "getObjects",
                params,
              }),
            })
          )
        )()
      ),
      tap((result) => {
        logger.debug(`getList #items ${result.length}`);
      }),
      filterOut(isEmpty),
      when(pipe(filter(get("error")), not(isEmpty)), (objects) =>
        Promise.reject(
          Object.assign(new Error("get object error"), { status: 500, objects })
        )
      ),
      tap((result) => {
        logger.debug(`getList result: ${tos(result)}`);
      })
    )();

  const getByName = ({ name, dependencies, properties }) =>
    pipe(
      tap((obj) => {
        logger.debug(`getByName ${name}`);
        assert(properties);
      }),
      () => name,
      callProp("split", "::"),
      ([bucket, name]) => getObject({ bucket, name }),
      tap((result) => {
        logger.debug(`getByName name: ${name}, result: ${tos(result)}`);
      })
    )();

  const getById = ({ id }) => getByName({ name: id });

  const isDownById = isDownByIdCore({ getById, getList, findId });

  const create = ({ name, payload, dependencies }) =>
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
                    metadata: buildLabel(configProvider),
                    md5Hash,
                  },
                }
              )
          ),
          config: configProvider,
        }),
      get("headers.location"),
      (sessionUri) =>
        retryCallOnError({
          name: `upload ${name} content`,
          fn: () =>
            pipe(
              () => payload.content || fs.readFile(payload.source),
              (content) => axiosUpload.put(sessionUri, content)
            )(),
          config: configProvider,
        }),
      get("data"),
      tap((obj) => {
        logger.info(`object created ${name}`);
      })
    )();

  const update = create;

  const destroy = ({ live }) =>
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
              config: configProvider,
            }),
          get("data"),
          tap(() => {
            logger.debug(`destroyed object ${live.id}`);
          })
        ),
        (error, { bucket, name }) => {
          logError(`destroyed ${bucket}::${name}`, error);
          return Promise.reject(axiosErrorToJSON(error));
        }
      )
    )();

  return {
    ...client,
    findName,
    findId,
    create,
    update,
    destroy,
    getByName,
    findDependencies,
  };
};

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
          ([key, value]) =>
            key === config.managedByKey && value === config.managedByValue
        ),
        tap((isMinion) => {
          logger.debug(`isOurMinion: ${isMinion}`);
        })
      ),
      undefined
    )
  )();
