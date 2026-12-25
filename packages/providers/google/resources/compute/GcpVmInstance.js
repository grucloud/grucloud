import assert from "node:assert";
import path from "node:path";

import {
  assign,
  defaultsDeep,
  eq,
  filter,
  find,
  flatten,
  get,
  includes,
  isEmpty,
  isIn,
  keys,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  size,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpVmInstance" });
import { tos } from "@grucloud/core/tos.js";

import GoogleClient from "../../GoogleClient.js";
import {
  compareGoogle,
  buildLabel,
  createHttpClientGoogle,
} from "../../GoogleCommon.js";
import { toTagName } from "@grucloud/core/TagName.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { httpErrorToJSON } from "@grucloud/core/Common.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { retryCall } from "@grucloud/core/Retry.js";

const buildServiceAccount = pipe(
  get("serviceAccount"),
  switchCase(
    Boolean,
    (serviceAccount) => [
      {
        email: getField(serviceAccount, "email"),
        scopes: ["https://www.googleapis.com/auth/cloud-platform"],
      },
    ],
    undefined
  )
);

const buildSubNetwork = switchCase(isEmpty, "default", get("resource.name"));

const configDefault = ({ config }) =>
  pipe(
    tap(({ properties, dependencies }) =>
      pipe(
        () => ({ properties, dependencies }),
        tos,
        prepend("configDefault "),
        logger.debug
      )()
    ),
    ({
      name,
      properties: {
        machineType,
        diskType,
        sourceImage,
        diskSizeGb,
        metadata,
        ...otherProperties
      },
      dependencies: { ip, serviceAccount, subNetwork },
    }) =>
      pipe(
        otherProperties,
        defaultsDeep({
          kind: "compute#instance",
          name,
          zone: `${GCP_COMPUTE_BASE_URL}/projects/${config.projectId}/zones/${config.zone}`,
          machineType: `${GCP_COMPUTE_BASE_URL}/projects/${config.projectId}/zones/${config.zone}/machineTypes/${machineType}`,
          labels: buildLabel(config),
          metadata: pipe(
            metadata,
            unless(Boolean, () => ({})),
            defaultsDeep({ kind: "compute#metadata" })
          ),
          serviceAccounts: buildServiceAccount({ serviceAccount }),
          disks: [
            {
              kind: "compute#attachedDisk",
              type: "PERSISTENT",
              boot: true,
              mode: "READ_WRITE",
              autoDelete: true,
              deviceName: toTagName({ name, tag: config.managedByTag }),
              initializeParams: {
                sourceImage,
                diskType: `projects/${config.projectId}/zones/${config.zone}/diskTypes/${diskType}`,
                diskSizeGb,
              },
              diskEncryptionKey: {},
            },
          ],
          networkInterfaces: [
            {
              kind: "compute#networkInterface",
              subnetwork: `projects/${config.projectId}/regions/${
                config.region
              }/subnetworks/${buildSubNetwork(subNetwork)}`,
              accessConfigs: [
                {
                  ...(ip && { natIP: getField(ip, "address") }),
                  kind: "compute#accessConfig",
                  name: "External NAT",
                  type: "ONE_TO_ONE_NAT",
                  networkTier: "PREMIUM",
                },
              ],
              aliasIpRanges: [],
            },
          ],
        }),
        tap((result) =>
          pipe(
            () => result,
            tos,
            prepend(`configDefault ${name} result: `),
            logger.debug
          )()
        )
      )
  );

const isInstanceUp = eq(get("status"), "RUNNING");
const isInstanceDown = or(isEmpty, eq(get("status"), "TERMINATED"));

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "Network",
        group: "compute",
        ids: pipe(
          () => live,
          get("networkInterfaces"),
          pluck("network"),
          map((network) =>
            pipe(
              lives.getByType({
                type: "Network",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.selfLink"), network)),
              get("id")
            )()
          )
        )(),
      },
      {
        type: "Subnetwork",
        group: "compute",
        ids: pipe(
          () => live,
          get("networkInterfaces"),
          pluck("subnetwork"),
          map((network) =>
            pipe(
              lives.getByType({
                type: "Subnetwork",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.selfLink"), network)),
              get("id")
            )()
          )
        )(),
      },
      {
        type: "Disk",
        group: "compute",
        ids: pipe(
          () => live,
          get("disks"),
          pluck("source"),
          map((source) =>
            pipe(
              lives.getByType({
                type: "Disk",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.selfLink"), source)),
              get("id")
            )()
          )
        )(),
      },
      {
        type: "Address",
        group: "compute",
        ids: pipe(
          () => live,
          get("networkInterfaces"),
          pluck("accessConfigs"),
          flatten,
          pluck("natIP"),
          map((natIP) =>
            pipe(
              lives.getByType({
                type: "Address",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.address"), natIP)),
              get("id")
            )()
          )
        )(),
      },
    ];

const instanceStop =
  ({ httpClient, client, config }) =>
  ({ name, id }) =>
    pipe(
      tap(() => {
        logger.debug(`instanceStop ${name}, id: ${id}`);
      }),
      () => `/${name}/stop`,
      httpClient.post,
      tap(
        pipe(
          () => ({
            name: `instanceStop isDownById name: ${name}`,
            fn: pipe(() => ({ id, name }), client.isDownById),
            config,
          }),
          retryCall
        )
      ),
      tap(() => {
        logger.debug(`instanceStop done`);
      })
    )();

const instanceStart =
  ({ httpClient, client, config }) =>
  ({ name, id }) =>
    pipe(
      tap(() => {
        logger.debug(`instanceStart ${name}`);
      }),
      () => `/${name}/start`,
      httpClient.post,
      tap(
        pipe(
          () => ({
            name: `instanceStart isDownById name: ${name}`,
            fn: pipe(() => ({ id, name }), client.isUpById),
            config,
          }),
          retryCall
        )
      ),
      tap(() => {
        logger.debug(`instanceStart done`);
      })
    )();

const disksAttach =
  ({ httpClient, config }) =>
  ({ disks = [], name }) =>
    pipe(
      tap(() => {
        logger.debug(`disksAttach ${name} #disks: ${size(disks)}`);
      }),
      () => disks,
      map(
        tryCatch(
          pipe(
            tap((disk) => {
              logger.debug(`disksAttach disks ${disk.name}`);
            }),
            (disk) => ({
              source: `/compute/v1/projects/${config.projectId}/zones/${config.zone}/disks/${disk.name}`,
            }),
            (params) => httpClient.post(`/${name}/attachDisk`, params)
          ),
          (error, disk) =>
            pipe(
              tap(() => {
                logger.error(
                  `disksAttach error disks ${disk.name}, ${tos(error)}`
                );
              }),
              () => ({ error, disk })
            )()
        )
      ),
      filter(get("error")),
      tap.if(not(isEmpty), (errors) =>
        Promise.reject(Error(`cannot attach volume: ${tos(errors)}`))
      )
    )();

const create =
  ({ httpClient, client, config }) =>
  ({ name, payload, dependencies }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(`create ${name}, payload: ${tos({ payload })}`);
        }),
        () => ({ name, payload, dependencies }),
        client.create,
        tap(
          pipe(
            () => ({ disks: dependencies().disks, name }),
            disksAttach({ httpClient, config })
          )
        ),
        tap(({ id }) => {
          logger.debug(`created vm ${name}, id: ${id}`);
        })
      ),
      (error) => Promise.reject(httpErrorToJSON(error))
    )();

const update =
  ({ httpClient, client, config, spec }) =>
  ({ name, payload, dependencies, diff, live, id }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(
            `update ${name}, payload: ${tos({ payload, diff, live, id })}`
          );
          assert(name);
          assert(payload);
          assert(!spec.singleton);
          assert(!spec.listOnly);
        }),
        () => diff,
        switchCase(
          get("updateNeedRestart"),
          pipe(
            tap(() => {
              logger.debug(`updateNeedRestart`);
            }),
            () => ({ name, id }),
            instanceStop({ httpClient, client, config }),
            () => ({ id }),
            client.getById,
            ({ fingerprint }) =>
              httpClient.put(`/${name}`, {
                ...payload,
                fingerprint,
              }),
            () => ({ name, id }),
            instanceStart({ httpClient, client, config })
          ),
          //get("updateNeedRefresh"),
          pipe(
            tap(() => {
              logger.debug(`updateNeedRefresh`);
            }),
            () =>
              httpClient.put(`/${name}`, {
                ...payload,
                fingerprint: live.fingerprint,
              })
          )
          // () => {
          //   assert(false, "updateNeedRestart or updateNeedRefresh not set");
          // },
        )
      ),
      (error) => Promise.reject(httpErrorToJSON(error))
    )();

// https://cloud.google.com/compute/docs/reference/rest/v1

export const GoogleVmInstance = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
    assert(config.stage);
    assert(config.providerName);
    assert(config.projectId);
  }),
  assign({
    httpClient: pipe(
      ({ config }) => ({
        baseURL: GCP_COMPUTE_BASE_URL,
        url: `/projects/${config.projectId}/zones/${config.zone}/instances`,
        config,
      }),
      createHttpClientGoogle
    ),
    client: pipe(
      ({ spec, config }) => ({
        spec,
        baseURL: GCP_COMPUTE_BASE_URL,
        url: `/projects/${config.projectId}/zones/${config.zone}/instances`,
        config,
        isInstanceUp,
        isInstanceDown,
        configDefault: configDefault({ config }),
        findDependencies: findDependencies({ config }),
      }),
      GoogleClient
    ),
  }),
  ({ spec, config, httpClient, client }) => ({
    ...client,
    update: update({ httpClient, client, config, spec }),
    create: create({ httpClient, client, config }),
  })
);

const filterItem = ({ config }) =>
  pipe(
    tap((item) => {
      assert(config.zone);
      assert(config.projectId);
    }),
    omit(["disks", "networkInterfaces", "scheduling", "serviceAccounts"]),
    assign({
      machineType: ({ machineType }) =>
        machineType.replace(
          `${GCP_COMPUTE_BASE_URL}/projects/${config.projectId}/zones/${config.zone}/machineTypes/`,
          ""
        ),
    })
  );

// See https://cloud.google.com/compute/docs/instances/update-instance-properties#updatable-properties
const VM_INSTANCE_ATTRIBUTES_RESTART = [
  "reservationAffinity",
  "disk",
  "displayDevice",
  "guestAccelerator",
  "machineType",
  "minCpuPlatform",
  "scheduling",
  "serviceAccount",
  "shieldedInstanceConfig",
  "labels",
];

const VM_INSTANCE_ATTRIBUTES_REFRESH = [
  "deletionProtection",
  "description",
  "disk",
  "metadata",
  "tags",
];

export const compareVmInstance = pipe(
  tap(({ config }) => {
    assert(config);
  }),
  //TODO
  compareGoogle({
    filterTarget: pipe(pick(["config"]), filterItem),
    filterLive: pipe(pick(["config"]), filterItem),
  }),
  assign({
    // TODO change image ?
    // updateNeedDestroy: pipe([
    //   get("liveDiff.updated"),
    //   Object.keys,
    //   or([find((key) => includes(key)(["ImageId"]))]),
    // ]),
    // updateNeedRefresh: or([
    //   pipe([
    //     get("liveDiff.updated"),
    //     keys,
    //     or([find((key) => includes(key)(VM_INSTANCE_ATTRIBUTES_REFRESH))]),
    //   ]),
    //   pipe([
    //     get("liveDiff.added"),
    //     keys,
    //     or([find((key) => includes(key)(VM_INSTANCE_ATTRIBUTES_REFRESH))]),
    //   ]),
    // ]),
    updateNeedRestart: or(
      pipe(
        get("liveDiff.updated"),
        keys,
        or(find(isIn(VM_INSTANCE_ATTRIBUTES_RESTART)))
      ),
      pipe(
        get("liveDiff.added"),
        keys,
        or(find(isIn(VM_INSTANCE_ATTRIBUTES_RESTART)))
      )
    ),
  }),
  tap((diff) => {
    logger.debug(`compareVmInstance ${tos(diff)}`);
  })
);
