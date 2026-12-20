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
  isIn,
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
  getByNameCore,
  isDownByIdCore,
  rejectAxiosError,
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
        not(pipe(get("additions"), isEmpty)),
        not(pipe(get("deletions"), isEmpty))
      ),
      needUpdateManagedZone: not(eq(target.dnsName, live.dnsName)),
    }),
    assign({
      needUpdate: or(get("needUpdateRecordSet"), get("needUpdateManagedZone")),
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
        filterOut((type) => pipe(targetRecordSet, find(eq(get("type"), type))))
      ),
    tap((types) => {
      logger.debug(`filterNonDeletableRecords: types: ${types}`);
    }),
    (types) => pipe(liveRecordSet, filterOut(pipe(get("type"), isIn(types)))),
    map(omit(["kind", "signatureRrdatas"])),
    tap((liveRecordSet) => {
      logger.debug(`filterNonDeletableRecords: ${tos(liveRecordSet)}`);
    })
  )();

const findName = () => get("name");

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

const getList =
  ({ axios, config }) =>
  () =>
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
      rejectAxiosError({ prefix: `list` })
    )();

const getById =
  ({ axios, config }) =>
  ({ id }) =>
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
        rejectAxiosError({ prefix: `getById ${id}` })
      )
    )();

const create =
  ({ axios, config }) =>
  ({ name, payload }) =>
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
                pipe(payload, get("recordSet"), find(eq(get("type"), type)))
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
        rejectAxiosError({ prefix: `create` })
      )
    )();

// https://cloud.google.com/dns/docs/reference/v1beta2/changes/create
const update =
  ({ axios, config }) =>
  ({ name, payload, live, diff }) =>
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
          rejectAxiosError({ prefix: `update` })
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
          rejectAxiosError({ prefix: `update` })
        ),
        undefined
      )
    )();

const destroy =
  ({ axios, config }) =>
  ({ id, name }) =>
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
      rejectAxiosError({ prefix: `delete ${name}` })
    )();

// https://cloud.google.com/dns/docs/reference/v1/managedZones
export const GcpDnsManagedZone = pipe(
  assign({
    axios: ({ config }) =>
      createAxiosMakerGoogle({
        baseURL: GCP_DNS_BASE_URL,
        url: `/projects/${config.projectId}/managedZones`,
        config,
      }),
  }),
  ({ spec, config, axios }) => ({
    spec,
    configDefault: configDefault({ config }),
    getList: getList({ axios, config }),
    create: create({ axios, config }),
    update: update({ axios, config }),
    destroy: destroy({ axios, config }),
    findName,
    getByName: getByNameCore({ getList: getList({ axios, config }), findName }),
    getById: getById({ axios, config }),
    isDownById: isDownByIdCore({
      getById: getById({ axios, config }),
      findId: findName,
    }),
    findId: findName,
  })
);
