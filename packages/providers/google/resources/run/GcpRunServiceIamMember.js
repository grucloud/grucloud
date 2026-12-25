import assert from "node:assert";
import {
  assign,
  callProp,
  defaultsDeep,
  filterOut,
  get,
  isEmpty,
  map,
  pipe,
  tap,
  tryCatch,
} from "riocuru";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "GcpRunServiceIamMember",
});

import { createHttpClientGoogle } from "../../GoogleCommon.js";

const findName = () =>
  pipe(({ service, location }) => `${service}::${location}`);

const getByName = ({ name }) =>
  pipe(
    () => name,
    callProp("split", "::"),
    ([service, location]) => ({ service, location })
  )();

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "Service",
        group: "run",
        ids: [
          pipe(
            () => live.service,
            lives.getByName({
              providerName: config.providerName,
              group: "run",
              type: "Service",
            }),
            tap((service) => {
              assert(service);
            }),
            get("id")
          )(),
        ],
      },
    ];

const configDefault = ({ name, properties, dependencies: { service } }) =>
  pipe(
    tap(() => {
      assert(service);
    }),
    () => properties,
    defaultsDeep({
      service: service.resource.name,
    })
  )();

const getIamPolicy =
  ({ httpClient }) =>
  ({ service }) =>
    pipe(
      tap(() => {
        assert(service);
      }),
      () => `/${service}:getIamPolicy`,
      httpClient.get,
      get("data")
    )();

const getList =
  ({ httpClient, config }) =>
  ({ lives }) =>
    pipe(
      lives.getByType({
        providerName: config.providerName,
        type: "Service",
        group: "run",
      }),
      map(
        pipe(
          get("live.metadata"),
          ({ name, labels }) => ({
            service: name,
            location: labels["cloud.googleapis.com/location"],
          }),
          assign({
            policy: getIamPolicy({ httpClient }),
          })
        )
      ),
      filterOut(isEmpty)
    )();

const create =
  ({ httpClient, config }) =>
  ({ payload }) =>
    pipe(
      tap((xx) => {
        logger.info("create");
      }),
      () => payload,
      getIamPolicy({ httpClient }),
      ({ etag }) => ({
        name: `setIamPolicy`,
        fn: () =>
          httpClient.request(`/${payload.service}:setIamPolicy`, {
            method: "POST",
            data: { policy: { ...payload.policy, etag } },
          }),
        config,
      }),
      retryCallOnError,
      tap((xx) => {
        logger.info("created");
      })
    )();

const update = ({ httpClient, config }) =>
  pipe(
    tap((xx) => {
      logger.info("update");
    }),
    ({ payload, live }) => ({
      name: `setIamPolicy`,
      fn: () =>
        httpClient.request(`/${payload.service}:setIamPolicy`, {
          method: "POST",
          data: { policy: { ...payload.policy, etag: live.policy.etag } },
        }),
      config,
    }),
    retryCallOnError,
    tap((xx) => {
      logger.info("updated");
    })
  );

// https://cloud.google.com/run/docs/reference/rest/v1/projects.locations.services
export const GcpRunServiceIamMember = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
    assert(config.stage);
  }),
  assign({
    httpClient: pipe(
      ({ config }) => ({
        baseURL: `https://${config.region}-run.googleapis.com/v1`,
        url: `/projects/${config.projectId}/locations/${config.region}/services`,
        config,
      }),
      createHttpClientGoogle
    ),
  }),
  ({ spec, config, httpClient }) => ({
    spec,
    getList: getList({ httpClient, config }),
    findName,
    findId: findName,
    getByName,
    configDefault,
    create: create({ httpClient, config }),
    update: update({ httpClient, config }),
    findDependencies: findDependencies({ config }),
    cannotBeDeleted: () => () => true,
  })
);
