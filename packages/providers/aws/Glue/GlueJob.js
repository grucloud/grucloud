import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  objOf,
  omit,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, assignTags } from "./GlueCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const findId = () =>
  pipe(
    get("Name"),
    tap((id) => {
      assert(id);
    })
  );

const assignArn = ({ config }) =>
  pipe(
    tap(({ Name }) => {
      assert(Name);
    }),
    assign({
      Arn: pipe(
        ({ Name }) =>
          `arn:${config.partition}:glue:${
            config.region
          }:${config.accountId()}:job/${Name}`
      ),
    })
  );

const pickId = pipe(
  tap((params) => {
    assert(params);
  }),
  ({ Name }) => ({ JobName: Name })
);

const decorate = ({ endpoint, config }) =>
  pipe(
    //
    assignArn({ config }),
    assignTags({ endpoint, buildArn: buildArn() })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html
export const GlueJob = () => ({
  type: "Job",
  package: "glue",
  client: "Glue",
  ignoreErrorCodes: ["EntityNotFoundException"],
  inferName: () => get("Name"),
  findName: () => pipe(get("Name")),
  findId,
  omitProperties: [
    "CreatedOn",
    "LastModifiedOn",
    "AllocatedCapacity",
    "MaxCapacity",
    "Role",
    "Arn",
  ],
  propertiesDefault: {
    JobMode: "SCRIPT",
    JobRunQueuingEnabled: false,
  },
  dependencies: {
    role: {
      type: "Role",
      group: "IAM",
      dependencyId: () => pipe(get("Role")),
    },
  },
  getByName: ({ getList, endpoint, getById }) =>
    pipe(({ name }) => ({ Name: name }), getById({})),
  getById: {
    method: "getJob",
    pickId,
    getField: "Job",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#listJobs-property
  getList: {
    method: "listJobs",
    getParam: "JobNames",
    decorate: ({ getById }) =>
      pipe(
        tap((params) => {
          assert(params);
        }),
        objOf("Name"),
        getById
      ),
    noSortKey: true,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#createJob-property
  create: {
    method: "createJob",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#updateJob-property
  update: {
    method: "updateJob",
    filterParams: ({ payload, live }) => pipe(() => payload, omit(["Tags"]))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#deleteJob-property
  destroy: {
    method: "deleteJob",
    pickId,
  },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { role },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(role);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
        Role: getField(role, "Arn"),
      })
    )(),
});
