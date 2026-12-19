import assert from "node:assert";
import rubico from "rubico";
const { get, pipe, assign, filter, not, map, tap, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isEmpty, callProp } = rubicoX;
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "GcpRunServiceIamMember",
});

import { createAxiosMakerGoogle } from "../../GoogleCommon.js";

// https://cloud.google.com/run/docs/reference/rest/v1/projects.locations.services
export const GcpRunServiceIamMember = ({ spec, config }) => {
  assert(spec);
  assert(config);
  assert(config.stage);
  const { projectId, region, providerName } = config;

  const findName = () =>
    pipe([({ service, location }) => `${service}::${location}`]);
  const findId = findName;

  const getByName = ({ name }) =>
    pipe([
      () => name,
      callProp("split", "::"),
      ([service, location]) => ({ service, location }),
      tap((params) => {
        assert(true);
      }),
    ])();

  const findDependencies = ({ live, lives }) => [
    {
      type: "Service",
      group: "run",
      ids: [
        pipe([
          () => live.service,
          lives.getByName({
            providerName,
            group: "run",
            type: "Service",
          }),
          tap((service) => {
            assert(service);
          }),
          get("id"),
        ])(),
      ],
    },
  ];

  const axios = createAxiosMakerGoogle({
    baseURL: `https://${region}-run.googleapis.com/v1`,
    url: `/projects/${projectId}/locations/${region}/services`,
    config,
  });

  const configDefault = ({ name, properties, dependencies: { service } }) =>
    pipe([
      tap(() => {
        assert(service);
      }),
      () => properties,
      defaultsDeep({
        service: service.resource.name,
      }),
      tap((params) => {
        assert(true);
      }),
    ])();

  const getIamPolicy = ({ service }) =>
    pipe([
      tap(() => {
        assert(service);
      }),
      tryCatch(
        () => axios.get(`/${service}:getIamPolicy`),
        (error) => {
          throw error;
        }
      ),
      get("data"),
    ])();

  const getList = ({ lives }) =>
    pipe([
      lives.getByType({
        providerName,
        type: "Service",
        group: "run",
      }),
      map(
        pipe([
          get("live.metadata"),
          ({ name, labels }) => ({
            service: name,
            location: labels["cloud.googleapis.com/location"],
          }),
          assign({
            policy: getIamPolicy,
          }),
        ])
      ),
      filter(not(isEmpty)),
      tap((params) => {
        assert(true);
      }),
    ])();

  const create = ({ payload }) =>
    pipe([
      tap((xx) => {
        logger.info("create");
      }),
      () => payload,
      getIamPolicy,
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
      }),
    ])();

  const update = pipe([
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
    }),
  ]);

  return {
    spec,
    getList,
    findName,
    findId,
    getByName,
    configDefault,
    create,
    update,
    findDependencies,
    cannotBeDeleted: () => () => true,
  };
};
