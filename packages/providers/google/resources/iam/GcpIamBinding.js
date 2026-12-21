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
import { rejectAxiosError } from "@grucloud/core/Common.js";
import { createAxiosMakerGoogle } from "../../GoogleCommon.js";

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

const getIamPolicy = ({ axios, config }) =>
  tryCatch(
    pipe(
      () => ({
        name: `getIamPolicy`,
        fn: pipe(() => ":getIamPolicy", axios.post),
        config,
      }),
      retryCallOnError,
      get("data"),
      tap((result) => {
        logger.debug(`getIamPolicy ${tos(result)}`);
      })
    ),
    rejectAxiosError({ prefix: "getIamPolicy" })
  );

const getList = ({ axios, config }) =>
  tryCatch(
    pipe(getIamPolicy({ axios, config }), get("bindings")),
    rejectAxiosError({ prefix: "getList" })
  );

const getByName =
  ({ axios, config }) =>
  ({ name }) =>
    pipe(
      tap(() => {
        logger.debug(`getByName ${name}`);
      }),
      getList({ axios, config }),
      find(eq(get("role"), name))
    )();

const isDownById = ({ axios, config }) =>
  isDownByIdCore({
    getById: ({ id }) => getByName({ axios, config })({ name: id }),
    getList: getList({ axios, config }),
    findId,
  });

const create =
  ({ axios, config }) =>
  ({ payload }) =>
    pipe(
      getIamPolicy({ axios, config }),
      assign({
        bindings: pipe(get("bindings"), (bindings) => [...bindings, payload]),
      }),
      tap((policy) => {
        logger.debug(`create policy: ${tos(policy)}`);
      }),
      (policy) => ({
        name: `create iam binding`,
        fn: () => axios.post(":setIamPolicy", { policy }),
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
  ({ axios, config }) =>
  ({ payload }) =>
    pipe(
      tap(() => {
        logger.info(`update new binding ${tos(payload)}`);
      }),
      getIamPolicy({ axios, config }),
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
        fn: () => axios.post(":setIamPolicy", { policy }),
        config,
      }),
      retryCallOnError,
      get("data"),
      tap((xx) => {
        logger.info(`new binding updated ${tos(payload)}`);
      })
    )();

const destroy =
  ({ axios, config }) =>
  ({ live }) =>
    pipe(
      tap(() => {
        assert(live.role);
        logger.debug(`destroy iam binding ${live.role}`);
      }),
      getIamPolicy({ axios, config }),
      assign({
        bindings: pipe(get("bindings"), filterOut(eq(get("role"), live.role))),
      }),
      (policy) => ({
        name: `destroy iam binding ${live.role}`,
        fn: () => axios.post(":setIamPolicy", { policy }),
        config,
      }),
      retryCallOnError,
      get("data")
    )();

// https://cloud.google.com/iam/docs/granting-changing-revoking-access#iam-modify-policy-role-rests
export const GcpIamBinding = pipe(
  assign({
    axios: pipe(
      ({ config }) => ({
        baseURL: `https://cloudresourcemanager.googleapis.com/v1`,
        url: `/projects/${config.projectId}`,
        config,
      }),
      createAxiosMakerGoogle
    ),
  }),
  ({ spec, config, axios }) => ({
    spec,
    config,
    findName,
    findId,
    getList: getList({ axios, config }),
    isDownById: isDownById({ axios, config }),
    create: create({ axios, config }),
    update: update({ axios, config }),
    destroy: destroy({ axios, config }),
    getByName: getByName({ axios, config }),
    configDefault,
    cannotBeDeleted,
    findDependencies: findDependencies({ config }),
  })
);
