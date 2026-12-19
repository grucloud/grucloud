import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, map, get, filter, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const {
  find,
  first,
  pluck,
  defaultsDeep,
  isEmpty,
  differenceWith,
  isDeepEqual,
  flatten,
} = rubicoX;
import { retryCallOnError } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpIamPolicy" });
import { tos } from "@grucloud/core/tos.js";
import {
  axiosErrorToJSON,
  logError,
  omitIfEmpty,
} from "@grucloud/core/Common.js";
import { createAxiosMakerGoogle } from "../../GoogleCommon.js";

// https://cloud.google.com/iam/docs/granting-changing-revoking-access#iam-modify-policy-role-rests
export const GcpIamPolicy = ({ spec, config }) => {
  assert(spec);
  assert(config);
  const { projectId } = config;

  const findName = () => () => "policy";
  const findId = () => () => "policy";

  const axios = createAxiosMakerGoogle({
    baseURL: `https://cloudresourcemanager.googleapis.com/v1`,
    url: `/projects/${projectId}`,
    config,
  });

  const prevervedRolesName = [
    "roles/owner",
    "roles/resourcemanager.projectIamAdmin",
    "roles/iam.serviceAccountAdmin",
  ];

  const configDefault = ({ properties, live }) =>
    pipe([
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
      }),
    ])();

  const getList = tryCatch(
    pipe([
      () =>
        retryCallOnError({
          name: `getList getIamPolicy`,
          fn: () => axios.post(":getIamPolicy"),
          config,
        }),
      get("data"),
      (policy) => [policy],
    ]),
    (error) => {
      logError(`getList`, error);
      throw axiosErrorToJSON(error);
    }
  );

  const getByName = pipe([
    tap(() => {
      logger.debug(`getByName`);
    }),
    getList,
    first,
  ]);

  const update = pipe([
    tap((xx) => {
      logger.info("update");
    }),
    ({ payload }) =>
      retryCallOnError({
        name: `setIamPolicy`,
        fn: () =>
          axios.request(":setIamPolicy", {
            method: "POST",
            data: payload,
          }),
        config,
      }),
    tap((xx) => {
      logger.info("updated");
    }),
  ]);

  return {
    spec,
    config,
    findName,
    findId,
    getList,
    update,
    getByName,
    configDefault,
    cannotBeDeleted: () => () => true,
  };
};

export const compareIamPolicy = pipe([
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
  }),
]);
