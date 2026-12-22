import assert from "node:assert";
import {
  assign,
  differenceWith,
  filter,
  first,
  get,
  isDeepEqual,
  pipe,
  tap,
  tryCatch,
} from "riocuru";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpIamPolicy" });
import { tos } from "@grucloud/core/tos.js";
import { omitIfEmpty, rejectHttpError } from "@grucloud/core/Common.js";
import { createHttpClientGoogle } from "../../GoogleCommon.js";

const findName = () => () => "policy";

const prevervedRolesName = [
  "roles/owner",
  "roles/resourcemanager.projectIamAdmin",
  "roles/iam.serviceAccountAdmin",
];

const configDefault = ({ properties, live }) =>
  pipe(
    tap(() => {
      assert(live);
    }),
    () => live,
    get("bindings"),
    tap((bindings) => {
      assert(bindings);
    }),
    filter(({ role }) => prevervedRolesName.includes(role)),
    tap((bindings) => {
      logger.debug(`configDefault ${tos(bindings)}`);
    }),
    //TODO merge members bindings and properties.policy.bindings
    (preservedBindings) => ({
      policy: {
        etag: live.etag,
        bindings: [...properties.policy.bindings, ...preservedBindings],
      },
    }),
    tap((policy) => {
      logger.debug(`configDefault ${tos(policy)}`);
    })
  )();

const getList = ({ httpClient, config }) =>
  tryCatch(
    pipe(
      () => ({
        name: `getList getIamPolicy`,
        fn: pipe(() => ":getIamPolicy", httpClient.post),
        config,
      }),
      retryCallOnError,
      get("data"),
      (policy) => [policy]
    ),
    rejectHttpError({ prefix: "getList" })
  );

const getByName = ({ httpClient, config }) =>
  pipe(
    tap(() => {
      logger.debug(`getByName`);
    }),
    getList({ httpClient, config }),
    first
  );

const update = ({ httpClient, config }) =>
  pipe(
    tap((xx) => {
      logger.info("update");
    }),
    ({ payload }) => ({
      name: `setIamPolicy`,
      fn: () =>
        httpClient.request(":setIamPolicy", {
          method: "POST",
          data: payload,
        }),
      config,
    }),
    retryCallOnError,
    tap((xx) => {
      logger.info("updated");
    })
  );

// https://cloud.google.com/iam/docs/granting-changing-revoking-access#iam-modify-policy-role-rests
export const GcpIamPolicy = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  assign({
    httpClient: pipe(
      ({ config }) => ({
        baseURL: `https://cloudresourcemanager.googleapis.com/v1`,
        url: `/projects/${config.projectId}`,
        config,
      }),
      createHttpClientGoogle
    ),
  }),
  ({ spec, config, httpClient }) => ({
    spec,
    config,
    findName,
    findId: findName,
    getList: getList({ httpClient, config }),
    update: update({ httpClient, config }),
    getByName: getByName({ httpClient, config }),
    configDefault,
    cannotBeDeleted: () => () => true,
  })
);

export const compareIamPolicy = pipe(
  ({ target, live }) => ({
    liveDiff: {
      added: {
        bindings: differenceWith(
          isDeepEqual,
          target.policy.bindings
        )(live.bindings),
      },
      deleted: {
        bindings: differenceWith(
          isDeepEqual,
          live.bindings
        )(target.policy.bindings),
      },
    },
    targetDiff: {},
  }),
  omitIfEmpty(["liveDiff.added.bindings", "liveDiff.deleted.bindings"]),
  tap((diff) => {
    logger.debug(`compareIamPolicy ${tos(diff)}`);
  })
);
