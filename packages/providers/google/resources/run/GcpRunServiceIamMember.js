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

import { createAxiosMakerGoogle } from "../../GoogleCommon.js";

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
  ({ axios }) =>
  ({ service }) =>
    pipe(
      tap(() => {
        assert(service);
      }),
      () => axios.get(`/${service}:getIamPolicy`),
      get("data")
    )();

const getList =
  ({ axios, config }) =>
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
            policy: getIamPolicy({ axios }),
          })
        )
      ),
      filterOut(isEmpty)
    )();

const create =
  ({ axios, config }) =>
  ({ payload }) =>
    pipe(
      tap((xx) => {
        logger.info("create");
      }),
      () => payload,
      getIamPolicy({ axios }),
      ({ etag }) =>
        retryCallOnError({
          name: `setIamPolicy`,
          fn: () =>
            axios.request(`/${payload.service}:setIamPolicy`, {
              method: "POST",
              data: { policy: { ...payload.policy, etag } },
            }),
          config,
        }),
      tap((xx) => {
        logger.info("created");
      })
    )();

const update = ({ axios, config }) =>
  pipe(
    tap((xx) => {
      logger.info("update");
    }),
    ({ payload, live }) =>
      retryCallOnError({
        name: `setIamPolicy`,
        fn: () =>
          axios.request(`/${payload.service}:setIamPolicy`, {
            method: "POST",
            data: { policy: { ...payload.policy, etag: live.policy.etag } },
          }),
        config,
      }),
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
    axios: ({ config }) =>
      createAxiosMakerGoogle({
        baseURL: `https://${config.region}-run.googleapis.com/v1`,
        url: `/projects/${config.projectId}/locations/${config.region}/services`,
        config,
      }),
  }),
  ({ spec, config, axios }) => ({
    spec,
    getList: getList({ axios, config }),
    findName,
    findId: findName,
    getByName,
    configDefault,
    create: create({ axios, config }),
    update: update({ axios, config }),
    findDependencies: findDependencies({ config }),
    cannotBeDeleted: () => () => true,
  })
);
