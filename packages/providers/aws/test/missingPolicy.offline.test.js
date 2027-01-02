import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyTo,
  assign,
  eq,
  forEach,
  get,
  identity,
  map,
  objOf,
  pick,
  pipe,
  pluck,
  set,
  when,
} from "riocuru";
import { AwsClient } from "../AwsClient.js";
import { createCost } from "../AwsCost.js";
import { BackupBackupVaultPolicy } from "../Backup/BackupBackupVaultPolicy.js";
import { EFSFileSystemPolicy } from "../EFS/EFSFileSystemPolicy.js";
import { OAMSinkPolicy } from "../OAM/OAMSinkPolicy.js";
import { RedshiftServerlessResourcePolicy } from "../RedshiftServerless/RedshiftServerlessResourcePolicy.js";
import { SchemasRegistryPolicy } from "../Schemas/SchemasRegistryPolicy.js";

const config = { region: "us-east-1" };

const cost = createCost();

const STATEMENT = {
  Effect: "Allow",
  Principal: "*",
  Action: "*",
  Resource: "*",
};

const TEXT = JSON.stringify({ Version: "2012-10-17", Statement: [STATEMENT] });

// key: what identifies the policy, parentKey: where its parent has it
const RESOURCES = [
  {
    createResource: BackupBackupVaultPolicy,
    key: "BackupVaultName",
    parentKey: "BackupVaultName",
    policyKey: "Policy",
  },
  {
    createResource: EFSFileSystemPolicy,
    key: "FileSystemId",
    parentKey: "FileSystemId",
    policyKey: "Policy",
  },
  {
    createResource: OAMSinkPolicy,
    key: "SinkIdentifier",
    parentKey: "Arn",
    policyKey: "Policy",
  },
  {
    createResource: RedshiftServerlessResourcePolicy,
    key: "resourceArn",
    parentKey: "snapshotArn",
    policyKey: "policy",
    wrap: objOf("resourcePolicy"),
  },
  {
    createResource: SchemasRegistryPolicy,
    key: "RegistryName",
    parentKey: "RegistryName",
    policyKey: "Policy",
  },
];

const toParent =
  ({ parentKey }) =>
  (name) => ({ name, live: { [parentKey]: name } });

const toParents = (resource) =>
  pipe(["with-policy", "no-policy"], map(toParent(resource)));

const answer = ({ key, policyKey, wrap = identity }) =>
  pipe(
    pick([key]),
    when(eq(get(key), "with-policy"), set(policyKey, TEXT)),
    wrap
  );

const createClient = ({ spec, ...resource }) =>
  AwsClient({ spec, config })(() => ({
    [spec.getById.method]: answer(resource),
  }));

const toContext = pipe(
  assign({ spec: ({ createResource }) => createResource({ cost }) }),
  assign({
    client: createClient,
    lives: (resource) => ({ getByType: () => () => toParents(resource) }),
  })
);

const list = ({ spec, client, lives }) =>
  pipe({ client, config }, spec.getList, applyTo({ lives, config }));

const readMissing = ({ spec, client, lives, key }) =>
  pipe(
    spec,
    get("getById"),
    client.getById,
    applyTo({ lives, config }),
    applyTo({ [key]: "no-policy" })
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const testResource = (resource) =>
  describe(resource.createResource.name, () => {
    it(
      "only lists the existing policies",
      pipe(
        () => toContext(resource),
        list,
        pluck(`${resource.policyKey}.Version`),
        assertEqual(["2012-10-17"])
      )
    );

    it(
      "does not find a missing policy",
      pipe(() => toContext(resource), readMissing, assertEqual(undefined))
    );
  });

pipe(RESOURCES, forEach(testResource));
