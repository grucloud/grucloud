import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  differenceWith,
  eq,
  filter,
  filterOut,
  find,
  flatten,
  get,
  isDeepEqual,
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
import { GCP_DNS_BASE_URL } from "./GcpDnsCommon.js";
import { createHttpClientGoogle } from "../../GoogleCommon.js";

import {
  getByNameCore,
  isDownByIdCore,
  rejectHttpError,
} from "@grucloud/core/Common.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "GcpDnsManagedZone",
});
import { tos } from "@grucloud/core/tos.js";

const recordDifference = (records) =>
  differenceWith((left, right) => isDeepEqual(left)(right), records);

export const compareDnsManagedZone = ({ target, live }) =>
  pipe(
    tap(() => {
      logger.debug(`compareDnsManagedZone ${tos({ target, live })}`);
      assert(target.recordSet, "target.recordSet");
      assert(live.recordSet, "live.recordSet");
    }),
    () => ({
      targetRecordSet: target.recordSet,
      liveRecordSet: live.recordSet,
    }),
    filterNonDeletableRecords,
    all({
      additions: recordDifference(target.recordSet),
      deletions: (liveRecordSet) =>
        recordDifference(liveRecordSet)(target.recordSet),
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
  ({ httpClient, config }) =>
  () =>
    tryCatch(
      pipe(
        () => ({
          name: `getList`,
          fn: pipe(() => "/", httpClient.get),
          config,
        }),
        retryCallOnError,
        get("data.managedZones"),
        map(
          assign({
            recordSet: pipe(
              (managedZone) => ({
                name: `getList`,
                fn: pipe(() => `/${managedZone.name}/rrsets`, httpClient.get),
                config,
              }),
              retryCallOnError,
              get("data.rrsets")
            ),
          })
        ),
        tap((xxx) => {
          logger.debug(`getList`);
        })
      ),
      rejectHttpError({ prefix: `list` })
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
          fn: () =>
            httpClient.request(`/${id}`, {
              method: "GET",
            }),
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

const create =
  ({ httpClient, config }) =>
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
          () => ({
            name: `create ${name}`,
            fn: () =>
              httpClient.request(`/`, {
                method: "POST",
                data: pipe(payload, omit(["recordSet"])),
              }),
            config,
          }),
          retryCallOnError,
          get("data"),
          tap((result) => {
            logger.debug(`create ${result}`);
          }),
          () => ({
            name: `list change ${name}`,
            fn: () =>
              httpClient.request(`/${name}/rrsets`, {
                method: "GET",
              }),
            config,
          }),
          retryCallOnError,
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
          (data) => ({
            name: `create recordSet ${name}`,
            fn: () =>
              httpClient.request(`/${name}/changes`, {
                method: "POST",
                data,
              }),
            config,
          }),
          retryCallOnError,
          get("data"),
          tap((result) => {
            logger.debug(`create recordset ${result}`);
          })
        ),
        rejectHttpError({ prefix: `create` })
      )
    )();

// https://cloud.google.com/dns/docs/reference/v1beta2/changes/create
const update =
  ({ httpClient, config }) =>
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
            () => ({
              name: `update dns managed zone ${name}`,
              fn: () =>
                httpClient.request(`/${name}`, {
                  method: "PATCH",
                  data: pipe(payload, omit(["recordSet"])),
                }),
              config,
            }),
            retryCallOnError,
            get("data"),
            tap((result) => {
              logger.debug(`update ${result}`);
            })
          ),
          rejectHttpError({ prefix: `update` })
        ),
        () => diff.needUpdateRecordSet,
        tryCatch(
          pipe(
            () => ({
              name: `update dns changes ${name}`,
              fn: () =>
                httpClient.request(`/${name}/changes`, {
                  method: "POST",
                  data: {
                    additions: diff.additions,
                    deletions: diff.deletions,
                  },
                }),
              config,
            }),
            retryCallOnError,
            get("data"),
            tap((result) => {
              logger.info(`update ${result}`);
            })
          ),
          rejectHttpError({ prefix: `update` })
        ),
        undefined
      )
    )();

const destroy =
  ({ httpClient, config }) =>
  ({ id, name }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.info(`destroy ${name}`);
        }),
        () => ({
          name: `destroy ${name}`,
          fn: () =>
            httpClient.request(`/${name}/rrsets`, {
              method: "GET",
            }),
          config,
        }),
        retryCallOnError,
        get("data.rrsets"),
        tap((rrsets) => {
          logger.debug(`destroy ${name}`);
        }),
        (rrsets) => ({
          targetRecordSet: [],
          liveRecordSet: rrsets,
        }),
        filterNonDeletableRecords,
        tap((rrsets) => {
          logger.debug(`destroy ${name}`);
        }),
        (rrsets) => ({
          name: `destroy change ${name}`,
          fn: () =>
            httpClient.request(`/${name}/changes`, {
              method: "POST",
              data: { deletions: rrsets },
            }),
          config,
        }),
        retryCallOnError,
        tap((rrsets) => {
          logger.debug(`destroy ${name}`);
        }),
        () => ({
          name: `destroy ${name}`,
          fn: () =>
            httpClient.request(`/${name}`, {
              method: "DELETE",
            }),
          config,
        }),
        retryCallOnError,
        get("data"),
        tap((result) => {
          logger.info(`destroyed`);
        })
      ),
      rejectHttpError({ prefix: `delete ${name}` })
    )();

// https://cloud.google.com/dns/docs/reference/v1/managedZones
export const GcpDnsManagedZone = pipe(
  assign({
    httpClient: pipe(
      ({ config }) => ({
        baseURL: GCP_DNS_BASE_URL,
        url: `/projects/${config.projectId}/managedZones`,
        config,
      }),
      createHttpClientGoogle
    ),
  }),
  ({ spec, config, httpClient }) => ({
    spec,
    configDefault: configDefault({ config }),
    getList: getList({ httpClient, config }),
    create: create({ httpClient, config }),
    update: update({ httpClient, config }),
    destroy: destroy({ httpClient, config }),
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
  })
);
