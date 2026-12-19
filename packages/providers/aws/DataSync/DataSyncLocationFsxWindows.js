import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, map, eq, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags, findFsxFromLocation } from "./DataSyncCommon.js";

const buildArn = () =>
  pipe([
    get("LocationArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ LocationArn }) => {
    assert(LocationArn);
  }),
  pick(["LocationArn"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html
export const DataSyncLocationFsxWindows = ({ compare }) => ({
  type: "LocationFsxWindows",
  package: "datasync",
  client: "DataSync",
  propertiesDefault: {},
  omitProperties: [
    "LocationArn",
    "LocationUri",
    "CreationTime",
    "SecurityGroupArns",
    "FsxFilesystemArn",
  ],
  inferName: ({ dependenciesSpec: { fsxFileSystem } }) =>
    pipe([
      tap((params) => {
        assert(fsxFileSystem);
      }),
      () => `${fsxFileSystem}`,
    ]),
  findName: ({ lives, config }) =>
    pipe([
      tap((params) => {
        assert(true);
      }),

      findFsxFromLocation({ lives, config }),
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("LocationArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["InvalidRequestException"],
  dependencies: {
    fsxFileSystem: {
      type: "FileSystem",
      group: "FSx",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          findFsxFromLocation({ lives, config }),
          get("id"),
          tap((id) => {
            assert(id);
          }),
        ]),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("SecurityGroupArns"),
          map((securityGroupArn) =>
            pipe([
              lives.getByType({
                type: "SecurityGroup",
                group: "EC2",
                providerName: config.providerName,
              }),
              find(eq(get("live.Arn"), securityGroupArn)),
            ])()
          ),
        ]),
    },
  },
  environmentVariables: [{ path: "Password", suffix: "PASSWORD" }],
  compare: compare({ filterAll: () => pipe([omit(["Password"])]) }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html#describeLocationFsxWindows-property
  getById: {
    method: "describeLocationFsxWindows",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html#listLocations-property
  getList: {
    enhanceParams: () =>
      pipe([
        () => ({
          Filters: [
            {
              Name: "LocationType",
              Operator: "Contains",
              Values: ["win"],
            },
          ],
        }),
      ]),
    method: "listLocations",
    getParam: "Locations",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html#createLocationFsxWindows-property
  create: {
    method: "createLocationFsxWindows",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html#deleteLocationFsxWindows-property
  destroy: {
    method: "deleteLocation",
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
    dependencies: { fsxFileSystem, securityGroups },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(fsxFileSystem);
        assert(securityGroups);
      }),
      () => otherProps,
      defaultsDeep({
        FsxFilesystemArn: getField(fsxFileSystem, "ResourceARN"),
        SecurityGroupArns: pipe([
          () => securityGroups,
          map((sg) => getField(sg, "Arn")),
        ])(),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});
