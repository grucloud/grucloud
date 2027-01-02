import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  map,
  pick,
  pipe,
  tap,
  replace,
} from "riocuru";

import { buildTagsObject, omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { Tagger, assignTags } from "./GlueCommon.js";
import { crawlerItems } from "./GlueCost.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Name }) => {
    assert(Name);
  }),
  pick(["Name"])
);

const assignArn = ({ config }) =>
  pipe(
    tap(({ Name }) => {
      assert(Name);
      assert(config);
    }),
    assign({
      Arn: pipe(
        ({ Name }) =>
          `arn:${config.partition}:glue:${
            config.region
          }:${config.accountId()}:crawler/${Name}`
      ),
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignArn({ config }),
    assignTags({ endpoint, buildArn: buildArn() }),
    omitIfEmpty([
      "Classifiers",
      "Targets.CatalogTargets",
      "Targets.DeltaTargets",
      "Targets.DynamoDBTargets",
      "Targets.HudiTargets",
      "Targets.IcebergTargets",
      "Targets.JdbcTargets",
      "Targets.LineageTargets",
      "Targets.MongoDBTargets",
      "Targets.S3Targets[].Exclusions",
    ])
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html
export const GlueCrawler = ({ cost }) => ({
  type: "Crawler",
  cost: cost.costOf(crawlerItems),
  package: "glue",
  client: "Glue",
  propertiesDefault: {
    LakeFormationConfiguration: {
      AccountId: "",
      UseLakeFormationCredentials: false,
    },
    LineageConfiguration: {
      CrawlerLineageSettings: "DISABLE",
    },
    RecrawlPolicy: {
      RecrawlBehavior: "CRAWL_EVERYTHING",
    },
    SchemaChangePolicy: {
      DeleteBehavior: "DEPRECATE_IN_DATABASE",
      UpdateBehavior: "UPDATE_IN_DATABASE",
    },
  },
  omitProperties: ["Arn", "CatalogId", "DatabaseName", "Role"],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("Name"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["EntityNotFoundException"],
  dependencies: {
    database: {
      type: "Database",
      group: "Glue",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("DatabaseName"),
          lives.getByName({
            type: "Database",
            group: "Glue",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("Role"),
          replace("service-role/", ""),
          lives.getByName({
            type: "Role",
            group: "IAM",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    s3Buckets: {
      type: "Bucket",
      group: "S3",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("Targets.S3Targets"),
          map(
            pipe(
              get("Path"),
              replace("s3://", ""),
              lives.getById({
                type: "Bucket",
                group: "S3",
                providerName: config.providerName,
              }),
              get("id")
            )
          )
        ),
    },
  },
  // filterLive: ({ lives, providerConfig }) =>
  //   pipe([
  //     assign({
  //       CatalogId: pipe([
  //         get("CatalogId"),
  //         replaceAccountAndRegion({ lives, providerConfig }),
  //       ]),
  //     }),
  //   ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#getCrawler-property
  getById: {
    method: "getCrawler",
    getField: "Crawler",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#getCrawlers-property
  getList: {
    method: "getCrawlers",
    getParam: "Crawlers",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#createCrawler-property
  create: {
    method: "createCrawler",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: pipe(eq(get("State"), "READY")),
    shouldRetryOnExceptionMessages: [
      // "assume role", "assume provided role" or "assume the role"
      "Service is unable to assume",
      // S3 does not know the credentials of a new role yet
      "The AWS Access Key Id you provided does not exist",
    ],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#updateCrawler-property
  update: {
    method: "updateCrawler",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#deleteCrawler-property
  destroy: {
    method: "deleteCrawler",
    pickId,
  },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  getByName: ({ getById }) => pipe(({ name }) => ({ Name: name }), getById({})),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { iamRole, database },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(database);
        assert(iamRole);
      }),
      () => otherProps,
      defaultsDeep({
        // error http 500 when Tags are set
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
        DatabaseName: getField(database, "Name"),
        Role: getField(iamRole, "Arn"),
      })
    )(),
});
