import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  first,
  get,
  map,
  not,
  or,
  pipe,
  tap,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "GcpServiceAccount",
});
import { tos } from "@grucloud/core/tos.js";
import GoogleClient from "../../GoogleClient.js";
import { createHttpClientGoogle } from "../../GoogleCommon.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

const findName = () => pipe(get("email"), callProp("split", "@"), first);

const isOurMinionServiceAccount =
  ({ config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(config);
        assert(config.managedByDescription, `missing managedByDescription`);
        assert(live, "live");
      }),
      () => live,
      eq(get("description"), config.managedByDescription)
    )();

const managedByGoogle =
  ({ config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(config);
        assert(live, "live");
      }),
      () => live,
      get("name"),
      callProp("endsWith", "-compute@developer.gserviceaccount.com")
    )();

export { isOurMinionServiceAccount };

const baseURL = `https://iam.googleapis.com/v1`;

const fetchIamPolicy = ({ httpClient }) =>
  pipe(
    ({ name }) => ({
      name: `fetchIamPolicy ${name}`,
      fn: pipe(() => `${name}:getIamPolicy`, httpClient.post),
      isExpectedException: eq(get("response.status"), 404),
      config: { retryCount: 20, retryDelay: 5e3 },
    }),
    retryCallOnError,
    get("data")
  );

const configDefault =
  ({ config }) =>
  ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        serviceAccount: {
          description: config.managedByDescription,
        },
      })
    );

const findId = () => get("uniqueId");

const onResponseGet =
  ({ httpClient }) =>
  ({ data }) =>
    pipe(
      tap(() => {
        assert(data);
        assert(data.name);
      }),
      () => data,
      assign({
        iamPolicy: pipe(
          () => ({ name: data.name }),
          fetchIamPolicy({ httpClient })
        ),
      }),
      tap((xxx) => {
        logger.debug("onResponseGet");
      })
    )();

const onResponseList =
  ({ httpClient }) =>
  () =>
  ({ accounts = [] }) =>
    pipe(
      () => accounts,
      map(
        assign({
          iamPolicy: (account) =>
            fetchIamPolicy({ httpClient })({ name: account.name }),
        })
      )
    )();

const cannotBeDeleted = ({ config }) =>
  or(managedByGoogle({ config }), not(isOurMinionServiceAccount({ config })));

// https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts
// https://cloud.google.com/iam/docs/creating-managing-service-accounts#creating
export const GcpServiceAccount = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  assign({
    httpClient: pipe(
      all({ config: get("config"), baseURL: () => baseURL }),
      createHttpClientGoogle
    ),
  }),
  ({ spec, config, httpClient }) => ({
    spec,
    baseURL,
    url: `/projects/${config.projectId}/serviceAccounts`,
    config,
    findName,
    findId,
    findTargetId: findId,
    onResponseGet: onResponseGet({ httpClient }),
    onResponseList: onResponseList({ httpClient }),
    configDefault: configDefault({ config }),
    isDefault: cannotBeDeleted,
    managedByOther: cannotBeDeleted,
  }),
  GoogleClient
);
