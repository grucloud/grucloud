import assert from "node:assert";
import {
  and,
  assign,
  defaultsDeep,
  eq,
  get,
  identity,
  map,
  pipe,
  tap,
  when,
} from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { buildLabel } from "../../GoogleCommon.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpBucket" });
import { tos } from "@grucloud/core/tos.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";
import { mapPoolSize } from "@grucloud/core/Common.js";

const findTargetId = () => get("id");

const isExpectedException404 = eq(get("response.status"), 404);

const pathList =
  ({ config }) =>
  () =>
    `/b?project=${config.projectId}`;

const configDefault =
  ({ config }) =>
  ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        location: config.region,
        labels: buildLabel(config),
      })
    );

const getIam = ({ client: { httpClient }, config }) =>
  pipe(
    tap((item) => {
      assert(item.name, "item.name");
      logger.debug(`getIam name: ${tos(item.name)}`);
    }),
    (item) => ({
      name: `getIam ${item.name}`,
      fn: pipe(() => `/b/${item.name}/iam`, httpClient.get),
      config,
    }),
    retryCallOnError,
    get("data"),
    tap((result) => {
      logger.debug(`getIam result: ${tos(result)}`);
    })
  );

const assignIam = ({ client, config }) =>
  assign({ iam: getIam({ client, config }) });

const getById =
  ({ client, config }) =>
  ({ id, name, deep }) =>
    pipe(
      tap(() => {
        logger.info(`getById ${JSON.stringify({ id, name })}`);
      }),
      () => ({ id, name }),
      client.getById,
      when(
        and(identity, () => deep),
        assignIam({ client, config })
      ),
      tap((result) => {
        logger.debug(`getById result: ${tos(result)}`);
      })
    )();

const getByName =
  ({ client, config }) =>
  ({ name, deep }) =>
    pipe({ id: name, name, deep }, getById({ client, config }));

const create =
  ({ client, config }) =>
  ({ name, payload, dependencies }) =>
    pipe(
      tap(() => {
        logger.info(`create bucket ${name}`);
        logger.debug(`bucket create payload ${tos(payload)}`);
      }),
      () => ({ name, payload, dependencies }),
      client.create,
      tap((result) => {
        logger.debug(`created bucket ${name}`);
      }),
      // https://cloud.google.com/storage/docs/json_api/v1/buckets/setIamPolicy
      tap.if(
        () => payload.iam,
        pipe(
          getIam({ client, config }),
          tap((iamCurrent) => {
            logger.info(`create bucket ${name}`);
            logger.debug(`bucket ${name} assignIam ${tos(iamCurrent)}`);
          }),
          assign({
            // A new policy has no bindings
            bindings: ({ bindings = [] }) => [
              ...bindings,
              ...payload.iam.bindings,
            ],
          }),
          tap((updatedIam) => {
            logger.info(`create bucket ${name}`);
            logger.debug(`bucket ${name} updatedIam ${tos(updatedIam)}`);
          }),
          (data) => ({
            name: `setIam ${name}`,
            fn: () => client.httpClient.put(`/b/${name}/iam`, data),
            config,
          }),
          retryCallOnError
        )
      )
    )();

const getList =
  ({ client, config }) =>
  ({ deep }) =>
    pipe(
      tap(() => {
        logger.info(`getList bucket, deep: ${deep}`);
      }),
      () => ({ deep }),
      client.getList,
      when(() => deep, map.pool(mapPoolSize, assignIam({ client, config }))),
      tap((result) => {
        logger.debug(`getList bucket result: ${tos(result)}`);
      })
    )();

const destroy =
  ({ client: { httpClient }, config }) =>
  ({ id: bucketName }) =>
    pipe(
      tap(() => {
        assert(bucketName, `destroy invalid id`);
        logger.info(`destroy bucket ${bucketName}`);
      }),
      () => ({
        name: `list object to destroy on bucket ${bucketName}`,
        fn: pipe(() => `/b/${bucketName}/o`, httpClient.get),
        config,
      }),
      retryCallOnError,
      get("data.items", []),
      tap((items = []) => {
        logger.debug(`destroy objects in bucket: ${items.length}`);
      }),
      map.pool(mapPoolSize, (item) =>
        retryCallOnError({
          name: `destroy objects in ${bucketName}`,
          fn: () => httpClient.delete(item.selfLink),
          config,
          isExpectedException: isExpectedException404,
        })
      ),
      () => ({
        name: `destroy ${bucketName}`,
        fn: pipe(() => `/b/${bucketName}`, httpClient.delete),
        config,
        isExpectedException: isExpectedException404,
      }),
      retryCallOnError,
      get("data"),
      tap((xx) => {
        logger.info(`destroy bucket done: ${bucketName}`);
      })
    )();

// https://cloud.google.com/storage/docs/json_api/v1/buckets
// https://cloud.google.com/storage/docs/json_api/v1/buckets/insert

export const GcpBucket = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  assign({
    client: pipe(
      ({ spec, config }) => ({
        spec,
        config,
        findTargetId,
        pathList: pathList({ config }),
        pathCreate: pathList({ config }),
        configDefault: configDefault({ config }),
      }),
      GoogleClient
    ),
  }),
  ({ client, config }) => ({
    ...client,
    getById: getById({ client, config }),
    getByName: getByName({ client, config }),
    getList: getList({ client, config }),
    create: create({ client, config }),
    destroy: destroy({ client, config }),
  })
);
