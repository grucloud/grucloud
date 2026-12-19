import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe([
  tap((params) => {
    assert(true);
  }),
]);

export const BackupRegionSettings = ({}) => ({
  type: "RegionSettings",
  package: "backup",
  client: "Backup",
  cannotBeDeleted: () => () => true,
  //TODO
  managedByOther: () => () => true,
  inferName: () => () => "region",
  findName: () => pipe([() => "region"]),
  findId: () => pipe([() => "region"]),
  propertiesDefault: {},
  omitProperties: [],
  ignoreResource: () => true,
  ignoreErrorCodes: [],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#describeRegionSettings-property
  getById: {
    method: "describeRegionSettings",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#describeRegionSettings-property
  getList: {
    method: "describeRegionSettings",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#updateRegionSettings-property
  create: {
    method: "updateRegionSettings",
    pickCreated: ({ payload }) => pipe([() => payload]),
    filterPayload: ({ lives }) => pipe([]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#updateRegionSettings-property
  update: {
    method: "updateRegionSettings",
    filterParams: ({ payload, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#updateRegionSettings-property
  destroy: {
    method: "updateRegionSettings",
    pickId: () => ({
      //RegionSettings: { isCrossAccountBackupEnabled: "false" },
    }),
    isInstanceDown: () => true,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: {},
    config,
  }) => pipe([() => otherProps, defaultsDeep({})])(),
});
