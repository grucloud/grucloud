import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  get,
  pick,
  pipe,
  tap,
  unless,
  tryCatch,
} from "riocuru";

import { buildTagsObject } from "@grucloud/core/Common.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";
import { Tagger, assignTags } from "./GlueCommon.js";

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
  pick(["Name", "CatalogId"])
);

const assignArn = ({ config }) =>
  pipe(
    assign({
      Arn: pipe(
        ({ Name }) =>
          `arn:${config.partition}:glue:${
            config.region
          }:${config.accountId()}:database/${Name}`
      ),
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignArn({ config }),
    // The databases shared by another account refuse to give their tags
    tryCatch(assignTags({ endpoint, buildArn: buildArn() }), (_, live) => live)
  );

const filterPayload = ({ CatalogId, Tags, ...other }) =>
  pipe(() => ({ DatabaseInput: other, CatalogId, Tags }))();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html
export const GlueDatabase = () => ({
  type: "Database",
  package: "glue",
  client: "Glue",
  propertiesDefault: {
    CreateTableDefaultPermissions: [
      {
        Permissions: ["ALL"],
        Principal: {
          DataLakePrincipalIdentifier: "IAM_ALLOWED_PRINCIPALS",
        },
      },
    ],
  },
  omitProperties: ["CatalogId", "Arn"],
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
      get("Arn"),
      tap((id) => {
        assert(id);
      })
    ),
  // compare: compare({
  //   filterTarget: () => pipe([omit(["compare"])]),
  // }),
  ignoreErrorCodes: ["EntityNotFoundException"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        CatalogId: pipe(
          get("CatalogId"),
          replaceAccountAndRegion({ lives, providerConfig })
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#getDatabase-property
  getById: {
    method: "getDatabase",
    getField: "Database",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#getDatabases-property
  getList: {
    method: "getDatabases",
    getParam: "DatabaseList",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#createDatabase-property
  create: {
    filterPayload,
    method: "createDatabase",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#updateDatabase-property
  update: {
    method: "updateDatabase",
    filterParams: ({ payload, diff, live }) =>
      pipe(
        () => payload,
        filterPayload,
        defaultsDeep({ Name: payload.name })
      )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#deleteDatabase-property
  destroy: {
    method: "deleteDatabase",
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
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});
