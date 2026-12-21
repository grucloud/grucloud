import assert from "node:assert";
import { defaultsDeep, get, identity, pick, pipe, tap } from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";

import { managedByEFS } from "./BackupCommon.js";

const pickId = pick(["SelectionId", "BackupPlanId"]);

const decorate = () =>
  pipe(
    omitIfEmpty([
      "Conditions.StringEquals",
      "Conditions.StringLike",
      "Conditions.StringNotEquals",
      "Conditions.StringNotLike",
    ]),
    omitIfEmpty(["Conditions", "ListOfTags", "NotResources"])
  );

// EFS FileSystem
const managedByOther = () => pipe(managedByEFS);

export const BackupBackupSelection = ({}) => ({
  type: "BackupSelection",
  package: "backup",
  client: "Backup",
  //TODO prefix with backup plan name
  inferName: () => get("SelectionName"),
  findName: () => pipe(get("SelectionName")),
  findId: () => pipe(get("SelectionId")),
  managedByOther,
  cannotBeDeleted: managedByOther,
  propertiesDefault: {},
  omitProperties: [
    "BackupPlanId",
    "CreationDate",
    "CreatorRequestId",
    "SelectionId",
    "IamRoleArn",
  ],
  dependencies: {
    backupPlan: {
      type: "BackupPlan",
      group: "Backup",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("BackupPlanId")),
    },
    iamRole: {
      type: "Role",
      group: "IAM",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("IamRoleArn")),
    },
  },
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#listBackupSelections-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "BackupPlan", group: "Backup" },
        pickKey: pipe(pick(["BackupPlanId"])),
        method: "listBackupSelections",
        getParam: "BackupSelectionsList",
        config,
        decorate:
          ({ parent }) =>
          (live) =>
            pipe(() => live, getById({}), defaultsDeep(live))(),
      },
      client.getListWithParent
    ),
  update:
    ({ endpoint }) =>
    ({ pickId, payload, diff, live }) =>
      pipe(
        () => "No AWS API to update a BackupSelection",
        Error,
        (err) => Promise.reject(err)
      )(),
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "InvalidParameterValueException",
  ],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#getBackupSelection-property
  getById: {
    method: "getBackupSelection",
    getField: "BackupSelection",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#createBackupSelection-property
  create: {
    method: "createBackupSelection",
    filterPayload: ({ BackupPlanId, ...other }) =>
      pipe(() => ({ BackupPlanId, BackupSelection: other }))(),
    pickCreated: ({ payload }) => pipe(identity),
    shouldRetryOnExceptionMessages: [
      "cannot be assumed by AWS Backup",
      "is not authorized to call tag:GetResources",
    ],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#updateBackupSelection-property
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#deleteBackupSelection-property
  destroy: {
    method: "deleteBackupSelection",
    pickId,
  },
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { backupPlan, iamRole },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(backupPlan);
        assert(iamRole);
      }),
      () => otherProps,
      defaultsDeep({
        BackupPlanId: getField(backupPlan, "BackupPlanId"),
        IamRoleArn: getField(iamRole, "Arn"),
      })
    )(),
});
