import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, map, eq, get, switchCase, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity, when } = rubicoX;
import GoogleClient from "../../GoogleClient.js";
import { buildLabel } from "../../GoogleCommon.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpBucket" });
import { tos } from "@grucloud/core/tos.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";
import { mapPoolSize } from "@grucloud/core/Common.js";

const findTargetId = () => get("id");

const isExpectedException404 = eq(get("response.status"), 404);

// https://cloud.google.com/storage/docs/json_api/v1/buckets
// https://cloud.google.com/storage/docs/json_api/v1/buckets/insert

export const GcpBucket = ({ spec, config: configProvider }) => {
  assert(spec);
  assert(configProvider);
  const { projectId, region } = configProvider;
  const pathList = () => `/b?project=${projectId}`;
  const pathCreate = () => `/b?project=${projectId}`;

  const configDefault = ({ name, properties }) =>
    defaultsDeep({
      name,
      location: region,
      labels: buildLabel(configProvider),
    })(properties);

  const client = GoogleClient({
    spec,
    config: configProvider,
    findTargetId,
    pathList,
    pathCreate,
    configDefault,
  });

  const { axios } = client;

  const getIam = pipe([
    tap((item) => {
      assert(item.name, "item.name");
      logger.debug(`getIam name: ${tos(item.name)}`);
    }),
    (item) =>
      retryCallOnError({
        name: `getIam ${item.name}`,
        fn: () => axios.get(`/b/${item.name}/iam`),
        config: configProvider,
      }),
    get("data"),
    tap((result) => {
      logger.debug(`getIam result: ${tos(result)}`);
    }),
  ]);

  const assignIam = assign({ iam: getIam });

  const getById = async ({ id, name, deep }) =>
    pipe([
      tap(() => {
        logger.info(`getById ${JSON.stringify({ id, name })}`);
      }),
      () => client.getById({ id, name }),
      switchCase([(result) => result && deep, assignIam, identity]),
      tap((result) => {
        logger.debug(`getById result: ${tos(result)}`);
      }),
    ])();

  const getByName = ({ name, deep }) => getById({ id: name, name, deep });

  const create = async ({ name, payload, dependencies }) =>
    pipe([
      tap(() => {
        logger.info(`create bucket ${name}`);
        logger.debug(`bucket create payload ${tos(payload)}`);
      }),
      () => client.create({ name, payload, dependencies }),
      tap((result) => {
        logger.debug(`created bucket ${name}`);
      }),
      // https://cloud.google.com/storage/docs/json_api/v1/buckets/setIamPolicy
      tap.if(
        () => payload.iam,
        pipe([
          getIam,
          tap((iamCurrent) => {
            logger.info(`create bucket ${name}`);
            logger.debug(`bucket ${name} assignIam ${tos(iamCurrent)}`);
          }),
          assign({
            bindings: ({ bindings }) => [...bindings, ...payload.iam.bindings],
          }),
          tap((updatedIam) => {
            logger.info(`create bucket ${name}`);
            logger.debug(`bucket ${name} updatedIam ${tos(updatedIam)}`);
          }),
          (data) =>
            retryCallOnError({
              name: `setIam ${name}`,
              fn: () => axios.put(`/b/${name}/iam`, data),
              config: configProvider,
            }),
        ])
      ),
    ])();

  const getList = ({ deep }) =>
    pipe([
      tap(() => {
        logger.info(`getList bucket, deep: ${deep}`);
      }),
      () => client.getList({ deep }),
      when(() => deep, map.pool(mapPoolSize, assignIam)),
      tap((result) => {
        logger.debug(`getList bucket result: ${tos(result)}`);
      }),
    ])();

  const destroy = ({ id: bucketName }) =>
    pipe([
      tap(() => {
        assert(bucketName, `destroy invalid id`);
        logger.info(`destroy bucket ${bucketName}`);
      }),
      () =>
        retryCallOnError({
          name: `list object to destroy on bucket ${bucketName}`,
          fn: () => axios.get(`/b/${bucketName}/o`),
          config: configProvider,
        }),
      get("data.items", []),
      tap((items = []) => {
        logger.debug(`destroy objects in bucket: ${items.length}`);
      }),
      map.pool(mapPoolSize, (item) =>
        retryCallOnError({
          name: `destroy objects in ${bucketName}`,
          fn: () => axios.delete(item.selfLink),
          config: configProvider,
          isExpectedException: isExpectedException404,
        })
      ),
      () =>
        retryCallOnError({
          name: `destroy ${bucketName}`,
          fn: () => axios.delete(`/b/${bucketName}`),
          config: configProvider,
          isExpectedException: isExpectedException404,
        }),
      get("data"),
      tap((xx) => {
        logger.info(`destroy bucket done: ${bucketName}`);
      }),
    ])();

  return {
    ...client,
    getById,
    getByName,
    getList,
    create,
    destroy,
  };
};
