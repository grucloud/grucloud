import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  filterOut,
  first,
  get,
  map,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ DirectoryId }) => {
    assert(DirectoryId);
  }),
  pick(["DirectoryId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const getFieldByKey = (key) => (resource) => getField(resource, key);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectoryService.html
export const DirectoryServiceRegion = () => ({
  type: "Region",
  package: "directory-service",
  client: "DirectoryService",
  propertiesDefault: {},
  omitProperties: [
    "DirectoryId",
    "Status",
    "RegionType",
    "VpcSettings",
    "LaunchTime",
    "StatusLastUpdatedDateTime",
    "LastUpdatedDateTime",
  ],
  inferName:
    ({ dependenciesSpec: { directory } }) =>
    ({ RegionName }) =>
      pipe(
        tap((params) => {
          assert(directory);
        }),
        () => `${directory}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ RegionName, DirectoryId }) =>
      pipe(
        tap((name) => {
          assert(RegionName);
          assert(DirectoryId);
        }),
        () => DirectoryId,
        lives.getById({
          type: "Directory",
          group: "DirectoryService",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        })
        //append(`::${RegionName}`),
      )(),
  findId: () =>
    pipe(
      get("DirectoryId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    directory: {
      type: "Directory",
      group: "DirectoryService",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("DirectoryId"),
          tap((id) => {
            assert(id);
          })
        ),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("VpcSettings.SubnetIds"),
    },
  },
  ignoreErrorCodes: [
    "EntityDoesNotExistException",
    "DirectoryDoesNotExistException",
    "ResourceNotFoundException",
  ],
  getById: {
    method: "describeRegions",
    getField: "RegionsDescription",
    pickId: pick(["DirectoryId", "RegionName"]),
    decorate,
  },
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Directory", group: "DirectoryService" },
        pickKey: pipe(
          pick(["DirectoryId"]),
          tap(({ DirectoryId }) => {
            assert(DirectoryId);
          })
        ),
        method: "describeRegions",
        getParam: "RegionsDescription",
        config,
        decorate,
        // The primary region comes with the directory: AWS refuses to add it
        transformListPost: () => filterOut(eq(get("RegionType"), "Primary")),
      },
      client.getListWithParent
    ),

  create: {
    method: "addRegion",
    filterPayload: ({ VpcSettings, ...other }) => ({
      ...other,
      VPCSettings: VpcSettings,
    }),
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  destroy: {
    method: "removeRegion",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { directory, subnets },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(directory);
        assert(subnets);
      }),
      () => otherProps,
      defaultsDeep({
        DirectoryId: getField(directory, "DirectoryId"),
        VpcSettings: {
          SubnetIds: pipe(() => subnets, map(getFieldByKey("SubnetId")))(),
          VpcId: pipe(() => subnets, first, getFieldByKey("VpcId"))(),
        },
      })
    )(),
});
