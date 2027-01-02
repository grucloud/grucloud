import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import {
  assign,
  get,
  identity,
  noop,
  pick,
  pipe,
  tap,
  tryCatch,
  trim,
} from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { createCost } from "../../AwsCost.js";
import { compareAws } from "../../AwsCommon.js";
import { generateCode } from "../../gencodeTester.js";
import { RDSDBInstance } from "../RDSDBInstance.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const { configDefault, dependencies } = RDSDBInstance({ compare: identity, cost });

const config = {
  ...configProviderDefault,
  providerName: "aws",
  projectName: "test",
  stage: "dev",
};

const properties = {
  DBClusterIdentifier: "my-cluster",
  DBInstanceClass: "db.serverless",
};

const toPayload = (dependencies) =>
  configDefault({
    name: "my-instance",
    namespace: "",
    properties,
    dependencies,
    config,
  });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const compare = compareAws({});

const spec = pipe(
  { compare, cost },
  RDSDBInstance,
  assign({ group: () => "RDS", groupType: () => "RDS::DBInstance" }),
  createSpec({ config: { region: "us-east-1" } })
);

// Without environment variables, the file is not written.
const readEnv = tryCatch(
  (directory) =>
    readFile(path.join(directory, "default.template.env"), "utf-8"),
  () => ""
);

// The environment template of an instance with these properties
const generateEnv = pipe(
  (properties) => ({
    spec,
    lives: [
      {
        DBInstanceIdentifier: "db",
        DBInstanceArn: "arn:aws:rds:us-east-1:123456789012:db:db",
        Engine: "postgres",
        MasterUsername: "admin",
        ...properties,
      },
    ],
  }),
  generateCode,
  readEnv
);

const LIVE = {
  DBInstanceIdentifier: "db",
  MasterUsername: "admin",
  VpcSecurityGroups: [{ VpcSecurityGroupId: "sg-1" }],
};

const lives = {
  getByType: () => () =>
    [{ id: "my-secret", live: { SecretString: { username: "admin" } } }],
};

const findSecurityGroups = dependencies.securityGroups.dependencyIds({
  lives,
  config,
});

const findSecret = dependencies.secret.dependencyId({ lives, config });

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

describe("RDS::DBInstance", () => {
  it("writes the credentials of an instance in the environment template", (t) =>
    pipe(
      {},
      silence(t),
      generateEnv,
      trim,
      assertEqual("DB_MASTER_USERNAME=\nDB_MASTER_USER_PASSWORD=")
    ));

  it("does not write the credentials of an instance of a cluster", (t) =>
    pipe(
      { DBClusterIdentifier: "my-cluster" },
      silence(t),
      generateEnv,
      trim,
      assertEqual("")
    ));

  it("leaves the security groups to the cluster", () =>
    pipe(
      { ...LIVE, DBClusterIdentifier: "my-cluster" },
      findSecurityGroups,
      assertEqual([])
    ));

  it("depends on its security groups without a cluster", () =>
    pipe(LIVE, findSecurityGroups, assertEqual(["sg-1"])));

  it("leaves the secret to the cluster", () =>
    pipe(
      { ...LIVE, DBClusterIdentifier: "my-cluster" },
      findSecret,
      assertEqual(undefined)
    ));

  it("depends on its secret without a cluster", () =>
    pipe(LIVE, findSecret, get("id"), assertEqual("my-secret")));

  // An account which never had a database has no "default" subnet group.
  it("does not depend on the subnet group created by AWS", () =>
    pipe(
      dependencies,
      get("dbSubnetGroup.excludeDefaultDependencies"),
      assertEqual(true)
    ));

  // The security groups are the ones of the cluster.
  it("accepts an instance of a cluster without security groups", () =>
    pipe(
      { dbCluster: {} },
      toPayload,
      get("DBInstanceIdentifier"),
      assertEqual("my-instance")
    ));

  it("sets the subnet group and the security groups", () =>
    pipe(
      {
        dbSubnetGroup: { config: { DBSubnetGroupName: "my-subnets" } },
        securityGroups: [
          {
            type: "SecurityGroup",
            group: "EC2",
            live: { GroupId: "sg-1" },
            config: {},
          },
        ],
      },
      toPayload,
      pick(["DBSubnetGroupName", "VpcSecurityGroupIds"]),
      assertEqual({
        DBSubnetGroupName: "my-subnets",
        VpcSecurityGroupIds: ["sg-1"],
      })
    ));

  it("accepts an instance without security groups", () =>
    pipe({}, toPayload, get("VpcSecurityGroupIds"), assertEqual(undefined)));
});
