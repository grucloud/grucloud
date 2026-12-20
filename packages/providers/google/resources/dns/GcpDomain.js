import assert from "node:assert";
import {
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
  logError,
  axiosErrorToJSON,
  getByNameCore,
  isDownByIdCore,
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

// https://cloud.google.com/domains/docs/

export const GcpDomain = ({ spec, config }) => {
  const { projectId, managedByDescription } = config;

  const configDefault = ({ name, properties }) =>
    defaultsDeep({
      name,
      description: managedByDescription,
      recordSet: [],
    })(properties);

  const findName = () => get("name");
  const findId = findName;

  const axios = createAxiosMakerGoogle({
    baseURL: GCP_DOMAIN_BASE_URL,
    url: `/projects/${projectId}`,
    config,
  });

  const getList = () =>
    tryCatch(
      pipe(
        () =>
          retryCallOnError({
            name: `getList`,
            fn: () => axios.get("/locations/global/registrations"),
            config,
          }),
        get("data.registrations"),
        tap((xxx) => {
          logger.debug(`getList`);
        })
      ),
      (error) => {
        logError(`list`, error);
        return Promise.reject(axiosErrorToJSON(error));
      }
    )();

  const getById = ({ id }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(`getById id: ${id}`);
        }),
        () =>
          retryCallOnError({
            name: `getById ${id}`,
            fn: () => axios.get(`/locations/global/registrations/${id}`),
            config,
          }),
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
        (error) => {
          logError(`getById ${id}`, error);
          return Promise.reject(axiosErrorToJSON(error));
        }
      )
    )();

  const getByName = getByNameCore({ getList, findName });

  const isDownById = isDownByIdCore({ getById, findId });

  return {
    spec,
    configDefault,
    getList,
    findName,
    getByName,
    getById,
    isDownById,
    findId,
    cannotBeDeleted: () => () => true,
  };
};
