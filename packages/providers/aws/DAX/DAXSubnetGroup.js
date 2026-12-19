import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, assign, omit, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, pluck } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe([
  tap(({ SubnetGroupName }) => {
    assert(SubnetGroupName);
  }),
  pick(["SubnetGroupName"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assign({ SubnetIds: pipe([get("Subnets"), pluck("SubnetIdentifier")]) }),
    omit(["Subnets"]),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html
export const DAXSubnetGroup = ({ compare }) => ({
  type: "SubnetGroup",
  package: "dax",
  client: "DAX",
  propertiesDefault: {},
  omitProperties: ["Arn", "VpcId", "SubnetIds"],
  inferName: () =>
    pipe([
      get("SubnetGroupName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("SubnetGroupName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      tap((params) => {
        assert(true);
      }),
      get("SubnetGroupName"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("SubnetIds"),
          tap((ids) => {
            assert(ids);
          }),
        ]),
    },
  },
  ignoreErrorCodes: ["SubnetGroupNotFoundFault"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html#describeSubnetGroups-property
  getById: {
    method: "describeSubnetGroups",
    getField: "SubnetGroups",
    pickId: pipe([
      tap(({ SubnetGroupName }) => {
        assert(SubnetGroupName);
      }),
      ({ SubnetGroupName }) => ({
        SubnetGroupNames: [SubnetGroupName],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html#describeSubnetGroups-property
  getList: {
    method: "describeSubnetGroups",
    getParam: "SubnetGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html#createSubnetGroup-property
  create: {
    method: "createSubnetGroup",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html#updateSubnetGroup-property
  update: {
    method: "updateSubnetGroup",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html#deleteSubnetGroup-property
  destroy: {
    method: "deleteSubnetGroup",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { subnets },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(subnets);
      }),
      () => otherProps,
      defaultsDeep({
        SubnetIds: pipe([
          () => subnets,
          map((subnet) => getField(subnet, "SubnetId")),
        ])(),
      }),
    ])(),
});
