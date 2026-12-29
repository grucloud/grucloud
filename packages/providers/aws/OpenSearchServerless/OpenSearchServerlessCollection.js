import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  filter,
  get,
  includes,
  map,
  pick,
  pipe,
  pluck,
  tap,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./OpenSearchServerlessCommon.js";

const buildArn = () =>
  pipe(
    get("arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ id }) => {
    assert(id);
  }),
  pick(["id"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html
export const OpenSearchServerlessCollection = ({ compare }) => ({
  type: "Collection",
  package: "opensearchserverless",
  client: "OpenSearchServerless",
  propertiesDefault: {
    standbyReplicas: "ENABLED",
  },
  omitProperties: [
    "id",
    "arn",
    "status",
    "lastModifiedDate",
    "kmsKeyArn",
    "createdDate",
    "collectionEndpoint",
    "dashboardEndpoint",
    "deletionProtection",
    "fipsEndpoints",
  ],
  inferName: () => pipe(get("name")),
  findName: () => pipe(get("name")),
  findId: () =>
    pipe(
      get("id"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("kmsKeyArn"),
    },
    securityPolicies: {
      type: "SecurityPolicy",
      group: "OpenSearchServerless",
      list: true,
      dependencyIds:
        ({ lives, config }) =>
        ({ name }) =>
          pipe(
            lives.getByType({
              type: "SecurityPolicy",
              group: "OpenSearchServerless",
              providerName: config.providerName,
            }),
            filter(
              pipe(
                get("live.policy"),
                JSON.stringify,
                includes(`collection/${name}`)
              )
            ),
            pluck("id")
          )(),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#batchGetCollection-property
  getById: {
    method: "batchGetCollection",
    getField: "collectionDetails",
    pickId: pipe(
      tap(({ id }) => {
        assert(id);
      }),
      ({ id }) => ({ ids: [id] })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#listCollections-property
  getList: {
    method: "listCollections",
    getParam: "collectionSummaries",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#createCollection-property
  create: {
    method: "createCollection",
    pickCreated: ({ payload }) => pipe(get("createCollectionDetail")),
    isInstanceUp: pipe(eq(get("status"), "ACTIVE")),
    isInstanceError: pipe(eq(get("status"), "FAILED")),
    getErrorMessage: get("collectionErrorDetails", "errorMessage"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#updateCollection-property
  update: {
    method: "updateCollection",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#deleteCollection-property
  destroy: {
    method: "deleteCollection",
    pickId,
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
      })
    )(),
});
