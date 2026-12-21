import {
  assign,
  defaultsDeep,
  eq,
  flatten,
  get,
  map,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { GCP_DOMAIN_BASE_URL } from "./GcpDnsCommon.js";
import { createAxiosMakerGoogle } from "../../GoogleCommon.js";

import {
  getByNameCore,
  isDownByIdCore,
  rejectAxiosError,
} from "@grucloud/core/Common.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpDomain" });
import { tos } from "@grucloud/core/tos.js";

export const compareDomain = ({ target, live }) =>
  pipe(
    tap(() => {
      logger.debug(`compareDomain ${tos({ target, live })}`);
      //assert(target.recordSet, "target.recordSet");
    }),
    tap((diff) => {
      logger.debug(`compareDomain ${tos(diff)}`);
    })
  )();

const configDefault =
  ({ config }) =>
  ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: config.managedByDescription,
        recordSet: [],
      })
    );

const findName = () => get("name");

const getList =
  ({ axios, config }) =>
  () =>
    tryCatch(
      pipe(
        () => ({
          name: `getList`,
          fn: pipe(() => "/locations/global/registrations", axios.get),
          config,
        }),
        retryCallOnError,
        get("data.registrations"),
        tap((xxx) => {
          logger.debug(`getList`);
        })
      ),
      rejectAxiosError({ prefix: "list" })
    )();

const getById =
  ({ axios, config }) =>
  ({ id }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(`getById id: ${id}`);
        }),
        () => ({
          name: `getById ${id}`,
          fn: pipe(() => `/locations/global/registrations/${id}`, axios.get),
          config,
        }),
        retryCallOnError,
        get("data"),
        tap((result) => {
          logger.debug(`getById ${tos(result)}`);
        })
      ),
      switchCase(
        eq(get("response.status"), 404),
        () => {
          logger.debug(`getById ${id} not found`);
        },
        rejectAxiosError({ prefix: `getById ${id}` })
      )
    )();

// https://cloud.google.com/domains/docs/

export const GcpDomain = pipe(
  assign({
    axios: pipe(
      ({ config }) => ({
        baseURL: GCP_DOMAIN_BASE_URL,
        url: `/projects/${config.projectId}`,
        config,
      }),
      createAxiosMakerGoogle
    ),
  }),
  ({ spec, config, axios }) => ({
    spec,
    configDefault: configDefault({ config }),
    getList: getList({ axios, config }),
    findName,
    getByName: getByNameCore({ getList: getList({ axios, config }), findName }),
    getById: getById({ axios, config }),
    isDownById: isDownByIdCore({
      getById: getById({ axios, config }),
      findId: findName,
    }),
    findId: findName,
    cannotBeDeleted: () => () => true,
  })
);
