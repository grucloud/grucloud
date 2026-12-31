import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  get,
  map,
  pick,
  pipe,
  pluck,
  tap,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags } from "../AwsCommon.js";

import { sortFields } from "../updateFields.js";
import { Tagger, assignTags } from "./MemoryDBCommon.js";

const pickId = pipe(
  tap(({ Name }) => {
    assert(Name);
  }),
  ({ Name }) => ({ SubnetGroupName: Name })
);

const sortIds = sortFields(["SubnetIds"]);

const buildArn = () =>
  pipe(
    get("ARN"),
    tap((ARN) => {
      assert(ARN);
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    assign({ SubnetIds: pipe(get("Subnets"), pluck("Identifier")) }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

export const MemoryDBSubnetGroup = ({ compare }) => ({
  type: "SubnetGroup",
  package: "memorydb",
  client: "MemoryDB",
  inferName: () => get("Name"),
  findName: () => pipe(get("Name")),
  findId: () => pipe(get("Name")),
  ignoreErrorCodes: ["SubnetGroupNotFoundFault"],
  compare: compare({ filterAll: () => sortIds }),
  omitProperties: ["ARN", "VpcId", "Subnets", "SupportedNetworkTypes"],
  dependencies: {
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      pathId: "SubnetIds",
      dependencyIds: ({ lives, config }) =>
        pipe(get("Subnets"), pluck("Identifier")),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MemoryDB.html#describeSubnetGroups-property
  getById: {
    method: "describeSubnetGroups",
    getField: "SubnetGroups",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MemoryDB.html#describeSubnetGroups-property
  getList: {
    method: "describeSubnetGroups",
    getParam: "SubnetGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MemoryDB.html#createSubnetGroup-property
  create: {
    method: "createSubnetGroup",
    filterPayload: pipe(({ Name, ...other }) => ({
      SubnetGroupName: Name,
      ...other,
    })),
    pickCreated: ({ payload }) => pipe(get("SubnetGroup")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MemoryDB.html#updateSubnetGroup-property
  update: {
    method: "updateSubnetGroup",
    filterParams: pipe(
      all({
        fields: pipe(get("payload"), pick(["Description", "SubnetIds"])),
        id: pipe(get("live"), pickId),
      }),
      ({ fields, id }) => ({ ...fields, ...id })
    ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MemoryDB.html#deleteSubnetGroup-property
  destroy: {
    method: "deleteSubnetGroup",
    pickId,
  },
  getByName: ({ getList, endpoint, getById }) =>
    pipe(
      ({ name }) => ({
        Name: name,
      }),
      getById({})
    ),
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
    dependencies: { subnets },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(subnets);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      }),
      assign({
        SubnetIds: pipe(
          () => subnets,
          map((subnet) => getField(subnet, "SubnetId"))
        ),
      })
    )(),
});
