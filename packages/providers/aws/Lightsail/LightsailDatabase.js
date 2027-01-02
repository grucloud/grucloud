import assert from "node:assert";
import { defaultsDeep, eq, get, omit, pick, pipe, tap } from "riocuru";

import { buildTags } from "../AwsCommon.js";

import { Tagger, filterLiveDefault } from "./LightsailCommon.js";
import { databaseItems } from "./LightsailCost.js";

const buildArn = () =>
  pipe(
    get("relationalDatabaseName"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ relationalDatabaseName }) => {
    assert(relationalDatabaseName);
  }),
  pick(["relationalDatabaseName"])
);

const decorate = ({ endpoint }) =>
  pipe(({ name, location, ...other }) => ({
    relationalDatabaseName: name,
    availabilityZone: location.availabilityZone,
    ...other,
  }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html
export const LightsailDatabase = ({ compare, cost }) => ({
  type: "Database",
  cost: cost.costOf(databaseItems),
  package: "lightsail",
  client: "Lightsail",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["backupRetentionEnabled"],
  propertiesDefault: {
    publiclyAccessible: false,
    backupRetentionEnabled: true,
  },
  omitProperties: [
    "caCertificateIdentifier",
    "masterUserPassword",
    "pendingModifiedValues",
    // It comes from relationalDatabaseBlueprintId, and AWS upgrades it.
  ],
  inferName: () => get("relationalDatabaseName"),
  environmentVariables: [
    { path: "masterUsername", suffix: "MASTER_USERNAME" },
    { path: "masterUserPassword", suffix: "MASTER_USER_PASSWORD" },
  ],
  compare: compare({
    filterTarget: () => pipe(omit(["masterUserPassword"])),
    filterAll: () => pipe(omit(["engineVersion"])),
  }),
  filterLive: filterLiveDefault,
  findName: () =>
    pipe(
      get("relationalDatabaseName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("relationalDatabaseName"),
      tap((id) => {
        assert(id);
      })
    ),
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ relationalDatabaseName: name }), getById({})),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  ignoreErrorCodes: ["DoesNotExist"],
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

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#getRelationalDatabase-property
  getById: {
    method: "getRelationalDatabase",
    getField: "relationalDatabase",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#getRelationalDatabases-property
  getList: {
    method: "getRelationalDatabases",
    getParam: "relationalDatabases",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#createRelationalDatabase-property
  create: {
    method: "createRelationalDatabase",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: pipe(eq(get("state"), "available")),
    isInstanceError: pipe(eq(get("state"), "error")),
    configIsUp: { retryCount: 40 * 12, retryDelay: 5e3 },
    // getErrorMessage: get("StatusMessage", "error"),
  },
  // TODO update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#updateRelationalDatabase-property
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#updateRelationalDatabaseParameters-property
  update: {
    method: "updateRelationalDatabase",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#deleteRelationalDatabase-property
  destroy: {
    method: "deleteRelationalDatabase",
    pickId: pipe(pickId, defaultsDeep({ skipFinalSnapshot: true })),
    shouldRetryOnExceptionMessages: [
      "Sorry, you can't delete a relational database in backing-up state; please try again later",
    ],
  },
});
