import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, assign, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, pluck, callProp, isIn } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./DocDBCommon.js";

const isDefaultParameterGroup = pipe([
  get("DBSubnetGroupName"),
  callProp("startsWith", "default"),
]);

const managedByOther = () => pipe([isDefaultParameterGroup]);

const buildArn = () =>
  pipe([
    get("DBSubnetGroupArn"),
    tap((DBSubnetGroupArn) => {
      assert(DBSubnetGroupArn);
    }),
  ]);

const pickId = pipe([
  tap(({ DBSubnetGroupName }) => {
    assert(DBSubnetGroupName);
  }),
  pick(["DBSubnetGroupName"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
    assign({ SubnetIds: pipe([get("Subnets"), pluck("SubnetIdentifier")]) }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DocDB.html
export const DocDBDBSubnetGroup = () => ({
  type: "DBSubnetGroup",
  package: "docdb",
  client: "DocDB",
  propertiesDefault: {},
  omitProperties: [
    "SubnetGroupStatus",
    "Subnets",
    "DBSubnetGroupArn",
    "VpcId",
    "SubnetIds", //TODO
  ],
  inferName: () =>
    pipe([
      get("DBSubnetGroupName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("DBSubnetGroupName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("DBSubnetGroupName"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["DBSubnetGroupNotFoundFault"],
  managedByOther,
  cannotBeDeleted: managedByOther,
  dependencies: {
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      required: true,
      pathId: "SubnetIds",
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("SubnetIds"),
          tap((SubnetIds) => {
            assert(SubnetIds);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DocDB.html#describeDBSubnetGroups-property
  getById: {
    method: "describeDBSubnetGroups",
    getField: "DBSubnetGroups",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DocDB.html#describeDBSubnetGroups-property
  getList: {
    method: "describeDBSubnetGroups",
    getParam: "DBSubnetGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DocDB.html#createDBSubnetGroup-property
  create: {
    method: "createDBSubnetGroup",
    pickCreated: ({ payload }) => pipe([() => payload]),
    isInstanceUp: pipe([get("SubnetGroupStatus"), isIn(["Complete"])]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DocDB.html#updateDBSubnetGroup-property
  update: {
    method: "modifyDBSubnetGroup",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DocDB.html#deleteDBSubnetGroup-property
  destroy: {
    method: "deleteDBSubnetGroup",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { subnets },
    config,
  }) =>
    pipe([
      tap(() => {
        assert(subnets);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      assign({
        SubnetIds: pipe([
          () => subnets,
          map((subnet) => getField(subnet, "SubnetId")),
        ]),
      }),
    ])(),
});
