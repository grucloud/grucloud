import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, map, filter, switchCase } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

const pickId = pick(["BackupVaultName"]);

const decorate = () =>
  pipe([
    switchCase([
      get("Locked"),
      pick(["BackupVaultName", "MinRetentionDays", "MaxRetentionDays"]),
      () => undefined,
    ]),
  ]);

export const BackupBackupVaultLockConfiguration = ({}) => ({
  type: "BackupVaultLockConfiguration",
  package: "backup",
  client: "Backup",
  inferName: ({ dependenciesSpec: { backupVault } }) =>
    pipe([() => backupVault]),
  findName: () => pipe([get("BackupVaultName")]),
  findId: () => pipe([get("BackupVaultName")]),
  propertiesDefault: {},
  omitProperties: ["BackupVaultName"],

  dependencies: {
    backupVault: {
      type: "BackupVault",
      group: "Backup",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("BackupVaultName")]),
    },
  },
  getByName: ({ getById }) =>
    pipe([({ name }) => ({ BackupVaultName: name }), getById({})]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#listBackupSelections-property
  getList:
    ({ client, endpoint, getById, config }) =>
    ({ lives }) =>
      pipe([
        lives.getByType({
          type: "BackupVault",
          group: "Backup",
          providerName: config.providerName,
        }),
        filter(get("live.Locked")),
        map(
          pipe([
            get("live"),
            pick(["BackupVaultName", "MinRetentionDays", "MaxRetentionDays"]),
          ])
        ),
      ])(),
  ignoreErrorCodes: ["ResourceNotFoundException", "AccessDeniedException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#describeBackupVault-property
  getById: {
    method: "describeBackupVault",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#putBackupVaultLockConfiguration-property
  create: {
    method: "putBackupVaultLockConfiguration",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  update: {
    method: "putBackupVaultLockConfiguration",
    filterParams: ({ payload, live, diff }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#deleteBackupVaultLockConfiguration-property
  destroy: {
    method: "deleteBackupVaultLockConfiguration",
    pickId,
  },
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { backupVault },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(backupVault);
      }),
      () => otherProps,
      defaultsDeep({
        BackupVaultName: backupVault.config.BackupVaultName,
      }),
    ])(),
});
