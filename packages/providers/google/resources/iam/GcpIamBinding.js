import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  get,
  isDeepEqual,
  map,
  not,
  pipe,
  some,
  tap,
  tryCatch,
  uniq,
  when,
} from "riocuru";

import { retryCallOnError } from "@grucloud/core/Retry.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { isDownByIdCore } from "@grucloud/core/Common.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpIamBinding" });
import { tos } from "@grucloud/core/tos.js";
import { rejectHttpError } from "@grucloud/core/Common.js";
import { createHttpClientGoogle } from "../../GoogleCommon.js";

const findName = () => get("role");
const findId = findName;

const isOurMinionIamBinding =
  ({ resources }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live, "live");
        assert(Array.isArray(resources), "resources");
      }),
      () => resources,
      some(pipe(get("name"), (name) => isDeepEqual(name)(findName({})(live))))
    )();

const cannotBeDeleted = ({ resources }) =>
  not(isOurMinionIamBinding({ resources }));

export { isOurMinionIamBinding };

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "ServiceAccount",
        group: "iam",
        ids: pipe(
          () => live,
          get("members"),
          filter(callProp("startsWith", "serviceAccount:")),
          map(
            pipe(callProp("replace", "serviceAccount:", ""), (email) =>
              pipe(
                lives.getByType({
                  providerName: config.providerName,
                  type: "ServiceAccount",
                  group: "iam",
                }),
                find(eq(get("live.email"), email)),
                get("id")
              )()
            )
          )
        )(),
      },
    ];

const configDefault = ({ name, properties, dependencies }) =>
  pipe(
    () => properties,
    defaultsDeep({
      role: name,
      members: pipe(
        dependencies,
        get("serviceAccounts"),
        map((sa) => `serviceAccount:${getField(sa, "email")}`)
      ),
    })
  )();

const getIamPolicy = ({ httpClient, config }) =>
  tryCatch(
    pipe(
      () => ({
        name: `getIamPolicy`,
        fn: pipe(() => ":getIamPolicy", httpClient.post),
        config,
      }),
      retryCallOnError,
      get("data"),
      tap((result) => {
        logger.debug(`getIamPolicy ${tos(result)}`);
      })
    ),
    rejectHttpError({ prefix: "getIamPolicy" })
  );

const getList = ({ httpClient, config }) =>
  tryCatch(
    pipe(getIamPolicy({ httpClient, config }), get("bindings")),
    rejectHttpError({ prefix: "getList" })
  );

const getByName =
  ({ httpClient, config }) =>
  ({ name }) =>
    pipe(
      tap(() => {
        logger.debug(`getByName ${name}`);
      }),
      getList({ httpClient, config }),
      find(eq(get("role"), name))
    )();

const isDownById = ({ httpClient, config }) =>
  isDownByIdCore({
    getById: ({ id }) => pipe({ name: id }, getByName({ httpClient, config })),
    getList: getList({ httpClient, config }),
    findId,
  });

const create =
  ({ httpClient, config }) =>
  ({ payload }) =>
    pipe(
      getIamPolicy({ httpClient, config }),
      assign({
        bindings: pipe(get("bindings"), (bindings) => [...bindings, payload]),
      }),
      tap((policy) => {
        logger.debug(`create policy: ${tos(policy)}`);
      }),
      (policy) => ({
        name: `create iam binding`,
        fn: () => httpClient.post(":setIamPolicy", { policy }),
        config,
      }),
      retryCallOnError,
      get("data")
    )();

const updateBinding = ({ currentBindings, newBinding }) =>
  pipe(
    () => currentBindings,
    map(
      when(eq(get("role"), newBinding.role), ({ role, members }) => ({
        role,
        members: uniq([...members, ...newBinding.members]),
      }))
    )
  )();

const update =
  ({ httpClient, config }) =>
  ({ payload }) =>
    pipe(
      tap(() => {
        logger.info(`update new binding ${tos(payload)}`);
      }),
      getIamPolicy({ httpClient, config }),
      assign({
        bindings: pipe(
          all({
            currentBindings: get("bindings"),
            newBinding: () => payload,
          }),
          updateBinding
        ),
      }),
      tap((policy) => {
        logger.debug(`update policy: ${tos(policy)}`);
      }),
      (policy) => ({
        name: `update iam binding`,
        fn: () => httpClient.post(":setIamPolicy", { policy }),
        config,
      }),
      retryCallOnError,
      get("data"),
      tap((xx) => {
        logger.info(`new binding updated ${tos(payload)}`);
      })
    )();

const destroy =
  ({ httpClient, config }) =>
  ({ live }) =>
    pipe(
      tap(() => {
        assert(live.role);
        logger.debug(`destroy iam binding ${live.role}`);
      }),
      getIamPolicy({ httpClient, config }),
      assign({
        bindings: pipe(get("bindings"), filterOut(eq(get("role"), live.role))),
      }),
      (policy) => ({
        name: `destroy iam binding ${live.role}`,
        fn: () => httpClient.post(":setIamPolicy", { policy }),
        config,
      }),
      retryCallOnError,
      get("data")
    )();

// https://cloud.google.com/iam/docs/granting-changing-revoking-access#iam-modify-policy-role-rests
export const GcpIamBinding = pipe(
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
    findId,
    getList: getList({ httpClient, config }),
    isDownById: isDownById({ httpClient, config }),
    create: create({ httpClient, config }),
    update: update({ httpClient, config }),
    destroy: destroy({ httpClient, config }),
    getByName: getByName({ httpClient, config }),
    configDefault,
    cannotBeDeleted,
    findDependencies: findDependencies({ config }),
  })
);
