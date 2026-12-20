import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  flatten,
  get,
  isEmpty,
  map,
  not,
  omit,
  or,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import fp from "lodash/fp.js";
const { differenceWith, isEqual } = fp;
import { GCP_DNS_BASE_URL } from "./GcpDnsCommon.js";
import { createAxiosMakerGoogle } from "../../GoogleCommon.js";

import {
  logError,
  axiosErrorToJSON,
  getByNameCore,
  isDownByIdCore,
} from "@grucloud/core/Common.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "GcpDnsManagedZone",
});
import { tos } from "@grucloud/core/tos.js";

export const compareDnsManagedZone = ({ target, live }) =>
  pipe(
    tap(() => {
      logger.debug(`compareDnsManagedZone ${tos({ target, live })}`);
      assert(target.recordSet, "target.recordSet");
      assert(live.recordSet, "live.recordSet");
    }),
    () =>
      filterNonDeletableRecords({
        targetRecordSet: target.recordSet,
        liveRecordSet: live.recordSet,
      }),
    all({
      additions: (liveRecordSet) =>
        differenceWith(isEqual, target.recordSet)(liveRecordSet),
      deletions: (liveRecordSet) =>
        differenceWith(isEqual, liveRecordSet)(target.recordSet),
    }),
    assign({
      needUpdateRecordSet: or(
        not((diff) => isEmpty(diff.additions)),
        not((diff) => isEmpty(diff.deletions))
      ),
      needUpdateManagedZone: () => target.dnsName !== live.dnsName,
    }),
    assign({
      needUpdate: or(
        (diff) => diff.needUpdateRecordSet,
        (diff) => diff.needUpdateManagedZone
      ),
    }),
    tap((diff) => {
      logger.debug(`compareDnsManagedZone ${tos(diff)}`);
    })
  )();

const filterNonDeletableRecords = ({ targetRecordSet, liveRecordSet }) =>
  pipe(
    () =>
      pipe(
        ["SOA", "NS"],
        filterOut((type) =>
          pipe(
            targetRecordSet,
            find((targetRecord) => targetRecord.type === type)
          )
        )
      ),
    tap((types) => {
      logger.debug(`filterNonDeletableRecords: types: ${types}`);
    }),
    (types) =>
      pipe(
        liveRecordSet,
        filterOut((record) => types.includes(record.type))
      ),
    map(omit(["kind", "signatureRrdatas"])),
    tap((liveRecordSet) => {
      logger.debug(`filterNonDeletableRecords: ${tos(liveRecordSet)}`);
    })
  )();

// https://cloud.google.com/dns/docs/reference/v1/managedZones
export const GcpDnsManagedZone = ({ spec, config }) => {
  const { projectId, managedByDescription } = config;

  const configDefault = ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: managedByDescription,
        recordSet: [],
      })
    );

  const findName = () => get("name");
  const findId = findName;

  const axios = createAxiosMakerGoogle({
    baseURL: GCP_DNS_BASE_URL,
    url: `/projects/${projectId}/managedZones`,
    config,
  });

  const getList = () =>
    tryCatch(
      pipe(
        () =>
          retryCallOnError({
            name: `getList`,
            fn: () => axios.get("/"),
            config,
          }),
        get("data.managedZones"),
        map(
          assign({
            recordSet: pipe(
              (managedZone) =>
                retryCallOnError({
                  name: `getList`,
                  fn: () => axios.get(`/${managedZone.name}/rrsets`),
                  config,
                }),
              get("data.rrsets")
            ),
          })
        ),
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
            fn: () =>
              axios.request(`/${id}`, {
                method: "GET",
              }),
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

  const create = ({ name, payload }) =>
    pipe(
      tap(() => {
        logger.debug(`create ${name}, payload: ${tos(payload)}`);
        assert(name, "name");
        assert(payload.name, "missing name");
        assert(payload.recordSet, "missing recordSet");
      }),
      tryCatch(
        pipe(
          () =>
            retryCallOnError({
              name: `create ${name}`,
              fn: () =>
                axios.request(`/`, {
                  method: "POST",
                  data: pipe(payload, omit(["recordSet"])),
                }),
              config,
            }),
          get("data"),
          tap((result) => {
            logger.debug(`create ${result}`);
          }),
          () =>
            retryCallOnError({
              name: `list change ${name}`,
              fn: () =>
                axios.request(`/${name}/rrsets`, {
                  method: "GET",
                }),
              config,
            }),
          get("data.rrsets"),
          tap((rrsets) => {
            logger.debug(`create changes ${tos(rrsets)}`);
          }),
          (rrsets) => ({
            additions: payload.recordSet,
            deletions: pipe(
              rrsets,
              filter(({ type }) =>
                pipe(
                  payload,
                  get("recordSet"),
                  find((record) => record.type === type)
                )
              )
            ),
          }),
          tap((data) => {
            logger.debug(`create changes data ${tos(data)}`);
          }),
          (data) =>
            retryCallOnError({
              name: `create recordSet ${name}`,
              fn: () =>
                axios.request(`/${name}/changes`, {
                  method: "POST",
                  data,
                }),
              config,
            }),
          get("data"),
          tap((result) => {
            logger.debug(`create recordset ${result}`);
          })
        ),
        (error) => {
          logError(`create`, error);
          return Promise.reject(axiosErrorToJSON(error));
        }
      )
    )();

  // https://cloud.google.com/dns/docs/reference/v1beta2/changes/create
  const update = ({ name, payload, live, diff }) =>
    pipe(
      tap(() => {
        logger.info(`update ${name}, payload: ${tos(payload)}`);
        assert(name, "name");
        assert(live, "live");
        assert(diff, "diff");
        assert(payload.recordSet, "missing recordSet");
        assert(diff.needUpdate, "diff.needUpate");
      }),
      switchCase(
        () => diff.needUpdateManagedZone,
        tryCatch(
          pipe(
            () =>
              retryCallOnError({
                name: `update dns managed zone ${name}`,
                fn: () =>
                  axios.request(`/${name}`, {
                    method: "PATCH",
                    data: pipe(payload, omit(["recordSet"])),
                  }),
                config,
              }),
            get("data"),
            tap((result) => {
              logger.debug(`update ${result}`);
            })
          ),
          (error) => {
            logError(`update`, error);
            return Promise.reject(axiosErrorToJSON(error));
          }
        ),
        () => diff.needUpdateRecordSet,
        tryCatch(
          pipe(
            () =>
              retryCallOnError({
                name: `update dns changes ${name}`,
                fn: () =>
                  axios.request(`/${name}/changes`, {
                    method: "POST",
                    data: {
                      additions: diff.additions,
                      deletions: diff.deletions,
                    },
                  }),
                config,
              }),
            get("data"),
            tap((result) => {
              logger.info(`update ${result}`);
            })
          ),
          (error) => {
            logError(`update`, error);
            return Promise.reject(axiosErrorToJSON(error));
          }
        ),
        undefined
      )
    )();

  const destroy = ({ id, name }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.info(`destroy ${name}`);
        }),
        () =>
          retryCallOnError({
            name: `destroy ${name}`,
            fn: () =>
              axios.request(`/${name}/rrsets`, {
                method: "GET",
              }),
            config,
          }),
        get("data.rrsets"),
        tap((rrsets) => {
          logger.debug(`destroy ${name}`);
        }),
        (rrsets) =>
          filterNonDeletableRecords({
            targetRecordSet: [],
            liveRecordSet: rrsets,
          }),
        tap((rrsets) => {
          logger.debug(`destroy ${name}`);
        }),
        (rrsets) =>
          retryCallOnError({
            name: `destroy change ${name}`,
            fn: () =>
              axios.request(`/${name}/changes`, {
                method: "POST",
                data: { deletions: rrsets },
              }),
            config,
          }),
        tap((rrsets) => {
          logger.debug(`destroy ${name}`);
        }),
        () =>
          retryCallOnError({
            name: `destroy ${name}`,
            fn: () =>
              axios.request(`/${name}`, {
                method: "DELETE",
              }),
            config,
          }),
        get("data"),
        tap((result) => {
          logger.info(`destroyed`);
        })
      ),
      (error) => {
        logError(`delete ${name}`, error);
        return Promise.reject(axiosErrorToJSON(error));
      }
    )();

  const getByName = getByNameCore({ getList, findName });

  const isDownById = isDownByIdCore({ getById, findId });

  return {
    spec,
    configDefault,
    getList,
    create,
    update,
    destroy,
    findName,
    getByName,
    getById,
    isDownById,
    findId,
  };
};
