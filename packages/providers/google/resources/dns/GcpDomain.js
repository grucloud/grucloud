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
import { createHttpClientGoogle } from "../../GoogleCommon.js";

import {
  getByNameCore,
  isDownByIdCore,
  rejectHttpError,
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
  ({ httpClient, config }) =>
  () =>
    tryCatch(
      pipe(
        () => ({
          name: `getList`,
          fn: pipe(() => "/locations/global/registrations", httpClient.get),
          config,
        }),
        retryCallOnError,
        get("data.registrations"),
        tap((xxx) => {
          logger.debug(`getList`);
        })
      ),
      rejectHttpError({ prefix: "list" })
    )();

const getById =
  ({ httpClient, config }) =>
  ({ id }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(`getById id: ${id}`);
        }),
        () => ({
          name: `getById ${id}`,
          fn: pipe(
            () => `/locations/global/registrations/${id}`,
            httpClient.get
          ),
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
        rejectHttpError({ prefix: `getById ${id}` })
      )
    )();

// https://cloud.google.com/domains/docs/

export const GcpDomain = pipe(
  assign({
    httpClient: pipe(
      ({ config }) => ({
        baseURL: GCP_DOMAIN_BASE_URL,
        url: `/projects/${config.projectId}`,
        config,
      }),
      createHttpClientGoogle
    ),
  }),
  ({ spec, config, httpClient }) => ({
    spec,
    configDefault: configDefault({ config }),
    getList: getList({ httpClient, config }),
    findName,
    getByName: getByNameCore({
      getList: getList({ httpClient, config }),
      findName,
    }),
    getById: getById({ httpClient, config }),
    isDownById: isDownByIdCore({
      getById: getById({ httpClient, config }),
      findId: findName,
    }),
    findId: findName,
    cannotBeDeleted: () => () => true,
  })
);
