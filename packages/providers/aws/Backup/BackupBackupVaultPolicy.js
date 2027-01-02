import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  evolve,
  filter,
  get,
  map,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { assignPolicyAccountAndRegion } from "../IAM/IAMCommon.js";

const pickId = pick(["BackupVaultName"]);

const ignoreErrorMessages = ["Backup vault does not exist"];

const decorate = () =>
  pipe(
    // No policy: there is nothing to list
    switchCase(get("Policy"), evolve({ Policy: JSON.parse }), undefined)
  );

const filterPayload = pipe(evolve({ Policy: JSON.stringify }));

export const BackupBackupVaultPolicy = ({ cost }) => ({
  type: "BackupVaultPolicy",
  cost: cost.free,
  package: "backup",
  client: "Backup",
  inferName: ({ dependenciesSpec: { backupVault } }) => pipe(() => backupVault),
  findName: () => pipe(get("BackupVaultName")),
  findId: () => pipe(get("BackupVaultName")),
  omitProperties: ["BackupVaultName"],
  dependencies: {
    backupVault: {
      type: "BackupVault",
      group: "Backup",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("BackupVaultName")),
    },
  },
  filterLive: ({ providerConfig, lives }) =>
    pipe(
      evolve({
        Policy: assignPolicyAccountAndRegion({ providerConfig, lives }),
      })
    ),
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ BackupVaultName: name }), getById({})),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#listBackupSelections-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "BackupVault", group: "Backup" },
        pickKey: pipe(pickId),
        method: "getBackupVaultAccessPolicy",
        config,
        decorate,
      },
      client.getListWithParent
    ),
  ignoreErrorCodes: ["ResourceNotFoundException", "AccessDeniedException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#getBackupVaultAccessPolicy-property
  getById: {
    method: "getBackupVaultAccessPolicy",
    pickId,
    decorate,
    ignoreErrorMessages,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#putBackupVaultAccessPolicy-property
  create: {
    method: "putBackupVaultAccessPolicy",
    pickCreated: ({ payload }) => pipe(() => payload),
    filterPayload,
  },
  update: {
    method: "putBackupVaultAccessPolicy",
    filterParams: ({ payload, live, diff }) =>
      pipe(() => payload, filterPayload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#deleteBackupVaultAccessPolicy-property
  destroy: {
    method: "deleteBackupVaultAccessPolicy",
    pickId,
    ignoreErrorMessages,
  },
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { backupVault },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(backupVault);
      }),
      () => otherProps,
      defaultsDeep({
        BackupVaultName: backupVault.config.BackupVaultName,
      })
    )(),
});
