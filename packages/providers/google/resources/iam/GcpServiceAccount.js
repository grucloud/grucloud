import assert from "node:assert";
import {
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
import { createAxiosMakerGoogle } from "../../GoogleCommon.js";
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

const fetchIamPolicy = ({ axios }) =>
  pipe(
    ({ name }) =>
      retryCallOnError({
        name: `fetchIamPolicy ${name}`,
        fn: pipe(() => axios.post(`${name}:getIamPolicy`)),
        isExpectedException: eq(get("response.status"), 404),
        config: { retryCount: 20, retryDelay: 5e3 },
      }),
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
  ({ axios }) =>
  ({ data }) =>
    pipe(
      tap(() => {
        assert(data);
        assert(data.name);
      }),
      () => data,
      assign({
        iamPolicy: () => fetchIamPolicy({ axios })({ name: data.name }),
      }),
      tap((xxx) => {
        logger.debug("onResponseGet");
      })
    )();

const onResponseList =
  ({ axios }) =>
  () =>
  ({ accounts = [] }) =>
    pipe(
      () => accounts,
      map(
        assign({
          iamPolicy: (account) =>
            fetchIamPolicy({ axios })({ name: account.name }),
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
    axios: ({ config }) => createAxiosMakerGoogle({ baseURL, config }),
  }),
  ({ spec, config, axios }) =>
    GoogleClient({
      spec,
      baseURL,
      url: `/projects/${config.projectId}/serviceAccounts`,
      config,
      findName,
      findId,
      findTargetId: findId,
      onResponseGet: onResponseGet({ axios }),
      onResponseList: onResponseList({ axios }),
      configDefault: configDefault({ config }),
      isDefault: cannotBeDeleted,
      managedByOther: cannotBeDeleted,
      cannotBeDeleted,
    })
);
